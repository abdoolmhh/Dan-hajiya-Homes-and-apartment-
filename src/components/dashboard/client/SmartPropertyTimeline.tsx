
'use client';

import React from 'react';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { TimelineEvent } from '@/lib/mock-data';

interface SmartPropertyTimelineProps {
  events: TimelineEvent[];
}

export default function SmartPropertyTimeline({ events }: SmartPropertyTimelineProps) {
  if (!events || events.length === 0) {
    return (
      <div style={{ textAlign: 'center', fontSize: '12px', color: 'hsl(var(--muted-foreground))', padding: '16px 8px' }}>
        No timeline events available.
      </div>
    );
  }

  return (
    <div style={{ overflowX: 'auto', whiteSpace: 'nowrap', paddingBottom: '8px' }}>
      <div style={{ display: 'flex', gap: '16px', paddingLeft: '8px', paddingRight: '8px' }}>
        {events.map((event, index) => (
          <div key={event.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '112px', flexShrink: 0 }}>
            <div style={{ position: 'relative', marginBottom: '4px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'hsla(var(--primary-hsl, 217 89% 50%), 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'hsl(var(--primary, 217 89% 50%))', border: '1px solid hsla(var(--primary-hsl, 217 89% 50%), 0.2)' }}>
                <FontAwesomeIcon icon={event.iconName} style={{ height: '14px', width: '14px' }} />
              </div>
              {index < events.length - 1 && (
                <div style={{ position: 'absolute', top: '50%', left: '100%', width: '20px', height: '1px', backgroundColor: 'hsl(var(--border))', transform: 'translateY(-50%)' }}></div>
              )}
            </div>
            <p style={{ fontSize: '12px', fontWeight: '600', textAlign: 'center', whiteSpace: 'normal', lineHeight: '1.3', color: 'hsl(var(--foreground))' }}>{event.title}</p>
            <p style={{ fontSize: '10px', color: 'hsl(var(--muted-foreground))', textAlign: 'center', lineHeight: '1.3' }}>{event.date}</p>
            <p style={{ fontSize: '10px', color: 'hsl(var(--muted-foreground))', textAlign: 'center', marginTop: '2px', whiteSpace: 'normal', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }} title={event.description}>
              {event.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
