from fastapi import HTTPException, status
from crud.task import TaskRepository
import schemas

class TaskService:
    def __init__(self, db):
        self.repo = TaskRepository(db)

    def list_tasks(self, skip: int = 0, limit: int = 100):
        return self.repo.get_all(skip=skip, limit=limit)

    def create_task(self, task_in: schemas.TaskCreate):
        return self.repo.create(task_in)

    def delete_task(self, task_id: int):
        if not self.repo.delete(task_id):
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Tarea no encontrada",
            )
        return None
