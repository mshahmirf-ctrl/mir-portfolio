import {motion} from "framer-motion";
import {FaCertificate,FaAward} from "react-icons/fa";
import "../styles/certificates.css";

const certificates=[
{
icon:<FaCertificate/>,
title:"Cisco CCNA",
organization:"Cisco Networking Academy",
description:"Learned Routing, Switching, VLANs, IP Addressing, Wireless Networking and Enterprise Networking."
},
{
icon:<FaAward/>,
title:"Flutter App Development",
organization:"Arfa Karim Technology Incubator",
description:"Built cross-platform mobile applications using Flutter, Dart, Firebase and REST APIs."
}
];

function Certificates(){

return(

<section className="certificates" id="certificates">

<div className="section-heading">

<span>CERTIFICATES</span>

<h2>Professional Certifications</h2>

<p>
Industry certifications that strengthened my networking, software development and mobile application development skills.
</p>

</div>

<div className="certificate-grid">

{certificates.map((item,index)=>(

<motion.div
key={index}
className="certificate-card"
initial={{opacity:0,y:60}}
whileInView={{opacity:1,y:0}}
transition={{duration:.6,delay:index*.15}}
viewport={{once:true}}
>

<div className="certificate-icon">
{item.icon}
</div>

<h3>{item.title}</h3>

<h4>{item.organization}</h4>

<p>{item.description}</p>

</motion.div>

))}

</div>

</section>

);

}

export default Certificates;