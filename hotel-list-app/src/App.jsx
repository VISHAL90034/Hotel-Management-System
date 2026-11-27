import { Link, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import HotelListPage from "./pages/HotelListPage.jsx";
import HotelFormPage from "./pages/HotelFormPage.jsx";
import HotelDetailPage from "./pages/HotelDetailPage.jsx";

function App() {
  return (
    <>
      <Navbar />
      <main className="page-content">
        <Routes>
          <Route path="/" element={<HotelListPage />} />
          <Route path="/hotels/new" element={<HotelFormPage />} />
          <Route path="/hotels/:hotelId/edit" element={<HotelFormPage />} />
          <Route path="/hotels/:hotelId" element={<HotelDetailPage />} />
          <Route
            path="*"
            element={
              <section className="empty-state">
                <h1>Page not found</h1>
                <Link className="primary-button" to="/">
                  Back to Hotels
                </Link>
              </section>
            }
          />
        </Routes>
      </main>
      <footer className="site-footer">
        <p>NamlaTech Hotel List - Frontend demo</p>
      </footer>
    </>
  );
}

export default App;
