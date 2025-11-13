# 🟡🔵 Modena News - App Notizie Modena FC

![Modena FC](https://img.shields.io/badge/Modena-FC-yellow?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.110-green?style=for-the-badge&logo=fastapi)
![MongoDB](https://img.shields.io/badge/MongoDB-Latest-green?style=for-the-badge&logo=mongodb)

Applicazione web per seguire tutte le notizie del Modena Football Club.

## ⚽ Funzionalità

- **📰 Notizie**: Tutte le ultime news filtrate per categoria
- **💼 Calciomercato**: Trasferimenti e trattative
- **⚽ Partite**: Calendario e risultati
- **🏆 Classifica**: Tabella Serie B in tempo reale
- **👤 Giocatori**: Top marcatori e statistiche
- **🤕 Infortuni**: Stato degli infortunati

## 🛠️ Tech Stack

**Frontend:**
- React 19.0
- React Router v7
- Tailwind CSS
- Shadcn UI Components
- Lucide Icons
- Axios

**Backend:**
- FastAPI
- Python 3.11+
- Motor (MongoDB async driver)
- Pydantic

**Database:**
- MongoDB

## 🚀 Deployment Gratuito

Vedi la [Guida Completa al Deployment](DEPLOYMENT_GUIDE.md) per pubblicare l'app gratuitamente su:
- **Frontend**: Vercel
- **Backend**: Render
- **Database**: MongoDB Atlas

## 💻 Sviluppo Locale

### Prerequisiti
- Node.js 16+
- Python 3.11+
- MongoDB

### Setup Backend
```bash
cd backend
pip install -r requirements.txt
cp .env.example .env  # Configura le variabili d'ambiente
uvicorn server:app --reload --port 8001
```

### Setup Frontend
```bash
cd frontend
yarn install
yarn start
```

L'app sarà disponibile su `http://localhost:3000`

## 📁 Struttura Progetto

```
modena-news/
├── backend/
│   ├── server.py          # FastAPI app
│   ├── requirements.txt   # Dipendenze Python
│   └── .env              # Variabili d'ambiente
├── frontend/
│   ├── src/
│   │   ├── App.js        # Componente principale
│   │   ├── App.css       # Stili
│   │   └── components/   # Componenti UI
│   ├── package.json      # Dipendenze Node
│   └── public/           # Asset statici
├── DEPLOYMENT_GUIDE.md   # Guida deployment
└── README.md            # Questo file
```

## 🎨 Design

- Colori ufficiali Modena FC: Blu (#003399) e Giallo (#FFED00)
- Font: Space Grotesk (titoli) e Inter (testo)
- Design moderno con effetti glassmorphism
- Completamente responsive

## 🔌 API Endpoints

### News
- `GET /api/news` - Tutte le notizie
- `GET /api/news?category={categoria}` - Filtra per categoria
- `GET /api/news/{id}` - Singola notizia
- `POST /api/news` - Crea notizia

### Partite
- `GET /api/matches` - Tutte le partite
- `GET /api/matches?status={status}` - Filtra per status
- `POST /api/matches` - Crea partita

### Giocatori
- `GET /api/players` - Tutti i giocatori
- `GET /api/players/top-scorers` - Top marcatori
- `GET /api/players/injured` - Giocatori infortunati

### Classifica
- `GET /api/standings` - Classifica Serie B

### Utility
- `POST /api/init-sample-data` - Inizializza dati di esempio

## 📝 Variabili d'Ambiente

### Backend (.env)
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=modena_news
CORS_ORIGINS=*
```

### Frontend (.env)
```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

## 🤝 Contribuire

Contribuzioni, issues e feature requests sono benvenute!

## 📄 Licenza

MIT License - vedi [LICENSE](LICENSE)

## 👨‍💻 Autore

Creato con ❤️ per i tifosi del Modena FC

---

**Forza Canarini!** 🟡🔵⚽
