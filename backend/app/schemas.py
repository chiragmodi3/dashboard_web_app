from pydantic import BaseModel, EmailStr, ConfigDict
from typing import Optional

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    name: str

class UserLogin(BaseModel):   
    email: EmailStr
    password: str

class UserOut(BaseModel):
    id: int
    email: EmailStr
    name: str

    model_config = ConfigDict(from_attributes=True)

class UserUpdate(BaseModel):
    name: str

class TaskCreate(BaseModel):
    title: str
    status: Optional[str] = "pending"

class TaskOut(BaseModel):
    id: int
    title: str
    status: str

    class Config:
        from_attributes = True
