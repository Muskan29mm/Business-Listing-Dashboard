import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

function App() {
  const [totalListings, setTotalListings] = useState(0);
  const [totalCategories, setTotalCategories] = useState(0);
  const [totalCity, setTotalCity] = useState(0);

  const [categoryStats, setCategoryStats] = useState([]);
  const [cityStats, setCityStats] = useState([]);
  const [sourceStats, setSourceStats] = useState([]);
  const [listings, setListings] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedSource, setSelectedSource] = useState("");

  const [totalSources, setTotalSources] = useState(0);

  const [currentPage, setCurrentPage] = useState(1);
  const listingsPerPage = 25;

  const [topCategory, setTopCategory] = useState("");
  const [topCity, setTopCity] = useState("");


  // Fetch total listings
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/stats/total")
      .then((response) => {
        console.log("Response status:", response.status);
        return response.json();
      })
      .then((data) => {
        console.log("API data:", data);
        setTotalListings(data.total_listings);
      })
      .catch((error) => {
        console.error("Error fetching total listings:", error);
      });
  }, []);


  // Fetch category statistics
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/stats/category")
      .then((response) => response.json())
      .then((data) => {
        setTotalCategories(data.length);
        setCategoryStats(data);

        if (data.length > 0) {
          setTopCategory(data[0].category);
        }
      })
      .catch((error) => {
        console.error("Error fetching category stats:", error);
      });
  }, []);


  // Fetch city statistics
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/stats/city")
      .then((response) => response.json())
      .then((data) => {
        setTotalCity(data.length);
        setCityStats(data);

        if (data.length > 0) {
          setTopCity(data[0].city);
        }
      })
      .catch((error) => {
        console.error("Error fetching city stats:", error);
      });
  }, []);


  // Fetch source statistics
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/stats/source")
      .then((response) => response.json())
      .then((data) => {
        setTotalSources(data.length);
        setSourceStats(data);
      })
      .catch((error) => {
        console.error("Error fetching source stats:", error);
      });
  }, []);


  // Fetch listings
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/listings")
      .then((response) => response.json())
      .then((data) => {
        setListings(data);
      })
      .catch((error) => {
        console.error("Error fetching listings:", error);
      });
  }, []);


  // Reset pagination whenever search or filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [
    searchTerm,
    selectedCategory,
    selectedCity,
    selectedSource
  ]);


  // Filter listings
  const filteredListings = listings.filter((listing) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      listing.business_name?.toLowerCase().includes(search) ||
      listing.category?.toLowerCase().includes(search) ||
      listing.city?.toLowerCase().includes(search);

    const matchesCategory =
      selectedCategory === "" ||
      listing.category === selectedCategory;

    const matchesCity =
      selectedCity === "" ||
      listing.city === selectedCity;

    const matchesSource =
      selectedSource === "" ||
      listing.source === selectedSource;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesCity &&
      matchesSource
    );
  });


  // Pagination
  const indexOfLastListing =
    currentPage * listingsPerPage;

  const indexOfFirstListing =
    indexOfLastListing - listingsPerPage;

  const currentListings =
    filteredListings.slice(
      indexOfFirstListing,
      indexOfLastListing
    );

  const totalPages =
    Math.ceil(
      filteredListings.length / listingsPerPage
    );

    const startResult =
  filteredListings.length === 0
    ? 0
    : indexOfFirstListing + 1;

const endResult = Math.min(
  indexOfLastListing,
  filteredListings.length
);

    // Export to CSV 
  const exportToCSV = () => {
  const headers = [
    "Business Name",
    "Category",
    "City",
    "Address",
    "Phone",
    "Source",
  ];

  const rows = filteredListings.map((listing) => [
    listing.business_name,
    listing.category,
    listing.city,
    listing.address,
    listing.phone,
    listing.source,
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) =>
      row.map((value) => `"${value ?? ""}"`).join(",")
    ),
  ].join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "business_listings.csv";

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};

// Clear Filter button //
const clearFilters = () => {
  setSearchTerm("");
  setSelectedCategory("");
  setSelectedCity("");
  setSelectedSource("");
  setCurrentPage(1);
};

  return (
    <div className="dashboard">

      {/* Header */}

      <header className="dashboard-header">

        <h1>
          Business Listings Dashboard
        </h1>

        <p>
          Overview of business listings data
        </p>

      </header>


      {/* Summary Cards */}

      <section className="summary-cards">

        <div className="card">

          <h3>
            Total Listings
          </h3>

          <p>
            {totalListings?.toLocaleString()}
          </p>

        </div>


        <div className="card">

          <h3>
            Categories
          </h3>

          <p>
            {totalCategories}
          </p>

        </div>


        <div className="card">

          <h3>
            Locations
          </h3>

          <p>
            {totalCity}
          </p>

        </div>


        <div className="card">

          <h3>
            Sources
          </h3>

          <p>
            {totalSources}
          </p>

        </div>

        <div className="card">
          <h3>Top Category</h3>
          <p>{topCategory}</p>
        </div>

        <div className="card">
          <h3>Top City</h3>
          <p>{topCity}</p>
        </div>

      </section>


      {/* Dashboard Content */}

      <main className="dashboard-content">


        {/* Category Bar Chart */}

        <section className="dashboard-section">

          <h2>
            Listings by Category
          </h2>


          <ResponsiveContainer
            width="100%"
            height={400}
          >

            <BarChart
              data={categoryStats}
            >

              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="category"
              />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="count"
                fill="#2563eb"
              />

            </BarChart>

          </ResponsiveContainer>

        </section>


        {/* Category Pie Chart */}

        <section className="dashboard-section">

          <h2>
            Category Distribution
          </h2>


          <ResponsiveContainer
            width="100%"
            height={400}
          >

            <PieChart>

              <Pie
                data={categoryStats}
                dataKey="count"
                nameKey="category"
                cx="50%"
                cy="50%"
                outerRadius={130}
                label
              >

                {categoryStats.map(
                  (entry, index) => (

                    <Cell
                      key={`cell-${index}`}
                      fill={`hsl(${index * 60}, 70%, 50%)`}
                    />

                  )
                )}

              </Pie>


              <Tooltip />

              <Legend />

            </PieChart>

          </ResponsiveContainer>

        </section>


        {/* City Bar Chart */}

        <section className="dashboard-section">

          <h2>
            Listings by City
          </h2>


          <ResponsiveContainer
            width="100%"
            height={400}
          >

            <BarChart
              data={cityStats}
            >

              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="city"
              />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="count"
                fill="#2563eb"
              />

            </BarChart>

          </ResponsiveContainer>

        </section>


        {/* Source Bar Chart */}

        <section className="dashboard-section">

          <h2>
            Listings by Source
          </h2>


          <ResponsiveContainer
            width="100%"
            height={400}
          >

            <BarChart
              data={sourceStats}
            >

              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="source"
              />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="count"
                fill="#2563eb"
              />

            </BarChart>

          </ResponsiveContainer>

        </section>


        {/* Listings Table */}

        <section className="dashboard-section">

          <h2>
            Business Listings
          </h2>


          {/* Search */}

          <div className="search-container">

            <input
              type="text"
              placeholder="Search by business name, category, or city..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />

          </div>


          {/* Category Filter */}

          <select
            value={selectedCategory}
            onChange={(event) =>
              setSelectedCategory(event.target.value)
            }
          >

            <option value="">
              All Categories
            </option>


            {categoryStats
              .filter((item) => item.category)
              .map((item) => (

                <option
                  key={item.category}
                  value={item.category}
                >

                  {item.category}

                </option>

              ))}

          </select>


          {/* City Filter */}

          <select
            value={selectedCity}
            onChange={(event) =>
              setSelectedCity(event.target.value)
            }
          >

            <option value="">
              All Cities
            </option>


            {cityStats
              .filter((item) => item.city)
              .map((item) => (

                <option
                  key={item.city}
                  value={item.city}
                >

                  {item.city}

                </option>

              ))}

          </select>


          {/* Source Filter */}

          <select
            value={selectedSource}
            onChange={(event) =>
              setSelectedSource(event.target.value)
            }
          >

            <option value="">
              All Sources
            </option>


            {sourceStats
              .filter((item) => item.source)
              .map((item) => (

                <option
                  key={item.source}
                  value={item.source}
                >

                  {item.source}

                </option>

              ))}

          </select>

          <p className="results-count">
  Showing {startResult}–{endResult} of {filteredListings.length} listings
</p>

          {/* Export Button */}
          <div className="table-actions">
  <button onClick={clearFilters}>
    Clear Filters
  </button>

  <button onClick={exportToCSV}>
    Export Filtered CSV
  </button>
</div>
          {/* Table */}

          <div className="table-container">

            <table>

              <thead>

                <tr>

                  <th>
                    Business Name
                  </th>

                  <th>
                    Category
                  </th>

                  <th>
                    City
                  </th>

                  <th>
                    Address
                  </th>

                  <th>
                    Phone
                  </th>

                  <th>
                    Source
                  </th>

                </tr>

              </thead>


              <tbody>

                {currentListings.length > 0 ? (

                  currentListings.map((listing) => (

                    <tr
                      key={listing.id}
                    >

                      <td>
                        {listing.business_name}
                      </td>

                      <td>
                        {listing.category}
                      </td>

                      <td>
                        {listing.city}
                      </td>

                      <td>
                        {listing.address}
                      </td>

                      <td>
                        {listing.phone}
                      </td>

                      <td>
                        {listing.source}
                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>

                    <td
                      colSpan="6"
                      className="no-results"
                    >

                      No listings found

                    </td>

                  </tr>

                )}

              </tbody>

            </table>


            {/* Pagination */}

            <div className="pagination">

              <button
                onClick={() =>
                  setCurrentPage(
                    currentPage - 1
                  )
                }
                disabled={
                  currentPage === 1
                }
              >

                Previous

              </button>


              <span>

                Page {currentPage} of {totalPages}

              </span>


              <button
                onClick={() =>
                  setCurrentPage(
                    currentPage + 1
                  )
                }
                disabled={
                  currentPage === totalPages
                }
              >

                Next

              </button>

            </div>
            
          </div>

        </section>

      </main>

    </div>
  );
}

export default App;