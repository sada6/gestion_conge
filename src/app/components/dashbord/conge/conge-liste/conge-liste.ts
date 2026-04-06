import { Component, output } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CongeService } from '../../../../core/services/conge-service';
import { ToastrService } from 'ngx-toastr';
import { CongeResponse } from '../../../../core/models/conge-response.model';
import { DatePipe, NgClass } from '@angular/common';
import { FilterCongePipe } from '../../../../core/pipes/filter-conge-pipe';

@Component({
  selector: 'app-conge-liste',
  imports: [RouterModule, DatePipe, FilterCongePipe, FormsModule, ReactiveFormsModule],
  templateUrl: './conge-liste.html',
  styleUrl: './conge-liste.css',
})
export class CongeListe {
    conges: CongeResponse[] = [];
    selectedconge!: CongeResponse;

    searchTerm: string = '';
    selectedFilter: string = 'Tout';

    constructor(private congeService: CongeService, private router: Router, private fb: FormBuilder, private toastr: ToastrService) { }

    retourForm!: FormGroup;
    ngOnInit(): void {
      this.loadConges();

        this.retourForm = this.fb.group({
          'date_retour':['',Validators.required],
        });
    }

    loadConges(): void {
      this.congeService.getConges().subscribe(
        data => this.conges = data,
        err => console.error(err)
      );
    }
    


    imprimerAttestation(conge: any) {
      this.router.navigate(['/attest'], { state: { conge } });
    }

      removeFocus(event: Event) {
      (event.target as HTMLElement).blur();
    }


       selectConge(cr: CongeResponse) {
          this.selectedconge = cr;
        }
    
        deleteConge() {
          if (!this.selectedconge) return;
    
          this.congeService.deleteConge(this.selectedconge.id).subscribe(
            () => {
              this.toastr.success('Congé supprimé avec succès');
    
              this.loadConges(); // 🔥 refresh
                    // fermer le modal proprement
              const modal = document.getElementById('modal-'+ this.selectedconge.id);
              if (modal) {
                const modalInstance = (window as any).bootstrap.Modal.getInstance(modal);
                modalInstance?.hide();
              }
            },
            err => console.error(err)
          );
        }


      // méthode appelée lors du clic sur "Modifier"
      updateConge() {
        if (!this.selectedconge) return;
        if(this.retourForm.invalid){
          this.retourForm.markAllAsTouched();
          return;
        }
        const retour = new Date(this.retourForm.value.date_retour);

        // 🔹 date du jour (sans heure pour éviter les bugs)
        const today = new Date();

        // 🔹 condition
        if (retour > today) {
          this.toastr.error("La date de retour ne peut pas être inférieure à aujourd'hui", "Erreur");
          return;
        }
        const id = this.selectedconge.id;
        const date_retour = this.retourForm.value.date_retour;

        this.congeService.updateConge(id, date_retour)
          .subscribe({
            next: res => {
              this.toastr.success('Congé terminé, bon retour!');
              this.loadConges(); // recharge la liste
              // fermer le modal proprement
              const modal = document.getElementById('modalretour-'+ this.selectedconge.id);
              if (modal) {
                const modalInstance = (window as any).bootstrap.Modal.getInstance(modal);
                modalInstance?.hide();
              }
            },
            error: err => {
              console.error(err);
              this.toastr.error('Erreur lors de la modification');
            }
          });
      }
  
}
