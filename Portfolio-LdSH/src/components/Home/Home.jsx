import styles from "./Home.module.css";

const skills = [
  { name: "React", icon: "/react.svg" },
  { name: "MySQL", icon: "/mysql.svg" },
  { name: "MongoDB", icon: "/mongoDB.svg" },
  { name: "JavaScript", icon: "/javascript.svg" },
  { name: "Java", icon: "/java.svg" },
  { name: "Firebase", icon: "/firebase.svg" },
  { name: "C++", icon: "/c++.svg" },
  { name: "C#", icon: "/cSharp.svg" },
];

const Home = () => {
  return (
    <div>
      <section id="home" className={styles.home}>
        <h1> Luna de Santos Herrero </h1>
        <p className={styles.description}>
          Trainee/Junior Full Stack Developer/Estudiante de Análisis de Datos
        </p>
        <p className={styles.tasks}>
          Diseño experiencias web claras y funcionales, además de utilizar SQL
          para convertir datos en información valiosa. Me gusta crear soluciones
          que combinen estética y funcionalidad y respondan a necesidades
          reales.
        </p>
        <div className={styles.divider} aria-hidden="true"></div>
      </section>
      <section id="home" className={styles.home}>
        <h1> Mis habilidades</h1>
        <div className={styles.skillsGrid}>
          {skills.map((skill) => (
            <div className={styles.skillCard} key={skill.name}>
              <img src={skill.icon} alt={skill.name} />
            </div>
          ))}
        </div>
      </section>
        <div className={styles.divider} aria-hidden="true"></div>
        <section id="home" className={styles.home}>
            <h1>¿Qué busco?</h1>
            <p className={styles.description}>
              Busco pasantías o un trabajo part-time para aplicar mis conocimientos y crecer profesionalmente en el área de desarrollo de software.
            </p>
        </section>
    </div>
  );
};

export default Home;
