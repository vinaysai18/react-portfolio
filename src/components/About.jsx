const details = [
    { label: "Studying", text: "B.Tech CSE at RGUKT, R.K. Valley" },
    { label: "Interested in", text: "Software development, full-stack web and Java development" },
    { label: "Beyond code", text: "National Service Scheme (NSS) volunteer" }
];

export default function About() {
    return (
        <section className="About" id="about">
            <h2>About Me</h2>

            <p className="lead">
                I'm a Computer Science and Engineering undergraduate who likes solving
                problems and turning ideas into practical applications.
            </p>

            <dl>
                {details.map((item) => (
                    <div key={item.label}>
                        <dt>{item.label}</dt>
                        <dd>{item.text}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
