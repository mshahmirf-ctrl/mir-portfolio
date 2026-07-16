import {motion} from "framer-motion";
import {FaTrophy,FaCode,FaCertificate,FaGraduationCap} from "react-icons/fa";
import "../styles/achievements.css";

const achievements=[
{
icon:<FaCode/>,
title:"12+ Projects Completed",
description:"Successfully developed Full Stack, MERN, Flutter and PHP projects including E-Commerce, Smart Pakistan Help App, Portfolio and AI based applications."
},
{
icon:<FaCertificate/>,
title:"Professional Certifications",
description:"Completed Cisco CCNA and Flutter Development certifications while continuously improving practical development skills."
},
{
icon:<FaGraduationCap/>,
title:"Academic Excellence",
description:"Maintained a CGPA of 3.57 while consistently learning modern technologies and building real-world projects."
},
{
icon:<FaTrophy/>,
title:"Continuous Learning",
description:"Currently mastering MERN Stack, Artificial Intelligence and modern frontend technologies through hands-on development."
}
];

function Achievements(){

return(

<section className="achievements" id="achievements">

<div className="section-heading">

<span>ACHIEVEMENTS</span>

<h2>My Achievements</h2>

<p>
Some milestones that reflect my learning journey, technical growth and passion for software development.
</p>

</div>

<div className="achievement-grid">

{achievements.map((item,index)=>(

<motion.div
className="achievement-card"
key={index}
initial={{opacity:0,y:60}}
whileInView={{opacity:1,y:0}}
transition={{duration:.6,delay:index*.12}}
viewport={{once:true}}
>

<div className="achievement-icon">
{item.icon}
</div>

<h3>{item.title}</h3>

<p>{item.description}</p>

</motion.div>

))}

</div>

</section>

);

}

export default Achievements;