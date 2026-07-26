# Business Listings Dashboard

## Project Overview

Business Listings Dashboard is a full-stack web application that imports, stores, analyzes, and visualizes business listing data. The dashboard provides interactive charts, filtering, searching, pagination, and CSV export to help users explore business information efficiently.

---

## Features

* Import business listings into a PostgreSQL database
* REST APIs built using FastAPI
* Interactive dashboard built with React
* Summary cards displaying:

  * Total Listings
  * Total Categories
  * Total Locations
  * Total Sources
  * Top Category
  * Top City
* Category Distribution Pie Chart
* Listings by Category Bar Chart
* Listings by City Bar Chart
* Listings by Source Bar Chart
* Search businesses by name, category, or city
* Filter by:

  * Category
  * City
  * Source
* Pagination for business listings
* Export filtered data to CSV
* Clear Filters functionality
* Responsive dashboard design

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

### Database

* PostgreSQL

---


## API Endpoints

| Method | Endpoint              | Description                               |
| ------ | --------------------- | ----------------------------------------- |
| GET    | `/api/stats/total`    | Returns total number of business listings |
| GET    | `/api/stats/category` | Returns category-wise statistics          |
| GET    | `/api/stats/city`     | Returns city-wise statistics              |
| GET    | `/api/stats/source`   | Returns source-wise statistics            |
| GET    | `/api/listings`       | Returns all business listings             |

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd business-listings-dashboard
```

### Backend Setup

From the project root:

cd backend

python -m venv venv

source venv/bin/activate

pip install -r requirements.txt

Then return to the project root and start the backend:

cd ..

uvicorn backend.main:app --reload

Backend runs at:

http://127.0.0.1:8000

---

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## Dashboard Features

* Interactive data visualization
* Responsive layout
* Search and filter business listings
* Export filtered records to CSV
* Pagination
* Summary statistics
* Clean and modern UI

---

## Screenshots

Add screenshots of:

* Dashboard Overview
* Summary Cards
* Charts
* Business Listings Table
* Search & Filters
* Export CSV

---

## Demo Video

Add the demo video link here after recording.

---

## Future Improvements

* Column sorting
* Authentication
* Date range filters
* Advanced analytics
* Download charts as images
* Dark mode

---

## Author

**Muskan Mittal**
