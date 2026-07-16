import { motion } from "framer-motion";
import "../styles/education.css";

function Education() {
  return (
    <section className="education" id="education">
      <motion.div
        className="education-card"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h4>EDUCATION</h4>

        <h2>Academic Journey</h2>

        <h3>City University of Science & Information Technology</h3>

        <p className="degree">
          Bachelor of Science in Computer Science (BSCS)
        </p>

        <p>2023 – 2027 (Expected)</p>

        <p className="cgpa">CGPA: 3.57 / 4.00</p>

        <div className="subjects">
          <span>Data Structures</span>
          <span>Operating Systems</span>
          <span>Database Systems</span>
          <span>Computer Networks</span>
          <span>Software Engineering</span>
          <span>Artificial Intelligence</span>
          <span>Web Engineering</span>
          <span>Mobile Development</span>
        </div>
      </motion.div>
    </section>
  );
}

export default Education;