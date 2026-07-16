import {motion} from "framer-motion";
import {FaLaptopCode,FaReact,FaMobileAlt,FaDatabase,FaServer,FaGlobe} from "react-icons/fa";
import "../styles/services.css";

const services=[
{
icon:<FaLaptopCode/>,
title:"Full Stack Development",
description:"Complete MERN Stack web applications with modern UI, scalable backend and secure database integration."
},
{
icon:<FaReact/>,
title:"Frontend Development",
description:"Premium responsive websites using React.js, JavaScript, HTML5 and CSS3 with smooth animations."
},
{
icon:<FaMobileAlt/>,
title:"Flutter App Development",
description:"Cross-platform Android and iOS applications using Flutter, Dart and Firebase."
},
{
icon:<FaServer/>,
title:"REST API Development",
description:"Secure REST APIs using Node.js, Express.js and JWT Authentication."
},
{
icon:<FaDatabase/>,
title:"Database Design",
description:"Professional MySQL and MongoDB database architecture with optimized performance."
},
{
icon:<FaGlobe/>,
title:"Portfolio & Business Websites",
description:"Modern portfolio websites, landing pages and business websites with premium UI/UX."
}
];

function Services(){

return(

<section className="services" id="services">

<div className="section-heading">

<span>SERVICES</span>

<h2>What I Can Do</h2>

<p>
I provide modern web and mobile development services using the latest technologies to build fast, responsive and scalable applications.
</p>

</div>

<div className="services-grid">

{services.map((service,index)=>(

<motion.div
className="service-card"
key={index}
initial={{opacity:0,y:60}}
whileInView={{opacity:1,y:0}}
transition={{duration:.6,delay:index*.1}}
viewport={{once:true}}
>

<div className="service-icon">
{service.icon}
</div>

<h3>{service.title}</h3>

<p>{service.description}</p>

</motion.div>

))}

</div>

</section>

);

}

export default Services;