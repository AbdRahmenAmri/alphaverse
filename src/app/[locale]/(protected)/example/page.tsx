import { getCurrentUser } from '@/server/functions/auth'

export default async function ExampleProtectedPage() {
    const user = await getCurrentUser()
    return (
        <div className="p-10">
            <h1 className="text-2xl font-bold">Protected Route</h1>
            <p>Welcome, {user?.email}</p>
        </div>
    )
}
