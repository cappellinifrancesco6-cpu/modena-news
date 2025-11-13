from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class NewsArticle(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    content: str
    category: str  # calciomercato, infortuni, partite, gol, classifica
    image_url: Optional[str] = None
    source: str = "Modena FC Official"
    published_date: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class NewsArticleCreate(BaseModel):
    title: str
    content: str
    category: str
    image_url: Optional[str] = None
    source: str = "Modena FC Official"
    published_date: str

class Match(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    home_team: str
    away_team: str
    home_score: Optional[int] = None
    away_score: Optional[int] = None
    match_date: str
    stadium: str
    status: str  # scheduled, live, finished
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Player(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    position: str
    jersey_number: int
    goals: int = 0
    assists: int = 0
    injury_status: Optional[str] = None
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Standing(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    position: int
    team: str
    played: int
    won: int
    drawn: int
    lost: int
    goals_for: int
    goals_against: int
    goal_difference: int
    points: int
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# Routes
@api_router.get("/")
async def root():
    return {"message": "Modena News API - Benvenuti!"}

# News endpoints
@api_router.get("/news", response_model=List[NewsArticle])
async def get_news(category: Optional[str] = None):
    query = {}
    if category:
        query["category"] = category
    
    news = await db.news.find(query, {"_id": 0}).sort("timestamp", -1).to_list(100)
    
    for item in news:
        if isinstance(item.get('timestamp'), str):
            item['timestamp'] = datetime.fromisoformat(item['timestamp'])
    
    return news

@api_router.post("/news", response_model=NewsArticle)
async def create_news(news_input: NewsArticleCreate):
    news_dict = news_input.model_dump()
    news_obj = NewsArticle(**news_dict)
    
    doc = news_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    await db.news.insert_one(doc)
    return news_obj

@api_router.get("/news/{news_id}", response_model=NewsArticle)
async def get_news_by_id(news_id: str):
    news = await db.news.find_one({"id": news_id}, {"_id": 0})
    if not news:
        raise HTTPException(status_code=404, detail="News not found")
    
    if isinstance(news.get('timestamp'), str):
        news['timestamp'] = datetime.fromisoformat(news['timestamp'])
    
    return news

# Matches endpoints
@api_router.get("/matches", response_model=List[Match])
async def get_matches(status: Optional[str] = None):
    query = {}
    if status:
        query["status"] = status
    
    matches = await db.matches.find(query, {"_id": 0}).sort("match_date", -1).to_list(100)
    
    for match in matches:
        if isinstance(match.get('timestamp'), str):
            match['timestamp'] = datetime.fromisoformat(match['timestamp'])
    
    return matches

@api_router.post("/matches", response_model=Match)
async def create_match(match: Match):
    doc = match.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    await db.matches.insert_one(doc)
    return match

# Players endpoints
@api_router.get("/players", response_model=List[Player])
async def get_players():
    players = await db.players.find({}, {"_id": 0}).to_list(100)
    
    for player in players:
        if isinstance(player.get('timestamp'), str):
            player['timestamp'] = datetime.fromisoformat(player['timestamp'])
    
    return players

@api_router.get("/players/injured", response_model=List[Player])
async def get_injured_players():
    players = await db.players.find({"injury_status": {"$ne": None}}, {"_id": 0}).to_list(100)
    
    for player in players:
        if isinstance(player.get('timestamp'), str):
            player['timestamp'] = datetime.fromisoformat(player['timestamp'])
    
    return players

@api_router.get("/players/top-scorers", response_model=List[Player])
async def get_top_scorers():
    players = await db.players.find({}, {"_id": 0}).sort("goals", -1).limit(10).to_list(10)
    
    for player in players:
        if isinstance(player.get('timestamp'), str):
            player['timestamp'] = datetime.fromisoformat(player['timestamp'])
    
    return players

# Standings endpoints
@api_router.get("/standings", response_model=List[Standing])
async def get_standings():
    standings = await db.standings.find({}, {"_id": 0}).sort("position", 1).to_list(100)
    
    for standing in standings:
        if isinstance(standing.get('timestamp'), str):
            standing['timestamp'] = datetime.fromisoformat(standing['timestamp'])
    
    return standings

# Initialize sample data
@api_router.post("/init-sample-data")
async def init_sample_data():
    # Clear existing data
    await db.news.delete_many({})
    await db.matches.delete_many({})
    await db.players.delete_many({})
    await db.standings.delete_many({})
    
    # Sample news
    sample_news = [
        {
            "id": str(uuid.uuid4()),
            "title": "Modena FC firma nuovo attaccante dal Serie A",
            "content": "Il Modena FC ha ufficializzato l'acquisto di Marco Rossi dalla Serie A. L'attaccante 25enne ha firmato un contratto triennale con i gialli.",
            "category": "calciomercato",
            "image_url": "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800",
            "source": "Gazzetta di Modena",
            "published_date": "2025-01-15",
            "timestamp": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Infortunio per il centrocampista Bianchi",
            "content": "Il centrocampista Luigi Bianchi ha riportato un infortunio muscolare durante l'allenamento di ieri. Si prevede uno stop di 3-4 settimane.",
            "category": "infortuni",
            "image_url": "https://images.unsplash.com/photo-1530915365347-e35b749a0381?w=800",
            "source": "Modena FC Official",
            "published_date": "2025-01-14",
            "timestamp": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Vittoria schiacciante 3-0 contro il Cesena",
            "content": "Grande prestazione del Modena che ha battuto il Cesena 3-0 allo Stadio Braglia. Gol di Rossi, Verdi e Neri.",
            "category": "partite",
            "image_url": "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800",
            "source": "Sky Sport",
            "published_date": "2025-01-13",
            "timestamp": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Doppietta di Rossi nella vittoria di ieri",
            "content": "L'attaccante Marco Rossi ha segnato una splendida doppietta nella partita contro il Cesena, portando il suo bottino stagionale a 12 gol.",
            "category": "gol",
            "image_url": "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800",
            "source": "Corriere dello Sport",
            "published_date": "2025-01-13",
            "timestamp": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Modena sale al terzo posto in classifica",
            "content": "Dopo la vittoria di ieri, il Modena FC sale al terzo posto in classifica con 45 punti, a soli 3 punti dalla vetta.",
            "category": "classifica",
            "image_url": "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800",
            "source": "Tuttosport",
            "published_date": "2025-01-14",
            "timestamp": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Trattative in corso per il difensore Ferrari",
            "content": "Il Modena è in trattativa avanzata con il Parma per l'acquisto del difensore centrale Andrea Ferrari. L'affare potrebbe chiudersi nei prossimi giorni.",
            "category": "calciomercato",
            "image_url": "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800",
            "source": "La Gazzetta dello Sport",
            "published_date": "2025-01-12",
            "timestamp": datetime.now(timezone.utc).isoformat()
        }
    ]
    
    # Sample matches
    sample_matches = [
        {
            "id": str(uuid.uuid4()),
            "home_team": "Modena FC",
            "away_team": "Cesena",
            "home_score": 3,
            "away_score": 0,
            "match_date": "2025-01-13",
            "stadium": "Stadio Alberto Braglia",
            "status": "finished",
            "timestamp": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "home_team": "Reggiana",
            "away_team": "Modena FC",
            "home_score": None,
            "away_score": None,
            "match_date": "2025-01-20",
            "stadium": "Stadio Città del Tricolore",
            "status": "scheduled",
            "timestamp": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "home_team": "Modena FC",
            "away_team": "Parma",
            "home_score": None,
            "away_score": None,
            "match_date": "2025-01-27",
            "stadium": "Stadio Alberto Braglia",
            "status": "scheduled",
            "timestamp": datetime.now(timezone.utc).isoformat()
        }
    ]
    
    # Sample players
    sample_players = [
        {
            "id": str(uuid.uuid4()),
            "name": "Marco Rossi",
            "position": "Attaccante",
            "jersey_number": 9,
            "goals": 12,
            "assists": 5,
            "injury_status": None,
            "timestamp": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Luigi Bianchi",
            "position": "Centrocampista",
            "jersey_number": 8,
            "goals": 3,
            "assists": 7,
            "injury_status": "Infortunio muscolare - 3-4 settimane",
            "timestamp": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Giuseppe Verdi",
            "position": "Centrocampista",
            "jersey_number": 10,
            "goals": 8,
            "assists": 10,
            "injury_status": None,
            "timestamp": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Antonio Neri",
            "position": "Attaccante",
            "jersey_number": 11,
            "goals": 7,
            "assists": 4,
            "injury_status": None,
            "timestamp": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Francesco Gialli",
            "position": "Difensore",
            "jersey_number": 3,
            "goals": 1,
            "assists": 2,
            "injury_status": None,
            "timestamp": datetime.now(timezone.utc).isoformat()
        }
    ]
    
    # Sample standings
    sample_standings = [
        {
            "id": str(uuid.uuid4()),
            "position": 1,
            "team": "Parma",
            "played": 22,
            "won": 16,
            "drawn": 4,
            "lost": 2,
            "goals_for": 45,
            "goals_against": 18,
            "goal_difference": 27,
            "points": 52,
            "timestamp": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "position": 2,
            "team": "Reggiana",
            "played": 22,
            "won": 14,
            "drawn": 6,
            "lost": 2,
            "goals_for": 42,
            "goals_against": 20,
            "goal_difference": 22,
            "points": 48,
            "timestamp": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "position": 3,
            "team": "Modena FC",
            "played": 22,
            "won": 13,
            "drawn": 6,
            "lost": 3,
            "goals_for": 40,
            "goals_against": 22,
            "goal_difference": 18,
            "points": 45,
            "timestamp": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "position": 4,
            "team": "Cesena",
            "played": 22,
            "won": 12,
            "drawn": 5,
            "lost": 5,
            "goals_for": 35,
            "goals_against": 25,
            "goal_difference": 10,
            "points": 41,
            "timestamp": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "position": 5,
            "team": "Pisa",
            "played": 22,
            "won": 11,
            "drawn": 7,
            "lost": 4,
            "goals_for": 33,
            "goals_against": 23,
            "goal_difference": 10,
            "points": 40,
            "timestamp": datetime.now(timezone.utc).isoformat()
        }
    ]
    
    await db.news.insert_many(sample_news)
    await db.matches.insert_many(sample_matches)
    await db.players.insert_many(sample_players)
    await db.standings.insert_many(sample_standings)
    
    return {"message": "Sample data initialized successfully"}


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()