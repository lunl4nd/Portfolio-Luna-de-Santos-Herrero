import styles from './Navbar.module.css'
import { Link } from 'react-router-dom'

function Navbar() {
    return(
        <nav className={styles.navbar}>
            <ul>
                <li><Link to="/">Inicio</Link></li>
                <li><Link to="/projects">Proyectos</Link></li>
                <li><Link to="/documents">Documentos</Link></li>
            </ul>
        </nav>
        
    )
}
    export default Navbar;