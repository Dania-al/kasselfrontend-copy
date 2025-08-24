import React from "react";
import SidebarLayout from "../Component/SidebarLayout";
import "../Css/profileAndSettings.css";
import { Container } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
function Profile() {
    const{i18n}=useTranslation();
  const lang=i18n.language
  const user=useSelector((state)=>state.auth.user)
  console.log("first",user)
  return (
    <SidebarLayout headerTitle={lang === 'ar' ? "الملف الشخصي":"View Profile"} iconHeader={"👤"}>
      <Container className="cont_user_info">
        <h3>{user?.name}</h3>
        <span className="text-secondary">{user?.email}</span>
      </Container>
      <Container className="cont_user_info">
        <div className="d-flex justify-content-between">
          <h5>📊 Active Level</h5>
          <span>Pre Intermediate</span>
        </div>
        <hr className="hr_color" />

        <div className="d-flex justify-content-between">
          <h5>👶🏻 Native Language</h5>
          <span>Arabic</span>
        </div>
        <hr className="hr_color" />

        <div className="d-flex justify-content-between">
          <h5>🎭️️️️ Interests</h5>
          <span>Technology,travel</span>
        </div>
        <hr className="hr_color" />

        <div className="d-flex justify-content-between">
          <h5>⛳️ Goals</h5>
          <span>10 min</span>
        </div>
      </Container>
    </SidebarLayout>
  );
}

export default Profile;
