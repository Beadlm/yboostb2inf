from sqlalchemy import Column, Integer, SmallInteger, String, Text, DateTime, ForeignKey, JSON
from sqlalchemy.sql import func
from app.database import Base

# "Modèle de la table 'comptes'"
class Compte(Base):
    __tablename__ = "comptes"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(190), unique=True, nullable=False)
    mot_de_passe_hash = Column(String(255), nullable=False)
    prenom = Column(String(80), nullable=False)
    nom = Column(String(80), nullable=False)
    cree_le = Column(DateTime, server_default=func.now())

# "Modèle de la table 'sites'"
class Site(Base):
    __tablename__ = "sites"

    id = Column(Integer, primary_key=True, index=True)
    compte_id = Column(Integer, ForeignKey("comptes.id", ondelete="CASCADE"), nullable=False)
    slug = Column(String(80), unique=True, nullable=False)

    style = Column(SmallInteger, default=1, nullable=False)
    variante = Column(SmallInteger, default=1, nullable=False)
    couleur1 = Column(String(7), default="#1E3A8A", nullable=False)
    couleur2 = Column(String(7), default="#F59E0B", nullable=False)

    nom_club = Column(String(120), nullable=False)
    sport = Column(String(60), nullable=False)
    slogan = Column(String(160), nullable=True)
    description = Column(Text, nullable=True)
    annee_fondation = Column(SmallInteger, nullable=True)
    logo_url = Column(String(500), nullable=True)
    banniere_url = Column(String(500), nullable=True)

    adresse = Column(String(200), nullable=True)
    code_postal = Column(String(10), nullable=True)
    ville = Column(String(100), nullable=True)
    email_contact = Column(String(190), nullable=True)
    telephone = Column(String(30), nullable=True)
    reseaux = Column(JSON, default=dict, nullable=False)

    actualites = Column(JSON, default=list, nullable=False)
    equipes = Column(JSON, default=list, nullable=False)
    joueurs = Column(JSON, default=list, nullable=False)
    staff = Column(JSON, default=list, nullable=False)
    evenements = Column(JSON, default=list, nullable=False)
    galeries = Column(JSON, default=list, nullable=False)
    partenaires = Column(JSON, default=list, nullable=False)

    cree_le = Column(DateTime, server_default=func.now())
    modifie_le = Column(DateTime, server_default=func.now(), onupdate=func.now())