from sqlalchemy import Column, Integer, String, Float, ForeignKey
from app.config.database import Base


class Sale(Base):
    __tablename__ = "sales"
    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"))
    date = Column(String)
    month = Column(String)
    quantity = Column(Integer)
    total_price = Column(Float)
