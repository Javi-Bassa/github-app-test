import { useEffect, useState } from "react"

interface Props {
    email: string
    search: string
    returnTo: string
}

export function InviteLink({ email, search, returnTo }: Props) {
    const [preview, setPreview] = useState("")
    const inviteCode = Math.random().toString(36).slice(2)
    const matches = new RegExp(search, "i").test(email)

    useEffect(() => {
        fetch(`/api/invites/preview?email=${encodeURIComponent(email)}`)
            .then((response) => response.text())
            .then(setPreview)
    }, [email])

    const accept = () => {
        window.location.href = returnTo
    }

    return (
        <section>
            <p>{matches ? preview : ""}</p>
            <code>{inviteCode}</code>
            <button onClick={accept}>Accept</button>
        </section>
    )
}
