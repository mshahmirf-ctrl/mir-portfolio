import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Certificates from "./components/Certificates";
import Services from "./components/Services";
import Contact from "./components/Contact";
import {useEffect} from "react";
import Particles from "./components/Particles"; 
import Footer from "./components/Footer";
function App(){

useEffect(()=>{

const glow=document.querySelector(".cursor-glow");

const move=(e)=>{

glow.style.left=e.clientX+"px";
glow.style.top=e.clientY+"px";

};

window.addEventListener("mousemove",move);

return()=>window.removeEventListener("mousemove",move);

},[]);

return(

<>

<div className="cursor-glow"></div>

<Particles/>

<Navbar/>

<Hero/>

<About/>

<Skills/>

<Projects/>

<Experience/>

<Achievements/>

<Certificates/>

<Services/>

<Contact/>

<Footer/>   
</>

);

}

export default App;