from datetime import timedelta

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

import schemas
from services.auth_service import (
    ACCESS_TOKEN_EXPIRE_MINUTES,
    AuthService,
    create_access_token,
    get_current_user,
    get_db,
)

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/login", response_model=schemas.Token)
def login(login_data: schemas.LoginRequest, db: Session = Depends(get_db)):
    service = AuthService(db)
    user = service.authenticate(login_data.username, login_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token = create_access_token(
        data={"sub": user.username},
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES),
    )
    return {"access_token": access_token, "token_type": "bearer"}

@router.post("/register", response_model=schemas.UserOut, status_code=status.HTTP_201_CREATED)
def register(user_in: schemas.UserCreate, db: Session = Depends(get_db)):
    service = AuthService(db)
    return service.register(user_in.username, user_in.password)

@router.post("/password-reset", status_code=status.HTTP_204_NO_CONTENT)
def password_reset(reset_in: schemas.PasswordReset, db: Session = Depends(get_db)):
    service = AuthService(db)
    service.reset_password(reset_in.username, reset_in.new_password)
    return None

@router.get("/me", response_model=schemas.UserOut)
def read_me(current_user = Depends(get_current_user)):
    return current_user
