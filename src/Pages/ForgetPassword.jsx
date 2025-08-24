import React, { useEffect, useState } from "react";
import "../Css/login.css";
import human from "../assets/login.jpeg";
import logo from "../assets/logo-no-background.webp";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { login, reqResetPassword } from "../Features/Auth/authThunks";
import { Alert } from "react-bootstrap";
import { clearError } from "../Features/Auth/authSlice";
const API_URL = import.meta.env.VITE_API_URL;

function ForgetPassword() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const { loading, error } = useSelector((state) => state.auth);
  const [successMessage, setsuccessMessage] = useState("");
  // reset the error state when the component mounts.
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleForgetPassword = async (e) => {
    e.preventDefault();
    try {
      const resultAction = await dispatch(reqResetPassword(email));
      if (reqResetPassword.fulfilled.match(resultAction)) {
        setsuccessMessage(resultAction.payload.message);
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

          <form onSubmit={handleForgetPassword} className="form">
            <label className="input-hero" htmlFor="email">
              <input
                type="email"
                name="email"
                id="email"
                value={email}
                required
                onChange={(e) => setEmail(e.target.value)}
              />
              <span className="input-name"> Email </span>
              <span className="input-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M17 20.5H7C4 20.5 2 19 2 15.5V8.5C2 5 4 3.5 7 3.5H17C20 3.5 22 5 22 8.5V15.5C22 19 20 20.5 17 20.5Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M17 9L13.87 11.5C12.84 12.32 11.15 12.32 10.12 11.5L7 9"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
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
              {loading ? "Loading..." : " Send Request"}
            </button>

            <div className="form-bottom">
              Do you have account?
              <Link to={"/login"} className="text-success">
                Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ForgetPassword;
