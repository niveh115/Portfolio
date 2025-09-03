import Link from "next/link";

interface NavbarProps {
  activePage?: "home" | "projects" | "contact";
}

export default function Navbar({ activePage = "home" }: NavbarProps) {
  return (
    <nav className="fixed top-0 w-full bg-card/80 backdrop-blur-sm border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="text-2xl font-bold bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-transparent hover:from-purple-400 hover:to-pink-400 transition-all duration-300 cursor-pointer"
            >
              Niv Caspi
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link
                href="/"
                className={`transition-all duration-300 font-medium hover:scale-105 ${
                  activePage === "home"
                    ? "text-purple-400 border-b-2 border-purple-400"
                    : "text-foreground hover:text-purple-400"
                }`}
              >
                Home
              </Link>
              <Link
                href="/projects"
                className={`transition-all duration-300 font-medium hover:scale-105 ${
                  activePage === "projects"
                    ? "text-purple-400 border-b-2 border-purple-400"
                    : "text-foreground hover:text-purple-400"
                }`}
              >
                Projects
              </Link>
              <Link
                href="/contact"
                className={`transition-all duration-300 font-medium hover:scale-105 ${
                  activePage === "contact"
                    ? "text-purple-400 border-b-2 border-purple-400"
                    : "text-foreground hover:text-purple-400"
                }`}
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
