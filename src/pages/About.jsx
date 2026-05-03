import AboutMain from "../components/about/AboutMain";
import htmlIcon from "../assets/html.svg";
import cssIcon from "../assets/css.svg";
import bootstrapIcon from "../assets/bootstrap.svg";
import tailwindIcon from "../assets/tailwind.svg";
import jsIcon from "../assets/js.svg";
import reactIcon from "../assets/react.svg";
import nodejsIcon from "../assets/nodejs.svg";
import expressIcon from "../assets/ejs.svg";
import laravelIcon from "../assets/laravel.svg";
import sqlIcon from "../assets/sql.svg";


export default function About() {
    const bioParagraphs = [
        'I am a <span class="highlight">Junior Software Engineer</span> specializing in <span class="highlight">full-stack web development</span>, with a strong focus on building high-quality, scalable, and user-centric web solutions.',
        'With years of hands-on experience, I excel in transforming complex requirements into intuitive, high-performance web applications. My expertise spans clean architecture, <span class="highlight">responsive UI development</span>, <span class="highlight">RESTful</span> and <span class="highlight">GraphQL API integration</span>, and performance optimization, enabling me to deliver products that are both robust and delightful to use.',
        'I am passionate about creating impactful digital experiences and continuously improving through innovation, best practices, and a deep understanding of modern web technologies.'
    ];


    const techStacks = [
        { name: "HTML", icon: htmlIcon },
        { name: "CSS", icon: cssIcon },
        { name: "BOOTSRAP", icon: bootstrapIcon },
        { name: "Tailwind", icon: tailwindIcon },
        { name: "Javascript", icon: jsIcon },
        { name: "React", icon: reactIcon },
        { name: "Node Js", icon: nodejsIcon },
        { name: "Express", icon: expressIcon },
        { name: "Laravel", icon: laravelIcon },
        { name: "SQL", icon: sqlIcon },
    ];


    return (
        <AboutMain
            heading="About me"
            bioParagraphs={bioParagraphs}
            stacks={techStacks}
        />
    );
}



