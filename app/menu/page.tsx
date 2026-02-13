"use client";

import { useMenu, MenuType } from "@/context/MenuContext";
import { useState, useEffect } from "react";

export default function MenuPage() {
  const { menus, addOrder } = useMenu();

  const [buyerName, setBuyerName] = useState("");
  const [selectedMenu, setSelectedMenu] = useState<MenuType | null>(null);
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [quantity, setQuantity] = useState(1);

  /* ===============================
     HANDLE ORDER
  =============================== */
  const handleOrder = () => {
    if (!buyerName || !selectedMenu) return;

    if (quantity > selectedMenu.stock) {
      alert("Jumlah melebihi stok!");
      return;
    }

    const total = selectedMenu.price * quantity;

    addOrder({
      id: Date.now(),
      productId: selectedMenu.id,
      productName: selectedMenu.name,
      buyerName,
      paymentMethod,
      quantity,
      price: selectedMenu.price,
      totalPrice: total,
      status: "pending",
    });

    alert("Pesanan berhasil dibuat, tunggu konfirmasi admin!");

    setSelectedMenu(null);
    setBuyerName("");
    setQuantity(1);
    setPaymentMethod("cash");
  };

  /* ===============================
     RESET QUANTITY JIKA STOK BERUBAH
  =============================== */
  useEffect(() => {
    if (selectedMenu && quantity > selectedMenu.stock) {
      setQuantity(1);
    }
  }, [selectedMenu, quantity]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-green-50 to-yellow-100 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* HEADER */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 to-yellow-600 bg-clip-text text-transparent mb-3">
            Menu Spesial Kami
          </h1>
          <p className="text-gray-600 text-lg">
            Pilih menu favorit Anda dan pesan sekarang!
          </p>
        </div>

        {/* MENU GRID */}
        <div className="grid md:grid-cols-3 gap-8">
          {menus.map((menu) => (
            <div
              key={menu.id}
              className="bg-white shadow-xl rounded-3xl overflow-hidden border-2 border-yellow-200 hover:border-yellow-400 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 group"
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden h-52">
                <img
                  src={menu.image}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  alt={menu.name}
                />

                {/* STOCK BADGE */}
                <div className="absolute top-3 right-3">
                  {menu.stock > 0 ? (
                    <div className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                      Stok: {menu.stock}
                    </div>
                  ) : (
                    <div className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                      Stok Habis
                    </div>
                  )}
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  {menu.name}
                </h2>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {menu.description}
                </p>

                <div className="flex justify-between items-center mb-4">
                  <div className="bg-yellow-400 px-4 py-2 rounded-xl font-bold">
                    Rp {menu.price.toLocaleString()}
                  </div>
                </div>

                <button
                  disabled={menu.stock === 0}
                  onClick={() => setSelectedMenu(menu)}
                  className={`w-full py-3 rounded-xl font-bold text-white transition-all ${
                    menu.stock === 0
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-green-600 hover:bg-green-700"
                  }`}
                >
                  {menu.stock === 0 ? "Tidak Tersedia" : "Pesan Sekarang"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {menus.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-2xl font-bold text-gray-600 mb-2">
              Belum Ada Menu
            </h3>
          </div>
        )}
      </div>

      {/* ===============================
           MODAL ORDER
      =============================== */}
      {selectedMenu && selectedMenu.stock > 0 && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl">

            {/* HEADER */}
            <div className="bg-gradient-to-r from-yellow-400 to-green-400 p-6 rounded-t-3xl">
              <div className="flex justify-between">
                <h2 className="text-xl font-bold">
                  Pesan {selectedMenu.name}
                </h2>
                <button
                  onClick={() => setSelectedMenu(null)}
                  className="font-bold text-xl"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* BODY */}
            <div className="p-6 space-y-4">

              {/* BUYER NAME */}
              <div>
                <label className="font-semibold text-sm">
                  Nama Pembeli
                </label>
                <input
                  type="text"
                  className="w-full border p-3 rounded-xl mt-1"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                />
              </div>

              {/* QUANTITY */}
              <div>
                <label className="font-semibold text-sm">
                  Jumlah
                </label>
                <input
                  type="number"
                  min={1}
                  max={selectedMenu.stock}
                  className="w-full border p-3 rounded-xl mt-1"
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(
                      Math.max(
                        1,
                        Math.min(
                          selectedMenu.stock,
                          Number(e.target.value)
                        )
                      )
                    )
                  }
                />
                <p className="text-xs text-gray-500 mt-1">
                  Maksimal {selectedMenu.stock}
                </p>
              </div>

              {/* PAYMENT */}
              <div>
                <label className="font-semibold text-sm">
                  Metode Pembayaran
                </label>
                <select
                  className="w-full border p-3 rounded-xl mt-1"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="cash">Cash</option>
                  <option value="qris">QRIS</option>
                </select>
              </div>

              {/* TOTAL */}
              <div className="bg-yellow-100 p-4 rounded-xl font-bold text-lg flex justify-between">
                <span>Total:</span>
                <span>
                  Rp {(selectedMenu.price * quantity).toLocaleString()}
                </span>
              </div>

              {/* QRIS */}
              {paymentMethod === "qris" && (
                <div className="text-center">
                  <p className="text-sm font-semibold mb-2">
                    Scan QRIS
                  </p>
                  <img
                    src="/qris.png"
                    alt="QRIS"
                    className="w-40 mx-auto"
                  />
                </div>
              )}

              {/* BUTTON */}
              <button
                onClick={handleOrder}
                disabled={!buyerName}
                className={`w-full py-3 rounded-xl font-bold text-white ${
                  !buyerName
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-green-600 hover:bg-green-700"
                }`}
              >
                Konfirmasi Pesanan
              </button>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
