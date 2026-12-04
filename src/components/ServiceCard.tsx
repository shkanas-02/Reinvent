import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Cpu, Layers, MessageSquare } from 'lucide-react';
import { DevelopmentArea } from '../data/services';

const ICONS = {
  cpu: Cpu,
  messageSquare: MessageSquare,
  compass: Compass,
  layers: Layers,
};

interface ServiceCardProps {
  area: DevelopmentArea;
}

export function ServiceCard({ area }: ServiceCardProps) {
  const Icon = ICONS[area.iconName];
  const isTerracotta = area.accentColor === 'orange';

  return (
    <Link
      to={`/programs#${area.id}`}
      className="group flex h-full flex-col justify-between rounded-2xl border border-[#D3DDD1] bg-[#FFFBF0] p-6 sm:p-7 shadow-sm shadow-[#0F2E26]/[0.05] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#C9A24B] hover:shadow-md hover:shadow-[#0F2E26]/[0.08]"
    >
      <div>
        <div className="mb-5 flex items-center justify-between">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
              isTerracotta
                ? 'border-[#C8694A]/30 bg-[#C8694A]/10 text-[#A4482B]'
                : 'border-[#1B4D3E]/20 bg-[#E6EBDD] text-[#1B4D3E]'
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <span
            className={`font-mono text-sm font-semibold tabular-nums ${
              isTerracotta ? 'text-[#A4482B]' : 'text-[#8B6718]'
            }`}
          >
            {area.number}
          </span>
        </div>

        <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#14231E] group-hover:text-[#1B4D3E] transition-colors">
          {area.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#4A5A53]">
          {area.summary}
        </p>

        <p className="mt-4 text-xs font-medium leading-relaxed text-[#4A5A53]">
          <span className="font-semibold text-[#1B4D3E]">Focus:</span>{' '}
          <span className="text-[#14231E]">{area.focusAreas.slice(0, 3).join(' · ')}</span>
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#E6EBDD]">
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B4D3E] transition-colors group-hover:text-[#8B6718]">
          Learn More
          <ArrowRight
            className="h-4 w-4 text-[#A4482B] transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
