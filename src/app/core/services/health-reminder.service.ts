import { Injectable } from '@angular/core';

export interface HealthReminder {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class HealthReminderService {

  private readonly reminders: Omit<HealthReminder, 'completed'>[] = [
    {
      id: 'water',
      title: 'Stay hydrated',
      description: 'Drink water regularly throughout the day.'
    },
    {
      id: 'nutrition',
      title: 'Eat balanced meals',
      description: 'Include fruits, vegetables and protein-rich foods.'
    },
    {
      id: 'supplements',
      title: 'Follow prescribed supplements',
      description: 'Take only supplements recommended by your healthcare provider.'
    },
    {
      id: 'rest',
      title: 'Get enough rest',
      description: 'Make time for rest and comfortable sleep.'
    },
    {
      id: 'activity',
      title: 'Gentle physical activity',
      description: 'Stay active if your healthcare provider says it is safe.'
    },
    {
      id: 'checkup',
      title: 'Keep antenatal appointments',
      description: 'Attend your scheduled pregnancy checkups.'
    }
  ];

  private getTodayKey(): string {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  private getStorageKey(): string {
    return `maacare_health_reminders_${this.getTodayKey()}`;
  }

  getReminders(): HealthReminder[] {
    let completedIds: string[] = [];

    try {
      const saved = localStorage.getItem(this.getStorageKey());
      completedIds = saved ? JSON.parse(saved) : [];

      if (!Array.isArray(completedIds)) {
        completedIds = [];
      }
    } catch {
      completedIds = [];
    }

    return this.reminders.map(reminder => ({
      ...reminder,
      completed: completedIds.includes(reminder.id)
    }));
  }

  toggleReminder(id: string, completed: boolean): HealthReminder[] {
    const current = this.getReminders();

    const completedIds = current
      .filter(item => item.id !== id && item.completed)
      .map(item => item.id);

    if (completed) {
      completedIds.push(id);
    }

    localStorage.setItem(
      this.getStorageKey(),
      JSON.stringify(completedIds)
    );

    return this.getReminders();
  }
}