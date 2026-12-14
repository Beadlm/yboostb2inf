from fastapi import FastAPI
from app.routes import clubs 

app = FastAPI(title="ClubsSite API")
app.include_router(clubs.router)

@app.get("/")
def accueil():
    return {"message": "message bienvenue"}
