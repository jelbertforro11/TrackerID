import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  checkmarkCircleOutline,
  fingerPrintOutline,
  mailOutline,
  refreshOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class ForgotPasswordPage {
  email: string = '';
  isSending: boolean = false;
  resetSent: boolean = false;

  constructor(private router: Router) {
    addIcons({
      arrowBackOutline,
      checkmarkCircleOutline,
      fingerPrintOutline,
      mailOutline,
      refreshOutline,
    });
  }

  sendResetLink() {
    const email = this.email.trim();

    if (!email) {
      alert('Please enter your email address');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address');
      return;
    }

    this.isSending = true;

    setTimeout(() => {
      this.email = email;
      this.isSending = false;
      this.resetSent = true;
    }, 700);
  }

  resendResetLink() {
    this.resetSent = false;
    this.sendResetLink();
  }

  goToLogin() {
    this.router.navigateByUrl('/login');
  }
}
