import { Component, input } from '@angular/core';
import { IonCard, IonCardContent } from '@ionic/angular';

@Component({
  selector: 'app-maacare-card',
  standalone: true,
  imports: [IonCard, IonCardContent],
  templateUrl: './maacare-card.component.html',
  styleUrls: ['./maacare-card.component.scss'],
})
export class MaacareCardComponent {
  title = input<string>('');
  subtitle = input<string>('');
  variant = input<'default' | 'soft-pink' | 'soft-mint'>('default');
}