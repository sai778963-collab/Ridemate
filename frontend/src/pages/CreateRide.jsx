import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import "./CreateRide.css";

function CreateRide() {
  const getCurrentDate = () => new Date().toISOString().split("T")[0];

  const getCurrentTime = () => new Date().toTimeString().slice(0, 5);

  const [ride, setRide] = useState({
    source: "",
    destination: "",
    travelDate: getCurrentDate(),
    travelTime: getCurrentTime(),
    seatsAvailable: "",
    costPerPerson: ""
  });

  const handleChange = (e) => {
    setRide({
      ...ride,
      [e.target.name]: e.target.value
    });
  };

  const getMinTime = () => {
    if (ride.travelDate === getCurrentDate()) {
      return getCurrentTime();
    }
    return "";
  };

  const handleCreateRide = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "http://localhost:8080/api/rides/create",
        {
          ...ride,
          rider: {
            id: localStorage.getItem("userId")
          }
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Ride created successfully!");
    } catch (error) {
      alert("Failed to create ride");
      console.error(error);
    }
  };

  return (
    <div>
      <Navbar />

      <main className="create-ride-page">
        <div className="container py-4 py-lg-5">
          <div className="create-ride-shell row g-4 align-items-stretch">
            <section className="col-lg-5">
              <div className="create-ride-intro h-100">
                <span className="create-ride-kicker">RideMate</span>
                <h1>Post a ride in minutes</h1>
                <p>
                  Add the route, schedule, seats, and cost so passengers can find
                  your trip with confidence.
                </p>

                <div className="ride-preview-card">
                  <div>
                    <span>Route</span>
                    <strong>
                      {ride.source || "Source"} to {ride.destination || "Destination"}
                    </strong>
                  </div>
                  <div className="preview-divider" />
                  <div className="row g-3">
                    <div className="col-6">
                      <span>Date</span>
                      <strong>{ride.travelDate}</strong>
                    </div>
                    <div className="col-6">
                      <span>Time</span>
                      <strong>{ride.travelTime}</strong>
                    </div>
                    <div className="col-6">
                      <span>Seats</span>
                      <strong>{ride.seatsAvailable || "0"}</strong>
                    </div>
                    <div className="col-6">
                      <span>Cost</span>
                      <strong>Rs {ride.costPerPerson || "0"}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="col-lg-7">
              <form className="create-ride-card" onSubmit={handleCreateRide}>
                <div className="form-heading">
                  <span className="create-ride-kicker">Ride details</span>
                  <h2>Create Ride</h2>
                </div>

                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="source">
                      Source
                    </label>
                    <input
                      id="source"
                      className="form-control"
                      name="source"
                      placeholder="Enter pickup city"
                      value={ride.source}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label" htmlFor="destination">
                      Destination
                    </label>
                    <input
                      id="destination"
                      className="form-control"
                      name="destination"
                      placeholder="Enter drop city"
                      value={ride.destination}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label" htmlFor="travelDate">
                      Travel Date
                    </label>
                    <input
                      id="travelDate"
                      className="form-control"
                      name="travelDate"
                      type="date"
                      value={ride.travelDate}
                      min={getCurrentDate()}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label" htmlFor="travelTime">
                      Travel Time
                    </label>
                    <input
                      id="travelTime"
                      className="form-control"
                      name="travelTime"
                      type="time"
                      value={ride.travelTime}
                      min={getMinTime()}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label" htmlFor="seatsAvailable">
                      Seats Available
                    </label>
                    <input
                      id="seatsAvailable"
                      className="form-control"
                      name="seatsAvailable"
                      type="number"
                      min="1"
                      placeholder="Example: 3"
                      value={ride.seatsAvailable}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label" htmlFor="costPerPerson">
                      Cost Per Person
                    </label>
                    <div className="input-group">
                      <span className="input-group-text">Rs</span>
                      <input
                        id="costPerPerson"
                        className="form-control"
                        name="costPerPerson"
                        type="number"
                        min="1"
                        placeholder="Example: 450"
                        value={ride.costPerPerson}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="form-footer">
                  <p>Passengers will see these details when browsing available rides.</p>
                  <button className="btn btn-primary create-ride-submit" type="submit">
                    Create Ride
                  </button>
                </div>
              </form>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

export default CreateRide;
