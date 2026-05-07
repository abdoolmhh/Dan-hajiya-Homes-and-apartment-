
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';

export default function HeroSection() {
  return (
    <section id="home" className="relative bg-gradient-to-b from-orange-50/50 via-white to-background text-center py-20 md:py-32 lg:py-40 overflow-hidden">
      <Image
        src="https://placehold.co/1920x1080.png" 
        alt="Modern luxury homes by Danhajiya Home and Apartment LTD"
        layout="fill"
        objectFit="cover"
        className="absolute inset-0 z-0 opacity-10"
        priority
        data-ai-hint="modern luxury estate abuja houses"
        data-image-id="hero-background"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-0"></div>

      <div className="container relative z-10 mx-auto px-4">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-foreground">
          Discover Your Dream Home With <br className="hidden md:inline" />
          <span className="text-primary">Danhajiya Home and Apartment LTD</span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
          Experience the future of living with our meticulously designed smart homes, prime land, and exceptional real estate services in Abuja.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link href="#properties">
            <Button size="lg" className="w-full sm:w-auto group bg-primary hover:bg-primary/90">
              Explore Our Estates
              <FontAwesomeIcon icon={faChevronRight} className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Link href="#contact">
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-primary border-primary hover:bg-primary/10">
              Schedule a Consultation
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
