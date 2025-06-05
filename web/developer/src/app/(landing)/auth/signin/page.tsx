import { SigninForm } from '@/components/auth/signinForm';
import { Key } from 'lucide-react';

export default function SignupPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center">
                    <div className="h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center">
                        <Key className="h-6 w-6 text-white" />
                    </div>
                </div>
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-gray-100">
                    Login To NotifyHub
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
                    Easist way of sending Notification
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white dark:bg-gray-800 py-8 px-4 shadow-lg sm:rounded-lg sm:px-10 transition-all duration-300 hover:shadow-xl dark:shadow-md dark:hover:shadow-xl">
                    <SigninForm />
                    <p className="p-3 text-center text-sm text-gray-600">
                        <span className='pr-2'>Don'nt have an account?</span>
                        <a href="/auth/signup" className="font-medium text-blue-600 hover:text-blue-500 transition-colors">
                            Sign Up
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}
