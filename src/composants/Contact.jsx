import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';
import "../assets/css/contact.css";

function contact () {

    return (
        <section id="contact">
            <h2>Mes réseaux sociaux</h2>
            <div className='container-reseaux'>
            <a href="https://github.com/clem-s87" target="blank" className='contact-reseaux'>Github <FontAwesomeIcon icon={faGithub} className="github-icon" /></a>
            <a href="https://www.linkedin.com/in/cl%C3%A9ments%C3%A9it%C3%A9/" target="blank" className='contact-reseaux'>Linkedin <FontAwesomeIcon icon={faLinkedin} className="social-icon" /></a>
            </div>
            <h2>Me contacter</h2>
            <div>
            <a href="mailto:clement.seite06@gmail.com" className='contact-mail'>clement.seite06@gmail.com</a>
            </div>
        </section>
    )
}

export default contact;