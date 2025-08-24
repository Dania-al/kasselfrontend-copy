import React from "react";
import "../Css/home.css";
import ai from "../assets/home.png";
import feedback from "../assets/feedback.jpg";
import placementTest from "../assets/placmenttestonline.png";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";
import { Button } from "react-bootstrap";
import SecondHome from "./SecondHome";
import ThirdHome from "./ThirdHome";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
function Home() {
  const { i18n } = useTranslation();
  const lang = i18n.language;
  const { t } = useTranslation();
  const feauters = t("features", { returnObjects: true });

  return (
    <>
      {/* HERO SECTION */}
      <div className="main_cont_home">
        <Container>
          <Row className="align-items-center justify-content-center ">
            <Col xs={12}></Col>
            <React.Fragment>
              <Col lg={6} md={6} className={`hero-text-content `}>
                <h1 className="maintext_home animate-text-reveal">
                  <span className="text_diffrent_color">{t("title")} </span>{" "}
                  {t("subtitle")}
                </h1>
                <p className={`text_home `}>{t("description")}</p>
                <div className="cont_nav_btn">
                  <Link to={"/plans"}>
                    <Button variant="info" className="btn_nav_blue">
                      {t("Show Plan")}{" "}
                    </Button>
                  </Link>
                </div>
              </Col>
              <Col lg={6} md={6} className={`hero-image-content `}>
                <Image
                  src={ai}
                  srcSet={ai}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  alt="home img"
                  className="mainHome_img floating-shadow"
                  loading="eager"
                />
              </Col>
            </React.Fragment>
          </Row>
        </Container>
      </div>
      {/* Why Choose EIPT SECTION */}
      <Container className="mt-5">
        <Row className="align-items-center justify-content-center ">
          <Col lg={6} md={6} sm={12}>
            <Image
              src={feedback}
              srcSet={feedback}
              sizes="(max-width: 768px) 100vw, 50vw"
              alt="home img"
              className="feedback_home_img floating-shadow "
              loading="eager"
            />
          </Col>
          <Col lg={6} md={6} sm={12}>
            <h1 className="maintext_home animate-text-reveal">
              {t("Why Choose EIPT?")}
              <span className="text_diffrent_color"> EIPT </span>{" "}
            </h1>
            <ul>
              {Array.isArray(feauters) &&
                feauters.map((feature, index) => (
                  <li key={index}>
                    <b>{feature.title}</b> – {feature.text}
                  </li>
                ))}
            </ul>
          </Col>
        </Row>
        <Row>
          <div className="cont_test">
            <img
              src={placementTest}
              alt="placementTest"
              className="placment_test_img"
            />
            <h1 className="text_test">{t("placment test")}</h1>
            <Button className="btn_nav_blue btn_over_img">
              {t("btn placment test")}
            </Button>
          </div>
        </Row>
      </Container>
      {/* PLACEMENT TEST  */}
      <SecondHome />
      <ThirdHome />
    </>
  );
}

export default Home;
