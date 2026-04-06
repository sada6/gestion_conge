import { Injectable, OnInit } from '@angular/core';
import { User } from '../models/user.model';
import { AnneeService } from './annee-service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
    constructor(private anneService: AnneeService) {}




  private SESSION_KEY = 'user_session';




  login(username: string, password: string, users: User[]) {

    const user = users.find(
      e => e.username === username && e.password === password
    );

    if(user){
        const session = {
          username: username,
          expireAt: new Date().getTime() + (360 * 60 * 1000) // 30 minutes
        };

        localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
        return true;
    }else{
      return false;
    }
    
  }


  isAuthenticated(): boolean {
    const data = localStorage.getItem(this.SESSION_KEY);

    if (!data){
      return false;
    } 

    const session = JSON.parse(data);

    // vérifier expiration
    if (new Date().getTime() > session.expireAt) {
      this.logout();
      return false;
    }

    return true;
  }

  logout() {
    localStorage.removeItem(this.SESSION_KEY);
  }
}
