import { Component } from "@angular/core";
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AuthService } from "../auth/auth.service";
import { Router } from "@angular/router";
import { RouterModule } from '@angular/router';

@Component({ 
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.html' 
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    this.authService.loginWithEmail({ email: this.email, password: this.password })
      .subscribe({
        next: (res: any) => {
          this.authService.storeToken(res.token);
          this.router.navigate(['/admin']);
        },
        error: err => alert('Login failed')
      });
  }

  oauthLogin(provider: 'google' | 'facebook') {
    this.authService.loginWithOAuth(provider);
  }
}
