import { KeyEntities } from '@/types/quiz';
import { Users, Building2, MapPin } from 'lucide-react';

interface EntityCardProps {
  entities: KeyEntities;
}

export function EntityCard({ entities }: EntityCardProps) {
  const entitySections = [
    { key: 'people', label: 'People', icon: Users, items: entities.people, color: 'text-primary bg-primary/10' },
    { key: 'organizations', label: 'Organizations', icon: Building2, items: entities.organizations, color: 'text-accent bg-accent/10' },
    { key: 'locations', label: 'Locations', icon: MapPin, items: entities.locations, color: 'text-success bg-success/10' },
  ];

  return (
    <div className="bg-card rounded-2xl border border-border shadow-card p-6">
      <h3 className="font-display font-bold text-lg mb-5 text-foreground">Key Entities</h3>
      <div className="space-y-5">
        {entitySections.map(({ key, label, icon: Icon, items, color }) => (
          items.length > 0 && (
            <div key={key}>
              <div className="flex items-center gap-2.5 mb-3">
                <div className={`w-7 h-7 rounded-lg ${color} flex items-center justify-center`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-sm font-semibold text-foreground">{label}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm bg-secondary text-secondary-foreground font-medium hover:bg-secondary/80 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )
        ))}
      </div>
    </div>
  );
}
