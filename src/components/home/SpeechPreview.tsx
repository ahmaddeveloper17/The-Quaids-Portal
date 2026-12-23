import { ArrowRight, ArrowUpRight, BadgeCheck, Info } from "lucide-react";
import Link from "next/link";

import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { RevealText } from "@/components/animation/RevealText";
import { SourceLinks } from "@/components/home/SourceLinks";
import { Container } from "@/components/shared/Container";
import { ImageWithCredit } from "@/components/shared/ImageWithCredit";
import { SectionKicker } from "@/components/shared/SectionKicker";
import { SpeechAudioPlayer } from "@/components/speeches/SpeechAudioPlayer";
import { SPEECHES } from "@/content/speeches";

export function SpeechPreview() {
  const address = SPEECHES[0];
  const reply = SPEECHES[1];

  if (!address || !reply) {
    return null;
  }

  const replyAudio = "audio" in reply ? reply.audio : undefined;

  return (
    <section
      id="speeches-preview"
      aria-labelledby="speeches-preview-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-emerald py-[var(--section-y)] text-ivory"
    >
      <Container size="wide">
        <AnimatedSection className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <SectionKicker>In His Own Words · Verified Transcripts</SectionKicker>
            <h2 id="speeches-preview-title" className="mt-5 font-display text-h2 text-ivory">
              <RevealText text="The voice of a new nation." />
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/75">
              Excerpts from Jinnah&apos;s addresses to the first Constituent Assembly of Pakistan,
              reproduced from the official transcript published by the National Assembly of
              Pakistan.
            </p>
          </div>
          <Link
            href="/speeches"
            className="group inline-flex shrink-0 items-center gap-3 self-start text-xs font-medium tracking-[0.16em] text-gold uppercase transition-colors hover:text-gold-light lg:self-auto lg:pb-1"
          >
            Explore the speeches archive
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.75}
            />
          </Link>
        </AnimatedSection>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <AnimatedSection className="lg:col-span-7">
            <article className="flex h-full flex-col">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-kicker font-medium uppercase">
                <span className="inline-flex items-center gap-1.5 text-gold">
                  <BadgeCheck aria-hidden className="size-4" strokeWidth={1.75} />
                  Verified transcript
                </span>
                <span aria-hidden className="h-px w-6 bg-gold/40" />
                <span className="text-ivory/70">{address.dateLabel}</span>
              </div>

              <blockquote className="mt-7 max-w-3xl">
                <p className="font-display text-[clamp(1.6rem,2.8vw,2.25rem)] leading-[1.45] text-ivory italic">
                  “{address.excerpt}”
                </p>
              </blockquote>

              <div className="mt-8 flex items-start gap-4 border-t border-gold/15 pt-6">
                <span aria-hidden className="mt-2.5 h-px w-8 shrink-0 bg-gold/70" />
                <div>
                  <p className="font-display text-lg text-ivory">Muhammad Ali Jinnah</p>
                  <p className="mt-1 text-xs leading-relaxed text-ivory/70">
                    {address.title} · {address.location}
                  </p>
                  <p className="mt-3 max-w-xl text-xs leading-relaxed text-ivory/65">
                    {address.transcriptStatus}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-1 flex-col justify-end gap-5">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    href="/speeches"
                    className="group inline-flex items-center gap-2 text-[0.6875rem] font-medium tracking-[0.16em] text-gold uppercase transition-colors hover:text-gold-light"
                  >
                    Read the full address
                    <ArrowUpRight
                      aria-hidden
                      className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.75}
                    />
                  </Link>
                  <a
                    href={address.originalSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[0.6875rem] tracking-[0.12em] text-ivory/70 uppercase underline underline-offset-4 transition-colors hover:text-gold"
                  >
                    Official transcript
                    <ArrowUpRight aria-hidden className="size-3" strokeWidth={1.75} />
                  </a>
                </div>
                <SourceLinks ids={address.sourceIds} />
              </div>
            </article>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="h-full lg:col-span-5">
            <article className="flex h-full flex-col border border-gold/15 bg-[#071d15]">
              <div className="relative p-2">
                <ImageWithCredit
                  src={reply.image.src}
                  alt={reply.image.alt}
                  width={reply.image.width}
                  height={reply.image.height}
                  sizes="(min-width: 1024px) 34vw, 92vw"
                  className="aspect-[4/3] w-full object-cover saturate-[0.82]"
                  containerClassName="[&_figcaption]:px-1 [&_figcaption]:text-ivory/70"
                  caption={reply.imageCredit.sourceTitle}
                  credit={`${reply.imageCredit.license} · ${reply.imageCredit.institution}`}
                  creditUrl={reply.imageCredit.sourceUrl}
                />
              </div>

              <div className="flex flex-1 flex-col p-7 md:p-8">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-kicker font-medium uppercase">
                  <span className="text-gold">{reply.dateLabel}</span>
                  <span aria-hidden className="h-px w-5 bg-gold/40" />
                  <span className="text-ivory/70">Constituent Assembly, Karachi</span>
                </div>

                <h3 className="mt-4 font-display text-xl leading-snug text-ivory md:text-2xl">
                  {reply.title}
                </h3>

                <blockquote className="mt-5 border-l border-gold/60 pl-5">
                  <p className="font-display text-lg leading-relaxed text-ivory/85 italic">
                    “{reply.excerpt}”
                  </p>
                </blockquote>

                <p className="mt-6 text-xs leading-relaxed text-ivory/65">
                  {reply.transcriptStatus}.
                </p>

                {replyAudio ? <SpeechAudioPlayer audio={replyAudio} className="mt-6" /> : null}

                <div className="mt-auto flex flex-col gap-4 pt-7">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                    <Link
                      href="/speeches"
                      className="group inline-flex items-center gap-2 text-[0.6875rem] font-medium tracking-[0.16em] text-gold uppercase transition-colors hover:text-gold-light"
                    >
                      Read the reply
                      <ArrowUpRight
                        aria-hidden
                        className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.75}
                      />
                    </Link>
                    <a
                      href={reply.originalSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[0.6875rem] tracking-[0.12em] text-ivory/70 uppercase underline underline-offset-4 transition-colors hover:text-gold"
                    >
                      Official proceedings (PDF)
                      <ArrowUpRight aria-hidden className="size-3" strokeWidth={1.75} />
                    </a>
                  </div>
                  <SourceLinks ids={reply.sourceIds} />
                </div>
              </div>
            </article>
          </AnimatedSection>
        </div>

        <AnimatedSection
          delay={0.1}
          className="mt-9 flex flex-col gap-3 border-t border-gold/15 pt-6 sm:flex-row sm:items-start"
        >
          <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-gold/80" strokeWidth={1.5} />
          <p className="text-xs leading-relaxed text-ivory/65">
            The 11 August address survives as an official transcript; no verified complete recording
            of it is known. The 14 August reply can be heard in the speeches archive. The quotations
            above are text excerpts from the official records; no words have been invented or
            synthesised.
          </p>
        </AnimatedSection>
      </Container>
    </section>
  );
}
