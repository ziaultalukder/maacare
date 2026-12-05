import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent,
  IonButton
} from '@ionic/angular';

@Component({
  selector: 'app-onboarding',
  standalone: true,
  templateUrl: './onboarding.page.html',
  styleUrls: ['./onboarding.page.scss'],
  imports: [
    FormsModule,
    IonContent,
    IonButton
  ]
})
export class OnboardingPage {

  motherName = '';
  lmpDate = '';
  today = this.getToday();
  doctorEdd = '';
  maxDoctorEdd = this.getMaxDoctorEdd();

  constructor(private router: Router) {
    this.loadProfile();
  }


  private getMaxDoctorEdd(): string {
    const date = new Date();

    date.setFullYear(date.getFullYear() + 1);

    return this.formatDate(date);
  }

  private getToday(): string {
    return this.formatDate(new Date());
  }

  private formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  private isValidDate(value: string): boolean {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return false;
    }

    const date = new Date(`${value}T00:00:00`);

    return !isNaN(date.getTime()) &&
      this.formatDate(date) === value;
  }

  private isValidDoctorEdd(): boolean {
    if (!this.doctorEdd) {
      return true; // Optional field
    }

    if (!this.isValidDate(this.doctorEdd)) {
      return false;
    }

    if (!this.isValidDate(this.lmpDate)) {
      return false;
    }

    const today = this.getToday();

    return (
      this.doctorEdd > this.lmpDate &&
      this.doctorEdd >= today &&
      this.doctorEdd <= this.maxDoctorEdd
    );
  }



  loadProfile(): void {
    const savedProfile = localStorage.getItem('maacare_profile');

    if (savedProfile) {
      try {
        const profile = JSON.parse(savedProfile);
        this.motherName = profile.motherName ?? '';
        this.lmpDate = profile.lmpDate ?? '';
        this.doctorEdd = profile.doctorEdd ?? '';
      } catch {
        localStorage.removeItem('maacare_profile');
      }
    }
  }

  saveProfile(): void {
    
    if (!this.motherName.trim() || !this.lmpDate) {
      return;
    }

    if (!this.isValidDate(this.lmpDate) || this.lmpDate > this.getToday()) {
      alert('Please enter a valid LMP date.');
      return;
    }

    if (!this.isValidDoctorEdd()) {
      alert('Please enter a valid Doctor-confirmed Due Date.');
      return;
    }

    const profile = {
      motherName: this.motherName.trim(),
      lmpDate: this.lmpDate,
      doctorEdd: this.doctorEdd
    };

    if (!profile.motherName || !profile.lmpDate) {
      return;
    }

    localStorage.setItem(
      'maacare_profile',
      JSON.stringify(profile)
    );

    this.router.navigateByUrl('/tabs/home');
  }
}