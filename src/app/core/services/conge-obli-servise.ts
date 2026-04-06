import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CongeOblicatoire } from '../models/conge-oblicatoire.model';
import { Observable } from 'rxjs';
import { Employe } from '../models/employe.model';
import { EmployesSansCongeResponse } from '../models/employes-sans-conge-response.model';

@Injectable({
  providedIn: 'root',
})
export class CongeObliServise {
    private apiUrl = 'http://localhost:3000/congeoblis';

  constructor(private http: HttpClient) { }

  //methode pour récupérer la liste des CongeObli
  getCongeOblis(): Observable<CongeOblicatoire[]> {
    return this.http.get<CongeOblicatoire[]>(this.apiUrl);
  }
  // Méthode pour ajouter un CongeObli
  addCongeObli(employe: any) {
    return this.http.post(this.apiUrl, employe);
  }

  // 🔹 Modifier un conge Ogligatoire
  updateCongeobli(id: number, nbjour: number, nbjour_restant: number): Observable<any> {
    const body = { nbjour, nbjour_restant };
    return this.http.put(`${this.apiUrl}/${id}`, body);
  }

  // Méthode pour supprimer un CongeObli
  deleteCongeObli(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getEmployesSansConge(): Observable<EmployesSansCongeResponse> {
  return this.http.get<EmployesSansCongeResponse>(this.apiUrl + '/employes-sanscb');
}
}
