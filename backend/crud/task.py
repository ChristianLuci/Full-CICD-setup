from sqlalchemy.orm import Session

import models
import schemas


class TaskRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_all(self, skip: int = 0, limit: int = 100):
        return self.db.query(models.Task).offset(skip).limit(limit).all()

    def create(self, task_in: schemas.TaskCreate) -> models.Task:
        db_task = models.Task(**task_in.model_dump())
        self.db.add(db_task)
        self.db.commit()
        self.db.refresh(db_task)
        return db_task

    def delete(self, task_id: int) -> bool:
        db_task = self.db.query(models.Task).filter(models.Task.id == task_id).first()
        if not db_task:
            return False
        self.db.delete(db_task)
        self.db.commit()
        return True
