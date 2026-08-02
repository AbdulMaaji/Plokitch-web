"use client"

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const SQRT_5000 = Math.sqrt(5000);

const AVATAR_BASE = "https://api.dicebear.com/7.x/avataaars/svg?seed=";

const testimonials = [
  {
    tempId: 0,
    testimonial: "Plokitch has completely transformed my catering business. I used to cook only for neighbours around Kasuwan Mata, but now customers across the entire city discover me on Plokitch and order through WhatsApp.",
    by: "Hauwa Adamu, Caterer, Kasuwan Mata",
    imgSrc: `${AVATAR_BASE}Hauwa%20Adamu`
  },
  {
    tempId: 1,
    testimonial: "Plokitch ya sauƙaƙa rayuwata sosai. Abokan ciniki suna samuna a kan Plokitch, sannan suna aiko min da umarni a WhatsApp. Allah ya albarkace su.",
    by: "Aisha Bello, Home Chef, Baranda",
    imgSrc: `${AVATAR_BASE}Aisha%20Bello`
  },
  {
    tempId: 2,
    testimonial: "I no longer worry about cooking after a long day at work. I open Plokitch, pick a kitchen, and order on WhatsApp — the vendor has it ready before my husband even gets home.",
    by: "Zainab Abdullah, Civil Servant, Federal Low-Cost",
    imgSrc: `${AVATAR_BASE}Zainab%20Abdullah`
  },
  {
    tempId: 3,
    testimonial: "Joining Plokitch was the best decision for my home kitchen. The stress of finding customers is gone. My masa and kosai sales have tripled since I signed up.",
    by: "Fatima Usman, Home Chef, Sabon Tasha",
    imgSrc: `${AVATAR_BASE}Fatima%20Usman`
  },
  {
    tempId: 4,
    testimonial: "My friends tell me about Plokitch and I decide to try am. Now I no fit stop! I just tap Order on WhatsApp and the food dey ready when I reach. Na best thing for Gombe.",
    by: "Patience John, Customer, Pantami",
    imgSrc: `${AVATAR_BASE}Patience%20John`
  },
  {
    tempId: 5,
    testimonial: "Ina son Plokitch da gaske. Na sami abinci mai daɗi kuma farashi ya dace. Yanzu duk abin da nake yi shi ne tura umarni a WhatsApp.",
    by: "Hafsat Abubakar, Customer, Jeka Da Fari",
    imgSrc: `${AVATAR_BASE}Hafsat%20Abubakar`
  },
  {
    tempId: 6,
    testimonial: "As a university student on a tight budget, Plokitch is perfect for me. I chat the vendor on WhatsApp, the price is clear before I pay, and I pay securely through Plokitch. No surprises.",
    by: "David Markus, Student, GST",
    imgSrc: `${AVATAR_BASE}David%20Markus`
  },
  {
    tempId: 7,
    testimonial: "My restaurant near Tsohuwar Kasuwa has grown tremendously through Plokitch. Customers who had never heard of us now discover us on the site and order every day.",
    by: "Abubakar Musa, Restaurant Owner, Tsohuwar Kasuwa",
    imgSrc: `${AVATAR_BASE}Abubakar%20Musa`
  },
  {
    tempId: 8,
    testimonial: "I use Plokitch almost every night after my shift at the hospital. I order on WhatsApp and the food is hot and fresh when I pick it up.",
    by: "Esther Danjuma, Nurse, Federal Teaching Hospital",
    imgSrc: `${AVATAR_BASE}Esther%20Danjuma`
  },
  {
    tempId: 9,
    testimonial: "Since I join Plokitch, orders dey come steady. I dey wake up every morning, check my WhatsApp, and customers dey there. The customers dey always happy. Na God o.",
    by: "Joseph Madaki, Home Chef, Tudun Wada",
    imgSrc: `${AVATAR_BASE}Joseph%20Madaki`
  },
  {
    tempId: 10,
    testimonial: "The exposure Plokitch has given my catering business is remarkable. I now cater for weddings and events I never would have reached on my own. My business has grown beyond what I imagined.",
    by: "Bilkisu Haruna, Caterer, Pantami",
    imgSrc: `${AVATAR_BASE}Bilkisu%20Haruna`
  },
  {
    tempId: 11,
    testimonial: "What I appreciate most about Plokitch is how easy it is. I find a kitchen, order on WhatsApp, and pay through Plokitch — no stress, no surprises.",
    by: "Ruth Yakubu, Teacher, Dukku Road",
    imgSrc: `${AVATAR_BASE}Ruth%20Yakubu`
  },
  {
    tempId: 12,
    testimonial: "Plokitch na the best thing for Gombe. I don tell everybody for my church about am. The way their kitchens dey cook jollof rice, e too good. My whole family love am.",
    by: "Gloria David, Customer, Bolari",
    imgSrc: `${AVATAR_BASE}Gloria%20David`
  },
  {
    tempId: 13,
    testimonial: "Two things I love about Plokitch — the variety of kitchens and the easy WhatsApp ordering. Whether I want rice, swallows, or snacks, one message is all it takes.",
    by: "Samuel Adewale, Shop Owner, Mile 3",
    imgSrc: `${AVATAR_BASE}Samuel%20Adewale`
  },
  {
    tempId: 14,
    testimonial: "As a home chef, Plokitch has given me steady customers every single day. I take pride in cooking for families across Gombe. The platform has changed my life.",
    by: "Ibrahim Danjuma, Home Chef, Old GRA",
    imgSrc: `${AVATAR_BASE}Ibrahim%20Danjuma`
  },
  {
    tempId: 15,
    testimonial: "Plokitch makes it easy to feed my family. I love browsing different kitchens and trying new dishes. The food is always delicious and the portions are generous.",
    by: "Sarah Bitrus, Customer, Old GRA",
    imgSrc: `${AVATAR_BASE}Sarah%20Bitrus`
  },
  {
    tempId: 16,
    testimonial: "Tun da na fara amfani da Plokitch, ba na yin girki a gida kuma. Abinci yana da daɗi, farashi ya dace, kuma ina yin oda a WhatsApp kawai. Muna godiya.",
    by: "Maimuna Idris, Customer, Doma Road",
    imgSrc: `${AVATAR_BASE}Maimuna%20Idris`
  },
  {
    tempId: 17,
    testimonial: "Working with Plokitch has provided me with a reliable source of customers. I've been able to support my family and even save for the future. I am truly grateful.",
    by: "Khalid Idris, Home Chef, Tudun Wada",
    imgSrc: `${AVATAR_BASE}Khalid%20Idris`
  },
  {
    tempId: 18,
    testimonial: "Plokitch dey make everything easy. As a student I no get time to cook, and Plokitch na my personal kitchen. Affordable, tasty, and I order on WhatsApp. No wahala!",
    by: "Timothy Gwamna, Student, GST",
    imgSrc: `${AVATAR_BASE}Timothy%20Gwamna`
  },
  {
    tempId: 19,
    testimonial: "Plokitch has given my kitchen in Pantami exposure I could never have achieved alone. I've even hired extra help to keep up with the orders. One platform changed everything.",
    by: "Grace Emmanuel, Teacher, Bolari",
    imgSrc: `${AVATAR_BASE}Grace%20Emmanuel`
  },
  {
    tempId: 20,
    testimonial: "Cooking is more than just a way for me to earn a living — it's something I genuinely love. Every meal I prepare is made with care, passion, and the hope of putting a smile on someone's face.",
    by: "Aisha Baffa Hassan, Home Cook",
    imgSrc: `${AVATAR_BASE}Aisha%20Baffa%20Hassan`
  },
  {
    tempId: 21,
    testimonial: "Small vendors are the backbone of food in this area. Help us grow by listening to our challenges.",
    by: "A'ishatu Bakery",
    imgSrc: `${AVATAR_BASE}A%27ishatu%20Bakery`
  },
  {
    tempId: 22,
    testimonial: "I have a great passion for baking and cooking — I also enjoy putting smiles on people's faces with anything made with my hands. I would one day achieve something greater than just a few customers.",
    by: "Anita, Baker",
    imgSrc: `${AVATAR_BASE}Anita`
  }
];

interface TestimonialCardProps {
  position: number;
  testimonial: typeof testimonials[0];
  handleMove: (steps: number) => void;
  cardSize: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  position,
  testimonial,
  handleMove,
  cardSize
}) => {
  const isCenter = position === 0;

  return (
    <div
      onClick={() => handleMove(position)}
      className={cn(
        "absolute left-1/2 top-1/2 cursor-pointer transition-all duration-500 ease-in-out",
        isCenter ? "z-10" : "z-0"
      )}
      style={{
        width: cardSize,
        height: cardSize,
        borderRadius: 24,
        overflow: "hidden",
        background: isCenter ? "#150702" : "rgba(21,7,2,0.7)",
        border: isCenter ? "2px solid #ff9b04" : "2px solid transparent",
        transform: `
          translate(-50%, -50%)
          translateX(${(cardSize / 1.5) * position}px)
          translateY(${isCenter ? -65 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,
        boxShadow: isCenter
          ? "0 8px 32px -4px rgba(0,0,0,0.5)"
          : "0 4px 20px -4px rgba(0,0,0,0.4)"
      }}
    >
      <div
        className={cn(
          "relative h-full w-full p-8",
          isCenter ? "text-pk-cream" : "text-pk-cream/60"
        )}
        style={{
          clipPath: `polygon(0 0, calc(100% - 50px) 0%, 100% 50px, 100% 100%, 0 100%)`
        }}
      >
        <span
          className="absolute block origin-top-right rotate-45 bg-pk-orange"
          style={{
            right: 0,
            top: 48,
            width: SQRT_5000,
            height: 2
          }}
        />
        <img
          src={testimonial.imgSrc}
          alt={`${testimonial.by.split(',')[0]}`}
          className="mb-4 h-14 w-14 rounded-full bg-pk-brown object-cover"
          style={{
            boxShadow: "3px 3px 0px #150702"
          }}
        />
        <h3 className="text-base sm:text-xl font-medium font-lilita">
          &ldquo;{testimonial.testimonial}&rdquo;
        </h3>
        <p className={cn(
          "absolute bottom-8 left-8 right-8 mt-2 text-sm italic font-inter",
          isCenter ? "text-pk-cream/80" : "text-pk-cream/40"
        )}>
          - {testimonial.by}
        </p>
      </div>
    </div>
  );
};

export const StaggerTestimonials: React.FC = () => {
  const [cardSize, setCardSize] = useState(365);
  const [testimonialsList, setTestimonialsList] = useState(testimonials);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((steps: number) => {
    setTestimonialsList((prev) => {
      const newList = [...prev];
      if (steps > 0) {
        for (let i = steps; i > 0; i--) {
          const item = newList.shift();
          if (!item) return prev;
          newList.push({ ...item, tempId: Math.random() });
        }
      } else {
        for (let i = steps; i < 0; i++) {
          const item = newList.pop();
          if (!item) return prev;
          newList.unshift({ ...item, tempId: Math.random() });
        }
      }
      return newList;
    });
  }, []);

  useEffect(() => {
    const updateSize = () => {
      const { matches } = window.matchMedia("(min-width: 640px)");
      setCardSize(matches ? 365 : 290);
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  useEffect(() => {
    if (isPaused) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      handleMove(1);
    }, 4000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, handleMove]);

  const handleMouseEnter = useCallback(() => setIsPaused(true), []);
  const handleMouseLeave = useCallback(() => setIsPaused(false), []);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{ height: 600 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background: `linear-gradient(to right, #fff6d9 0%, transparent 12%, transparent 88%, #fff6d9 100%)`
        }}
      />
      {testimonialsList.map((testimonial, index) => {
        const position = testimonialsList.length % 2
          ? index - (testimonialsList.length + 1) / 2
          : index - testimonialsList.length / 2;
        return (
          <TestimonialCard
            key={testimonial.tempId}
            testimonial={testimonial}
            handleMove={handleMove}
            position={position}
            cardSize={cardSize}
          />
        );
      })}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        <button
          onClick={() => handleMove(-1)}
          className={cn(
            "flex h-14 w-14 items-center justify-center text-2xl transition-colors rounded-full",
            "bg-pk-cream text-pk-dark border-2 border-pk-dark hover:bg-pk-orange hover:text-pk-dark hover:border-pk-orange",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pk-orange focus-visible:ring-offset-2"
          )}
          aria-label="Previous testimonial"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={() => handleMove(1)}
          className={cn(
            "flex h-14 w-14 items-center justify-center text-2xl transition-colors rounded-full",
            "bg-pk-cream text-pk-dark border-2 border-pk-dark hover:bg-pk-orange hover:text-pk-dark hover:border-pk-orange",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pk-orange focus-visible:ring-offset-2"
          )}
          aria-label="Next testimonial"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
};
