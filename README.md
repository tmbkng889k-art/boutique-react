Mini-boutique React (boutique-react)

Application e-commerce développée avec React et TypeScript permettant de parcourir un catalogue de produits, de filtrer par nom ou catégorie et de gérer un panier d'achat.

Installation et démarrage

bash
npm install
npm run dev
Use code with caution.

Comparaison entre l'Atelier 1 (TypeScript pur) et l'Atelier 2 (React)


1. Appels à afficherPanier() et afficherCatalogue()

• Dans l'atelier 1 : il fallait appeler manuellement afficherCatalogue() (au chargement, lors d'une saisie dans la recherche et au changement de catégorie) et afficherPanier() (au chargement, après chaque ajout et après chaque suppression), soit environ 6 appels manuels pour garder l'écran synchronisé.
• Dans l'atelier 2 : 0 fois. Dès qu'un état (panier, recherche ou categorie) change via son setter (setPanier, setRecherche, setCategorie), React réaffiche automatiquement les composants concernés.

2. Fichiers identiques entre les deux ateliers

• Fichiers identiques : types.ts, catalogue.ts, outils.ts et panier.ts (ainsi que la quasi-totalité de la feuille de style CSS).
• Pourquoi : ces fichiers contiennent uniquement des structures de données, des constantes et des fonctions de calcul pures en TypeScript (sans aucune manipulation directe du DOM via document ou createElement). Grâce à cette séparation entre la logique métier et l'affichage, React les réutilise directement sans modification.

3. Avantage ressenti et difficulté rencontrée avec React

• Avantage : le découpage en composants réutilisables (Entete, BarreFiltres, Catalogue, CarteProduit, Panier) et la mise à jour automatique de l'interface dès qu'un état change, ce qui évite d'oublier de rafraîchir une zone de la page.
• Difficulté : bien comprendre le flux des données et des actions entre composants parents et enfants (faire descendre les données par les props et faire remonter les événements via des fonctions comme onAjouter ou onRetirer), ainsi que le typage strict des props et des états (useState<LignePanier[]>).