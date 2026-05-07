
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { constructionServicesList } from '@/lib/mock-data';

export default function ConstructionServicesOverview() {
  return (
    <section id="construction-services-overview" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Our Construction Expertise
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            From ground-breaking to finishing touches, we offer a comprehensive suite of construction services.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {constructionServicesList.map((service) => (
            <Card key={service.title} className="text-center shadow-lg hover:shadow-primary/20 transition-shadow duration-300 transform hover:-translate-y-1 bg-card">
              <CardHeader className="items-center">
                <div className="p-4 bg-primary/10 rounded-full w-fit mb-4">
                  <FontAwesomeIcon icon={service.icon} className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl text-card-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
    