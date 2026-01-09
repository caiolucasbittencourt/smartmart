from fastapi import APIRouter, UploadFile, File, Depends
from sqlalchemy.orm import Session
import pandas as pd
import io

from app.config.database import get_db
from .models import Category, Product

router = APIRouter(tags=["Inventory"])

@router.post("/upload/categories")
async def upload_categories(file: UploadFile = File(...), db: Session = Depends(get_db)):
    content = await file.read()
    df = pd.read_csv(io.StringIO(content.decode('utf-8')))
    
    for _, row in df.iterrows():
        cat = Category(id=row['id'], name=row['name'])
        db.merge(cat)
    db.commit()
    return {"message": "Categorias importadas!"}

@router.post("/upload/products")
async def upload_products(file: UploadFile = File(...), db: Session = Depends(get_db)):
    content = await file.read()
    df = pd.read_csv(io.StringIO(content.decode('utf-8')))
    
    for _, row in df.iterrows():
        prod = Product(
            id=row['id'], 
            name=row['name'], 
            description=row.get('description', ''), 
            brand=row.get('brand', ''),
            category_id=row['category_id'], 
            price=row['price']
        )
        db.merge(prod)
    db.commit()
    return {"message": "Produtos importados!"}

@router.get("/products")
def get_products(db: Session = Depends(get_db)):
    return db.query(Product).all()