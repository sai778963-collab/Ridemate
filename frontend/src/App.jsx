import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateRide from "./pages/CreateRide";
import ViewRides from "./pages/ViewRides";
import MyBookings from "./pages/MyBookings";
import MyRides from "./pages/MyRides";
import Payment from "./pages/Payment";
import MyPayments from "./pages/MyPayments";

function App() {
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    const themeClass = savedTheme === "dark" ? "dark-mode" : "light-mode";

    document.body.classList.remove("light-mode", "dark-mode");
    document.body.classList.add(themeClass);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-ride" element={<CreateRide />} />
        <Route path="/rides" element={<ViewRides />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/my-rides" element={<MyRides />} />
        <Route path="/payment/:rideId" element={<Payment />} />
        <Route path="/my-payments" element={<MyPayments />} />
        <Route path="/view-rides" element={<ViewRides />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
