import { Bot, Clock, LifeBuoy, Users } from 'lucide-react';
import { ValuePropositionBackground } from '@/components/backgrounds/ValuePropositionBackground';

const values = [
  {
    icon: Users,
    title: 'Роли без найма',
    description:
      'Продукт, архитектура, UX, код, тесты, ревью, безопасность и выкатка закрыты 9 агентами-экспертами и 41 навыком. Их не нужно нанимать, обучать и удерживать — и вместе с ними не увольняются знания о проекте',
  },
  {
    icon: Bot,
    title: 'Автономная система',
    description:
      'Любая задача проходит восемь этапов: от карточки в очереди до продакшена. На каждом шаге — 36 автоматических проверок, техспека до кода и обязательные тесты',
  },
  {
    icon: LifeBuoy,
    title: 'Три контура поддержки',
    description:
      'Разработка, техподдержка сотрудников и техподдержка пользователей работают 24/7 и замыкаются на одну очередь задач — без смен, отпусков и больничных',
  },
  {
    icon: Clock,
    title: 'Первый результат за 24 часа',
    description:
      'Комплект документов (продукт, архитектура, бизнес, дизайн, маркетинг, исследования) и демо-прототип со всеми экранами — а не недели согласований',
  },
];

export function ValueProposition() {
  return (
    <section id="value" className="relative py-20 lg:py-32 px-4 overflow-hidden">
      {/* Interactive Background */}
      <div className="absolute inset-0 -z-10">
        <ValuePropositionBackground />
      </div>

      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Что вы получаете
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Вместо штата разработки — агентская система, которая ведёт продукт от идеи до
            продакшена и не оставляет вас после релиза
          </p>
        </div>

        {/* Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="glass p-8 rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">{value.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional highlight */}
        <div className="mt-12 glass-strong p-8 rounded-xl border border-primary/20 text-center">
          <p className="text-lg font-medium">
            Вы ставите задачи и принимаете решения —{' '}
            <span className="text-primary">остальное делает система</span>
          </p>
        </div>
      </div>
    </section>
  );
}
