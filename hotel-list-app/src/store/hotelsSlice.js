import { createSlice } from "@reduxjs/toolkit";
import sampleHotels from "../data/hotels.js";

const STORAGE_KEY = "namlatech-hotels";

function loadHotels() {
  let savedHotels;
  try {
    savedHotels = localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    console.error("Could not access browser storage. Using sample hotels.", error);
    return sampleHotels;
  }

  if (!savedHotels) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleHotels));
    } catch (error) {
      console.error("Could not seed browser storage with sample hotels.", error);
    }
    return sampleHotels;
  }

  try {
    const parsedHotels = JSON.parse(savedHotels);
    if (Array.isArray(parsedHotels)) {
      return parsedHotels;
    }
    console.error("Saved hotel data is not a list. Using sample hotels.");
  } catch (error) {
    console.error("Could not read saved hotel data. Using sample hotels.", error);
  }

  return sampleHotels;
}

const hotelsSlice = createSlice({
  name: "hotels",
  initialState: loadHotels(),
  reducers: {
    addHotel(state, action) {
      const alreadyExists = state.some(
        (hotel) => String(hotel.id) === String(action.payload.id),
      );
      if (alreadyExists) {
        return;
      }
      state.push(action.payload);
    },
    updateHotel(state, action) {
      const hotelIndex = state.findIndex(
        (hotel) => String(hotel.id) === String(action.payload.id),
      );
      if (hotelIndex !== -1) {
        state[hotelIndex] = action.payload;
      }
    },
    deleteHotel(state, action) {
      return state.filter(
        (hotel) => String(hotel.id) !== String(action.payload),
      );
    },
  },
});

export const { addHotel, updateHotel, deleteHotel } = hotelsSlice.actions;
export { STORAGE_KEY };

export function saveHotelsToStorage(hotels) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(hotels));
}

export default hotelsSlice.reducer;
