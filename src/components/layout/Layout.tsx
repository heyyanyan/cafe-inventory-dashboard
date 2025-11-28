import { Outlet, Link, useLocation } from "react-router-dom";
import { Coffee } from "lucide-react";

export default function Layout() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Coffee className="h-8 w-8 text-amber-600" />
              <h1 className="text-xl font-bold text-gray-900">
                Cafe Inventory
              </h1>
            </div>

            {/* Navigation */}
            <nav className="flex gap-1">
              <Link
                to="/dashboard"
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive("/dashboard")
                    ? "bg-amber-100 text-amber-900"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                Dashboard
              </Link>
              <Link
                to="/inventory"
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive("/inventory")
                    ? "bg-amber-100 text-amber-900"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                Inventory
              </Link>
              <Link
                to="/history"
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive("/history")
                    ? "bg-amber-100 text-amber-900"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                History
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
}
