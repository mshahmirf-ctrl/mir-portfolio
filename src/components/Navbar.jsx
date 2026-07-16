import {useState,useEffect} from "react";
import "./../styles/navbar.css";
import resume from "../assets/resume/resume.pdf";

function Navbar(){

const[active,setActive]=useState("home");
const[scrolled,setScrolled]=useState(false);

useEffect(()=>{

const handleScroll=()=>{

setScrolled(window.scrollY>50);

const sections=document.querySelectorAll("section");

sections.forEach(section=>{

const top=window.scrollY;
const offset=section.offsetTop-150;
const height=section.offsetHeight;
const id=section.getAttribute("id");

if(top>=offset&&top<offset+height){
setActive(id);
}

});

};

window.addEventListener("scroll",handleScroll);

return()=>window.removeEventListener("scroll",handleScroll);

},[]);

return(

<nav className={scrolled?"navbar scrolled":"navbar"}>

<a href="#home" className="logo">
Mir<span>Awan</span>
</a>

<ul className="nav-links">

<li><a href="#home" className={active==="home"?"active":""}>Home</a></li>

<li><a href="#about" className={active==="about"?"active":""}>About</a></li>

<li><a href="#skills" className={active==="skills"?"active":""}>Skills</a></li>

<li><a href="#projects" className={active==="projects"?"active":""}>Projects</a></li>

<li><a href="#experience" className={active==="experience"?"active":""}>Experience</a></li>

<li><a href="#services" className={active==="services"?"active":""}>Services</a></li>

<li><a href="#contact" className={active==="contact"?"active":""}>Contact</a></li>

</ul>

<a href={resume} download className="resume-btn">
Download CV
</a>

</nav>

);

}

export default Navbar;