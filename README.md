📊 Cloud Spend Dashboard

A full-stack application to track, filter, search, and sort cloud spending data across services like AWS, Azure, and GCP.
Built with:

Frontend: React (Vite), Axios

Backend: Node.js, Express

Database: MongoDB

API Layer: REST API


✨ Features Completed
📊 Data Display : Structured table with detailed spend records
🔍 Advanced Filtering : Filter by cloud provider, team, environment, date range
📈 Interactive Charts : Monthly spend trends with visual analytics
⬆️⬇️ Column Sorting	: Sort by cost, date, and other fields
⭐ Detail View : Clicking on a table row opens a modal dialog
📄 Pagination : Server-side pagination with custom page sizes
📱 Responsive UI : Mobile-first design with Tailwind CSS
⚡ Real-time Updates	: Live data filtering and sorting
📊 Summary Dashboard : Cloud-wise spending breakdown and totals
🎨 Modern UI/UX	: Gradient designs, hover effects, animations



🚀 Backend Setup (Node + Express + MongoDB)
1️⃣ Navigate to the backend folder
cd backend

2️⃣ Install Dependencies
npm install

3️⃣ Create .env file
PORT=4500
4️⃣ Start the Server
npm start


🖥️ Frontend Setup (React + Vite)
1️⃣ Navigate to frontend folder
cd ../frontend

2️⃣ Install Dependencies
npm install

3️⃣ Create .env file
VITE_API_URL=http://localhost:5000

4️⃣ Start Application
npm run dev


App runs at:

http://localhost:5173/