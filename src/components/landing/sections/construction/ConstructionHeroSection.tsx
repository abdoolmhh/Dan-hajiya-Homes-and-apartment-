
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight, faTools, faHammer } from '@fortawesome/free-solid-svg-icons';

export default function ConstructionHeroSection() {
  const handleScrollToForm = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const formSection = document.getElementById('quote-request-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
   const handleScrollToServices = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const servicesSection = document.getElementById('construction-services-overview');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };


  return (
    <section id="construction-hero" className="relative bg-gradient-to-b from-orange-50/30 via-white to-background text-center py-20 md:py-32 lg:py-40 overflow-hidden">
      <Image
        src="https://placehold.co/1920x1080.png?text=Construction+Site"
        alt="Danhajiya Construction Site"
        layout="fill"
        objectFit="cover"
        className="absolute inset-0 z-0 opacity-10"
        priority
        data-ai-hint="construction site workers building"
        data-image-id="construction-hero-background"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-0"></div>

      <div className="container relative z-10 mx-auto px-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-foreground">
          You Dream It. <span className="text-primary">We Build It.</span>
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
          Danhajiya Home and Apartment LTD delivers contracting, engineering, and full-build solutions — powered by integrity, quality, and speed.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link href="#quote-request-form" onClick={handleScrollToForm}>
            <Button size="lg" className="w-full sm:w-auto group bg-primary text-white hover:bg-primary/90">
               Request a Quote
              <FontAwesomeIcon icon={faChevronRight} className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Link href="#construction-services-overview" onClick={handleScrollToServices}>
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-primary border-primary hover:bg-primary/5">
              Explore Services
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
