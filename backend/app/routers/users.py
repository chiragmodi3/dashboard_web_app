from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..deps import get_db, get_current_user
from ..schemas import UserOut, UserUpdate

router = APIRouter(prefix="/me", tags=["Profile"])

@router.get("/", response_model=UserOut)
def get_profile(user=Depends(get_current_user)):
    return user

@router.put("/", response_model=UserOut)
def update_profile(
    data: UserUpdate,
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    user.name = data.name
    db.commit()
    db.refresh(user)
    return user
