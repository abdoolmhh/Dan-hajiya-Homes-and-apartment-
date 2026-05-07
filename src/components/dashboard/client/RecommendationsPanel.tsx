
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLightbulb, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import type { ClientRecommendation } from '@/lib/mock-data';

interface RecommendationsPanelProps {
  recommendations: ClientRecommendation[];
}

export default function RecommendationsPanel({ recommendations }: RecommendationsPanelProps) {

  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="p-4">
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <FontAwesomeIcon icon={faLightbulb} className="text-primary h-5 w-5" />
          Just For You
        </CardTitle>
        <CardDescription className="text-xs text-muted-foreground pt-1">Personalized recommendations and offers.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 p-4 pt-0">
        {recommendations.map((rec) => (
          <div key={rec.id} className="p-3 border rounded-md bg-muted/20 hover:shadow-sm transition-shadow">
            <h4 className="font-semibold text-sm">{rec.title}</h4>
            <p className="text-xs text-muted-foreground mt-1 mb-2">{rec.description}</p>
            {rec.ctaText && rec.ctaLink && (
              <Link href={rec.ctaLink} passHref>
                <Button variant="link" size="sm" className="p-0 h-auto text-xs text-primary hover:underline">
                  {rec.ctaText} <FontAwesomeIcon icon={faArrowRight} className="ml-1 h-3 w-3" />
                </Button>
              </Link>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
    
