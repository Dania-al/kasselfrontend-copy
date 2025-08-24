import React from "react";
import "../Css/home.css";
import { Button, Col, Container, Image, Row } from "react-bootstrap";
import chart from "../assets/progress.png";
import { useTranslation } from "react-i18next";

function ThirdHome() {
  const { t } = useTranslation();
  const questions = t("questions", { returnObjects: true });

  return (
    <>
      {/* DAILY PROGRESS */}
      <div className="main_cont_home">
        <Container className="mt-5 ">
          <Row>
            <Col lg={12} md={12} sm={12} className="build_path">
              <h1 className="maintext_home animate-text-reveal">
                Turn Daily English Practice into
                <span className="text_diffrent_color"> Real Progress</span>
              </h1>
              <p className={`text_home`}>
                Consistent speaking builds confidence. Start now and expand your
                phrase count week by week with Learna.
              </p>
            </Col>
          </Row>
          <Row className="d-flex justify-content-center align-items-center">
            <Col lg={8} md={12} sm={12}>
              <img
                src={chart}
                alt="Second slide"
                className="daily_progress_img"
               
              />
            </Col>
          </Row>
        </Container>
      </div>
      <Container>
        {/* Frequently Asked Questions */}
        <Row className="mt-5">
          <div className="faq ">

            <h2 className="maintext_home text-center">{t("faq")}</h2>
          </div>
            {Array.isArray(questions) && questions.map((question, index) => (
              <details key={index}>
                <summary>{question.ques}</summary>
                <p>{question.ans}</p>
              </details>
            ))}

           
        </Row>
      </Container>
    </>
  );
}

export default ThirdHome;
