// Imports

import { Inter } from "next/font/google";
import Link from "next/link";

import "./globals.css";

// Constants

const inter = Inter({ subsets: ["latin"] });

// Main Component

export default function RootLayout ({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<body className={`${inter.className}`}>
				<div className="flex min-h-screen">
					{/* Sidebar */}
					<aside className="w-64 border-r border-dim p-6 flex flex-col gap-4">
						<h1 className="text-xl font-bold tracking-tight text-bright">roard</h1>
						<nav className="flex flex-col gap-2">
							<Link href="/" className="p-2 hover:bg-dim rounded-md">Home</Link>
							<Link href="/water" className="p-2 hover:bg-dim rounded-md">Water</Link>
						</nav>
					</aside>

					{/* Main Content */}
					<main className="flex-1 p-8">
						{children}
					</main>
				</div>
			</body>
		</html>
	);
}
