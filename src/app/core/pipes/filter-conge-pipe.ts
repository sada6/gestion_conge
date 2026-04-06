import { Pipe, PipeTransform } from '@angular/core';
import { CongeResponse } from '../models/conge-response.model';

@Pipe({
  name: 'filterConge'
})
export class FilterCongePipe implements PipeTransform {

  transform(employes: CongeResponse[], searchTerm: string, filterStatus: string): any[] {
    if (!employes) return [];

    return employes.filter(emp => {
      // filtre par statut
      if (filterStatus && filterStatus !== 'Tout' && emp.statutc !== filterStatus) {
        return false;
      }

      // filtre par recherche
      if (!searchTerm) return true;
      const term = searchTerm.toLowerCase();
      return (
        emp.nom.toLowerCase().includes(term) ||
        emp.prenom.toLowerCase().includes(term) ||
        emp.matricule.toLowerCase().includes(term)||
        emp.type.toLowerCase().includes(term)||
        emp.date_debutc.toLowerCase().includes(term)||
        emp.employe_statut.includes(term)
      );
    });
  }

}
