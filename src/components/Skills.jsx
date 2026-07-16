import {motion} from "framer-motion";
import {FaHtml5,FaCss3Alt,FaJsSquare,FaReact,FaNodeJs,FaPhp,FaGitAlt} from "react-icons/fa";
import {SiExpress,SiMongodb,SiMysql,SiFlutter,SiCplusplus} from "react-icons/si";
import "../styles/skills.css";

const skills=[
{name:"HTML5",level:90,icon:<FaHtml5/>,color:"#E34F26"},
{name:"CSS3",level:88,icon:<FaCss3Alt/>,color:"#1572B6"},
{name:"JavaScript",level:85,icon:<FaJsSquare/>,color:"#F7DF1E"},
{name:"React.js",level:82,icon:<FaReact/>,color:"#61DAFB"},
{name:"Node.js",level:80,icon:<FaNodeJs/>,color:"#3C873A"},
{name:"Express.js",level:78,icon:<SiExpress/>,color:"#FFFFFF"},
{name:"MongoDB",level:78,icon:<SiMongodb/>,color:"#47A248"},
{name:"MySQL",level:85,icon:<SiMysql/>,color:"#00758F"},
{name:"PHP",level:86,icon:<FaPhp/>,color:"#777BB4"},
{name:"Flutter",level:80,icon:<SiFlutter/>,color:"#02569B"},
{name:"Git & GitHub",level:85,icon:<FaGitAlt/>,color:"#F05032"},
{name:"C++",level:84,icon:<SiCplusplus/>,color:"#00599C"}
];

function Skills(){

return(

<section className="skills" id="skills">

<div className="section-heading">

<span>MY SKILLS</span>

<h2>Technologies I Work With</h2>

<p>
I build modern web applications, responsive websites and cross-platform mobile apps using the latest technologies.
</p>

</div>

<div className="skills-grid">

{skills.map((skill,index)=>(

<motion.div
className="skill-card"
key={skill.name}
initial={{opacity:0,y:60}}
whileInView={{opacity:1,y:0}}
transition={{duration:.5,delay:index*.05}}
viewport={{once:true}}
>

<div className="skill-header">

<div className="skill-info">

<div
className="skill-icon"
style={{color:skill.color}}
>
{skill.icon}
</div>

<div>

<h3>{skill.name}</h3>

<span>{skill.level}%</span>

</div>

</div>

</div>

<div className="progress-bar">

<motion.div
className="progress-fill"
initial={{width:"0%"}}
whileInView={{width:`${skill.level}%`}}
transition={{
duration:.7,
delay:index*.04
}}
viewport={{once:false}}
></motion.div>

</div>

</motion.div>

))}

</div>

</section>

);

}

export default Skills;