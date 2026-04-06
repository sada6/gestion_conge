import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class NavigationService {
  private storageKey = 'lastRoute';

  setLastRoute(route: string) {
    localStorage.setItem('lastRoute', route);
  }

  getLastRoute(): string | null {
    return localStorage.getItem('lastRoute');
  }
}
