export default function ProjectCard({
    title,
    description,
    image,
    link,
    alt
}) {
    const logo = <img src={image} alt={alt} className="project-logo" />;

    return (
        <div className="project-card">
            {link ? (
                <a href={link} target="_blank" rel="noopener noreferrer">
                    {logo}
                </a>
            ) : (
                logo
            )}
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
}