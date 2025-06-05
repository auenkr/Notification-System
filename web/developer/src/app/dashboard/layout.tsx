import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

export default async function Layout({ children }: { children: ReactNode }) {
    const session = await getServerSession();
    if (!session?.user) {
        redirect('/auth/signin')
    }
    return (
        <>
            {children}
        </>
    )
}