'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type Produk = {
    id: number;
    nama: string;
    harga: number;
};

export default function ProdukPage() {
    const [produkList, setProdukList] = useState<Produk[]>([]);
    const [nama, setNama] = useState('');
    const [harga, setHarga] = useState<number>(0);

    // Load dari localStorage
    useEffect(() => {
        const data = localStorage.getItem('produkList');
        if (data) {
            setProdukList(JSON.parse(data));
        }
    }, []);

    const simpanKeStorage = (list: Produk[]) => {
        localStorage.setItem('produkList', JSON.stringify(list));
    };

    const tambahProduk = () => {
        if (!nama || harga <= 0) return;
        const newProduk: Produk = {
            id: Date.now(),
            nama,
            harga,
        };
        const updatedList = [...produkList, newProduk];
        setProdukList(updatedList);
        simpanKeStorage(updatedList);
        setNama('');
        setHarga(0);
    };

    const hapusProduk = (id: number) => {
        const updated = produkList.filter((p) => p.id !== id);
        setProdukList(updated);
        simpanKeStorage(updated);
    };

    return (
        <main className="p-6 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Daftar Produk</h1>

            {/* Form Tambah */}
            <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                <input
                    type="text"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    className="border px-3 py-2 rounded"
                    placeholder="Nama Produk"
                />
                <input
                    type="number"
                    value={harga}
                    onChange={(e) => setHarga(parseInt(e.target.value))}
                    className="border px-3 py-2 rounded"
                    placeholder="Harga"
                />
                <button
                    onClick={tambahProduk}
                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                >
                    Tambah
                </button>
            </div>

            {/* Tabel Produk */}
            <ul className="space-y-2">
                {produkList.map((produk) => (
                    <li
                        key={produk.id}
                        className="flex justify-between items-center border p-3 rounded bg-white shadow-sm"
                    >
                        <div>
                            <div className="font-semibold">{produk.nama}</div>
                            <div className="text-gray-500 text-sm">Rp {produk.harga.toLocaleString()}</div>
                        </div>
                        <div className="space-x-2">
                            <Link
                                href={`/produk/edit/${produk.id}`}
                                className="text-blue-600 hover:underline"
                            >
                                Edit
                            </Link>
                            <button
                                onClick={() => hapusProduk(produk.id)}
                                className="text-red-600 hover:underline"
                            >
                                Hapus
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </main>
    );
}
