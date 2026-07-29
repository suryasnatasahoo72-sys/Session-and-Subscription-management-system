import { useState, useEffect } from "react";

export default function Dashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    // Fake stats
    setStats({
      totalClients: 25,
      activeSubscriptions: 15,
      expiredSubscriptions: 5,
      todaysSessions: 3,
      monthlyRevenue: 12000,
      pendingPayments: 4
    });
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="bg-white p-4 shadow rounded">Total Clients: {stats.totalClients}</div>
        <div className="bg-white p-4 shadow rounded">Active Subscriptions: {stats.activeSubscriptions}</div>
        <div className="bg-white p-4 shadow rounded">Expired Subscriptions: {stats.expiredSubscriptions}</div>
        <div className="bg-white p-4 shadow rounded">Today's Sessions: {stats.todaysSessions}</div>
        <div className="bg-white p-4 shadow rounded">Monthly Revenue: ₹{stats.monthlyRevenue}</div>
        <div className="bg-white p-4 shadow rounded">Pending Payments: {stats.pendingPayments}</div>
      </div>
    </div>
  );
}