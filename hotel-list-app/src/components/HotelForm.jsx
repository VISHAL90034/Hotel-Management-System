import { useState } from "react";
import { Link } from "react-router-dom";

function HotelForm({ hotel, onSave }) {
  const [title, setTitle] = useState(hotel?.title ?? "");
  const [description, setDescription] = useState(hotel?.description ?? "");
  const [latitude, setLatitude] = useState(
    hotel?.latitude === undefined ? "" : String(hotel.latitude),
  );
  const [longitude, setLongitude] = useState(
    hotel?.longitude === undefined ? "" : String(hotel.longitude),
  );
  const [price, setPrice] = useState(
    hotel?.price === undefined ? "" : String(hotel.price),
  );
  const [image, setImage] = useState(hotel?.image ?? "");
  const [errors, setErrors] = useState({});
  const [imageError, setImageError] = useState("");

  function handleImageChange(event) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    if (!file.type.startsWith("image/")) {
      setImageError("Choose an image file.");
      return;
    }
    if (file.size > 1024 * 1024) {
      setImageError("Choose an image smaller than 1 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result);
      setImageError("");
    };
    reader.onerror = () => {
      setImageError("The image could not be read. Please try another file.");
    };
    reader.readAsDataURL(file);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    const numericLatitude = Number(latitude);
    const numericLongitude = Number(longitude);
    const numericPrice = Number(price);

    if (!title.trim()) {
      nextErrors.title = "Enter a hotel title.";
    }
    if (!description.trim()) {
      nextErrors.description = "Enter a description.";
    }
    if (
      latitude.trim() === "" ||
      !Number.isFinite(numericLatitude) ||
      numericLatitude < -90 ||
      numericLatitude > 90
    ) {
      nextErrors.latitude = "Enter a latitude between -90 and 90.";
    }
    if (
      longitude.trim() === "" ||
      !Number.isFinite(numericLongitude) ||
      numericLongitude < -180 ||
      numericLongitude > 180
    ) {
      nextErrors.longitude = "Enter a longitude between -180 and 180.";
    }
    if (
      price.trim() === "" ||
      !Number.isFinite(numericPrice) ||
      numericPrice <= 0
    ) {
      nextErrors.price = "Enter a price greater than 0.";
    }
    if (!image) {
      nextErrors.image = "Upload an image for this hotel.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || imageError) {
      return;
    }

    onSave({
      title: title.trim(),
      description: description.trim(),
      latitude: numericLatitude,
      longitude: numericLongitude,
      price: numericPrice,
      image,
    });
  }

  return (
    <form className="hotel-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="hotel-image">Hotel image</label>
        <input
          id="hotel-image"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />
        <p className="field-hint">
          Select an image up to 1 MB. Images use browser storage, which has
          limited space; existing images stay unchanged unless replaced.
        </p>
        {imageError && <p className="field-error">{imageError}</p>}
        {errors.image && <p className="field-error">{errors.image}</p>}
        {image && (
          <img className="image-preview" src={image} alt="Hotel image preview" />
        )}
      </div>

      <div className="form-field">
        <label htmlFor="hotel-title">Title</label>
        <input
          id="hotel-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
          aria-invalid={Boolean(errors.title)}
        />
        {errors.title && <p className="field-error">{errors.title}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="hotel-description">Description</label>
        <textarea
          id="hotel-description"
          rows="5"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          required
          aria-invalid={Boolean(errors.description)}
        />
        {errors.description && (
          <p className="field-error">{errors.description}</p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="hotel-latitude">Latitude</label>
        <input
          id="hotel-latitude"
          type="number"
          min="-90"
          max="90"
          step="any"
          value={latitude}
          onChange={(event) => setLatitude(event.target.value)}
          required
          aria-invalid={Boolean(errors.latitude)}
        />
        {errors.latitude && <p className="field-error">{errors.latitude}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="hotel-longitude">Longitude</label>
        <input
          id="hotel-longitude"
          type="number"
          min="-180"
          max="180"
          step="any"
          value={longitude}
          onChange={(event) => setLongitude(event.target.value)}
          required
          aria-invalid={Boolean(errors.longitude)}
        />
        {errors.longitude && <p className="field-error">{errors.longitude}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="hotel-price">Price per night (₹)</label>
        <input
          id="hotel-price"
          type="number"
          min="0.01"
          step="any"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          required
          aria-invalid={Boolean(errors.price)}
        />
        {errors.price && <p className="field-error">{errors.price}</p>}
      </div>

      <div className="form-actions">
        <button className="primary-button" type="submit">
          Save Hotel
        </button>
        <Link className="secondary-button" to="/">
          Cancel
        </Link>
      </div>
    </form>
  );
}

export default HotelForm;
