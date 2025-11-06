"use client"

import * as React from "react"
import Autoplay from "embla-carousel-autoplay"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"

type AdCarouselProps = {
  adTypes: { icon: React.ReactNode; name: string }[];
};

export function AdCarousel({ adTypes }: AdCarouselProps) {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: false, stopOnMouseEnter: true })
  )

  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      plugins={[plugin.current]}
      className="w-full max-w-sm"
    >
      <CarouselContent className="-ml-1">
        {adTypes.map((type, index) => (
          <CarouselItem key={index} className="pl-1 basis-1/2 md:basis-1/3">
            <div className="p-1">
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="flex flex-col items-center justify-center p-4 gap-2 text-primary">
                  {type.icon}
                  <span className="text-sm font-medium text-white">{type.name}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}
