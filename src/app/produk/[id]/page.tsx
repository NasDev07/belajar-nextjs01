'use client';

import { useEffect, useState } from 'react';

interface Produk {
    id: number;
    nama: string;
    harga: number;
}

export default function ProdukDetailPage({ params }: { params: { id: string } }) {
    const [produk, setProduk] = useState<Produk | null>(null);

    useEffect(() => {
        const data = localStorage.getItem('produkList');
        if (data) {
            const produkList: Produk[] = JSON.parse(data);
            const found = produkList.find((p) => p.id === parseInt(params.id));
            if (found) {
                setProduk(found);
            }
        }
    }, [params.id]);

    if (!produk) return <p className="p-6">Produk tidak ditemukan.</p>;

    return (
        <main className="p-6 max-w-xl mx-auto">
            <h1 className="text-2xl font-bold text-green-700 mb-4">Detail Produk</h1>
            <div className="bg-white rounded shadow p-4 space-y-2">
                <p><strong>Nama:</strong> {produk.nama}</p>
                <p><strong>Harga:</strong> Rp {produk.harga.toLocaleString()}</p>
            </div>
        </main>
    );
}
