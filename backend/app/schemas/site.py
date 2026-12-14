from pydantic import BaseModel
from typing import Optional, List, Dict, Any

# "Données reçues depuis le formulaire de Béatrix pour créer/modifier un site"
class SiteCreate(BaseModel):
    compte_id: int
    slug: str
    style: int = 1
    variante: int = 1
    couleur1: str = "#1E3A8A"
    couleur2: str = "#F59E0B"
    nom_club: str
    sport: str
    slogan: Optional[str] = None
    description: Optional[str] = None
    annee_fondation: Optional[int] = None
    logo_url: Optional[str] = None
    banniere_url: Optional[str] = None
    adresse: Optional[str] = None
    code_postal: Optional[str] = None
    ville: Optional[str] = None
    email_contact: Optional[str] = None
    telephone: Optional[str] = None
    reseaux: Dict[str, Any] = {}
    actualites: List[Any] = []
    equipes: List[Any] = []
    joueurs: List[Any] = []
    staff: List[Any] = []
    evenements: List[Any] = []
    galeries: List[Any] = []
    partenaires: List[Any] = []

# "Données renvoyées par l'API avec l'ID généré"
class SiteResponse(SiteCreate):
    id: int

    class Config:
        from_attributes = True