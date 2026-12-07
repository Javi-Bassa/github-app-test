declare function sendSms(userId: string): Promise<void>
declare function sendEmail(userId: string): Promise<void>

export async function notify(userId: string, urgent: boolean): Promise<void> {
    if (urgent) {
        await sendSms(userId)
    } else {
        await sendEmail(userId)
    }
}
