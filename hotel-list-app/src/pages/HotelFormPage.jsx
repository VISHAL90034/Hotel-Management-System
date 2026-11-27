import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import HotelForm from "../components/HotelForm.jsx";
import {
  addHotel,
  saveHotelsToStorage,
  updateHotel,
} from "../store/hotelsSlice.js";

function HotelFormPage() {
  const [saveError, setSaveError] = useState("");
  const { hotelId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const hotels = useSelector((state) => state.hotels);
  const hotel = hotels.find((item) => String(item.id) === hotelId);
  const isEditing = Boolean(hotelId);

  if (isEditing && !hotel) {
    return <Navigate to="/" replace />;
  }

  function saveHotel(hotelDetails) {
    let updatedHotel;
    if (hotel) {
      updatedHotel = { ...hotel, ...hotelDetails };
    } else {
      const nextId =
        Math.max(0, ...hotels.map((item) => Number(item.id) || 0)) + 1;
      updatedHotel = { ...hotelDetails, id: nextId };
    }

    const updatedHotels = hotel
      ? hotels.map((item) =>
          String(item.id) === String(updatedHotel.id) ? updatedHotel : item,
        )
      : [...hotels, updatedHotel];

    try {
      saveHotelsToStorage(updatedHotels);
    } catch (error) {
      console.error("Could not save hotel data to browser storage.", error);
      setSaveError(
        "Could not save hotel data. Browser storage may be full; try a smaller image or clear some browser storage.",
      );
      return;
    }

    if (hotel) {
      dispatch(updateHotel(updatedHotel));
    } else {
      dispatch(addHotel(updatedHotel));
    }
    navigate("/", {
      state: {
        successMessage: hotel
          ? "Hotel updated successfully."
          : "Hotel added successfully.",
      },
    });
  }

  return (
    <section className="form-page">
      <Helmet>
        <title>{isEditing ? "Edit Hotel" : "Add Hotel"} | NamlaTech</title>
        <meta
          name="description"
          content={
            isEditing
              ? "Update a hotel listing."
              : "Add a hotel to the local hotel directory."
          }
        />
      </Helmet>
      <p className="eyebrow">{isEditing ? "UPDATE LISTING" : "NEW LISTING"}</p>
      <h1>{isEditing ? "Edit Hotel" : "Add Hotel"}</h1>
      <p className="page-intro">
        Add the hotel information and location details below.
      </p>
      {saveError && (
        <p className="field-error" role="alert">
          {saveError}
        </p>
      )}
      <HotelForm hotel={hotel} onSave={saveHotel} />
    </section>
  );
}

export default HotelFormPage;
