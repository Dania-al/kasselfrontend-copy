import React, { useEffect, useState } from "react";
import SidebarLayout from "../Component/SidebarLayout";
import "../Css/userHome.css";
import Carousel from "react-bootstrap/Carousel";

import { Alert, Button, Col, Container, Nav, Row } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import Form from "react-bootstrap/Form";
import axios from "axios";
import api from "../axiosInstances";
import { useNavigate } from "react-router-dom";
import { setExamMode, startEnglishSession } from "../Features/Exam/ExamSlice";
import { useDispatch, useSelector } from "react-redux";
const API_URL = import.meta.env.VITE_API_URL;

function UserHome() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { i18n } = useTranslation();
  const lang = i18n.language;
  const [levels, setLevels] = useState([]);
  const [quesTypes, setQuesTypes] = useState([]);
  const [topics, setTopics] = useState([]);
  const [level_id, setLevel_id] = useState(null);
  const [qType_id, setQType_id] = useState(null);
  const [activeTab, setActiveTab] = useState(quesTypes[0]?.qType || "");
  const [selectedTopic, setSelectedTopic] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [loaclError, setLocalError] = useState(null);
  const { error } = useSelector((state) => state.Exam);
  useEffect(() => {
    const getLevels = async () => {
      try {
        const res = await api.get(`/questions/all-levels`, {
          withCredentials: true,
        });
        setLevels(res.data.levels);

        if (res.data.levels.length > 0) {
          const firstLevelId = res.data.levels[0].id;
          setLevel_id(firstLevelId); // set default
          handleChangeLevel({ target: { value: firstLevelId } }); // trigger filter for default
        }
      } catch (error) {
        console.error(error);
        setLocalError(error?.response?.data?.message);
      }
    };
    getLevels();
  }, []);
  const handleChangeLevel = async (e) => {
    const getlevel_id = e.target.value;
    setLevel_id(getlevel_id);

    try {
      const res = await api.get(`/questions/get-qtype-bylevel/${getlevel_id}`, {
        withCredentials: true,
      });
      setQuesTypes(res.data);

      // ✅ Auto-select first qType if available
      if (res.data.length > 0) {
        const firstQType = res.data[0];
        setActiveTab(firstQType.qType);
        setQType_id(firstQType.id);
        // Fetch topics for that qType immediately
        const topicsRes = await api.get(
          `/questions/get-topic-ByLevel-AndQType/${getlevel_id}/${firstQType.id}`,
          { withCredentials: true }
        );
        setTopics(topicsRes.data);
      }
    } catch (error) {
      console.error(error);
      setLocalError(error?.response?.data?.message);
    }
  };

  const handleQType = async (selectedKey) => {
    const qType = quesTypes.find((q) => q.qType === selectedKey);
    if (!qType) return;
    const qType_id = qType.id;
    setActiveTab(selectedKey);
    setQType_id(qType_id);
    try {
      const res = await api.get(
        `/questions/get-topic-ByLevel-AndQType/${level_id}/${qType_id}`,
        {
          withCredentials: true,
        }
      );
      setTopics(res.data);
    } catch (error) {
      console.error(error);
      setLocalError(error?.response?.data?.message);
    }
  };

  const desktopChunks = chunkArray(topics, 15); // 15 cards per slide for desktop
  const mobileChunks = chunkArray(topics, 1); // 1 card per slide for mobile
  const handleCheck = (topicId) => {
    setSelectedTopic((prev) => {
      const updated = prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId];
      setSelectAll(updated.length === topics.length);
      return updated;
    });
  };
  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedTopic([]);
      setSelectAll(false);
    } else {
      const allTopicsIds = topics.flatMap((topic) => topic.id);
      setSelectedTopic(allTopicsIds);
      setSelectAll(true);
    }
  };
  const handleExam = async () => {
    const sessionId = await dispatch(startEnglishSession()).unwrap();
    if (sessionId) {
      navigate(
        `/exam/${level_id}/${qType_id}/${sessionId}?topic_ids=${selectedTopic.join(
          ","
        )}`
      );
      await dispatch(setExamMode("exam"))
    }
  };
  if (error)
    return (
      <Alert variant="danger" className="mt-3 text-center">
        Error: {error}
      </Alert>
    );
  return (
    <SidebarLayout
      headerTitle={lang === "ar" ? "الرئيسية" : "HOME"}
      iconHeader={"🏠"}
    >
      <Container>
        <Row>
          <h1 className="maintext_home mb-4">{lang === 'ar' ? "منصة تعلم الانجليزي" : "English Learning Platform"}</h1>

          <Form.Select
            aria-label="Default select example"
            className="mb-5"
            onChange={handleChangeLevel}
            value={level_id}
          >
            <option>Show Levels</option>
            {levels.map((levelsdata) => (
              <option key={levelsdata.id} value={levelsdata.id}>
                {levelsdata.level} : {levelsdata.description}
              </option>
            ))}
          </Form.Select>
          <Nav
            variant="underline"
            activeKey={activeTab}
            onSelect={handleQType}
            className="custom_tabs"
          >
            {quesTypes.map((qtypes) => (
              <Nav.Item key={qtypes.qType}>
                <Nav.Link className="tab_link" eventKey={qtypes.qType}>
                  {qtypes.qType}
                </Nav.Link>
              </Nav.Item>
            ))}
          </Nav>
        </Row>
        <Row>
          <h4 className="fw-bold mt-5">{activeTab} Topics</h4>
          <div>
            <Form.Check
              inline
              label="Select All"
              name="group1"
              type={"checkbox"}
              checked={selectAll}
              onChange={handleSelectAll}
            />
          </div>
          {/* ✅ Desktop / Tablet View (15 cards per slide) */}
          <div className="d-none d-md-block">
            <Carousel
              interval={null}
              controls
              indicators
              className="topic_carousel"
            >
              {desktopChunks.map((group, index) => (
                <Carousel.Item key={index}>
                  <Row className="g-3 justify-content-center py-3">
                    {group.map((card) => (
                      <Col key={card.id} lg={2} md={3} sm={6}>
                        <div
                          className={`topic_card p-3 border rounded text-center ${
                            selectedTopic.includes(card.id)
                              ? "bg_selected_topic"
                              : ""
                          }`}
                        >
                          <Form.Check
                            inline
                            label={card.topic}
                            name={card.id}
                            type="checkbox"
                            checked={selectedTopic.includes(card.id)}
                            onChange={() => handleCheck(card.id)}
                          />
                        </div>
                      </Col>
                    ))}
                  </Row>
                </Carousel.Item>
              ))}
            </Carousel>
          </div>

          {/* ✅ Mobile View (1 card per slide) */}
          <div className="d-block d-md-none">
            <Carousel
              interval={null}
              controls
              indicators
              className="topic_carousel"
            >
              {mobileChunks.map((group, index) => (
                <Carousel.Item key={index}>
                  <div className="p-3">
                    {group.map((card) => (
                      <div
                        className={`topic_card p-3 border rounded text-center ${
                          selectedTopic.includes(card.id)
                            ? "bg_selected_topic"
                            : ""
                        }`}
                      >
                        <Form.Check
                          inline
                          label={card.topic}
                          name={card.id}
                          type="checkbox"
                          onChange={() => handleCheck(card.id)}
                          checked={selectedTopic.includes(card.id)}
                        />
                      </div>
                    ))}
                  </div>
                </Carousel.Item>
              ))}
            </Carousel>
          </div>
        </Row>
        {loaclError && <p className="text-danger text-center">{loaclError}</p>}

        <Row>
          <div className="d-flex justify-content-end">
            <Button className="btn_nav_blue " onClick={handleExam}>
              {lang === "ar" ? "إنشاء الامتحان" : "Generate Exam"}
            </Button>
          </div>
        </Row>
      </Container>
    </SidebarLayout>
  );
}
function chunkArray(arr, size) {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

export default UserHome;
