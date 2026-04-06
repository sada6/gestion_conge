import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Annee } from '../models/annee.model';

@Injectable({
  providedIn: 'root',
})
export class AnneeService {
  

private apiUrl = 'http://localhost:3000/annees';

  constructor(private http: HttpClient) { }

  //methode pour récupérer la liste des employés
  getAnnee(): Observable<Annee[]> {
    return this.http.get<Annee[]>(this.apiUrl);
  }
  // Méthode pour ajouter un employé
  addAnnee(annee: Annee) {
    return this.http.post(this.apiUrl, annee);
  }

  // Méthode pour supprimer un employé
  deleteAnnee(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

    //methode pour récupérer la liste des employés
  getTotaux(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/totaux`);
  }

    //methode pour récupérer la liste des employés
  getTableau(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/tableau`);
  }

      //methode pour récupérer la liste des employés
  getUsers(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/users`);
  }


}
