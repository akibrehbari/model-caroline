"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards, Autoplay } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/effect-cards";

import { TIMES } from "@/lib/daytime";

interface HeroCarouselProps {
  name: string;
}

export function HeroCarousel({ name }: HeroCarouselProps) {
  return (
    <div className="w-[300px] sm:w-[360px] mx-auto [&_.swiper-slide-shadow]:!hidden">
      <Swiper
        modules={[EffectCards, Autoplay]}
        effect="cards"
        grabCursor
        rewind
        // Open on the photo that goes with the visitor's time of day.
        onAfterInit={(swiper) => {
          const now = TIMES.findIndex((t) => t === document.documentElement.dataset.time);
          if (now > 0) swiper.slideTo(now, 0);
        }}
        autoplay={{ delay: 3000, disableOnInteraction: false, reverseDirection: false }}
        cardsEffect={{
          perSlideOffset: 10,
          perSlideRotate: 2,
          rotate: true,
          slideShadows: false,
        }}
      >
        {TIMES.map((time, i) => (
          <SwiperSlide key={time} className="!rounded-2xl !overflow-hidden">
            <div className="card relative w-full aspect-3/4">
              <Image
                src={`/models/mona/${time}.webp`}
                alt={`${name} photo ${i + 1}`}
                fill
                draggable={false}
                sizes="(max-width: 640px) 360px, 432px"
                className="object-cover object-bottom"
                loading="eager"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
