import { useEffect, useState } from "react";
import useOrderStore from "../../stores/orderStore";

const statusOptions = ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"];

export default function AdminOrdersPage() {
    const { orders, isLoading, error, fetchAdminOrders, updateOrderStatus } = useOrderStore();
    const [statusMap, setStatusMap] = useState({});

    useEffect(() => {
        fetchAdminOrders();
    }, [fetchAdminOrders]);

    const handleStatusChange = async (orderId, status) => {
        setStatusMap((prev) => ({ ...prev, [orderId]: "saving" }));
        const success = await updateOrderStatus(orderId, status);
        if (success) {
            await fetchAdminOrders();
        }
        setStatusMap((prev) => ({ ...prev, [orderId]: "idle" }));
    };

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px", gap: "16px" }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: "30px", color: "#f8fafc", textShadow: "0 2px 8px rgba(0,0,0,0.35)" }}>Admin Orders</h1>
                    <p style={{ margin: "6px 0 0", color: "#cbd5e1" }}>Manage customer orders and update order status.</p>
                </div>
            </div>

            {error && (
                <div style={{ marginBottom: "16px", padding: "12px", backgroundColor: "#7f1d1d", borderRadius: "10px", color: "#fecaca" }}>
                    {error}
                </div>
            )}

            {isLoading ? (
                <div style={{ padding: "20px", backgroundColor: "#111827", borderRadius: "12px", color: "#a8b2d1" }}>Loading orders...</div>
            ) : orders.length === 0 ? (
                <div style={{ padding: "20px", backgroundColor: "#111827", borderRadius: "12px", color: "#e2e8f0" }}>No orders found.</div>
            ) : (
                <div style={{ display: "grid", gap: "18px" }}>
                    {orders.map((order) => (
                        <div key={order.id} style={{ padding: "20px", borderRadius: "14px", backgroundColor: "#111827", border: "1px solid #334155", color: "#f8fafc" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: "20px" }}>Order #{order.id}</h3>
                                    <p style={{ margin: "6px 0 0", color: "#a8b2d1" }}>Customer: {order.customerEmail || "-"}</p>
                                </div>
                                <div style={{ textAlign: "right" }}>
                                    <p style={{ margin: 0, color: "#cbd5e1" }}>Created: {order.createdAt ? new Date(order.createdAt).toLocaleString() : "-"}</p>
                                    <p style={{ margin: "4px 0 0", color: "#a8b2d1" }}>Total: {order.totalAmount ?? order.totalPrice ?? 0} ₴</p>
                                </div>
                            </div>

                            <div style={{ display: "grid", gap: "14px", marginTop: "18px" }}>
                                <p style={{ margin: 0 }}><strong>Address:</strong> {order.deliveryAddress || "-"}</p>
                                <p style={{ margin: 0 }}><strong>Item count:</strong> {order.itemCount ?? order.items?.length ?? 0}</p>
                                <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                                    <label style={{ color: "#cbd5e1", minWidth: "70px" }}>Status:</label>
                                    <select
                                        value={order.status ?? "Pending"}
                                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                        style={{ padding: "10px 12px", borderRadius: "8px", border: "1px solid #475569", backgroundColor: "#0f172a", color: "white", minWidth: "180px" }}
                                        disabled={statusMap[order.id] === "saving"}
                                    >
                                        {statusOptions.map((status) => (
                                            <option key={status} value={status}>{status}</option>
                                        ))}
                                    </select>
                                    {statusMap[order.id] === "saving" && <span style={{ color: "#60a5fa" }}>Saving...</span>}
                                </div>
                                <div style={{ display: "grid", gap: "8px", marginTop: "12px" }}>
                                    <p style={{ margin: 0, color: "#cbd5e1" }}><strong>Items:</strong></p>
                                    <div style={{ display: "grid", gap: "8px" }}>
                                        {(order.items ?? []).map((item, index) => (
                                            <div key={index} style={{ padding: "12px", borderRadius: "12px", backgroundColor: "#0f172a", border: "1px solid #334155", color: "#f8fafc" }}>
                                                <p style={{ margin: 0, color: "#e2e8f0" }}>{item.productName ?? item.name ?? item.title ?? "-"}</p>
                                                <p style={{ margin: "4px 0 0", color: "#94a3b8" }}>
                                                    {(item.quantity ?? item.count ?? 1)} × {(item.price ?? item.unitPrice ?? item.amount ?? 0)} ₴
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
