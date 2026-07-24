import { Outlet, Link, useLocation, Navigate } from "react-router-dom";
import { useEffect } from "react";
import useAuthStore from "../stores/authStore";

export default function AdminLayout() {
    const location = useLocation();
    const current = location.pathname.replace(/\/admin\/?/, "");
    const { customer, token, isLoading, fetchMe } = useAuthStore();

    useEffect(() => {
        if (token && !customer && !isLoading) {
            fetchMe();
        }
    }, [token, customer, isLoading, fetchMe]);

    const getRoleValues = (value) => {
        if (!value) return [];
        if (typeof value === "string") return [value.toLowerCase()];
        if (typeof value === "number") return [String(value)];
        if (typeof value === "boolean") return [String(value)];
        if (Array.isArray(value)) return value.flatMap((item) => getRoleValues(item));
        if (typeof value === "object") {
            return Object.values(value).flatMap((item) => getRoleValues(item));
        }
        return [];
    };

    const roleCandidates = [
        customer?.role,
        customer?.roles,
        customer?.userRole,
        customer?.roleName,
        customer?.type,
        customer?.role?.name,
        customer?.role?.title,
        customer?.user?.role,
        customer?.user?.roles,
        customer?.user?.role?.name,
        customer?.user?.role?.title,
        customer?.data?.role,
        customer?.data?.roles,
        customer?.data?.role?.name,
        customer?.data?.role?.title,
    ];

    const normalizedRoleValues = Array.from(new Set(roleCandidates.flatMap(getRoleValues)));
    const isAdmin = Boolean(
        customer && (
            customer.isAdmin === true ||
            customer.admin === true ||
            normalizedRoleValues.some((value) => value.includes("admin") || value === "1" || value === "true")
        )
    );

    if (token && !customer) {
        return (
            <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", color: "#cbd5e1", backgroundColor: "#020617" }}>
                Завантаження профілю...
            </div>
        );
    }

    if (!token) {
        return <Navigate to="/" replace />;
    }

    if (!isAdmin) {
        return <Navigate to="/" replace />;
    }

    const tabs = [
        { to: "/admin", label: "Продукти" },
        { to: "/admin/categories", label: "Категорії" },
        { to: "/admin/orders", label: "Замовлення" },
        { to: "/admin/users", label: "Користувачі" },
    ];

    return (
        <div style={{ padding: "24px", backgroundColor: "#020617", minHeight: "100vh" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "22px" }}>
                <h1 style={{ margin: 0, color: "#f8fafc", fontSize: "34px" }}>Адмінпанель</h1>
            </div>

            <nav style={{ display: "flex", gap: "12px", marginBottom: "24px", flexWrap: "wrap" }}>
                {tabs.map((tab) => (
                    <Link key={tab.to} to={tab.to} style={{ padding: "12px 18px", borderRadius: "12px", backgroundColor: current === tab.to.replace("/admin", "") ? "#2563eb" : "#1f2937", color: "white", textDecoration: "none", fontWeight: 600, boxShadow: current === tab.to.replace("/admin", "") ? "0 8px 20px rgba(37, 99, 235, 0.35)" : "0 4px 10px rgba(15, 23, 42, 0.25)" }}>
                        {tab.label}
                    </Link>
                ))}
            </nav>

            <div>
                <Outlet />
            </div>
        </div>
    );
}