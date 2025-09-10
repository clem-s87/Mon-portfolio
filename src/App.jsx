import { useState } from 'react';
import Header from "./composants/Header.jsx";
import Presentation from "./composants/Presentation.jsx";
import Projets from "./composants/Projets.jsx";
import Contact from "./composants/Contact.jsx";
import Competences from "./composants/Competences.jsx";
import Footer from "./composants/Footer.jsx";

import './assets/css/App.css';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Presentation />
      <Competences />
      <Projets />
      <Contact />
      <Footer />
    </>
  )
}

export default App
