import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";

function HotelDetails() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);

  useEffect(() => {
    fetchHotel();
  }, []);

  const fetchHotel = async () => {
    try {
      const response = await API.get(`/hotels/${id}`);
      setHotel(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleBooking = () => {
    alert("🎉 Booking Confirmed Successfully!");
  };

  if (!hotel) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div className="details-page">
      <Link to="/" className="back-btn">
        ← Back to Hotels
      </Link>

      <div className="details-card">
        <img
          src={hotel.thumbnail}
          alt={hotel.name}
          className="details-image"
        />

        <div className="details-info">
          <h1>{hotel.name}</h1>

          <p className="location">📍 {hotel.location}</p>

          <div className="rating">⭐ {hotel.rating}</div>

          <h2 className="price">₹ {hotel.price} / Night</h2>

          <p className="description">{hotel.description}</p>

          <h3>Amenities</h3>

          <div className="amenities">
            <span>📶 Free WiFi</span>
            <span>🏊 Swimming Pool</span>
            <span>🍽 Restaurant</span>
            <span>🚗 Free Parking</span>
            <span>❄ Air Conditioning</span>
            <span>💪 Gym</span>
          </div>

          <div className="booking-box">
            <h3>Book Your Stay</h3>

            <input type="text" placeholder="Full Name" />

            <input type="email" placeholder="Email Address" />

            <input type="date" />

            <input type="date" />

            <button
              className="book-btn"
              onClick={handleBooking}
            >
              Confirm Booking
            </button>
          </div>
        </div>
      </div>

      <h2 className="gallery-title">Hotel Gallery</h2>

      <div className="gallery">
        {hotel.photos.map((photo, index) => (
          <img
            key={index}
            src={photo}
            alt={`Hotel ${index + 1}`}
          />
        ))}
      </div>

      <div className="reviews-section">
        <h2>Guest Reviews</h2>

        <div className="review-card">
          <h4>⭐⭐⭐⭐⭐ Rahul Sharma</h4>
          <p>
            Amazing stay! Excellent service, clean rooms and beautiful location.
          </p>
        </div>

        <div className="review-card">
          <h4>⭐⭐⭐⭐ Priya Verma</h4>
          <p>
            Loved the food and hospitality. Highly recommended.
          </p>
        </div>

        <div className="review-card">
          <h4>⭐⭐⭐⭐⭐ Aman Singh</h4>
          <p>
            One of the best hotel experiences. Will definitely visit again.
          </p>
        </div>
      </div>
    </div>
  );
}

export default HotelDetails;