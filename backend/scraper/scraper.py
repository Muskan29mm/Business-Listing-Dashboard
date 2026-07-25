import requests
import pandas as pd
import time


OVERPASS_URL = "https://overpass-api.de/api/interpreter"


# Indian cities with approximate bounding boxes
CITIES = {
    "Delhi": (28.40, 76.80, 28.90, 77.35),
    "Mumbai": (18.85, 72.75, 19.30, 73.10),
    "Bengaluru": (12.80, 77.40, 13.15, 77.80),
    "Hyderabad": (17.25, 78.25, 17.60, 78.65),
    "Chennai": (12.80, 80.05, 13.25, 80.35),
    "Kolkata": (22.40, 88.20, 22.75, 88.55),
    "Pune": (18.35, 73.65, 18.70, 74.00),
    "Chandigarh": (30.60, 76.65, 30.85, 76.90),
    "Amritsar": (31.55, 74.70, 31.75, 74.95),
    "Patiala": (30.25, 76.25, 30.45, 76.55)
}


# OpenStreetMap tags for our categories
CATEGORIES = {
    "Restaurant": '["amenity"="restaurant"]',
    "Gym": '["leisure"="fitness_centre"]',
    "Hotel": '["tourism"="hotel"]',
    "Salon": '["shop"="hairdresser"]',
    "Clinic": '["amenity"="clinic"]'
}


def get_listings(city, category, tag, bbox):
    """
    Collect business listings for one category in one city.
    """

    south, west, north, east = bbox

    query = f"""
    [out:json][timeout:60];

    (
      node{tag}({south},{west},{north},{east});
      way{tag}({south},{west},{north},{east});
    );

    out center;
    """

    headers = {
        "User-Agent": "BusinessListingsDashboard/1.0"
    }

    try:

        response = requests.post(
            OVERPASS_URL,
            data={"data": query},
            headers=headers,
            timeout=120
        )

        response.raise_for_status()

        data = response.json()

        listings = []

        for place in data.get("elements", []):

            tags = place.get("tags", {})

            business_name = tags.get("name")

            if not business_name:
                continue

            # Extract address information
            address_parts = [
                tags.get("addr:housenumber"),
                tags.get("addr:street"),
                tags.get("addr:suburb"),
                tags.get("addr:city")
            ]

            address = ", ".join(
                part for part in address_parts if part
            )

            # Extract phone number
            phone = (
                tags.get("phone")
                or tags.get("contact:phone")
            )

            listing = {
                "business_name": business_name,
                "category": category,
                "city": city,
                "address": address,
                "phone": phone,
                "source": "OpenStreetMap"
            }

            listings.append(listing)

        print(
            f"{city} - {category}: "
            f"{len(listings)} listings collected"
        )

        return listings

    except requests.exceptions.RequestException as error:

        print(
            f"Error collecting {category} "
            f"from {city}: {error}"
        )

        return []


def main():

    all_listings = []

    for city, bbox in CITIES.items():

        for category, tag in CATEGORIES.items():

            listings = get_listings(
                city,
                category,
                tag,
                bbox
            )

            all_listings.extend(listings)

            # Small delay between requests
            time.sleep(2)


    # Convert data into DataFrame
    df = pd.DataFrame(all_listings)


    if df.empty:

        print("No listings collected.")

        return


    # Remove duplicate records
    df = df.drop_duplicates(
        subset=[
            "business_name",
            "city",
            "category"
        ]
    )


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
        )


    # Save final CSV
    output_path = "/home/muskan/business-listings-dashboard/backend/Data/listings.csv"

    df.to_csv(
        output_path,
        index=False
    )


    print("\n" + "=" * 50)

    print(
        f"Total unique listings collected: {len(df)}"
    )

    print(
        f"CSV saved to: {output_path}"
    )

    print("=" * 50)


if __name__ == "__main__":

    main()