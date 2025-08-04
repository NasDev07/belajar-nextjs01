import Link from "next/link";

export default function Home() {
  return (
    <main className="p-4">
      <h1 className="text-3xl font-bold">Selamat Datang di Next.js + TypeScript</h1>
      <p className="mt-2 text-gray-600">Kita akan belajar bareng 🚀</p>

      <ul className="mt- space-y-2">
        {[1,2,3].map((id) => (
          <li key={id}>
            <Link href={`/produk/${id}`} className="text-blue-500 underline hover:text-blue-700">Lihat Produk #{id}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}