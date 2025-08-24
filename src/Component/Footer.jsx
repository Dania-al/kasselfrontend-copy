import React from "react";
import "../Css/footer.css";
import { Col, Container, Row } from "react-bootstrap";
import logo from "../assets/logo-no-background.webp";
import { Link } from "react-router-dom";
import twitter from "../assets/twitter.png";
import instagram from "../assets/instagram.png";
import facebook from "../assets/facebook-app-symbol.png";
import { useTranslation } from "react-i18next";
function Footer() {
   const { i18n } = useTranslation();
    const lang= i18n.language
  return (
    <div>
      <Container className="p-2">
        <Row>
          <hr className="hr_color" />
          <Col
            lg={4}
            md={6}
            sm={12}
            className="d-flex justify-content-evenly align-items-center"
          >
            <img
              alt=""
              src={logo}
              width="80"
              height="70"
              className="d-inline-block align-bottom"
            />{" "}
          </Col>
          <Col lg={4} md={6} sm={12}>
            <div className="rounded-social-buttons">
              <Link className="social-button twitter" href="#" target="_blank">
                <img
                  src={twitter}
                  alt="twitter"
                  height={"25px"}
                  width={"25px"}
                />
              </Link>
              <Link className="social-button youtube" href="#" target="_blank">
                <img
                  src={instagram}
                  alt="twitter"
                  height={"25px"}
                  width={"25px"}
                />
              </Link>
              <Link className="social-button facebook" href="#" target="_blank">
                <img
                  src={facebook}
                  alt="twitter"
                  height={"25px"}
                  width={"25px"}
                />
              </Link>
            </div>
          </Col>
          <Col
            lg={4}
            md={6}
            sm={12}
            className="d-flex justify-content-evenly align-items-center"
          >
            <Link
              to={"/contact"}
              style={{ textDecoration: "none", color: "gray" }}
            >
                               {lang === 'ar' ? "تواصل معنا" :" Contact Us"}
            </Link>
            <Link style={{ textDecoration: "none", color: "gray" }}>
                         {lang === 'ar' ? "عن EIPT" :"  About Us"}

            </Link>
            {/* <Link style={{ textDecoration: "none", color: "gray" }}>Terms</Link>
            <Link style={{ textDecoration: "none", color: "gray" }}>
              Privacy
            </Link> */}
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Footer;
