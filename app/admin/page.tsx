import { headers } from "next/headers";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export default async function AdminPage() {
    // Get Request Headers (Server Side)
    const headerStore = await headers();

    // Extract IP (x-forwarded-for usually contains comma-separated IPs, take the first one)
    const forwardedFor = headerStore.get("x-forwarded-for");
    const ip = forwardedFor ? forwardedFor.split(',')[0].trim() : "127.0.0.1";

    // Extract Country (Vercel specific header)
    const country = headerStore.get("x-vercel-ip-country") || "Local";

    return <AdminDashboard ip={ip} country={country} />;
}
