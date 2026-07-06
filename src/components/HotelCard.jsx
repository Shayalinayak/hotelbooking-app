import { Link } from "react-router-dom";

function HotelCard({ hotel }) {
  return (
    <div className="hotel-card">
      <div className="hotel-image">

        <img src={hotel.thumbnail} alt={hotel.name} />

        <div className="hotel-rating">
          ⭐ {hotel.rating}
        </div>

        <div className="favorite">
          🤍
        </div>
        {/* Testimonials */}

<div className="testimonials">

  <h2>What Our Guests Say</h2>

  <div className="testimonial-grid">

    <div className="testimonial-card">
      <h3>⭐⭐⭐⭐⭐</h3>
      <p>
        Amazing experience! Beautiful rooms and excellent service.
      </p>
      <h4>- Rahul Sharma</h4>
    </div>

    <div className="testimonial-card">
      <h3>⭐⭐⭐⭐⭐</h3>
      <p>
        Best hotel booking experience. Very easy and smooth.
      </p>
      <h4>- Priya Verma</h4>
    </div>

    <div className="testimonial-card">
      <h3>⭐⭐⭐⭐⭐</h3>
      <p>
        Affordable prices with premium quality hotels.
      </p>
      <h4>- Aman Singh</h4>
    </div>

  </div>

</div>

      </div>

      <div className="hotel-content">

        <h2>{hotel.name}</h2>

        <p className="location">
          📍 {hotel.location}
        </p>

        <p className="starting">
          Starting From
        </p>

        <div className="hotel-bottom">

          <h3 className="price">
            ₹ {hotel.price}
            <span>/night</span>
          </h3>

          <Link to={`/hotel/${hotel.id}`}>
            <button className="details-btn">
              View Details →
            </button>
          </Link>

        </div>

      </div>
    </div>
  );
}

export default HotelCard;



