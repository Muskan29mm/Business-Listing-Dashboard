from fastapi import FastAPI
from sqlalchemy import text
from pydantic import BaseModel
from backend.database import engine
from typing import Optional, List
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Business Listings Dashboard API",
    description="API for business listings analytics",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Listing(BaseModel):

    business_name: str
    category: Optional[str] = None
    city: Optional[str] = None
    address: Optional[str] = None
    phone: Optional[str] = None
    source: Optional[str] = None

@app.get("/")
def root():

    return {
        "message": "Business Listings Dashboard API is running"
    }


@app.get("/api/stats/city")
def get_city_stats():

    query = text(
        """
        SELECT
            city,
            COUNT(*) AS count
        FROM listing_master
        GROUP BY city
        ORDER BY count DESC
        """
    )

    with engine.connect() as connection:

        result = connection.execute(query)

        data = []

        for row in result:

            data.append(
                {
                    "city": row.city,
                    "count": row.count
                }
            )

    return data

@app.get("/api/stats/category")
def get_category_stats():

    query = text(
        """
        SELECT
            category,
            COUNT(*) AS count
        FROM listing_master
        GROUP BY category
        ORDER BY count DESC
        """
    )

    with engine.connect() as connection:

        result = connection.execute(query)

        data = []

        for row in result:

            data.append(
                {
                    "category": row.category,
                    "count": row.count
                }
            )

    return data


@app.get("/api/stats/source")
def get_source_stats():

    query = text(
        """
        SELECT
            source,
            COUNT(*) AS count
        FROM listing_master
        GROUP BY source
        ORDER BY count DESC
        """
    )

    with engine.connect() as connection:

        result = connection.execute(query)

        data = []

        for row in result:

            data.append(
                {
                    "source": row.source,
                    "count": row.count
                }
            )

    return data


@app.get("/api/stats/total")
def get_total_listings():

    query = text(
        """
        SELECT COUNT(*) AS total
        FROM listing_master
        """
    )

    with engine.connect() as connection:

        result = connection.execute(query)

        row = result.fetchone()

    return {
        "total_listings": row.total
    }


@app.get("/api/listings")
def get_listings():

    query = text(
        """
        SELECT
            id,
            business_name,
            category,
            city,
            address,
            phone,
            source,
            created_at
        FROM listing_master
        ORDER BY id
        """
    )

    with engine.connect() as connection:

        result = connection.execute(query)

        data = []

        for row in result:

            data.append(
                {
                    "id": row.id,
                    "business_name": row.business_name,
                    "category": row.category,
                    "city": row.city,
                    "address": row.address,
                    "phone": row.phone,
                    "source": row.source,
                    "created_at": row.created_at
                }
            )

    return data


@app.post("/api/listings/bulk")
def bulk_insert_listings(listings: List[Listing]):

    query = text(
        """
        INSERT INTO listing_master
        (
            business_name,
            category,
            city,
            address,
            phone,
            source
        )
        VALUES
        (
            :business_name,
            :category,
            :city,
            :address,
            :phone,
            :source
        )
        """
    )

    data = [
        listing.model_dump()
        for listing in listings
    ]

    with engine.begin() as connection:

        connection.execute(
            query,
            data
        )

    return {
        "message": "Listings inserted successfully",
        "inserted_count": len(data)
    }

@app.get("/api/stats/category-city")
def get_category_city_stats():

    query = text(
        """
        SELECT
            city,
            category,
            COUNT(*) AS count
        FROM listing_master
        GROUP BY city, category
        ORDER BY city, category
        """
    )

    with engine.connect() as connection:

        result = connection.execute(query)

        data = []

        for row in result:

            data.append(
                {
                    "city": row.city,
                    "category": row.category,
                    "count": row.count
                }
            )

    return data


@app.get("/api/stats/time")
def get_time_stats():

    query = text(
        """
        SELECT
            DATE(created_at) AS date,
            COUNT(*) AS count
        FROM listing_master
        GROUP BY DATE(created_at)
        ORDER BY date
        """
    )

    with engine.connect() as connection:
        result = connection.execute(query)

        data = []

        for row in result:
            data.append({
                "date": str(row.date),
                "count": row.count
            })

    return data