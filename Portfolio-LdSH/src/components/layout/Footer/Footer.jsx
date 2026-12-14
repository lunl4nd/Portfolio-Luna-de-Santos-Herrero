import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
        <section className={styles.footerSection}>
            <h3>Contacto</h3>
            <p><a href="mailto:desantosluna1@gmail.com">Mail</a></p>
            <p> <a href="https://www.linkedin.com/in/luna-de-santos-herrero/" target="_blank" rel="noopener noreferrer">Linkedin</a></p>
            <p> <a href="https://github.com/lunl4nd" target="_blank" rel="noopener noreferrer">GitHub</a></p>
        </section>
    </footer>
  );
};

export default Footer;