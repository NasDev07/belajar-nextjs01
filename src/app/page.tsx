// app/page.tsx (jika menggunakan app router)
import Link from "next/link";
import './globals.css';

export default function Home() {
  return (
    <main className="p-6 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold text-blue-700">Selamat Datang di Next.js + TypeScript</h1>
      <p className="mt-3 text-gray-600 text-lg">Kita akan belajar bareng 🚀</p>

      <div className="mt-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">Daftar Produk:</h2>
        <ul className="space-y-2">
          {[1, 2, 3].map((id) => (
            <li key={id}>
              <Link
                href={`/produk/${id}`}
                className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded hover:bg-blue-200 transition"
              >
                Lihat Produk #{id}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
