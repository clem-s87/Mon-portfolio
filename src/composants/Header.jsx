import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faComputer } from "@fortawesome/free-solid-svg-icons";
import "../assets/css/header.css";

function header () {
    return (
        <header>
            <nav className="nav-bar">
                <FontAwesomeIcon icon={faComputer} size="2x" className="mr-3" color="#6C534E"/>
                <a href="#presentation" className="bouton-nav"> Présentation</a>
                <a href="#projets" className="bouton-nav"> Mes Projets</a>
                <a href="#competences" className="bouton-nav"> Mes compétences</a>
                <a href="#contact" className="bouton-nav"> Contact</a>
            </nav>
        </header>
    )
}

export default header;