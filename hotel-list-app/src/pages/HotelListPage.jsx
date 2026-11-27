import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import HotelCard from "../components/HotelCard.jsx";
import { deleteHotel, saveHotelsToStorage } from "../store/hotelsSlice.js";

const HOTELS_PER_PAGE = 4;

function HotelListPage() {
  const hotels = useSelector((state) => state.hotels);
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const [successMessage, setSuccessMessage] = useState(
    location.state?.successMessage ?? "",
  );
  const [searchText, setSearchText] = useState("");
  const [minimumPrice, setMinimumPrice] = useState("");
  const [maximumPrice, setMaximumPrice] = useState("");
  const [appliedMinimumPrice, setAppliedMinimumPrice] = useState("");
  const [appliedMaximumPrice, setAppliedMaximumPrice] = useState("");
  const [filterError, setFilterError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    if (location.state?.successMessage) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

  const filteredHotels = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    return hotels.filter((hotel) => {
      const matchesTitle = hotel.title.toLowerCase().includes(query);
      const matchesMinimum =
        appliedMinimumPrice === "" ||
        hotel.price >= Number(appliedMinimumPrice);
      const matchesMaximum =
        appliedMaximumPrice === "" ||
        hotel.price <= Number(appliedMaximumPrice);
      return matchesTitle && matchesMinimum && matchesMaximum;
    });
  }, [hotels, searchText, appliedMinimumPrice, appliedMaximumPrice]);

  const pageCount = Math.max(
    1,
    Math.ceil(filteredHotels.length / HOTELS_PER_PAGE),
  );
  const visiblePage = Math.min(currentPage, pageCount);
  const pageHotels = filteredHotels.slice(
    (visiblePage - 1) * HOTELS_PER_PAGE,
    visiblePage * HOTELS_PER_PAGE,
  );

  function applyFilters(event) {
    event.preventDefault();
    if (
      minimumPrice !== "" &&
      maximumPrice !== "" &&
      Number(minimumPrice) > Number(maximumPrice)
    ) {
      setFilterError("Minimum price cannot be greater than maximum price.");
      return;
    }

    setFilterError("");
    setAppliedMinimumPrice(minimumPrice);
    setAppliedMaximumPrice(maximumPrice);
    setCurrentPage(1);
  }

  function clearFilters() {
    setMinimumPrice("");
    setMaximumPrice("");
    setAppliedMinimumPrice("");
    setAppliedMaximumPrice("");
    setFilterError("");
    setCurrentPage(1);
  }

  function removeHotel(hotel) {
    if (!window.confirm(`Delete "${hotel.title}"? This cannot be undone.`)) {
      return;
    }

    const remainingHotels = hotels.filter(
      (item) => String(item.id) !== String(hotel.id),
    );
    try {
      saveHotelsToStorage(remainingHotels);
    } catch (error) {
      console.error("Could not save hotel data to browser storage.", error);
      window.alert(
        "Could not delete the hotel because browser storage may be full or unavailable.",
      );
      return;
    }

    const remainingCount = remainingHotels.length;
    const remainingPageCount = Math.max(
      1,
      Math.ceil(remainingCount / HOTELS_PER_PAGE),
    );
    dispatch(deleteHotel(hotel.id));
    setCurrentPage((page) => Math.min(page, remainingPageCount));
    window.alert("Hotel deleted successfully.");
  }

  return (
    <>
      <Helmet>
        <title>Hotels | NamlaTech Hotel List</title>
        <meta
          name="description"
          content="Search, filter, and manage hotel listings."
        />
      </Helmet>
      <section className="list-heading">
        <div>
          <p className="eyebrow">HOTEL DIRECTORY</p>
          <h1>Find a place to stay</h1>
        </div>
        <Link className="primary-button" to="/hotels/new">
          + Add Hotel
        </Link>
      </section>
      {successMessage && (
        <p className="success-message" role="status">
          {successMessage}
        </p>
      )}

      <div className="search-area">
        <label className="visually-hidden" htmlFor="hotel-search">
          Search hotels by title
        </label>
        <input
          id="hotel-search"
          type="search"
          placeholder="Search hotels by title..."
          value={searchText}
          onChange={(event) => {
            setSearchText(event.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      <div className="hotel-layout">
        <aside className="filter-panel" aria-label="Price filters">
          <button
            className="filter-toggle"
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="price-filter-form"
            onClick={() => setFiltersOpen((open) => !open)}
          >
            Filters <span aria-hidden="true">▼</span>
          </button>
          {filtersOpen && (
            <form id="price-filter-form" onSubmit={applyFilters}>
              <div className="form-field">
                <label htmlFor="minimum-price">Minimum price (₹)</label>
                <input
                  id="minimum-price"
                  type="number"
                  min="0"
                  step="any"
                  value={minimumPrice}
                  onChange={(event) => setMinimumPrice(event.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="maximum-price">Maximum price (₹)</label>
                <input
                  id="maximum-price"
                  type="number"
                  min="0"
                  step="any"
                  value={maximumPrice}
                  onChange={(event) => setMaximumPrice(event.target.value)}
                />
              </div>
              {filterError && (
                <p className="field-error" role="alert">
                  {filterError}
                </p>
              )}
              <button className="primary-button full-width" type="submit">
                Apply Filter
              </button>
              <button
                className="secondary-button full-width"
                type="button"
                onClick={clearFilters}
              >
                Clear Filter
              </button>
            </form>
          )}
        </aside>

        <section className="hotel-results" aria-label="Hotels">
          <p className="result-count">
            {filteredHotels.length}{" "}
            {filteredHotels.length === 1 ? "hotel" : "hotels"} found
          </p>
          {pageHotels.length > 0 ? (
            <div className="hotel-grid">
              {pageHotels.map((hotel) => (
                <HotelCard
                  key={hotel.id}
                  hotel={hotel}
                  onDelete={() => removeHotel(hotel)}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No hotels found</h2>
              <p>Try a different title or price range.</p>
            </div>
          )}

          <nav className="pagination" aria-label="Hotel list pages">
            <button
              className="page-button"
              type="button"
              disabled={visiblePage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
            >
              Previous
            </button>
            {Array.from({ length: pageCount }, (_, index) => index + 1).map(
              (page) => (
                <button
                  className={`page-button${visiblePage === page ? " current-page" : ""}`}
                  type="button"
                  aria-current={visiblePage === page ? "page" : undefined}
                  key={page}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ),
            )}
            <button
              className="page-button"
              type="button"
              disabled={visiblePage === pageCount}
              onClick={() => setCurrentPage((page) => page + 1)}
            >
              Next
            </button>
          </nav>
        </section>
      </div>
    </>
  );
}

export default HotelListPage;
