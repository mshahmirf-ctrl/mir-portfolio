import "../styles/particles.css";

function Particles(){

const particles=[];

for(let i=0;i<35;i++){

particles.push(
<span
key={i}
className="particle"
style={{
left:`${Math.random()*100}%`,
animationDelay:`${Math.random()*10}s`,
animationDuration:`${8+Math.random()*8}s`
}}
></span>
);

}

return(
<div className="particles">
{particles}
</div>
);

}

export default Particles;