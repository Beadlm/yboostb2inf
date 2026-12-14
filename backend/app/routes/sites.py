from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.clubsite import Site
from app.schemas.site import SiteCreate, SiteResponse

router = APIRouter(
    prefix="/sites",
    tags=["Sites"]
)

# "Route GET pour lister tous les sites de clubs"
@router.get("/", response_model=List[SiteResponse])
def obtenir_sites(db: Session = Depends(get_db)):
    return db.query(Site).all()

# "Route GET pour afficher un site via son slug (URL personnalisée)"
@router.get("/slug/{slug}", response_model=SiteResponse)
def obtenir_site_par_slug(slug: str, db: Session = Depends(get_db)):
    site = db.query(Site).filter(Site.slug == slug).first()
    if not site:
        raise HTTPException(status_code=404, detail="Site introuvable")
    return site

# "Route POST pour enregistrer un nouveau site en base MySQL"
@router.post("/", response_model=SiteResponse, status_code=201)
def creer_site(site: SiteCreate, db: Session = Depends(get_db)):
    existe = db.query(Site).filter(Site.slug == site.slug).first()
    if existe:
        raise HTTPException(status_code=400, detail="Ce slug est déjà utilisé")
    
    nouveau_site = Site(**site.model_dump())
    db.add(nouveau_site)
    db.commit()
    db.refresh(nouveau_site)
    return nouveau_site

# "Route PUT pour mettre à jour un site existant"
@router.put("/{site_id}", response_model=SiteResponse)
def modifier_site(site_id: int, site_modifie: SiteCreate, db: Session = Depends(get_db)):
    site = db.query(Site).filter(Site.id == site_id).first()
    if not site:
        raise HTTPException(status_code=404, detail="Site introuvable")
    
    for cle, valeur in site_modifie.model_dump().items():
        setattr(site, cle, valeur)
    
    db.commit()
    db.refresh(site)
    return site

# "Route DELETE pour supprimer un site"
@router.delete("/{site_id}")
def supprimer_site(site_id: int, db: Session = Depends(get_db)):
    site = db.query(Site).filter(Site.id == site_id).first()
    if not site:
        raise HTTPException(status_code=404, detail="Site introuvable")
    
    db.delete(site)
    db.commit()
    return {"message": "Site supprimé"}