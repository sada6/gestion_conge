import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, FormsModule } from '@angular/forms';
import { CongeObliServise } from '../../../../core/services/conge-obli-servise';
import { Employe } from '../../../../core/models/employe.model';
import { Annee } from '../../../../core/models/annee.model';
import { ToastrService } from 'ngx-toastr';
import { CommonModule, DatePipe } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { FilterEmployePipepipe } from '../../../../core/pipes/filter-employe-pipe-pipe';

@Component({
  selector: 'app-conge-obli-save',
  imports: [ReactiveFormsModule, CommonModule, DatePipe, RouterModule,FilterEmployePipepipe,FormsModule],
  templateUrl: './conge-obli-save.html',
  styleUrl: './conge-obli-save.css',
})
export class CongeObliSave implements OnInit {
    employes: Employe[] = [];
  anneeEncour!: Annee;
  formcongeobli!: FormGroup;

    searchTerm: string = '';
    selectedFilter: string = 'Tout';

  constructor(private fb: FormBuilder, private congeobliService: CongeObliServise, private toastr: ToastrService) {}

  ngOnInit(): void {
    // 🔹 FormGroup initial vide pour éviter l'erreur Angular
    this.formcongeobli = this.fb.group({
      lignes: this.fb.array([]),
    });

    this.loadEmployesSansConge();
  }

  loadEmployesSansConge() {
    this.congeobliService.getEmployesSansConge().subscribe(data => {
      this.employes = data.employes;
      this.anneeEncour = data.annee;

      // 🔹 Remplissage du FormArray après avoir récupéré les employés
      const lignesArray = this.fb.array(
        this.employes.map(emp =>
          this.fb.group({
            nbjour: ['', Validators.required],
            nbjour_restant: ['', Validators.required],
          })
        )
      );

      this.formcongeobli.setControl('lignes', lignesArray);
    });
  }

  get lignes(): FormArray {
    return this.formcongeobli.get('lignes') as FormArray;
  }

  saveCongeObli(i: number, employeId: number) {
    const data = this.lignes.at(i).value;
    const payload = {
      annee_id: this.anneeEncour.id,
      employe_id: employeId,
      nbjour: data.nbjour,
      nbjour_restant: data.nbjour_restant,
    };
    if (this.lignes.at(i).invalid) {
      this.toastr.error('Veuillez remplir tous les champs de la ligne');
      return;
    }
    if(payload.nbjour_restant > payload.nbjour){
      this.toastr.error('Les jours restants ne peuvent pas être supérieurs au nombre total de jours');
      return;
    }
    this.congeobliService.addCongeObli(payload).subscribe({
      next: res => {this.toastr.success('Congé obligatoire enregistré !'); this.loadEmployesSansConge();},
      error: err => this.toastr.error('Erreur lors de l’enregistrement'),
    });
  }
}