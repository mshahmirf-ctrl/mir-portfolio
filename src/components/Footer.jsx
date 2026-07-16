import {FaGithub,FaLinkedin,FaInstagram,FaArrowUp} from "react-icons/fa";
import "../styles/footer.css";

function Footer(){

return(

<footer className="footer">

<div className="footer-container">

<div className="footer-left">

<h2>Mir<span>Awan</span></h2>

<p>
Thanks for visiting my portfolio.
Let's build something amazing together.
</p>

</div>

<div className="footer-center">

<h3>Quick Links</h3>

<a href="#home">Home</a>

<a href="#about">About</a>

<a href="#skills">Skills</a>

<a href="#projects">Projects</a>

<a href="#experience">Experience</a>

<a href="#contact">Contact</a>

</div>

<div className="footer-right">

<h3>Connect</h3>

<div className="footer-social">

<a
href="https://github.com/mshahmirf-ctrl"
target="_blank"
rel="noreferrer"
>

<FaGithub/>

</a>

<a
href="https://www.linkedin.com/in/muhammad-shahmir-farooq-a9172939b"
target="_blank"
rel="noreferrer"
>

<FaLinkedin/>

</a>

<a
href="https://www.instagram.com/mir_awan25"
target="_blank"
rel="noreferrer"
>

<FaInstagram/>

</a>

</div>

</div>

</div>

<div className="footer-bottom">

<p>

© 2026 Muhammad Shahmir Farooq. All Rights Reserved.

</p>

<a href="#home" className="scroll-top">

<FaArrowUp/>

</a>

</div>

</footer>

);

}

export default Footer;