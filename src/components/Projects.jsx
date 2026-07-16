import airesume from "../assets/projects/airesume.png";
import fooddelivery from "../assets/projects/fooddelivery.png";
import hospital from "../assets/projects/hospital.png";
import weather from "../assets/projects/weather.png";
import expense from "../assets/projects/expense.png";
import quiz from "../assets/projects/quiz.png";
import ecommerce from "../assets/projects/ecommerce.png";
import blood from "../assets/projects/blood.png";
import library from "../assets/projects/library.png";
import smartpakistan from "../assets/projects/smartpakistan.png";
import portfolio from "../assets/projects/portfolio.png";
import student from "../assets/projects/student.png";

import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

import "../styles/projects.css";

const projects = [
{
title:"Full Stack E-Commerce",
image:ecommerce,
tech:["React","Node.js","Express","MongoDB"],
github:"#",
},
{
title:"Blood Donation System",
image:blood,
tech:["PHP","MySQL","Bootstrap"],
github:"#",
},
{
title:"Library Management System",
image:library,
tech:["PHP","MySQL","JavaScript"],
github:"#",
},
{
title:"Smart Pakistan Help App",
image:smartpakistan,
tech:["Flutter","Firebase","Google Maps"],
github:"#",
},
{
title:"Personal Portfolio",
image:portfolio,
tech:["React","Framer Motion"],
github:"#",
},
{
title:"Student Management System",
image:student,
tech:["PHP","MySQL"],
github:"#",
},
{
title:"AI Resume Builder",
image:airesume,
tech:["React","Node.js","MongoDB"],
github:"#",
},
{
title:"Food Delivery App",
image:fooddelivery,
tech:["Flutter","Firebase"],
github:"#",
},
{
title:"Hospital Management System",
image:hospital,
tech:["PHP","MySQL","Bootstrap"],
github:"#",
},
{
title:"Weather Forecast App",
image:weather,
tech:["React","Weather API"],
github:"#",
},
{
title:"Expense Tracker",
image:expense,
tech:["React","Express","MongoDB"],
github:"#",
},
{
title:"Online Quiz System",
image:quiz,
tech:["PHP","JavaScript","MySQL"],
github:"#",
},
];

function Projects(){
return(
<section className="projects" id="projects">

<div className="section-heading">
<span>MY PROJECTS</span>
<h2>Featured Work</h2>
<p>
A collection of web applications, mobile apps and full-stack projects built using modern technologies.
</p>
</div>

<div className="projects-grid">

{projects.map((project,index)=>(
<motion.div
key={index}
className="project-card"
initial={{opacity:0,y:60}}
whileInView={{opacity:1,y:0}}
transition={{duration:.6,delay:index*.08}}
viewport={{once:true}}
>

<div className="project-image-box">

<img
src={project.image}
alt={project.title}
className="project-image"
/>

<div className="project-overlay">

{project.github!=="#"&&(
<a
href={project.github}
target="_blank"
rel="noreferrer"
className="github-btn"
>
<FaGithub/>
GitHub
</a>
)}

</div>

</div>

<div className="project-content">

<h3>{project.title}</h3>

<div className="tech-stack">

{project.tech.map((item,i)=>(
<span key={i}>{item}</span>
))}

</div>

</div>

</motion.div>
))}

</div>

</section>
);
}

export default Projects;