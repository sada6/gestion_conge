import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employe } from '../models/employe.model';


@Injectable({
  providedIn: 'root'
})
export class EmployeService {

  private apiUrl = 'http://localhost:3000/employes';

  constructor(private http: HttpClient) { }

  //methode pour récupérer la liste des employés
  getEmployes(): Observable<Employe[]> {
    return this.http.get<Employe[]>(this.apiUrl);
  }
  // Méthode pour ajouter un employé
  addEmploye(employe: Employe) {
    return this.http.post(this.apiUrl, employe);
  }

  // Méthode pour modifier un employé
  updateEmploye(id: number, employe: Employe) {
    return this.http.put(`${this.apiUrl}/${id}`, employe);
  }

  // Méthode pour supprimer un employé
  deleteEmploye(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  

    // Méthode pour récupérer les employés avec congé restant
  getEmployesAvecCongeRestant(): Observable<any> {
    return this.http.get<any>('http://localhost:3000/conges/employes-conge-restant');
  }
}