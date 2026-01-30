from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
import pandas as pd
import io

from app.config.database import get_db
from .models import Sale

router = APIRouter(tags=["Sales"])

@router.post("/upload/sales")
async def upload_sales(file: UploadFile = File(...), db: Session = Depends(get_db)):
    # Validação
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="O arquivo deve ser um CSV.")

    try:
        content = await file.read()
        df = pd.read_csv(io.StringIO(content.decode('utf-8')))

        # Processamento
        df['date_obj'] = pd.to_datetime(df['date'])
        df['month_str'] = df['date_obj'].dt.strftime('%b') 
        sales_objects = []
        
        for _, row in df.iterrows():
            sales_objects.append(
                Sale(
                    id=int(row['id']),
                    product_id=int(row['product_id']), 
                    date=str(row['date']),
                    month=str(row['month_str']),
                    quantity=int(row['quantity']), 
                    total_price=float(row['total_price'])
                )
            )
        db.bulk_save_objects(sales_objects) 
        db.commit()

        return {"message": f"{len(sales_objects)} vendas importadas com sucesso!"}

    except Exception as e:
        db.rollback()
        print(f"Erro ao processar CSV: {e}")
        raise HTTPException(status_code=500, detail="Erro ao processar o arquivo. Verifique o formato.")

@router.get("/dashboard/stats")
def get_dashboard_stats(db: Session = Depends(get_db)):
    
    total_sales = db.query(func.count(Sale.id)).scalar()
    total_revenue = db.query(func.sum(Sale.total_price)).scalar() or 0
    sales_by_month_query = db.query(
        Sale.month, 
        func.sum(Sale.total_price)
    ).group_by(Sale.month).all()
    
    # Formata
    chart_data = [{"name": month, "val": total} for month, total in sales_by_month_query]
    
    # Ordenação
    order = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    chart_data.sort(key=lambda x: order.index(x["name"]) if x["name"] in order else 99)

    return {
        "total_sales_count": total_sales,
        "total_revenue": total_revenue,
        "chart_data": chart_data
    }