import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'; // Import FontAwesomeIcon
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'; // Import IconDefinition type

interface WidgetCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: IconDefinition; // Use IconDefinition type for the icon prop
  className?: string;
}

export default function WidgetCard({ title, value, description, icon, className }: WidgetCardProps) {
  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon && <FontAwesomeIcon icon={icon} className="h-4 w-4 text-muted-foreground" />}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
            {typeof value === 'number' ? value.toLocaleString() : value}
        </div>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </CardContent>
    </Card>
  );
}
