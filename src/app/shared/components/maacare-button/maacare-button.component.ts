import { Component, input } from '@angular/core';
import { IonButton } from '@ionic/angular';

@Component({
  selector: 'app-maacare-button',
  standalone: true,
  imports: [IonButton],
  templateUrl: './maacare-button.component.html',
  styleUrls: ['./maacare-button.component.scss'],
})
export class MaacareButtonComponent {
  label = input.required<string>();
  variant = input<'primary' | 'secondary' | 'outline'>('primary');
  expand = input<'block' | 'full' | undefined>(undefined);
  disabled = input(false);
  type = input<'button' | 'submit' | 'reset'>('button');
}