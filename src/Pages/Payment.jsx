import React, { useEffect, useState } from "react";
import "../Css/payment.css";
import axios from "axios";
import { useParams } from "react-router-dom";
import api from "../axiosInstances";
import { useSelector } from "react-redux";
const API_URL = import.meta.env.VITE_API_URL;

export default function Payment() {
  const { plan_id } = useParams();
    const user = useSelector((state) => state.auth.user);
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("visa");
  const [selectedCard, setSelectedCard] = useState("1");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    card: "",
    exp: "",
    cvc: "",
  });
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [planDetails, setPlanDetails] = useState([]);
  const [error, setError] = useState(null);

const getPlanById = async () => {
  try {
    const res = await api.get(`/plans/get-plan-byid/${plan_id}`,{withCredentials:true});
    setPlanDetails(res.data.getPlan);
  } catch (error) {
    console.error(error);
  }
};

useEffect(() => {
  getPlanById();
}, [plan_id]);

  const handleTabClick = (method) => {
    setSelectedPaymentMethod(method);
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    let formattedValue = value;

    if (id === "visa") {
      formattedValue =
        value
          .replace(/\s+/g, "")
          .replace(/[^0-9]/g, "")
          .match(/.{1,4}/g)
          ?.join(" ") || value;
    } else if (id === "exp") {
      const val = value.replace(/\D/g, "");
      formattedValue =
        val.length >= 2 ? val.substring(0, 2) + "/" + val.substring(2, 4) : val;
    }

    setFormData((prev) => ({ ...prev, [id]: formattedValue }));
  };

  const handleBuyCashCliq = async () => {
    setLoading(true);
    try {
      await new Promise((res) => setTimeout(res, 2000));
      const res= await api.post(`/payment/create-payment`,{
        payment_method:selectedPaymentMethod,
        user_id:user.id,
        plan_id,
        amount:planDetails.price
      },{withCredentials:true});
      console.log(res.data)
      setSuccess(true);
      setTimeout(() => {
        window.location.href = "/";
      }, 3000);
    } catch {
      console.error(error)
      setSuccess(false);
      setError("Payment failed.")
    } finally {
      setLoading(false);
    }
  };
  const handleCheckout = () => {
    if (selectedPaymentMethod === "visa") {
      // handleBuyVisa();
    } else if (selectedPaymentMethod === "cash" || selectedPaymentMethod === "cliq") {
      handleBuyCashCliq(selectedPaymentMethod);
    }
  };

  return (
    <div>
      <div className="bg-particles"></div>

      <div className={`checkout-container ${loading ? "loading" : ""}`}>
        <div className="checkout-header">
          <div className="checkout-title">
            <i className="fas fa-shopping-cart"></i> EIPT Academy Pro
          </div>
          <div className="checkout-subtitle">Get Unlimited Access</div>
          {/* <div className="progress-bar"><div className="progress-fill" style={{ width: `${progress}%` }} /></div> */}
        </div>

        <div className="checkout-summary">
          <div className="summary-row">
            <span>Plan</span>
            <span>{planDetails.name}</span>
          </div>
          <div className="summary-row">
            <span>Price</span>
            <span>{planDetails.price} JD</span>
          </div>
          <div className="summary-row">
            <span>Duration</span>
            <span>{planDetails.durationDays} Days</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{planDetails.price} JD</span>
          </div>
        </div>

        <div className="payment-methods">
          <div className="payment-tabs">
            {["visa", "cliq", "cash"].map((method) => (
              <div
                key={method}
                className={`payment-tab ${
                  selectedPaymentMethod === method ? "active" : ""
                }`}
                onClick={() => handleTabClick(method)}
              >
                {method.toUpperCase()}
              </div>
            ))}
          </div>

          {/* <div className="payment-content">
            <div className="saved-cards">
              {[1, 2].map((id) => (
                <div
                  key={id}
                  className={`saved-card ${selectedCard === String(id) ? 'selected' : ''}`}
                  onClick={() => handleCardSelect(String(id))}
                >Card {id}</div>
              ))}
              <div className="add-new-card" onClick={() => setCurrentStep(2)}>+ Add New</div>
            </div>
          </div> */}
        </div>

        <form
          className={`checkout-form ${
            selectedPaymentMethod === "visa" ? "active" : ""
          }`}
        >
          {["name", "email", "phone", "card", "exp", "cvc"].map((field, i) => (
            <div className="form-group" key={i}>
              <label htmlFor={field}>{field.toUpperCase()}</label>
              <input
                type={field === "email" ? "email" : "text"}
                id={field}
                value={formData[field] || ""}
                onChange={handleInputChange}
                required
              />
            </div>
          ))}
        </form>

        {!success ? (
          <button
            className="checkout-btn"
            onClick={handleCheckout}
            disabled={loading}
          >
            <i className="fas fa-lock" /> Complete Secure Payment
          </button>
        ) : (
          <div className="checkout-success">
            <i className="fas fa-check-circle"></i>
            <div>Purchase successful!</div>
            <div>Redirecting to Home...</div>
          </div>
        )}
      </div>
      {error && <p className="text-danger text-center">{error}</p>}
    </div>
  );
}
