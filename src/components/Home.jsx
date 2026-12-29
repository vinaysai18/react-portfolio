import photo from "../images/photo.jpg";

export default function Home() {
    return (
        <section className="Home" id="home">
            <div className="left">
                <p className="status">Open to software development opportunities</p>

                <h1>
                    Hi, I'm<br />
                    <span className="name">Vinay Sai.</span>
                </h1>

                <h3>Aspiring Software Developer <span>|</span> CSE Undergraduate</h3>

                <p className="intro">
                    I enjoy building practical applications, exploring data and solving
                    problems through code. I am currently developing my skills in
                    full-stack development and Java development.
                </p>

                <div className="actions">
                    <a className="btn btn-solid" href="#contact">Get in Touch</a>
                    <a className="btn" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                        View Résumé
                    </a>
                </div>

                <p className="location">Andhra Pradesh, India</p>
            </div>

            <div className="right">
                <div className="photo-frame">
                    <img src={photo} alt="Vinay Sai Gandham" />
                </div>
            </div>
        </section>
    );
}
