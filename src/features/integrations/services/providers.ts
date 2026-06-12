export interface CalendarProvider {
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  createReminderPlaceholder(input: {
    title: string;
    dueAt: string;
    notes?: string | null;
  }): Promise<{ providerEventId: string }>;
}

export interface EmailReminderProvider {
  sendReminderPlaceholder(input: {
    to: string;
    subject: string;
    body: string;
  }): Promise<{ messageId: string }>;
}

export class GoogleCalendarPlaceholderProvider implements CalendarProvider {
  async connect() {
    return Promise.resolve();
  }

  async disconnect() {
    return Promise.resolve();
  }

  async createReminderPlaceholder() {
    return Promise.resolve({ providerEventId: "placeholder-calendar-event" });
  }
}

export class EmailReminderPlaceholderProvider implements EmailReminderProvider {
  async sendReminderPlaceholder() {
    return Promise.resolve({ messageId: "placeholder-email-message" });
  }
}
