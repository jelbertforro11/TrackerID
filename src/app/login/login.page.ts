import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import {
  mailOutline,
  lockClosedOutline,
  eyeOutline,
  eyeOffOutline,
  logInOutline,
  fingerPrintOutline,
  logoGoogle,
  logoApple,
  logoFacebook,
} from 'ionicons/icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule],
})
export class LoginPage {
  private readonly rememberedEmailKey = 'idtracker_remembered_email';
  private readonly socialProviderKey = 'idtracker_social_provider';

  email: string = '';
  password: string = '';
  showPassword: boolean = false;
  rememberMe: boolean = false;

  constructor(private router: Router) {
    // Register icons
    addIcons({
      mailOutline,
      lockClosedOutline,
      eyeOutline,
      eyeOffOutline,
      logInOutline,
      fingerPrintOutline,
      logoGoogle,
      logoApple,
      logoFacebook,
    });

    const rememberedEmail = localStorage.getItem(this.rememberedEmailKey);
    if (rememberedEmail) {
      this.email = rememberedEmail;
      this.rememberMe = true;
    }
  }

  signIn() {
    if (this.email && this.password) {
      this.updateRememberedEmail();
      // Add loading state or animation here
      this.router.navigateByUrl('/home');
    } else {
      this.presentAlert();
    }
  }

  goToRegister() {
    this.router.navigateByUrl('/register');
  }

  goToForgotPassword() {
    this.router.navigateByUrl('/forgot-password');
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  signInWithGoogle() {
    this.signInWithSocialProvider('Google');
  }

  signInWithApple() {
    this.signInWithSocialProvider('Apple');
  }

  signInWithFacebook() {
    this.signInWithSocialProvider('Facebook');
  }

  onRememberMeChange() {
    this.updateRememberedEmail();
  }

  private signInWithSocialProvider(provider: string) {
    localStorage.setItem(this.socialProviderKey, provider);
    this.router.navigateByUrl('/home');
  }

  private updateRememberedEmail() {
    const email = this.email.trim();

    if (this.rememberMe && email) {
      localStorage.setItem(this.rememberedEmailKey, email);
      return;
    }

    localStorage.removeItem(this.rememberedEmailKey);
  }

  private presentAlert() {
    alert('Please enter email and password');
  }
}
