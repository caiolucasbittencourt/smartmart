from fastapi import APIRouter, UploadFile, File, Depends
from sqlalchemy.orm import Session
import pandas as pd
import io

from app.config.database import get_db
from .models import Sale

router = APIRouter(tags=["Sales"])

@router.post("/upload/sales")
async def upload_sales(file: UploadFile = File(...), db: Session = Depends(get_db)):
    content = await file.read()
    df = pd.read_csv(io.StringIO(content.decode('utf-8')))
    
    # Lógica de processamento
    df['date_obj'] = pd.to_datetime(df['date'])
    df['month_str'] = df['date_obj'].dt.strftime('%b') 
    
    for _, row in df.iterrows():
        sale = Sale(
            id=row['id'],
            product_id=row['product_id'], 
            date=row['date'],
            month=row['month_str'],
            quantity=row['quantity'], 
            total_price=row['total_price']
        )
        db.merge(sale)
    db.commit()
    return {"message": "Vendas importadas!"}

@router.get("/dashboard/stats")
def get_dashboard_stats(db: Session = Depends(get_db)):
    total_sales = db.query(Sale).count()
    revenue = db.query(Sale).with_entities(Sale.total_price).all()
    total_revenue = sum([r[0] for r in revenue]) if revenue else 0
    
    # Agrupamento
    sales_by_month = {}
    all_sales = db.query(Sale).all()
    for sale in all_sales:
        m = sale.month
        if m not in sales_by_month:
            sales_by_month[m] = 0
        sales_by_month[m] += sale.total_price
    
    chart_data = [{"name": k, "val": v} for k, v in sales_by_month.items()]
    
    order = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    chart_data.sort(key=lambda x: order.index(x["name"]) if x["name"] in order else 99)

    return {
        "total_sales_count": total_sales,
        "total_revenue": total_revenue,
        "chart_data": chart_data
    }