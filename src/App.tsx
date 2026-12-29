import { useState } from "react";
import { Entete } from "./components/Entete.tsx";
import { Catalogue } from "./components/Catalogue.tsx";
import { Panier } from "./components/Panier.tsx";
import { catalogue } from "./catalogue.ts";
import {
  ajouterAuPanier,
  retirerDuPanier,
  nombreArticles,
} from "./panier.ts";
import type { Produit, LignePanier } from "./types.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("toutes");

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  function retirer(idProduit: number): void {
    setPanier(retirerDuPanier(panier, idProduit));
  }

  const texte = recherche.trim().toLowerCase();
  const produitsAffiches = catalogue.filter((p) => {
    const bonneCategorie = categorie === "toutes" || p.categorie === categorie;
    const bonNom = p.nom.toLowerCase().includes(texte);
    return bonneCategorie && bonNom;
  });

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <div className="filtres">
            <input
              type="search"
              placeholder="Rechercher un produit"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
            />
            <select
              value={categorie}
              onChange={(e) => setCategorie(e.target.value)}
            >
              <option value="toutes">Toutes les catégories</option>
              <option value="vetements">Vêtements</option>
              <option value="chaussures">Chaussures</option>
              <option value="accessoires">Accessoires</option>
              <option value="maison">Maison</option>
            </select>
          </div>
          <Catalogue produits={produitsAffiches} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;
