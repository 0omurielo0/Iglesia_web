import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const ministries = [
  { name: "Unión Femenil Misionera", slug: "union-femenil-misionera" },
  { name: "Unión Juvenil Misionera", slug: "union-juvenil-misionera" },
  { name: "Unión Varonil Misionera", slug: "union-varonil-misionera" },
  { name: "Evangelismo y Misiones", slug: "evangelismo-y-misiones" },
  { name: "Ministerio de Niños", slug: "ministerio-de-ninos" },
  { name: "Embajadores del Rey", slug: "embajadores-del-rey" },
  { name: "Sociedad Auxiliar de Niñas", slug: "sociedad-auxiliar-de-ninas" },
];

const navLinks = [
  { name: "Inicio", path: "/" },
  { name: "Quiénes Somos", path: "/quienes-somos" },
  { name: "Ministerios", path: "/ministerios", hasDropdown: true },
  { name: "Blog", path: "/blog" },
  { name: "Contáctanos", path: "/contacto" },
  { name: "Descargas", path: "/descargas" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [ministryOpen, setMinistryOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 text-white backdrop-blur-md border-b border-yellow-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-lg">IBC</span>
            </div>
            <span className="text-lg font-semibold tracking-tight hidden sm:block">
              Iglesia Bautista Central
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">

            {/* Links */}
            <div className="flex items-center gap-1">
              {navLinks.map((link) =>
                link.hasDropdown ? (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setMinistryOpen(true)}
                    onMouseLeave={() => setMinistryOpen(false)}
                  >
                    <button
                      className={cn(
                        "inline-flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-md transition-all",
                        location.pathname.startsWith("/ministerios")
                          ? "bg-yellow-400 text-black"
                          : "hover:text-yellow-400"
                      )}
                    >
                      {link.name}
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>

                    <AnimatePresence>
                      {ministryOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 mt-2 w-64 bg-black border border-yellow-400 rounded-lg shadow-xl overflow-hidden"
                        >
                          <Link
                            to="/ministerios"
                            className="block px-4 py-3 text-sm font-semibold border-b border-yellow-400 hover:bg-yellow-400 hover:text-black transition"
                          >
                            Todos los Ministerios
                          </Link>

                          {ministries.map((m) => (
                            <Link
                              key={m.slug}
                              to={`/ministerios/${m.slug}`}
                              className="block px-4 py-2.5 text-sm hover:bg-yellow-400 hover:text-black transition"
                            >
                              {m.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={cn(
                      "px-4 py-2 text-sm font-medium rounded-md transition-all",
                      location.pathname === link.path
                        ? "bg-yellow-400 text-black"
                        : "hover:text-yellow-400"
                    )}
                  >
                    {link.name}
                  </Link>
                )
              )}
            </div>

            {/* Dirección */}
            <div className="flex items-center gap-2 text-sm text-yellow-400 border-l border-yellow-400 pl-6">
              <MapPin className="w-4 h-4" />
              <span>Av España 399 - Trujillo</span>
            </div>

          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 rounded-md hover:bg-yellow-400 hover:text-black transition"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden border-t border-yellow-400 bg-black overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) =>
                link.hasDropdown ? (
                  <div key={link.name}>
                    <button
                      onClick={() => setMinistryOpen(!ministryOpen)}
                      className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-md hover:bg-yellow-400 hover:text-black transition"
                    >
                      {link.name}
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform",
                          ministryOpen && "rotate-180"
                        )}
                      />
                    </button>

                    <AnimatePresence>
                      {ministryOpen && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          className="overflow-hidden pl-4"
                        >
                          <Link
                            to="/ministerios"
                            onClick={() => setMobileOpen(false)}
                            className="block px-4 py-2 text-sm rounded-md hover:bg-yellow-400 hover:text-black"
                          >
                            Todos los Ministerios
                          </Link>

                          {ministries.map((m) => (
                            <Link
                              key={m.slug}
                              to={`/ministerios/${m.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="block px-4 py-2 text-sm rounded-md hover:bg-yellow-400 hover:text-black"
                            >
                              {m.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "block px-4 py-3 text-sm font-medium rounded-md transition",
                      location.pathname === link.path
                        ? "bg-yellow-400 text-black"
                        : "hover:bg-yellow-400 hover:text-black"
                    )}
                  >
                    {link.name}
                  </Link>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;