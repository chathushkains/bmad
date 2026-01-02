"use client";

import { useCartStore } from "../../../store/useCartStore";
import { useUIStore } from "../../../store/useUIStore";
import { useEffect, useState } from "react";

export default function ZustandTestPage() {
    const [mounted, setMounted] = useState(false);

    // Selector pattern for optimal re-renders
    const isCartOpen = useUIStore((state) => state.isCartDrawerOpen);
    const toggleCart = useUIStore((state) => state.toggleCartDrawer);

    const cartItems = useCartStore((state) => state.items);
    const addItem = useCartStore((state) => state.addItem);
    const clearCart = useCartStore((state) => state.clearCart);
    const totalItems = useCartStore((state) => state.totalItems());

    // Prevent hydration mismatch for persisted store
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="p-8 max-w-2xl mx-auto space-y-12">
            <section className="space-y-4">
                <h1 className="text-3xl font-bold">UI Store Test</h1>
                <div className="flex items-center gap-4 p-4 border rounded-xl">
                    <p>Cart Drawer Status: <strong>{isCartOpen ? "OPEN" : "CLOSED"}</strong></p>
                    <button
                        onClick={() => toggleCart()}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    >
                        Toggle Cart
                    </button>
                </div>
            </section>

            <section className="space-y-4">
                <h1 className="text-3xl font-bold">Cart Store Test</h1>
                <div className="p-4 border rounded-xl space-y-4">
                    <div className="flex justify-between items-center">
                        <p>Total Items: <strong>{totalItems}</strong></p>
                        <button
                            onClick={() => clearCart()}
                            className="text-red-500 hover:underline"
                        >
                            Clear Cart
                        </button>
                    </div>

                    <button
                        onClick={() =>
                            addItem({
                                id: `v_${Math.random().toString(36).substr(2, 9)}`,
                                productId: "p1",
                                name: "Test Shirt",
                                size: "L",
                                price: 45,
                                image: "/placeholder.jpg",
                            })
                        }
                        className="w-full py-3 bg-green-600 text-white rounded-lg font-bold"
                    >
                        Add Random Item
                    </button>

                    <div className="space-y-2">
                        {cartItems.map((item) => (
                            <div key={item.id} className="flex justify-between p-2 bg-slate-50 rounded">
                                <span>{item.name} ({item.size})</span>
                                <span>x{item.quantity}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <div className="p-4 bg-yellow-50 rounded-lg text-sm text-yellow-800">
                💡 <strong>Note:</strong> Refresh the page to see persistence in action (Cart items should remain).
            </div>
        </div>
    );
}
