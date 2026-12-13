import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../shareds/services/auth';
import { Footer } from '../../components/footer/footer';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, Footer],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  ngOnInit(): void {
    // при любом изменении в форме сбрасываем ошибку сервера
    this.loginForm.valueChanges.subscribe(() => {
      this.errorMessage.set(null);
    });
  }

  isLoading = signal(false);
  errorMessage = signal<string | null>(null);
  submitted = false;
  showPassword = false;

  onPasswordInput(): void {
    // если поле пустое, принудительно скрываем пароль
    if (!this.loginForm.get('password')?.value) {
      this.showPassword = false;
    }
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  onSubmit(): void {
    this.submitted = true;
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);

    const credentials = {
      email: this.loginForm.value.email!,
      password: this.loginForm.value.password!,
    };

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
          this.errorMessage.set('Неверный email или пароль');
        }
      },
    });
  }
}
