from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config.database import engine, Base

# Importar modelos para garantir que o SQLAlchemy crie as tabelas
from app.features.inventory import models as inventory_models
from app.features.sales import models as sales_models
from app.features.inventory.router import router as inventory_router
from app.features.sales.router import router as sales_router

# Tabelas
Base.metadata.create_all(bind=engine)

app = FastAPI(title="SmartMart API")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(inventory_router)
app.include_router(sales_router)