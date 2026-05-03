import ExperienceMain from "../components/experience/ExperienceMain";

export default function Experience() {
    const experienceData = [
        {
            period: "2025 - Present",
            location: "Lahore, Pakistan (Hybrid)",
            company: "Hawknest Labs",
            role: "Web Developer",
            description: "As a React Developer, I develop modern, scalable web applications using React on the frontend and Node.js with PostgreSQL on the backend. I design and implement efficient APIs, manage databases, and ensure clean, maintainable code with a strong focus on performance, security, and user experience."
        },
        {
            period: "2025 - 2025",
            location: "Remote",
            company: "Cortexis ",
            role: "Web Developer",
            description: "As a Web Developer, I am responsible for the development of scalable, high-performance web applications using HTML, CSS, JavaScript, Java, Python, and modern web frameworks. I architect and implement clean, maintainable code while optimizing application performance, security, and user experience across platforms and devices."
        },
       
    ];

    return (
        <ExperienceMain
            heading="Professional Experience"
            items={experienceData}
        />
    );
}
