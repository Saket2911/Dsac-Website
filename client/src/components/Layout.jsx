import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  Menu,
  X,
  User,
  Trophy,
  Code,
  Calendar,
  FolderOpen,
  LayoutDashboard,
  Info,
  LogOut,
  Shield,
  LogIn,
} from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { useAuth } from "../hooks/useAuth";
import { getAvatarUrl } from "../lib/utils";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about", icon: <Info className="w-4 h-4 mr-2" /> },
  {
    name: "Daily",
    path: "/daily",
    icon: <Code className="w-4 h-4 mr-2" />,
  },
  {
    name: "Leaderboard",
    path: "/leaderboard",
    icon: <Trophy className="w-4 h-4 mr-2" />,
  },
  {
    name: "Contests",
    path: "/contests",
    icon: <Trophy className="w-4 h-4 mr-2" />,
  },
  {
    name: "Events",
    path: "/events",
    icon: <Calendar className="w-4 h-4 mr-2" />,
  },
  {
    name: "Resources",
    path: "/resources",
    icon: <FolderOpen className="w-4 h-4 mr-2" />,
  },
];

export function Layout({ children }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isAuthenticated, logout, user } = useAuth();
  const profileImageUrl = user?.profileImage
    ? getAvatarUrl(user.profileImage)
    : null;
  const isAdmin = user?.role === "admin";

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto max-w-7xl px-4 h-20 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 transition-opacity hover:opacity-80"
          >
            <img
              src="/dsac-logo-transparent.png"
              alt="DSaC Logo"
              className="h-12 w-12 object-contain"
            />
            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold text-primary leading-none">
                DSaC
              </span>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground hidden sm:block">
                Data Structures and Algorithms Club
              </span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location === link.path
                    ? "text-primary border-b-2 border-primary py-1"
                    : "text-foreground/70"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-full text-foreground/70 hover:text-primary hover:bg-primary/10 p-0 overflow-hidden"
                      aria-label="Open account menu"
                    >
                      {profileImageUrl ? (
                        <Avatar className="h-9 w-9">
                          <AvatarImage src={profileImageUrl} alt={user?.name} />
                          <AvatarFallback>
                            <User className="h-5 w-5" />
                          </AvatarFallback>
                        </Avatar>
                      ) : (
                        <User className="h-5 w-5" />
                      )}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="w-56 bg-card border-border"
                  >
                    <DropdownMenuLabel className="truncate">
                      {user?.name || "My Account"}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/profile" className="cursor-pointer">
                        <User className="mr-2 h-4 w-4" />
                        <span>Profile</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard" className="cursor-pointer">
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        <span>Dashboard</span>
                      </Link>
                    </DropdownMenuItem>
                    {isAdmin && (
                      <DropdownMenuItem asChild>
                        <Link href="/admin" className="cursor-pointer">
                          <Shield className="mr-2 h-4 w-4" />
                          <span>Admin Panel</span>
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="cursor-pointer text-destructive focus:text-destructive"
                      onClick={logout}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Button
                  asChild
                  className="bg-primary hover:bg-secondary text-primary-foreground font-medium px-6 rounded-full transition-all duration-300 shadow-[0_4px_14px_rgba(198,167,94,0.3)] hover:shadow-[0_6px_20px_rgba(168,137,61,0.4)]"
                >
                  <Link href="/profile">Profile</Link>
                </Button>
              </>
            ) : (
              <Button
                asChild
                className="bg-primary hover:bg-secondary text-primary-foreground font-medium px-6 rounded-full"
              >
                <Link href="/login">
                  <LogIn className="w-4 h-4 mr-2" />
                  Sign In
                </Link>
              </Button>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            className="lg:hidden p-2 text-foreground/70"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-background py-4 px-4 shadow-lg absolute w-full left-0 max-h-[80vh] overflow-y-auto">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={closeMobileMenu}
                  className={`text-base font-medium px-4 py-3 rounded-lg transition-colors flex items-center ${
                    location === link.path
                      ? "bg-primary/10 text-primary"
                      : "text-foreground/70 hover:bg-card hover:text-foreground"
                  }`}
                >
                  {link.icon} {link.name}
                </Link>
              ))}

              <div className="h-px bg-border my-2 w-full" />

              {isAuthenticated ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={closeMobileMenu}
                    className="text-base font-medium px-4 py-3 rounded-lg transition-colors flex items-center text-foreground/70 hover:bg-card hover:text-foreground"
                  >
                    <LayoutDashboard className="w-4 h-4 mr-2" /> Dashboard
                  </Link>
                  <Link
                    href="/profile"
                    onClick={closeMobileMenu}
                    className={`text-base font-medium px-4 py-3 rounded-lg transition-colors flex items-center ${
                      location === "/profile"
                        ? "bg-primary/10 text-primary"
                        : "text-foreground/70 hover:bg-card hover:text-foreground"
                    }`}
                  >
                    {profileImageUrl ? (
                      <Avatar className="w-5 h-5 mr-2">
                        <AvatarImage src={profileImageUrl} alt={user?.name} />
                        <AvatarFallback className="bg-primary/10 text-primary text-[10px]">
                          {user?.name?.[0]?.toUpperCase() || "U"}
                        </AvatarFallback>
                      </Avatar>
                    ) : (
                      <User className="w-4 h-4 mr-2" />
                    )}
                    Profile
                  </Link>
                  {isAdmin && (
                    <Link
                      href="/admin"
                      onClick={closeMobileMenu}
                      className="text-base font-medium px-4 py-3 rounded-lg transition-colors flex items-center text-foreground/70 hover:bg-card hover:text-foreground"
                    >
                      <Shield className="w-4 h-4 mr-2" /> Admin Panel
                    </Link>
                  )}
                  <Button
                    variant="ghost"
                    className="w-full text-destructive hover:bg-destructive/10 mt-1 gap-2"
                    onClick={() => {
                      logout();
                      closeMobileMenu();
                    }}
                  >
                    <LogOut className="w-4 h-4" /> Log out
                  </Button>
                </>
              ) : (
                <Button
                  asChild
                  className="bg-primary w-full text-primary-foreground mt-2"
                  onClick={closeMobileMenu}
                >
                  <Link href="/login">
                    <LogIn className="w-4 h-4 mr-2" /> Sign In
                  </Link>
                </Button>
              )}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4">{children}</main>

      <footer className="border-t border-border mt-auto bg-card">
        <div className="container mx-auto max-w-7xl px-4 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <img
              src="/dsac-logo-transparent.png"
              alt="DSaC Logo"
              className="h-10 w-10 opacity-80"
            />
            <p className="text-sm text-muted-foreground font-medium">
              &copy; {new Date().getFullYear()} DSaC. Empowering students
              through technology.
            </p>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/about" className="hover:text-primary transition-colors">
              About
            </Link>
            <Link
              href="/events"
              className="hover:text-primary transition-colors"
            >
              Events
            </Link>
            <Link
              href="/resources"
              className="hover:text-primary transition-colors"
            >
              Resources
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
