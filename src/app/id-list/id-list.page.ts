import { Component, OnInit } from '@angular/core';
import { AlertController, IonicModule, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IdDetailsPage } from '../id-details/id-details.page';
import { addIcons } from 'ionicons';
import {
  appsOutline,
  checkmarkCircleOutline,
  timeOutline,
  calendarOutline,
  chevronForwardOutline,
  documentOutline,
  closeCircle,
  alertCircle,
  checkmarkCircle,
  personCircleOutline,
  arrowBackOutline,
  createOutline,
  trashOutline,
} from 'ionicons/icons';

interface IdItem {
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
  selector: 'app-id-list',
  templateUrl: './id-list.page.html',
  styleUrls: ['./id-list.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class IdListPage implements OnInit {
  private readonly savedIdsKey = 'idtracker_saved_ids';
  private readonly deletedDefaultIdsKey = 'idtracker_deleted_default_ids';

  searchTerm: string = '';
  activeFilter: string = 'all';

  private readonly defaultIds: IdItem[] = [
    {
      type: "Driver's License",
      number: 'DL-2024-12345',
      expire: 'Sep 30, 2027',
      imageUrl: '../../assets/id.png',
      icon: 'car-outline',
      isExpiringSoon: false,
      isExpired: false,
      holderName: 'Jelbert Forrot',
      dateOfBirth: '1990-05-15',
      issueDate: '2020-12-15',
    },
    {
      type: 'National ID',
      number: 'NID-987654321',
      expire: 'July 20, 2027',
      imageUrl: '../../assets/id.png',
      icon: 'card-outline',
      isExpiringSoon: true,
      isExpired: false,
      holderName: 'Jelbert Forrot',
      dateOfBirth: '1990-05-15',
      issueDate: '2021-05-20',
    },
    {
      type: 'Student ID',
      number: 'STU-2023-789',
      expire: 'Nov 4, 2027',
      imageUrl: '../../assets/id.png',
      icon: 'school-outline',
      isExpiringSoon: false,
      isExpired: false,
      holderName: 'Jelbert Forrot',
      dateOfBirth: '1990-05-15',
      issueDate: '2023-08-30',
    },
    {
      type: 'Passport',
      number: 'PP-USA-2020',
      expire: 'Dec 7, 2025',
      imageUrl: '../../assets/id.png',
      icon: 'airplane-outline',
      isExpiringSoon: true,
      isExpired: false,
      holderName: 'Jelbert Forrot',
      dateOfBirth: '1990-05-15',
      issueDate: '2014-03-01',
    },
  ];

  ids: IdItem[] = [];
  filteredIds: IdItem[] = [];

  constructor(
    private alertCtrl: AlertController,
    private modalCtrl: ModalController,
    private router: Router
  ) {
    addIcons({
      appsOutline,
      checkmarkCircleOutline,
      timeOutline,
      calendarOutline,
      chevronForwardOutline,
      documentOutline,
      closeCircle,
      alertCircle,
      checkmarkCircle,
      personCircleOutline,
      arrowBackOutline,
      createOutline,
      trashOutline,
    });
  }

  ngOnInit() {
    this.loadIds();
  }

  ionViewWillEnter() {
    this.loadIds();
  }

  setFilter(filter: string) {
    this.activeFilter = filter;
    this.filterIds();
  }

  openProfile() {
    this.router.navigateByUrl('/settings');
  }

  filterIds() {
    let filtered = [...this.ids];

    // Apply category filter
    switch (this.activeFilter) {
      case 'active':
        filtered = filtered.filter((id) => !id.isExpired);
        break;
      case 'expiring':
        filtered = filtered.filter((id) => id.isExpiringSoon && !id.isExpired);
        break;
    }

    // Apply search filter
    if (this.searchTerm && this.searchTerm.trim() !== '') {
      const term = this.searchTerm.toLowerCase().trim();
      filtered = filtered.filter(
        (id) =>
          id.type.toLowerCase().includes(term) ||
          id.number.toLowerCase().includes(term) ||
          id.holderName.toLowerCase().includes(term)
      );
    }

    this.filteredIds = filtered;
  }

  formatExpiryDate(expire: string): string {
    const expiryDate = this.parseExpiryDate(expire);

    if (!expiryDate) {
      return expire || 'Not set';
    }

    return expiryDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }

  getExpiryYear(expire: string): number | null {
    return this.parseExpiryDate(expire)?.getFullYear() ?? null;
  }

  private loadIds() {
    const deletedDefaultIds = this.getDeletedDefaultIds();
    const visibleDefaultIds = this.defaultIds.filter(
      (id) => !deletedDefaultIds.includes(id.number)
    );

    this.ids = [...this.getSavedIds(), ...visibleDefaultIds].map((id) =>
      this.withExpiryStatus(id)
    );
    this.filterIds();
  }

  private getSavedIds(): IdItem[] {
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

  private getDeletedDefaultIds(): string[] {
    const deletedIds = localStorage.getItem(this.deletedDefaultIdsKey);

    if (!deletedIds) {
      return [];
    }

    try {
      return JSON.parse(deletedIds);
    } catch {
      return [];
    }
  }

  private saveIds(ids: IdItem[]) {
    localStorage.setItem(this.savedIdsKey, JSON.stringify(ids));
  }

  private saveDeletedDefaultIds(ids: string[]) {
    localStorage.setItem(this.deletedDefaultIdsKey, JSON.stringify(ids));
  }

  private isDefaultId(id: IdItem): boolean {
    return this.defaultIds.some((defaultId) => defaultId.number === id.number);
  }

  async editId(id: IdItem, event?: Event) {
    event?.stopPropagation();

    const alert = await this.alertCtrl.create({
      header: 'Edit ID',
      inputs: [
        {
          name: 'type',
          type: 'text',
          placeholder: 'ID Type',
          value: id.type,
        },
        {
          name: 'holderName',
          type: 'text',
          placeholder: 'Full Name',
          value: id.holderName,
        },
        {
          name: 'number',
          type: 'text',
          placeholder: 'ID Number',
          value: id.number,
        },
        {
          name: 'expire',
          type: 'text',
          placeholder: 'Expiry Date (optional)',
          value: id.expire,
        },
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Save',
          handler: (data) => this.updateId(id, data),
        },
      ],
    });

    await alert.present();
  }

  async deleteId(id: IdItem, event?: Event) {
    event?.stopPropagation();

    const alert = await this.alertCtrl.create({
      header: 'Delete ID',
      message: 'Are you sure you want to delete this ID?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Delete',
          role: 'destructive',
          handler: () => this.removeId(id),
        },
      ],
    });

    await alert.present();
  }

  private updateId(originalId: IdItem, data: Partial<IdItem>) {
    const type = data.type?.trim() || '';
    const holderName = data.holderName?.trim();
    const number = data.number?.trim();
    const expire = this.isSchoolIdType(type) ? '' : data.expire?.trim() || '';

    if (!type || !holderName || !number) {
      alert('Please complete the ID type, name, and ID number');
      return false;
    }

    const updatedId: IdItem = {
      ...originalId,
      type,
      holderName,
      number,
      expire,
    };
    const updatedIdWithStatus = this.withExpiryStatus(updatedId);
    const savedIds = this.getSavedIds();
    const savedIndex = savedIds.findIndex((id) => id.number === originalId.number);

    if (savedIndex >= 0) {
      savedIds[savedIndex] = updatedIdWithStatus;
    } else {
      savedIds.unshift(updatedIdWithStatus);
      this.hideDefaultId(originalId.number);
    }

    this.saveIds(savedIds);
    this.loadIds();
    alert('ID Updated Successfully');
    return true;
  }

  private removeId(idToDelete: IdItem) {
    const savedIds = this.getSavedIds().filter(
      (id) => id.number !== idToDelete.number
    );
    this.saveIds(savedIds);

    if (this.isDefaultId(idToDelete)) {
      this.hideDefaultId(idToDelete.number);
    }

    this.loadIds();
    alert('ID Deleted Successfully');
  }

  private hideDefaultId(idNumber: string) {
    const deletedDefaultIds = this.getDeletedDefaultIds();

    if (!deletedDefaultIds.includes(idNumber)) {
      deletedDefaultIds.push(idNumber);
      this.saveDeletedDefaultIds(deletedDefaultIds);
    }
  }

  private withExpiryStatus(id: IdItem): IdItem {
    const expiryDate = this.parseExpiryDate(id.expire);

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

  private parseExpiryDate(expire: string): Date | null {
    if (!expire) {
      return null;
    }

    const expiryDate = new Date(expire);

    if (Number.isNaN(expiryDate.getTime())) {
      return null;
    }

    return expiryDate;
  }

  private isSchoolIdType(idType: string): boolean {
    const normalizedIdType = idType.trim().toLowerCase();

    return [
      'student-id',
      'student id',
      'school-id',
      'school id',
      'school',
    ].includes(normalizedIdType);
  }

  async openDetails(id: IdItem) {
    // Convert to IdCard format for the modal
    const idData = {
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

    const modal = await this.modalCtrl.create({
      component: IdDetailsPage,
      componentProps: {
        idData: idData,
      },
      cssClass: 'id-details-modal',
      presentingElement: document.querySelector('ion-app') || undefined,
    });

    await modal.present();
    const { data } = await modal.onDidDismiss();

    if (data?.action === 'edit') {
      await this.editId(id);
    }

    if (data?.action === 'delete') {
      this.removeId(id);
    }

    console.log('Opening details for:', id.type);
  }
}
