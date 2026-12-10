import Sidebar from "./Sidebar";

function DashboardLayout({ children }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] bg-gray-100 rounded-xl overflow-hidden">

      <Sidebar />

      <main className="p-6">
        {children}
      </main>

    </div>
  );
}

export default DashboardLayout;