import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, NgModel, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { CongeResponse } from '../../../../core/models/conge-response.model';
import { CongeService } from '../../../../core/services/conge-service';
import { ToastrService } from 'ngx-toastr';
import { EmployeService } from '../../../../core/services/employe';
import { Employe } from '../../../../core/models/employe.model';

@Component({
  selector: 'app-conge-save',
  imports: [RouterModule,RouterLink,FormsModule,CommonModule,ReactiveFormsModule],
  templateUrl: './conge-save.html',
  styleUrl: './conge-save.css',
})
export class CongeSave implements OnInit {
   conges: CongeResponse[] = [];
    selectedcongeObli!: CongeResponse;

    searchTerm: string = '';
    selectedFilter: string = 'Tout';

    constructor(private employeService: EmployeService, private congeService: CongeService, private router: Router, private fb: FormBuilder, private toastr: ToastrService) { }

    congeForm!: FormGroup;
    employeTrouve: Employe | null = null;
    nbjourRestant: number | null = null;
    employes: any[] = [];
    annee_id!: number;
    ngOnInit(): void {
      this.loadEmployes();
        this.congeForm = this.fb.group({
          'date_debutc':['',Validators.required],
          'nbjourc':['',Validators.required],
          'typec':['',Validators.required],
          'matricule':['',Validators.required]
        });
    }

    loadEmployes(): void {
      this.employeService.getEmployesAvecCongeRestant().subscribe(
        data => {this.employes = data.employes; this.annee_id = data.annee_id;},
        err => console.error(err)
      );
    }
    
    onTypeCChange(){

      if(this.congeForm.value.typec=='obligatoire'){
          if(!this.employeTrouve){
            this.toastr.warning('Veuillez rechercher un employé d\'abord ', 'Information');
            this.congeForm.patchValue({typec: ''});
            return;
          }
        this.nbjourRestant = this.employes.find(e => e.matricule === this.congeForm.value.matricule)?.nbjour_restant || 0;
      }else{
        this.nbjourRestant=null
      }
    }

    rechercherEmploye(matricule: string, event: Event) {
      event.preventDefault();
      if(matricule){
        const mat = matricule.trim();
        this.employeTrouve = this.employes.find(e => e.matricule === mat) || null;
        return;
      }else{
        this.toastr.error('Veuillez entrer un matricule pour la recherche', 'Erreur');
        this.employeTrouve = null;
      }
    }

      enregistrer() {
        if (!this.employeTrouve) {
         this.toastr.error('Veuillez rechercher un employé', 'Erreur');
          return;
        }
        if(this.congeForm.invalid){
          this.congeForm.markAllAsTouched();
          return;
        }
        if(this.congeForm.value.typec === 'obligatoire' && this.congeForm.value.nbjourc > this.nbjourRestant!){
          this.toastr.error('Le nombre de jours demandé dépasse le nombre de jours restants', 'Erreur');
          return;
        }

        // 🔹 calcul date fin automatiquement
        const debut = new Date(this.congeForm.value.date_debutc);
        const fin = new Date(debut);
        fin.setDate(fin.getDate() + this.congeForm.value.nbjourc);

        // 🔹 date du jour (sans heure pour éviter les bugs)
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // 🔹 condition
        if (debut < today) {
          this.toastr.error("La date de début ne peut pas être inférieure à aujourd'hui", "Erreur");
          return;
        }

        const payload = {
          employe_id: this.employeTrouve?.id,
          date_debutc: this.congeForm.value.date_debutc,
          type: this.congeForm.value.typec,
          date_finc: fin.toISOString().split('T')[0],
          nbjourc: this.congeForm.value.nbjourc,
          nbjour_restantc: this.congeForm.value.nbjourc
        };

        this.congeService.addConge(payload).subscribe({
          next: () => {
             this.toastr.success('Congé enregistré', 'Succès');
             this.congeForm.reset();
             this.employeTrouve = null;
              this.loadEmployes(); // pour mettre à jour les jours restants
          },
          error: (err) => {
            console.error(err);
            this.toastr.error('Erreur lors de l\'enregistrement du congé', 'Erreur');
          }
        });
      }


   
}