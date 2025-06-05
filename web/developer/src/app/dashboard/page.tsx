import { LogoutBtn } from "@/components/auth/logoutBtnBtn";
import { CreateTokenBtn } from "@/components/dashboard/createTokenBtn";
import { ListToken } from "@/components/dashboard/listToken";

export default function Dashboard() {
    return (
        <main className="flex flex-col items-center">
            <h2 className="p-2 text-3xl text-center font-bold tracking-tighter sm:text-5xl dark:text-white">Dashboard</h2>
            <div className="container flex flex-col gap-4 items-center">
                <div className="flex justify-between w-full">
                    <CreateTokenBtn />
                    <LogoutBtn />
                </div>
                <ListToken />
            </div>
        </main>
    )
}