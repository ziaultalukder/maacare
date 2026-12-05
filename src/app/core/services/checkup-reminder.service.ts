import { Injectable } from '@angular/core';

export interface CheckupAppointment {
    date: string;
    doctorName: string;
    notes: string;
}

@Injectable({
    providedIn: 'root'
})
export class CheckupReminderService {

    private readonly storageKey = 'maacare_checkup';

    getAppointment(): CheckupAppointment | null {
        const saved = localStorage.getItem(this.storageKey);

        if (!saved) return null;

        try {
            const appointment = JSON.parse(saved) as CheckupAppointment;

            if (!appointment.date || !this.isValidDate(appointment.date)) {
                return null;
            }

            return appointment;
        } catch {
            return null;
        }
    }

    saveAppointment(appointment: CheckupAppointment): void {
        localStorage.setItem(
            this.storageKey,
            JSON.stringify(appointment)
        );
    }

    deleteAppointment(): void {
        localStorage.removeItem(this.storageKey);
    }

    getDaysRemaining(date: string): number | null {
        if (!this.isValidDate(date)) return null;

        const appointmentDate = this.toUtcDate(date);
        const today = this.toUtcDate(this.getToday());

        return Math.round(
            (appointmentDate.getTime() - today.getTime()) / 86400000
        );
    }


    private isValidDate(value: string): boolean {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
            return false;
        }

        const [year, month, day] = value.split('-').map(Number);

        const date = new Date(year, month - 1, day);

        return (
            date.getFullYear() === year &&
            date.getMonth() === month - 1 &&
            date.getDate() === day
        );
    }


    private toUtcDate(value: string): Date {
        const [year, month, day] = value.split('-').map(Number);

        return new Date(Date.UTC(year, month - 1, day));
    }

    private getToday(): string {
        const now = new Date();

        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');

        return `${year}-${month}-${day}`;
    }
}
