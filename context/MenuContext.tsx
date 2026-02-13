"use client";

import { createContext, useContext, useState, useEffect } from "react";

/* ===============================
   TYPE MENU
=============================== */
export type MenuType = {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  image: string;
};

/* ===============================
   TYPE ORDER
=============================== */
export type OrderType = {
  id: number;
  productId: number;
  productName: string; // 🔥 simpan nama produk langsung biar aman
  buyerName: string;
  paymentMethod: string;
  quantity: number;
  price: number;
  totalPrice: number;
  status: "pending" | "berhasil" | "gagal";
};

/* ===============================
   CONTEXT TYPE
=============================== */
type MenuContextType = {
  menus: MenuType[];
  orders: OrderType[];
  addMenu: (menu: MenuType) => void;
  editMenu: (menu: MenuType) => void;
  deleteMenu: (id: number) => void;
  addOrder: (order: OrderType) => void;
  updateOrderStatus: (id: number, status: "berhasil" | "gagal") => void;
};

const MenuContext = createContext<MenuContextType | null>(null);

/* ===============================
   PROVIDER
=============================== */
export function MenuProvider({ children }: { children: React.ReactNode }) {
  const [menus, setMenus] = useState<MenuType[]>([]);
  const [orders, setOrders] = useState<OrderType[]>([]);

  /* ===============================
     LOAD DATA SAAT AWAL
  =============================== */
  useEffect(() => {
    const savedMenus = localStorage.getItem("menus");
    const savedOrders = localStorage.getItem("orders");

    if (savedMenus) {
      setMenus(JSON.parse(savedMenus));
    }

    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  /* ===============================
     AUTO SAVE
  =============================== */
  useEffect(() => {
    localStorage.setItem("menus", JSON.stringify(menus));
  }, [menus]);

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  /* ===============================
     TAMBAH MENU
  =============================== */
  const addMenu = (menu: MenuType) => {
    setMenus((prev) => [...prev, menu]);
  };

  /* ===============================
     EDIT MENU
  =============================== */
  const editMenu = (updatedMenu: MenuType) => {
    setMenus((prev) =>
      prev.map((menu) =>
        menu.id === updatedMenu.id ? updatedMenu : menu
      )
    );
  };

  /* ===============================
     HAPUS MENU (ORDER TETAP AMAN)
  =============================== */
  const deleteMenu = (id: number) => {
    // 🔥 hanya hapus menu
    setMenus((prev) => prev.filter((menu) => menu.id !== id));

    // ❗ TIDAK menyentuh orders
    // Data pemesan tetap aman walaupun menu dihapus
  };

  /* ===============================
     TAMBAH ORDER
  =============================== */
  const addOrder = (order: OrderType) => {
    setOrders((prev) => [...prev, order]);
  };

  /* ===============================
     UPDATE STATUS ORDER
     + KURANGI STOK JIKA BERHASIL
  =============================== */
  const updateOrderStatus = (
    id: number,
    status: "berhasil" | "gagal"
  ) => {
    const order = orders.find((o) => o.id === id);
    if (!order) return;

    // Kalau berhasil → kurangi stok
    if (status === "berhasil") {
      setMenus((prevMenus) =>
        prevMenus.map((menu) =>
          menu.id === order.productId
            ? {
                ...menu,
                stock:
                  menu.stock - order.quantity <= 0
                    ? 0
                    : menu.stock - order.quantity,
              }
            : menu
        )
      );
    }

    // Update status order
    setOrders((prevOrders) =>
      prevOrders.map((o) =>
        o.id === id ? { ...o, status } : o
      )
    );
  };

  return (
    <MenuContext.Provider
      value={{
        menus,
        orders,
        addMenu,
        editMenu,
        deleteMenu,
        addOrder,
        updateOrderStatus,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
}

/* ===============================
   CUSTOM HOOK
=============================== */
export function useMenu() {
  const context = useContext(MenuContext);
  if (!context)
    throw new Error("useMenu must be used inside MenuProvider");
  return context;
}
