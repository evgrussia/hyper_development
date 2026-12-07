import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  Bot,
  CheckCircle2,
  Clock,
  Code2,
  Cpu,
  Database,
  Eye,
  FileText,
  Gauge,
  GitMerge,
  Headphones,
  Layers,
  LifeBuoy,
  Lock,
  RefreshCw,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  Target,
  TestTube2,
  Workflow,
} from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Reveal } from '@/components/common/Reveal';
import { ScrollProgress } from '@/components/common/ScrollProgress';
import { ScrollToTop } from '@/components/common/ScrollToTop';
import { Header } from '@/components/landing/Header';
import { Footer } from '@/components/landing/Footer';
import { ValuePropositionBackground } from '@/components/backgrounds/ValuePropositionBackground';

// ── Путь задачи: восемь этапов ──
const stages = [
  {
    step: 1,
    icon: Layers,
    title: 'Бэклог',
    text: 'Требование владельца, обращение в поддержку или инцидент становятся карточкой. Карточка видна в админке проекта.',
  },
  {
    step: 2,
    icon: FileText,
    title: 'Техспека',
    text: 'Пишется на одну задачу перед кодом, по живому состоянию системы. Сразу включает план тестов.',
  },
  {
    step: 3,
    icon: Code2,
    title: 'Разработка',
    text: 'Код пишет профильный агент. На чистом дереве проходят 36 автоматических проверок.',
  },
  {
    step: 4,
    icon: TestTube2,
    title: 'Тесты',
    text: 'План тестов покрывает каждое требование задачи. Результаты — в карточке.',
  },
  {
    step: 5,
    icon: Eye,
    title: 'Ревью',
    text: 'Независимая проверка изменений, графа зависимостей и тестов.',
  },
  {
    step: 6,
    icon: Server,
    title: 'Стенд',
    text: 'Выкатка на стенд, проверка здоровья, тесты плана.',
  },
  {
    step: 7,
    icon: GitMerge,
    title: 'Слияние',
    text: 'Полная проверка на результате слияния. Красная — слияние снимается.',
  },
  {
    step: 8,
    icon: Rocket,
    title: 'Продакшен',
    text: 'Бэкап базы, выкатка, миграции, проверка. Любой отказ — автооткат.',
  },
];

// ── Три контура ──
const contours = [
  {
    icon: Code2,
    title: 'Контур разработки',
    audience: 'Задачи разработки и доработки',
    points: [
      '9 агентов-экспертов и 41 навык: продукт, архитектура, UX, код, тесты, ревью, безопасность, выкатка',
      'Техспека до кода, обязательные тесты, 36 проверок на каждом шаге',
      'Задача приходит из Telegram владельца, из обращения в поддержку, из инцидента или из рекомендации проверок',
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

// ── Замкнутый цикл после релиза ──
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

// ── Уровни и слои поддержки ──
const supportLevels = [
  {
    icon: LifeBuoy,
    title: 'Пользователь',
    tag: 'уровень «простой»',
    sees: ['Работает ли система', 'Что делать сейчас', 'Обходной путь, если он есть'],
  },
  {
    icon: Headphones,
    title: 'Сотрудник',
    tag: 'уровень «оператор»',
    sees: [
      'Всё, что видит пользователь',
      'Номера инцидентов и карточек',
      'Подписка на уведомления об инцидентах',
    ],
  },
  {
    icon: Cpu,
    title: 'Инженер',
    tag: 'уровень «инженер»',
    sees: [
      'Всё, что видит сотрудник',
      'Идентификаторы требований и нормы',
      'Метрики и сообщения проб самодиагностики',
    ],
  },
];

const supportLayers = [
  {
    icon: Gauge,
    title: 'L0 — статус без модели',
    text: 'Работает всегда: ответ собирается из фактов самодиагностики и текстов, написанных заранее для человека.',
  },
  {
    icon: Bot,
    title: 'L1 — объяснение',
    text: 'Модель отвечает только по фактам своего уровня. У неё нет доступа к коду, серверу и данным клиентов.',
  },
  {
    icon: Workflow,
    title: 'L2 — обращение',
    text: 'Вопрос уходит карточкой в очередь задач. Когда исправление выкачено, бот сообщает об этом сам.',
  },
];

const supportFacts = [
  { value: '≤ 30 с', label: 'p95 времени ответа бота' },
  { value: '≤ 10 %', label: 'доля вопросов без модели — иначе это видно как деградация' },
];

// ── Что остаётся за владельцем ──
const control = [
  {
    icon: Target,
    title: 'Только блокирующие вопросы',
    text: 'Система не спрашивает по мелочам. К вам приходит вопрос, без ответа на который работа встаёт, — вместе с рекомендацией.',
  },
  {
    icon: Lock,
    title: 'Опасные действия — подтверждение',
    text: 'Критичные операции подтверждаются в Telegram, для самых важных нужно два подтверждения из двух.',
  },
  {
    icon: Gauge,
    title: 'Бюджет автономной работы',
    text: 'Число прогонов в сутки и попыток на карточку ограничено. Исчерпан — эскалация человеку, а не бесконечный цикл.',
  },
  {
    icon: Database,
    title: 'Откат и бэкап',
    text: 'База бэкапится до выкатки. Любой отказ на продакшене — автоматический откат на предыдущую версию.',
  },
];

const principles = [
  'Техспека пишется до кода, по живому состоянию системы, на одну задачу',
  'Тесты — обязательный этап: план покрывает каждое требование, результаты видны в карточке',
  'Этап доказывается на содержимом: проверяется результат, а не обещание',
  'Эксперт на каждую технологию проекта: 9 агентов, 41 навык, знания обновляются раз в 90 дней',
  'Всё живёт на одном сервере — без кластера и без отдельной команды поддержки',
];

// ── Роли: команда против агентной системы ──
const teamRoles = [
  { role: 'Продукт и требования', system: 'агент продукта' },
  { role: 'Архитектура', system: 'агент архитектуры' },
  { role: 'UX и дизайн', system: 'агент дизайна' },
  { role: 'Код', system: 'агент разработки' },
  { role: 'Тесты', system: 'агент тестирования' },
  { role: 'Ревью кода', system: 'агент ревью' },
  { role: 'Безопасность', system: 'агент безопасности' },
  { role: 'Выкатка и инфраструктура', system: 'агент выкатки' },
  { role: 'Разбор отказов', system: 'агент отладки' },
  { role: 'Техподдержка 24/7', system: 'бот поддержки' },
  { role: 'Координация задач', system: 'диспетчер' },
];

const teamShifts = [
  {
    icon: Clock,
    title: 'Скорость',
    text: 'Первый результат — за 24 часа, а не через недели согласований между людьми.',
  },
  {
    icon: Layers,
    title: 'Масштаб',
    text: 'Объём задач растёт без найма: новая роль не требует нового человека.',
  },
  {
    icon: Database,
    title: 'Знания',
    text: 'Опыт не увольняется вместе с сотрудником — всё остаётся в проекте.',
  },
  {
    icon: ShieldCheck,
    title: 'Поддержка',
    text: '24/7 без смен, отпусков и больничных: бот и самодиагностика.',
  },
];

export function AgentSystemLanding() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        {/* Hero */}
        <section className="relative min-h-[80vh] flex items-center justify-center pt-24 pb-16 px-4 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <ValuePropositionBackground />
          </div>
          <div className="container mx-auto max-w-4xl text-center">
            <Reveal delay={0.1}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-6">
                <Bot className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground/90">
                  ИИ и агентские системы для бизнеса
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                Разработка будущего —{' '}
                <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                  без большой команды
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="text-lg sm:text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed mb-10">
                Продукт, архитектуру, дизайн, код, тесты, выкатку и техподдержку ведёт
                агентская система на базе ИИ. Вам не нужно создавать и содержать
                собственную команду разработки — вы ставите задачи и принимаете решения.
              </p>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/#order">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity text-lg px-8 py-6 group"
                  >
                    Заказать проект
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform inline-block" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => scrollTo('stages')}
                  className="border-border/50 text-lg px-8 py-6"
                >
                  Как это устроено
                </Button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Без большой команды */}
        <section id="team" className="relative py-20 lg:py-28 px-4 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent to-background" />
          <div className="container mx-auto max-w-5xl">
            <Reveal>
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                  Роли, которые раньше требовали команды
                </h2>
                <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
                  Девять агентов-экспертов, 41 навык и бот поддержки закрывают те же роли,
                  что и штат разработки. Их не нужно нанимать, обучать и удерживать — и
                  вместе с ними не увольняются знания о вашем проекте.
                </p>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
              {teamRoles.map((item, index) => (
                <Reveal key={item.role} delay={index * 0.03}>
                  <div className="glass p-5 rounded-xl border border-border/50 flex items-center justify-between gap-4">
                    <span className="text-foreground/90 text-sm sm:text-base">
                      {item.role}
                    </span>
                    <span className="text-accent text-sm font-medium text-right flex-shrink-0">
                      {item.system}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamShifts.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={index * 0.08}>
                    <div className="glass-strong p-6 rounded-xl border border-primary/20 h-full">
                      <Icon className="w-6 h-6 text-primary mb-3" />
                      <h3 className="text-base font-semibold mb-2">{item.title}</h3>
                      <p className="text-foreground/70 text-sm leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Восемь этапов */}
        <section id="stages" className="relative py-20 lg:py-28 px-4 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent to-background" />
          <div className="container mx-auto max-w-7xl">
            <Reveal>
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                  Путь любой задачи: восемь этапов
                </h2>
                <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
                  Одинаково для задачи от владельца, обращения в поддержку и инцидента.
                  В команде это недели согласований между людьми — здесь восемь
                  проверяемых этапов, каждый доказывается на содержимом.
                </p>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {stages.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.step} delay={index * 0.05}>
                    <div className="glass p-6 rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-300 h-full flex flex-col">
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
          </div>
        </section>

        {/* Три контура */}
        <section id="contours" className="relative py-20 lg:py-28 px-4 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <ValuePropositionBackground />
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
          </div>
        </section>

        {/* Замкнутый цикл */}
        <section id="loop" className="relative py-20 lg:py-28 px-4 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent to-background" />
          <div className="container mx-auto max-w-7xl">
            <Reveal>
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                  После релиза система не ждёт вас
                </h2>
                <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
                  Самодиагностика проверяет требования 24/7. Отказ или деградация — это не
                  письмо вам и не вызов дежурного, а задача, которую система берёт в
                  работу сама.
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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
          </div>
        </section>

        {/* Поддержка по уровням */}
        <section id="support" className="relative py-20 lg:py-28 px-4 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <ValuePropositionBackground />
          </div>
          <div className="container mx-auto max-w-7xl">
            <Reveal>
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                  Поддержка отвечает по уровню доступа
                </h2>
                <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
                  Один бот, три уровня. Пользователь видит одно, сотрудник — другое,
                  инженер — третье. Лишнего не утекает: факты режутся по уровню до того,
                  как попадут к модели.
                </p>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              {supportLevels.map((level, index) => {
                const Icon = level.icon;
                return (
                  <Reveal key={level.title} delay={index * 0.1}>
                    <div className="glass p-8 rounded-xl border border-border/50 h-full flex flex-col">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold">{level.title}</h3>
                          <p className="text-xs text-accent">{level.tag}</p>
                        </div>
                      </div>
                      <p className="text-sm text-foreground/60 mb-3">Видит:</p>
                      <ul className="space-y-2.5 flex-1">
                        {level.sees.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                            <span className="text-foreground/70 text-sm leading-relaxed">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                );
              })}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              {supportLayers.map((layer, index) => {
                const Icon = layer.icon;
                return (
                  <Reveal key={layer.title} delay={index * 0.1}>
                    <div className="glass-strong p-6 rounded-xl border border-primary/20 h-full">
                      <Icon className="w-6 h-6 text-primary mb-3" />
                      <h3 className="text-base font-semibold mb-2">{layer.title}</h3>
                      <p className="text-foreground/70 text-sm leading-relaxed">{layer.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
            <Reveal delay={0.2}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
                {supportFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="glass p-6 rounded-xl border border-border/50 text-center"
                  >
                    <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                      {fact.value}
                    </div>
                    <p className="text-sm text-foreground/70 leading-relaxed">{fact.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Что остаётся за владельцем */}
        <section id="control" className="relative py-20 lg:py-28 px-4 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent to-background" />
          <div className="container mx-auto max-w-7xl">
            <Reveal>
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-4">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-foreground/90">Контроль</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                  Автономность — не потеря контроля
                </h2>
                <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
                  Система сама делает рутину. Решения, которые влияют на бизнес, остаются
                  за вами.
                </p>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {control.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={index * 0.08}>
                    <div className="glass p-8 rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-300 h-full flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                        <p className="text-foreground/70 leading-relaxed">{item.text}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Принципы */}
        <section id="principles" className="relative py-20 lg:py-28 px-4 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <ValuePropositionBackground />
          </div>
          <div className="container mx-auto max-w-3xl">
            <Reveal>
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">Принципы системы</h2>
                <p className="text-foreground/70">
                  То, что не обсуждается на каждом этапе, — и поэтому не ломается
                </p>
              </div>
            </Reveal>
            <ul className="space-y-4">
              {principles.map((principle, index) => (
                <Reveal key={principle} delay={index * 0.05}>
                  <li className="flex items-start gap-3 glass p-4 rounded-lg border border-border/50">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/90">{principle}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* Первый шаг */}
        <section className="relative py-16 px-4 overflow-hidden">
          <div className="container mx-auto max-w-4xl">
            <Reveal>
              <div className="glass-strong p-8 sm:p-10 rounded-2xl border border-primary/20 flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <Clock className="w-7 h-7 text-primary" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-2xl font-bold mb-2">
                    Первый шаг — за 24 часа
                  </h2>
                  <p className="text-foreground/70 leading-relaxed">
                    Комплект документов (продукт, архитектура, бизнес, дизайн, маркетинг,
                    исследования) и демо-прототип со всеми экранами. Дальше — разработка
                    и автономное сопровождение.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-20 px-4 overflow-hidden">
          <div className="container mx-auto max-w-2xl text-center">
            <Reveal>
              <div className="glass-strong p-10 rounded-2xl border border-primary/20">
                <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                  Опишите задачу — покажу, как это будет работать у вас
                </h2>
                <p className="text-foreground/70 mb-6">
                  Какие контуры поддержки нужны, что останется на вашей стороне и сколько
                  будет стоить сопровождение.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link to="/#order">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
                    >
                      Заказать проект
                    </Button>
                  </Link>
                  <Link to="/">
                    <Button size="lg" variant="outline" className="border-border/50">
                      На главную
                    </Button>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
