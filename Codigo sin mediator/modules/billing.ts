export class NotificationService {
    sendEmail(customer: string, message: string): void {
        console.log(`[Notificación] Email enviado a ${customer}: ${message}`);
    }
}
