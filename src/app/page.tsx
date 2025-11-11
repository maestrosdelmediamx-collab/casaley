import Image from "next/image";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Timeline, TimelineItem } from "@/components/timeline";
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
import { ImageCarousel } from "@/components/image-carousel";
import type { LucideIcon } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

const Icon = ({ name, ...props }: { name: keyof typeof LucideIcons } & Omit<React.ComponentProps<LucideIcon>, "name">) => {
  const LucideIcon = LucideIcons[name] as LucideIcon;
  if (!LucideIcon) return null;
  return <LucideIcon {...props} />;
};


export default function Home() {
  const stats = [
    {
      iconName: "Trophy" as const,
      value: "Top 3",
      label: "Retailer en México",
    },
    {
      iconName: "Store" as const,
      value: "+400",
      label: "Puntos de Venta",
    },
    {
      iconName: "Users" as const,
      value: "+600M",
      label: "Clientes Anuales",
    },
    {
      iconName: "TabletSmartphone" as const,
      value: "+10M",
      label: "Usuarios Digitales",
    },
    {
      iconName: "Route" as const,
      value: "+2,000",
      label: "Rutas Urbanas",
    },
    {
      iconName: "Users" as const,
      value: "+1.5M",
      label: "Pasajeros Diarios",
    },
  ];

  const inStoreSolutions = [
    {
      iconName: "ShoppingBasket" as const,
      title: "Publicidad en Pasillos",
      description: "Impacta a los clientes en el momento de decisión de compra con cabeceras, stoppers y más.",
    },
    {
      iconName: "MonitorPlay" as const,
      title: "Pantallas Digitales (DOOH)",
      description: "Contenido dinámico en zonas de alto tráfico como accesos, pasillos principales y línea de cajas.",
    },
    {
      iconName: "Users" as const,
      title: "Activaciones y Experiencias",
      description: "Crea experiencias de marca memorables con sampling, demostraciones y eventos especiales."
    }
  ];

  const timelineSteps = [
    {
      iconName: "Handshake" as const,
      title: "1. Contacto y Descubrimiento",
      description: "Iniciamos con una reunión para entender tus objetivos de negocio y KPIs. ¿Buscas awareness, consideración o conversión?",
    },
    {
      iconName: "Target" as const,
      title: "2. Definición de Audiencia",
      description: "Utilizamos nuestra first-party data para identificar y segmentar a tu audiencia ideal basándonos en su comportamiento de compra.",
    },
    {
      iconName: "Lightbulb" as const,
      title: "3. Propuesta Estratégica",
      description: "Te presentamos una estrategia omnicanal a la medida, seleccionando los formatos (en tienda, digital, exterior) de mayor impacto para tu público.",
    },
    {
      iconName: "FileText" as const,
      title: "4. Plan de Medios y Contratación",
      description: "Detallamos el alcance, la frecuencia, los costos y los entregables. Formalizamos la colaboración para dar inicio a la campaña.",
    },
    {
      iconName: "Rocket" as const,
      title: "5. Lanzamiento de Campaña",
      description: "Nuestro equipo se encarga de la implementación y ejecución impecable en todos los puntos de contacto definidos.",
    },
    {
      iconName: "Repeat" as const,
      title: "6. Monitoreo y Optimización",
      description: "Supervisamos el rendimiento de la campaña en tiempo real, realizando ajustes para maximizar los resultados y el retorno de inversión.",
    },
    {
      iconName: "BarChart3" as const,
      title: "7. Reporte de Resultados",
      description: "Al finalizar, te entregamos un reporte detallado con el análisis del desempeño de la campaña, midiendo el impacto en ventas (ROAS).",
    },
    {
      iconName: "Flag" as const,
      title: "8. Siguientes Pasos",
      description: "Analizamos los aprendizajes y planificamos futuras campañas para seguir construyendo el éxito de tu marca con Casa Ley Media.",
    }
  ];

  const funFacts = [
    {
      iconName: "Calendar" as const,
      title: "Fundada en 1954",
      description: "Una historia de más de 70 años que comenzó en Culiacán, Sinaloa.",
    },
    {
      iconName: "Map" as const,
      title: "Presencia en +70 Ciudades",
      description: "Operamos en 10 estados, llevando nuestra oferta a millones de clientes.",
    },
    {
      iconName: "Building" as const,
      title: "Múltiples Formatos",
      description: "Nos adaptamos con formatos como Casa Ley, Super Ley y Ley Mayoreo.",
    },
    {
      iconName: "Heart" as const,
      title: "La Mejor Experiencia",
      description: "Nuestra misión es ofrecer la mejor experiencia de compra a nuestros clientes.",
    },
     {
      iconName: "Briefcase" as const,
      title: "+30,000 Colaboradores",
      description: "Somos una de las principales fuentes de empleo en el noroeste de México.",
    },
    {
      iconName: "HandHelping" as const,
      title: "Fundación Casa Ley",
      description: "Comprometidos con el bienestar social a través de programas de apoyo comunitario.",
    },
    {
      iconName: "Truck" as const,
      title: "Proveedores Locales",
      description: "Impulsamos las economías regionales apoyando a miles de productores locales.",
    },
    {
      iconName: "Smartphone" as const,
      title: "App Mi Casa Ley",
      description: "Digitalizamos la experiencia de lealtad con ofertas y beneficios exclusivos.",
    },
  ];

  const adTypes = [
    { iconName: 'ShoppingBasket' as const, name: 'Cabeceras' },
    { iconName: 'MonitorPlay' as const, name: 'Pantallas' },
    { iconName: 'Laptop' as const, name: 'Banners Web' },
    { iconName: 'Mail' as const, name: 'Escaparate' },
    { iconName: 'MonitorPlay' as const, name: 'Tele en punto de venta' },
    { iconName: 'Users' as const, name: 'Activaciones' },
    { iconName: 'Bus' as const, name: 'Anuncio en Buses' },
  ];
  
  const successStats = [
    {
      iconName: "TrendingUp" as const,
      value: "+25%",
      label: "Aumento en solicitudes de inscripción",
    },
    {
      iconName: "Users" as const,
      value: "+15M",
      label: "Impactos totales de campaña",
    },
    {
      iconName: "ClipboardCheck" as const,
      value: "80%",
      label: "de la audiencia alcanzada eran familias",
    },
  ];

  const extendedReachSolutions = [
    {
      iconName: "Landmark" as const,
      title: "Espectaculares en Avenidas",
      description: "Máxima visibilidad en las arterias más importantes de la ciudad."
    },
    {
      iconName: "Plane" as const,
      title: "Pantallas en Aeropuertos",
      description: "Impacta a una audiencia cautiva y de alto valor en salas de espera y pasillos."
    },
    {
      iconName: "Bus" as const,
      title: "Publicidad en Autobuses",
      description: "Tu marca en movimiento, recorriendo las principales rutas urbanas."
    },
    {
      iconName: "Building2" as const,
      title: "DOOH en Centros Comerciales",
      description: "Llega a los consumidores en un entorno de compra y ocio."
    },
    {
      iconName: "Train" as const,
      title: "Mobiliario Urbano",
      description: "Presencia constante en paradas de autobús, estaciones y puntos clave."
    },
    {
      iconName: "ParkingCircle" as const,
      title: "Pantallas en Estacionamientos",
      description: "Captura la atención del cliente justo antes o después de su visita a la tienda."
    }
  ];
  
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-mall-screen');
  const inStoreSolutionsImage = PlaceHolderImages.find(p => p.id === 'soluciones-reemplazo');
  const inStoreSolutionsImage2 = PlaceHolderImages.find(p => p.id === 'soluciones-reemplazo-2');
  const successStoryImage = PlaceHolderImages.find(p => p.id === 'success-story-university');
  const doohCarouselImages = PlaceHolderImages.filter(p => p.id.startsWith('dooh-ad-'));
  const solucionesCarouselImages = PlaceHolderImages.filter(p => p.id.startsWith('soluciones-ad-'));


  return (
    <>
      <section className="relative bg-card overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover opacity-20"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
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
            {stats.map((stat) => (
              <Card key={stat.label} className="text-center group">
                <CardContent className="pt-6">
                  <div className="flex justify-center">
                     <Icon name={stat.iconName} className="h-10 w-10 text-secondary transition-transform duration-300 group-hover:scale-110" />
                  </div>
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
          
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="space-y-4">
              <div className="relative aspect-video rounded-xl overflow-hidden">
                {inStoreSolutionsImage && (
                  <Image
                    src={inStoreSolutionsImage.imageUrl}
                    alt={inStoreSolutionsImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={inStoreSolutionsImage.imageHint}
                  />
                )}
              </div>
              <div className="relative aspect-video rounded-xl overflow-hidden">
                {inStoreSolutionsImage2 && (
                  <Image
                    src={inStoreSolutionsImage2.imageUrl}
                    alt={inStoreSolutionsImage2.description}
                    fill
                    className="object-cover"
                    data-ai-hint={inStoreSolutionsImage2.imageHint}
                  />
                )}
              </div>
            </div>
            <div className="space-y-6 text-left">
              <h3 className="text-2xl font-bold text-primary">Soluciones en Tienda (Offline)</h3>
              <p className="text-muted-foreground">
                Captura la atención de los compradores con formatos de alto impacto en el punto de venta. Casa Ley Media te ayuda a estar presente en el momento clave de la decisión de compra.
              </p>
              <ul className="space-y-4">
                {inStoreSolutions.map((solution) => (
                  <li key={solution.title} className="flex items-start gap-4">
                    <Icon name={solution.iconName} className="h-6 w-6 text-secondary" />
                    <div>
                      <h4 className="font-semibold">{solution.title}</h4>
                      <p className="text-sm text-muted-foreground">{solution.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {solucionesCarouselImages.length > 0 && (
            <div className="mt-16">
              <ImageCarousel images={solucionesCarouselImages} />
            </div>
          )}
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
                  <div className="flex justify-center mb-4">
                     <Icon name={solution.iconName} className="h-10 w-10 text-secondary" />
                  </div>
                  <CardTitle className="text-lg">{solution.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{solution.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
           {doohCarouselImages.length > 0 && (
            <div className="mt-16">
              <ImageCarousel images={doohCarouselImages} />
            </div>
          )}
        </div>
      </section>

      <section id="process" className="bg-card">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Nuestro Proceso de Colaboración
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              De la estrategia a los resultados, te acompañamos en cada paso del camino.
            </p>
          </div>
          <Timeline>
            {timelineSteps.map((step, index) => (
              <TimelineItem 
                key={step.title}
                iconName={step.iconName} 
                title={step.title} 
                description={step.description}
                index={index}
              />
            ))}
          </Timeline>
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
                  <div className="flex justify-center mb-4">
                     <Icon name={fact.iconName} className="h-10 w-10 text-secondary group-hover:text-primary transition-colors" />
                  </div>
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
              {successStoryImage && (
                <Image
                  src={successStoryImage.imageUrl}
                  alt={successStoryImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={successStoryImage.imageHint}
                />
              )}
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
                  {successStats.map((stat) => (
                    <div key={stat.label} className="bg-background p-4 rounded-lg">
                      <div className="flex justify-center mb-2">
                        <Icon name={stat.iconName} className="h-8 w-8 text-secondary" />
                      </div>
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
