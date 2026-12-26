import models from "@/data/models.json";
import { HeroCarousel } from "@/components/hero-carousel";
import { ButterflyGame } from "@/components/butterfly-game";
import { Scene } from "@/components/scene";

const model = models[0];

export const metadata = {
  title: model.name,
  description: model.description,
  openGraph: {
    title: model.name,
    description: model.description,
    images: ["/og-image.jpg"],
  },
};

export default function ModelPage() {
  return (
    <main className="relative flex flex-col items-center justify-center px-4 pt-14 sm:pt-20 pb-[180px] sm:pb-[270px] text-white min-h-svh overflow-x-clip">
      <Scene />
      <div className="relative flex flex-col items-center w-full">
        <h1 className="font-heading text-5xl sm:text-6xl font-bold tracking-tight text-center mb-2">
          {model.name}
        </h1>
        <p className="text-white/85 text-sm text-center mb-7 max-w-xs">
          {model.tagline}
        </p>

        <div className="mb-9">
          <HeroCarousel name={model.name} />
        </div>

        <p
          className="font-heading font-bold text-center whitespace-nowrap"
          style={{ fontSize: "clamp(1.6rem, 7.5vw, 3rem)" }}
        >
          {model.description}
        </p>

        {/* Holds the button's place so nothing jumps when it appears. */}
        <div className="flex justify-center w-full min-h-[5.5rem]">
          <ButterflyGame />
        </div>
      </div>
    </main>
  );
}
