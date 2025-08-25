import '@/styles/globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'
import Providers from './providers'
import type { Viewport } from 'next'
export const viewport: Viewport = { width: 'device-width', initialScale: 1 }

export const metadata: Metadata = {
    title: 'TodoApp',
    description: 'Next.js + Supabase + React Query Todo App',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {

    return (
        <html lang="en" data-theme="light">
            <Providers>
                <body className="min-h-screen">
                    <header className="navbar border-b border-b-gray-200">
                        <div>
                            <Link href="/" className="text-lg font-bold">Recipes App</Link>

                            {/* Mobile menu */}
                            <div className="flex-none md:hidden mt-5">
                                <div className="dropdown bg-white">
                                    <button tabIndex={0} className="btn text-2xl" aria-label="Open menu">☰</button>
                                    <ul tabIndex={0} className="menu dropdown-content bg-white mt-3 p-2 shadow rounded-box w-70">
                                        <li><Link href="/">Home</Link></li>
                                        <li><Link href="/recipes">Recipes</Link></li>
                                        <li><Link href="/about">About</Link></li>
                                    </ul>
                                </div>
                            </div>

                            {/* Desktop menu */}
                            <nav className="hidden md:flex items-center gap-2 mt-5">
                                <Link href="/" className="btn btn-soft btn-natural">Home</Link>
                                <Link href="/about" className="btn btn-soft btn-info">About</Link>
                            </nav>
                        </div>
                    </header>
                    <main>
                        {children}
                    </main>
                </body>
            </Providers>
        </html>
    )
}
