import { DatePipe, UpperCasePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CongeResponse } from '../../../../core/models/conge-response.model';

@Component({
  selector: 'app-attestation-conge',
  imports: [UpperCasePipe,DatePipe],
  templateUrl: './attestation-conge.html',
  styleUrl: './attestation-conge.css',
})

export class AttestationConge implements OnInit {

  conge!: CongeResponse;
  dateAujourdhui = '';
  dateFin = '';
  annee = '';

  constructor(private router: Router) {}

  ngOnInit() {
    // ✅ Bonne façon de récupérer le state
    const state = this.router.lastSuccessfulNavigation?.extras?.state as any;

    this.conge = state?.conge ?? null;

    if (!this.conge) {
      // Pas de données → retour à la liste
      this.router.navigate(['/conge/congeListe']);
      return;
    }

    this.dateAujourdhui = new Date().toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    this.annee = new Date().getFullYear().toString().slice(-2);

    this.dateFin = this.calculerFin(this.conge.date_debutc, this.conge.nbjourc);
  }

  calculerFin(debut: string, joursOuvrables: number): string {
  try {
    const parts = debut.split('/');
    const jour  = parseInt(parts[0]);
    const mois  = parseInt(parts[1]) - 1;
    const annee = parseInt(parts[2]) < 100
                  ? 2000 + parseInt(parts[2])
                  : parseInt(parts[2]);

    const date = new Date(annee, mois, jour);
    let joursComptes = 0;

    while (joursComptes < joursOuvrables) {
      date.setDate(date.getDate() + 1);
      const jourSemaine = date.getDay(); // 0=dimanche, 6=samedi
      if (jourSemaine !== 0 && jourSemaine !== 6) {
        joursComptes++;
      }
    }

    return date.toLocaleDateString('fr-FR', {
      day: 'numeric', month: 'long', year: 'numeric'
    });
  } catch {
    return debut;
  }
}

  imprimer() {
    window.print();
  }

  retour() {
    this.router.navigate(['/conge/congeListe']);
  }
}