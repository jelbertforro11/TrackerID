import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonContent,
  IonInput,
  IonButton,
  IonItem,
  IonIcon,
  IonCheckbox,
  IonLabel,
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import {
  mailOutline,
  lockClosedOutline,
  eyeOutline,
  eyeOffOutline,
  personOutline,
  personAddOutline,
  fingerPrintOutline,
  checkmarkCircle,
  ellipseOutline,
  logoGoogle,
  logoApple,
  logoFacebook,
} from 'ionicons/icons';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonInput,
    IonButton,
    IonItem,
    IonIcon,
    IonCheckbox,
    IonLabel,
    FormsModule,
    CommonModule,
  ],
})
export class RegisterPage {
  private readonly registeredUserKey = 'idtracker_registered_user';
  private readonly socialProviderKey = 'idtracker_social_provider';

  fullName: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;
  agreeToTerms: boolean = false;

  constructor(private router: Router) {
    // Register icons
    addIcons({
      mailOutline,
      lockClosedOutline,
      eyeOutline,
      eyeOffOutline,
      personOutline,
      personAddOutline,
      fingerPrintOutline,
      checkmarkCircle,
      ellipseOutline,
      logoGoogle,
      logoApple,
      logoFacebook,
    });
  }

  // Password validation getters
  get hasUpperCase(): boolean {
    return /[A-Z]/.test(this.password);
  }

  get hasNumber(): boolean {
    return /[0-9]/.test(this.password);
  }

  createAccount() {
    // Validate all fields
    if (
      !this.fullName ||
      !this.email ||
      !this.password ||
      !this.confirmPassword
    ) {
      alert('Please fill in all fields');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      alert('Please enter a valid email address');
      return;
    }

    // Validate password requirements
    if (this.password.length < 8) {
      alert('Password must be at least 8 characters long');
      return;
    }

    if (!this.hasUpperCase) {
      alert('Password must contain at least one uppercase letter');
      return;
    }

    if (!this.hasNumber) {
      alert('Password must contain at least one number');
      return;
    }

    // Check if passwords match
    if (this.password !== this.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    // Check if terms are agreed
    if (!this.agreeToTerms) {
      alert('Please agree to the Terms of Service and Privacy Policy');
      return;
    }

    localStorage.setItem(this.registeredUserKey, JSON.stringify({
      fullName: this.fullName,
      email: this.email,
    }));

    alert('Account Created Successfully');
    this.router.navigate(['/home']);
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  goToTerms() {
    alert(
      'Terms of Service: Use IDTracker responsibly and keep your account information accurate and secure.'
    );
  }

  goToPrivacy() {
    alert(
      'Privacy Policy: IDTracker stores your demo account details locally on this device.'
    );
  }

  signUpWithGoogle() {
    this.signUpWithSocialProvider('Google');
  }

  signUpWithApple() {
    this.signUpWithSocialProvider('Apple');
  }

  signUpWithFacebook() {
    this.signUpWithSocialProvider('Facebook');
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  private signUpWithSocialProvider(provider: string) {
    localStorage.setItem(this.socialProviderKey, provider);
    alert(`Signed up with ${provider}`);
    this.router.navigateByUrl('/home');
  }
}
