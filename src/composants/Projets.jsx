import { useState } from "react";
import data from "../data/data.json";
import "../assets/css/projets.css";
import Arrow from "/images/Vector.png";

function Projets() {
  return (
    <section>
      <h2 id="projets">Mes réalisations</h2>
      <div className="container-projets">
        {data.map((projet) => (
          <ProjetCard key={projet.id} projet={projet} />
        ))}
      </div>
    </section>
  );
}

function ProjetCard({ projet }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="container-cart">
      <a href={projet.live} target="_blank">
      <img
        src={`/Mon-portfolio${projet.image}`}
        alt={projet.title}
        className="container-cart-img"
      />
        </a>
      <div
        className="collapse-header"
        onClick={() => setOpen(!open)}
      >
        <h3 className="titre-projet">{projet.title}</h3>
        <img
          src={Arrow}
          alt="arrow"
          className={`arrow ${open ? "open" : ""}`}
        />
      </div>

      {open && (
        <p className="projet-description">{projet.description}</p>
      )}
    </article>
  );
}

export default Projets;
