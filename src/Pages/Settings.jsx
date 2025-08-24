import React, { useEffect, useState } from "react";
import SidebarLayout from "../Component/SidebarLayout";
import { Button, Container, Nav, Row, Col } from "react-bootstrap";
import email from "../assets/email.png";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modals from "../Component/Modals";
import { deleteAccount } from "../Features/Auth/authThunks";
import api from "../axiosInstances";
const plansAi = [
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

function Settings() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { i18n } = useTranslation();
  const { t } = useTranslation();
  const user = useSelector((state) => state.auth.user);
  const [error, setError] = useState(null);
  const questions = t("questions", { returnObjects: true });
  const lang = i18n.language;
  const [activeTab, setActiveTab] = useState("account");
  const [showModal, setShowModal] = useState(false);
  const [userPlan, setUserPlan] = useState(null);
  const [plans, setPlans] = useState([]);
  const [plan_id, setPlan_id] = useState(null);

  const deleteUserAccount = async (id) => {
    try {
      const resultAction = await dispatch(deleteAccount(id));
      if (deleteAccount.fulfilled.match(resultAction)) {
        navigate("/login");
      }
    } catch (error) {
      console.error(error);
    }
  };
  const getUserPlan = async () => {
    try {
      const res = await api.get(`/plans/user-plan-by-userid`, {
        withCredentials: true,
      });
      if (res.data?.userplan) {
        // setUserPlan(res.data.userplan);
        setPlans([
          {
            id: res.data.userplan.id,
            name: res.data.userplan?.Plan?.name,
            price: res.data.userplan?.Plan?.price,
            durationDays: res.data.userplan?.Plan?.durationDays,
            startDate: res.data.userplan?.startDate,
            expiryDate: res.data.userplan?.expiryDate,
            status: res.data.userplan?.status,
          },
        ]);
      } else {
        await getAllPlans();
      }
    } catch (error) {
      if (error.response?.status === 403) {
        await getAllPlans();
      } else {
        console.error("Error fetching user plan", error);
      }
    }
  };
  const getAllPlans = async () => {
    try {
      const res = await api.get(`/plans/get-all-plans`);
      setPlans(
        res.data.map((p) => ({
          id: p.id,
          name: p.name,
          price: p.price,
          durationDays: p.durationDays,
          startDate: null,
          expireDate: null,
          status: null,
        }))
      );
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    getUserPlan();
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
    <SidebarLayout
      headerTitle={lang === "ar" ? "الاعدادات" : "Settings"}
      iconHeader={"⚙️"}
    >
      <Nav
        variant="underline"
        defaultActiveKey="account"
        activeKey={activeTab}
        onSelect={(selectedKey) => setActiveTab(selectedKey)}
        className="custom_tabs"
      >
        <Nav.Item>
          <Nav.Link className="tab_link" eventKey={"account"}>
            {lang === "ar" ? "الحساب" : "Account"}
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link className="tab_link" eventKey="subscription">
            {lang === "ar" ? "الاشتراك" : "Subscription"}
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link className="tab_link" eventKey="help">
            {lang === "ar" ? "المساعدة والدعم" : "Help & Support"}
          </Nav.Link>
        </Nav.Item>
      </Nav>
      <hr className="hr_color" />
      {/*ACCOUNT DETAILS*/}
      {activeTab === "account" && (
        <Container className="cont_user_info">
          <h3 className="fw-bold">{lang === "ar" ? "الحساب" : "ِAccount"}</h3>
          <span className="text-secondary">
            {lang === "ar"
              ? "إدارة إعدادات حسابك."
              : "Manage your account settings."}
          </span>
          <div className="detials_account_setting ">
            <div>
              <img src={email} alt="email" />
            </div>
            <div className="ps-2">
              <h5 className="fw-bold">
                {" "}
                {lang === "ar" ? "البريد الالكتروني" : "Email Account"}
              </h5>
              <span className="text-secondary">{user?.email}</span>
            </div>
          </div>
          <hr className="hr_color" />
          <h6 className="fw-bold">
            {" "}
            {lang === "ar" ? "حذف الحساب" : "Delete Account"}
          </h6>
          <p className="text-secondary">
            {lang === "ar"
              ? "سيؤدي هذا الإجراء إلى حذف حسابك وبياناتك بشكل دائم."
              : "This action will permanently delete your account and your data."}
          </p>
          <Button
            variant="light"
            className="mt-3"
            onClick={() => setShowModal(!showModal)}
          >
            {lang === "ar" ? "حذف الحساب" : "Delete Account"}
          </Button>
        </Container>
      )}
      {/* SUBSCRIPTIONS */}
      {activeTab === "subscription" && (
        <Container fluid>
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
                {Array.isArray(plans) &&
                  plansAi.map((plan, index) => (
                    <li className="list_of_plan mb-4" key={index}>
                      <div className="d-flex align-items-center gap-3">
                        <span className="icons_plans fs-3">{plan.icon}</span>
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
              <div className="pro_box text-white text-center fw-bold">PRO</div>

              <ul className="plan_status_list p-0 m-0 mt-3">
                {plansAi.map((plan, index) => (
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
          <Row>
            <div>
              <h1 className="maintext_home text-center">
                <span className="text_diffrent_color">50x cheaper </span> than a
                real tutor{" "}
              </h1>
              <p className="text-center">Accessible anytime, anywhere</p>
              <Container>
                <p className="most_popular">MOST POPULAR</p>
                <div className="cont_price">
                  <Row>
                    {plans.map((plan) => {
                      const isUserPlan = !!plan.startDate && !!plan.expiryDate;
                      return (
                        <div
                          key={plan.id || plan.planId} // userPlan might have planId instead of id
                          className={`cont_price ${
                            plan_id === plan.id ? "active_plan" : ""
                          }`}
                          onClick={() => {
                            if (!isUserPlan) {
                              setPlan_id(plan.id);
                            }
                          }}
                        >
                          <Row>
                            <Col
                              lg={6}
                              md={6}
                              sm={6}
                              className="d-grid justify-content-center "
                            >
                              <p className="fw-bold">Plan Name: {plan.name}</p>
                              <p className="fw-bold">
                                Start Date :{plan.startDate}
                              </p>
                            </Col>
                            <Col
                              lg={6}
                              md={6}
                              sm={6}
                              className="d-grid justify-content-center "
                            >
                              <p className="fw-bold">Price : {plan.price} JD</p>
                              <p className="fw-bold">
                                Expiry Date :{plan.expiryDate}
                              </p>
                            </Col>
                          </Row>
                          <div className="d-flex justify-content-center align-items-center">
                            {/* <del className="text-danger">$17.48</del> */}
                            <span className="ms-2">
                              <b> Duration</b> : {plan.durationDays} Days
                            </span>
                            <span className="ms-2">
                              <b> Status</b> : {plan.status}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </Row>
                </div>
                <button
                  type="button"
                  className="submit-btn btn"
                  onClick={handlePlan}
                  disabled={!plan_id}
                >
                  Continue
                </button>

                {error && <p className="text-danger text-center">{error}</p>}
              </Container>
            </div>
            {/* </Col> */}
          </Row>
        </Container>
      )}
      {/* Frequently Asked Questions */}
      {activeTab === "help" && (
        <div className="faq">
          <h2 className="maintext_home">{t("faq")}</h2>
          {Array.isArray(questions) &&
            questions.map((question, index) => (
              <details key={index}>
                <summary>{question.ques}</summary>
                <p>{question.ans}</p>
              </details>
            ))}
        </div>
      )}
      <Modals
        show={showModal}
        onHide={() => setShowModal(false)}
        title="Confirm Account Deletion"
        subtitle="Are you sure you want to delete your account?"
        description="This action is irreversible. If you're a PRO user, all your assets and data will be permanently deleted. Please make sure you really want to proceed."
        deleteAccount={() => deleteUserAccount(user.id)}
      />
    </SidebarLayout>
  );
}

export default Settings;
