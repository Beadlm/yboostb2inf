from pydantic import BaseModel
from typing import Optional

# "Données attendues lors de la création ou modification d'un club"
class ClubCreate(BaseModel):
    name: str
    sport: str
    city: str
    description: Optional[str] = None
    primary_color: str = "#1E40AF"
    secondary_color: str = "#FFFFFF"
    contact_email: str

# "Données renvoyées par l'API (avec l'ID généré)"
class ClubResponse(ClubCreate):
    id: int