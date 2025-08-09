import { Button } from '@/components/ui/button';
import { Sun, Zap, Shield } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-gradient-hero">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-gradient-to-br from-blue-900/20 to-green-900/20 opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-background/60"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-solar bg-clip-text text-transparent">
                Synergy Solar
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Votre partenaire de confiance pour les solutions énergétiques, 
              la sécurité et les technologies innovantes
            </p>
          </div>

          <div className="animate-slide-up space-y-6">
            {/* Service highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="flex items-center justify-center space-x-3 p-4 bg-card rounded-lg shadow-warm">
                <Sun className="w-8 h-8 text-primary" />
                <span className="font-semibold">Énergie Solaire</span>
              </div>
              <div className="flex items-center justify-center space-x-3 p-4 bg-card rounded-lg shadow-warm">
                <Shield className="w-8 h-8 text-primary" />
                <span className="font-semibold">Sécurité</span>
              </div>
              <div className="flex items-center justify-center space-x-3 p-4 bg-card rounded-lg shadow-warm">
                <Zap className="w-8 h-8 text-primary" />
                <span className="font-semibold">Électricité</span>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 shadow-warm"
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Sun className="w-5 h-5 mr-2" />
                Découvrir nos produits
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-lg px-8 py-6"
                onClick={() => window.open('https://wa.me/+33123456789?text=Bonjour, je souhaite en savoir plus sur vos services', '_blank')}
              >
                Demander un devis
              </Button>
            </div>

            {/* Contact info */}
            <div className="text-sm text-muted-foreground pt-6">
              <p>📱 WhatsApp • 📧 Email • 📍 Service sur toute la région</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;