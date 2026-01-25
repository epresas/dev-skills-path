import { HowItWorksSectionConfiguration } from "./configurations/HowItWorksSection.configuration";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from "@repo/ui";

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative overflow-hidden border-b border-border bg-muted/30">
      <div className="container mx-auto px-4 py-24 md:py-32 lg:py-40">
        <div className="mx-auto max-w-4xl text-center mb-16">
          <h2 className="mb-6 text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            How it works
          </h2>
          <p className="text-pretty text-lg text-muted-foreground md:text-xl lg:text-2xl">
            {"Stop feeling stuck. Get a personalized roadmap based on your current skills and career goals."}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {HowItWorksSectionConfiguration.steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={index} className="transition-all hover:shadow-md border-primary/10">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {step.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}