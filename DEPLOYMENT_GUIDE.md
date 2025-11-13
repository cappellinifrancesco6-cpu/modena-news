# 🚀 Guida Deployment Gratuito - Modena News

## Setup Completo (3 Passi)

### 📋 Prerequisiti
- Account GitHub (per caricare il codice)
- Account Vercel (per frontend)
- Account Render (per backend)
- Account MongoDB Atlas (per database)

---

## PASSO 1: Setup MongoDB Atlas (Database) 🗄️

### 1.1 Crea Account
1. Vai su: https://www.mongodb.com/cloud/atlas/register
2. Registrati con Google o email
3. Clicca "Create a Free Cluster"

### 1.2 Configura Cluster
1. Seleziona **AWS** come provider
2. Regione: **Frankfurt (eu-central-1)**
3. Cluster Tier: **M0 Sandbox (FREE)**
4. Nome cluster: `modena-news`
5. Clicca "Create Cluster" (attendi 3-5 minuti)

### 1.3 Configura Accesso
1. Nel menu laterale: **Database Access**
2. Clicca "Add New Database User"
   - Username: `modenanews`
   - Password: genera una password sicura (salvala!)
   - Database User Privileges: **Read and write to any database**
3. Clicca "Add User"

### 1.4 Configura Network Access
1. Nel menu laterale: **Network Access**
2. Clicca "Add IP Address"
3. Seleziona "Allow Access from Anywhere" (0.0.0.0/0)
4. Clicca "Confirm"

### 1.5 Ottieni Connection String
1. Torna a **Database**
2. Clicca "Connect" sul tuo cluster
3. Seleziona "Connect your application"
4. Copia la stringa di connessione, sarà tipo:
   ```
   mongodb+srv://modenanews:<password>@modena-news.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Sostituisci `<password>` con la tua password
6. Aggiungi il database name alla fine: `...mongodb.net/modena_news?retryWrites=true&w=majority`

**SALVA QUESTA STRINGA** - ti servirà per Render!

---

## PASSO 2: Setup GitHub (Codice) 📦

### 2.1 Crea Repository
1. Vai su: https://github.com/new
2. Nome repository: `modena-news`
3. Visibilità: **Public**
4. Clicca "Create repository"

### 2.2 Carica il Codice

Esegui questi comandi nel terminale Emergent:

```bash
cd /app
git init
git add .
git commit -m "Initial commit - Modena News App"
git branch -M main
git remote add origin https://github.com/TUO_USERNAME/modena-news.git
git push -u origin main
```

**Sostituisci `TUO_USERNAME`** con il tuo username GitHub!

---

## PASSO 3: Setup Render (Backend) 🔧

### 3.1 Crea Account
1. Vai su: https://dashboard.render.com/register
2. Registrati con GitHub
3. Autorizza Render ad accedere ai tuoi repository

### 3.2 Deploy Backend
1. Dashboard Render → Clicca "New +"
2. Seleziona "Web Service"
3. Connetti il repository `modena-news`
4. Configurazione:
   - **Name**: `modena-news-backend`
   - **Region**: Frankfurt (EU Central)
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Runtime**: Python 3
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn server:app --host 0.0.0.0 --port $PORT`
   - **Instance Type**: Free

### 3.3 Aggiungi Variabili d'Ambiente
Nella sezione "Environment Variables":

1. **MONGO_URL**
   - Value: `mongodb+srv://modenanews:<password>@modena-news.xxxxx.mongodb.net/modena_news?retryWrites=true&w=majority`
   - (La stringa salvata da MongoDB Atlas)

2. **DB_NAME**
   - Value: `modena_news`

3. **CORS_ORIGINS**
   - Value: `*`

### 3.4 Deploy
1. Clicca "Create Web Service"
2. Attendi il deploy (5-10 minuti)
3. Una volta completato, vedrai l'URL del backend tipo:
   ```
   https://modena-news-backend.onrender.com
   ```
4. **SALVA QUESTO URL** - ti serve per Vercel!

### 3.5 Test Backend
Apri nel browser:
```
https://modena-news-backend.onrender.com/api/
```
Dovresti vedere: `{"message": "Modena News API - Benvenuti!"}`

---

## PASSO 4: Setup Vercel (Frontend) 🎨

### 4.1 Crea Account
1. Vai su: https://vercel.com/signup
2. Registrati con GitHub
3. Autorizza Vercel

### 4.2 Import Project
1. Dashboard Vercel → "Add New" → "Project"
2. Seleziona il repository `modena-news`
3. Clicca "Import"

### 4.3 Configurazione
1. **Framework Preset**: Create React App
2. **Root Directory**: `frontend`
3. **Build Command**: `yarn build`
4. **Output Directory**: `build`
5. **Install Command**: `yarn install`

### 4.4 Aggiungi Variabile d'Ambiente
Nella sezione "Environment Variables":

1. **REACT_APP_BACKEND_URL**
   - Value: `https://modena-news-backend.onrender.com`
   - (L'URL di Render salvato prima)

### 4.5 Deploy
1. Clicca "Deploy"
2. Attendi il deploy (2-3 minuti)
3. Una volta completato, vedrai l'URL del frontend tipo:
   ```
   https://modena-news-xxxxxx.vercel.app
   ```

### 4.6 Inizializza Dati
Apri nel browser:
```
https://modena-news-backend.onrender.com/api/init-sample-data
```
Questo carica i dati di esempio nel database.

---

## 🎉 COMPLETATO!

La tua app è ora online e accessibile gratuitamente:
- **Frontend**: https://modena-news-xxxxxx.vercel.app
- **Backend**: https://modena-news-backend.onrender.com
- **Database**: MongoDB Atlas (gestito)

---

## 📝 Note Importanti

### Limitazioni Tier Gratuito:

**Render (Backend):**
- Si spegne dopo 15 minuti di inattività
- Primo accesso dopo inattività: ~30 secondi per riavviarsi
- 750 ore/mese gratuite

**Vercel (Frontend):**
- 100 GB bandwidth/mese
- Deploy illimitati
- Sempre attivo

**MongoDB Atlas:**
- 512 MB storage
- Connessioni condivise
- Sempre attivo

---

## 🔧 Aggiornamenti Futuri

Per aggiornare l'app:

1. Modifica il codice su Emergent
2. Push su GitHub:
   ```bash
   cd /app
   git add .
   git commit -m "Update: descrizione modifiche"
   git push
   ```
3. Render e Vercel fanno auto-deploy automaticamente!

---

## 🆘 Troubleshooting

### Frontend non carica dati
- Verifica che `REACT_APP_BACKEND_URL` su Vercel sia corretto
- Controlla che backend Render sia online

### Backend non risponde
- Prima richiesta dopo inattività: attendi 30 secondi
- Verifica `MONGO_URL` su Render

### Errori CORS
- Verifica `CORS_ORIGINS=*` su Render
- Redeploy backend se necessario

---

## 💰 Costi

**Totale: 0€/mese** con i tier gratuiti!

Se l'app cresce:
- Render Pro: $7/mese (always-on, migliori performance)
- MongoDB M2: $9/mese (2GB storage)
- Vercel Pro: $20/mese (più bandwidth)

---

## 🌐 Dominio Personalizzato (Opzionale)

Se vuoi `www.modenanews.it` invece di `.vercel.app`:

1. Acquista dominio su Namecheap/GoDaddy (~10€/anno)
2. Vercel Dashboard → Settings → Domains
3. Aggiungi dominio e configura DNS

---

Buona fortuna con Modena News! ⚽💛💙
