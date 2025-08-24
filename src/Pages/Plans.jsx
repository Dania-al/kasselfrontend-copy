import React, { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import "../Css/plans.css";
import api from "../axiosInstances";
import axios from "axios";
import { useSelector } from "react-redux";
const featuresPlans = [
  {
    icon: "👩🏻‍💻",
    title: "Facetime AI Conversation",
    description: "Learn & Practice Language",
  },
  {
    icon: "💯",
    title: "Real-time AI Feedback",
    description: "Get Feedback & Work on Your Weak Areas",
  },
  {
    icon: "📝",
    title: "Personalized Study Plan",
    description: "Purpose & Interest Specific Study Plan",
  },
  {
    icon: "⛳",
    title: "Control & Track Your Progress",
    description: "Personal Progress Program",
  },
  {
    icon: "🔇",
    title: "No ADs",
    description: "Start Conversations without ADs",
  },
];

function Plans() {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [plans, setPlans] = useState([]);
  const [plan_id, setPlan_id] = useState(null);
  const [error, setError] = useState(null);
  const getAllPlans = async () => {
    try {
      const res = await api.get(`/plans/get-all-plans`);
      setPlans(res.data);
      console.log(res.data);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    getAllPlans();
  }, []);
  const handlePlan = () => {
    if (!user) {
      setError("You Should Login To Continue");
      return;
    }
    if (!plan_id) {
      setError("You Should Select Plan To Continue");
      return;
    }
    navigate(`/payment/${plan_id}`);
  };
  return (
    <div>
      <Container fluid>
        <Row>
          <Col lg={8} md={12} sm={12} className="prewiev-plan ">
            {/* LEFT SIDE */}
            <Container>
              <Row>
                {/* LEFT SIDE */}
                <Col
                  lg={8}
                  md={8}
                  sm={6}
                  xs={10}
                  className="d-flex justify-content-center align-items-center"
                >
                  <ul className="p-0 m-0 ">
                    {Array.isArray(featuresPlans) &&
                      featuresPlans.map((plan, index) => (
                        <li className="list_of_plan mb-4" key={index}>
                          <div className="d-flex align-items-center gap-3">
                            <span className="icons_plans fs-3">
                              {plan.icon}
                            </span>
                            <div>
                              <h5 className="mb-1 fw-bold">{plan.title}</h5>
                              <p className="mb-0">{plan.description}</p>
                            </div>
                          </div>
                        </li>
                      ))}
                  </ul>
                </Col>

                {/* RIGHT SIDE */}
                <Col lg={4} md={4} sm={6} xs={2}>
                  <div className="pro_box text-white text-center fw-bold">
                    PRO
                  </div>

                  <ul className="plan_status_list p-0 m-0 mt-3">
                    {featuresPlans.map((plan, index) => (
                      <li
                        key={index}
                        className="list_pro d-flex justify-content-between align-items-center "
                      >
                        <span className="text-primary fs-5">✔️</span>
                      </li>
                    ))}
                  </ul>
                </Col>
              </Row>
            </Container>
          </Col>
          {/* RIGHT SIDE */}
          <Col
            lg={4}
            md={12}
            sm={12}
            className="d-flex justify-content-center align-items-center"
          >
            {" "}
            <div>
              <h1 className="maintext_home text-center">
                <span className="text_diffrent_color">50x cheaper </span> than a
                real tutor{" "}
              </h1>
              <p className="text-center">Accessible anytime, anywhere</p>
              <Container>
                <p className="most_popular">MOST POPULAR</p>
                {plans.map((plan) => (
                  <div
                    className={`cont_price ${
                      plan_id === plan.id ? "active_plan" : ""
                    }`}
                    key={plan.id}
                    onClick={() => setPlan_id(plan.id)}
                  >
                    <Row>
                      <Col
                        lg={6}
                        md={6}
                        sm={6}
                        className="d-grid justify-content-center "
                      >
                        <span className="fw-bold">{plan.name}</span>
                      </Col>
                      <Col
                        lg={6}
                        md={6}
                        sm={6}
                        className="d-grid justify-content-center "
                      >
                        <h4 className="fw-bold">{plan.price} JD</h4>
                      </Col>
                    </Row>
                    <div className="d-flex justify-content-center align-items-center">
                      {/* <del className="text-danger">$17.48</del> */}
                      <span className="ms-2">
                        <b> Duration</b> : {plan.durationDays} Days
                      </span>
                    </div>
                  </div>
                ))}

               
                <button
                  type="button"
                  className="submit-btn btn"
                  onClick={handlePlan}
                >
                  Continue
                </button>
                {error && <p className="text-danger text-center">{error}</p>}

              </Container>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Plans;
