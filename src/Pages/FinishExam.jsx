



import React from "react";
import "../Css/finishExam.css";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
function FinishExam() {
  const { scoreData } = useSelector((state) => state.Exam);
    const { i18n } = useTranslation();
    const lang = i18n.language;
  return (
    <div>
      <main className="d-flex align-items-center justify-content-center">
        <section className="cards-wrapper d-flex align-items-center justify-content-center">
          <article className="result-card card_left d-flex flex-column">
            <h1 className="section-title font-medium text-center">{lang=== 'ar' ? "نتيجتك" : "Your Result"}</h1>
            <div className="result d-flex align-items-center justify-content-center flex-column">
              <div className="score d-flex align-items-center justify-content-center flex-column">
                <span className="font-bold">{scoreData.score}</span>
                <p>of {scoreData.totalQuestions}</p>
              </div>
              <div className="feedback d-flex align-items-center justify-content-center flex-column">
                <span className="font-medium">  🎉{lang=== 'ar' ? "رائع" : "Great"}</span>
                <p className="text-center">
                {lang=== 'ar' ? "لقد انتهيت، واصل التعلم والنمو وتحقيق المزيد!" : " You’ve finished keep learning, growing, and achieving more!"}
                </p>
              </div>
            </div>
          </article>
          <article className="summary-card card_left d-flex flex-column">
            <h2 className="font-medium">{lang=== 'ar' ? "الملخص" : "Summary"}</h2>
            <div className="break-down d-flex flex-column gap-2">
              <div className="tile reaction d-flex">
                <div className="source d-flex gap-1">
                  <span className="material-symbols-rounded">{lang=== 'ar' ? "بدأت في:" : "Started At:"}</span>
                  {/* <p>At:</p> */}
                </div>
                <div className="font-medium">
                  {/* <span>80</span> */}
                  <span className="dim"> {scoreData.started_at}</span>
                </div>
              </div>
              <div className="tile memory d-flex">
                <div className="source d-flex gap-1">
                  <span className="material-symbols-rounded"> {lang=== 'ar' ? "انتهيت في:" : "Ended At:"}</span>
                  {/* <p></p> */}
                </div>
                <div className="font-medium">
                  {/* <span>92</span> */}
                  <span className="dim"> {scoreData.ended_at}</span>
                </div>
              </div>
              <div className="tile verbal d-flex">
                <div className="source d-flex gap-1">
                  <span className="material-symbols-rounded">{lang=== 'ar' ? "مجموع الأسئلة:" : "Total Question:"}</span>
                  {/* <p>Verbal</p> */}
                </div>
                <div className="font-medium">
                  {/* <span>61</span> */}
                  <span className="dim"> {scoreData.totalQuestions}</span>
                </div>
              </div>
              <div className="tile visual d-flex">
                <div className="source d-flex gap-1">
                  <span className="material-symbols-rounded">{lang=== 'ar' ? "المدة" : "Duration:"}</span>
                  {/* <p>Verbal</p> */}
                </div>
                <div className="font-medium">
                  {/* <span>61</span> */}
                  <span className="dim"> {scoreData.duration}</span>
                </div>
              </div>
            </div>
            <footer>
              <Link to={"/user-home"}><button className="btn-pri">{lang=== 'ar' ? "الرجوع الى الرئيسية" : "Back To Home"}</button></Link>
            </footer>
          </article>
        </section>
      </main>
    </div>
  );
}

export default FinishExam;
