import { Link } from "@tanstack/react-router";
import { History, LogOut, Menu, User, UserCircle, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

export function Header() {
  const { user, signOut, loading } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="border-b bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <nav className="flex items-center space-x-4">
            <Link className="font-bold text-gray-900 text-xl" to="/">
              Shop
            </Link>
          </nav>

          {/* Desktop Menu */}
          <div className="hidden items-center space-x-4 md:flex">
            {loading ? (
              <div className="text-gray-500 text-sm">Loading...</div>
            ) : user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-gray-600" />
                  <span className="text-gray-700 text-sm">{user.email}</span>
                </div>
                <Link to="/profile">
                  <Button
                    className="text-gray-600 hover:text-gray-900"
                    size="sm"
                    variant="ghost"
                  >
                    <UserCircle className="mr-2 h-4 w-4" />
                    Profile
                  </Button>
                </Link>
                <Link to="/order-history">
                  <Button
                    className="text-gray-600 hover:text-gray-900"
                    size="sm"
                    variant="ghost"
                  >
                    <History className="mr-2 h-4 w-4" />
                    Order History
                  </Button>
                </Link>
                <Button
                  className="text-gray-600 hover:text-gray-900"
                  onClick={handleSignOut}
                  size="sm"
                  variant="ghost"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <Link to="/login">
                <Button size="sm" variant="default">
                  Sign In
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <Button
            className="md:hidden"
            onClick={toggleMobileMenu}
            size="icon"
            type="button"
            variant="ghost"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 h-full w-full bg-white md:hidden">
          <div className="flex h-full flex-col">
            <div className="flex h-16 items-center justify-between border-b px-4">
              <Link
                className="font-bold text-gray-900 text-xl"
                onClick={closeMobileMenu}
                to="/"
              >
                Shop
              </Link>
              <Button
                onClick={closeMobileMenu}
                size="icon"
                type="button"
                variant="ghost"
              >
                <X className="h-6 w-6" />
              </Button>
            </div>

            <div className="flex flex-1 flex-col space-y-4 py-6">
              {loading ? (
                <div className="text-gray-500 text-sm">Loading...</div>
              ) : user ? (
                <>
                  <div className="flex items-center space-x-2 border-b px-4 pb-6">
                    <User className="h-4 w-4 text-gray-600" />
                    <span className="text-gray-700 text-sm">{user.email}</span>
                  </div>
                  <div className="flex flex-col space-y-2 px-2">
                    <Link onClick={closeMobileMenu} to="/profile">
                      <Button
                        className="w-full justify-start text-gray-600 hover:text-gray-900"
                        size="sm"
                        variant="ghost"
                      >
                        <UserCircle className="mr-2 h-4 w-4" />
                        Profile
                      </Button>
                    </Link>
                    <Link onClick={closeMobileMenu} to="/order-history">
                      <Button
                        className="w-full justify-start text-gray-600 hover:text-gray-900"
                        size="sm"
                        variant="ghost"
                      >
                        <History className="mr-2 h-4 w-4" />
                        Order History
                      </Button>
                    </Link>
                    <Button
                      className="w-full justify-start text-gray-600 hover:text-gray-900"
                      onClick={handleSignOut}
                      size="sm"
                      variant="ghost"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Sign Out
                    </Button>
                  </div>
                </>
              ) : (
                <Link onClick={closeMobileMenu} to="/login">
                  <Button className="w-full" size="sm" variant="default">
                    Sign In
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
