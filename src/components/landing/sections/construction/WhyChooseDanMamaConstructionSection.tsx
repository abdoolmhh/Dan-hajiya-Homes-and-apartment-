
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { whyChooseDanMamaConstruction } from '@/lib/mock-data';

export default function WhyChooseDanhajiyaConstructionSection() {
  return (
    <section id="why-choose-construction" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Why Build With Danhajiya Construction?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience reliability, quality, and professionalism from foundation to finish.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyChooseDanMamaConstruction.map((point) => (
            <div key={point.title} className="flex items-start space-x-4 p-6 rounded-lg bg-card shadow-md hover:shadow-primary/10 transition-shadow border border-border">
              <div className="flex-shrink-0 mt-1">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary">
                  <FontAwesomeIcon icon={point.icon} className="h-6 w-6" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-card-foreground">{point.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{point.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
