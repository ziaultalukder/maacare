import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { chevronBackOutline, chevronForwardOutline, leafOutline, heartOutline } from 'ionicons/icons';
import { BabyDevelopmentService, BabyDevelopment, BabyGrowthInfo, BabyMilestone } from '../core/services/baby-development.service';
import { PregnancyCalculatorService } from '../core/services/pregnancy-calculator.service';

@Component({
  selector: 'app-baby',
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonIcon
  ],
  templateUrl: './baby.page.html',
  styleUrls: ['./baby.page.scss']
})
export class BabyPage implements OnInit {

  currentWeek = 1;
  currentDay = 0;

  development: BabyDevelopment | null = null;
  growthInfo: BabyGrowthInfo | null = null;
  importantMilestones: BabyMilestone[] = [];

  constructor(
    private developmentService: BabyDevelopmentService,
    private pregnancyCalculator: PregnancyCalculatorService
  ) {
    addIcons({
      chevronBackOutline,
      chevronForwardOutline,
      leafOutline,
      heartOutline
    });
  }

  ngOnInit(): void {
    this.loadCurrentPregnancy();
  }

  loadCurrentPregnancy(): void {
    const savedProfile = localStorage.getItem('maacare_profile');

    if (!savedProfile) {
      this.updateDevelopment();
      return;
    }

    try {
      const profile = JSON.parse(savedProfile);

      const result = this.pregnancyCalculator.calculate(
        profile.lmpDate,
        profile.doctorEdd ?? ''
      );

      if (result) {
        this.currentWeek = Math.min(
          40,
          Math.max(1, result.weeks || 1)
        );

        this.currentDay = result.days;
      }

    } catch {
      console.error('Unable to load pregnancy profile.');
    }

    this.updateDevelopment();
  }

  updateDevelopment(): void {
    this.development =
      this.developmentService.getDevelopment(this.currentWeek);

    this.growthInfo =
      this.developmentService.getGrowthInfo(this.currentWeek);

    this.importantMilestones =
      this.developmentService.getImportantMilestones(this.currentWeek);
  }

  previousWeek(): void {
    if (this.currentWeek > 1) {
      this.currentWeek--;
      this.currentDay = 0;
      this.updateDevelopment();
    }
  }

  nextWeek(): void {
    if (this.currentWeek < 40) {
      this.currentWeek++;
      this.currentDay = 0;
      this.updateDevelopment();
    }
  }

  get weekProgress(): number {
    return Math.round(
      ((this.currentWeek - 1) / 40) * 100
    );
  }
}
