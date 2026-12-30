import { Route, Routes } from "react-router-dom";
import Booking from "./pages/Booking.jsx";
import Cookies from "./pages/Cookies.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import Privacy from "./pages/Privacy.jsx";
import Terms from "./pages/Terms.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/arrangement" element={<Booking />} />
      <Route path="/privatliv" element={<Privacy />} />
      <Route path="/cookies" element={<Cookies />} />
      <Route path="/handelsbetingelser" element={<Terms />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
