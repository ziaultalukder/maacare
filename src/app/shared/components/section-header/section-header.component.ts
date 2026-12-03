import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-section-header',
  standalone: true,
  imports: [],
  templateUrl: './section-header.component.html',
  styleUrls: ['./section-header.component.scss'],
})
export class SectionHeaderComponent {
  title = input.required<string>();
  subtitle = input<string>('');
  actionText = input<string>('');
  actionClick = output<void>();

  onActionClick(): void {
    this.actionClick.emit();
  }
}