import { useState } from "react";

import "../style/interview.scss";
import { useInterview } from "../hooks/useinterview";
import { useParams } from "react-router";



const sectionConfig = [
  { key: "technicalQuestions", label: "Technical questions" },
  { key: "behaviouralQuestions", label: "Behavioral questions" },
  { key: "preparationPlan", label: "Road Map" }
];

const Interview = () => {

  const [activeSection, setActiveSection] = useState("technicalQuestions");
  const [questionView, setQuestionView] = useState("full");
  const { report, loading, getResumePdf } = useInterview()
  const { interviewId } = useParams()

  if (loading || !report) {
    return (
      <main className="loading-screen">
        <h1>Loading your interview report...</h1>
      </main>
    )
  }


  const behaviouralQuestions =
    report.behaviouralQuestions || report.behaviouralQuestions || [];

  const sectionData = {
    technicalQuestions: report.technicalQuestions || [],
    behaviouralQuestions,
    preparationPlan: report.preparationPlan || []
  };

  return (
    <main className="interview-page">
      <section className="interview-layout" aria-label="Interview strategy report">
        <aside className="interview-sidebar" aria-label="Report sections">
          <div className="sidebar-sections">
            {sectionConfig.map((section) => (
              <button
                key={section.key}
                type="button"
                className={`section-button ${activeSection === section.key ? "active" : ""}`}
                onClick={() => setActiveSection(section.key)}
              >
                <span>{section.label}</span>
                <small>{sectionData[section.key].length}</small>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="download-resume-button"
            onClick={() => getResumePdf(interviewId)}
          >
            <svg
              height={"0.8rem"}
              style={{ marginRight: "0.8rem" }}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M10.6144 17.7956 11.492 15.7854C12.2731 13.9966 13.6789 12.5726 15.4325 11.7942L17.8482 10.7219C18.6162 10.381 18.6162 9.26368 17.8482 8.92277L15.5079 7.88394C13.7092 7.08552 12.2782 5.60881 11.5105 3.75894L10.6215 1.61673C10.2916.821765 9.19319.821767 8.8633 1.61673L7.97427 3.75892C7.20657 5.60881 5.77553 7.08552 3.97685 7.88394L1.63658 8.92277C.868537 9.26368.868536 10.381 1.63658 10.7219L4.0523 11.7942C5.80589 12.5726 7.21171 13.9966 7.99275 15.7854L8.8704 17.7956C9.20776 18.5682 10.277 18.5682 10.6144 17.7956ZM19.4014 22.6899 19.6482 22.1242C20.0882 21.1156 20.8807 20.3125 21.8695 19.8732L22.6299 19.5353C23.0412 19.3526 23.0412 18.7549 22.6299 18.5722L21.9121 18.2532C20.8978 17.8026 20.0911 16.9698 19.6586 15.9269L19.4052 15.3156C19.2285 14.8896 18.6395 14.8896 18.4628 15.3156L18.2094 15.9269C17.777 16.9698 16.9703 17.8026 15.956 18.2532L15.2381 18.5722C14.8269 18.7549 14.8269 19.3526 15.2381 19.5353L15.9985 19.8732C16.9874 20.3125 17.7798 21.1156 18.2198 22.1242L18.4667 22.6899C18.6473 23.104 19.2207 23.104 19.4014 22.6899Z"></path>
            </svg>
            Download Resume
          </button>
        </aside>

        <section className="interview-content" aria-live="polite">
          <header className="content-header">
            <div>
              <p className="eyebrow">AI interview report</p>
              <h1>Personalized Interview Plan</h1>

            </div>
          </header>

          <div className="content-body">
            {activeSection !== "preparationPlan" && (
              <div className="qa-dropdown">
                <label htmlFor="questionView">Question &amp; Answer View</label>
                <select
                  id="questionView"
                  value={questionView}
                  onChange={(event) => setQuestionView(event.target.value)}
                >
                  <option value="full">Question + Intention + Answer</option>
                  <option value="qa">Question + Answer</option>
                  <option value="questionOnly">Question only</option>
                </select>
              </div>
            )}

            {activeSection !== "preparationPlan" &&
              sectionData[activeSection].map((item, index) => (
                <article className="question-card" key={`${activeSection}-${index}`}>
                  <p className="question-number">Question {index + 1}</p>
                  <h3>{item.question}</h3>

                  {questionView === "full" && (
                    <p>
                      <strong>Intention:</strong> {item.intention}
                    </p>
                  )}

                  {questionView !== "questionOnly" && (
                    <p>
                      <strong>Suggested Answer:</strong> {item.answer}
                    </p>
                  )}
                </article>
              ))}

            {activeSection === "preparationPlan" &&
              sectionData.preparationPlan.map((dayPlan) => (
                <article className="roadmap-card" key={`day-${dayPlan.day}`}>
                  <p className="roadmap-day">Day {dayPlan.day}</p>
                  <h3>{dayPlan.focus}</h3>
                  <ul>
                    {dayPlan.tasks.map((task, taskIndex) => (
                      <li key={`task-${dayPlan.day}-${taskIndex}`}>{task}</li>
                    ))}
                  </ul>
                </article>
              ))}
          </div>
        </section>

        <aside className="skills-panel" aria-label="Skill gaps">
          <div className="match-score">
            <p>Match Score</p>
            <strong>{report.matchScore}%</strong>
          </div>

          <h2>Skill Gaps</h2>
          <div className="skill-chip-list">
            {report.skillGaps.map((gap, index) => (
              <span
                className={`skill-chip severity-${gap.severity.toLowerCase()}`}
                key={`gap-${index}`}
              >
                {gap.skill}
              </span>
            ))}
          </div>

          <div className="panel-note">
            <p>
              Focus first on <strong>high severity</strong> gaps, then move to medium and low.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
};

export default Interview;
