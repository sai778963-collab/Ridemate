import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import logo from "../assets/logo.png";
import "./MyPayments.css";

function MyPayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPayments = async () => {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");

      try {
        const response = await axios.get(
          `http://localhost:8080/api/payments/user/${userId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setPayments(response.data);
      } catch (paymentError) {
        setError("Unable to load payment history.");
        console.error(paymentError);
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  const formatAmount = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN");
  };

  const formatDateTime = (dateTime) => {
    if (!dateTime) {
      return "Not available";
    }

    return new Date(dateTime).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short"
    });
  };

  const escapeHtml = (value) => {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };

  const downloadReceipt = (payment) => {
    const passengerName =
      payment.user?.name || payment.booking?.passenger?.name || localStorage.getItem("name");
    const ride = payment.booking?.ride || {};
    const receiptHtml = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>RideMate Receipt ${escapeHtml(payment.transactionId)}</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f3f7fb;
      color: #0f172a;
      padding: 32px;
    }
    .receipt {
      max-width: 720px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #dbe4ef;
      border-radius: 18px;
      padding: 32px;
      box-shadow: 0 18px 40px rgba(15, 23, 42, 0.12);
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 14px;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 18px;
      margin-bottom: 24px;
    }
    .brand img {
      width: 58px;
      height: 58px;
      object-fit: contain;
      border-radius: 14px;
    }
    h1, h2 {
      margin: 0;
    }
    h1 {
      color: #1d4ed8;
      font-size: 28px;
    }
    h2 {
      font-size: 22px;
      margin-bottom: 16px;
    }
    .row {
      display: flex;
      justify-content: space-between;
      gap: 18px;
      border-bottom: 1px solid #edf2f7;
      padding: 12px 0;
    }
    .label {
      color: #64748b;
      font-weight: 700;
    }
    .value {
      font-weight: 800;
      text-align: right;
    }
    .status {
      display: inline-block;
      background: #dcfce7;
      color: #166534;
      border-radius: 999px;
      padding: 7px 12px;
      font-weight: 800;
    }
    .amount {
      background: #0f172a;
      color: #ffffff;
      border-radius: 14px;
      margin-top: 22px;
      padding: 18px;
      font-size: 24px;
      font-weight: 900;
      text-align: right;
    }
  </style>
</head>
<body>
  <div class="receipt">
    <div class="brand">
      <img src="${escapeHtml(window.location.origin + logo)}" alt="RideMate Logo" />
      <div>
        <h1>RideMate</h1>
        <div>Payment Receipt</div>
      </div>
    </div>
    <h2>Transaction Details</h2>
    <div class="row"><span class="label">Transaction ID</span><span class="value">${escapeHtml(payment.transactionId)}</span></div>
    <div class="row"><span class="label">Passenger Name</span><span class="value">${escapeHtml(passengerName)}</span></div>
    <div class="row"><span class="label">Ride Details</span><span class="value">${escapeHtml(ride.source)} to ${escapeHtml(ride.destination)}</span></div>
    <div class="row"><span class="label">Travel Date</span><span class="value">${escapeHtml(ride.travelDate)}</span></div>
    <div class="row"><span class="label">Travel Time</span><span class="value">${escapeHtml(ride.travelTime)}</span></div>
    <div class="row"><span class="label">Payment Method</span><span class="value">${escapeHtml(payment.paymentMethod)}</span></div>
    <div class="row"><span class="label">Payment Date</span><span class="value">${escapeHtml(formatDateTime(payment.paymentDateTime))}</span></div>
    <div class="row"><span class="label">Status</span><span class="value"><span class="status">${escapeHtml(payment.paymentStatus)}</span></span></div>
    <div class="amount">Amount Paid: Rs ${escapeHtml(formatAmount(payment.amount))}</div>
  </div>
</body>
</html>`;
    const blob = new Blob([receiptHtml], { type: "text/html" });
    const receiptUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = receiptUrl;
    link.download = `RideMate-Receipt-${payment.transactionId}.html`;
    link.click();
    URL.revokeObjectURL(receiptUrl);
  };

  return (
    <div>
      <Navbar />

      <main className="my-payments-page">
        <div className="container">
          <div className="payments-header">
            <div>
              <span className="payments-kicker">Saved transactions</span>
              <h2>My Payments</h2>
            </div>
          </div>

          {loading && <div className="alert alert-info">Loading payments...</div>}

          {error && <div className="alert alert-danger">{error}</div>}

          {!loading && !error && payments.length === 0 && (
            <div className="alert alert-info">No payment history found.</div>
          )}

          <div className="row g-4">
            {payments.map((payment) => (
              <div className="col-md-6 col-xl-4" key={payment.id}>
                <div className="card payment-history-card h-100">
                  <div className="card-body">
                    <div className="history-topline">
                      <div className="history-icon">TXN</div>
                      <span className="badge bg-success">
                        {payment.paymentStatus}
                      </span>
                    </div>

                    <h4>Rs {formatAmount(payment.amount)}</h4>

                    <div className="history-row">
                      <span>Transaction ID</span>
                      <strong>{payment.transactionId}</strong>
                    </div>

                    <div className="history-row">
                      <span>Passenger</span>
                      <strong>
                        {payment.user?.name ||
                          payment.booking?.passenger?.name ||
                          localStorage.getItem("name")}
                      </strong>
                    </div>

                    <div className="history-row">
                      <span>Ride</span>
                      <strong>
                        {payment.booking?.ride?.source} to{" "}
                        {payment.booking?.ride?.destination}
                      </strong>
                    </div>

                    <div className="history-row">
                      <span>Method</span>
                      <strong>{payment.paymentMethod}</strong>
                    </div>

                    <div className="history-row">
                      <span>Payment Date</span>
                      <strong>{formatDateTime(payment.paymentDateTime)}</strong>
                    </div>

                    <button
                      className="btn btn-outline-primary w-100 receipt-button"
                      onClick={() => downloadReceipt(payment)}
                      type="button"
                    >
                      Download Receipt
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default MyPayments;
