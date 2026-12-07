import { Component } from '@angular/core';
import { IonContent } from '@ionic/angular';
import { MaacareCardComponent } from '../shared/components/maacare-card/maacare-card.component';
import { SectionHeaderComponent } from '../shared/components/section-header/section-header.component';
import { StatusBadgeComponent } from '../shared/components/status-badge/status-badge.component';
import { CheckupReminderService, CheckupAppointment } from '../core/services/checkup-reminder.service';
import { HealthReminderService, HealthReminder } from '../core/services/health-reminder.service';

import {
  PregnancyCalculatorService,
  PregnancyResult
} from '../core/services/pregnancy-calculator.service';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonContent,
    MaacareCardComponent,
    SectionHeaderComponent,
    StatusBadgeComponent
  ],
})
export class HomePage {

  appointment: CheckupAppointment | null = null;
  healthReminders: HealthReminder[] = [];

  appointmentDate = '';
  doctorName = '';
  appointmentNotes = '';

  daysUntilCheckup: number | null = null;

  checkupMessage = '';

  pregnancy: PregnancyResult | null = null;
  motherName = '';

  babyDevelopment = {
    title: 'Early Development',
    description: 'Your baby is growing rapidly. Facial features are becoming more defined, and tiny arms and legs are developing.',
    highlight: 'Important early development stage'
  };

  dailyTips: string[] = [
    'Drink water regularly throughout the day to stay hydrated.',
    'Eat a variety of fruits, vegetables and protein-rich foods.',
    'Take prenatal vitamins only as advised by your healthcare provider.',
    'Try gentle physical activity if your doctor says it is safe.',
    'Get enough rest and maintain a regular sleep routine.',
    'Attend your scheduled antenatal checkups.',
    'Avoid smoking and alcohol during pregnancy.'
  ];

  dailyTip = '';

  constructor(
    private pregnancyCalculator: PregnancyCalculatorService,
    private checkupService: CheckupReminderService,
    private healthReminderService: HealthReminderService
  ) {
    this.loadPregnancyData();
    this.loadBabyDevelopment();
    this.loadDailyTip();
    this.loadHealthReminders();
  }

  loadHealthReminders(): void {
    this.healthReminders = this.healthReminderService.getReminders();
  }

  onHealthReminderChange(id: string, completed: boolean): void {
    this.healthReminders =
      this.healthReminderService.toggleReminder(id, completed);
  }

  get completedReminderCount(): number {
    return this.healthReminders.filter(item => item.completed).length;
  }


  loadCheckup(): void {
    this.appointment = this.checkupService.getAppointment();

    if (!this.appointment) {
      this.daysUntilCheckup = null;
      return;
    }

    this.appointmentDate = this.appointment.date;
    this.doctorName = this.appointment.doctorName;
    this.appointmentNotes = this.appointment.notes;

    this.daysUntilCheckup =
      this.checkupService.getDaysRemaining(this.appointment.date);
  }

  saveCheckup(): void {
    if (!this.appointmentDate || !this.doctorName.trim()) {
      this.checkupMessage = 'Please enter appointment date and doctor name.';
      return;
    }

    const days = this.checkupService.getDaysRemaining(this.appointmentDate);

    if (days === null || days < 0) {
      this.checkupMessage = 'Please select today or a future date.';
      return;
    }

    const appointment: CheckupAppointment = {
      date: this.appointmentDate,
      doctorName: this.doctorName.trim(),
      notes: this.appointmentNotes.trim()
    };

    this.checkupService.saveAppointment(appointment);

    this.checkupMessage = 'Appointment saved successfully.';
    this.loadCheckup();
  }

  deleteCheckup(): void {
    this.checkupService.deleteAppointment();

    this.appointment = null;
    this.appointmentDate = '';
    this.doctorName = '';
    this.appointmentNotes = '';
    this.daysUntilCheckup = null;
    this.checkupMessage = 'Appointment removed.';
  }

  getCheckupDateLabel(): string {
    if (!this.appointmentDate) return '';

    return new Date(
      this.appointmentDate + 'T00:00:00'
    ).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }


  loadPregnancyData(): void {

    const savedProfile = localStorage.getItem('maacare_profile');

    if (!savedProfile) {
      this.pregnancy = null;
      this.loadBabyDevelopment();
      return;
    }

    if (!savedProfile) {
      return;
    }

    try {

      const profile = JSON.parse(savedProfile);

      this.motherName = profile.motherName ?? '';

      this.pregnancy = this.pregnancyCalculator.calculate(
        profile.lmpDate,
        profile.doctorEdd ?? ''
      );

    } catch {

      this.pregnancy = null;

    }
  }

  loadDailyTip(): void {

    const today = new Date();

    const startOfYear = new Date(today.getFullYear(), 0, 0);

    const dayOfYear = Math.floor(
      (today.getTime() - startOfYear.getTime()) / 86400000
    );

    const tipIndex = dayOfYear % this.dailyTips.length;

    this.dailyTip = this.dailyTips[tipIndex];
  }

  onSeeAll(): void {
    console.log('See All clicked');
  }


  getPregnancyWeekLabel(): string {
    if (!this.pregnancy) return 'Pregnancy information unavailable';

    return `Week ${this.pregnancy.weeks}, Day ${this.pregnancy.days}`;
  }

  getDueDateLabel(): string {
    if (!this.pregnancy) return '--';

    return new Date(
      this.pregnancy.dueDate + 'T00:00:00'
    ).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }

  loadBabyDevelopment(): void {

    const week = this.pregnancy?.weeks ?? 0;

    if (week <= 4) {
      this.babyDevelopment = {
        title: 'Early Pregnancy',
        description: 'The earliest stages of development are beginning. The foundations for your baby’s organs and body systems are forming.',
        highlight: 'Early development'
      };
    }

    else if (week <= 8) {
      this.babyDevelopment = {
        title: 'Embryonic Development',
        description: 'Your baby’s major body structures are beginning to form, including the early development of the brain, heart, arms and legs.',
        highlight: 'Major structures are forming'
      };
    }

    else if (week <= 12) {
      this.babyDevelopment = {
        title: 'Early Baby Development',
        description: 'Facial features are becoming more defined, and tiny arms and legs are developing. Your baby is growing rapidly.',
        highlight: 'Important early development stage'
      };
    }

    else if (week <= 16) {
      this.babyDevelopment = {
        title: 'Growing and Developing',
        description: 'Your baby’s bones are becoming stronger, facial features are developing, and body movements are increasing.',
        highlight: 'Body development continues'
      };
    }

    else if (week <= 20) {
      this.babyDevelopment = {
        title: 'Active Baby',
        description: 'Your baby is moving more, and hearing development is progressing. Some mothers may begin to feel movements.',
        highlight: 'You may start feeling movement'
      };
    }

    else if (week <= 24) {
      this.babyDevelopment = {
        title: 'Growing Stronger',
        description: 'Your baby’s body continues to develop, and the lungs and other organs are maturing.',
        highlight: 'Important organ development'
      };
    }

    else if (week <= 28) {
      this.babyDevelopment = {
        title: 'Baby Is Becoming More Active',
        description: 'Your baby is growing, responding to sounds and continuing important brain and lung development.',
        highlight: 'Brain development continues'
      };
    }

    else if (week <= 32) {
      this.babyDevelopment = {
        title: 'Third Trimester Growth',
        description: 'Your baby is gaining weight, and the brain, lungs and other organs continue to mature.',
        highlight: 'Rapid growth period'
      };
    }

    else if (week <= 36) {
      this.babyDevelopment = {
        title: 'Getting Ready',
        description: 'Your baby is gaining more weight and continuing to prepare for life outside the womb.',
        highlight: 'Preparing for birth'
      };
    }

    else {
      this.babyDevelopment = {
        title: 'Almost Time to Meet',
        description: 'Your baby is approaching full term. Keep attending your antenatal appointments and follow your healthcare provider’s advice.',
        highlight: 'Final stage of pregnancy'
      };
    }
  }

}
