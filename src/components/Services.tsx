import { Zap, Shield, Snowflake, Cpu, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Zap,
      title: "Énergie Solaire",
      description: "Solutions photovoltaïques complètes pour votre autonomie énergétique",
      features: [
        "Installation de panneaux solaires",
        "Systèmes de stockage d'énergie", 
        "Maintenance et suivi",
        "Études de faisabilité"
      ],
      color: "from-solar-orange to-solar-orange-light"
    },
    {
      icon: Shield,
      title: "Sécurité & Vidéosurveillance",
      description: "Systèmes de sécurité avancés pour protéger vos biens",
      features: [
        "Caméras de surveillance HD",
        "Systèmes d'alarme",
        "Contrôle d'accès",
        "Monitoring 24/7"
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Snowflake,
      title: "Froid & Climatisation",
      description: "Solutions de climatisation et réfrigération éco-énergétiques",
      features: [
        "Climatiseurs solaires",
        "Systèmes de réfrigération",
        "Maintenance climatisation",
        "Optimisation énergétique"
      ],
      color: "from-cyan-500 to-blue-500"
    },
    {
      icon: Cpu,
      title: "Électricité Générale",
      description: "Services électriques complets pour tous vos besoins",
      features: [
        "Installation électrique",
        "Câblage domestique",
        "Dépannage électrique",
        "Mise aux normes"
      ],
      color: "from-primary to-primary-light"
    }
  ];

  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-solar-orange/10 text-solar-orange mb-4">
            <span className="text-sm font-medium">Nos Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Solutions Complètes
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Améliorez votre indépendance énergétique et réduisez vos coûts avec Synergy Solar. 
            Nos services apportent des solutions vertes et adaptées à vos besoins.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-card-hover transition-all duration-300 bg-gradient-card border-0 overflow-hidden">
              <CardHeader className="pb-4">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl text-primary mb-2">{service.title}</CardTitle>
                <CardDescription className="text-base text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-solar-orange rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  variant="outline" 
                  className="group-hover:border-solar-orange group-hover:text-solar-orange transition-colors"
                >
                  En savoir plus
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quality assurance section */}
        <div className="bg-gradient-hero rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">
            Pourquoi choisir Synergy Solar ?
          </h3>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Notre engagement : vous fournir des solutions énergétiques durables, 
            fiables et adaptées à vos besoins spécifiques.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {["Autonomie", "Économique", "Durable", "Fiable"].map((quality, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold text-solar-orange mb-2">{quality}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;