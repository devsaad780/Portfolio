import React from 'react';
import ProjectCard from '../components/projects/ProjectCard';
import './Projects.css';
import hawknest from '../assets/hawknest.svg';
import adminPanel from '../assets/adminpannel.svg';
import portfolioWebsite from '../assets/portfoliowebsite.svg';
import ecommerce from '../assets/travaltriber.png';
import website from '../assets/website.svg';

const Projects = () => {
    const [isAnimate, setIsAnimate] = React.useState(false);
    const headingRef = React.useRef(null);

    React.useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsAnimate(true);
                } else {
                    setIsAnimate(false);
                }
            },
            { threshold: 0.1 }
        );

        if (headingRef.current) {
            observer.observe(headingRef.current);
        }

        return () => {
            if (headingRef.current) {
                observer.unobserve(headingRef.current);
            }
        };
    }, []);

    const projectsData = [
        {
            title: "Hawknest",
            description: "A specialized platform for hawk monitoring and management (Placeholder description).",
            image: hawknest,
            link: "https://www.hawknestlabs.com/"
        },
        {
            title: "Law Help and Associates",
            description: "Comprehensive administrative dashboard and landing page for law help and associates.",
            image: adminPanel,
            link: "https://lawhelpassociates.com/"
        },
        {
            title: "Portfolio Website",
            description: "Personal portfolio showcasing professional skills and high-quality projects.",
            image: portfolioWebsite,
            link: "https://waleed055.github.io/portfolio-uiux/"
        },
        {
            title: "Traval Triber",
            description: "Social based application for tour guides, travelers, and vacationers.",
            image: ecommerce,
            link: "https://traveltriber.com/"
        },
        {
            title: "Portfolio Website",
            description: "Personal portfolio showcasing professional skills and high-quality projects.",
            image: portfolioWebsite,
            link: "https://waleed055.github.io/portfolio-uiux/"
        },
        {
            title: "Fine LPG",
            description: "Modern, responsive website with dynamic content and animations.",
            image: website,
            link: "https://www.finelpg.com/"
        }
    ];

    return (
        <section id="projects" className="projects-section">
            <div className="projects-heading-container" ref={headingRef}>
                <h2 className="projects-heading">
                    Pro<span className="blue-text">jects</span>
                </h2>
                <div className={`projects-title-underline ${isAnimate ? "animate" : ""}`}></div>
            </div>
            <div className="projects-grid">
                {projectsData.map((project, index) => (
                    <ProjectCard
                        key={index}
                        title={project.title}
                        description={project.description}
                        image={project.image}
                        link={project.link}
                    />
                ))}
            </div>
        </section>
    );
};

export default Projects;
