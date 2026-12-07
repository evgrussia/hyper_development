import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, Bell, Layers, RefreshCw } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Reveal } from '@/components/common/Reveal';
import { ValuePropositionBackground } from '@/components/backgrounds/ValuePropositionBackground';

const loop = [
  {
    step: 1,
    icon: AlertTriangle,
    title: 'Сигнал',
    text: 'Проба требования не прошла: отказ или деградация.',
  },
  {
    step: 2,
    icon: Layers,
    title: 'Инцидент',
    text: 'Самодиагностика открывает инцидент и заводит карточку в очереди задач.',
  },
  {
    step: 3,
    icon: RefreshCw,
    title: 'Диспетчер',
    text: 'Каждые 15 минут берёт одну карточку и доводит её до продакшена.',
  },
  {
    step: 4,
    icon: Bell,
    title: 'Уведомление',
    text: 'Пользователь узнаёт, что исправлено, без вашего участия.',
  },
];

const loopFacts = [
  { value: '15 мин', label: 'период, с которым диспетчер проверяет очередь задач' },
  { value: '6', label: 'прогонов автономной работы в сутки — бюджет' },
  { value: '2', label: 'попытки на карточку, дальше — эскалация человеку' },
  { value: '1 мин', label: 'пинг сторожа живости: падение сервера тоже видно' },
];

export function AIConceptModule() {
  return (
    <section id="ai-concept" className="relative py-20 lg:py-28 px-4 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <ValuePropositionBackground />
      </div>

      <div className="container mx-auto max-w-7xl">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              После релиза система не ждёт вас
            </h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              Самодиагностика проверяет требования 24/7. Отказ или деградация — это не
              письмо вам и не вызов дежурного, а задача, которую система берёт в работу
              сама.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {loop.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.step} delay={index * 0.08}>
                <div className="glass p-6 rounded-xl border border-border/50 h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center text-sm font-bold text-primary">
                      {item.step}
                    </div>
                    <Icon className="w-5 h-5 text-accent flex-shrink-0" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-foreground/70 text-sm leading-relaxed flex-1">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {loopFacts.map((fact) => (
              <div
                key={fact.label}
                className="glass-strong p-6 rounded-xl border border-primary/20 text-center"
              >
                <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                  {fact.value}
                </div>
                <p className="text-sm text-foreground/70 leading-relaxed">{fact.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="text-center">
            <Link to="/ai-concept">
              <Button
                size="lg"
                variant="outline"
                className="border-border/50 hover:bg-white/5 text-base px-8 py-6 group"
              >
                Как это устроено
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform inline-block" />
              </Button>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
