import { Card, CardDescription, CardHeader, CardTitle, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@gumdrop-ui/react";

const slides = [
  { title: "Unpack", text: "Lift the machine out by its handle." },
  { title: "Plug in", text: "One cable for power, one for the network." },
  { title: "Say hello", text: "Press the button on the front and wait for the chime." },
];

export default function Example() {
  return (
    <Carousel label="Setup steps">
      <CarouselContent>
        {slides.map((slide) => (
          <CarouselItem key={slide.title}>
            <Card style={{ minHeight: 130, justifyContent: "center", paddingInline: 60, textAlign: "center" }}>
              <CardHeader><CardTitle>{slide.title}</CardTitle><CardDescription>{slide.text}</CardDescription></CardHeader>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
