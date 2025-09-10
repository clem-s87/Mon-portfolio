import "../assets/css/presentation.css";

function presentation () {

    return (
        <section id="presentation">
            <div className="texte-presentation">
                <img src="/images/photo-profil.webp" alt="Photo de profil" className="photo-profil"></img>
                <p>Je m'appelle Clément, j'ai 27 ans.</p>
            </div>
            <h1>À propos de moi</h1>
            <div className="container-apropos">
                        <div className="apropos-texte">
                        <h3>Passé</h3>
                        <p>Licencié en biologie cellulaire et physiologie, j’ai travaillé en tant que technicien en biologie moléculaire.
                        Après plus d'un an et demi en laboratoire j'ai envie d’un nouveau challenge, devenir développeur web. </p>
                        </div>
                    <div/>
                    <div className="apropos-texte">
                        <h3>Présent</h3>
                        <p>Tout d'abord autodidacte puis en formation développeur web/ web mobile depuis décembre, j'ai découvert le monde du développement.</p>
                     </div>
                     <div  className="apropos-texte">
                        <h3>Futur</h3>
                        <p>A présent je souhaite continuer mon apprentissage, pour cela je rejoins le bachelor Concepteur Développeur Web et mobile au lycée Beaupeyrat à Limoges en alternance. </p>
                </div>
            </div>
        </section>
    )
}

export default presentation;