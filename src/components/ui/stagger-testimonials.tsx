"use client"

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const SQRT_5000 = Math.sqrt(5000);

const AVATAR_BASE = "https://api.dicebear.com/7.x/avataaars/svg?seed=";

const testimonials = [
  {
    tempId: 0,
    testimonial: "Plokitch don change my catering business for Gombe completely. Before, I dey cook small for neighbours. Now I dey get orders from people I never meet before. Alhamdulillah!",
    by: "Hauwa Adamu, Caterer, Kasuwan Mata",
    imgSrc: `${AVATAR_BASE}Hauwa%20Adamu`
  },
  {
    tempId: 1,
    testimonial: "As a rider for Plokitch, my life don better. Every morning I see orders for my phone, I just dey move from kitchen to customer. The pay na good, the people na happy.",
    by: "Aisha Bello, Rider, Tudun Wada",
    imgSrc: `${AVATAR_BASE}Aisha%20Bello`
  },
  {
    tempId: 2,
    testimonial: "I no fit cook again after work. Plokitch na my saviour. I just open app, pick any kitchen wey I want, and food dey arrive hot before my husband even reach house.",
    by: "Zainab Abdullah, Civil Servant, Federal Low-Cost",
    imgSrc: `${AVATAR_BASE}Zainab%20Abdullah`
  },
  {
    tempId: 3,
    testimonial: "The stress of finding customers for my home kitchen na gone. Plokitch connect me with people for all corners of Gombe. My masa and kosai sales don triple since I join.",
    by: "Fatima Usman, Home Chef, Sabon Tasha",
    imgSrc: `${AVATAR_BASE}Fatima%20Usman`
  },
  {
    tempId: 4,
    testimonial: "I be single mother of three. Plokitch allow me work as rider and still take care of my children. The flexible hours na Godsend. I dey support my family now.",
    by: "Khadija Ibrahim, Rider, Bolari",
    imgSrc: `${AVATAR_BASE}Khadija%20Ibrahim`
  },
  {
    tempId: 5,
    testimonial: "As a student for GST, my budget na small. But with Plokitch I fit eat well without breaking bank. The delivery fee no dey change, no surge nonsense. I swear e too good.",
    by: "Maryam Suleiman, Student, GST",
    imgSrc: `${AVATAR_BASE}Maryam%20Suleiman`
  },
  {
    tempId: 6,
    testimonial: "When rain come for Gombe, I no want to go outside. Plokitch na my best friend. I order meatpie and zobo from Sweet Crumbs, e dey arrive dry and warm. Love am!",
    by: "Sa'adatu Yakubu, Teacher, Dukku Road",
    imgSrc: `${AVATAR_BASE}Saadatu%20Yakubu`
  },
  {
    tempId: 7,
    testimonial: "My small restaurant near Tsohuwar Kasuwa dey blow thanks to Plokitch. The app put us for map. Customers wey never hear of us before dey order everyday. Na wa o!",
    by: "Amina Bello, Restaurant Owner, Tsohuwar Kasuwa",
    imgSrc: `${AVATAR_BASE}Amina%20Bello`
  },
  {
    tempId: 8,
    testimonial: "I dey use Plokitch almost every night after my shift for the hospital. The food fit reach me even for night. Hot, fresh, and the riders dey always respectful.",
    by: "Hafsat Abubakar, Nurse, Federal Teaching Hospital",
    imgSrc: `${AVATAR_BASE}Hafsat%20Abubakar`
  },
  {
    tempId: 9,
    testimonial: "Before Plokitch, my catering business for Pantami dey struggle for exposure. Now I dey get orders for weddings and small chops events through the app. My hustle don grow.",
    by: "Bilkisu Haruna, Caterer, Pantami",
    imgSrc: `${AVATAR_BASE}Bilkisu%20Haruna`
  },
  {
    tempId: 10,
    testimonial: "My husband dey travel for work, I dey alone with the children. Plokitch na my helper. I order rice and stew, the rider bring am to my door. No stress, no wahala.",
    by: "Halima Garba, Homemaker, Jeka Da Fari",
    imgSrc: `${AVATAR_BASE}Halima%20Garba`
  },
  {
    tempId: 11,
    testimonial: "I tell my mama for Old GRA about Plokitch and she dey use am now too. She say e be the best thing wey happen for Gombe food since forever. Wallahi, na true.",
    by: "Aishatu Umar, Customer, Old GRA",
    imgSrc: `${AVATAR_BASE}Aishatu%20Umar`
  },
  {
    tempId: 12,
    testimonial: "The app dey very easy to operate. Even my grandmother wey no sabi phone well fit find kitchen and order. And the kitchens for Plokitch dey cook clean food, I trust am.",
    by: "Fati Musa, Customer, Baranda",
    imgSrc: `${AVATAR_BASE}Fati%20Musa`
  },
  {
    tempId: 13,
    testimonial: "I dey sell shawarma and snacks for Mile 3. Since I join Plokitch, my customers don increase. When people see my menu for app, dem just order. I no fit believe.",
    by: "Rahama Saleh, Vendor, Mile 3",
    imgSrc: `${AVATAR_BASE}Rahama%20Saleh`
  },
  {
    tempId: 14,
    testimonial: "Two things I love about Plokitch — the delivery tracking and the fixed fee. I know exactly when my food go reach and I no dey pay extra if e late. Fair and square.",
    by: "Maimuna Idris, Customer, Doma Road",
    imgSrc: `${AVATAR_BASE}Maimuna%20Idris`
  },
  {
    tempId: 15,
    testimonial: "I be kitchen girl for Gombe Grill House. The orders wey dey come through Plokitch everyday na plenty. I dey happy say our food dey make people smile. Keep am up!",
    by: "Lami Danjuma, Chef, Gombe Grill House",
    imgSrc: `${AVATAR_BASE}Lami%20Danjuma`
  },
  {
    tempId: 16,
    testimonial: "When I no feel like cooking for my family, Plokitch dey save me. The portion sizes na big and the price na fair. My children dey always ask, 'Mummy, Plokitch tonight?'",
    by: "Nafisa Sani, Customer, Pantami",
    imgSrc: `${AVATAR_BASE}Nafisa%20Sani`
  },
  {
    tempId: 17,
    testimonial: "I sign up as rider for Plokitch after I finish my NYSC. The money dey help me while I dey search for main job. And the customers dey always appreciate fast delivery.",
    by: "Ibrahim Danjuma, Rider, Old GRA",
    imgSrc: `${AVATAR_BASE}Ibrahim%20Danjuma`
  },
  {
    tempId: 18,
    testimonial: "I love how Plokitch dey show different kitchens for one place. If I want rice today, jollof tomorrow, pastis on Sunday — all for one app. E too sweet, I swear.",
    by: "Kulthum Abubakar, Customer, Tudun Wada",
    imgSrc: `${AVATAR_BASE}Kulthum%20Abubakar`
  },
  {
    tempId: 19,
    testimonial: "Since Plokitch launch for Gombe, my small catering business for Pantami don grow beyond what I imagine. I even hire helper now. One app fit change your life, wallahi.",
    by: "Hauwa Muhammad, Kitchen Owner, Pantami",
    imgSrc: `${AVATAR_BASE}Hauwa%20Muhammad`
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
        "absolute left-1/2 top-1/2 cursor-pointer border-2 p-8 transition-all duration-500 ease-in-out",
        isCenter
          ? "z-10 bg-pk-dark text-pk-cream border-pk-orange"
          : "z-0 bg-pk-dark/70 text-pk-cream/60 border-transparent hover:border-pk-orange/50"
      )}
      style={{
        width: cardSize,
        height: cardSize,
        clipPath: `polygon(50px 0%, calc(100% - 50px) 0%, 100% 50px, 100% 100%, calc(100% - 50px) 100%, 50px 100%, 0 100%, 0 0)`,
        transform: `
          translate(-50%, -50%)
          translateX(${(cardSize / 1.5) * position}px)
          translateY(${isCenter ? -65 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,
        boxShadow: isCenter
          ? "0px 8px 0px 0px #ff9b04, 0 8px 32px -4px rgba(0,0,0,0.5)"
          : "0 4px 20px -4px rgba(0,0,0,0.4)"
      }}
    >
      <span
        className="absolute block origin-top-right rotate-45 bg-pk-orange"
        style={{
          right: -2,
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
      <h3 className={cn(
        "text-base sm:text-xl font-medium font-lilita",
        isCenter ? "text-pk-cream" : "text-pk-cream/60"
      )}>
        &ldquo;{testimonial.testimonial}&rdquo;
      </h3>
      <p className={cn(
        "absolute bottom-8 left-8 right-8 mt-2 text-sm italic font-inter",
        isCenter ? "text-pk-cream/80" : "text-pk-cream/40"
      )}>
        - {testimonial.by}
      </p>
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
