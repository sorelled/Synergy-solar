import { ArrowRight, Zap, Shield, Snowflake, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-solar-services.jpg";

const Hero = () => {
  const services = [
    { icon: Zap, label: "Énergie Solaire" },
    { icon: Shield, label: "Sécurité & Vidéosurveillance" },
    { icon: Snowflake, label: "Froid & Climatisation" },
    { icon: Cpu, label: "Électricité Générale" },
  ];

  return (
    <section id="accueil" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-hero">
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
      
      {/* Hero Image */}
      <div className="absolute right-0 top-0 w-1/2 h-full hidden lg:block">
        <img 
          src={heroImage} 
          alt="Synergy Solar Services" 
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-primary/50"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          {/* Welcome badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white mb-6">
            <span className="text-sm font-medium">Bienvenue chez Synergy Solar !</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Nous sommes
            <br />
            <span className="bg-gradient-to-r from-solar-orange to-solar-orange-light bg-clip-text text-transparent">
              Innovants
            </span>
            <br />
            <span className="bg-gradient-to-r from-solar-orange to-solar-orange-light bg-clip-text text-transparent">
              Fiables
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-2xl">
            Illuminez votre vie avec nous! Passez à l'énergie solaire propre sans effort. 
            Des solutions énergétiques complètes et sur mesure pour vous.
            <br />
            <span className="text-solar-orange font-semibold">
              Rejoignez-nous pour "Illuminer l'avenir" !
            </span>
          </p>

          {/* Service icons */}
          <div className="flex flex-wrap gap-4 mb-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 text-white"
              >
                <service.icon className="w-5 h-5 text-solar-orange" />
                <span className="text-sm font-medium">{service.label}</span>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg"
              className="bg-gradient-solar text-white hover:shadow-solar text-lg px-8 py-6 h-auto"
            >
              Contactez-nous
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-6 h-auto"
            >
              Nos Services
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-col sm:flex-row gap-6 mt-12 pt-8 border-t border-white/20">
            <div className="text-center sm:text-left">
              <div className="text-3xl font-bold text-solar-orange">500+</div>
              <div className="text-white/80">Projets Réalisés</div>
            </div>
            <div className="text-center sm:text-left">
              <div className="text-3xl font-bold text-solar-orange">10+</div>
              <div className="text-white/80">Années d'Expérience</div>
            </div>
            <div className="text-center sm:text-left">
              <div className="text-3xl font-bold text-solar-orange">24/7</div>
              <div className="text-white/80">Support Client</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
};

export default Hero;