import { Component, OnInit } from '@angular/core';
import {
  IonicModule,
  MenuController,
  ModalController,
  AlertController,
} from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IdDetailsPage } from '../id-details/id-details.page';
import { addIcons } from 'ionicons';
import {
  sunnyOutline,
  walletOutline,
  shieldCheckmarkOutline,
  timeOutline,
  eyeOutline,
  calendarOutline,
  addCircleOutline,
  chevronForwardOutline,
  homeOutline,
  listOutline,
  settingsOutline,
  logOutOutline,
  fingerPrintOutline,
  notificationsOutline,
  diamondOutline,
  createOutline,
  alertCircle,
  closeCircle,
  carOutline,
  cardOutline,
  schoolOutline,
  airplaneOutline,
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

interface SavedId {
  type: string;
  number: string;
  expire: string;
  imageUrl?: string;
  icon: string;
  isExpiringSoon: boolean;
  isExpired: boolean;
  holderName: string;
  dateOfBirth: string;
  issueDate: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule],
})
export class HomePage implements OnInit {
  private readonly savedIdsKey = 'idtracker_saved_ids';

  private readonly defaultIdCards: IdCard[] = [
    {
      id: '1',
      name: "Driver's License",
      number: 'DL-2024-12345',
      expiryDate: '2025-12-15',
      imageUrl: '../../assets/id.png',
      icon: 'car-outline',
      isExpiringSoon: false,
      isExpired: false,
      holderName: 'Jelbert Forrot',
      dateOfBirth: '1990-05-15',
      issueDate: '2020-12-15',
    },
    {
      id: '2',
      name: 'National ID',
      number: 'NID-987654321',
      expiryDate: '2024-08-20',
      imageUrl: '../../assets/id.png',
      icon: 'card-outline',
      isExpiringSoon: true,
      isExpired: false,
      holderName: 'Jelbert Forrot',
      dateOfBirth: '1990-05-15',
      issueDate: '2021-05-20',
    },
    {
      id: '3',
      name: 'Student ID',
      number: 'STU-2023-789',
      expiryDate: '2024-03-30',
      imageUrl: '../../assets/id.png',
      icon: 'school-outline',
      isExpiringSoon: false,
      isExpired: true,
      holderName: 'Jelbert Forrot',
      dateOfBirth: '1990-05-15',
      issueDate: '2023-08-30',
    },
    {
      id: '4',
      name: 'Passport',
      number: 'PP-USA-2020',
      expiryDate: '2025-06-01',
      imageUrl: '../../assets/id.png',
      icon: 'airplane-outline',
      isExpiringSoon: true,
      isExpired: false,
      holderName: 'Jelbert Forrot',
      dateOfBirth: '1990-05-15',
      issueDate: '2014-03-01',
    },
  ];

  idCards: IdCard[] = [];
  filteredCards: IdCard[] = [];
  currentFilter: string = 'all';

  get activeCount() {
    return this.idCards.filter((id) => !id.isExpired && !id.isExpiringSoon)
      .length;
  }

  get expiringCount() {
    return this.idCards.filter((id) => id.isExpiringSoon && !id.isExpired)
      .length;
  }

  get notificationIds() {
    return this.idCards.filter((id) => id.isExpired || id.isExpiringSoon);
  }

  get notificationCount() {
    return this.notificationIds.length;
  }

  constructor(
    public menuCtrl: MenuController,
    private router: Router,
    private modalCtrl: ModalController,
    private alertCtrl: AlertController
  ) {
    addIcons({
      sunnyOutline,
      walletOutline,
      shieldCheckmarkOutline,
      timeOutline,
      eyeOutline,
      calendarOutline,
      addCircleOutline,
      chevronForwardOutline,
      homeOutline,
      listOutline,
      settingsOutline,
      logOutOutline,
      fingerPrintOutline,
      notificationsOutline,
      diamondOutline,
      createOutline,
      alertCircle,
      closeCircle,
      carOutline,
      cardOutline,
      schoolOutline,
      airplaneOutline,
    });
  }

  ngOnInit() {
    this.loadIdCards();
  }

  ionViewWillEnter() {
    this.loadIdCards();
  }

  // This is the key method for sidebar navigation
  navigateTo(path: string) {
    this.menuCtrl.close('mainMenu').then(() => {
      this.router.navigateByUrl(path);
    });
  }

  openAddNewId() {
    this.router.navigateByUrl('/add-new-id');
  }

  openProfile() {
    this.menuCtrl.close('mainMenu').finally(() => {
      this.router.navigateByUrl('/settings');
    });
  }

  viewAllIds() {
    this.router.navigateByUrl('/id-list');
  }

  filterCards(type: string) {
    this.currentFilter = type;

    switch (type) {
      case 'active':
        this.filteredCards = this.idCards.filter(
          (id) => !id.isExpired && !id.isExpiringSoon
        );
        break;
      case 'expiring':
        this.filteredCards = this.idCards.filter(
          (id) => id.isExpiringSoon && !id.isExpired
        );
        break;
      default:
        this.filteredCards = [...this.idCards];
        break;
    }
  }

  async openIdDetails(id: IdCard) {
    const modal = await this.modalCtrl.create({
      component: IdDetailsPage,
      componentProps: {
        idData: id,
      },
      cssClass: 'id-details-modal',
      presentingElement: document.querySelector('ion-app') || undefined,
    });

    await modal.present();

    const { data } = await modal.onWillDismiss();
    if (data?.action === 'edit') {
      this.editId(data.id);
    } else if (data?.action === 'delete') {
      this.confirmDeleteId(data.id);
    }
  }

  editId(id: string) {
    this.router.navigate(['/add-new-id', { id: id }]);
  }

  async confirmDeleteId(id: string) {
    const alert = await this.alertCtrl.create({
      header: 'Delete ID Card',
      message:
        'Are you sure you want to remove this ID? This action cannot be undone.',
      cssClass: 'pill-alert',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'alert-cancel-btn',
        },
        {
          text: 'Yes, Delete',
          role: 'destructive',
          cssClass: 'alert-delete-btn',
          handler: () => {
            this.idCards = this.idCards.filter((card) => card.id !== id);
            this.filterCards(this.currentFilter);
            this.presentDeleteToast();
          },
        },
      ],
    });

    await alert.present();
  }

  async presentDeleteToast() {
    const toast = await this.alertCtrl.create({
      header: 'Deleted Successfully',
      message: 'The ID card has been removed from your wallet.',
      buttons: ['OK'],
      cssClass: 'pill-toast',
    });

    await toast.present();
  }

  logout() {
    this.menuCtrl.close('mainMenu').then(() => {
      this.router.navigateByUrl('/login');
    });
  }

  async openNotifications() {
    const idsForNotification = this.notificationIds;

    if (idsForNotification.length === 0) {
      const alert = await this.alertCtrl.create({
        header: 'Notifications',
        message: 'No IDs are expired or expiring soon.',
        buttons: ['OK'],
      });

      await alert.present();
      return;
    }

    const message = idsForNotification
      .map((id) => {
        const status = id.isExpired ? 'Expired' : 'Expiring soon';
        return `<strong>${this.escapeHtml(id.name)}</strong><br>${status}: ${this.formatExpiryDate(
          id.expiryDate
        )}`;
      })
      .join('<br><br>');

    const alert = await this.alertCtrl.create({
      header: `${idsForNotification.length} ID Notification${
        idsForNotification.length === 1 ? '' : 's'
      }`,
      message,
      buttons: ['OK'],
    });

    await alert.present();
  }

  private loadIdCards() {
    const savedCards = this.getSavedIds().map((id) => this.savedIdToCard(id));
    this.idCards = [...savedCards, ...this.defaultIdCards].map((id) =>
      this.withExpiryStatus(id)
    );
    this.filterCards(this.currentFilter);
  }

  private getSavedIds(): SavedId[] {
    const savedIds = localStorage.getItem(this.savedIdsKey);

    if (!savedIds) {
      return [];
    }

    try {
      return JSON.parse(savedIds);
    } catch {
      return [];
    }
  }

  private savedIdToCard(id: SavedId): IdCard {
    return {
      id: id.number,
      name: id.type,
      number: id.number,
      expiryDate: id.expire,
      imageUrl: id.imageUrl,
      icon: id.icon,
      isExpiringSoon: id.isExpiringSoon,
      isExpired: id.isExpired,
      holderName: id.holderName,
      dateOfBirth: id.dateOfBirth,
      issueDate: id.issueDate,
    };
  }

  private withExpiryStatus(id: IdCard): IdCard {
    const expiryDate = this.parseExpiryDate(id.expiryDate);

    if (!expiryDate) {
      return {
        ...id,
        isExpired: false,
        isExpiringSoon: false,
      };
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    expiryDate.setHours(0, 0, 0, 0);

    const daysUntilExpiry =
      (expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);

    return {
      ...id,
      isExpired: daysUntilExpiry < 0,
      isExpiringSoon: daysUntilExpiry >= 0 && daysUntilExpiry <= 90,
    };
  }

  private parseExpiryDate(expiryDate: string): Date | null {
    if (!expiryDate) {
      return null;
    }

    const parsedDate = new Date(expiryDate);

    if (Number.isNaN(parsedDate.getTime())) {
      return null;
    }

    return parsedDate;
  }

  private formatExpiryDate(expiryDate: string): string {
    const parsedDate = this.parseExpiryDate(expiryDate);

    if (!parsedDate) {
      return expiryDate || 'Not set';
    }

    return parsedDate.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  }

  private escapeHtml(value: string): string {
    return value.replace(/[&<>"']/g, (character) => {
      const entities: Record<string, string> = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      };

      return entities[character];
    });
  }
}
