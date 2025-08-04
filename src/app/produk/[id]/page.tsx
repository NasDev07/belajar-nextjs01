'use client'

import { useParams } from 'next/navigation';

export default function ProdukDetailPage() {
    const params = useParams();
    const id = params?.id;

    return (
        <main className="p-4">
            <h1 className="text-2xl font-bold text-green-700">Detail Produk</h1>
            <p className="mt-2 text-gray-700">
                Kamu sedang melihat produk dengan ID: <span className="font-mono">{id}</span>
            </p>
        </main>
    );
}
