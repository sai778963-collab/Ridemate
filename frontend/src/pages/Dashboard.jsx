import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import logo from "../assets/logo.png";
import "./Dashboard.css";

function Dashboard() {
  const name = localStorage.getItem("name") || "Rider";
  const [summary, setSummary] = useState({
    totalRides: 0,
    bookings: 0,
    estimatedSavings: 0,
    serviceRating: 0
  });
  const [loadingStats, setLoadingStats] = useState(true);

  const authHeaders = () => {
    const token = localStorage.getItem("token");

    return {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
  };

  useEffect(() => {
    const fetchSummary = async () => {
      const userId = localStorage.getItem("userId");

      try {
        const [ridesResponse, bookingsResponse] = await Promise.all([
          axios.get("http://localhost:8080/api/rides", authHeaders()),
          userId
            ? axios.get(
                `http://localhost:8080/api/bookings/user/${userId}`,
                authHeaders()
              )
            : Promise.resolve({ data: [] })
        ]);

        const rides = Array.isArray(ridesResponse.data) ? ridesResponse.data : [];
        const bookings = Array.isArray(bookingsResponse.data)
          ? bookingsResponse.data
          : [];
        const estimatedSavings = bookings.reduce((total, booking) => {
          const seatsBooked = Number(booking.seatsBooked) || 1;
          const rideCost = Number(booking.ride?.costPerPerson) || 0;
          const soloTripEstimate = rideCost * 2;

          return total + Math.max(soloTripEstimate - rideCost, 0) * seatsBooked;
        }, 0);
        const openRideRatio = rides.length
          ? rides.filter((ride) => (ride.status || "OPEN") === "OPEN").length / rides.length
          : 0;

        setSummary({
          totalRides: rides.length,
          bookings: bookings.length,
          estimatedSavings,
          serviceRating: rides.length ? Math.min(5, 4.3 + openRideRatio * 0.7) : 0
        });
      } catch (error) {
        console.error("Unable to load dashboard summary", error);
      } finally {
        setLoadingStats(false);
      }
    };

    fetchSummary();
  }, []);

  const stats = [
    {
      icon: "R",
      value: loadingStats ? "--" : summary.totalRides.toLocaleString("en-IN"),
      label: "Total Rides",
      note: "Live now",
      tone: "blue"
    },
    {
      icon: "B",
      value: loadingStats ? "--" : summary.bookings.toLocaleString("en-IN"),
      label: "Bookings",
      note: "Your trips",
      tone: "green"
    },
    {
      icon: "Rs",
      value: loadingStats
        ? "--"
        : `Rs ${summary.estimatedSavings.toLocaleString("en-IN")}`,
      label: "Estimated Savings",
      note: "Shared rides",
      tone: "amber"
    },
    {
      icon: "*",
      value: loadingStats ? "--" : summary.serviceRating.toFixed(1),
      label: "Service Rating",
      note: "Live score",
      tone: "purple"
    }
  ];

  const activities = [
    {
      route: "Hyderabad to Bangalore",
      details: "Tomorrow / 8:30 AM / Rs 450 per person",
      badge: "Available",
      status: "active"
    },
    {
      route: "Tirupati to Chennai",
      details: "Today / 6:00 PM / Rs 350 per person",
      badge: "Limited Seats",
      status: "warning"
    }
  ];

  return (
    <div>
      <Navbar />

      <main className="dashboard-page">
        <section className="welcome-section">
          <div className="welcome-copy">
            <span className="dashboard-eyebrow">RideMate Dashboard</span>
            <h1>Welcome back, {name}</h1>
            <p>Track rides, manage bookings, and keep your shared travel plans moving smoothly.</p>

            <div className="hero-actions">
              <Link to="/create-ride" className="hero-btn primary">
                Post a Ride
              </Link>

              <Link to="/view-rides" className="hero-btn secondary">
                Find a Ride
              </Link>
            </div>
          </div>

          <div className="welcome-brand-panel">
            <div className="welcome-logo-circle">
              <img src={logo} alt="RideMate Logo" className="welcome-logo" />
            </div>
            <div>
              <strong>Plan smarter trips</strong>
              <span>Cleaner rides, simpler bookings.</span>
            </div>
          </div>
        </section>

        <section className="stats-grid" aria-label="RideMate activity summary">
          {stats.map((stat) => (
            <article className={`stat-card ${stat.tone}`} key={stat.label}>
              <div className="stat-topline">
                <div className="stat-icon">{stat.icon}</div>
                <span>{stat.note}</span>
              </div>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </article>
          ))}
        </section>

        <section className="dashboard-content">
          <div className="recent-card">
            <div className="section-heading">
              <div>
                <span className="section-kicker">Latest</span>
                <h2>Recent Ride Activity</h2>
              </div>
              <Link to="/rides" className="text-link">
                View all
              </Link>
            </div>

            {activities.map((activity) => (
              <div className="ride-row" key={activity.route}>
                <div className="ride-route-mark">{activity.route.charAt(0)}</div>
                <div className="ride-details">
                  <h4>{activity.route}</h4>
                  <p>{activity.details}</p>
                </div>
                <span className={`ride-badge ${activity.status}`}>{activity.badge}</span>
              </div>
            ))}
          </div>

          <aside className="actions-card">
            <div className="section-heading compact">
              <div>
                <span className="section-kicker">Next step</span>
                <h2>Quick Actions</h2>
              </div>
            </div>

            <Link to="/create-ride" className="action-btn primary">
              Post a Ride
            </Link>

            <Link to="/view-rides" className="action-btn secondary">
              Find a Ride
            </Link>

            <Link to="/my-bookings" className="action-btn dark">
              View Bookings
            </Link>

            <div className="travel-tip">
              <strong>Travel tip</strong>
              <p>Review seat availability before booking so your trip details stay accurate.</p>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
