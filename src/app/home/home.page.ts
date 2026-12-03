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

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonFooter,
    MaacareCardComponent,
    SectionHeaderComponent,
    StatusBadgeComponent
],
})
export class HomePage {

  onSeeAll(){
    console.log('See All clicked')
  }
}