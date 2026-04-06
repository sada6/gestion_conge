import { Component } from '@angular/core';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { CongeOblicatoire } from '../../../../core/models/conge-oblicatoire.model';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CongeObliServise } from '../../../../core/services/conge-obli-servise';
import { ToastrService } from 'ngx-toastr';
import { DatePipe } from '@angular/common';
import { FilterEmployePipepipe } from '../../../../core/pipes/filter-employe-pipe-pipe';


@Component({
  selector: 'app-conge-obli-liste',
  imports: [RouterLink, RouterModule,DatePipe,FilterEmployePipepipe,FormsModule,ReactiveFormsModule],
  templateUrl: './conge-obli-liste.html',
  styleUrl: './conge-obli-liste.css',
})
export class CongeObliListe {
    congeOblis: CongeOblicatoire[] = [];
    selectedcongeObli!: CongeOblicatoire;

    searchTerm: string = '';
    selectedFilter: string = 'Tout';

    constructor(private congeObliService: CongeObliServise, private router: Router, private fb: FormBuilder, private toastr: ToastrService) { }

    congeObliForm!: FormGroup;
    ngOnInit(): void {
      this.loadCongeOblis();

        this.congeObliForm = this.fb.group({
          'nbJour':['',Validators.required],
          'nbjour_restant':['',Validators.required],
        });
    }

    loadCongeOblis(): void {
      this.congeObliService.getCongeOblis().subscribe(
        data => this.congeOblis = data,
        err => console.error(err)
      );
    }


        // méthode appelée lors du clic sur "Modifier"
    updateCongeObli() {
      if (!this.selectedcongeObli) return;

      const id = this.selectedcongeObli.id;
      const nbjour = this.congeObliForm.value.nbJour;
      const nbjour_restant = this.congeObliForm.value.nbjour_restant;
      if(this.congeObliForm.invalid){
        this.congeObliForm.markAllAsTouched();
        return;
      }
      if(nbjour < nbjour_restant){
        this.toastr.error('Les jours restants ne peuvent pas être supérieurs au nombre total de jours');
        return;
      }
      this.congeObliService.updateCongeobli(id, nbjour, nbjour_restant)
        .subscribe({
          next: res => {
            this.toastr.success('Congé obligatoire modifié avec succès');
            this.loadCongeOblis(); // recharge la liste
          },
          error: err => {
            console.error(err);
            this.toastr.error('Erreur lors de la modification');
          }
        });
    }

        openEditModal(cb: CongeOblicatoire) {
          this.selectedcongeObli = cb;
          this.congeObliForm.patchValue({
            nbJour: cb.nbjour,
            nbjour_restant: cb.nbjour_restant
          });
        }

      removeFocus(event: Event) {
      (event.target as HTMLElement).blur();
    }

        selectCongeObli(cp: CongeOblicatoire) {
          this.selectedcongeObli = cp;
        }
    
        deleteCongeObli() {
          if (!this.selectedcongeObli) return;
    
          this.congeObliService.deleteCongeObli(this.selectedcongeObli.id).subscribe(
            () => {
              this.toastr.success('Congé obligatoire supprimé avec succès');
    
              this.loadCongeOblis(); // refresh
                    // fermer le modal proprement
              const modal = document.getElementById('modal-'+ this.selectedcongeObli.id);
              if (modal) {
                const modalInstance = (window as any).bootstrap.Modal.getInstance(modal);
                modalInstance?.hide();
              }
            },
            err => console.error(err)
          );
        }
    
        
}
