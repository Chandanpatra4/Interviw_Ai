import React, { useEffect, useRef, useState } from "react";
import "../style/home.scss";
import { useInterview } from "../hooks/useinterview";
import { useAuth } from "../../auth/hooks/useAuth";
import { useNavigate } from "react-router"

const Home = () => {

    const { loading, generateReport, reports, getReports } = useInterview()
    const { user, handleLogout } = useAuth()
    const [jobDescription, setJobDescription] = useState("")
    const [selfDescription, setSelfDescription] = useState("")
    const resumeInputRef = useRef()

    const navigate = useNavigate()

    useEffect(() => {
        getReports()
    }, [])

    const handleGenerateReport = async () => {
        if (!jobDescription.trim()) {
            alert("Please enter a job description");
            return;
        }
        if (!resumeInputRef.current.files[0] && !selfDescription.trim()) {
            alert("Please upload a resume or provide a self-description");
            return;
        }
        const resumeFile = resumeInputRef.current.files[0]
        const data = await generateReport(jobDescription, selfDescription, resumeFile)
        navigate(`/interview/${data._id}`)

    }

    const onLogout = async () => {
        await handleLogout()
        navigate("/login")
    }

    if (loading) {
        return (
            <main className="loading-screen">
                <h1>Loading your interview plan...</h1>
            </main>

        )
    }

    return (
        <main className="home">
            <section className="home-hero">
                <div className="hero-topbar">
                    <p className="welcome-user">
                        Welcome {user?.username || "there"}
                    </p>
                    <button
                        type="button"
                        className="button logout-button"
                        onClick={onLogout}
                    >
                        Logout
                    </button>
                </div>
                <h1>
                    Create Your Custom <span>Interview Plan</span>
                </h1>
                <p>
                    Let our AI analyze the job requirements and your unique profile to
                    build a winning strategy.
                </p>
            </section>

            <section className="interview-card" aria-label="Interview planner form">
                <div className="interview-input-group">
                    <article className="panel panel-left">
                        <div className="title-row">
                            <h2>Target Job Description</h2>
                            <span className="badge badge-solid">Required</span>
                        </div>

                        <textarea
                            onChange={(e) => { setJobDescription(e.target.value) }}
                            name="jobDescription"
                            id="jobDescription"
                            placeholder="Paste the full job description here...&#10;e.g. Senior Frontend Engineer role with React, TypeScript, and large-scale system design requirements."
                        ></textarea>

                        <p className="char-count">0 / 5000 chars</p>
                    </article>

                    <article className="panel panel-right">
                        <div className="title-row">
                            <h2>Your Profile</h2>
                        </div>

                        <div className="input-group">
                            <p className="field-label">
                                Upload Resume <span className="badge">Best Results</span>
                            </p>

                            <label className="file-label" htmlFor="resume">
                                <strong>Click to upload or drag and drop</strong>
                                <small>PDF only (Max 5MB)</small>
                            </label>

                            <input ref={resumeInputRef}
                                hidden type="file" id="resume" name="resume" accept=".pdf" />
                        </div>

                        <div className="divider">
                            <span>OR</span>
                        </div>

                        <div className="input-group">
                            <label htmlFor="selfDescription">Quick Self-Description</label>
                            <textarea
                                onChange={(e) => { setSelfDescription(e.target.value) }}
                                name="selfDescription"
                                id="selfDescription"
                                placeholder="Briefly describe your experience, key skills, and years of experience if you do not have a resume handy..."
                            ></textarea>
                        </div>

                        <p className="info-note">
                            Either a <strong>Resume</strong> or a <strong>Self Description</strong> is
                            required to generate a personalized plan.
                        </p>
                    </article>
                </div>

                <div className="card-footer">
                    <p>AI-Powered Strategy Generation - Approx 30s</p>
                    <button
                        onClick={handleGenerateReport}
                        className="button primary-button generate-btn">
                        Generate My Interview Strategy
                    </button>
                </div>
            </section>

            {/* Recent Reports List */}
            {reports.length > 0 && (
                <section className="recent-reports">
                    <h2>My Recent Interview Plans</h2>
                    <ul className="reports-list">
                        {reports.map(report => (
                            <li key={report._id} className="report-item" onClick={() => navigate(`/interview/${report._id}`)}>
                                <h3>{report.title || "Untitled Position"}</h3>
                                <p className="report-meta">Generated on {new Date(report.createdAt).toLocaleDateString()}</p>
                                <p className={`match-score ${report.matchScore >= 80 ? "score--high" : report.matchScore >= 60 ? "score--mid" : "score--low"}`}>Match Score: {report.matchScore}%</p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            <footer className="home-footer">
                <a href="/">Privacy Policy</a>
                <a href="/">Terms of Service</a>
                <a href="/">Help Center</a>
            </footer>
        </main>
    );
};

export default Home;
