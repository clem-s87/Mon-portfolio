import "../assets/css/competences.css";

function competences () {
    return (
        <section>
            <h2 id="competences">Mes compétences</h2>
                    <div className="container-bloccompetences">
                        <div className="container-competences">
                            <h3 className="titre-competences">Front-end :</h3>
                            <div className="competences">React</div>
                            <div className="competences">SASS</div>
                            <div className="competences">Javascript</div>
                            <div className="competences">HTML</div>
                            <div className="competences">CSS</div>
                            <div className="competences">Redux</div>
                        </div>
                        <div className="container-competences">
                            <h3 className="titre-competences">Back-end :</h3>
                            <div className="competences">Node.js</div>
                            <div className="competences">API rest</div>
                        </div>
                        <div className="container-competences">
                            <h3 className="titre-competences">Outils :</h3>
                            <div className="competences">Visual Studio Code</div>
                            <div className="competences">Github</div>
                            <div className="competences">Figma</div>
                            <div className="competences">Swagger</div>
                            <div className="competences">Wordpress</div>
                        </div>
                    </div>
                
            
        </section>
    )
}

export default competences; 