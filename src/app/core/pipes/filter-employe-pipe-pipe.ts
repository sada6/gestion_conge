import { Pipe, PipeTransform } from '@angular/core';


@Pipe({
  name: 'FilterEmployePipePipe',
  pure: false  // important pour que le tableau se mette à jour automatiquement
})
export class FilterEmployePipepipe implements PipeTransform {
  transform(employes: any[], searchTerm: string, filterStatus: string): any[] {
    if (!employes) return [];

    return employes.filter(emp => {
      // filtre par statut
      if (filterStatus && filterStatus !== 'Tout' && emp.statut !== filterStatus) {
        return false;
      }

      // filtre par recherche
      if (!searchTerm) return true;
      const term = searchTerm.toLowerCase();
      return (
        emp.nom.toLowerCase().includes(term) ||
        emp.prenom.toLowerCase().includes(term) ||
        emp.matricule.toLowerCase().includes(term)
      );
    });
  }
}