from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# "Connexion à la base MySQL 'clubsite' créée par Béatrix"
SQLALCHEMY_DATABASE_URL = "mysql+pymysql://root:@localhost:3306/clubsite"

engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# "Dépendance FastAPI pour ouvrir et fermer la session BDD à chaque requête"
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()