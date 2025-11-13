# 🚀 Quick Start - Deploy Gratuito in 15 Minuti

## 📋 Checklist Rapida

```
□ 1. MongoDB Atlas - Database (5 min)
□ 2. GitHub - Carica Codice (2 min)
□ 3. Render - Backend (5 min)
□ 4. Vercel - Frontend (3 min)
```

---

## 1️⃣ MongoDB Atlas (5 min)

**Cosa fare:**
1. ✅ Vai su mongodb.com/cloud/atlas/register
2. ✅ Crea account gratuito
3. ✅ Crea cluster gratuito (M0)
4. ✅ Crea utente database
5. ✅ Abilita accesso da 0.0.0.0/0
6. ✅ Copia stringa connessione

**Risultato:** 
```
mongodb+srv://username:password@cluster.xxxxx.mongodb.net/modena_news
```
💾 **SALVA QUESTA STRINGA!**

---

## 2️⃣ GitHub (2 min)

**Da terminale Emergent:**
```bash
cd /app
git init
git add .
git commit -m "Modena News App"
git branch -M main
```

**Su GitHub:**
1. ✅ Crea nuovo repository "modena-news" (pubblico)
2. ✅ Copia i comandi per push

**Da terminale:**
```bash
git remote add origin https://github.com/TUO_USERNAME/modena-news.git
git push -u origin main
```

---

## 3️⃣ Render - Backend (5 min)

**Cosa fare:**
1. ✅ Vai su render.com e registrati con GitHub
2. ✅ New + → Web Service
3. ✅ Connetti repository "modena-news"
4. ✅ Configurazione:
   - Root Directory: `backend`
   - Build: `pip install -r requirements.txt`
   - Start: `uvicorn server:app --host 0.0.0.0 --port $PORT`
   - Free tier
5. ✅ Aggiungi variabili:
   - `MONGO_URL` = la tua stringa MongoDB
   - `DB_NAME` = `modena_news`
   - `CORS_ORIGINS` = `*`
6. ✅ Deploy!

**Risultato:**
```
https://modena-news-backend.onrender.com
```
💾 **SALVA QUESTO URL!**

**Test:** Apri `/api/` nel browser → dovresti vedere il messaggio di benvenuto

---

## 4️⃣ Vercel - Frontend (3 min)

**Cosa fare:**
1. ✅ Vai su vercel.com e registrati con GitHub
2. ✅ Import project → Seleziona "modena-news"
3. ✅ Configurazione:
   - Framework: Create React App
   - Root Directory: `frontend`
   - Build: `yarn build`
   - Output: `build`
4. ✅ Aggiungi variabile:
   - `REACT_APP_BACKEND_URL` = URL Render salvato prima
5. ✅ Deploy!

**Risultato:**
```
https://modena-news-xxxxx.vercel.app
```

---

## 5️⃣ Inizializza Dati (1 min)

**Apri nel browser:**
```
https://modena-news-backend.onrender.com/api/init-sample-data
```

Dovresti vedere:
```json
{"message": "Sample data initialized successfully"}
```

---

## ✅ FATTO!

Apri la tua app:
```
https://modena-news-xxxxx.vercel.app
```

---

## 🆘 Problemi Comuni

**❌ Frontend bianco / errore 404:**
- Verifica Root Directory = `frontend` su Vercel
- Redeploy

**❌ Nessun dato visibile:**
- Controlla `REACT_APP_BACKEND_URL` su Vercel
- Deve terminare SENZA `/api`
- Esempio corretto: `https://xxx.onrender.com`
- Esempio SBAGLIATO: `https://xxx.onrender.com/api`

**❌ Backend lento al primo accesso:**
- Normale! Tier gratuito Render si spegne dopo 15 min
- Attendi 30 secondi per il riavvio

**❌ Errore MongoDB:**
- Verifica che `MONGO_URL` su Render sia corretto
- Controlla che IP 0.0.0.0/0 sia abilitato su Atlas

---

## 💡 Tips

- **Auto-deploy:** Ogni push su GitHub redeploya automaticamente!
- **Logs:** Render e Vercel hanno sezione logs per debug
- **Gratis per sempre:** MongoDB (512MB), Render (750h/mese), Vercel (illimitato)

---

Guida completa: Vedi `DEPLOYMENT_GUIDE.md`
