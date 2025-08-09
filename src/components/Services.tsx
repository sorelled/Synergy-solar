import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sun, Shield, Snowflake, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Sun,
      title: 'Énergie Solaire',
      description: 'Installation et maintenance de systèmes photovoltaïques pour particuliers et entreprises',
      features: ['Générateurs solaires', 'Panneaux photovoltaïques', 'Batteries et onduleurs', 'Maintenance'],
      color: 'text-primary'
    },
    {
      icon: Shield, 
      title: 'Sécurité & Vidéosurveillance',
      description: 'Solutions complètes de surveillance et protection pour vos biens',
      features: ['Caméras solaires 4G', 'Kits vidéosurveillance', 'Caméras IP', 'Monitoring 24/7'],
      color: 'text-blue-500'
    },
    {
      icon: Snowflake,
      title: 'Froid et Climatisation',
      description: 'Appareils de refroidissement économes et écologiques',
      features: ['Climatiseurs solaires', 'Réfrigérateurs DC', 'Congélateurs', 'Ventilateurs'],
      color: 'text-cyan-500'
    },
    {
      icon: Zap,
      title: 'Électricité Générale',
      description: 'Services électriques et vente d\'équipements pour tous vos besoins',
      features: ['Contrôle électrique', 'Électroménager', 'Matériel électrique', 'Installation'],
      color: 'text-amber-500'
    }
  ];

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Nos Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Des solutions complètes pour répondre à tous vos besoins énergétiques et technologiques
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card key={index} className="group hover:shadow-warm transition-all duration-300 hover:-translate-y-2">
                <CardHeader className="text-center">
                  <div className="mx-auto w-16 h-16 bg-gradient-solar rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <IconComponent className={`w-8 h-8 text-primary-foreground`} />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => window.open(`https://wa.me/+33123456789?text=Bonjour, je souhaite en savoir plus sur vos services: ${service.title}`, '_blank')}
                  >
                    En savoir plus
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button 
            size="lg"
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Voir tous nos produits
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;