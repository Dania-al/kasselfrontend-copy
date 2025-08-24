// components/SidebarLayout.js
import React from "react";
import Sidebar from "./SideBar";
import { Container, Row, Col } from "react-bootstrap";
import UserHeader from "./UserHeader";
import { useTranslation } from "react-i18next";

const SidebarLayout = ({ children, headerTitle,iconHeader }) => {
      const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  return (
    <Container fluid className="p-0">
      <Row className="g-0">
        {/* Sidebar - 25% of screen */}
        <Col xl={2} lg={12} md={12} sm={12} className="sidebar">
          <Sidebar />
        </Col>

        {/* Main content - 75% of screen */}
        <Col xl={10} lg={12} md={12} sm={12} className="main-content px-5 py-4">
          <UserHeader headerTitle={headerTitle} iconHeader={iconHeader}/>
          <div>{children}</div>
        </Col>
      </Row>
    </Container>
  );
};

export default SidebarLayout;
