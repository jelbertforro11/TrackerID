import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  cloudUploadOutline,
  imageOutline,
  saveOutline,
} from 'ionicons/icons';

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
  selector: 'app-add-new-id',
  templateUrl: './add-new-id.page.html',
  styleUrls: ['./add-new-id.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class AddNewIdPage {
  private readonly savedIdsKey = 'idtracker_saved_ids';

  idType: string = '';
  name: string = '';
  idNumber: string = '';
  expiryDate: string = '';
  imageUrl: string = '../../assets/id.png';
  selectedFileName: string = '';

  get isSchoolIdSelected(): boolean {
    return this.isSchoolIdType(this.idType);
  }

  constructor(private location: Location, private router: Router) {
    addIcons({
      arrowBackOutline,
      cloudUploadOutline,
      imageOutline,
      saveOutline,
    });
  }

  goBack() {
    if (window.history.length > 1) {
      this.location.back();
      return;
    }

    this.router.navigateByUrl('/home');
  }

  onPhotoSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      input.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      this.imageUrl = reader.result as string;
      this.selectedFileName = file.name;
    };
    reader.readAsDataURL(file);
  }

  saveId() {
    const idType = this.idType.trim();
    const name = this.name.trim();
    const idNumber = this.idNumber.trim();
    const expiryDate = this.isSchoolIdType(idType)
      ? ''
      : this.expiryDate.trim();

    if (!idType || !name || !idNumber) {
      alert('Please complete the ID type, name, and ID number');
      return;
    }

    const expiryStatus = this.getExpiryStatus(expiryDate);

    const savedIds = this.getSavedIds();
    savedIds.unshift({
      type: this.getIdTypeLabel(idType),
      number: idNumber,
      expire: expiryDate,
      imageUrl: this.imageUrl,
      icon: this.getIdIcon(idType),
      isExpiringSoon: expiryStatus.isExpiringSoon,
      isExpired: expiryStatus.isExpired,
      holderName: name,
      dateOfBirth: '',
      issueDate: new Date().toISOString(),
    });

    localStorage.setItem(this.savedIdsKey, JSON.stringify(savedIds));
    alert('ID Saved Successfully');
    this.router.navigateByUrl('/id-list');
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

  private getIdTypeLabel(idType: string): string {
    const normalizedIdType = idType.toLowerCase();
    const labels: Record<string, string> = {
      'drivers-license': "Driver's License",
      'driver license': "Driver's License",
      "driver's license": "Driver's License",
      'national-id': 'National ID',
      'national id': 'National ID',
      'student-id': 'Student ID',
      'student id': 'Student ID',
      'school-id': 'School ID',
      'school id': 'School ID',
      passport: 'Passport',
    };

    return labels[normalizedIdType] || idType;
  }

  private getIdIcon(idType: string): string {
    const normalizedIdType = idType.toLowerCase();
    const icons: Record<string, string> = {
      'drivers-license': 'car-outline',
      'driver license': 'car-outline',
      "driver's license": 'car-outline',
      'national-id': 'card-outline',
      'national id': 'card-outline',
      'student-id': 'school-outline',
      'student id': 'school-outline',
      'school-id': 'school-outline',
      'school id': 'school-outline',
      passport: 'airplane-outline',
    };

    return icons[normalizedIdType] || 'document-outline';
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

  private getExpiryStatus(expiryDate: string) {
    const expiry = new Date(expiryDate);

    if (Number.isNaN(expiry.getTime())) {
      return {
        isExpired: false,
        isExpiringSoon: false,
      };
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    expiry.setHours(0, 0, 0, 0);

    const daysUntilExpiry =
      (expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);

    return {
      isExpired: daysUntilExpiry < 0,
      isExpiringSoon: daysUntilExpiry >= 0 && daysUntilExpiry <= 90,
    };
  }
}

