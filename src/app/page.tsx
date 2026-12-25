import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { DATA } from "@/data/resume";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import HackathonsSection from "@/components/section/hackathons-section";
import ProjectsSection from "@/components/section/projects-section";
import SkillsSection from "@/components/section/skills-section";
import WorkSection from "@/components/section/work-section";
import { ArrowUpRight } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <section id="hero">
        <div className="mx-auto w-full space-y-8">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-2.5 flex flex-col order-2 md:order-1">
              <h1 className="flex flex-col gap-2.5">
                <BlurFadeText
                  as="span"
                  delay={BLUR_FADE_DELAY}
                  className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                  yOffset={8}
                  text={`Hi, I'm ${DATA.name.split(" ")[0]}`}
                />
                <BlurFadeText
                  as="span"
                  delay={BLUR_FADE_DELAY * 1.5}
                  className="text-base sm:text-lg lg:text-xl font-medium text-foreground/90 tracking-tight"
                  text={DATA.headline}
                />
              </h1>
              <BlurFadeText
                as="p"
                className="text-muted-foreground max-w-[660px] text-sm md:text-base leading-relaxed"
                delay={BLUR_FADE_DELAY * 2}
                text={DATA.description}
              />
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2">
              <div className="relative size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted overflow-hidden bg-muted flex-none">
                <Image
                  alt={`Portrait of ${DATA.name}`}
                  src={DATA.avatarUrl}
                  width={128}
                  height={128}
                  preload
                  fetchPriority="high"
                  loading="eager"
                  quality={90}
                  sizes="(max-width: 768px) 96px, 128px"
                  className="size-full object-cover"
                />
              </div>
            </BlurFade>
          </div>
        </div>
      </section>
      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="text-xl font-bold">About</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <Markdown>
                {DATA.summary}
              </Markdown>
            </div>
          </BlurFade>
        </div>
      </section>
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">Work Experience</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <WorkSection />
          </BlurFade>
        </div>
      </section>
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold">Education</h2>
          </BlurFade>
          <div className="flex flex-col gap-8">
            {DATA.education.map((education, index) => {
              const hasLink = Boolean(education.href && education.href.length > 0);
              const content = (
                <div className="w-full flex flex-col gap-y-1">
                  <div className="flex items-start gap-x-3 justify-between w-full">
                    <div className="flex items-start gap-x-3 flex-1 min-w-0">
                      {education.logoUrl ? (
                        <Image
                          src={education.logoUrl}
                          alt={`${education.school} logo`}
                          width={40}
                          height={40}
                          sizes="(max-width: 768px) 32px, 40px"
                          className="size-8 md:size-10 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none bg-white"
                        />
                      ) : (
                        <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none flex items-center justify-center font-bold text-xs text-muted-foreground uppercase select-none">
                          {(education as { school: string }).school
                            .split(" ")
                            .map((w: string) => w[0])
                            .slice(0, 3)
                            .join("")}
                        </div>
                      )}
                      <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                        <div className="font-semibold leading-none flex items-center gap-2">
                          {education.school}
                          {hasLink && (
                            <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" aria-hidden />
                          )}
                        </div>
                        <div className="hidden min-[560px]:flex flex-col gap-0.5">
                          <div className="font-sans text-sm text-muted-foreground">
                            {education.degree}
                          </div>
                          {"cgpa" in education && education.cgpa && (
                            <div className="text-xs text-muted-foreground/80 font-medium">
                              {education.cgpa}
                            </div>
                          )}
                          {"reflection" in education && education.reflection && (
                            <div className="text-xs text-muted-foreground/75 italic pt-0.5">
                              &ldquo;{education.reflection}&rdquo;
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none pt-0.5">
                      <span>{education.period}</span>
                    </div>
                  </div>
                  <div className="min-[560px]:hidden ml-11 flex flex-col gap-0.5 pt-0.5">
                    <div className="font-sans text-sm text-muted-foreground">
                      {education.degree}
                    </div>
                    {"cgpa" in education && education.cgpa && (
                      <div className="text-xs text-muted-foreground/80 font-medium">
                        {education.cgpa}
                      </div>
                    )}
                    {"reflection" in education && education.reflection && (
                      <div className="text-xs text-muted-foreground/75 italic pt-0.5 leading-relaxed">
                        &ldquo;{education.reflection}&rdquo;
                      </div>
                    )}
                  </div>
                </div>
              );

              return (
                <BlurFade
                  key={education.school}
                  delay={BLUR_FADE_DELAY * 8 + index * 0.05}
                >
                  {hasLink ? (
                    <Link
                      href={education.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${education.school} website`}
                      className="block group"
                    >
                      {content}
                    </Link>
                  ) : (
                    <div className="block">
                      {content}
                    </div>
                  )}
                </BlurFade>
              );
            })}
          </div>
        </div>
      </section>
      <section id="skills">
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <SkillsSection />
        </BlurFade>
      </section>
      <section id="projects">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <ProjectsSection />
        </BlurFade>
      </section>
      <section id="achievements">
        <BlurFade delay={BLUR_FADE_DELAY * 13}>
          <HackathonsSection />
        </BlurFade>
      </section>
      <section id="contact" className="relative z-10 isolate pb-12 sm:pb-16">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <ContactSection />
        </BlurFade>
      </section>
      <footer className="text-center text-xs text-muted-foreground pt-4 pb-12 sm:pb-8">
        <p>&copy; {new Date().getFullYear()} {DATA.name}. All rights reserved.</p>
      </footer>
    </main>
  );
}
