import AboutHeading from "./AboutHeading";
import AboutText from "./AboutText";
import TechStack from "./TechStack";
import linkedinIcon from "../../assets/linkedin .svg";
import "./AboutMain.css";

export default function AboutMain({ heading, bioParagraphs, stacks }) {
    return (
        <section id="about" className="about-section">
            <div className="about-container">
                <div className="about-layout-grid">
                    {/* Left Side - Heading (Vertical) */}
                    <div className="about-left-col">
                        <AboutHeading title={heading} />
                    </div>

                    {/* Right Side - Content */}
                    <div className="about-right-col">
                        <AboutText bioParagraphs={bioParagraphs} />

                        <div className="tech-stack-header">
                            <h3 className="tech-stack-title">Tech Stack</h3>

                            <TechStack items={stacks} />

                            <div className="contact-btn-wrapper">
                                <div className="about-contact-btn">
                                    <span className="btn-text">CONTACT</span>
                                    <div className="btn-icons">
                                        <a href="https://www.linkedin.com/in/muhammad-saad-5a772a323/" target="_blank" rel="noopener noreferrer" className="contact-icon">
                                            <img src={linkedinIcon} alt="LinkedIn" />
                                        </a>
                                        <a href="mailto:sheikhsaad780@gmail.com" target="blank" className="contact-icon">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                                <polyline points="22,6 12,13 2,6" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
