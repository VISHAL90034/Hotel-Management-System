import { useSelector } from "react-redux";
import { Link, Navigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";

function HotelDetailPage() {
  const { hotelId } = useParams();
  const hotel = useSelector((state) =>
    state.hotels.find((item) => String(item.id) === hotelId),
  );

  if (!hotel) {
    return <Navigate to="/" replace />;
  }

  const offset = 0.01;
  const mapBounds = [
    Number((hotel.longitude - offset).toFixed(4)),
    Number((hotel.latitude - offset).toFixed(4)),
    Number((hotel.longitude + offset).toFixed(4)),
    Number((hotel.latitude + offset).toFixed(4)),
  ].join(",");
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${mapBounds}&layer=mapnik&marker=${hotel.latitude}%2C${hotel.longitude}`;

  return (
    <article className="detail-page">
      <Helmet>
        <title>{hotel.title} | NamlaTech Hotel List</title>
        <meta name="description" content={hotel.description} />
      </Helmet>
      <Link className="back-link" to="/">
        ← Back to Hotels
      </Link>
      <img className="detail-image" src={hotel.image} alt={hotel.title} />
      <div className="detail-content">
        <p className="eyebrow">HOTEL DETAILS</p>
        <h1>{hotel.title}</h1>
        <p className="detail-price">
          ₹{hotel.price.toLocaleString("en-IN")} <span>per night</span>
        </p>
        <p className="detail-description">{hotel.description}</p>
        <h2>Location</h2>
        <p>
          Latitude: {hotel.latitude}, Longitude: {hotel.longitude}
        </p>
        <iframe
          className="hotel-map"
          title={`Map showing ${hotel.title} at its saved coordinates`}
          src={mapUrl}
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <p className="map-credit">
          Map data ©{" "}
          <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>
          contributors.
        </p>
      </div>
    </article>
  );
}

export default HotelDetailPage;
