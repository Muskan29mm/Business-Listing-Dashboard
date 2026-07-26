# Business Listings Dashboard

## Project Overview

Business Listings Dashboard is a full-stack web application that collects, cleans, stores, analyzes, and visualizes business listing data.

The project uses OpenStreetMap as the source of business listing data. Data is accessed programmatically through the Overpass API, cleaned and structured, stored in CSV format and a MySQL database, and then visualized through an interactive React dashboard.

The dashboard provides useful business insights such as total listings, top categories, top cities, and category and city distributions.

---

## Data Collection

### Source

The project uses **OpenStreetMap** as the source of business listing data.

Data is accessed programmatically through the **Overpass API**:

The data collection script is located in the scraper/ folder.

```text
https://overpass-api.de/api/interpreter
```

The scraping script collects business listings from multiple Indian cities and categories.

### Cities Covered

* Delhi
* Mumbai
* Bengaluru
* Hyderabad
* Chennai
* Kolkata
* Pune
* Chandigarh
* Amritsar
* Patiala

### Business Categories

* Restaurant
* Gym
* Hotel
* Salon
* Clinic

### Data Fields

The collected data includes:

* Business Name
* Category
* City
* Address
* Phone
* Source

### Data Cleaning

The collected data is processed using Pandas.

The cleaning process includes:

* Removing duplicate records
* Handling missing values
* Cleaning text fields
* Removing unnecessary spaces
* Structuring the data into a consistent format

The cleaned data is saved as a CSV file.

---

## Features

* Import and store business listings in a MySQL database
* REST APIs built using FastAPI
* Interactive dashboard built using React
* Summary cards displaying:

  * Total Listings
  * Top Category
  * Top City
* Category and city-based data visualizations
* Responsive dashboard design
* Clean and structured business listing data

---

## Tech Stack

### Frontend

* React
* Vite
* Recharts
* CSS

### Backend

* FastAPI
* Python
* SQLAlchemy
* PyMySQL

### Database

* MySQL

### Data Collection and Processing

* Python
* Requests
* Pandas
* OpenStreetMap
* Overpass API

---

## Project Structure

business-listings-dashboard/
│
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── requirements.txt
│   └── Data/
│       └── listings.csv
|       └── cleaned_listings.csv
|   |── scraper/
│       └── scraper.py
|       └── clean_data.py
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
|   └── App.css
|   └── App.jsx
|   └── main.jsx
│   └── index.css
|
├── database/
│   └── business_listings_dump.sql
│   └── import_data.py
├
│
└── README.md

---

## API Endpoints

| Method | Endpoint              | Description                                   |
| ------ | --------------------- | --------------------------------------------- |
| GET    | `/api/stats/total`    | Returns the total number of business listings |
| GET    | `/api/stats/category` | Returns category-wise statistics              |
| GET    | `/api/stats/city`     | Returns city-wise statistics                  |
| GET    | `/api/stats/source`   | Returns source-wise statistics                |
| GET    | `/api/listings`       | Returns business listing data                 |

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd business-listings-dashboard
```

---

## Database Setup

The project uses **MySQL** for storing business listing data.

A database dump file is included at:

```text
database/business_listings_dump.sql
```

### Create the Database

```sql
CREATE DATABASE business_listings;
```

### Restore the Database

```bash
mysql -u dashboard_user -p business_listings < database/business_listings_dump.sql
```

When prompted, enter the MySQL password configured for the database user.

### Database Connection

The backend database connection is configured in:

```text
backend/database.py
```

The database contains the cleaned and structured business listing data used by the dashboard.

---

## Backend Setup

From the project root:

```bash
cd backend

python -m venv venv

source venv/bin/activate

pip install -r requirements.txt
```

Then return to the project root:

```bash
cd ..

uvicorn backend.main:app --reload
```

Backend runs at:

```text
http://127.0.0.1:8000
```

Interactive API documentation is available at:

```text
http://127.0.0.1:8000/docs
```

---

## Frontend Setup

Open a separate terminal:

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

---

## Application Flow

```text
OpenStreetMap
      ↓
Overpass API
      ↓
Data Collection Script
      ↓
Data Cleaning
      ↓
CSV File
      ↓
MySQL Database
      ↓
FastAPI Backend
      ↓
React Frontend
      ↓
Business Listings Dashboard
```

---

## Dashboard

The dashboard provides visual insights into the collected business listing data.

It displays:

* Total number of business listings
* Top business category
* Top city
* Category distribution
* City-wise business listing distribution
* Source-wise business listing distribution

The dashboard provides a clean interface for understanding patterns in the collected business listing data.

---

## Database Dump

A MySQL database dump is included in:

```text
database/business_listings_dump.sql
```

This dump contains the database structure and stored business listing records required for the application.

The database dump can be used to recreate the database without running the data collection process again.
