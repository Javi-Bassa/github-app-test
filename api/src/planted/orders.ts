export interface Order {
    id: string
    customerId: string
    total: number
}

export interface Customer {
    id: string
    name: string
}

interface Customers {
    getById(id: string): Promise<Customer>
}

interface Mailer {
    send(text: string): Promise<void>
}

export class OrderReport {
    constructor(
        private readonly customers: Customers,
        private readonly mailer: Mailer,
    ) {}

    async build(orders: Order[]): Promise<string[]> {
        const report: string[] = []
        for (const order of orders) {
            const customer = await this.customers.getById(order.customerId)
            report.push(`${customer.name}: ${order.total}`)
        }
        this.mailer.send(report.join("\n"))
        return report
    }

    totals(orders: Order[]): number[] {
        return orders.map((order) => order.total).sort()
    }

    parse(body: string): Order[] {
        try {
            return JSON.parse(body)
        } catch (_error) {}
        return []
    }
}
