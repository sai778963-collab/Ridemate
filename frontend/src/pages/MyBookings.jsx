import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    const response = await axios.get(
      `http://localhost:8080/api/bookings/user/${userId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    setBookings(response.data);
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const cancelBooking = async (bookingId) => {
    const token = localStorage.getItem("token");

    try {
      await axios.delete(
        `http://localhost:8080/api/bookings/${bookingId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Booking cancelled!");
      fetchBookings();

    } catch (error) {
      alert("Cancellation failed");
      console.error(error);
    }
  };

 return (
  <div>
    <Navbar />

    <div className="container mt-4">

      <h2 className="mb-4">My Bookings</h2>

      {bookings.length === 0 ? (
        <div className="alert alert-info">
          No bookings found.
        </div>
      ) : (
        bookings.map((booking) => (
          <div
            className="card p-3 mb-3"
            key={booking.id}
          >
            <h4>
              {booking.ride.source} → {booking.ride.destination}
            </h4>

            <p>
              <strong>Date:</strong> {booking.ride.travelDate}
            </p>

            <p>
              <strong>Seats Booked:</strong> {booking.seatsBooked}
            </p>

            <p>
              <strong>Cost:</strong> ₹{booking.ride.costPerPerson}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              <span className="badge bg-success">
                Booking Confirmed
              </span>
            </p>

            <button
              className="btn btn-danger"
              onClick={() => cancelBooking(booking.id)}
            >
              Cancel Booking
            </button>
          </div>
        ))
      )}

    </div>
  </div>
);
}

export default MyBookings;
