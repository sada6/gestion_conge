import { Routes } from '@angular/router';
import { Login } from './components/auth/login/login';
import { Dashbord } from './components/dashbord/dashbord';
import { Accueil } from './components/dashbord/accueil/accueil';
import { Conge } from './components/dashbord/conge/conge';
import { CongeObli } from './components/dashbord/conge-obli/conge-obli';
import { Employe } from './components/dashbord/employe/employe';
import { Configuration } from './components/dashbord/configuration/configuration';
import { EmployeSave } from './components/dashbord/employe/employe-save/employe-save';
import { CongeObliSave } from './components/dashbord/conge-obli/conge-obli-save/conge-obli-save';
import { CongeSave } from './components/dashbord/conge/conge-save/conge-save';
import { EmployeListe } from './components/dashbord/employe/employe-liste/employe-liste';
import { CongeObliListe } from './components/dashbord/conge-obli/conge-obli-liste/conge-obli-liste';
import { CongeListe } from './components/dashbord/conge/conge-liste/conge-liste';
import { AuthGuard } from './auth-guard';
import { AttestationConge } from './components/dashbord/conge/attestation-conge/attestation-conge';

const appName="Gestion de congé"
export const routes: Routes = [
    {
        path: 'login',
        title: `Login - ${appName}`,
        component: Login
    },
    { path: 'attest', component: AttestationConge, canActivate: [AuthGuard] },
    {
        path: '',
        title: `Dashbord - ${appName}`,
        component: Dashbord, canActivate: [AuthGuard],
        children:[
            {
                path: '',pathMatch: 'full', redirectTo: 'accueil'
            },
            {
                path: 'accueil',
                title: `${appName}-accueil`,
                component: Accueil,
            },
            {
                path: 'employe',
                title: `${appName} - Employé `,
                component: Employe,
                children: [
                    {
                        path: '',pathMatch: 'full', redirectTo: 'employeListe'
                    },
                    {
                        path: 'employeSave', 
                        title: `${appName} - Ajouter un employé`, component: EmployeSave
                    },
                    {
                        path: 'employeListe', 
                        title: `${appName} - Liste employé`, component: EmployeListe
                    }
                ]
            },
            {
                path: 'congeObligatoire',
                title: `${appName} - Congé obligatoire `,
                component: CongeObli,
                children: [
                    {
                        path: '',pathMatch: 'full', redirectTo: 'congeObliListe'
                    },
                    {
                        path: 'congeObliSave', 
                        title: `${appName} - Ajouter un congé obligatoire`, component: CongeObliSave
                    },
                    {
                        path: 'congeObliListe', 
                        title: `${appName} - Liste congé obligatoire`, component: CongeObliListe
                    }

                ]
            },
            {
                path: 'conge',
                title: `${appName} - Congé `,
                component: Conge,
                children: [
               
                    {
                        path: '',pathMatch: 'full', redirectTo: 'congeListe'
                    },
                    {
                        path: 'congeListe', 
                        title: `${appName} - Liste congé`, component: CongeListe
                    },
                    
                    { path: 'congeSave', 
                        title: `${appName} - Ajouter un congé`, component: CongeSave
                    }
                ]
            },
            {
                path: 'configuration',
                title: `${appName} - configuration`,
                component: Configuration
            },
        ]
    },
// dans les children du dashboard
    {path :'**', redirectTo: ''}
];
