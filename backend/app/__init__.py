from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
from flask_cors import CORS
from flask_session import Session
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)

# SECRET KEY
app.config['SECRET_KEY'] = os.getenv("SECRET_KEY")

# DATABASE
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv("DATABASE_URI")

# FIX: ALLOW SESSION COOKIES TO WORK WITH REACT
app.config['SESSION_COOKIE_SAMESITE'] = "None"
app.config['SESSION_COOKIE_SECURE'] = False   # True only in HTTPS production
app.config['SESSION_COOKIE_HTTPONLY'] = True

# CORS FIX
CORS(
    app,
    supports_credentials=True,
    resources={r"/*": {"origins": "http://localhost:3000"}}
)

db = SQLAlchemy(app)
bcrypt = Bcrypt(app)

# IMPORT ROUTES
from app import routes