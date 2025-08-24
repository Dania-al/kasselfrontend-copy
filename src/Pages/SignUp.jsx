import React, { useEffect, useState } from "react";
import "../Css/login.css";
import human from "../assets/login.jpeg";
import logo from "../assets/logo-no-background.webp";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Alert } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { signUpUser } from "../Features/Auth/authThunks";
import { clearError } from "../Features/Auth/authSlice";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { useTranslation } from "react-i18next";

const API_URL = import.meta.env.VITE_API_URL;

function SignUp() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { i18n } = useTranslation();
    const lang = i18n.language;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const { loading, error } = useSelector((state) => state.auth);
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
  const handleSubmitSignUp = async (e) => {
    e.preventDefault();
    try {
      const resultAction = await dispatch(signUpUser(formData));
      if (signUpUser.fulfilled.match(resultAction)) {
        navigate(`/login`);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <div className="login-page">
        <div className="prewiev-hero">
          <img src={human} alt="sign in img" />
        </div>

        <div className="login-form form-hero">
          <div className="form-head">
            <span className="logo">
              <img
                alt="logo"
                src={logo}
                width="80"
                height="70"
                className="d-inline-block align-bottom"
              />{" "}
            </span>
            <h1 className="login-title">{lang === 'ar' ? "انشاء حساب جديد" : "Create New Account"}</h1>
          </div>

          <form onSubmit={handleSubmitSignUp} className="form">
            <label className="input-hero" htmlFor="name">
              <input
                type="text"
                name="name"
                id="name"
                required
                value={formData.name}
                onChange={handleChangeInput}
              />
              <span className="input-name">  {lang === 'ar' ? "الاسم" : "Name"}</span>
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
            <label className="input-hero" htmlFor="email">
              <input
                type="email"
                name="email"
                id="email"
                required
                value={formData.email}
                onChange={handleChangeInput}
              />
              <span className="input-name"> {lang === 'ar' ? "البريد الالكتروني" : "Email"}  </span>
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
         
            <PhoneInput
              defaultCountry="jo"
              className="phone_input"
              value={formData.phone}
              onChange={(phone) => setFormData((prev) => ({ ...prev, phone }))}
            />
                       <label className="input-hero" htmlFor="password">
              <input
                type="password"
                name="password"
                id="password"
                required
                value={formData.password}
                onChange={handleChangeInput}
              />
              <span className="input-name"> {lang === 'ar' ? "كلمة السر" : "Password"} </span>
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
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M17 22H7C3 22 2 21 2 17V15C2 11 3 10 7 10H17C21 10 22 11 22 15V17C22 21 21 22 17 22Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </label>
            <label
              className="input-hero password-input"
              htmlFor="confirmPassword"
            >
              <input
                type="password"
                name="confirmPassword"
                id="confirmPassword"
                required
                value={formData.confirmPassword}
                onChange={handleChangeInput}
              />
              <span className="input-name"> {lang === 'ar' ? "تأكيد كلمة السر" : "Confirm Password"} </span>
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
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M17 22H7C3 22 2 21 2 17V15C2 11 3 10 7 10H17C21 10 22 11 22 15V17C22 21 21 22 17 22Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </label>
            {error && <p className="error_message">{error}</p>}

            <button type="submit" className="submit-btn btn">
              {/* {loading ? "Registering..." : "Sign Up"}{" "} */}
              {lang === 'ar' ? "تسجيل حساب" : "Sign Up"}
            </button>

            <div className="form-bottom">
             {lang === 'ar' ? "لديك حساب" : " Do you have account?"}
              <Link to={"/login"} className="text-success">
                {lang === 'ar' ? " تسجيل دخول" : "Login"}
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
