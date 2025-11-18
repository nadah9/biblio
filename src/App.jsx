import React from "react";
import Auteurs from "./pages/Auteurs";
import Livres from "./pages/Livres";
import Bibliotheques from "./pages/Bibliotheques";

function App() {
  return (
    <div className="App container mt-4">
      <h1>Ma Bibliothèque</h1>
      <Auteurs />
      <Livres />
      <Bibliotheques />
    </div>
  );
}

export default App;
