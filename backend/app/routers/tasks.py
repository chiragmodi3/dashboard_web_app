from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import Optional
from ..models import Task, User
from ..schemas import TaskCreate, TaskOut
from ..deps import get_db, get_current_user

router = APIRouter()

@router.post("/", response_model=TaskOut)
def create_task(
    task: TaskCreate,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    new_task = Task(
    title=task.title,
    status=task.status or "pending",
    owner_id=user.id
)
    db.add(new_task)
    db.commit()
    db.refresh(new_task)
    return new_task


@router.get("/", response_model=list[TaskOut])
def list_tasks(
    search: Optional[str] = Query(None),
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    query = db.query(Task).filter(Task.owner_id == user.id)
    if search:
        query = query.filter(Task.title.contains(search))
    return query.all()


@router.put("/{task_id}", response_model=TaskOut)
def update_task(
    task_id: int,
    task: TaskCreate,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    t = db.query(Task).filter(
        Task.id == task_id,
        Task.owner_id == user.id
    ).first()

    if not t:
        raise HTTPException(404, "Task not found")

    t.title = task.title
    t.status = task.status
    db.commit()
    db.refresh(t)
    return t



@router.delete("/{task_id}", status_code=204)
def delete_task(
    task_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    t = db.query(Task).filter(
        Task.id == task_id,
        Task.owner_id == user.id
    ).first()

    if not t:
        raise HTTPException(status_code=404, detail="Task not found")

    db.delete(t)
    db.commit()
