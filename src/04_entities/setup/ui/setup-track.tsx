import { Car } from '@prisma/client';
import dayjs from 'dayjs';
import { CloudHail, HeartCrack } from 'lucide-react';
import Link from 'next/link';
import { ReactNode } from 'react';

import { LapTimeTrackInclude } from '@/04_entities/lap-time/@x/setup';
import { TRACK_SURFACE_ICONS } from '@/05_shared/config/surface-icons';
import { TRACK_CLASS_ICONS } from '@/05_shared/config/track-icons';
import { BOP_CLASS_LABEL, SURFACE_LABEL, TRACK_CLASS_LABEL } from '@/05_shared/lib/dictionaries';
import { setupDetailRoute } from '@/05_shared/lib/next/routes';
import { cn } from '@/05_shared/lib/shadcn/utils';
import { Badge } from '@/05_shared/ui/shadcn/badge';
import { slugify } from '@/05_shared/utils/slugify';

import { getSetupAspiration } from '../lib/utils/get-setup-aspiration';

interface Props {
  lapTime: LapTimeTrackInclude;
  car: Car;
  action?: ReactNode;
};

export function SetupTrack({ lapTime, car, action }: Props) {
  const ClassIcon = TRACK_CLASS_ICONS[lapTime.track.trackClass];
  const SurfaceIcon = TRACK_SURFACE_ICONS[lapTime.track.surface];

  return (
    <div
      key={lapTime.id}
      className={cn(
        'relative flex flex-col md:grid md:grid-cols-5 items-center gap-8',
        'py-6 px-6 md:px-8',
        'rounded-xl border border-white/5',
        'bg-slate-900/20 backdrop-blur-sm',
        'hover:bg-slate-900/40 hover:-translate-y-0.5 hover:shadow-lg transition-all',
      )}
    >
      <div className="w-full col-span-2 flex flex-col items-start gap-1">
        <h3 className="flex items-center font-bold text-secondary text-lg">
          <Link
            href={setupDetailRoute(slugify([car.manufacturer, car.name, car.year.toString(), 'setup', lapTime.setup.id]))}
            target="_blank"
            rel="noreferrer noopener"
            className="after:absolute after:inset-0"
          >
            {lapTime.setup.title}
          </Link>
        </h3>

        <div className="flex flex-col gap-4 text-xs text-slate-400">
          <span>
            {'Author: '}
            {lapTime.setup.author.name}
          </span>

          <div className="relative flex">
            <div className="z-20 flex items-center pr-4 mt-0">
              {action}
            </div>

            <span className="flex items-center text-xs">
              {lapTime.setup.pp}
            &nbsp;
              {'PP • '}
              {lapTime.setup.power}
            &nbsp;
              {'BHP • '}
              {getSetupAspiration({ ...lapTime.setup, car })}
            &nbsp;
              {' • '}
              {lapTime.setup.torque}
            &nbsp;
              {'kgfm • '}
              {lapTime.setup.weight}
            &nbsp;
              {'kg • '}
              {lapTime.setup.weightBalanceFront}
              :
              {lapTime.setup.weightBalanceRear}
            </span>
          </div>
        </div>

      </div>

      <div className="col-span-2 flex flex-col justify-center gap-4 h-full w-full md:text-right">
        <p className="flex flex-col gap-1 text-slate-400">
          <span className="text-secondary text-sm font-bold">
            {lapTime.track.name}
            {lapTime.track.configName
              && (
                <span>
                  {' - '}
                  {lapTime.track.configName}

                </span>
              )}
          </span>

          <span className="flex items-center md:justify-end-safe gap-2 text-xs">
            {lapTime.track.length}
            {`m • `}
            {lapTime.track.longestStraight}
            m
            &nbsp;
            {'straight • '}
            {lapTime.track.cornerCount}
            &nbsp;
            {'corners • '}
            {lapTime.track.elevationDiff}
            m elevation
          </span>
        </p>

        <div className="items-stretch flex md:flex-row-reverse flex-wrap gap-3">
          <Badge variant="outline" className="h-8 border border-accent/30 bg-accent/10 text-accent">
            BoP:
            {' '}
            {BOP_CLASS_LABEL[lapTime.track.bopClass]}
          </Badge>

          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-800/50 border border-white/5" title={`Track class: ${TRACK_CLASS_LABEL[lapTime.track.trackClass]}`}>
            <ClassIcon className="w-5 h-5" />
          </div>

          {lapTime.track.hasSophy && (
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-800/50 border border-white/5" title="Sophy available">
              <HeartCrack className="w-5 h-5 text-purple-400/80" />
            </div>
          )}

          {lapTime.track.hasRain && (
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-800/50 border border-white/5" title="Rain available">
              <CloudHail className="w-4 h-4 text-blue-400/80" />
            </div>
          )}

          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-800/50 border border-white/5" title={`Surface: ${SURFACE_LABEL[lapTime.track.surface]}`}>
            <SurfaceIcon className="w-5 h-5 text-white/60" />
          </div>
        </div>
      </div>

      <div className="col-span-1 flex flex-col justify-center h-full w-full md:text-right">
        <p className="text-emerald-400 text-xl font-mono font-semibold">
          {dayjs().startOf('day').millisecond(lapTime.lapTime).format(`m'ss.SSS`)}
        </p>

        <p className="text-xs text-slate-400">
          {lapTime.author.name}
          {' • '}
          {dayjs(lapTime.createdAt).fromNow()}
        </p>
      </div>
    </div>
  );
};
