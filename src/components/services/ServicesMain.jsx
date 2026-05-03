import ServicesHeading from "./ServicesHeading";
import devImg from "../../assets/web-de.svg";
import codeImg from "../../assets/services.svg";
import dotedBg from "../../assets/doted-background.svg";
import codingImg from "../../assets/coding-svg.svg";
import "./ServicesMain.css";

export default function ServicesMain() {
    return (
        <section id="services" className="services-section">
            <div className="services-container">
                <ServicesHeading title="Services" />

                <div className="services-bento-grid">
                    {/* Top Left: Large Illustration Card */}
                    <div className="services-card dev-illustration-card">
                        <p className="dev-text">I deliver end-to-end web solutions from concept and
                            design to development and launch ensuring seamless
                            execution aligned with your business goals</p>
                        <img src={devImg} alt="Developer Illustration" className="dev-img" />
                    </div>

                    {/* Top Right: Tech Stack Cards Container */}
                    <div className="tech-stack-cards">
                        <div className="services-card tech-card-1">
                            <div className="tech-stack-wrapper">
                                <span className="pill p1">HTML</span>
                                <span className="pill p2">JavaScript</span>
                                <span className="pill p3">Tailwind</span>
                                <span className="pill p4">CSS</span>
                            </div>
                        </div>
                        <div className="services-card tech-card-2">
                            <div className="tech-stack-wrapper">
                                <span className="pill p5">React</span>
                                <span className="pill p6">Express</span>
                                <span className="pill p7">Laravel</span>
                                <span className="pill p8">Node.js</span>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Left: Services List */}
                    <div className="services-list-container">
                        <div className="services-card list-card">
                            <ul className="services-items">
                                <li>Custom business web apps</li>
                                <li>Dashboards & admin panels</li>
                                <li>CRM, HRMS, LMS, ERP solutions</li>
                                <li>Progressive Web Apps (PWA)</li>
                                <li>Single Page Applications (SPA)</li>
                            </ul>
                            <div className="approach-img-wrapper">
                                <img src={codeImg} alt="Code Architecture" className="approach-img" />
                            </div>
                        </div>

                        {/* Contact CTA Card */}
                        <div className="services-card contact-cta-card">
                            <p>For any queries, reach out to me via email.</p>
                            <a href="mailto:sheikhsaad780@gmail.com" className="email-btn">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                                Email
                            </a>
                        </div>
                    </div>

                    {/* Bottom Right: Approach Card */}
                    <div className="services-card approach-card">
                        <div className="approach-layout">
                            <img src={dotedBg} alt="" className="approach-bg-pattern" />
                            <img src={codingImg} alt="Coding Architecture" className="approach-coding-img" />
                            <div className="approach-text">
                                <p className="dev-text">My development approach focuses on clean architecture and scalable code structures. I follow a development approach that prioritizes clean architecture and scalable, maintainable code.

                                </p>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
