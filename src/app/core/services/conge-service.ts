import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CongeResponse } from '../models/conge-response.model';

@Injectable({
  providedIn: 'root',
})
export class CongeService {
  private apiUrl = 'http://localhost:3000/conges';

  constructor(private http: HttpClient) { }

  //methode pour récupérer la liste des Conges
  getConges(): Observable<CongeResponse[]> {
    return this.http.get<CongeResponse[]>(this.apiUrl);
  }
  // Méthode pour ajouter un Conge
  addConge(conge: any) {
    return this.http.post(this.apiUrl, conge);
  }

    // Méthode pour supprimer un Conge
  deleteConge(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  updateConge(id: number, date_retour: string) {
    return this.http.put(`${this.apiUrl}/${id}`, { date_retour });
  }

  updateCongesDaily() {
    return this.http.post(`${this.apiUrl}/update-daily`, {});
  }

  getNotif(){
    return this.http.get<any>( `${this.apiUrl}/notifs`)
  }

}
