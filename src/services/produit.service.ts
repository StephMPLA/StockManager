import type { Produit } from "../models/produit.js";
/**
 * Service de gestion du catalogue de produits.
 */
export class ProduitService {

    private produits: Produit[];

    constructor(produits: Produit[]) {
        this.produits = produits;
    }
    /**
     * Retourne l'ensemble des produits du catalogue.
     *
     * @returns La liste des produits.
     */
    public getProduits(): Produit[] {
        return this.produits;
    }
    /**
     * Recherche un produit par son identifiant.
     *
     * @param id - Identifiant du produit recherché.
     * @returns Le produit trouvé ou undefined.
     */
    public getProduitById(id: number): Produit | undefined {
        return this.produits.find(produit => produit.id === id);
    }
    /**
     * Retourne uniquement les produits disponibles en stock.
     *
     * @returns La liste des produits dont le stock est positif.
     */
    public getProduitInStock(): Produit[] {
        return this.produits.filter(produit => produit.stock > 0);
    }
    /**
     * Ajoute un nouveau produit au catalogue.
     *
     * @param produit - Produit à ajouter.
     * @throws Si l'identifiant existe déjà ou si les données sont invalides.
     */
    public ajouterProduit(produit: Produit): void {
        const produitExistant = this.getProduitById(produit.id);

        if (produitExistant !== undefined) {
            throw new Error("Cet identifiant existe déjà.");
        }
        this.validerProduit(produit);
        this.produits.push(produit);
    }
    /**
     * Modifie un produit existant à partir de son identifiant.
     *
     * @param produit - Produit contenant les nouvelles données.
     * @throws Si le produit est introuvable ou si les données sont invalides.
     */
    public modifierProduit(produit: Produit): void {

        const produitExistant = this.getProduitById(produit.id);

        if (produitExistant === undefined) {
            throw new Error("Ce produit n'existe pas.");
        }

        this.validerProduit(produit);

        produitExistant.nom = produit.nom;
        produitExistant.prix = produit.prix;
        produitExistant.stock = produit.stock;
        produitExistant.description = produit.description;
    }
    /**
     * Supprime un produit à partir de son identifiant.
     *
     * @param id - Identifiant du produit à supprimer.
     * @throws Si le produit est introuvable.
     */
    public supprimerProduit(id: number): void {
        const produitExistant = this.getProduitById(id);

        if (produitExistant === undefined) {
            throw new Error("Ce produit n'existe pas.");
        }

        this.produits = this.produits.filter(produit => produit.id !== id);
    }
    /**
     * Vérifie que le produit respecte les règles métier.
     *
     * @param produit - Produit à valider.
     * @throws Si le nom, le prix ou le stock est invalide.
     */
    private validerProduit(produit: Produit): void {
        if (produit.nom.trim() === "") {
            throw new Error("Le nom du produit est obligatoire.");
        }

        if (produit.prix < 0) {
            throw new Error("Le prix ne peut pas être négatif.");
        }

        if (produit.stock < 0) {
            throw new Error("Le stock ne peut pas être négatif.");
        }
    }
}