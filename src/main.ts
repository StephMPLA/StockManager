import type { Produit } from "./models/produit.js";

let produits: Produit[] = [
    {id: 1, nom: "Clavier mécanique", prix:89.99, stock:15, description: "Clavier mécanique rétroéclairé RGB" },
    {id: 2, nom: "Souris sans fil", prix: 39.99, stock:0},
    {id: 3, nom: "Écran 27 pouces", prix: 249.99, stock:8}
];
console.table(produits);