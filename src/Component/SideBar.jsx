import React, { useState } from "react";
// import "./SideBar.css"; // move your styles here
import menu from "../assets/menu.png";
import menublk from "../assets/menublk.png";
import logo from "../assets/logo-no-background.webp";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { logOut } from "../Features/Auth/authThunks";
import { useDispatch } from "react-redux";
import { setExamMode, startEnglishSession } from "../Features/Exam/ExamSlice";

const SideBar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { i18n } = useTranslation();
  const lang = i18n.language;
  const [sidebarActive, setSidebarActive] = useState(false);

  const toggleSidebar = () => {
    setSidebarActive((prev) => !prev);
    console.log("first");
  };
  const handleLogout = async () => {
    try {
      const resultAction = await dispatch(logOut());
      if (logOut.fulfilled.match(resultAction)) {
        navigate("/");
      }
    } catch (error) {
      console.error(error);
    }
  };
  const handleFinalExam = async () => {
    const sessionId = await dispatch(startEnglishSession()).unwrap();
    if (sessionId) {
      navigate(`/final-exam/${sessionId}`);
      await dispatch(setExamMode("final"));
    }
  };
  return (
    <div>
      {/* Sidebar */}
      <nav className={`sidenav ${sidebarActive ? "active" : ""}`}>
        <img
          alt=""
          src={logo}
          width="70"
          height="55"
          className="logo_sidebar mb-5"
        />
        <ul>
          <li>
            <Link to={"/user-home"}>
              🏠{lang === "ar" ? "الرئيسية" : "Home"}
            </Link>
          </li>
          <li>
            <Link to={"/user-progress"}>
              📈{lang === "ar" ? "اداء الطالب" : "Progress"}
            </Link>
          </li>
          {/* <li>
            <Link to={"/final-exam"} onClick={handleFinalExam}>
              📔{lang === "ar" ? "الامتحان النهائي" : "Final Exam"}
            </Link>
          </li> */}
          <li>
            <Link to={"/profile"}>
              👤{lang === "ar" ? "الملف الشخصي" : "View Profile"}
            </Link>
          </li>
          <li>
            <Link to={"/settings"}>
              ⚙️{lang === "ar" ? "الاعدادات" : "Settings"}
            </Link>
          </li>
          <li>
            <Link onClick={handleLogout}>
              ❕{lang === "ar" ? "تسجيل خروج" : "Logout"}
            </Link>
          </li>
        </ul>
        <hr className="vr_line" color="#5c616b" />
      </nav>
      <div
        className={`menu ${sidebarActive ? "active" : ""}`}
        onClick={toggleSidebar}
      >
        <img
          src={
            sidebarActive
              ? "https://arsentech.github.io/source-codes/icons/close.svg"
              : "https://arsentech.github.io/source-codes/icons/menu.svg"
          }
          alt="menu"
          width="36"
          height="36"
        />{" "}
      </div>
    </div>
  );
};

export default SideBar;
