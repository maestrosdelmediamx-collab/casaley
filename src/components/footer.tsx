import Link from "next/link";
import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container py-8">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="text-sm text-muted-foreground max-w-xs">
              La plataforma de Retail Media Omnicanal de Grupo Casa Ley para conectar tu marca con millones de clientes.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h3 className="font-semibold mb-4">Plataforma</h3>
              <ul className="space-y-2">
                <li><Link href="/#solutions" className="text-sm text-muted-foreground hover:text-primary">Nuestras Soluciones</Link></li>
                <li><Link href="/#audience" className="text-sm text-muted-foreground hover:text-primary">Audiencias</Link></li>
                <li><Link href="/influencer-marketing" className="text-sm text-muted-foreground hover:text-primary">Influencer Marketing</Link></li>
                <li><Link href="/#insights" className="text-sm text-muted-foreground hover:text-primary">Casos de Estudio</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Aviso de Privacidad</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Términos y Condiciones</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Compañía</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Bolsa de Trabajo</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Relación con Inversionistas</Link></li>
                 <li><Link href="#contact" className="text-sm text-muted-foreground hover:text-primary">Contacto</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8">
          <p className="text-sm text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} Grupo Casa Ley. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
