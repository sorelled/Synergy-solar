import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, MessageCircle, Mail, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Téléphone',
      value: '+33 1 23 45 67 89',
      action: () => window.open('tel:+33123456789')
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: '+33 1 23 45 67 89',
      action: () => window.open('https://wa.me/+33123456789?text=Bonjour, je souhaite vous contacter')
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'contact@synergie-solaire.fr',
      action: () => window.open('mailto:contact@synergie-solaire.fr')
    },
    {
      icon: MapPin,
      title: 'Localisation',
      value: 'Service sur toute la région',
      action: () => {}
    }
  ];

  const workingHours = [
    { day: 'Lundi - Vendredi', hours: '8h00 - 18h00' },
    { day: 'Samedi', hours: '9h00 - 17h00' },
    { day: 'Dimanche', hours: 'Sur rendez-vous' }
  ];

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Contactez-nous</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Notre équipe est à votre disposition pour répondre à toutes vos questions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Cards */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon;
              return (
                <Card key={index} className="group hover:shadow-warm transition-all cursor-pointer" onClick={info.action}>
                  <CardHeader className="text-center">
                    <div className="mx-auto w-12 h-12 bg-gradient-solar rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-lg">{info.title}</CardTitle>
                    <CardDescription className="text-base font-medium">
                      {info.value}
                    </CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>

          {/* Working Hours */}
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-gradient-solar rounded-full flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-primary-foreground" />
              </div>
              <CardTitle>Horaires d'ouverture</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {workingHours.map((schedule, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                  <span className="font-medium">{schedule.day}</span>
                  <span className="text-muted-foreground">{schedule.hours}</span>
                </div>
              ))}
              <div className="pt-4">
                <Button 
                  className="w-full"
                  onClick={() => window.open('https://wa.me/+33123456789?text=Bonjour, je souhaite prendre rendez-vous')}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Prendre rendez-vous
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-gradient-solar rounded-lg p-8 text-primary-foreground">
          <h3 className="text-2xl font-bold mb-4">Prêt à passer au solaire ?</h3>
          <p className="text-lg mb-6 opacity-90">
            Contactez-nous dès maintenant pour un devis gratuit et personnalisé
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="secondary" 
              size="lg"
              onClick={() => window.open('https://wa.me/+33123456789?text=Bonjour, je souhaite un devis gratuit')}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Devis gratuit
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="bg-white/10 border-white/30 text-white hover:bg-white/20"
              onClick={() => window.open('tel:+33123456789')}
            >
              <Phone className="w-5 h-5 mr-2" />
              Appeler maintenant
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;