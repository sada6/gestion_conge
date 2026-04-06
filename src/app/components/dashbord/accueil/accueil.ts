import { Component, OnInit } from '@angular/core';
import { AnneeService } from '../../../core/services/annee-service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-accueil',
  imports: [DatePipe],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css',
})
export class Accueil implements OnInit {
  totaux :any;
  tableau :any[] = [];
  constructor(private anneeService: AnneeService){}
  ngOnInit(): void {
    this.chargeTotaux()
    this.chargeTableau()
  }
  chargeTableau() {
    this.anneeService.getTotaux().subscribe(
      data => {this.totaux = data;},
      err => console.error(err) 
    );
  }
  chargeTotaux() {
    this.anneeService.getTableau().subscribe(
      data => {this.tableau = data;},
      err => console.error(err) 
    );
  }

    
}
