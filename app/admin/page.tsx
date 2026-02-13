"use client";

import { useState } from "react";
import { useMenu } from "@/context/MenuContext";

export default function AdminPage() {
  const {
    menus,
    addMenu,
    deleteMenu,
    editMenu,
    orders,
    updateOrderStatus,
  } = useMenu();

  const [preview, setPreview] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const resetForm = () => {
    setForm({
      name: "",
      description: "",
      price: "",
      stock: "",
    });
    setPreview(null);
    setEditingId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!preview) return;

    if (editingId) {
      editMenu({
        id: editingId,
        name: form.name,
        description: form.description,
        price: Number(form.price),
        stock: Number(form.stock),
        image: preview,
      });
      alert("Menu berhasil diupdate");
    } else {
      addMenu({
        id: Date.now(),
        name: form.name,
        description: form.description,
        price: Number(form.price),
        stock: Number(form.stock),
        image: preview,
      });
      alert("Menu berhasil ditambahkan");
    }

    resetForm();
  };

  const handleEdit = (item: any) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      stock: item.stock.toString(),
    });
    setPreview(item.image);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-yellow-50 via-green-50 to-yellow-100 py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* ================== HEADER ================== */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="bg-gradient-to-br from-yellow-400 to-green-400 p-6 rounded-3xl shadow-2xl">
              <span className="text-6xl">🛠️</span>
            </div>
          </div>
          <h1 className="text-6xl font-extrabold bg-gradient-to-r from-green-600 to-yellow-600 bg-clip-text text-transparent mb-3">
            Admin Panel
          </h1>
          <p className="text-gray-600 text-lg">Kelola menu dan pesanan dengan mudah</p>
        </div>

        {/* ================== FORM ================== */}
        <div className="bg-white/90 backdrop-blur-sm p-10 rounded-3xl shadow-2xl border-4 border-yellow-300 mb-16 relative overflow-hidden">
          {/* Decorative corner */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-200 to-green-200 rounded-bl-full opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-green-200 to-yellow-200 rounded-tr-full opacity-50"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-2 h-12 bg-gradient-to-b from-yellow-400 to-green-500 rounded-full"></div>
              <h2 className="text-4xl font-bold text-gray-800">
                {editingId ? "✏️ Edit Menu" : "➕ Tambah Menu Baru"}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                  <span>📝</span> Nama Produk
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Masukkan nama produk"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full border-2 border-gray-200 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 p-4 rounded-2xl transition-all outline-none text-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                  <span>💬</span> Deskripsi
                </label>
                <textarea
                  name="description"
                  placeholder="Deskripsikan produk Anda"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full border-2 border-gray-200 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 p-4 rounded-2xl transition-all outline-none resize-none text-lg"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                    <span>💰</span> Harga (Rp)
                  </label>
                  <input
                    type="number"
                    name="price"
                    placeholder="0"
                    value={form.price}
                    onChange={handleChange}
                    required
                    className="w-full border-2 border-gray-200 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 p-4 rounded-2xl transition-all outline-none text-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                    <span>📦</span> Stok
                  </label>
                  <input
                    type="number"
                    name="stock"
                    placeholder="0"
                    value={form.stock}
                    onChange={handleChange}
                    required
                    className="w-full border-2 border-gray-200 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 p-4 rounded-2xl transition-all outline-none text-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                  <span>📸</span> Gambar Produk
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImage}
                  required={!editingId}
                  className="w-full border-2 border-dashed border-gray-300 hover:border-yellow-400 p-6 rounded-2xl transition-all cursor-pointer file:mr-4 file:py-3 file:px-6 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-gradient-to-r file:from-yellow-400 file:to-yellow-500 file:text-gray-800 hover:file:from-yellow-500 hover:file:to-yellow-600 file:shadow-md hover:file:shadow-lg file:transition-all"
                />
              </div>

              {preview && (
                <div className="flex justify-center">
                  <div className="relative group">
                    <img
                      src={preview}
                      className="w-56 h-56 object-cover rounded-3xl shadow-2xl border-4 border-yellow-300 group-hover:scale-105 transition-transform duration-300"
                      alt="Preview"
                    />
                    <div className="absolute -top-3 -right-3 bg-green-500 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold shadow-lg text-2xl">
                      ✓
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <button 
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-5 rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all text-lg"
                >
                  {editingId ? "💾 Update Menu" : "💾 Simpan Menu"}
                </button>

                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex-1 bg-gradient-to-r from-gray-400 to-gray-500 hover:from-gray-500 hover:to-gray-600 text-white font-bold py-5 rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all text-lg"
                  >
                    ❌ Batal
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* ================== DAFTAR MENU ================== */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-2 h-12 bg-gradient-to-b from-yellow-400 to-green-500 rounded-full"></div>
            <h2 className="text-4xl font-bold text-gray-800">
              📋 Daftar Menu
            </h2>
            <div className="ml-auto bg-gradient-to-r from-yellow-400 to-green-400 text-gray-800 px-6 py-3 rounded-full font-bold shadow-lg">
              Total: {menus.length} Menu
            </div>
          </div>

          {menus.length === 0 ? (
            <div className="bg-white/90 backdrop-blur-sm p-16 rounded-3xl shadow-xl border-4 border-yellow-200 text-center">
              <div className="text-8xl mb-4">🍽️</div>
              <h3 className="text-2xl font-bold text-gray-600 mb-2">Belum Ada Menu</h3>
              <p className="text-gray-500">Tambahkan menu pertama Anda!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {menus.map((item) => (
                <div 
                  key={item.id} 
                  className="bg-white p-6 rounded-3xl shadow-xl hover:shadow-2xl border-4 border-yellow-200 hover:border-yellow-400 transition-all transform hover:-translate-y-2 group"
                >
                  <div className="relative overflow-hidden rounded-2xl mb-4">
                    <img
                      src={item.image}
                      className="h-48 w-full object-cover group-hover:scale-110 transition-transform duration-500"
                      alt={item.name}
                    />
                    <div className="absolute top-3 right-3 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                      Stok: {item.stock}
                    </div>
                  </div>
                  
                  <h3 className="font-bold text-xl mb-2 text-gray-800">{item.name}</h3>
                  <p className="text-green-600 font-bold text-2xl mb-1">
                    Rp {item.price.toLocaleString()}
                  </p>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">{item.description}</p>

                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => handleEdit(item)}
                      className="flex-1 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-gray-800 font-bold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => {
                        if (confirm("Yakin ingin menghapus menu ini?")) {
                          deleteMenu(item.id);
                        }
                      }}
                      className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                    >
                      🗑️ Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ================== TABEL PEMESAN ================== */}
        <div className="bg-white/90 backdrop-blur-sm p-10 rounded-3xl shadow-2xl border-4 border-green-300">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-2 h-12 bg-gradient-to-b from-green-400 to-yellow-500 rounded-full"></div>
            <h2 className="text-4xl font-bold text-gray-800">
              📊 Data Pemesan
            </h2>
            <div className="ml-auto bg-gradient-to-r from-green-400 to-yellow-400 text-gray-800 px-6 py-3 rounded-full font-bold shadow-lg">
              Total: {orders.length} Pesanan
            </div>
          </div>

          {orders.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-8xl mb-4">📭</div>
              <h3 className="text-2xl font-bold text-gray-600 mb-2">Belum Ada Pesanan</h3>
              <p className="text-gray-500">Pesanan akan muncul di sini</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border-2 border-gray-200">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-green-400 to-yellow-400">
                    <th className="p-5 text-left font-bold text-gray-800 text-lg">👤 Nama</th>
                    <th className="p-5 text-left font-bold text-gray-800 text-lg">🍽️ Produk</th>
                    <th className="p-5 text-center font-bold text-gray-800 text-lg">🔢 Qty</th>
                    <th className="p-5 text-right font-bold text-gray-800 text-lg">💵 Harga</th>
                    <th className="p-5 text-right font-bold text-gray-800 text-lg">💰 Total</th>
                    <th className="p-5 text-left font-bold text-gray-800 text-lg">💳 Bayar</th>
                    <th className="p-5 text-center font-bold text-gray-800 text-lg">📌 Status</th>
                    <th className="p-5 text-center font-bold text-gray-800 text-lg">⚙️ Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order, index) => (
                    <tr
                      key={order.id}
                      className={`border-t-2 border-gray-100 hover:bg-yellow-50 transition-colors ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50"
                      }`}
                    >
                      <td className="p-5 font-semibold text-gray-800">{order.buyerName}</td>
                      <td className="p-5 text-gray-700">{order.productName}</td>
                      <td className="p-5 text-center">
                        <span className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-bold">
                          {order.quantity}x
                        </span>
                      </td>
                      <td className="p-5 text-right text-gray-700 font-medium">
                        Rp {order.price.toLocaleString()}
                      </td>
                      <td className="p-5 text-right font-bold text-green-600 text-lg">
                        Rp {order.totalPrice.toLocaleString()}
                      </td>
                      <td className="p-5">
                        <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold uppercase">
                          {order.paymentMethod}
                        </span>
                      </td>
                      <td className="p-5 text-center">
                        {order.status === "pending" && (
                          <span className="bg-yellow-400 text-gray-800 px-5 py-2 rounded-full text-sm font-bold shadow-md inline-flex items-center gap-2">
                            <span className="w-2 h-2 bg-gray-800 rounded-full animate-pulse"></span>
                            Pending
                          </span>
                        )}
                        {order.status === "berhasil" && (
                          <span className="bg-green-500 text-white px-5 py-2 rounded-full text-sm font-bold shadow-md inline-flex items-center gap-2">
                            ✓ Berhasil
                          </span>
                        )}
                        {order.status === "gagal" && (
                          <span className="bg-red-500 text-white px-5 py-2 rounded-full text-sm font-bold shadow-md inline-flex items-center gap-2">
                            ✗ Gagal
                          </span>
                        )}
                      </td>
                      <td className="p-5">
                        {order.status === "pending" ? (
                          <div className="flex gap-2 justify-center">
                            <button
                              onClick={() => updateOrderStatus(order.id, "berhasil")}
                              className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-xl text-sm font-bold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                            >
                              ✓ Approve
                            </button>
                            <button
                              onClick={() => updateOrderStatus(order.id, "gagal")}
                              className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl text-sm font-bold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                            >
                              ✗ Tolak
                            </button>
                          </div>
                        ) : (
                          <span className="text-gray-400 text-sm">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}