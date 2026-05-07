
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhoneVolume } from '@fortawesome/free-solid-svg-icons';

export default function ConstructionCtaStrip() {
  return (
    <section className="py-16 md:py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4">
          Ready to build something lasting?
        </h2>
        <p className="text-md sm:text-lg mb-8 max-w-xl mx-auto text-primary-foreground/90">
          Let’s bring your vision to life — with precision and peace of mind.
        </p>
        <Link href="/#contact">
          <Button size="lg" variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90 text-base py-3 px-8">
            <FontAwesomeIcon icon={faPhoneVolume} className="mr-2" /> Talk to Our Engineers
          </Button>
        </Link>
      </div>
    </section>
  );
}
    