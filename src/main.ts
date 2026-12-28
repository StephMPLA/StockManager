import type { Produit } from "./models/produit.js";
import { ProduitService } from "./services/produit.service.js";

let produits: Produit[] = [
    {id: 1, nom: "Clavier mécanique", prix:89.99, stock:15, description: "Clavier mécanique rétroéclairé RGB" },
    {id: 2, nom: "Souris sans fil", prix: 39.99, stock:0},
    {id: 3, nom: "Écran 27 pouces", prix: 249.99, stock:8}
];
const produitService = new ProduitService(produits);
console.table(produitService.getProduits());
const produit = produitService.getProduitById(2);

console.log(produit?.nom);
console.table(produitService?.getProduitInStock());

produitService.ajouterProduit({
    id: 4,
    nom: "Casque audio",
    prix: 59.99,
    stock: 12
});
try {
    produitService.ajouterProduit({
        id: 5,
        nom: "Imprimante",
        prix: -50,
        stock: 10
    });
} catch (erreur) {
    console.error(erreur);
}
console.table(produitService.getProduits());