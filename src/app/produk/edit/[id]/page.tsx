'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface Produk {
    id: number;
    nama: string;
    harga: number;
}

export default function EditProdukPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const [produk, setProduk] = useState<Produk>({ id: 0, nama: '', harga: 0 });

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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setProduk({
            ...produk,
            [e.target.name]: e.target.name === 'harga' ? parseInt(e.target.value) : e.target.value,
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const data = localStorage.getItem('produkList');
        if (data) {
            let produkList: Produk[] = JSON.parse(data);
            produkList = produkList.map((p) => (p.id === produk.id ? produk : p));
            localStorage.setItem('produkList', JSON.stringify(produkList));
            router.push('/produk');
        }
    };

    return (
        <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded shadow">
            <h2 className="text-2xl font-bold mb-4">Edit Produk</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block mb-1">Nama Produk</label>
                    <input
                        type="text"
                        name="nama"
                        value={produk.nama}
                        onChange={handleChange}
                        className="w-full border rounded px-3 py-2"
                        required
                    />
                </div>
                <div>
                    <label className="block mb-1">Harga</label>
                    <input
                        type="number"
                        name="harga"
                        value={produk.harga}
                        onChange={handleChange}
                        className="w-full border rounded px-3 py-2"
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    Simpan Perubahan
                </button>
            </form>
        </div>
    );
}
