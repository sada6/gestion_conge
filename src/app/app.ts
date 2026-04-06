import { Component, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { AuthService } from './core/services/auth-service';
import { NavigationService } from './core/services/navigation-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('gestion_conge');

  constructor(private auth: AuthService, private router: Router,private navService: NavigationService) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        // Ne pas enregistrer /login ou /accueil
        const excludedRoutes = ['/login'];
        if (!excludedRoutes.includes(event.urlAfterRedirects)) {
          this.navService.setLastRoute(event.urlAfterRedirects);
        }
      }
    });
  }

  ngOnInit() {
    if (this.auth.isAuthenticated()) {
      const lastRoute = this.navService.getLastRoute() || '/accueil';
      this.router.navigateByUrl(lastRoute); // va sur la dernière page connue
    } else {
      this.router.navigate(['/login']);
    }
  }
}





