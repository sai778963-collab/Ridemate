import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./ViewRides.css";

function ViewRides() {
  const [rides, setRides] = useState([]);
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const navigate = useNavigate();

  const isRideExpired = (ride) => {
    const rideDateTime = new Date(`${ride.travelDate}T${ride.travelTime}`);
    const now = new Date();

    return rideDateTime < now;
  };

  const searchRides = async () => {
    const response = await axios.get(
      `http://localhost:8080/api/rides/search?source=${source}&destination=${destination}`
    );

    const activeRides = response.data.filter((ride) => !isRideExpired(ride));
    setRides(activeRides);
  };

  const fetchRides = async () => {
    const response = await axios.get("http://localhost:8080/api/rides");

    const activeRides = response.data.filter((ride) => !isRideExpired(ride));
    setRides(activeRides);
  };

  useEffect(() => {
    fetchRides();
  }, []);

  const bookRide = (ride) => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/", {
        state: {
          message: "Please login to book a ride."
        }
      });
      return;
    }

    sessionStorage.setItem(
      `ridemate-payment-ride-${ride.id}`,
      JSON.stringify(ride)
    );

    navigate(`/payment/${ride.id}`, {
      state: {
        ride
      }
    });
  };

  return (
    <div>
      <Navbar />

      <div className="container mt-4">
        <h2 className="mb-4 page-title">Available Rides</h2>

        <div className="card search-card p-3 mb-4">
          <div className="row g-3">
            <div className="col-md-5">
              <input
                className="form-control"
                placeholder="Source"
                value={source}
                onChange={(e) => setSource(e.target.value)}
              />
            </div>

            <div className="col-md-5">
              <input
                className="form-control"
                placeholder="Destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>

            <div className="col-md-2">
              <button className="btn btn-primary w-100" onClick={searchRides}>
                Search
              </button>
            </div>
          </div>
        </div>

        <div className="row">
          {rides.map((ride) => (
            <div className="col-md-4 mb-4" key={ride.id}>
              <div className="card ride-card h-100">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="card-title mb-0">Ride Details</h5>

                    <span
                      className={
                        ride.seatsAvailable > 0
                          ? "badge bg-success"
                          : "badge bg-danger"
                      }
                    >
                      {ride.seatsAvailable > 0
                        ? `${ride.seatsAvailable} Seats Left`
                        : "Full"}
                    </span>
                  </div>

                  <p className="ride-route">
                    <span className="icon">📍</span>
                    <strong>{ride.source}</strong>
                  </p>

                  <p className="ride-route">
                    <span className="icon">🏁</span>
                    <strong>{ride.destination}</strong>
                  </p>

                  <hr />

                  <p>📅 <strong>Date:</strong> {ride.travelDate}</p>
                  <p>⏰ <strong>Time:</strong> {ride.travelTime}</p>
                  <p>💺 <strong>Seats:</strong> {ride.seatsAvailable}</p>
                  <p>💰 <strong>Cost:</strong> ₹{ride.costPerPerson}</p>
                  <p>🚦 <strong>Status:</strong> {ride.status || "OPEN"}</p>

                  {ride.seatsAvailable > 0 ? (
                    <button
                      className="btn btn-success w-100 mt-2"
                      onClick={() => bookRide(ride)}
                    >
                      Book Ride
                    </button>
                  ) : (
                    <button className="btn btn-secondary w-100 mt-2" disabled>
                      Not Available
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {rides.length === 0 && (
          <p className="text-center text-muted mt-4">
            No active rides available
          </p>
        )}
      </div>
    </div>
  );
}

export default ViewRides;
