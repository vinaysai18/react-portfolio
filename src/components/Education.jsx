const education = [
    {
        years: "2024 – Present",
        degree: "B.Tech, Computer Science and Engineering",
        school: "Rajiv Gandhi University of Knowledge Technologies (RGUKT), R.K. Valley",
        current: true,
        score: "88.30"
    },
    {
        years: "2022 – 2024",
        degree: "Pre-University Course (PUC)",
        school: "Rajiv Gandhi University of Knowledge Technologies (RGUKT), R.K. Valley",
        score: "93.20"
    },
    {
        years: "2022",
        degree: "Secondary School",
        school: "The School, Srikalahasti",
        score: "95.50"
    }
];

export default function Education() {
    return (
        <section className="Education" id="education">
            <h2>Education</h2>

            <ol className="timeline">
                {education.map((item) => (
                    <li key={item.degree}>
                        <span className="years">{item.years}</span>
                        <h3>{item.degree}</h3>
                        <p>{item.school}</p>
                        {item.current && <span className="badge">Currently Pursuing</span>}
                        <div className="score">
                            {item.score}<small>%</small>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
}
