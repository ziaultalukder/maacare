import { Injectable } from '@angular/core';

export interface PregnancyResult {
  pregnancyDays: number;
  weeks: number;
  days: number;
  dueDate: string;
  daysRemaining: number;
  trimester: string;
  progress: number;
}

@Injectable({
  providedIn: 'root'
})
export class PregnancyCalculatorService {

  calculate(
    lmpDate: string,
    doctorEdd: string = '',
    today: string = this.getToday()
  ): PregnancyResult | null {

    if (!lmpDate || !this.isValidDate(lmpDate)) {
      return null;
    }

    const todayDate = this.toUtcDate(today);
    const lmp = this.toUtcDate(lmpDate);

    if (lmp > todayDate) {
      return null;
    }

    // Doctor-confirmed EDD থাকলে সেটি ব্যবহার হবে।
    const dueDate = doctorEdd && this.isValidDate(doctorEdd)
      ? this.toUtcDate(doctorEdd)
      : this.addDays(lmp, 280);

    // EDD থেকে gestational age নির্ণয়।
    const daysUntilDue = this.daysBetween(todayDate, dueDate);
    const pregnancyDays = 280 - daysUntilDue;

    if (pregnancyDays < 0) {
      return null;
    }

    const weeks = Math.floor(pregnancyDays / 7);
    const days = pregnancyDays % 7;

    let trimester = '1st Trimester';

    if (weeks >= 28) {
      trimester = '3rd Trimester';
    } else if (weeks >= 14) {
      trimester = '2nd Trimester';
    }

    const daysRemaining = Math.max(0, daysUntilDue);
    const progress = Math.min(
      100,
      Math.round((pregnancyDays / 280) * 100)
    );

    return {
      pregnancyDays,
      weeks,
      days,
      dueDate: this.formatDate(dueDate),
      daysRemaining,
      trimester,
      progress
    };
  }

  private getToday(): string {
    const now = new Date();

    return [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, '0'),
      String(now.getDate()).padStart(2, '0')
    ].join('-');
  }

  private isValidDate(value: string): boolean {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return false;
    }

    const date = this.toUtcDate(value);

    return this.formatDate(date) === value;
  }

  private toUtcDate(value: string): Date {
    const [year, month, day] = value.split('-').map(Number);

    return new Date(Date.UTC(year, month - 1, day));
  }

  private addDays(date: Date, days: number): Date {
    const result = new Date(date.getTime());
    result.setUTCDate(result.getUTCDate() + days);
    return result;
  }

  private daysBetween(start: Date, end: Date): number {
    return Math.round(
      (end.getTime() - start.getTime()) / 86400000
    );
  }

  private formatDate(date: Date): string {
    return [
      date.getUTCFullYear(),
      String(date.getUTCMonth() + 1).padStart(2, '0'),
      String(date.getUTCDate()).padStart(2, '0')
    ].join('-');
  }
}