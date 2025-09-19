'use client';

import { signIn } from 'next-auth/react';
import { useState } from 'react';
import Link from 'next/link'; // Import Link
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleCredentialsSignIn = async () => {
        const result = await signIn('credentials', {
            redirect: false,
            email,
            password,
        });

        if (result?.ok) {
            router.push('/dashboard');
        } else {
            alert("Login failed. Please check your credentials.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="p-8 bg-white rounded-lg shadow-md w-full max-w-sm">
                <h1 className="text-2xl font-bold mb-6 text-center">Sign In</h1>

                <div className="space-y-4">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        className="w-full px-4 py-2 border rounded-md"
                    />
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        className="w-full px-4 py-2 border rounded-md"
                    />
                    <button onClick={handleCredentialsSignIn} className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                        Sign in with Email
                    </button>
                </div>

                <div className="my-6 flex items-center">
                    <div className="flex-grow border-t border-gray-300"></div>
                    <span className="flex-shrink mx-4 text-gray-400">OR</span>
                    <div className="flex-grow border-t border-gray-300"></div>
                </div>

                <button onClick={() => signIn('google', { callbackUrl: '/dashboard' })} className="w-full px-4 py-2 border flex justify-center items-center gap-2 rounded-md hover:bg-gray-50">
                    <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
                    Sign in with Google
                </button>
                <button onClick={() => signIn('twitter', { callbackUrl: '/dashboard' })} className="w-full mt-2 px-4 py-2 border flex justify-center items-center gap-2 rounded-md hover:bg-gray-50">
                    <img src="https://www.svgrepo.com/show/513008/twitter-154.svg" alt="Twitter" className="w-5 h-5" />
                    Sign in with Twitter
                </button>
                <p className="text-center text-sm mt-4">
                    Don't have an account? <Link href="/register" className="text-blue-600">Sign Up</Link>
                </p>
            </div>
        </div>
    );
}