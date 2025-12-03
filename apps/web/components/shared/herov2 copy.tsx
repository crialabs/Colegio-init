import Image from "next/image";
import { Button } from "@kit/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@kit/ui/carousel";

export const title = "Hero Carousel";

interface Slide {
  id: string | number;
  title: string;
  description: string;
  cta: string;
  imageUrl?: string;
}

interface HeroCarouselProps {
  slides: Slide[];
}

export const Heerobg = ({ slides }: HeroCarouselProps) => (
  <div className="mx-auto w-full max-w-2xl">
    <Carousel>
      <CarouselContent>
        {slides.map((slide) => (
          <CarouselItem key={slide.id}>
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-muted">
              {slide.imageUrl && (
                <Image
                  src={slide.imageUrl}
                  alt={slide.title}
                  fill
                  className="object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-white">
                <h2 className="mb-2 font-bold text-3xl">{slide.title}</h2>
                <p className="mb-6 max-w-md text-sm opacity-90">
                  {slide.description}
                </p>
                <Button variant="secondary">{slide.cta}</Button>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-4" />
      <CarouselNext className="right-4" />
    </Carousel>
  </div>
);

export default Heerobg;
