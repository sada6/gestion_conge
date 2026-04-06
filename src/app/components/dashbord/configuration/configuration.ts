import { Component } from '@angular/core';
import { Annee } from '../../../core/models/annee.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AnneeService } from '../../../core/services/annee-service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-configuration',
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './configuration.html',
  styleUrl: './configuration.css',
})
export class Configuration {
   selectedAnnee!: Annee;
        annees: Annee[] = [];
        constructor(private anneeService: AnneeService, private router: Router, private fb: FormBuilder, private toastr: ToastrService) { }
        private annee: Annee = new Annee();
    
        anneeForm!: FormGroup;
        ngOnInit(): void {
          this.loadAnnee();
    
            this.anneeForm = this.fb.group({
              'date_debut':['',Validators.required],
              'date_fin':['',Validators.required],
              'statut':[''],
            });
        }
    
        loadAnnee(): void {
          this.anneeService.getAnnee().subscribe(
            data => this.annees = data,
            err => console.error(err)
          );
        }
    
        selectAnnee(emp: Annee) {
          this.selectedAnnee = emp;
        }
    
        deleteAnnee() {
          if (!this.selectedAnnee) return;
    
          this.anneeService.deleteAnnee(this.selectedAnnee.id).subscribe(
            () => {
              this.toastr.success('Année supprimé avec succès');
    
              this.loadAnnee(); // 🔥 refresh
                    // fermer le modal proprement
              const modal = document.getElementById('modal-'+ this.selectedAnnee.id);
              if (modal) {
                const modalInstance = (window as any).bootstrap.Modal.getInstance(modal);
                modalInstance?.hide();
              }
            },
            err =>{ console.error(err); this.toastr.error('Erreur lors de la suppression');} 
          );
        }

  annuler() {
    this.anneeForm.reset()
  }

    removeFocus(event: Event) {
      (event.target as HTMLElement).blur();
    }   

    saveAnnee() {
    if(this.anneeForm.valid){
      const debut = new Date(this.anneeForm.value.date_debut);
      const fin = new Date(this.anneeForm.value.date_fin);
 
      if(debut>=fin){
        this.toastr.error('La date de début doit être antérieure à la date de fin.', 'Erreur');
        return;
      }
      if(this.anneeForm.value.statut != true){
        this.toastr.error('Veuillez accepter toutes les modifications liées à l\'année.', 'Erreur');
        return;
      }
      this.annee.date_debut = this.anneeForm.value.date_debut;
      this.annee.date_fin = this.anneeForm.value.date_fin;
      this.annee.statut = "En cours";
        this.anneeService.addAnnee(this.annee).subscribe(
          () => {
            console.log('Année ajoutée');
            this.toastr.success('Année ajoutée avec succès !', 'Succès');
            this.anneeForm.reset();
          this.loadAnnee()
          },
          err => { console.error(err); this.toastr.error('Erreur lors de l\'ajout de l\'année');} 
        );
    }else{
        this.anneeForm.markAllAsTouched();
        return;
    }
  }
}


