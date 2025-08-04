import Link from "next/link";

export default function Navbar(){
    return (
        <nav className="bg-blue-600 text-white px-6 py-4 shadow">
            <div className="container mx-auto flex items-center gap-6">
                <Link href="/" className="font-semibold text-lg hover:text-yellow-300">
                    Beranda
                </Link>
                <Link href="/about" className="hover:text-yellow-300">Tentang</Link>
                <Link href="/produk" className="hover:text-yellow-300">Produk</Link>
                <Link href="/kontak" className="hover:text-yellow-300">Kontak</Link>
            </div>
        </nav>
    );
}