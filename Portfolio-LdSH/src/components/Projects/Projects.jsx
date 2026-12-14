import projects from "../../../data/projects.json";
import { Link } from "react-router-dom";
import styles from "./Projects.module.css";

const Projects = () => {
  return (
    <section id="projects" className={styles.projects}>
      <h1>Mis proyectos</h1>
      <div className={styles.grid}>
        {projects.map((project) => (
          <Link
            className={styles.card}
            key={project.id}
            to={`/projects/${project.id}`}
          >
            <img
              className={styles.image}
              src={project.image}
              alt={`Vista previa de ${project.title}`}
            />
            <h2 className={styles.cardTitle}>{project.title}</h2>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Projects;
