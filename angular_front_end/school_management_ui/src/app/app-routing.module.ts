import { Routes } from "@angular/router";
import { LoginComponent } from "./login/login";
import { SignupComponent } from "./signup/signup";

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
 // { path: 'admin', component: AdminDashboardComponent, canActivate: [AuthGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
