
import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, TranslatePipe],
})
export class LoginComponent {
  private authService = inject(AuthService);
  private translationService = inject(TranslationService);

  email = signal('admin@petshop.com');
  password = signal('password');
  errorMessage = signal('');

  onSubmit(): void {
    const success = this.authService.login(this.email(), this.password());
    if (!success) {
      this.errorMessage.set(this.translationService.translate('login.invalidCredentialsError'));
    } else {
      this.errorMessage.set('');
    }
  }
}
