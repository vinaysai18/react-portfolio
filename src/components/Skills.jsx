import pythonIcon from "../images/skills/python.svg";
import javaIcon from "../images/skills/java.svg";
import javascriptIcon from "../images/skills/javascript.svg";
import html5Icon from "../images/skills/html5.svg";
import css3Icon from "../images/skills/css3.svg";
import reactIcon from "../images/skills/react.svg";
import responsiveIcon from "../images/skills/responsive.svg";
import nodejsIcon from "../images/skills/nodejs.svg";
import expressIcon from "../images/skills/express.svg";
import apiIcon from "../images/skills/api.svg";
import mysqlIcon from "../images/skills/mysql.svg";
import mongodbIcon from "../images/skills/mongodb.svg";
import dsaIcon from "../images/skills/dsa.svg";
import oopIcon from "../images/skills/oop.svg";
import databaseIcon from "../images/skills/database.svg";
import queryIcon from "../images/skills/query.svg";
import networkIcon from "../images/skills/network.svg";
import gitIcon from "../images/skills/git.svg";
import githubIcon from "../images/skills/github.svg";
import vscodeIcon from "../images/skills/vscode.svg";
import postmanIcon from "../images/skills/postman.svg";

const skillGroups = [
    {
        title: "Programming Languages",
        skills: [
            { name: "Python", icon: pythonIcon },
            { name: "Java", icon: javaIcon },
            { name: "JavaScript", icon: javascriptIcon },
        ]
    },
    {
        title: "Frontend",
        skills: [
            { name: "HTML5", icon: html5Icon },
            { name: "CSS3", icon: css3Icon },
            { name: "React.js", icon: reactIcon },
            { name: "Responsive Design", icon: responsiveIcon },
        ]
    },
    {
        title: "Backend",
        skills: [
            { name: "Node.js", icon: nodejsIcon },
            { name: "Express.js", icon: expressIcon },
            { name: "REST APIs", icon: apiIcon },
        ]
    },
    {
        title: "Databases",
        skills: [
            { name: "MySQL", icon: mysqlIcon },
            { name: "MongoDB", icon: mongodbIcon },
        ]
    },
    {
        title: "CS Fundamentals",
        skills: [
            { name: "Data Structures & Algorithms", icon: dsaIcon },
            { name: "Object-Oriented Programming", icon: oopIcon },
            { name: "Database Design", icon: databaseIcon },
            { name: "Query Optimization", icon: queryIcon },
            { name: "Computer Networks", icon: networkIcon },
        ]
    },
    {
        title: "Developer Tools",
        skills: [
            { name: "Git", icon: gitIcon },
            { name: "GitHub", icon: githubIcon },
            { name: "VS Code", icon: vscodeIcon },
            { name: "Postman", icon: postmanIcon },
        ]
    },
];

export default function Skills() {
    return (
        <section className="Skills" id="skills">
            <h2>Skills</h2>

            {skillGroups.map((group) => (
                <div className="skill-group" key={group.title}>
                    <h3>{group.title}</h3>
                    <ul>
                        {group.skills.map((skill) => (
                            <li key={skill.name}>
                                <img src={skill.icon} alt="" />
                                <span>{skill.name}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </section>
    );
}
