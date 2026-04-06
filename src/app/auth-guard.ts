import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { AuthService } from './core/services/auth-service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private auth: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const token = localStorage.getItem('token');
    if (this.auth.isAuthenticated()) {
      return true;
    } else {
          localStorage.setItem('lastRoute', state.url); // sauvegarde de la route
          this.router.navigate(['/login']);
      return false;
    }
  }
}
