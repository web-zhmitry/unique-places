import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { form, FormField, required, email, minLength, submit } from '@angular/forms/signals';
import { AuthService } from '../../shareds/services/auth';
import { Footer } from '../../components/footer/footer';

@Component({
  selector: 'app-login',
  imports: [FormField, Footer],
  templateUrl: './login.html',
  styleUrl: './login.css',
})

export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);

  isLoading = signal(false);
  errorMessage = signal<string | null>(null);
  showPassword = false;
  submitted = false;

  model = signal({ email: '', password: '' });

  loginForm = form(this.model, (path) => {
    required(path.email);
    email(path.email);
    required(path.password);
    minLength(path.password, 8);
  });

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  onPasswordInput(): void {
    if (!this.model().password) {
      this.showPassword = false;
    }
  }

  onSubmit(): void {
    this.submitted = true;

    submit(this.loginForm, async () => {
      this.isLoading.set(true);
      this.errorMessage.set(null);

      const credentials = this.model();

      this.authService.login(credentials).subscribe({
        next: () => {
          this.isLoading.set(false);
          this.router.navigate(['/places']);
        },
        error: (err) => {
          this.isLoading.set(false);
          if (err.status === 401) {
            this.errorMessage.set('Неверный email или пароль');
          } else {
            this.errorMessage.set('Произошла ошибка при входе. Попробуйте позже.');
          }
        },
      });
    });
  }
}
