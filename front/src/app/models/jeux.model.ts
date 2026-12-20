import { CoordonneesModel } from "./coordonnees.model";

export interface JeuxModel {
    id: number;
    nom: string;
    quantite: number;
    description: string;
    coordonnees: CoordonneesModel;
}
