import "../styles/about.css";
import profile from "../assets/images/profile.png";
import {motion} from "framer-motion";
import {FaLaptopCode,FaGraduationCap,FaCode,FaAward} from "react-icons/fa";

function About(){

return(

<section className="about" id="about">

<motion.div
className="about-left"
initial={{opacity:0,x:-80}}
whileInView={{opacity:1,x:0}}
transition={{duration:1}}
viewport={{once:true}}
>

<div className="about-image">

<img
src={profile}
alt="Muhammad Shahmir Farooq"
/>

<div className="experience-box">

<h2>2+</h2>

<p>Years Learning</p>

</div>

</div>

</motion.div>

<motion.div
className="about-right"
initial={{opacity:0,x:80}}
whileInView={{opacity:1,x:0}}
transition={{duration:1}}
viewport={{once:true}}
>

<span className="about-tag">
ABOUT ME
</span>

<h2 className="about-title">

Passionate Full Stack Developer Building Modern Digital Experiences

</h2>

<p className="about-text">

I'm Muhammad Shahmir Farooq from Peshawar, Pakistan. I enjoy creating premium websites and modern applications using React, Node.js, Express.js, MongoDB and Flutter. I love solving real-world problems through clean code, creative UI and scalable solutions while continuously learning AI and modern technologies.

</p>

<div className="about-cards">

<div className="card">

<div className="card-icon">
<FaLaptopCode/>
</div>

<h3>6+</h3>

<p>Projects Completed</p>

</div>

<div className="card">

<div className="card-icon">
<FaAward/>
</div>

<h3>2</h3>

<p>Certificates</p>

</div>

<div className="card">

<div className="card-icon">
<FaGraduationCap/>
</div>

<h3>3.57</h3>

<p>Current CGPA</p>

</div>

<div className="card">

<div className="card-icon">
<FaCode/>
</div>

<h3>12+</h3>

<p>Technologies</p>

</div>

</div>

</motion.div>

</section>

);

}

export default About;