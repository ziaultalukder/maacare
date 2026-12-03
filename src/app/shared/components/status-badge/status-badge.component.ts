import { Component, input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [],
  templateUrl: './status-badge.component.html',
  styleUrls: ['./status-badge.component.scss'],
})
export class StatusBadgeComponent {
  text = input.required<string>();

  variant = input<
    'success' | 'warning' | 'danger' | 'info' | 'pink'
  >('pink');
}