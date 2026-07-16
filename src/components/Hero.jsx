import resume from "../assets/resume/resume.pdf";
import profile from "../assets/images/profile.png";
import {motion} from "framer-motion";
import {TypeAnimation} from "react-type-animation";
import {FaGithub,FaLinkedin,FaInstagram,FaArrowRight} from "react-icons/fa";
import "../styles/hero.css";

function Hero(){
return(
<section className="hero" id="home">

<div className="grid-bg"></div>

<div className="hero-left">

<div className="hero-badge">
<span className="badge-dot"></span>
Available For Work
</div>

<motion.h1
className="hero-name"
initial={{opacity:0,y:60}}
animate={{opacity:1,y:0}}
transition={{duration:1}}
>

Muhammad

<span>Shahmir</span>

Farooq

</motion.h1>

<h2 className="hero-role">

<TypeAnimation
sequence={[
"AI Enthusiast",
2000,
"Full Stack Developer",
2000,
"Flutter Developer",
2000,
"MERN Stack Developer",
2000
]}
speed={45}
repeat={Infinity}
/>

</h2>

<p className="hero-description">

I build modern web applications with clean UI,
scalable backend architecture and beautiful user
experiences using React, Node.js, Flutter and AI
technologies.

</p>

<div className="hero-buttons">

<a
href="#contact"
className="primary-btn"
>

Hire Me

<FaArrowRight/>

</a>

<a
href={resume}
download
className="secondary-btn"
>

Download CV

</a>

</div>

<div className="social-icons">

<a
href="https://github.com/mshahmirf-ctrl"
target="_blank"
rel="noreferrer"
>

<FaGithub/>

</a>

<a
href="https://linkedin.com"
target="_blank"
rel="noreferrer"
>

<FaLinkedin/>

</a>

<a
href="https://instagram.com"
target="_blank"
rel="noreferrer"
>

<FaInstagram/>

</a>

</div>

</div>
<motion.div
className="hero-right"
initial={{opacity:0,x:100}}
animate={{opacity:1,x:0}}
transition={{duration:1,delay:.4}}
>

<div className="orbit orbit1"></div>
<div className="orbit orbit2"></div>

<div className="image-glow">

<div className="image-box">

<img
src={profile}
alt="Muhammad Shahmir Farooq"
/>

</div>

</div>

<div className="floating-card react">
⚛ React
</div>

<div className="floating-card flutter">
📱 Flutter
</div>

<div className="floating-card mongo">
🍃 MongoDB
</div>

<div className="floating-card ai">
🤖 AI
</div>

<div className="floating-card mern">
🚀 MERN Stack
</div>

</motion.div>

</section>

);
}

export default Hero;