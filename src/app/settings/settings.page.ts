import { Component } from '@angular/core';
import { AlertController, IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import {
  personOutline,
  lockClosedOutline,
  notificationsOutline,
  globeOutline,
  carOutline,
  schoolOutline,
  createOutline,
  callOutline,
  settingsOutline,
  walletOutline,
  chevronForwardOutline,
  shieldOutline,
  informationCircleOutline,
  analyticsOutline,
  timeOutline,
  syncOutline,
  logOutOutline,
  arrowBackOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class SettingsPage {
  private readonly profileKey = 'idtracker_profile';

  notificationsOn = true;
  profile = {
    name: 'Jelbert Forrot',
    email: 'jelbert.forrot@email.com',
    phone: '0912 345 6789',
  };

  constructor(private router: Router, private alertCtrl: AlertController) {
    addIcons({
      personOutline,
      lockClosedOutline,
      notificationsOutline,
      globeOutline,
      carOutline,
      schoolOutline,
      createOutline,
      callOutline,
      settingsOutline,
      walletOutline,
      chevronForwardOutline,
      shieldOutline,
      informationCircleOutline,
      analyticsOutline,
      timeOutline,
      syncOutline,
      logOutOutline,
      arrowBackOutline,
    });

    this.loadProfile();
  }

  toggleNotifications() {
    this.notificationsOn = !this.notificationsOn;
    console.log('Notifications:', this.notificationsOn ? 'On' : 'Off');
  }

  async editProfile() {
    const alert = await this.alertCtrl.create({
      header: 'Edit Profile',
      inputs: [
        {
          name: 'name',
          type: 'text',
          placeholder: 'Full Name',
          value: this.profile.name,
        },
        {
          name: 'email',
          type: 'email',
          placeholder: 'Email Address',
          value: this.profile.email,
        },
        {
          name: 'phone',
          type: 'tel',
          placeholder: 'Phone Number',
          value: this.profile.phone,
        },
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Save',
          handler: (data) => this.saveProfile(data),
        },
      ],
    });

    await alert.present();
  }

  viewAllIds() {
    this.router.navigateByUrl('/id-list');
  }

  changePassword() {
    console.log('Change Password clicked');
    // Navigate to change password page
    // this.router.navigateByUrl('/change-password');
  }

  viewId(idType: string) {
    console.log('View ID:', idType);
    // Navigate to ID details or open modal
  }

  goToPrivacy() {
    console.log('Privacy Policy clicked');
  }

  goToAbout() {
    console.log('About clicked');
  }

  logout() {
    this.router.navigateByUrl('/login');
  }

  private loadProfile() {
    const savedProfile = localStorage.getItem(this.profileKey);

    if (!savedProfile) {
      return;
    }

    try {
      this.profile = {
        ...this.profile,
        ...JSON.parse(savedProfile),
      };
    } catch {
      localStorage.removeItem(this.profileKey);
    }
  }

  private saveProfile(data: Partial<typeof this.profile>) {
    const name = data.name?.trim();
    const email = data.email?.trim();
    const phone = data.phone?.trim();

    if (!name || !email || !phone) {
      alert('Please complete all profile details');
      return false;
    }

    this.profile = { name, email, phone };
    localStorage.setItem(this.profileKey, JSON.stringify(this.profile));
    alert('Profile Updated Successfully');
    return true;
  }
}
