import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Code2, Headphones, LifeBuoy } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { RoadmapBackground } from '@/components/backgrounds/RoadmapBackground';

const contours = [
  {
    icon: Code2,
    title: 'Контур разработки',
    audience: 'Задачи разработки и доработки',
    points: [
      '9 агентов-экспертов и 41 навык: продукт, архитектура, UX, код, тесты, ревью, безопасность, выкатка',
      'Техспека до кода, обязательные тесты, 36 проверок на каждом шаге',
      'Задача приходит от вас, из обращения в поддержку, из инцидента или из рекомендации проверок',
    ],
  },
  {
    icon: Headphones,
    title: 'Техподдержка сотрудников',
    audience: 'Ваши сотрудники, которые работают в системе',
    points: [
      'Бот знает реальное состояние системы, а не отвечает по шаблону',
      'Сотрудник видит номера инцидентов и карточек, может подписаться на уведомления',
      'Вопрос без ответа превращается в статью базы знаний — база растёт из реальных вопросов',
    ],
  },
  {
    icon: LifeBuoy,
    title: 'Техподдержка пользователей',
    audience: 'Конечные пользователи вашего продукта',
    points: [
      'Отвечает простым языком: работает ли система и что делать сейчас',
      'Обращение уходит в очередь задач и проходит те же восемь этапов',
      'После выкатки исправления бот сам сообщает пользователю «исправлено»',
    ],
  },
];

export function Contours() {
  return (
    <section id="contours" className="relative py-20 lg:py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <RoadmapBackground />
      </div>

      <div className="container mx-auto max-w-7xl">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Три контура поддержки и управления
            </h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              Одна система, три аудитории. Техподдержка сотрудников и пользователей
              работает без отдельной команды — и замыкается на одну очередь задач,
              поэтому ничего не теряется между отделами.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {contours.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.1}>
                <div className="glass p-8 rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-300 h-full flex flex-col">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-accent mb-5">{item.audience}</p>
                  <ul className="space-y-3 flex-1">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                        <span className="text-foreground/70 text-sm leading-relaxed">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-12 text-center">
            <Link
              to="/ai-concept"
              className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors font-medium"
            >
              Как устроены контуры и восемь этапов задачи
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
