import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth-service';
import { CongeService } from '../../core/services/conge-service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-dashbord',
  imports: [
    RouterOutlet,RouterLink, RouterLinkActive, DatePipe
  ],
  templateUrl: './dashbord.html',
  styleUrl: './dashbord.css',
})
export class Dashbord implements OnInit{
    notifications :any[] = [];
    userInteracted = false;

  constructor(private auth: AuthService, private router: Router,private congeService: CongeService) {}
  
  ngOnInit() {
    this.checkDailyConges();
    this.chargeNotif();
    
  }

  
  chargeNotif() {
    this.congeService.getNotif().subscribe(
      data => {this.notifications = data;},
      err => console.error(err) 
    );
  }
  
// playNotificationSound() {
//   const audio = new Audio('audios/notification.wav');
//   audio.play().catch(err => {
//     console.warn('Lecture bloquée par le navigateur:', err);
//   });
// }




     

  checkDailyConges() {
      const todayStr = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
      console.log('Vérification quotidienne des congés pour la date du jour:', todayStr);
      const lastCheck = sessionStorage.getItem('last_conge_update');
      console.log('Dernière date vérification des congés:', lastCheck);

      if (!lastCheck || lastCheck != todayStr) {
        // date changée, on appelle le serveur
        this.congeService.updateCongesDaily().subscribe({
          next: (res: any) => {
            console.log(res.message);
            sessionStorage.setItem('last_conge_update', todayStr);
          },
          error: (err) => console.error('Erreur mise à jour congés:', err)
        });
      } else {
        console.log('Pas de changement de date, aucune mise à jour.');
      }
    }

  logout() {
    
   // Sauvegarde la page actuelle avant de naviguer
  localStorage.setItem('lastRoute', this.router.url);
    // Supprime le token / session
    localStorage.removeItem('token');
    this.auth.logout();
      this.router.navigate(['/login']);
  }
}