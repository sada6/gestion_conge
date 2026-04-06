import { Component } from '@angular/core';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { EmployeService } from '../../../../core/services/employe';
import { Employe } from '../../../../core/models/employe.model';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-employe-save',
  imports: [RouterLink, RouterModule,ReactiveFormsModule],
  templateUrl: './employe-save.html',
  styleUrl: './employe-save.css',
})
export class EmployeSave {
  constructor(private router: Router, private employeService: EmployeService, private fb: FormBuilder, private toastr: ToastrService) {}
private newEmploye: Employe = new Employe();

  employeForm!: FormGroup;

    ngOnInit(): void {
        this.employeForm = this.fb.group({
          'matricule':['',Validators.required],
          'nom':['',Validators.required],
          'prenom':['',Validators.required],
          'fonction':['',Validators.required],
          'statut':[''],

        });
    }
  

  saveEmploye() {
    if(this.employeForm.valid){
      this.newEmploye.matricule = this.employeForm.value.matricule;
      this.newEmploye.nom = this.employeForm.value.nom;
      this.newEmploye.prenom = this.employeForm.value.prenom;
      this.newEmploye.fonction = this.employeForm.value.fonction;
      this.newEmploye.statut = "En service";
        this.employeService.addEmploye(this.newEmploye).subscribe(
          () => {
            console.log('Employé ajouté');
            this.toastr.success('Employé ajouté avec succès !', 'Succès');
            this.employeForm.reset();
          // 🔥 recharger la liste
          },
          err => console.error(err)
        );
    }else{
        this.employeForm.markAllAsTouched();
        return;
    }
  }

  
}
