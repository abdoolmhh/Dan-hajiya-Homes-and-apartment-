
'use client';

import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBullseye, faUsers, faLightbulb as faIdea } from '@fortawesome/free-solid-svg-icons';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Who We Are
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Danhajiya Home and Apartment LTD is a leading real estate development and consultancy firm committed to delivering excellence and innovation in Abuja's property market.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <Image
              src="https://placehold.co/600x450.png"
              alt="Danhajiya Team or Project"
              width={600}
              height={450}
              className="rounded-lg shadow-xl object-cover"
              data-ai-hint="modern office building professional team"
              data-image-id="about-us-main"
            />
          </div>
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-primary">Our Vision & Mission</h3>
            <p className="text-muted-foreground">
              Our vision is to redefine modern living in Nigeria by creating sustainable, smart, and luxurious communities. We aim to provide unparalleled value and a seamless experience for our clients, whether they are acquiring land, building their dream homes, or seeking expert real estate advice.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-primary/10 rounded-full">
                    <FontAwesomeIcon icon={faBullseye} className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Our Mission</h4>
                  <p className="text-sm text-muted-foreground">To build high-quality, technologically advanced properties and offer exceptional real estate services that exceed client expectations and contribute to the development of Abuja.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-primary/10 rounded-full">
                    <FontAwesomeIcon icon={faIdea} className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Our Values</h4>
                  <p className="text-sm text-muted-foreground">Integrity, Innovation, Quality, Customer Satisfaction, and Community Development are the core pillars that guide our operations and relationships.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
