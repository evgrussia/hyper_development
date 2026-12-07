import { Link } from 'react-router-dom';
import { ArrowRight, Bot, CheckCircle2 } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';

const points = [
  '9 агентов-экспертов и 41 навык: продукт, архитектура, UX, код, тесты, ревью, безопасность, выкатка',
  'Восемь этапов на каждую задачу: от карточки в очереди до продакшена, с 36 автоматическими проверками',
  'После релиза система не ждёт вас: самодиагностика, диспетчер задач и автооткат работают 24/7',
];

export function ProjectMethod() {
  return (
    <section className="py-16 lg:py-24 px-4">
      <div className="container mx-auto max-w-7xl">
        <Reveal>
          <div className="glass-strong rounded-2xl p-8 lg:p-12 border border-primary/20">
            <div className="flex flex-col lg:flex-row lg:items-center gap-8">
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-primary/20 mb-4">
                  <Bot className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-foreground/90">
                    Как это сделано
                  </span>
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold mb-4">
                  Проект ведёт агентная система, а не команда
                </h2>
                <ul className="space-y-3">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                      <span className="text-foreground/70 text-sm leading-relaxed">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/ai-concept"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold hover:opacity-90 transition-opacity whitespace-nowrap self-start lg:self-center"
              >
                Как это устроено
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
