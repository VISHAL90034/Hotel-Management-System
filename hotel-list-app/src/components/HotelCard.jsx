import { Link } from "react-router-dom";

function HotelCard({ hotel, onDelete }) {
  return (
    <article className="hotel-card">
      <Link className="hotel-card-link" to={`/hotels/${hotel.id}`}>
        <img className="hotel-image" src={hotel.image} alt={hotel.title} />
        <div className="hotel-info">
          <h2>{hotel.title}</h2>
          <p className="card-price">
            ₹{hotel.price.toLocaleString("en-IN")} <span>per night</span>
          </p>
          <p className="card-description">{hotel.description}</p>
        </div>
      </Link>
      <div className="card-actions">
        <Link className="small-button" to={`/hotels/${hotel.id}/edit`}>
          Edit
        </Link>
        <button className="small-button delete-button" type="button" onClick={onDelete}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default HotelCard;
