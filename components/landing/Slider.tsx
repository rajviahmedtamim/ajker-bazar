import Image from "next/image";
import { Carousel } from "@/components/ui/carousel";

const Slider = () => {
  const slides = [
    { id: 1, image: "/promo1.jpg", link: "/promo1" },
    { id: 2, image: "/promo2.jpg", link: "/promo2" },
    // Add more slides as needed
  ];
  return (
    <Carousel className="w-full h-48">
      {slides.map((slide) => (
        <a key={slide.id} href={slide.link} className="block">
          <Image
            src={slide.image}
            alt={`Promo ${slide.id}`}
            className="w-full h-full object-cover"
          />
        </a>
      ))}
    </Carousel>
  );
};

export default Slider;
