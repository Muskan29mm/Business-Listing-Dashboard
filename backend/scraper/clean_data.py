# Python script to clean the data from the scraped listings CSV file. It removes empty rows, cleans text columns, standardizes phone numbers, and eliminates duplicate listings. The cleaned data is saved to a new CSV file for further analysis or use in the application.
import pandas as pd


# Input and output paths
input_path = "/home/muskan/business-listings-dashboard/backend/Data/listings.csv"
output_path = "/home/muskan/business-listings-dashboard/backend/Data/cleaned_listings.csv"


# Read the scraped dataset
df = pd.read_csv(input_path)

print("Original rows:", len(df))


# Remove completely empty rows
df = df.dropna(how="all")


# Clean text columns
text_columns = [
    "business_name",
    "category",
    "city",
    "address",
    "source"
]

for column in text_columns:
    df[column] = (
        df[column]
        .fillna("")
        .astype(str)
        .str.strip()
        .str.replace(r"\s+", " ", regex=True)
    )


# Clean phone numbers
df["phone"] = (
    df["phone"]
    .fillna("")
    .astype(str)
    .str.strip()
)


# Remove records without a business name
df = df[df["business_name"] != ""]


# Remove duplicate listings
df = df.drop_duplicates(
    subset=[
        "business_name",
        "category",
        "city"
    ]
)


# Reset index
df = df.reset_index(drop=True)


# Save cleaned data
df.to_csv(
    output_path,
    index=False
)


print("Cleaned rows:", len(df))
print("Removed rows:", 5935 - len(df))
print(f"Cleaned file saved to: {output_path}")