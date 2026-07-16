import {motion} from "framer-motion";
import {FaBriefcase,FaGraduationCap} from "react-icons/fa";
import "../styles/experience.css";

const experienceData=[
{
year:"2026",
company:"CodeAlpha",
role:"Web Development Intern",
duration:"June 2026 - August 2026",
description:"Developed responsive websites using React, HTML, CSS and JavaScript. Worked with Git & GitHub while improving UI and website performance."
},
{
year:"2026",
company:"TechVision Software House",
role:"Software Development Intern",
duration:"January 2026 - April 2026",
description:"Built PHP & MySQL based web applications, collaborated with senior developers and implemented responsive Bootstrap interfaces."
},
{
year:"2025",
company:"Personal Learning",
role:"Full Stack Development",
duration:"2025 - Present",
description:"Built multiple React, MERN Stack and Flutter projects while continuously learning AI technologies and modern frontend development."
}
];

function Experience(){

return(

<section className="experience" id="experience">

<div className="section-heading">

<span>EXPERIENCE</span>

<h2>My Journey</h2>

<p>
My learning path, internships and practical development experience that helped me grow as a Full Stack Developer.
</p>

</div>

<div className="experience-wrapper">

<div className="timeline">

{experienceData.map((item,index)=>(

<motion.div
className="timeline-item"
key={index}
initial={{opacity:0,x:-60}}
whileInView={{opacity:1,x:0}}
transition={{duration:.6,delay:index*.15}}
viewport={{once:true}}
>

<div className="timeline-icon">
<FaBriefcase/>
</div>

<div className="timeline-content">

<span className="year">{item.year}</span>

<h3>{item.role}</h3>

<h4>{item.company}</h4>

<h5>{item.duration}</h5>

<p>{item.description}</p>

</div>

</motion.div>

))}

</div>

<motion.div
className="education-card"
initial={{opacity:0,x:60}}
whileInView={{opacity:1,x:0}}
transition={{duration:.8}}
viewport={{once:true}}
>

<div className="education-top">

<FaGraduationCap className="education-icon"/>

<div>

<span>EDUCATION</span>

<h2>Academic Journey</h2>

</div>

</div>

<h3>City University of Science & Information Technology</h3>

<h4>Bachelor of Science in Computer Science (BSCS)</h4>

<p>2023 – 2027 (Expected)</p>

<h5>CGPA: 3.57 / 4.00</h5>

<div className="education-skills">

<span>Data Structures</span>

<span>Operating Systems</span>

<span>Database Systems</span>

<span>Computer Networks</span>

<span>Software Engineering</span>

<span>Artificial Intelligence</span>

<span>Web Engineering</span>

<span>Mobile Development</span>

</div>

</motion.div>

</div>

</section>

);

}

export default Experience;