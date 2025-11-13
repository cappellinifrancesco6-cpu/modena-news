import { useEffect, useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import axios from "axios";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trophy, TrendingUp, Activity, Target, Calendar, Users } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Header = () => {
  const location = useLocation();
  
  return (
    <header className="header-gradient sticky top-0 z-50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="logo-circle">
              <Trophy className="w-8 h-8 text-[#FFED00]" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white logo-text">Modena News</h1>
              <p className="text-xs text-[#FFED00]">Forza Canarini!</p>
            </div>
          </Link>
          
          <nav className="hidden md:flex space-x-1">
            <Link to="/" data-testid="nav-home">
              <Button 
                variant={location.pathname === '/' ? 'secondary' : 'ghost'} 
                className="nav-button text-white hover:bg-white/10"
              >
                Home
              </Button>
            </Link>
            <Link to="/calciomercato" data-testid="nav-calciomercato">
              <Button 
                variant={location.pathname === '/calciomercato' ? 'secondary' : 'ghost'}
                className="nav-button text-white hover:bg-white/10"
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                Calciomercato
              </Button>
            </Link>
            <Link to="/partite" data-testid="nav-partite">
              <Button 
                variant={location.pathname === '/partite' ? 'secondary' : 'ghost'}
                className="nav-button text-white hover:bg-white/10"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Partite
              </Button>
            </Link>
            <Link to="/classifica" data-testid="nav-classifica">
              <Button 
                variant={location.pathname === '/classifica' ? 'secondary' : 'ghost'}
                className="nav-button text-white hover:bg-white/10"
              >
                <Trophy className="w-4 h-4 mr-2" />
                Classifica
              </Button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

const Home = () => {
  const [allNews, setAllNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    fetchNews();
    initializeSampleData();
  }, []);

  const initializeSampleData = async () => {
    try {
      await axios.post(`${API}/init-sample-data`);
    } catch (error) {
      console.error('Error initializing sample data:', error);
    }
  };

  const fetchNews = async () => {
    try {
      const response = await axios.get(`${API}/news`);
      setAllNews(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching news:', error);
      setLoading(false);
    }
  };

  const filteredNews = activeCategory === 'all' 
    ? allNews 
    : allNews.filter(news => news.category === activeCategory);

  const getCategoryColor = (category) => {
    const colors = {
      calciomercato: 'bg-blue-500',
      infortuni: 'bg-red-500',
      partite: 'bg-green-500',
      gol: 'bg-yellow-500',
      classifica: 'bg-purple-500'
    };
    return colors[category] || 'bg-gray-500';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      calciomercato: <TrendingUp className="w-4 h-4" />,
      infortuni: <Activity className="w-4 h-4" />,
      partite: <Calendar className="w-4 h-4" />,
      gol: <Target className="w-4 h-4" />,
      classifica: <Trophy className="w-4 h-4" />
    };
    return icons[category];
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="hero-section mb-12">
        <div className="text-center space-y-4">
          <h1 className="hero-title">Tutte le Notizie del Modena FC</h1>
          <p className="hero-subtitle">Resta aggiornato su calciomercato, partite, classifiche e molto altro</p>
        </div>
      </div>

      <Tabs value={activeCategory} onValueChange={setActiveCategory} className="mb-8">
        <TabsList className="category-tabs-list" data-testid="category-tabs">
          <TabsTrigger value="all" className="category-tab" data-testid="tab-all">Tutte</TabsTrigger>
          <TabsTrigger value="calciomercato" className="category-tab" data-testid="tab-calciomercato">
            <TrendingUp className="w-4 h-4 mr-2" />
            Calciomercato
          </TabsTrigger>
          <TabsTrigger value="partite" className="category-tab" data-testid="tab-partite">
            <Calendar className="w-4 h-4 mr-2" />
            Partite
          </TabsTrigger>
          <TabsTrigger value="infortuni" className="category-tab" data-testid="tab-infortuni">
            <Activity className="w-4 h-4 mr-2" />
            Infortuni
          </TabsTrigger>
          <TabsTrigger value="gol" className="category-tab" data-testid="tab-gol">
            <Target className="w-4 h-4 mr-2" />
            Gol
          </TabsTrigger>
          <TabsTrigger value="classifica" className="category-tab" data-testid="tab-classifica">
            <Trophy className="w-4 h-4 mr-2" />
            Classifica
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="news-grid" data-testid="news-grid">
        {filteredNews.map((news, index) => (
          <Card key={news.id} className="news-card" data-testid={`news-card-${index}`}>
            {news.image_url && (
              <div className="news-card-image">
                <img src={news.image_url} alt={news.title} />
              </div>
            )}
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge className={`${getCategoryColor(news.category)} text-white`}>
                  {getCategoryIcon(news.category)}
                  <span className="ml-1 capitalize">{news.category}</span>
                </Badge>
                <span className="text-xs text-muted-foreground">{news.published_date}</span>
              </div>
              <CardTitle className="news-card-title" data-testid={`news-title-${index}`}>{news.title}</CardTitle>
              <CardDescription className="text-sm text-muted-foreground">{news.source}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground/80 line-clamp-3">{news.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredNews.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">Nessuna notizia disponibile in questa categoria.</p>
        </div>
      )}
    </div>
  );
};

const Calciomercato = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCalciomercatoNews();
  }, []);

  const fetchCalciomercatoNews = async () => {
    try {
      const response = await axios.get(`${API}/news?category=calciomercato`);
      setNews(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching calciomercato news:', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="loading-spinner"></div></div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="page-header">
        <TrendingUp className="w-10 h-10 text-[#FFED00]" />
        <h1 className="page-title">Calciomercato</h1>
      </div>

      <div className="news-grid" data-testid="calciomercato-grid">
        {news.map((item, index) => (
          <Card key={item.id} className="news-card" data-testid={`calciomercato-card-${index}`}>
            {item.image_url && (
              <div className="news-card-image">
                <img src={item.image_url} alt={item.title} />
              </div>
            )}
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge className="bg-blue-500 text-white">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  Calciomercato
                </Badge>
                <span className="text-xs text-muted-foreground">{item.published_date}</span>
              </div>
              <CardTitle className="news-card-title">{item.title}</CardTitle>
              <CardDescription>{item.source}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground/80">{item.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

const Partite = () => {
  const [matches, setMatches] = useState([]);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMatches();
    fetchMatchNews();
  }, []);

  const fetchMatches = async () => {
    try {
      const response = await axios.get(`${API}/matches`);
      setMatches(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching matches:', error);
      setLoading(false);
    }
  };

  const fetchMatchNews = async () => {
    try {
      const response = await axios.get(`${API}/news?category=partite`);
      setNews(response.data);
    } catch (error) {
      console.error('Error fetching match news:', error);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      finished: <Badge className="bg-green-500 text-white">Finita</Badge>,
      live: <Badge className="bg-red-500 text-white animate-pulse">Live</Badge>,
      scheduled: <Badge className="bg-gray-500 text-white">Programmata</Badge>
    };
    return badges[status] || badges.scheduled;
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="loading-spinner"></div></div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="page-header">
        <Calendar className="w-10 h-10 text-[#FFED00]" />
        <h1 className="page-title">Partite</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {matches.map((match, index) => (
          <Card key={match.id} className="match-card" data-testid={`match-card-${index}`}>
            <CardHeader>
              <div className="flex justify-between items-center mb-4">
                {getStatusBadge(match.status)}
                <span className="text-sm text-muted-foreground">{match.match_date}</span>
              </div>
              <div className="match-teams">
                <div className="team-info">
                  <span className="team-name" data-testid={`home-team-${index}`}>{match.home_team}</span>
                  {match.home_score !== null && (
                    <span className="team-score" data-testid={`home-score-${index}`}>{match.home_score}</span>
                  )}
                </div>
                <div className="vs-separator">VS</div>
                <div className="team-info">
                  <span className="team-name" data-testid={`away-team-${index}`}>{match.away_team}</span>
                  {match.away_score !== null && (
                    <span className="team-score" data-testid={`away-score-${index}`}>{match.away_score}</span>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground flex items-center">
                <span className="mr-2">📍</span>
                {match.stadium}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <h2 className="section-title">Notizie Partite</h2>
      <div className="news-grid" data-testid="partite-news-grid">
        {news.map((item, index) => (
          <Card key={item.id} className="news-card" data-testid={`partite-news-card-${index}`}>
            {item.image_url && (
              <div className="news-card-image">
                <img src={item.image_url} alt={item.title} />
              </div>
            )}
            <CardHeader>
              <CardTitle className="news-card-title">{item.title}</CardTitle>
              <CardDescription>{item.source} • {item.published_date}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground/80">{item.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

const Classifica = () => {
  const [standings, setStandings] = useState([]);
  const [players, setPlayers] = useState([]);
  const [injuredPlayers, setInjuredPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStandings();
    fetchTopScorers();
    fetchInjuredPlayers();
  }, []);

  const fetchStandings = async () => {
    try {
      const response = await axios.get(`${API}/standings`);
      setStandings(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching standings:', error);
      setLoading(false);
    }
  };

  const fetchTopScorers = async () => {
    try {
      const response = await axios.get(`${API}/players/top-scorers`);
      setPlayers(response.data);
    } catch (error) {
      console.error('Error fetching top scorers:', error);
    }
  };

  const fetchInjuredPlayers = async () => {
    try {
      const response = await axios.get(`${API}/players/injured`);
      setInjuredPlayers(response.data);
    } catch (error) {
      console.error('Error fetching injured players:', error);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="loading-spinner"></div></div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="page-header">
        <Trophy className="w-10 h-10 text-[#FFED00]" />
        <h1 className="page-title">Classifica & Statistiche</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="standings-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Trophy className="w-5 h-5 mr-2 text-[#FFED00]" />
                Classifica Serie B
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="standings-table" data-testid="standings-table">
                <div className="standings-header">
                  <div>Pos</div>
                  <div>Squadra</div>
                  <div className="text-center">G</div>
                  <div className="text-center">V</div>
                  <div className="text-center">P</div>
                  <div className="text-center">S</div>
                  <div className="text-center">GF</div>
                  <div className="text-center">GS</div>
                  <div className="text-center">DR</div>
                  <div className="text-center font-bold">Pt</div>
                </div>
                {standings.map((team, index) => (
                  <div 
                    key={team.id} 
                    className={`standings-row ${team.team === 'Modena FC' ? 'modena-row' : ''}`}
                    data-testid={`standings-row-${index}`}
                  >
                    <div className="font-semibold">{team.position}</div>
                    <div className="font-medium">{team.team}</div>
                    <div className="text-center">{team.played}</div>
                    <div className="text-center">{team.won}</div>
                    <div className="text-center">{team.drawn}</div>
                    <div className="text-center">{team.lost}</div>
                    <div className="text-center">{team.goals_for}</div>
                    <div className="text-center">{team.goals_against}</div>
                    <div className="text-center">{team.goal_difference}</div>
                    <div className="text-center font-bold">{team.points}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="stats-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="w-5 h-5 mr-2 text-[#FFED00]" />
                Top Marcatori
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3" data-testid="top-scorers-list">
                {players.map((player, index) => (
                  <div key={player.id} className="scorer-item" data-testid={`scorer-${index}`}>
                    <div className="flex items-center space-x-3">
                      <div className="scorer-rank">{index + 1}</div>
                      <div>
                        <p className="font-medium text-sm">{player.name}</p>
                        <p className="text-xs text-muted-foreground">{player.position}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-[#FFED00]">{player.goals}</p>
                      <p className="text-xs text-muted-foreground">{player.assists} assist</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="stats-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="w-5 h-5 mr-2 text-red-500" />
                Infortunati
              </CardTitle>
            </CardHeader>
            <CardContent>
              {injuredPlayers.length > 0 ? (
                <div className="space-y-3" data-testid="injured-players-list">
                  {injuredPlayers.map((player, index) => (
                    <div key={player.id} className="injury-item" data-testid={`injured-player-${index}`}>
                      <div>
                        <p className="font-medium text-sm">{player.name}</p>
                        <p className="text-xs text-muted-foreground">{player.position} • #{player.jersey_number}</p>
                      </div>
                      <Badge variant="destructive" className="text-xs">
                        {player.injury_status}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">Nessun giocatore infortunato</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calciomercato" element={<Calciomercato />} />
          <Route path="/partite" element={<Partite />} />
          <Route path="/classifica" element={<Classifica />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;