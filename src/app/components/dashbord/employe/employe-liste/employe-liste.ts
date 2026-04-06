import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterModule, } from '@angular/router';
import { EmployeService } from '../../../../core/services/employe';
import { Employe } from '../../../../core/models/employe.model';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { FilterEmployePipepipe } from '../../../../core/pipes/filter-employe-pipe-pipe';

@Component({
  selector: 'app-employe-liste',
  imports: [RouterLink, RouterModule,CommonModule, HttpClientModule,ReactiveFormsModule,FilterEmployePipepipe,FormsModule],
  templateUrl: './employe-liste.html',
  styleUrl: './employe-liste.css',
})
export class EmployeListe implements OnInit {
    employes: Employe[] = [];
    selectedEmploye!: Employe;

    searchTerm: string = '';
    selectedFilter: string = 'Tout';

    constructor(private employeService: EmployeService, private fb: FormBuilder, private toastr: ToastrService) { }


    employeForm!: FormGroup;
    ngOnInit(): void {
      this.loadEmployes();

        this.employeForm = this.fb.group({
          'matricule':['',Validators.required],
          'nom':['',Validators.required],
          'prenom':['',Validators.required],
          'fonction':['',Validators.required],
          'statut':[''],

        });
    }

    loadEmployes(): void {
      this.employeService.getEmployes().subscribe(
        data => this.employes = data,
        err => console.error(err)
      );
    }

    removeFocus(event: Event) {
      (event.target as HTMLElement).blur();
    }

    openEditModal(emp: Employe) {
      this.selectedEmploye = emp;
      this.employeForm.patchValue({
        matricule: emp.matricule,
        nom: emp.nom,
        prenom: emp.prenom,
        fonction: emp.fonction,
        statut: emp.statut
      });
    }

    updateEmploye() {
      if (this.employeForm.valid && this.selectedEmploye) {

        const updated = {
          ...this.selectedEmploye,
          ...this.employeForm.value
        };

        this.employeService.updateEmploye(this.selectedEmploye.id, updated).subscribe(
          () => {
            this.toastr.success('Employé modifié avec succès !');

            this.loadEmployes(); // 🔥 refresh liste
          },
          err => console.error(err)
        );

      } else {
        this.employeForm.markAllAsTouched();
      }
    }

    selectEmploye(emp: Employe) {
      this.selectedEmploye = emp;
    }

    deleteEmploye() {
      if (!this.selectedEmploye) return;

      this.employeService.deleteEmploye(this.selectedEmploye.id).subscribe(
        () => {
          this.toastr.success('Employé supprimé avec succès');

          this.loadEmployes(); // 🔥 refresh
                // 🔥 fermer le modal proprement
          const modal = document.getElementById('modal-'+ this.selectedEmploye.matricule);
          if (modal) {
            const modalInstance = (window as any).bootstrap.Modal.getInstance(modal);
            modalInstance?.hide();
          }
        },
        err => console.error(err)
      );
    }

}



