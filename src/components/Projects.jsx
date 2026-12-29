import ProjectCard from "./ProjectCard";
import Gradgateway from "../images/Grad-gateway.png";
import herbhavenicon from "../images/herbhaven-icon.png";

export default function Projects() {

    const projects = [
        {
            title: "GradGateway Placement Portal",
            description:
                "A comprehensive placement management platform that helps students discover opportunities, track applications, and participate in campus recruitment processes efficiently.",
            image: Gradgateway,
            link: "https://grad-gateway-project-ra98.vercel.app/",
            alt: "GradGateway Placement Portal"
        },
        {
            title: "HerbHaven",
            description:
                "A MERN stack web application for browsing and managing herbal products, with RESTful APIs built in Node.js and Express.js, MongoDB schemas for product and user data, and a responsive React.js interface.",
            image: herbhavenicon,
            link: "https://herbhaven-1.onrender.com/",
            alt: "HerbHaven logo"
        }
    ];

    return (
        <section className="Projects" id="projects">
            <h2>My Projects</h2>

            <div className="Project">
                {projects.map((project, index) => (
                    <ProjectCard
                        key={index}
                        title={project.title}
                        description={project.description}
                        image={project.image}
                        link={project.link}
                        alt={project.alt}
                    />
                ))}
            </div>
        </section>
    );
}