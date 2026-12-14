from fastapi import APIRouter, HTTPException
from typing import List
from app.schemas.club import ClubCreate, ClubResponse

router = APIRouter(
    prefix="/clubs",
    tags=["Clubs"]
)

# "Base de données temporaire en mémoire"
faux_clubs = [
    {
        "id": 1,
        "name": "Volley Club Lille",
        "sport": "Volleyball",
        "city": "Lille",
        "description": "Club amateur convivial ouvert à tous.",
        "primary_color": "#0055A4",
        "secondary_color": "#FFFFFF",
        "contact_email": "contact@vclille.fr"
    }
]

# "Route GET pour récupérer tous les clubs"
@router.get("/", response_model=List[ClubResponse])
def obtenir_clubs():
    return faux_clubs

# "Route GET pour récupérer un club précis via son ID"
@router.get("/{club_id}", response_model=ClubResponse)
def obtenir_un_club(club_id: int):
    for club in faux_clubs:
        if club["id"] == club_id:
            return club
    raise HTTPException(status_code=404, detail="Club introuvable")

# "Route POST pour créer un nouveau club depuis le formulaire"
@router.post("/", response_model=ClubResponse, status_code=201)
def creer_club(club: ClubCreate):
    nouvel_id = max([c["id"] for c in faux_clubs], default=0) + 1
    nouveau_club = {"id": nouvel_id, **club.model_dump()}
    faux_clubs.append(nouveau_club)
    return nouveau_club

# "Route PUT pour modifier un club existant"
@router.put("/{club_id}", response_model=ClubResponse)
def modifier_club(club_id: int, club_modifie: ClubCreate):
    for index, club in enumerate(faux_clubs):
        if club["id"] == club_id:
            faux_clubs[index] = {"id": club_id, **club_modifie.model_dump()}
            return faux_clubs[index]
    raise HTTPException(status_code=404, detail="Club introuvable")

# "Route DELETE pour supprimer un club"
@router.delete("/{club_id}")
def supprimer_club(club_id: int):
    for index, club in enumerate(faux_clubs):
        if club["id"] == club_id:
            faux_clubs.pop(index)
            return {"message": "Club supprimé"}
    raise HTTPException(status_code=404, detail="Club introuvable")