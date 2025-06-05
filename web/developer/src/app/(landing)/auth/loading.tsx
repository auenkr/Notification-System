import { Loader2 } from "lucide-react";

export default function Loader() {
    return (
        <div className="flex items-center justify-center h-screen bg-white dark:bg-black">
            <div className="flex flex-col items-center space-y-4">
                <Loader2 className="h-12 w-12 animate-spin text-gray-800 dark:text-gray-200" />
                <p className="text-sm text-gray-600 dark:text-gray-400">Loading, please wait...</p>
            </div>
        </div>
    );

}