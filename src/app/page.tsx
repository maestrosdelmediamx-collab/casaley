
import Image from "next/image";
import Link from "next/link";
import {
  Trophy,
  Store,
  Users,
  TabletSmartphone,
  ShoppingBasket,
  MonitorPlay,
  Laptop,
  Mail,
  MousePointerClick,
  Target,
  Database,
  LineChart,
  ChevronRight,
  Bus,
  Route,
  TrendingUp,
  ClipboardCheck,
  Calendar,
  Map,
  Building,
  Heart,
  Briefcase,
  HandHelping,
  Truck,
  Smartphone,
  Landmark,
  Plane,
  Building2,
  Train,
  ParkingCircle,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { AdCalculator } from "@/components/ad-calculator";
import { AdCarousel } from "@/components/ad-carousel";

export default function Home() {
  const stats = [
    {
      icon: <Trophy className="h-10 w-10 text-secondary transition-transform duration-300 group-hover:scale-110" />,
      value: "Top 3",
      label: "Retailer en México",
    },
    {
      icon: <Store className="h-10 w-10 text-secondary transition-transform duration-300 group-hover:scale-110" />,
      value: "+400",
      label: "Puntos de Venta",
    },
    {
      icon: <Users className="h-10 w-10 text-secondary transition-transform duration-300 group-hover:scale-110" />,
      value: "+600M",
      label: "Clientes Anuales",
    },
    {
      icon: <TabletSmartphone className="h-10 w-10 text-secondary transition-transform duration-300 group-hover:scale-110" />,
      value: "+10M",
      label: "Usuarios Digitales",
    },
    {
      icon: <Route className="h-10 w-10 text-secondary transition-transform duration-300 group-hover:scale-110" />,
      value: "+2,000",
      label: "Rutas Urbanas",
    },
    {
      icon: <Users className="h-10 w-10 text-secondary transition-transform duration-300 group-hover:scale-110" />,
      value: "+1.5M",
      label: "Pasajeros Diarios",
    },
  ];

  const inStoreSolutions = [
    {
      icon: <ShoppingBasket className="h-6 w-6 text-secondary" />,
      title: "Publicidad en Pasillos",
      description: "Impacta a los clientes en el momento de decisión de compra con cabeceras, stoppers y más.",
    },
    {
      icon: <MonitorPlay className="h-6 w-6 text-secondary" />,
      title: "Pantallas Digitales (DOOH)",
      description: "Contenido dinámico en zonas de alto tráfico como accesos, pasillos principales y línea de cajas.",
    },
    {
      icon: <Users className="h-6 w-6 text-secondary" />,
      title: "Activaciones y Experiencias",
      description: "Crea experiencias de marca memorables con sampling, demostraciones y eventos especiales."
    }
  ];

  const digitalSolutions = [
    {
      icon: <Laptop className="h-6 w-6 text-secondary" />,
      title: "Banners y Pop-ups",
      description: "Posiciona tu marca en casaley.com.mx y la App con anuncios destacados en home, categorías y resultados de búsqueda.",
    },
    {
      icon: <Mail className="h-6 w-6 text-secondary" />,
      title: "Email Marketing Directo",
      description: "Comunica tus promociones a la base de datos segmentada del programa de lealtad Mi Casa Ley.",
    },
    {
      icon: <MousePointerClick className="h-6 w-6 text-secondary" />,
      title: "Display Programático (Off-site)",
      description: "Alcanza a nuestras audiencias de compradores en el ecosistema digital extendido, más allá de nuestros sitios."
    }
  ];

  const audienceFeatures = [
    {
      icon: <Target className="h-8 w-8 text-secondary" />,
      title: "Segmentación Avanzada",
      description: "Crea audiencias basadas en comportamiento de compra real y first-party data.",
    },
    {
      icon: <Database className="h-8 w-8 text-secondary" />,
      title: "Data de 'Mi Casa Ley'",
      description: "Aprovecha los insights del programa de lealtad.",
    },
    {
      icon: <LineChart className="h-8 w-8 text-secondary" />,
      title: "Medición Omnicanal",
      description: "Mide el impacto real de tus campañas tanto en el mundo físico como digital.",
    },
  ];

  const funFacts = [
    {
      icon: <Calendar className="h-10 w-10 text-secondary group-hover:text-primary transition-colors" />,
      title: "Fundada en 1954",
      description: "Una historia de más de 70 años que comenzó en Culiacán, Sinaloa.",
    },
    {
      icon: <Map className="h-10 w-10 text-secondary group-hover:text-primary transition-colors" />,
      title: "Presencia en +70 Ciudades",
      description: "Operamos en 10 estados, llevando nuestra oferta a millones de clientes.",
    },
    {
      icon: <Building className="h-10 w-10 text-secondary group-hover:text-primary transition-colors" />,
      title: "Múltiples Formatos",
      description: "Nos adaptamos con formatos como Casa Ley, Super Ley y Ley Mayoreo.",
    },
    {
      icon: <Heart className="h-10 w-10 text-secondary group-hover:text-primary transition-colors" />,
      title: "La Mejor Experiencia",
      description: "Nuestra misión es ofrecer la mejor experiencia de compra a nuestros clientes.",
    },
     {
      icon: <Briefcase className="h-10 w-10 text-secondary group-hover:text-primary transition-colors" />,
      title: "+30,000 Colaboradores",
      description: "Somos una de las principales fuentes de empleo en el noroeste de México.",
    },
    {
      icon: <HandHelping className="h-10 w-10 text-secondary group-hover:text-primary transition-colors" />,
      title: "Fundación Casa Ley",
      description: "Comprometidos con el bienestar social a través de programas de apoyo comunitario.",
    },
    {
      icon: <Truck className="h-10 w-10 text-secondary group-hover:text-primary transition-colors" />,
      title: "Proveedores Locales",
      description: "Impulsamos las economías regionales apoyando a miles de productores locales.",
    },
    {
      icon: <Smartphone className="h-10 w-10 text-secondary group-hover:text-primary transition-colors" />,
      title: "App Mi Casa Ley",
      description: "Digitalizamos la experiencia de lealtad con ofertas y beneficios exclusivos.",
    },
  ];

  const adTypes = [
    { icon: <ShoppingBasket className="w-8 h-8 text-white" />, name: 'Cabeceras' },
    { icon: <MonitorPlay className="w-8 h-8 text-white" />, name: 'Pantallas' },
    { icon: <Laptop className="w-8 h-8 text-white" />, name: 'Banners Web' },
    { icon: <Mail className="w-8 h-8 text-white" />, name: 'Escaparate' },
    { icon: <MonitorPlay className="w-8 h-8 text-white" />, name: 'Tele en punto de venta' },
    { icon: <Users className="w-8 h-8 text-white" />, name: 'Activaciones' },
    { icon: <Bus className="w-8 h-8 text-white" />, name: 'Anuncio en Buses' },
  ];
  
  const successStats = [
    {
      icon: <TrendingUp className="h-8 w-8 text-secondary" />,
      value: "+25%",
      label: "Aumento en solicitudes de inscripción",
    },
    {
      icon: <Users className="h-8 w-8 text-secondary" />,
      value: "+15M",
      label: "Impactos totales de campaña",
    },
    {
      icon: <ClipboardCheck className="h-8 w-8 text-secondary" />,
      value: "80%",
      label: "de la audiencia alcanzada eran familias",
    },
  ];

  const extendedReachSolutions = [
    {
      icon: <Landmark className="h-10 w-10 text-secondary" />,
      title: "Espectaculares en Avenidas",
      description: "Máxima visibilidad en las arterias más importantes de la ciudad."
    },
    {
      icon: <Plane className="h-10 w-10 text-secondary" />,
      title: "Pantallas en Aeropuertos",
      description: "Impacta a una audiencia cautiva y de alto valor en salas de espera y pasillos."
    },
    {
      icon: <Bus className="h-10 w-10 text-secondary" />,
      title: "Publicidad en Autobuses",
      description: "Tu marca en movimiento, recorriendo las principales rutas urbanas."
    },
    {
      icon: <Building2 className="h-10 w-10 text-secondary" />,
      title: "DOOH en Centros Comerciales",
      description: "Llega a los consumidores en un entorno de compra y ocio."
    },
    {
      icon: <Train className="h-10 w-10 text-secondary" />,
      title: "Mobiliario Urbano",
      description: "Presencia constante en paradas de autobús, estaciones y puntos clave."
    },
    {
      icon: <ParkingCircle className="h-10 w-10 text-secondary" />,
      title: "Pantallas en Estacionamientos",
      description: "Captura la atención del cliente justo antes o después de su visita a la tienda."
    }
  ];
  
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-mall-screen');
  const digitalSolutionsImage = PlaceHolderImages.find(p => p.id === 'solutions-digital');
  const inStoreSolutionsImage = PlaceHolderImages.find(p => p.id === 'solutions-in-store');
  const partnerDoohImage = PlaceHolderImages.find(p => p.id === 'partner-dooh');
  const audienceImage = PlaceHolderImages.find(p => p.id === 'audience');
  const successStoryImage = PlaceHolderImages.find(p => p.id === 'success-story-university');


  return (
    <>
      <section className="relative bg-card overflow-hidden">
        <Image
          src={heroImage?.imageUrl!}
          alt="Supermercado"
          fill
          className="object-cover opacity-20"
          priority
          data-ai-hint={heroImage?.imageHint}
        />
         <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
        <div className="relative container grid md:grid-cols-2 items-center min-h-[70vh]">
          <div className="space-y-6 text-left">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-primary">Conecta tu marca con millones de clientes</span>
              <span className="text-secondary"> en el momento correcto.</span>
            </h1>
            <p className="max-w-xl text-lg text-foreground md:text-xl">
              Somos la plataforma de Retail Media Omnicanal de Grupo Casa Ley.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg">
                <Link href="#solutions">Nuestras Soluciones</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="#contact">Contactar Ventas</Link>
              </Button>
            </div>
          </div>
           <div className="hidden md:flex justify-center">
             <AdCarousel adTypes={adTypes} />
          </div>
        </div>
      </section>

      <section id="about" className="bg-background">
        <div className="container text-center">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Nuestro Alcance en Números
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              La escala de Grupo Casa Ley a tu disposición.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center group">
                <CardContent className="pt-6">
                  <div className="flex justify-center">{stat.icon}</div>
                  <p className="mt-4 text-3xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="solutions" className="bg-card">
        <div className="container space-y-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Soluciones Publicitarias de Casa Ley
            </h2>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
              Desde el pasillo de la tienda hasta la palma de su mano, conecta con tus clientes en cada punto de contacto de su journey de compra.
            </p>
          </div>
          
          {/* Digital Solutions Section */}
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="relative aspect-video rounded-xl overflow-hidden md:order-last">
              <Image
                src={digitalSolutionsImage?.imageUrl!}
                alt="Publicidad digital en Casa Ley"
                fill
                className="object-cover"
                data-ai-hint={digitalSolutionsImage?.imageHint}
              />
            </div>
            <div className="space-y-6 text-left md:order-first">
              <h3 className="text-2xl font-bold text-primary">Soluciones Digitales (Online)</h3>
              <p className="text-muted-foreground">
                Llega a millones de usuarios en nuestro e-commerce, app móvil y a través de campañas de email y display programático. Impacta al consumidor durante su fase de descubrimiento y consideración.
              </p>
               <ul className="space-y-4">
                {digitalSolutions.map((solution, index) => (
                  <li key={index} className="flex items-start gap-4">
                    {solution.icon}
                    <div>
                      <h4 className="font-semibold">{solution.title}</h4>
                      <p className="text-sm text-muted-foreground">{solution.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* In-Store Solutions Section */}
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="relative aspect-video rounded-xl overflow-hidden">
              <Image
                src={inStoreSolutionsImage?.imageUrl!}
                alt="Publicidad en tienda Casa Ley"
                fill
                className="object-cover"
                data-ai-hint={inStoreSolutionsImage?.imageHint}
              />
            </div>
            <div className="space-y-6 text-left">
              <h3 className="text-2xl font-bold text-primary">Soluciones en Tienda (Offline)</h3>
              <p className="text-muted-foreground">
                Captura la atención de los compradores con formatos de alto impacto en el punto de venta. Casa Ley Media te ayuda a estar presente en el momento clave de la decisión de compra.
              </p>
              <ul className="space-y-4">
                {inStoreSolutions.map((solution, index) => (
                  <li key={index} className="flex items-start gap-4">
                    {solution.icon}
                    <div>
                      <h4 className="font-semibold">{solution.title}</h4>
                      <p className="text-sm text-muted-foreground">{solution.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

       <section id="extended-reach" className="bg-background">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Alcance Extendido: Publicidad Exterior (DOOH)
            </h2>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
              A través de nuestros socios estratégicos, llevamos tu marca más allá de la tienda a miles de puntos de contacto de alto impacto en el día a día de la ciudad.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {extendedReachSolutions.map((solution) => (
              <Card key={solution.title} className="text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4">{solution.icon}</div>
                  <CardTitle className="text-lg">{solution.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{solution.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="audience" className="bg-card">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-video rounded-xl overflow-hidden order-last">
              <Image
                src={audienceImage?.imageUrl!}
                alt="Audiencias y data"
                fill
                className="object-cover"
                data-ai-hint={audienceImage?.imageHint}
              />
            </div>
            <div className="space-y-6 text-left">
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Audiencias e Inteligencia
              </h2>
              <p className="text-lg text-muted-foreground">
                Utilizamos el poder de nuestra first-party data del programa de lealtad 'Mi Casa Ley' para que conectes con el cliente ideal.
              </p>
              <div className="space-y-4">
                {audienceFeatures.map((feature, index) => (
                   <div key={index} className="flex gap-4">
                    {feature.icon}
                     <div>
                       <h4 className="font-semibold">{feature.title}</h4>
                       <p className="text-sm text-muted-foreground">{feature.description}</p>
                     </div>
                   </div>
                ))}
              </div>
            </div>
          </div>
      </section>

      <section id="fun-facts" className="bg-background">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              ¿Sabías que...?
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Conoce más sobre la historia y el impacto de Casa Ley en México.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {funFacts.map((fact) => (
              <Card key={fact.title} className="text-center group hover:bg-muted/50 transition-colors">
                <CardHeader>
                  <div className="flex justify-center mb-4">{fact.icon}</div>
                  <CardTitle>{fact.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{fact.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="success-story" className="bg-card">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-video rounded-xl overflow-hidden">
              <Image
                src={successStoryImage?.imageUrl!}
                alt="Caso de éxito de universidad"
                fill
                className="object-cover"
                data-ai-hint={successStoryImage?.imageHint}
              />
            </div>
            <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Caso de Éxito: Universidad Privada Aumenta su Matrícula
                </h2>
                <div className="space-y-4">
                    <div>
                        <h4 className="font-bold text-primary">El Reto</h4>
                        <p className="text-muted-foreground">Una prestigiosa universidad privada buscaba incrementar su número de inscripciones para el nuevo ciclo escolar, llegando a familias con hijos en edad universitaria.</p>
                    </div>
                    <div>
                        <h4 className="font-bold text-primary">La Solución Omnicanal</h4>
                        <p className="text-muted-foreground">Se diseñó una campaña de 3 meses con una inversión de $150,000 MXN, combinando formatos digitales y en tienda para alcanzar a los padres de familia, principales tomadores de decisión.</p>
                        
                        <Accordion type="multiple" className="w-full mt-4">
                          <AccordionItem value="item-1">
                            <AccordionTrigger className="font-semibold">Formatos Digitales (Online)</AccordionTrigger>
                            <AccordionContent>
                              <ul className="list-disc list-inside text-muted-foreground space-y-1 pl-2">
                                <li>Display Ads (banners) en casaley.com.mx.</li>
                                <li>Email marketing a segmentos de ‘Mi Casa Ley’.</li>
                              </ul>
                            </AccordionContent>
                          </AccordionItem>
                          <AccordionItem value="item-2">
                            <AccordionTrigger className="font-semibold">Formatos en Tienda y Exterior (Offline)</AccordionTrigger>
                            <AccordionContent>
                              <ul className="list-disc list-inside text-muted-foreground space-y-1 pl-2">
                                <li>DOOH en autobuses y tiendas Casa Ley.</li>
                                <li>Activaciones y sampling en tiendas clave.</li>
                              </ul>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                  {successStats.map((stat, index) => (
                    <div key={index} className="bg-background p-4 rounded-lg">
                      <div className="flex justify-center mb-2">{stat.icon}</div>
                      <p className="font-bold text-xl">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
            </div>
          </div>
      </section>

      <section id="contact" className="bg-background">
        <div className="container">
          <AdCalculator />
        </div>
      </section>
    </>
  );
}
    
    
    

    







