import { Component, signal } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { CongeListe } from './conge-liste/conge-liste';
import { CongeSave } from './conge-save/conge-save';
@Component({
  selector: 'app-conge',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './conge.html',
  styleUrl: './conge.css',
})
export class Conge {

}
