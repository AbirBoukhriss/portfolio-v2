import { motion } from "framer-motion";
import about from "../assets/social-1.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function About() {
  return (
    <section id="about" className="py-5 bg-white">
      {/* Titre + sous-titre */}
      <div className="container mb-5">
        <motion.div
          className="text-center"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
               <br></br>
           <br></br>
         
          <h2 className="display-5 fw-bold section-title mb-2">About Me</h2>
          <p className="text-muted section-subtitle mb-4">
            Discover my background and skills
          </p>
          <br></br>
       
           
         
       


        </motion.div>
      </div>

      {/* Contenu */}
      <div className="container">
        <div className="row g-5 align-items-center">
          {/* Image */}
          <div className="col-lg-6">
            <motion.div
              className="about-img-wrap rounded-4 shadow-sm"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.01 }}
            >
              <motion.img
                src={about}
                alt="À propos"
                className="about-img"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 180, damping: 18 }}
              />
              {/* halo jaune discret au survol */}
              <div className="about-img-glow" />
            </motion.div>
          </div>

          {/* Texte */}
          <div className="col-lg-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="h2 fw-bold mb-3">Passionate About Technology</h3>

              {/* espace créatif : respiration entre image et paragraphe */}
              <div className="spacer-creative" />

              <p className="text-muted mb-4 lead">
               I am a full-stack developer with experience in web development, mobile apps, and machine learning projects. I’ve worked on several academic and professional solutions ranging from modern web platforms to complete full-stack systems.
Driven by clean design and problem-solving, I enjoy building reliable, high-performance, and user-focused digital experiences.
              </p>

              {/* Badges animés */}
              <div className="d-flex flex-wrap gap-2 mt-2">
                {["React","TypeScript","Angular","Node.js","Python","Spring Boot","PostgreSQL","MongoDB","Flutter","Docker"].map(
                  (t) => (
                    <motion.span
                      key={t}
                      className="tag-pill"
                      whileHover={{ y: -3, scale: 1.03 }}
                      transition={{ type: "spring", stiffness: 250, damping: 14 }}
                    >
                      {t}
                    </motion.span>
                  )
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
       
    
    
          
    </section>
    
  );
  
}
