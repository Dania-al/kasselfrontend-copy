import React, { useEffect, useState } from "react";
import SidebarLayout from "../Component/SidebarLayout";
import { useTranslation } from "react-i18next";
import { PieChart, Pie, Cell } from "recharts";
import axios from "axios";
import { Col, Row, Container, Alert } from "react-bootstrap";
import api from "../axiosInstances";
import { useSelector } from "react-redux";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
const COLORS = [
  "#91DDCF",
  "#fcd392",
  "#018abe",
  "#9FB3DF",
  "#2e7073",
  "#0088FE",
  "#00C49F",
  "#ffad98",
  "#FF8042",
  "#3D90D7",
  "#7AC6D2",
  "#F8B400",
  "#FF677D",
  "#D4A5A5",
  "#392F5A",
  "#88304E",
  "#F7374F",
  "#8F87F1",
  "#C68EFD",
  "#56021F",
  "#7D1C4A",
];

const RADIAN = Math.PI / 180;

const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  value,
  percent,
}) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={"middle"}
      dominantBaseline="central"
      fontSize={19}
      fontWeight={"bold"}
    >
      {`${value}Q`}
      {/* {`${(percent * 100).toFixed(0)}%`} */}
    </text>
  );
};
function Progress() {
  const { i18n } = useTranslation();
  const lang = i18n.language;
  const user = useSelector((state) => state.auth.user);
  const user_id = user?.id;

  const [scoreData, setScoreData] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [error, setError] = useState(null);

  const gwtUserProgressSummary = async () => {
    if (!user_id) return;
    try {
      const res = await api.get(
        `/exam-session/user-progress-summary`,{ withCredentials: true}
      );
      const firstSummary = res.data[0];

      setScoreData(firstSummary);

      const transformedData = firstSummary?.levelDistribution?.map((level) => ({
        level: level.label,
        correct: level.value,
      }));

      setChartData(transformedData);
    } catch (error) {
      console.log(error?.response?.data?.message)
      setError(error?.response?.data?.message)
      console.error(error);
    }
  };
  useEffect(() => {
    gwtUserProgressSummary();
  }, [user_id]);

  // if (!chartData.length)
  //   return <Alert className="mt-5 text-center">لا يوجد سجل </Alert>;

  return (
    <SidebarLayout
      headerTitle={lang === "ar" ? "الاداء " : "Progress"}
      iconHeader={"📈"}
    >
      <h1 className="maintext_home">{lang === 'ar' ? "رحلة التعلم الخاصة بك" : "Your Learning Journey"}</h1>
      <Container>
        <Row>
          <Col lg={6} md={6} sm={12}>
            <ResponsiveContainer width="100%" height={400} className="mt-5">
              <BarChart
                data={chartData}
                // margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="level" label={"Level"} />
                <YAxis
                  label={{
                    value: "Total Correct Q",
                    angle: -90,
                  }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="correct" fill="#41b3a2" barSize={25} />
              </BarChart>
            </ResponsiveContainer>
            {/* <PieChart width={400} height={400}>
              <Pie
                data={chartData}
                cx={200}
                cy={200}
                labelLine={false}
                label={renderCustomizedLabel}
                outerRadius={150}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color}></Cell>
                ))}
              </Pie>
            </PieChart>
            <div>
              {legendData.map((entry, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      width: 12,
                      height: 12,
                      backgroundColor: entry.color,
                      borderRadius: "50%",
                      display: "inline-block",
                      marginRight: 8,
                    }}
                  />
                  <span style={{ fontSize: 15 }}>
                   Level {entry.name} {entry.value === 0 ? `${entry.value}%` : ""}
                  </span>
                </div>
              ))}
            </div> */}
          </Col>
          <Col
            lg={6}
            md={6}
            sm={12}
            className="d-flex justify-contnet-center align-items-center"
          >
            <div className="timeline">
              <div className="timeline-step">
                <div className="dot"></div>
                <div className="content">
                  <h3>{lang === 'ar' ? "إجمالي الجلسات:" : "Total Sessions:"}</h3>
                  <p>{scoreData?.totalSessions}</p>
                </div>
              </div>

              <div className="timeline-step">
                <div className="dot"></div>
                <div className="content">
                  <h3>{lang === 'ar' ? "مجموع الأسئلة:" : "Total Questions:"}</h3>
                  {scoreData?.totalQuestions}
                  <p></p>
                </div>
              </div>

              <div className="timeline-step">
                <div className="dot"></div>
                <div className="content">
                  <h3>{lang === 'ar' ? "مجموع الأسئلة الصحيحة:" : "Total Question Correct:"}</h3>
                  <p> {scoreData?.totalCorrect}</p>
                </div>
              </div>

              <div className="timeline-step">
                <div className="dot"></div>
                <div className="content">
                  <h3>{lang === 'ar' ? "مجموع الاسئلة الخاطئة:" : "Total Question Wrong:"}</h3>
                  <p>{scoreData?.totalWrong}</p>
                </div>
              </div>
              <div className="timeline-step">
                <div className="dot"></div>
                <div className="content">
                  <h3>{lang === 'ar' ? "متوسط النتيجة:" : "Average Score:"}</h3>
                  <p>{scoreData?.averageScore}</p>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      {error && <p className="text-danger text-center">{error}</p>}

      </Container>
    </SidebarLayout>
  );
}

export default Progress;

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{ background: "#fff", padding: 10, border: "1px solid #ccc" }}
      >
        <p>
          <strong>Date:</strong> {label}
        </p>
        {payload.map((entry) => (
          <p key={entry.dataKey} style={{ color: entry.color }}>
            <strong>{entry.dataKey}:</strong> {entry.value}%
          </p>
        ))}
      </div>
    );
  }
  return null;
};
