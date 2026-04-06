import { Employe } from "./employe.model";

export interface EmployesSansCongeResponse {
  annee: {
    id: number;
    date_debut: Date;
    date_fin: Date;
    statut: string;
  };
  employes: Employe[];
}
