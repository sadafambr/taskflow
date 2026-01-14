from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from .. import database, models, schemas, auth
from sqlalchemy import or_

router = APIRouter(prefix="/api/tasks", tags=["tasks"])

@router.get("/", response_model=List[schemas.TaskResponse])
def get_tasks(
    category: Optional[str] = None,
    priority: Optional[str] = None,
    status: Optional[str] = None,
    search: Optional[str] = None,
    current_user: models.User = Depends(auth.get_current_user),
    db: Session = Depends(database.get_db)
):
    query = db.query(models.Task).filter(models.Task.user_id == current_user.id)
    
    if category and category != "All":
        query = query.filter(models.Task.category == category)
    if priority and priority != "All":
        query = query.filter(models.Task.priority == priority)
    if status and status != "All":
        query = query.filter(models.Task.status == status)
    if search:
        query = query.filter(
            or_(
                models.Task.title.contains(search),
                models.Task.description.contains(search)
            )
        )
        
    # Sort by created_at desc by default
    return query.order_by(models.Task.created_at.desc()).all()

@router.post("/", response_model=schemas.TaskResponse)
def create_task(
    task: schemas.TaskCreate,
    current_user: models.User = Depends(auth.get_current_user),
    db: Session = Depends(database.get_db)
):
    db_task = models.Task(**task.model_dump(), user_id=current_user.id)
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

@router.get("/{id}", response_model=schemas.TaskResponse)
def get_task(
    id: int,
    current_user: models.User = Depends(auth.get_current_user),
    db: Session = Depends(database.get_db)
):
    task = db.query(models.Task).filter(models.Task.id == id, models.Task.user_id == current_user.id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return task

@router.put("/{id}", response_model=schemas.TaskResponse)
def update_task(
    id: int,
    task_update: schemas.TaskUpdate,
    current_user: models.User = Depends(auth.get_current_user),
    db: Session = Depends(database.get_db)
):
    task_query = db.query(models.Task).filter(models.Task.id == id, models.Task.user_id == current_user.id)
    task = task_query.first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    update_data = task_update.model_dump(exclude_unset=True)
    task_query.update(update_data)
    db.commit()
    db.refresh(task)
    return task

@router.delete("/{id}")
def delete_task(
    id: int,
    current_user: models.User = Depends(auth.get_current_user),
    db: Session = Depends(database.get_db)
):
    task_query = db.query(models.Task).filter(models.Task.id == id, models.Task.user_id == current_user.id)
    task = task_query.first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    task_query.delete(synchronize_session=False)
    db.commit()
    return {"message": "Task deleted"}

@router.patch("/{id}/status")
def update_task_status(
    id: int,
    status: str,
    current_user: models.User = Depends(auth.get_current_user),
    db: Session = Depends(database.get_db)
):
    task_query = db.query(models.Task).filter(models.Task.id == id, models.Task.user_id == current_user.id)
    task = task_query.first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    task.status = status
    db.commit()
    return {"message": "Status updated"}
