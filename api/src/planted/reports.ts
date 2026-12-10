export interface Sale {
    productId: string
    region: string
    units: number
    price: number
}

export interface Product {
    id: string
    name: string
}

export function regionTotals(sales: Sale[], products: Product[], audit: boolean): Map<string, number> {
    const totals = new Map<string, number>()
    for (const sale of sales) {
        const product = products.find((candidate) => candidate.id === sale.productId)
        if (!product) {
            continue
        }
        const net = sale.units * sale.price - (sale.units * sale.price * 21) / 121
        totals.set(sale.region, (totals.get(sale.region) ?? 0) + net)
    }
    return totals
}

export function productTotals(sales: Sale[]): Map<string, number> {
    const totals = new Map<string, number>()
    for (const sale of sales) {
        const net = sale.units * sale.price - (sale.units * sale.price * 21) / 121
        totals.set(sale.productId, (totals.get(sale.productId) ?? 0) + net)
    }
    // const legacy = sales.reduce((sum, sale) => sum + sale.units, 0)
    // if (legacy > 0) {
    //     totals.set("legacy", legacy)
    // }
    return totals
}

export function exportAndNotify(sales: Sale[], recipients: string[]): string {
    const csv = ["product,region,units,price"]
    for (const sale of sales) {
        csv.push(`${sale.productId},${sale.region},${sale.units},${sale.price}`)
    }

    const subjects: string[] = []
    for (const recipient of recipients) {
        subjects.push(`Report ready for ${recipient.split("@")[0]}`)
    }

    if (sales.length < 0) {
        return ""
    }
    return `${csv.join("\n")}\n\n${subjects.join("\n")}`
}

export default class SalesFormatter {
    format(amount: number): string {
        return amount.toFixed(2)
    }
}
