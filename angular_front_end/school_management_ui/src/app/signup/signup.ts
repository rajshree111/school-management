import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { RouterModule } from '@angular/router';
import { AuthService } from "../auth/auth.service";


@Component({ 
  selector: 'app-signup', 
  standalone: true,
  imports: [FormsModule,RouterModule],
  templateUrl: './signup.html'
 })
export class SignupComponent {
  form = { name: '', email: '', password: '' };

  constructor(private auth: AuthService, private router: Router) {}

  signup() {
    this.auth.signup(this.form).subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => alert('Signup failed')
    });
  }
}

