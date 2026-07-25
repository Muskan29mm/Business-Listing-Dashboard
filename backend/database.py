from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker


# MySQL database URL
DATABASE_URL = (
    "mysql+pymysql://"
    "dashboard_user:dashboard_password"
    "@localhost:3306/"
    "business_listings"
)


# Create database engine
engine = create_engine(
    DATABASE_URL
)


# Create database session
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)


# Dependency for database sessions
def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()