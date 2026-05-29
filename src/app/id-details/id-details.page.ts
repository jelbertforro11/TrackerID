import { Component, Input, OnInit } from '@angular/core';
import { IonicModule, ModalController, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  createOutline,
  trashOutline,
  personOutline,
  calendarOutline,
  documentTextOutline,
  downloadOutline,
  calendarClearOutline,
  alertCircle,
  checkmarkCircle,
} from 'ionicons/icons';

interface IdCard {
  id: string;
  name: string;
  number: string;
  expiryDate: string;
  imageUrl?: string;
  icon: string;
  isExpiringSoon: boolean;
  isExpired: boolean;
  holderName: string;
  dateOfBirth: string;
  issueDate: string;
}

@Component({
  selector: 'app-id-details',
  templateUrl: './id-details.page.html',
  styleUrls: ['./id-details.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule],
})
export class IdDetailsPage implements OnInit {
  @Input() idData!: IdCard;

  constructor(
    private modalCtrl: ModalController,
    private alertCtrl: AlertController
  ) {
    addIcons({
      arrowBackOutline,
      createOutline,
      trashOutline,
      personOutline,
      calendarOutline,
      documentTextOutline,
      downloadOutline,
      calendarClearOutline,
      alertCircle,
      checkmarkCircle,
    });
  }

  ngOnInit() {
    console.log('ID Data received:', this.idData);
  }

  dismissModal() {
    this.modalCtrl.dismiss();
  }

  editId() {
    this.modalCtrl.dismiss({
      action: 'edit',
      id: this.idData.id,
    });
  }

  async deleteId() {
    const alert = await this.alertCtrl.create({
      header: 'Delete ID',
      message:
        'Are you sure you want to delete this ID? This action cannot be undone.',
      cssClass: 'pill-alert',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'alert-cancel-btn',
        },
        {
          text: 'Delete',
          role: 'destructive',
          cssClass: 'alert-delete-btn',
          handler: () => {
            this.modalCtrl.dismiss({
              action: 'delete',
              id: this.idData.id,
            });
          },
        },
      ],
    });

    await alert.present();
  }
}
