"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, Smartphone, Store, Mail, Forward, MapPin, Search, Bell, FileText, ShoppingBasket, MonitorPlay, ArrowRightLeft, Users } from "lucide-react";
import { Switch } from "./ui/switch";

const adSpaces = [
  {
    type: "Tienda Física",
    icon: <Store className="w-5 h-5 mr-2 text-primary" />,
    options: [
      { id: "cabeceras", name: "Cabeceras de pasillo", impactFactor: 1.5, icon: <ShoppingBasket className="w-8 h-8 mx-auto text-muted-foreground" /> },
      { id: "stoppers", name: "Stoppers en anaquel", impactFactor: 0.8, icon: <ArrowRightLeft className="w-8 h-8 mx-auto text-muted-foreground" /> },
      { id: "floor", name: "Gráficos de piso", impactFactor: 1.2, icon: <MapPin className="w-8 h-8 mx-auto text-muted-foreground" /> },
      { id: "pantallas", name: "Pantallas en línea de cajas", impactFactor: 2.0, icon: <MonitorPlay className="w-8 h-8 mx-auto text-muted-foreground" /> },
      { id: "sampling", name: "Sampling y activaciones", impactFactor: 2.5, icon: <Users className="w-8 h-8 mx-auto text-muted-foreground" /> },
    ],
  },
  {
    type: "Sitio Web y App",
    icon: <Smartphone className="w-5 h-5 mr-2 text-primary" />,
    options: [
      { id: "home_banner", name: "Banner en Home", impactFactor: 2.5, icon: <FileText className="w-8 h-8 mx-auto text-muted-foreground" /> },
      { id: "search_results", name: "Resultados de búsqueda", impactFactor: 2.2, icon: <Search className="w-8 h-8 mx-auto text-muted-foreground" /> },
      { id: "email", name: "Email Marketing", impactFactor: 1.8, icon: <Mail className="w-8 h-8 mx-auto text-muted-foreground" /> },
      { id: "push", name: "Notificaciones Push", impactFactor: 1.6, icon: <Bell className="w-8 h-8 mx-auto text-muted-foreground" /> },
      { id: "branded_content", name: "Contenido Patrocinado", impactFactor: 2.1, icon: <FileText className="w-8 h-8 mx-auto text-muted-foreground" /> },
    ],
  },
  {
    type: "Publicidad Exterior (DOOH)",
    icon: <MonitorPlay className="w-5 h-5 mr-2 text-primary" />,
    options: [
      { id: "dooh_chedraui", name: "Pantallas en Tiendas", impactFactor: 1.9, icon: <MonitorPlay className="w-8 h-8 mx-auto text-muted-foreground" /> },
      { id: "dooh_external", name: "Pantallas en Vía Pública", impactFactor: 2.8, icon: <MapPin className="w-8 h-8 mx-auto text-muted-foreground" /> },
    ],
  }
];

export function AdCalculator() {
  const [budget, setBudget] = useState([50000]);
  const [selectedSpaces, setSelectedSpaces] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");

  const handleSpaceToggle = (id: string) => {
    setSelectedSpaces((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const estimatedImpacts = useMemo(() => {
    if (selectedSpaces.length === 0) return 0;
    const selectedOptions = adSpaces
      .flatMap((space) => space.options)
      .filter((option) => selectedSpaces.includes(option.id));
    
    const totalFactor = selectedOptions.reduce((acc, option) => acc + option.impactFactor, 0);
    const averageFactor = totalFactor / selectedOptions.length;
    
    // Formula de ejemplo: (Presupuesto / 10) * Factor de Impacto Promedio
    const impacts = (budget[0] / 10) * averageFactor;
    return Math.round(impacts);
  }, [budget, selectedSpaces]);

  const handleWhatsAppSubmit = () => {
    if (!name || !company) {
      alert("Por favor, ingresa tu nombre y empresa.");
      return;
    }

    const selectedOptions = adSpaces
      .flatMap((space) => space.options)
      .filter((option) => selectedSpaces.includes(option.id))
      .map(o => o.name)
      .join(', ');

    const message = `¡Hola Chedraui Media!
Me interesa una campaña con los siguientes detalles:
- Nombre: ${name}
- Empresa: ${company}
- Presupuesto estimado: $${budget[0].toLocaleString('es-MX')} MXN
- Espacios seleccionados: ${selectedOptions || 'Ninguno'}
- Impactos estimados: ${estimatedImpacts.toLocaleString('es-MX')}
¡Espero su contacto!`;

    const whatsappUrl = `https://wa.me/525533759369?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <Card className="w-full max-w-5xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl">Calcula el Impacto de tu Campaña</CardTitle>
        <CardDescription>
          Estima el alcance potencial de tu inversión publicitaria con Chedraui Media.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="space-y-8">
          {/* Presupuesto */}
          <div className="space-y-4">
            <Label htmlFor="budget" className="text-lg font-semibold">1. Define tu presupuesto (MXN)</Label>
            <div className="flex items-center gap-4">
              <Slider
                id="budget"
                min={10000}
                max={1000000}
                step={10000}
                value={budget}
                onValueChange={setBudget}
              />
              <span className="font-bold text-primary text-xl w-32 text-center">
                ${budget[0].toLocaleString('es-MX')}
              </span>
            </div>
          </div>

          {/* Espacios Publicitarios */}
          <div className="space-y-4">
             <h3 className="text-lg font-semibold">2. Elige los espacios publicitarios</h3>
            {adSpaces.map((spaceType) => (
              <div key={spaceType.type}>
                <h4 className="font-medium flex items-center mb-2 text-primary">
                  {spaceType.icon} {spaceType.type}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {spaceType.options.map((option) => (
                    <div
                      key={option.id}
                      className="flex items-start gap-3 p-3 rounded-lg border hover:bg-muted/50 cursor-pointer transition-colors"
                      onClick={() => handleSpaceToggle(option.id)}
                    >
                      <Checkbox
                        id={option.id}
                        checked={selectedSpaces.includes(option.id)}
                        onCheckedChange={() => handleSpaceToggle(option.id)}
                        className="mt-1"
                      />
                      <div className="flex-1 space-y-2">
                        <Label htmlFor={option.id} className="text-sm font-semibold cursor-pointer leading-tight block">
                          {option.name}
                        </Label>
                         <div className="pt-2">
                           {option.icon}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
            {/* Datos del Cliente */}
            <div className="space-y-4">
                 <h3 className="text-lg font-semibold">3. Completa tus datos</h3>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Nombre</Label>
                        <Input id="name" placeholder="Tu nombre" value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="company">Empresa</Label>
                        <Input id="company" placeholder="Nombre de tu empresa" value={company} onChange={(e) => setCompany(e.target.value)} />
                    </div>
                 </div>
            </div>
        </div>

        {/* Resultados */}
        <div className="sticky top-24">
          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle className="flex items-center"><Eye className="mr-2"/>Estimación de Impactos</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-6xl font-bold text-primary">
                {estimatedImpacts.toLocaleString('es-MX')}
              </p>
              <p className="text-muted-foreground">Impactos visuales potenciales</p>
               <Button 
                variant="secondary"
                className="w-full" 
                size="lg"
                onClick={handleWhatsAppSubmit}
                disabled={!name || !company || selectedSpaces.length === 0}
               >
                 Contactar por WhatsApp
                 <Forward className="ml-2"/>
                </Button>
                 <p className="text-xs text-muted-foreground pt-2">Nota: Esta es una estimación. Un ejecutivo se pondrá en contacto para brindarte una cotización detallada.</p>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  );
}
