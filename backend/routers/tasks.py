from fastapi import APIRouter, Depends, status
from typing import List
from sqlalchemy.orm import Session
import schemas
from services.auth_service import get_current_user, get_db
from services.task_service import TaskService

router = APIRouter(prefix="/tasks", tags=["tasks"])

@router.get("", response_model=List[schemas.Task])
def list_tasks(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user),
):
    service = TaskService(db)
    return service.list_tasks(skip=skip, limit=limit)

@router.post("", response_model=schemas.Task, status_code=status.HTTP_201_CREATED)
def create_task(
    task_in: schemas.TaskCreate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user),
):
    service = TaskService(db)
    return service.create_task(task_in)

@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(
    task_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user),
):
    service = TaskService(db)
    return service.delete_task(task_id)
