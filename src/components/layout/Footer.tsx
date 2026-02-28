import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary-foreground rounded-full flex items-center justify-center">
                <span className="text-primary font-bold text-lg font-sans">IBC</span>
              </div>
              <span className="text-lg font-semibold">Iglesia Bautista Central</span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Una comunidad de fe, amor y servicio. Bienvenido a nuestra familia.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4 font-sans text-sm uppercase tracking-wider">Enlaces</h4>
            <div className="space-y-2">
              {[
                { name: "Inicio", path: "/" },
                { name: "Quiénes Somos", path: "/quienes-somos" },
                { name: "Ministerios", path: "/ministerios" },
                { name: "Blog", path: "/blog" },
                { name: "Contáctanos", path: "/contacto" },
                { name: "Descargas", path: "/descargas" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
  <h4 className="font-semibold mb-4 font-sans text-sm uppercase tracking-wider">
    Síguenos
  </h4>

  <div className="flex gap-4">

    {/* Facebook */}
    <a
      href="https://www.facebook.com/iebct"
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
    >
      <Facebook className="w-5 h-5" />
    </a>

    {/* Instagram */}
    <a
      href="https://www.instagram.com/centraliglesiabautista/"
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
    >
      <Instagram className="w-5 h-5" />
    </a>

    {/* YouTube */}
    <a
      href="https://www.youtube.com/@IBCTrujillo"
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
    >
      <Youtube className="w-5 h-5" />
    </a>

    {/* X */}
    <a
      href="https://x.com/IBCentral"
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
    >
      <Twitter className="w-5 h-5" />
    </a>

  </div>

  <p className="text-primary-foreground/50 text-xs mt-8">
    © {new Date().getFullYear()} Iglesia Bautista Central. Todos los derechos reservados.
  </p>
</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
