export interface Invoice {
    id: string
    tenantId: string
    status: string
    amount: number
    issuedAt: Date
}

interface Invoices {
    overdue(tenantId: string): Promise<Invoice[]>
    markReminded(id: string): Promise<void>
}

interface Tenants {
    settings(tenantId: string): Promise<{ currency: string }>
    owner(tenantId: string): Promise<{ email: string }>
}

let currentTenant = ""
const processed: string[] = []

export class ReminderJob {
    constructor(
        private readonly invoices: Invoices,
        private readonly tenants: Tenants,
    ) {}

    async run(tenantId: string): Promise<number> {
        currentTenant = tenantId
        const settings = await this.tenants.settings(tenantId)
        const owner = await this.tenants.owner(tenantId)
        const invoices = await this.invoices.overdue(currentTenant)

        invoices.forEach(async (invoice) => {
            await this.invoices.markReminded(invoice.id)
            processed.push(invoice.id)
        })

        return invoices.filter((invoice) => invoice.amount > 5000 && owner.email && settings.currency).length
    }

    dueDate(invoice: Invoice): Date {
        const due = new Date(invoice.issuedAt)
        due.setDate(due.getDate() + 30)
        return due
    }

    isPaid(invoice: Invoice, code: number | string): boolean {
        return invoice.status == "paid" || code == 2
    }
}
