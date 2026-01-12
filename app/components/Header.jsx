"use client";

import Link from 'next/link';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';

export default function Header() {
    const { user, isAuthenticated, logout, isAdmin, isOrganizer } = useAuth();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push('/');
    };

    return (
        <header className="sticky top-0 z-50 bg-white/95 border-b border-gray-200">
            <div className="container mx-auto flex justify-between items-center px-6 py-4">
                <Link href="/" className="group flex items-center gap-3">
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-teal-600">
                        <rect x="2" y="2" width="20" height="20" rx="6" fill="#059669" />
                        <path d="M7 12h10M7 8h10M7 16h6" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <h1 className="text-2xl font-bold text-slate-900">Gatherly</h1>
                </Link>

                <nav className="flex items-center space-x-4">
                    <Link href="/about" className="text-slate-700 hover:text-slate-900 transition-colors duration-150 font-medium">
                        About
                    </Link>

                    {isAuthenticated ? (
                        <>
                            {isAdmin && (
                                <Link href="/admin" className="text-slate-700 hover:text-slate-900 transition-colors duration-150 font-medium">
                                    Admin
                                </Link>
                            )}

                            {isOrganizer && (
                                <Link href="/organizer" className="text-slate-700 hover:text-slate-900 transition-colors duration-150 font-medium">
                                    My Events
                                </Link>
                            )}

                            {!isAdmin && !isOrganizer && (
                                <Link href="/dashboard" className="text-slate-700 hover:text-slate-900 transition-colors duration-150 font-medium">
                                    Bookings
                                </Link>
                            )}

                            {!isAdmin && (
                                <Link href="/tickets" className="text-slate-700 hover:text-slate-900 transition-colors duration-150 font-medium">
                                    Tickets
                                </Link>
                            )}

                            <div className="flex items-center gap-3">
                                <span className="text-sm text-slate-600">
                                    Hi, <span className="text-slate-900 font-semibold">{user?.name}</span>
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-md transition-colors duration-150 font-medium text-sm"
                                >
                                    Logout
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className="text-slate-700 hover:text-slate-900 transition-colors duration-150 font-medium">
                                Login
                            </Link>
                            <Link href="/register" className="px-3 py-1 bg-teal-600 hover:bg-teal-700 text-white rounded-md transition-colors duration-150 font-medium text-sm">
                                Register
                            </Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
}
