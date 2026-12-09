import type { ProjectCase } from '@/types';

export const CASE_STATUS_META: Record<
  ProjectCase['status'],
  { label: string; className: string }
> = {
  live: {
    label: 'Live',
    className: 'bg-green-500/20 text-green-400 border-green-500/30',
  },
  production: {
    label: 'В продакшене',
    className: 'bg-green-500/20 text-green-400 border-green-500/30',
  },
  mvp: {
    label: 'MVP',
    className: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  },
  concept: {
    label: 'Концепт',
    className: 'bg-accent/20 text-accent border-accent/30',
  },
  legacy: {
    label: 'Архив',
    className: 'bg-foreground/10 text-foreground/60 border-border/40',
  },
};

export function pluralizeProjects(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} проект`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} проекта`;
  return `${count} проектов`;
}
