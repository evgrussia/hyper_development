import { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Github,
  Layers,
  ShieldCheck,
  X,
  ZoomIn,
} from 'lucide-react';
import { ScrollProgress } from '@/components/common/ScrollProgress';
import { ScrollToTop } from '@/components/common/ScrollToTop';
import { Header } from '@/components/landing/Header';
import { Footer } from '@/components/landing/Footer';
import { Breadcrumb } from '@/components/portfolio/Breadcrumb';
import { Reveal } from '@/components/common/Reveal';
import { ProjectDetailBackground } from '@/components/backgrounds/ProjectDetailBackground';
import { caseSections, getCaseBySlug } from '@/data/cases';
import { CASE_STATUS_META } from '@/lib/caseStatus';
import { assetUrl } from '@/lib/assets';

const EXPLORERS: Record<string, string> = {
  'BNB Smart Chain': 'https://bscscan.com/address/',
  Ethereum: 'https://etherscan.io/address/',
  Goerli: 'https://goerli.etherscan.io/address/',
};

function CopyableAddress({ address }: { address: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // буфер обмена недоступен — адрес остаётся видимым, копирование не критично
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="flex items-start gap-2 font-mono text-xs sm:text-sm text-foreground/80 hover:text-primary transition-colors text-left" 
      title="Скопировать адрес"
    >
      <span className="break-all">{address}</span>
      {copied ? (
        <Check className="w-4 h-4 text-green-400 shrink-0" />
      ) : (
        <Copy className="w-4 h-4 shrink-0 opacity-60" />
      )}
    </button>
  );
}

function CaseGallery({ screenshots, title }: { screenshots: string[]; title: string }) {
  const [selected, setSelected] = useState<string | null>(null);

  if (screenshots.length === 0) return null;

  return (
    <section className="py-12 lg:py-16 px-4">
      <div className="container mx-auto max-w-7xl">
        <Reveal>
          <h2 className="text-2xl lg:text-3xl font-bold mb-8">Скриншоты</h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {screenshots.map((src, i) => (
            <Reveal key={src} delay={Math.min(i, 6) * 0.08}>
              <motion.button
                type="button"
                className="relative rounded-xl overflow-hidden glass border border-border/50 group cursor-pointer w-full"
                onClick={() => setSelected(src)}
                whileHover={{ y: -4 }}
              >
                <div className="aspect-video bg-foreground/5">
                  <img
                    src={assetUrl(src)}
                    alt={`${title} — скриншот ${i + 1}`}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors flex items-center justify-center">
                  <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg" />
                </div>
              </motion.button>
            </Reveal>
          ))}
        </div>

        <AnimatePresence>
          {selected && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-md p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            >
              <button
                type="button"
                className="absolute top-6 right-6 p-2 glass rounded-full border border-border/50 hover:border-primary/30 transition-colors"
                onClick={() => setSelected(null)}
                aria-label="Закрыть"
              >
                <X className="w-6 h-6" />
              </button>
              <motion.img
                src={assetUrl(selected)}
                alt={title}
                className="max-w-full max-h-[85vh] rounded-xl shadow-2xl"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default function CaseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getCaseBySlug(slug) : null;

  if (!project) {
    return <Navigate to="/#portfolio" replace />;
  }

  const section = caseSections.find((s) => s.key === project.section);
  const status = CASE_STATUS_META[project.status];

  return (
    <>
      <ScrollProgress />
      <Header />
      <main className="relative">
        <div className="absolute inset-0 -z-10">
          <ProjectDetailBackground />
        </div>

        <div className="container mx-auto max-w-7xl px-4 pt-24 lg:pt-28">
          <Breadcrumb
            items={[
              { label: 'Портфолио', href: '/#portfolio' },
              ...(section ? [{ label: section.title, href: `/#portfolio-${section.key}` }] : []),
              { label: project.title },
            ]}
          />
        </div>

        {/* Hero */}
        <section className="pt-8 lg:pt-12 pb-12 lg:pb-16 px-4">
          <div className="container mx-auto max-w-7xl">
            <Reveal>
              <div className="relative rounded-2xl overflow-hidden glass border border-border/50">
                <div className="aspect-video lg:aspect-[21/9] relative bg-gradient-to-br from-primary/20 to-accent/20">
                  <img
                    src={assetUrl(project.heroImage)}
                    alt={project.title}
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
                </div>

                <div className="p-6 lg:p-10">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    {section && (
                      <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-semibold border border-primary/30">
                        {section.title}
                      </span>
                    )}
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${status.className}`}>
                      {status.label}
                    </span>
                    <span className="px-3 py-1 rounded-full glass-strong text-foreground/70 text-xs font-semibold border border-border/50">
                      {project.year}
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-3">
                    {project.title}
                  </h1>
                  <p className="text-base lg:text-xl text-foreground/70 mb-6 max-w-3xl">
                    {project.tagline}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {project.siteUrl && (
                      <motion.a
                        href={project.siteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold hover:opacity-90 transition-opacity"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <ExternalLink className="w-4 h-4" />
                        Открыть сайт
                      </motion.a>
                    )}
                    {project.repoUrl && (
                      <motion.a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border border-border/50 text-foreground/80 font-semibold hover:text-foreground hover:border-primary/30 transition-all"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Github className="w-4 h-4" />
                        GitHub
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Описание и особенности */}
        <section className="py-8 lg:py-12 px-4">
          <div className="container mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Reveal className="lg:col-span-2">
              <div className="glass rounded-xl p-6 lg:p-8 border border-border/50 h-full">
                <h2 className="text-2xl font-bold mb-4">О проекте</h2>
                <p className="text-foreground/80 leading-relaxed text-base lg:text-lg">
                  {project.description}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="glass rounded-xl p-6 lg:p-8 border border-border/50 h-full">
                <h2 className="text-xl font-bold mb-4">Технологии</h2>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg bg-foreground/5 text-foreground/70 text-sm border border-border/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {project.features.length > 0 && (
          <section className="py-8 lg:py-12 px-4">
            <div className="container mx-auto max-w-7xl">
              <Reveal>
                <h2 className="text-2xl lg:text-3xl font-bold mb-8">Что сделано</h2>
              </Reveal>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                {project.features.map((feature, i) => (
                  <Reveal key={feature} delay={Math.min(i, 8) * 0.06}>
                    <div className="glass rounded-xl p-5 border border-border/50 h-full flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <p className="text-foreground/80 text-sm lg:text-base">{feature}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Блокчейн */}
        {project.blockchain && (
          <section className="py-12 lg:py-16 px-4">
            <div className="container mx-auto max-w-7xl">
              <Reveal>
                <div className="flex items-center gap-3 mb-3">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl lg:text-3xl font-bold">Блокчейн и смарт-контракты</h2>
                </div>
                <p className="text-foreground/70 max-w-3xl mb-8">{project.blockchain.summary}</p>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <Reveal>
                  <div className="glass rounded-xl p-6 border border-border/50 h-full">
                    <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">
                      Сеть
                    </div>
                    <div className="text-lg font-semibold">{project.blockchain.network}</div>
                  </div>
                </Reveal>
                <Reveal delay={0.08}>
                  <div className="glass rounded-xl p-6 border border-border/50 h-full">
                    <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">
                      Инструменты
                    </div>
                    <div className="text-lg font-semibold">{project.blockchain.toolkit}</div>
                  </div>
                </Reveal>
              </div>

              {project.blockchain.contracts.length > 0 && (
                <>
                  <Reveal>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Layers className="w-5 h-5 text-primary" />
                      Контракты ({project.blockchain.contracts.length})
                    </h3>
                  </Reveal>
                  <div className="space-y-3 mb-8">
                    {project.blockchain.contracts.map((contract, i) => (
                      <Reveal key={contract.name} delay={Math.min(i, 8) * 0.05}>
                        <div className="glass rounded-xl p-5 border border-border/50 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-start">
                          <div className="lg:col-span-4">
                            <div className="font-mono text-sm lg:text-base font-semibold text-foreground">
                              {contract.name}
                            </div>
                            <span className="inline-block mt-2 px-2.5 py-1 rounded-md bg-primary/10 text-primary text-xs font-semibold border border-primary/20">
                              {contract.standard}
                            </span>
                          </div>
                          <p className="lg:col-span-8 text-foreground/75 text-sm lg:text-base">
                            {contract.purpose}
                          </p>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </>
              )}

              {project.blockchain.addresses && project.blockchain.addresses.length > 0 && (
                <>
                  <Reveal>
                    <h3 className="text-xl font-bold mb-4">Адреса в сети</h3>
                  </Reveal>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.blockchain.addresses.map((item, i) => {
                      const explorer = EXPLORERS[item.network];
                      return (
                        <Reveal key={item.address} delay={Math.min(i, 6) * 0.06}>
                          <div className="glass rounded-xl p-5 border border-border/50 h-full">
                            <div className="flex items-center justify-between gap-3 mb-2">
                              <span className="font-semibold">{item.label}</span>
                              <span className="text-xs text-foreground/50">{item.network}</span>
                            </div>
                            <CopyableAddress address={item.address} />
                            {explorer && (
                              <a
                                href={explorer + item.address}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 mt-3 text-xs text-primary hover:underline"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                Открыть в эксплорере
                              </a>
                            )}
                          </div>
                        </Reveal>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </section>
        )}

        <CaseGallery screenshots={project.screenshots} title={project.title} />

        {/* Навигация обратно */}
        <section className="py-12 lg:py-16 px-4">
          <div className="container mx-auto max-w-7xl">
            <Link
              to="/#portfolio"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass border border-border/50 text-foreground/80 hover:text-foreground hover:border-primary/30 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Все проекты портфолио
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
