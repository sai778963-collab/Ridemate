import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Payment.css";

const paymentMethods = [
  {
    value: "UPI",
    title: "UPI",
    icon: "UPI",
    description: "Pay using any UPI app",
    fields: ["upiId"]
  },
  {
    value: "CARD",
    title: "Card",
    icon: "CARD",
    description: "Credit or debit card",
    fields: ["cardNumber", "cardHolderName", "expiry", "cvv"]
  },
  {
    value: "NET_BANKING",
    title: "Net Banking",
    icon: "NB",
    description: "Choose your bank",
    fields: ["bankName"]
  },
  {
    value: "CASH",
    title: "Cash",
    icon: "Rs",
    description: "Pay to rider",
    fields: []
  }
];

function Payment() {
  const { rideId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [ride, setRide] = useState(location.state?.ride || null);
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [formData, setFormData] = useState({
    upiId: "",
    cardNumber: "",
    cardHolderName: "",
    expiry: "",
    cvv: "",
    bankName: ""
  });
  const [errors, setErrors] = useState({});
  const [isPaying, setIsPaying] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const selectedMethod = paymentMethods.find(
    (method) => method.value === paymentMethod
  );
  const totalAmount = useMemo(() => {
    return Number(ride?.costPerPerson || 0);
  }, [ride]);

  useEffect(() => {
    if (ride || !rideId) {
      return;
    }

    const savedRide = sessionStorage.getItem(`ridemate-payment-ride-${rideId}`);

    if (savedRide) {
      setRide(JSON.parse(savedRide));
      return;
    }

    const fetchRide = async () => {
      const token = localStorage.getItem("token");

      try {
        const response = await axios.get(
          `http://localhost:8080/api/rides/${rideId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setRide(response.data);
      } catch (error) {
        setErrors({
          ride: "Unable to load ride details. Please go back and select the ride again."
        });
        console.error(error);
      }
    };

    fetchRide();
  }, [ride, rideId]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  };

  const selectPaymentMethod = (method) => {
    setPaymentMethod(method);
    setErrors({});
  };

  const validatePayment = () => {
    const nextErrors = {};

    if (!rideId || !ride) {
      nextErrors.ride = "Ride details are required.";
    }

    if (!paymentMethod) {
      nextErrors.paymentMethod = "Please select a payment method.";
    }

    if (selectedMethod?.fields.includes("upiId")) {
      const upiPattern = /^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/;

      if (!upiPattern.test(formData.upiId.trim())) {
        nextErrors.upiId = "Enter a valid UPI ID, for example abc@okhdfcbank.";
      }
    }

    if (selectedMethod?.fields.includes("cardNumber")) {
      const digits = formData.cardNumber.replace(/\s/g, "");

      if (!/^\d{12,19}$/.test(digits)) {
        nextErrors.cardNumber = "Enter a valid card number.";
      }
    }

    if (
      selectedMethod?.fields.includes("cardHolderName") &&
      !formData.cardHolderName.trim()
    ) {
      nextErrors.cardHolderName = "Card holder name is required.";
    }

    if (
      selectedMethod?.fields.includes("expiry") &&
      !/^\d{2}\/\d{2}$/.test(formData.expiry)
    ) {
      nextErrors.expiry = "Use MM/YY format.";
    }

    if (
      selectedMethod?.fields.includes("cvv") &&
      !/^\d{3,4}$/.test(formData.cvv)
    ) {
      nextErrors.cvv = "Enter a valid CVV.";
    }

    if (
      selectedMethod?.fields.includes("bankName") &&
      !formData.bankName.trim()
    ) {
      nextErrors.bankName = "Please choose a bank.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const payNow = async () => {
    if (!validatePayment()) {
      return;
    }

    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    try {
      setIsPaying(true);

      await axios.post(
        `http://localhost:8080/api/bookings/book?userId=${userId}&rideId=${rideId}&seatsBooked=1`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      sessionStorage.removeItem(`ridemate-payment-ride-${rideId}`);
      setSuccessMessage("Payment Successful! Ride booked successfully.");

      setTimeout(() => {
        navigate("/my-bookings");
      }, 1500);
    } catch (error) {
      setErrors({
        payment: error.response?.data?.message || "Booking failed. Please try again."
      });
      setIsPaying(false);
      console.error(error);
    }
  };

  const renderPaymentFields = () => {
    if (paymentMethod === "UPI") {
      return (
        <div className="mb-3">
          <label className="form-label">UPI ID</label>
          <input
            className={`form-control ${errors.upiId ? "is-invalid" : ""}`}
            name="upiId"
            placeholder="abc@okhdfcbank"
            value={formData.upiId}
            onChange={handleChange}
          />
          {errors.upiId && <div className="invalid-feedback">{errors.upiId}</div>}
        </div>
      );
    }

    if (paymentMethod === "CARD") {
      return (
        <>
          <div className="mb-3">
            <label className="form-label">Card Number</label>
            <input
              className={`form-control ${errors.cardNumber ? "is-invalid" : ""}`}
              name="cardNumber"
              placeholder="1234 5678 9012"
              value={formData.cardNumber}
              onChange={handleChange}
            />
            {errors.cardNumber && (
              <div className="invalid-feedback">{errors.cardNumber}</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Card Holder Name</label>
            <input
              className={`form-control ${
                errors.cardHolderName ? "is-invalid" : ""
              }`}
              name="cardHolderName"
              placeholder="Full name"
              value={formData.cardHolderName}
              onChange={handleChange}
            />
            {errors.cardHolderName && (
              <div className="invalid-feedback">{errors.cardHolderName}</div>
            )}
          </div>

          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Expiry</label>
              <input
                className={`form-control ${errors.expiry ? "is-invalid" : ""}`}
                name="expiry"
                placeholder="MM/YY"
                value={formData.expiry}
                onChange={handleChange}
              />
              {errors.expiry && (
                <div className="invalid-feedback">{errors.expiry}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">CVV</label>
              <input
                className={`form-control ${errors.cvv ? "is-invalid" : ""}`}
                name="cvv"
                placeholder="123"
                type="password"
                value={formData.cvv}
                onChange={handleChange}
              />
              {errors.cvv && <div className="invalid-feedback">{errors.cvv}</div>}
            </div>
          </div>
        </>
      );
    }

    if (paymentMethod === "NET_BANKING") {
      return (
        <div className="mb-3">
          <label className="form-label">Bank</label>
          <select
            className={`form-select ${errors.bankName ? "is-invalid" : ""}`}
            name="bankName"
            value={formData.bankName}
            onChange={handleChange}
          >
            <option value="">Select bank</option>
            <option value="SBI">SBI</option>
            <option value="HDFC">HDFC</option>
            <option value="ICICI">ICICI</option>
            <option value="Axis">Axis</option>
            <option value="Canara">Canara</option>
          </select>
          {errors.bankName && (
            <div className="invalid-feedback">{errors.bankName}</div>
          )}
        </div>
      );
    }

    return (
      <div className="cash-note">
        <strong>Cash selected</strong>
        <p>No extra details are needed. Pay the rider directly during the trip.</p>
      </div>
    );
  };

  return (
    <div>
      <Navbar />

      <main className="payment-page">
        <div className="container">
          <div className="payment-header">
            <div>
              <span className="payment-kicker">Simulated checkout</span>
              <h2>Complete Payment</h2>
            </div>
            <button
              className="btn btn-outline-secondary"
              onClick={() => navigate("/rides")}
              type="button"
            >
              Back to Rides
            </button>
          </div>

          {errors.ride ? (
            <div className="alert alert-warning">{errors.ride}</div>
          ) : (
            <div className="row g-4">
              <div className="col-lg-5">
                <div className="card payment-summary-card">
                  <div className="card-body">
                    <div className="summary-icon">RM</div>
                    <h4>Ride Details</h4>

                    <div className="summary-row">
                      <span>Source</span>
                      <strong>{ride?.source || "Loading..."}</strong>
                    </div>

                    <div className="summary-row">
                      <span>Destination</span>
                      <strong>{ride?.destination || "Loading..."}</strong>
                    </div>

                    <div className="summary-row">
                      <span>Travel Date</span>
                      <strong>{ride?.travelDate || "Loading..."}</strong>
                    </div>

                    <div className="summary-row">
                      <span>Travel Time</span>
                      <strong>{ride?.travelTime || "Loading..."}</strong>
                    </div>

                    <div className="summary-row">
                      <span>Seats</span>
                      <strong>1</strong>
                    </div>

                    <div className="amount-box">
                      <span>Total Amount</span>
                      <strong>Rs {totalAmount.toLocaleString("en-IN")}</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-7">
                <div className="card payment-form-card">
                  <div className="card-body">
                    <h4>Payment Method</h4>

                    <div className="method-grid four-methods">
                      {paymentMethods.map((method) => (
                        <button
                          className={`method-card ${
                            paymentMethod === method.value ? "active" : ""
                          }`}
                          key={method.value}
                          onClick={() => selectPaymentMethod(method.value)}
                          type="button"
                        >
                          <span className="method-radio" />
                          <span className="method-icon">{method.icon}</span>
                          <strong>{method.title}</strong>
                          <small>{method.description}</small>
                        </button>
                      ))}
                    </div>

                    <div className="payment-fields">{renderPaymentFields()}</div>

                    {errors.paymentMethod && (
                      <div className="alert alert-danger">{errors.paymentMethod}</div>
                    )}

                    {errors.payment && (
                      <div className="alert alert-danger">{errors.payment}</div>
                    )}

                    {successMessage && (
                      <div className="success-panel">
                        <div className="success-check">✓</div>
                        <div>
                          <strong>{successMessage}</strong>
                          <p>Redirecting to My Bookings...</p>
                        </div>
                      </div>
                    )}

                    <div className="payment-actions">
                      <button
                        className="btn btn-success btn-lg pay-button"
                        disabled={isPaying || Boolean(successMessage) || !ride}
                        onClick={payNow}
                        type="button"
                      >
                        {isPaying ? "Processing..." : "Pay"}
                      </button>

                      <button
                        className="btn btn-outline-secondary btn-lg pay-button"
                        disabled={isPaying || Boolean(successMessage)}
                        onClick={() => navigate("/rides")}
                        type="button"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Payment;
