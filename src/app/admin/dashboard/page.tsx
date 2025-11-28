import React from "react";

const DashboardPage = () => {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Widget 1 */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-lg font-semibold mb-2">Total Users</h2>
          <p className="text-2xl font-bold">1,245</p>
        </div>

        {/* Widget 2 */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-lg font-semibold mb-2">Orders Today</h2>
          <p className="text-2xl font-bold">76</p>
        </div>

        {/* Widget 3 */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-lg font-semibold mb-2">Revenue</h2>
          <p className="text-2xl font-bold">$12,540</p>
        </div>

        {/* Widget 4 */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-lg font-semibold mb-2">Pending Orders</h2>
          <p className="text-2xl font-bold">14</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">Sales Over Time</h2>
          <div className="h-64 bg-gray-100 flex items-center justify-center">
            <span className="text-gray-400">Chart Placeholder</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">Top Products</h2>
          <ul className="space-y-2">
            <li className="flex justify-between">
              <span>Product A</span>
              <span>245 sold</span>
            </li>
            <li className="flex justify-between">
              <span>Product B</span>
              <span>198 sold</span>
            </li>
            <li className="flex justify-between">
              <span>Product C</span>
              <span>156 sold</span>
            </li>
            <li className="flex justify-between">
              <span>Product D</span>
              <span>102 sold</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
