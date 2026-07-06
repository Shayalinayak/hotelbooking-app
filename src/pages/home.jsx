import { useEffect, useState } from "react";
import API from "../services/api";
import HotelCard from "../components/HotelCard";

function Home() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  const fetchHotels = async () => {
    try {
      const response = await API.get("/hotels/");
      setHotels(response.data.data);
    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  let filteredHotels = hotels.filter((hotel) =>
    hotel.name.toLowerCase().includes(search.toLowerCase())
  );

  if (sort === "low") {
    filteredHotels.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredHotels.sort((a, b) => b.price - a.price);
  }

  if (sort === "rating") {
    filteredHotels.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="container">
      <h1 className="heading">🌸 StayNest</h1>

     <div className="hero">
  <div className="hero-overlay">

    <div className="hero-badge">
      ⭐ India's Trusted Hotel Booking Platform
    </div>

    <h1>Find Your Dream Stay</h1>

    <p>
      Luxury Hotels • Family Resorts • Business Hotels • Budget Rooms
    </p>

    <div className="hero-search">

      <input
        type="text"
        placeholder="🔍 Search Hotels..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
      />

      <select
        value={sort}
        onChange={(e)=>setSort(e.target.value)}
      >
        <option value="">Sort By</option>
        <option value="low">💰 Price Low → High</option>
        <option value="high">💰 Price High → Low</option>
        <option value="rating">⭐ Highest Rating</option>
      </select>

    </div>

  </div>
</div>
      <div className="top-bar">
        <input
          type="text"
          className="search-box"
          placeholder="🔍 Search Hotels..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="sort-box"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="low">💰 Price: Low → High</option>
          <option value="high">💰 Price: High → Low</option>
          <option value="rating">⭐ Highest Rating</option>
        </select>
      </div>

      <p
        style={{
          marginBottom: "20px",
          fontWeight: "bold",
          color: "#BE185D",
        }}
      >
        Showing {filteredHotels.length} Hotels
      </p>

      {loading ? (
        <h2 style={{ textAlign: "center" }}>Loading Hotels...</h2>
      ) : filteredHotels.length === 0 ? (
        <h2 style={{ textAlign: "center", color: "#BE185D" }}>
          😔 No Hotels Found
        </h2>
      ) : (
        <div className="hotel-grid">
          {filteredHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;



