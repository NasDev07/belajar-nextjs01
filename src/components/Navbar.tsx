import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="bg-blue-600 text-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-6">
                        <Link href="/" className="text-lg font-bold hover:text-yellow-300 transition-colors">
                            Beranda
                        </Link>
                        <Link href="/about" className="hover:text-yellow-300 transition-colors">Tentang</Link>
                        <Link href="/produk" className="hover:text-yellow-300 transition-colors">Produk</Link>
                        <Link href="/kontak" className="hover:text-yellow-300 transition-colors">Kontak</Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
