🛒 Full-Stack E-Commerce Website (React + Flask)

This is a complete full-stack ecommerce web application built using:
	•	Frontend: React (Vite/CRA), React Router
	•	Backend: Flask, SQLAlchemy, SQLite
	•	Auth: Sessions + Cookies
	•	Admin Panel: Add products, manage categories, view items
	•	User Side: Cart, Wishlist, Product Page, Category Page, Search, etc.

⸻

🚀 Features

🧑‍💻 User Features
	•	Browse products & categories
	•	View product details
	•	Add items to cart
	•	View and remove items from cart
	•	Wishlist support
	•	Search products
	•	Responsive design (mobile + laptop)

🛠️ Admin Features
	•	Admin login
	•	Add new product
	•	Edit product
	•	Upload multiple product images (coming soon)
	•	Manage categories

⚙️ Technical Stack

Frontend:
	•	React
	•	React Router
	•	CSS
	•	Fetch API
	•	State management with Hooks

Backend:
	•	Flask
	•	SQLAlchemy ORM
	•	Flask-Bcrypt
	•	Sessions with cookies
	•	CORS enabled
	•	REST API

PROJECT STRUCTURE

project-root/
│
├── backend/
│   ├── app/
│   │   ├── _init_.py
│   │   ├── models.py
│   │   ├── routes.py
│   │   └── static/images/   ← all images stored here
│   ├── users.db
│   ├── venv/ (ignored)
│   └── run.py
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── node_modules/ (ignored)
│
├── README.md   ← THIS FILE
└── .gitignore

🛠️ Installation

📌 1. Clone the repo
git clone https://github.com/hardiktyagi001/shopeasy-fullstack.git


🐍 Backend Setup (Flask)

1️⃣ Install dependencies
cd backend
pip install -r requirements.txt

2️⃣ Run backend server
python run.py


⚛️ Frontend Setup (React)

1️⃣ Install dependencies
[5:07 pm, 11/12/2025] Hardik 💛: cd frontend
npm install
[5:07 pm, 11/12/2025] Hardik 💛: 2️⃣ Run frontend
[5:07 pm, 11/12/2025] Hardik 💛: npm start

🔐 Environment & Secrets

You should not commit the following:
	•	Virtual environment (venv)
	•	SQLite DB (users.db)
	•	Node modules
	•	API keys (if added later)
	•	.env files

Use a root-level .gitignore like this:
# Python
venv/
_pycache_/
*.pyc
users.db

# Node / React
node_modules/
build/

# OS
.DS_Store

# Env files
.env
.env.*


🧩 Future Improvements
	•	Multi-image product gallery
	•	Payment gateway simulation (Paytm/UPI fake)
	•	Reviews & ratings
	•	Admin dashboard analytics
	•	JWT-based authentication

⸻

🤝 Contribute

Feel free to fork and make improvements!

⸻

⭐ Show Support

If you like this project, give it a star ⭐ on GitHub!