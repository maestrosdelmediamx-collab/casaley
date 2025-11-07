import Image from "next/image";
import {
  Handshake,
  Megaphone,
  BarChart,
  Users,
  Star,
  Search,
  Rocket,
  ClipboardList,
} from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function InfluencerMarketingPage() {
  const benefits = [
    {
      icon: <Star className="h-8 w-8 text-secondary" />,
      title: "Autenticidad y Credibilidad",
      description:
        "Conecta con audiencias de forma genuina a través de voces en las que confían.",
    },
    {
      icon: <Megaphone className="h-8 w-8 text-secondary" />,
      title: "Alcance Amplificado",
      description:
        "Llega a millones de seguidores en plataformas clave como Instagram, TikTok y YouTube.",
    },
    {
      icon: <Users className="h-8 w-8 text-secondary" />,
      title: "Contenido Atractivo",
      description:
        "Genera contenido creativo y de alta calidad que resuene con tu público objetivo.",
    },
    {
      icon: <BarChart className="h-8 w-8 text-secondary" />,
      title: "Resultados Medibles",
      description:
        "Analiza el rendimiento de tus campañas con métricas claras de engagement e impacto en ventas.",
    },
  ];

  const processSteps = [
    {
      icon: <Search className="h-8 w-8 text-secondary" />,
      title: "1. Estrategia y Planificación",
      description:
        "Entendemos tus objetivos de marca para diseñar una estrategia de influencer marketing a medida.",
    },
    {
      icon: <Users className="h-8 w-8 text-secondary" />,
      title: "2. Selección de Influencers",
      description:
        "Identificamos y seleccionamos a los perfiles más adecuados de nuestra red para tu campaña.",
    },
    {
      icon: <Rocket className="h-8 w-8 text-secondary" />,
      title: "3. Ejecución de Campaña",
      description:
        "Coordinamos la creación de contenido y la ejecución de la campaña en las plataformas seleccionadas.",
    },
    {
      icon: <ClipboardList className="h-8 w-8 text-secondary" />,
      title: "4. Medición y Reporte",
      description:
        "Analizamos los resultados y te entregamos un reporte detallado del impacto y ROI de la campaña.",
    },
  ];

  return (
    <>
      <section className="relative bg-card">
        <Image
          src={
            PlaceHolderImages.find((p) => p.id === "influencer-hero")
              ?.imageUrl!
          }
          alt="Influencer Marketing"
          fill
          className="object-cover opacity-40"
          priority
          data-ai-hint={
            PlaceHolderImages.find((p) => p.id === "influencer-hero")
              ?.imageHint
          }
        />
        <div className="absolute inset-0 bg-white/70"></div>
        <div className="relative container mx-auto text-center py-24 md:py-32">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Marketing de Influencers
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground md:text-xl">
            Colabora con las figuras más relevantes de las redes sociales para potenciar tu marca.
          </p>
        </div>
      </section>

      <section id="about-influencers" className="bg-background">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    Conecta. Colabora. Convierte.
                </h2>
                <p className="text-lg text-muted-foreground">
                    En Chedraui Media, te conectamos con una red curada de influencers y creadores de contenido en México, especializados en food, lifestyle, hogar y familia.
                </p>
                <p className="text-muted-foreground">
                    Diseñamos estrategias de colaboración que se alinean con los objetivos de tu marca, desde publicaciones orgánicas hasta campañas integrales, asegurando que cada mensaje sea auténtico y genere un impacto real en las decisiones de compra de los clientes de Chedraui.
                </p>
                <Button asChild size="lg" className="mt-4">
                    <Link href="#contact">Inicia tu Campaña</Link>
                </Button>
            </div>
            <div className="relative aspect-video rounded-xl overflow-hidden">
                <Image
                    src={
                        PlaceHolderImages.find((p) => p.id === "influencer-collaboration")
                        ?.imageUrl!
                    }
                    alt="Colaboración con Influencers"
                    fill
                    className="object-cover"
                    data-ai-hint={
                        PlaceHolderImages.find((p) => p.id === "influencer-collaboration")
                        ?.imageHint
                    }
                />
            </div>
        </div>
      </section>

      <section id="benefits" className="bg-card">
        <div className="container text-center">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Beneficios de nuestra Red de Influencers
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Amplifica el mensaje de tu marca con el poder de las voces más influyentes.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="flex justify-center">{benefit.icon}</div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="bg-background">
        <div className="container text-center">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Nuestro Proceso Simplificado
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Te acompañamos en cada paso para asegurar el éxito de tu campaña.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="flex justify-center">{step.icon}</div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <CardTitle className="text-xl">{step.title}</CardTitle>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}