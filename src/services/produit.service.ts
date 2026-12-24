import type { Produit } from "../models/produit.js";

export class ProduitService {

    private produits: Produit[];

    constructor(produits: Produit[]) {
        this.produits = produits;
    }

    public getProduits(): Produit[] {
        return this.produits;
    }
    public getProduitById(id: number): Produit | undefined {
        return this.produits.find(produit => produit.id === id);
    }
    public getProduitInStock(): Produit []
    {
        return this.produits.filter(produit => produit.stock > 0);
    }
}