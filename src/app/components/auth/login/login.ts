import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';
import { User } from '../../../core/models/user.model';
import { FormBuilder, FormGroup, FormsModule, Validators, ReactiveFormsModule } from '@angular/forms';
import { NavigationService } from '../../../core/services/navigation-service';
import { AnneeService } from '../../../core/services/annee-service';


@Component({
  selector: 'app-login',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})

export class Login implements OnInit {
  constructor(private auth: AuthService, private router: Router, private fb: FormBuilder, private navService: NavigationService, private anneService: AnneeService) {}
  alerte: string ="";
  loginFormGroup!: FormGroup;
    users: User[]= []
  user: User|null=null;
  ngOnInit(): void {
    this.loadUsers();
      this.loginFormGroup = this.fb.group({
        'username':['',Validators.required],
        'password':['',Validators.required],
      });
  }

    loadUsers() {
    this.anneService.getUsers().subscribe(
      (data)=>{
          this.users=data
      },
      (err)=>{
          console.error(err)
      }
    );
  }

  seConnecter() {
    if(this.loginFormGroup.valid){
      const success = this.auth.login(this.loginFormGroup.value.username, this.loginFormGroup.value.password, this.users);

      if (success) {
        //Redirection après login
        const lastRoute = this.navService.getLastRoute();
        console.log("last route: ", lastRoute);
        this.router.navigateByUrl(lastRoute || '/acceuil');
      } else {
        this.alerte ="Nom d'utilisateur ou mot de passe incorrect";
          setTimeout(() => {
            this.alerte =""
          }, 3000);
      }
    }else{
      this.loginFormGroup.markAllAsTouched();
      return;
    }
  }
}