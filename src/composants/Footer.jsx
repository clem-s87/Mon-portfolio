import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';
import "../assets/css/footer.css";

function footer () {

    return (
        <footer>
            <a href="https://github.com/clem-s87" target="blank" className='footer-reseaux'><FontAwesomeIcon icon={faGithub} className="github-icon" /></a>
            <a href="https://www.linkedin.com/in/cl%C3%A9ments%C3%A9it%C3%A9/" target="blank" className='footer-reseaux'><FontAwesomeIcon icon={faLinkedin} className="social-icon" /></a>
            <p className='texte-footer'>2025 Clément Séité, Tous droits réservés.</p>
        </footer>
    )
};

export default footer;