# 📊 Cloud Spend Dashboard

A full-stack application to track, filter, search, and sort cloud spending data across services like AWS, Azure, and GCP.

---

### 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React (Vite), Axios, Tailwind CSS |
| Backend | Node.js, Express |
| API | REST API |
| Data Source | Static JSON file |

---

## ✨ Features Completed

| Feature | Status |
|--------|--------|
| 📊 Data Display – Structured table with detailed spend records | ✅ |
| 🔍 Advanced Filtering – Filter by cloud provider, team, environment, month | ✅ |
| ⬆️⬇️ Column Sorting – Sort by cost and date | ✅ |
| ⭐ Detail View – Modal on row click with full details + short explanation | ⭐ Bonus Added |
| 📈 Interactive Charts – Spend breakdown by provider and month | ⭐ Bonus Added |
| 📄 Clean UI – Labels, headings, and readable layout | ✅ |
| 📱 Responsive UI (Mobile-first with Tailwind CSS) | ✅ |
| 🔧 Query Params Support → `/api/spend?cloud=AWS&team=Data` | 🏷️ Bonus API Filtering |
| 📍 Summary View – Total spend + top services | ✅ |

---

## 🚀 Backend Setup (Node + Express)

```bash
# 1️⃣ Navigate to backend folder
cd backend

# 2️⃣ Install dependencies
npm install

# 3️⃣ Create .env file
PORT=4500

# 4️⃣ Start server
npm start

Backend runs at : http://localhost:4500/
```
## 🖥️ Frontend Setup (React + Vite)
```bash
1️⃣ Navigate to frontend folder
cd ../frontend

2️⃣ Install Dependencies
npm install, npm i axios, npm i tailwindcss @tailwindcss/vite

3️⃣ Create .env file
VITE_API_URL=http://localhost:4500

4️⃣ Start Application
npm run dev


Frontend runs at : http://localhost:5173/
```

## 📹 Demo Video
Watch the Application in Action
I've created a comprehensive demo video showing all the features of the CloudSpend Dashboard:

🎥[Working_Video](https://drive.google.com/file/d/1bIIvWvyRydF11OHUtGLCBpKsRy7Y2ihm/view?usp=drive_link)