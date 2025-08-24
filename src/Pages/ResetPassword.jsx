import React, { useEffect, useState } from "react";
import "../Css/login.css";
import human from "../assets/login.jpeg";
import logo from "../assets/logo-no-background.webp";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import {
  login,
  reqResetPassword,
  resetPassword,
} from "../Features/Auth/authThunks";
import { Alert } from "react-bootstrap";
import { clearError } from "../Features/Auth/authSlice";
const API_URL = import.meta.env.VITE_API_URL;

function ResetPassword() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { token } = useParams();

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const { loading, error } = useSelector((state) => state.auth);
  const [successMessage, setsuccessMessage] = useState("");
  // reset the error state when the component mounts.
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleChangeInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Password don`t match");
      return;
    }
    try {
      const resultAction = await dispatch(resetPassword({ formData, token }));
      if (resetPassword.fulfilled.match(resultAction)) {
        setsuccessMessage(resultAction.payload.message);
        setTimeout(() => {
          navigate("/login");
        }, 3000);
      }
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div>
      <div className="login-page">
        <div className="prewiev-hero">
          <img src={human} alt="" />
        </div>

        <div className="login-form form-hero">
          <div className="form-head">
            <span className="logo">
              <img
                alt=""
                src={logo}
                width="80"
                height="70"
                className="d-inline-block align-bottom"
              />{" "}
            </span>
            <h1 className="login-title">Forget Password</h1>
          </div>

          <form onSubmit={handleResetPassword} className="form">
            <label className="input-hero" htmlFor="password">
              <input
                type="password"
                name="password"
                id="password"
                required
                value={formData.password}
                onChange={handleChangeInput}
              />
              <span className="input-name"> Password </span>
              <span className="input-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M6 10V8C6 4.69 7 2 12 2C17 2 18 4.69 18 8V10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 18.5C13.3807 18.5 14.5 17.3807 14.5 16C14.5 14.6193 13.3807 13.5 12 13.5C10.6193 13.5 9.5 14.6193 9.5 16C9.5 17.3807 10.6193 18.5 12 18.5Z"
                    stroke="currentColor"
                    stroke-width="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M17 22H7C3 22 2 21 2 17V15C2 11 3 10 7 10H17C21 10 22 11 22 15V17C22 21 21 22 17 22Z"
                    stroke="currentColor"
                    stroke-width="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </label>
            <label className="input-hero password-input" for="confirmPassword">
              <input
                type="password"
                name="confirmPassword"
                id="confirmPassword"
                required
                value={formData.confirmPassword}
                onChange={handleChangeInput}
              />
              <span className="input-name"> Confirm Password </span>
              <span className="input-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M6 10V8C6 4.69 7 2 12 2C17 2 18 4.69 18 8V10"
                    stroke="currentColor"
                    stroke-width="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 18.5C13.3807 18.5 14.5 17.3807 14.5 16C14.5 14.6193 13.3807 13.5 12 13.5C10.6193 13.5 9.5 14.6193 9.5 16C9.5 17.3807 10.6193 18.5 12 18.5Z"
                    stroke="currentColor"
                    stroke-width="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M17 22H7C3 22 2 21 2 17V15C2 11 3 10 7 10H17C21 10 22 11 22 15V17C22 21 21 22 17 22Z"
                    stroke="currentColor"
                    stroke-width="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </label>
            {error && <p className="error_message">{error}</p>}
            {successMessage && (
              <p className="success_message">{successMessage}</p>
            )}

            <button type="submit" className="submit-btn btn">
              {loading ? "Loading..." : " Submit"}
            </button>

            <div className="form-bottom">
           Do you have account?
              <Link to={"/login"}className="text-success">Login</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
