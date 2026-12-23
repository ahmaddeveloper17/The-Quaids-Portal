"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { SourceLinks } from "@/components/home/SourceLinks";
import { FAMILY_GENERATIONS, FAMILY_MEMBERS, type FamilyMember } from "@/content/family";
import { cn } from "@/lib/utils";

const MEMBER_BY_ID = new Map<string, FamilyMember>(
  FAMILY_MEMBERS.map((member) => [member.id, member]),
);

function getInitials(name: string) {
  return name
    .replace(/\([^)]*\)/g, "")
    .replace(/[“”"']/g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function MemberDetail({ member, className }: { member: FamilyMember; className?: string }) {
  const photo = member.photo;

  return (
    <article
      aria-live="polite"
      className={cn(
        "border border-charcoal/10 bg-deep-green p-6 text-ivory shadow-deep md:p-8",
        className,
      )}
    >
      {photo ? (
        <figure className="mb-6">
          <div className="relative aspect-[4/3] overflow-hidden border border-gold/20 bg-deep-green">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="object-cover"
              style={{ objectPosition: photo.position ?? "center 20%" }}
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-deep-green/35 via-transparent to-transparent"
            />
          </div>
          <figcaption className="mt-2 text-[0.625rem] leading-relaxed text-ivory/45">
            {photo.credit}.{" "}
            {photo.licenseUrl ? (
              <a
                href={photo.licenseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ivory/20 underline-offset-2 transition-colors hover:text-gold"
              >
                {photo.license}
              </a>
            ) : (
              photo.license
            )}{" "}
            ·{" "}
            <a
              href={photo.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-ivory/20 underline-offset-2 transition-colors hover:text-gold"
            >
              Source image
            </a>
          </figcaption>
        </figure>
      ) : null}

      <p className="flex items-center gap-3 text-kicker font-medium text-gold uppercase">
        <span aria-hidden className="h-px w-7 bg-gold/60" />
        {member.relation}
      </p>
      <h3 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight text-ivory">
        {member.name}
      </h3>
      {member.lifespan ? (
        <p className="mt-2 text-xs tracking-[0.12em] text-gold/80 uppercase">{member.lifespan}</p>
      ) : null}

      <p className="mt-5 text-sm leading-[1.8] text-ivory/85">{member.summary}</p>
      <p className="mt-4 text-sm leading-[1.85] text-ivory/70">{member.detail}</p>

      {member.href ? (
        <Link
          href={member.href}
          className="group mt-6 inline-flex items-center gap-2 border-b border-gold/40 pb-1 text-[0.6875rem] font-medium tracking-[0.16em] text-gold uppercase transition-colors hover:border-gold-light hover:text-gold-light"
        >
          {member.hrefLabel ?? "Read more"}
          <ArrowUpRight
            aria-hidden
            className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.75}
          />
        </Link>
      ) : null}

      <div className="mt-6 border-t border-gold/15 pt-5">
        <SourceLinks ids={member.sourceIds} />
      </div>
    </article>
  );
}

export function FamilyTreeExplorer() {
  const [selectedId, setSelectedId] = useState<string>("muhammad-ali-jinnah");
  const selected = MEMBER_BY_ID.get(selectedId) ?? FAMILY_MEMBERS[0];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-start lg:gap-12">
      <ol className="space-y-10 md:space-y-12">
        {FAMILY_GENERATIONS.map((generation, generationIndex) => {
          const members = generation.memberIds
            .map((id) => MEMBER_BY_ID.get(id))
            .filter((member): member is FamilyMember => Boolean(member));
          const detailAppearsHere = generation.memberIds.some((id) => id === selectedId);

          return (
            <li key={generation.id} className="relative">
              {generationIndex > 0 ? (
                <div
                  aria-hidden
                  className="absolute top-[-2.5rem] left-5 h-10 w-px bg-gradient-to-b from-transparent to-gold-muted/40 md:top-[-3rem] md:h-12"
                />
              ) : null}

              <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
                <p className="flex items-center gap-3 text-kicker font-medium text-gold-muted uppercase">
                  <span aria-hidden className="h-px w-7 bg-gold-muted/60" />
                  {generation.kicker}
                </p>
                <h2 className="font-display text-2xl leading-tight text-charcoal md:text-3xl">
                  {generation.label}
                </h2>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-[1.8] text-charcoal/65">
                {generation.description}
              </p>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {members.map((member) => {
                  const isSelected = selectedId === member.id;

                  return (
                    <li key={member.id} className="min-w-0">
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedId(member.id)}
                        className={cn(
                          "group flex h-full w-full flex-col overflow-hidden border p-0 text-left transition-[border-color,background-color,color,box-shadow,transform] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pakistan-green",
                          isSelected
                            ? "-translate-y-0.5 border-deep-green bg-deep-green text-ivory shadow-deep"
                            : "border-charcoal/12 bg-white/65 text-charcoal hover:-translate-y-0.5 hover:border-gold-muted/50 hover:bg-white hover:shadow-soft",
                        )}
                      >
                        <span className="relative block aspect-[4/3] w-full overflow-hidden bg-deep-green">
                          {member.photo ? (
                            <>
                              <Image
                                src={member.photo.src}
                                alt=""
                                fill
                                sizes="(min-width: 1280px) 19rem, (min-width: 640px) 42vw, 90vw"
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                                style={{ objectPosition: member.photo.position ?? "center 20%" }}
                              />
                              <span
                                aria-hidden
                                className="absolute inset-0 bg-gradient-to-t from-deep-green/50 via-transparent to-transparent"
                              />
                            </>
                          ) : (
                            <span
                              aria-hidden
                              className={cn(
                                "relative flex h-full w-full items-center justify-center",
                                isSelected
                                  ? "bg-[radial-gradient(circle_at_30%_20%,rgba(198,161,91,0.28),transparent_55%),linear-gradient(135deg,#0d3024,#04130e)]"
                                  : "bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.9),transparent_55%),linear-gradient(135deg,#e9e2d3,#f5f0e4)]",
                              )}
                            >
                              <span
                                className={cn(
                                  "absolute inset-4 rounded-full border",
                                  isSelected ? "border-gold/25" : "border-pakistan-green/12",
                                )}
                              />
                              <span
                                className={cn(
                                  "absolute inset-8 rounded-full border",
                                  isSelected ? "border-gold/15" : "border-pakistan-green/10",
                                )}
                              />
                              <span
                                className={cn(
                                  "relative font-display text-4xl md:text-5xl",
                                  isSelected ? "text-gold/85" : "text-pakistan-green/45",
                                )}
                              >
                                {getInitials(member.name)}
                              </span>
                            </span>
                          )}
                          <span
                            className={cn(
                              "absolute bottom-3 left-3 inline-flex max-w-[calc(100%-1.5rem)] items-center rounded-full border bg-deep-green/80 px-2.5 py-1 text-[0.5625rem] leading-tight font-medium tracking-[0.16em] uppercase backdrop-blur-sm",
                              isSelected
                                ? "border-gold/35 text-gold"
                                : "border-ivory/20 text-ivory/85",
                            )}
                          >
                            {member.relation}
                          </span>
                        </span>

                        <span className="flex flex-1 flex-col p-4">
                          <span className="block font-display text-xl leading-snug">
                            {member.name}
                          </span>

                          {member.lifespan ? (
                            <span
                              className={cn(
                                "mt-2 block text-[0.6875rem] tracking-[0.12em] uppercase",
                                isSelected ? "text-gold/80" : "text-charcoal/50",
                              )}
                            >
                              {member.lifespan}
                            </span>
                          ) : null}

                          <span
                            className={cn(
                              "mt-3 block text-xs leading-relaxed",
                              isSelected ? "text-ivory/75" : "text-charcoal/65",
                            )}
                          >
                            {member.summary}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {detailAppearsHere ? (
                <div className="mt-4 lg:hidden">
                  <MemberDetail member={selected} />
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>

      <aside className="hidden lg:sticky lg:top-24 lg:block lg:max-h-[calc(100svh-7rem)] lg:overflow-y-auto lg:overscroll-contain lg:pr-1">
        <MemberDetail member={selected} />
        <p className="mt-4 text-xs leading-relaxed text-charcoal/55">
          Select a name in the tree to read what the sources record about that person. Names and
          spellings vary between accounts. Portraits are shown where a public-domain or freely
          licensed archival image could be located; entries without one use a monogram instead.
        </p>
      </aside>
    </div>
  );
}
