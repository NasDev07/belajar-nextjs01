import Link from "next/link";

const produkList = [
    { id: "1", nama: "Kursi kantor", harga: 500000},
    { id: "2", nama: "Meja belajar", harga: 750000},
    { id: "3", nama: "Lemari pakaian", harga: 1200000},
]

export default function ProdukListPage(){
    return (
        <main className="p-6">
            <h1 className="text-2xl font-bold text--blue-700 mb-4">Daftar Produk</h1>

            <table className="w-full border border-gray-left">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="border p-2 text-left">ID</th>
                        <th className="border p-2 text-left">Nama Produk</th>
                        <th className="border p-2 text-left">Harga</th>
                        <th className="border p-2 text-left">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {produkList.map((produk) => (
                        <tr key={produk.id} className="hover:bg-gray-50">
                            <td className="border p-2">{produk.id}</td>
                            <td className="border p-2">{produk.nama}</td>
                            <td className="border p-2">Rp {produk.harga.toLocaleString()}</td>
                            <td className="border p-2">
                                <Link href={`/produk/${produk.id}`} className="text-blue-500 hover:underline">Detail</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </main>
    );
}