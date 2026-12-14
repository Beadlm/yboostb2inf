from fastapi import APIRouter

router = APIRouter(
    prefix="/clubs",
    tags=["Clubs"]  
)

@router.get("/")
def obtenir_clubs():
    return [
        {id: 1,"nom": "club de volley"},
        {id: 2,"nom": "club de football"}
    ]