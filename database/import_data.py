import pandas as pd
import mysql.connector


# CSV file path
CSV_FILE = "/home/muskan/business-listings-dashboard/backend/Data/cleaned_listings.csv"


# Connect to MySQL
connection = mysql.connector.connect(
    host="localhost",
    user="dashboard_user",
    password="dashboard_password",
    database="business_listings"
)

cursor = connection.cursor()


# Read cleaned CSV file
df = pd.read_csv(CSV_FILE)


print(f"Total records to import: {len(df)}")


# SQL insert query
insert_query = """
INSERT INTO listing_master
(
    business_name,
    category,
    city,
    address,
    phone,
    source
)
VALUES (%s, %s, %s, %s, %s, %s)
"""


# Insert each record
for _, row in df.iterrows():

    values = (
        row["business_name"],
        row["category"],
        row["city"],
        row["address"] if pd.notna(row["address"]) else None,
        row["phone"] if pd.notna(row["phone"]) else None,
        row["source"]
    )

    cursor.execute(
        insert_query,
        values
    )


# Save changes
connection.commit()


print(
    f"Successfully imported {len(df)} records into MySQL."
)


# Close connection
cursor.close()
connection.close()


print("Database connection closed.")