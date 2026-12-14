from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import sites

app = FastAPI(title="ClubSite API")

# "Autorise le frontend React (Vite) à communiquer avec l'API"
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(sites.router)

@app.get("/")
def accueil():
    return {"message": "Bienvenue sur ClubSite API"}