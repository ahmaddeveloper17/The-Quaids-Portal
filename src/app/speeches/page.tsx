import { ArrowUpRight, BadgeCheck, Info, Volume2, VolumeX } from "lucide-react";

import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { RevealText } from "@/components/animation/RevealText";
import { SourceLinks } from "@/components/home/SourceLinks";
import { Container } from "@/components/shared/Container";
import { ImageWithCredit } from "@/components/shared/ImageWithCredit";
import { SpeechAudioPlayer } from "@/components/speeches/SpeechAudioPlayer";
import { PageCTA } from "@/components/shared/PageCTA";
import { PageHeader } from "@/components/shared/PageHeader";
import { SPEECHES } from "@/content/speeches";
import { getPageMetadata, PAGE_METADATA } from "@/lib/metadata";

export const metadata = getPageMetadata("speeches");

export default function SpeechesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Oratory"
        title="Speeches"
        description={PAGE_METADATA.speeches.description}
        index="IV"
      />

      <section className="relative isolate overflow-hidden bg-emerald py-20 text-ivory md:py-28">
        <Container size="wide">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <AnimatedSection>
              <p className="flex items-center gap-3 text-kicker font-medium text-gold uppercase">
                <span aria-hidden className="h-px w-8 bg-gold/60" />
                Verified Transcripts
              </p>
              <h2 className="mt-5 max-w-3xl font-display text-h2 text-ivory">
                <RevealText text="The voice of a new nation." />
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-[1.9] text-ivory/75">
                The archive began with the two addresses Jinnah delivered at the inauguration of
                Pakistan&apos;s first Constituent Assembly. Both excerpts follow the official record
                published by the National Assembly of Pakistan.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.08}>
              <nav aria-label="Speech archive contents" className="border-l border-gold/30 pl-6">
                <p className="text-kicker font-medium text-gold uppercase">In this archive</p>
                <ol className="mt-4 space-y-3">
                  {SPEECHES.map((speech, index) => (
                    <li key={speech.id}>
                      <a
                        href={`#${speech.slug}`}
                        className="group flex items-baseline gap-3 text-sm text-ivory/75 transition-colors hover:text-gold"
                      >
                        <span className="font-display text-lg text-gold/70">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>
                          <span className="block leading-snug">{speech.title}</span>
                          <span className="mt-0.5 block text-[0.625rem] tracking-[0.12em] text-ivory/45 uppercase">
                            {speech.dateLabel}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </AnimatedSection>
          </div>

          <div className="mt-16 space-y-14">
            {SPEECHES.map((speech, index) => {
              const image = "image" in speech ? speech.image : undefined;
              const imageCredit = "imageCredit" in speech ? speech.imageCredit : undefined;
              const audio = "audio" in speech ? speech.audio : undefined;

              return (
                <AnimatedSection key={speech.id} id={speech.slug}>
                  <article className="border border-gold/15 bg-[#071d15]">
                    <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
                      <div className="p-7 md:p-10 lg:p-12">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-kicker font-medium uppercase">
                          <span className="inline-flex items-center gap-1.5 text-gold">
                            <BadgeCheck aria-hidden className="size-4" strokeWidth={1.75} />
                            {speech.transcriptStatus.startsWith("Official")
                              ? "Official record"
                              : "Verified excerpt"}
                          </span>
                          <span aria-hidden className="h-px w-6 bg-gold/40" />
                          <span className="text-ivory/65">
                            Address {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <h3 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ivory md:text-4xl">
                          {speech.title}
                        </h3>

                        <dl className="mt-6 grid gap-x-6 gap-y-4 border-t border-gold/15 pt-5 sm:grid-cols-2">
                          <div>
                            <dt className="text-[0.625rem] font-medium tracking-[0.16em] text-gold/80 uppercase">
                              Date
                            </dt>
                            <dd className="mt-1 text-sm text-ivory/80">{speech.dateLabel}</dd>
                          </div>
                          <div>
                            <dt className="text-[0.625rem] font-medium tracking-[0.16em] text-gold/80 uppercase">
                              Place
                            </dt>
                            <dd className="mt-1 text-sm text-ivory/80">{speech.location}</dd>
                          </div>
                          <div>
                            <dt className="text-[0.625rem] font-medium tracking-[0.16em] text-gold/80 uppercase">
                              Language
                            </dt>
                            <dd className="mt-1 text-sm text-ivory/80">{speech.language}</dd>
                          </div>
                          <div>
                            <dt className="text-[0.625rem] font-medium tracking-[0.16em] text-gold/80 uppercase">
                              Audio
                            </dt>
                            <dd className="mt-1 flex items-center gap-2 text-sm text-ivory/80">
                              {audio ? (
                                <Volume2
                                  aria-hidden
                                  className="size-3.5 text-gold"
                                  strokeWidth={1.5}
                                />
                              ) : (
                                <VolumeX
                                  aria-hidden
                                  className="size-3.5 text-gold/70"
                                  strokeWidth={1.5}
                                />
                              )}
                              {audio ? "Recording available" : "No verified recording"}
                            </dd>
                          </div>
                        </dl>

                        <p className="mt-7 text-sm leading-[1.9] text-ivory/75">
                          {speech.background}
                        </p>

                        <blockquote className="mt-8 border-l border-gold/60 pl-5 md:pl-6">
                          <p className="font-display text-[clamp(1.35rem,2.2vw,1.9rem)] leading-[1.55] text-ivory/90 italic">
                            “{speech.excerpt}”
                          </p>
                          <footer className="mt-4 text-[0.6875rem] tracking-[0.12em] text-ivory/55 uppercase">
                            Muhammad Ali Jinnah · {speech.dateLabel}
                          </footer>
                        </blockquote>

                        <p className="mt-7 border-t border-gold/15 pt-5 text-xs leading-relaxed text-ivory/60">
                          {speech.transcriptStatus}.
                        </p>

                        {audio ? (
                          <div className="mt-6">
                            <SpeechAudioPlayer audio={audio} />
                          </div>
                        ) : (
                          <p className="mt-5 flex items-start gap-2.5 border border-gold/15 bg-deep-green/40 p-4 text-xs leading-relaxed text-ivory/60">
                            <VolumeX
                              aria-hidden
                              className="mt-0.5 size-4 shrink-0 text-gold/70"
                              strokeWidth={1.5}
                            />
                            No verified complete recording of this address is known to survive. The
                            official transcript is the surviving record.
                          </p>
                        )}

                        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                          <a
                            href={speech.originalSourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-[0.6875rem] font-medium tracking-[0.16em] text-gold uppercase underline underline-offset-4 transition-colors hover:text-gold-light"
                          >
                            Open the official record
                            <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.75} />
                          </a>
                          <SourceLinks ids={speech.sourceIds} />
                        </div>
                      </div>

                      <div className="border-t border-gold/15 bg-[#0a241a] p-7 md:p-10 lg:border-t-0 lg:border-l lg:p-12">
                        {image ? (
                          <ImageWithCredit
                            src={image.src}
                            alt={image.alt}
                            width={image.width}
                            height={image.height}
                            sizes="(min-width: 1024px) 32vw, 92vw"
                            className="aspect-[4/3] w-full border border-gold/10 object-cover saturate-[0.82]"
                            containerClassName="[&_figcaption]:text-ivory/60"
                            caption={imageCredit?.sourceTitle}
                            credit={
                              imageCredit
                                ? `${imageCredit.license} · ${imageCredit.institution}`
                                : undefined
                            }
                            creditUrl={imageCredit?.sourceUrl}
                          />
                        ) : (
                          <div className="flex min-h-[14rem] items-center justify-center border border-gold/10 bg-[radial-gradient(circle_at_center,rgba(198,161,91,0.1),transparent_65%)]">
                            <p className="max-w-xs text-center font-display text-2xl leading-snug text-gold/60 italic">
                              “{speech.excerpt.slice(0, 96)}…”
                            </p>
                          </div>
                        )}

                        <div className="mt-7 border-t border-gold/15 pt-5">
                          <p className="text-kicker font-medium text-gold uppercase">
                            Reading note
                          </p>
                          <p className="mt-3 text-xs leading-[1.8] text-ivory/65">
                            The excerpt is presented for orientation, not as a substitute for the
                            full official transcript. Follow the source link to read the complete
                            record in its original published form.
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                </AnimatedSection>
              );
            })}
          </div>

          <AnimatedSection className="mt-12 flex flex-col gap-3 border-t border-gold/15 pt-6 sm:flex-row sm:items-start">
            <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-gold/80" strokeWidth={1.5} />
            <p className="text-xs leading-relaxed text-ivory/65">
              A historical recording of the 14 August 1947 reply is included with its entry. The 11
              August 1947 address survives as an official transcript; no verified complete recording
              of it is known. No words have been invented or synthesised, and the transcript status
              and original source are shown for every entry.
            </p>
          </AnimatedSection>
        </Container>
      </section>

      <PageCTA
        eyebrow="The Principles Behind the Words"
        title="Read the address as a statement of citizenship."
        description="The vision page gathers four quotations from the 11 August 1947 address and places them beside the principles they describe."
        links={[
          { href: "/vision", label: "Explore the vision", primary: true },
          { href: "/sources", label: "Review the sources" },
        ]}
      />
    </>
  );
}
