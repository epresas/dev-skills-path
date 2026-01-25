import Link from "next/link";
import { Code2, ArrowRight } from "lucide-react";

import { Button } from "@repo/ui";

import { useTranslations } from "next-intl";

export default function HeroSection() {
  const t = useTranslations("Hero");
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="container mx-auto px-4 py-24 md:py-32 lg:py-40">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 flex items-center justify-center gap-2">
            <Code2 className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-semibold tracking-tight">{t('title')}</h1>
          </div>

          <h2 className="mb-6 text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            {t('subtitle')}
          </h2>
          <p className="mb-10 text-pretty text-lg text-muted-foreground md:text-xl lg:text-2xl">
            {t('description')}
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="group gap-2 h-12 px-8 text-base">
              <Link href="/goal-selection">
                {t('startSkillDiagnosisButtonLabel')}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 px-8 text-base">
              <a href="#how-it-works">
                {t('howItWorksButtonLabel')}
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,theme(colors.border)_1px,transparent_1px),linear-gradient(to_bottom,theme(colors.border)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />
    </section>
  );
}
