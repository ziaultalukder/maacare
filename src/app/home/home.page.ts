import { Component } from '@angular/core';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonFooter
} from '@ionic/angular';

import { MaacareCardComponent } from '../shared/components/maacare-card/maacare-card.component';
import { SectionHeaderComponent } from '../shared/components/section-header/section-header.component';
import { StatusBadgeComponent } from '../shared/components/status-badge/status-badge.component';
import { PregnancyCalculatorService, PregnancyResult } from '../core/services/pregnancy-calculator.service';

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

  pregnancy: PregnancyResult | null = null;
  motherName = '';

  constructor(
    private pregnancyCalculator: PregnancyCalculatorService
  ) {
    this.loadPregnancyData();
  }

  loadPregnancyData(): void {
    const savedProfile = localStorage.getItem('maacare_profile');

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

  onSeeAll(): void {
    console.log('See All clicked')
  }
}