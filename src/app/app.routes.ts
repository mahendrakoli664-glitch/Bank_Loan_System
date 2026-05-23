import { Routes } from '@angular/router';
import { Login } from './component/auth/login/login';
import { Register } from './component/auth/register/register';
import { Dashboard } from './component/dashboard/dashboard';
import { ApplyLon } from './component/apply-lon/apply-lon';
import { EmiCalculator } from './component/emi-calculator/emi-calculator';
import { Profile } from './component/profile/profile';
import { LoanStatus } from './component/loan-status/loan-status';

export const routes: Routes = [
    { path:'', redirectTo:'login', pathMatch:'full' },
    { path:'login', component:Login },
    { path:'register', component:Register },
    { path:'dashboard', component:Dashboard },
    { path:'apply-loan', component:ApplyLon },
    { path:'emi', component:EmiCalculator },
    { path:'profile', component:Profile },
    { path:'status', component:LoanStatus }
];
