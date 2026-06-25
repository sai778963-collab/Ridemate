import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function MyRides() {

  const [rides, setRides] = useState([]);

  const fetchMyRides = async () => {

    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    const response = await axios.get(
      `http://localhost:8080/api/rides/rider/${userId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    setRides(response.data);
  };

  useEffect(() => {
    fetchMyRides();
  }, []);

  const deleteRide = async (rideId) => {
  const token = localStorage.getItem("token");

  await axios.delete(
    `http://localhost:8080/api/rides/${rideId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  alert("Ride deleted!");
  fetchMyRides();
};

  return (
    <div>
      <Navbar />

      <div className="container mt-4">

        <h2 className="mb-4">My Rides</h2>

        {rides.length === 0 ? (
          <div className="alert alert-info">
            No rides created yet.
          </div>
        ) : (
          rides.map((ride) => (
            <div
              className="card p-3 mb-3"
              key={ride.id}
            >
              <h4>
                {ride.source} → {ride.destination}
              </h4>

              <p>Date: {ride.travelDate}</p>

              <p>Time: {ride.travelTime}</p>

              <p>Seats Available: {ride.seatsAvailable}</p>

              <p>Cost: ₹{ride.costPerPerson}</p>

              <p>Status: {ride.status || "OPEN"}</p>
              <button
  className="btn btn-danger"
  onClick={() => deleteRide(ride.id)}
>
  Delete Ride
</button>
            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default MyRides;