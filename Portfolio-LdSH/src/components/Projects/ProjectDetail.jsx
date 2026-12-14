import { Link, useParams } from "react-router-dom";
import projects from "../../../data/projects.json";
import styles from "./Projects.module.css";

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((item) => String(item.id) === id);

  if (!project) {
    return (
      <section className={styles.detail}>
        <h1>Proyecto no encontrado</h1>
        <Link to="/projects">Volver a proyectos</Link>
      </section>
    );
  }

  return (
    <article className={styles.detail}>
      <Link to="/projects">← Volver a proyectos</Link>
      <h1>{project.title}</h1>
      <img
        className={styles.detailImage}
        src={project.image}
        alt={`Vista previa de ${project.title}`}
      />
      <p>{project.description}</p>
      <a href={project.link} target="_blank" rel="noreferrer">
        Ver en GitHub
      </a>
    </article>
  );
};

export default ProjectDetail;
