import { useState } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import synergyLogo from "@/assets/synergy-solar-logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Accueil", href: "#accueil" },
    { label: "Services", href: "#services" },
    { label: "Produits", href: "#produits" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        {/* Top contact bar */}
        <div className="hidden md:flex items-center justify-end py-2 text-sm text-muted-foreground border-b border-border/50">
          <div className="flex items-center space-x-6">
            <a href="tel:+237694075121" className="flex items-center space-x-2 hover:text-solar-orange transition-colors">
              <Phone className="w-4 h-4" />
              <span>+237 694 07 51 21</span>
            </a>
            <a href="mailto:info@synergysolar.cm" className="flex items-center space-x-2 hover:text-solar-orange transition-colors">
              <Mail className="w-4 h-4" />
              <span>info@synergysolar.cm</span>
            </a>
          </div>
        </div>

        {/* Main navigation */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img src={synergyLogo} alt="Synergy Solar" className="w-12 h-12" />
            <div>
              <h1 className="text-xl font-bold text-primary">Synergy Solar</h1>
              <p className="text-xs text-muted-foreground">Solutions Énergétiques</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-foreground hover:text-solar-orange transition-colors font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Button 
              variant="outline" 
              className="border-solar-orange text-solar-orange hover:bg-solar-orange hover:text-white"
            >
              Devis Gratuit
            </Button>
            <Button className="bg-gradient-solar text-white hover:shadow-solar">
              Contactez-nous
            </Button>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-foreground hover:text-solar-orange transition-colors font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="flex flex-col space-y-2 pt-4">
                <Button variant="outline" className="border-solar-orange text-solar-orange">
                  Devis Gratuit
                </Button>
                <Button className="bg-gradient-solar text-white">
                  Contactez-nous
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;