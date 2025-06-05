import Footer from "@/components/landing/footer"
import Header from "@/components/landing/header"
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function Layout({ children }: { children: React.ReactNode }) {
    const session = await getServerSession();
    if (session && session.user?.email) {
        redirect('/dashboard')
    }
    return (
        <>
            <Header />
            {children}
            <Footer />
        </>
    )
}