import React from "react";
import { Button, Col, Container, Image, Row } from "react-bootstrap";
import Carousel from "react-bootstrap/Carousel";
import learn from "../assets/learn.png";
import practice from "../assets/practice.png";
import improve from "../assets/improve.png";
import realtutor from "../assets/realtutor.png";
import "../Css/buildPath.css";
import { useTranslation } from "react-i18next";
function SecondHome() {
  const { t } = useTranslation();
  const Works_Features = t("Works Features", { returnObjects: true });
  const buildPath = t("buildPath", { returnObjects: true });
  const Benefits_Features = t("Benefits Features", { returnObjects: true });
 

  return (
    // BUILD YOU PATH
    <Container className="mt-5">
      <Row>
        <Col lg={12} md={12} sm={12} className="build_path">
          <h1 className="maintext_home animate-text-reveal">
            {t("How EIPT Works")}
            <span className="text_diffrent_color"> EIPT</span>
          </h1>
          <ul>
            {Array.isArray(Works_Features) && Works_Features.map((work, index) => (
              <li key={index}>
                <b>{work.title}</b> – {work.text}
              </li>
            ))}
          </ul>
          {/* <p className={`text_home `}>
            Daily lessons, real practice, and instant feedback to help you speak
            with confidence. Don’t be afraid to make mistakes — that’s how you
            learn.
          </p> */}
        </Col>
      </Row>
      <div className="slider_section_wrapper">
        <Carousel className="slider_build">
          <Carousel.Item interval={600}>
            <img
              className="d-block w-100"
              src={learn} // public folder usage
              alt="Second slide"
            />
          </Carousel.Item>
          <Carousel.Item interval={600}>
            <img
              className="d-block w-100"
              src={practice} // public folder usage
              alt="Second slide"
            />
          </Carousel.Item>
          <Carousel.Item interval={600}>
            <img
              className="d-block w-100"
              src={improve} // public folder usage
              alt="Second slide"
            />
          </Carousel.Item>
        </Carousel>
        <div className="build_path_cards_wrapper">
          <Row className="g-4 ">
            {Array.isArray(buildPath) && buildPath.map((build,index) => (
              <Col lg={4} md={6} sm={12} key={index}>
                <div className="build_path_card ">
                  <span className="icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="none"
                      className="text-primary-base"
                    >
                      <path
                        fill="#0D7C66"
                        d="M7 4c-.14 0-.26.02-.38.059-.78.156-1.4.762-1.56 1.525C5 5.702 5 5.82 5 5.956v10.757c0 1.624 1.34 2.934 3 2.934h11v-1.956H8c-.56 0-1-.43-1-.978a.98.98 0 0 1 1-.978h11V4.978A.98.98 0 0 0 18 4h-1v5.868l-2-1.956-2 1.956V4z"
                      ></path>
                    </svg>
                  </span>
                  <p className="title_card_build_path">{build.title}</p>
                  <p>{build.text}</p>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </div>
      {/* CHEAPER  */}
      <Row className="mt-5 align-items-center justify-content-center ">
        <Col
          lg={6}
          md={6}
          sm={12}
          className="d-flex align-items-center justify-content-center "
        >
          <div className="cont_build_img">
            <Image
              src={realtutor}
              srcSet={realtutor}
              sizes="(max-width: 768px) 100vw, 50vw"
              alt="real tutor img"
              className="build_img"
              loading="eager"
            />
          </div>
        </Col>
        <Col lg={6} md={6} sm={12}>
          <h1 className="maintext_home animate-text-reveal">
            {t("Benefits of Learning with")}
            <span className="text_diffrent_color"> EIPT</span>
          </h1>
          <ul>
            {Array.isArray(Benefits_Features) && Benefits_Features.map((benefits, index) => (
              <li key={index}>{benefits.title}</li>
            ))}
          </ul>
          {/* <div className="cont_nav_btn">
          <Button variant="info" className="btn_nav_blue">
            Get Started Now
          </Button>
          </div> */}
        </Col>
      </Row>
    </Container>
  );
}

export default SecondHome;
