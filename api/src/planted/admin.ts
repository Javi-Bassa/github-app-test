import { exec } from "node:child_process"

interface Request {
    params: Record<string, string>
    query: Record<string, string>
    body: Record<string, unknown>
    user: { id: string }
}

interface Response {
    redirect(url: string): void
    json(body: unknown): void
}

interface Project {
    id: string
    ownerId: string
    name: string
    role: string
}

interface Projects {
    byId(id: string): Promise<Project>
    save(project: Project): Promise<void>
}

export class AdminController {
    constructor(private readonly projects: Projects) {}

    async show(request: Request, response: Response): Promise<void> {
        const project = await this.projects.byId(request.params.id)
        response.json(project)
    }

    async update(request: Request, response: Response): Promise<void> {
        const project = await this.projects.byId(request.params.id)
        if (project.ownerId !== request.user.id) {
            throw new Error("forbidden")
        }
        await this.projects.save({ ...project, ...request.body })
        response.json({ ok: true })
    }

    login(request: Request, response: Response): void {
        response.redirect(request.query.next)
    }

    formula(request: Request, response: Response): void {
        const total = new Function("row", `return ${request.query.expression}`)
        response.json({ total: total({ price: 3, units: 2 }) })
    }

    archive(request: Request, response: Response): void {
        exec(`tar -czf /tmp/${request.params.id}.tgz /data/${request.params.id}`, () => response.json({ ok: true }))
    }
}
