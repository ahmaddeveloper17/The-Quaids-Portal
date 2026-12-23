import { ExternalLink, Headphones } from "lucide-react";

import type { SpeechAudio } from "@/types/speech";
import { cn } from "@/lib/utils";

type SpeechAudioPlayerProps = {
  audio: SpeechAudio;
  className?: string;
};

export function SpeechAudioPlayer({ audio, className }: SpeechAudioPlayerProps) {
  return (
    <div className={cn("border border-gold/20 bg-deep-green/60 p-4 md:p-5", className)}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            aria-hidden
            className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold"
          >
            <Headphones className="size-4" strokeWidth={1.5} />
          </span>
          <div>
            <p className="text-[0.625rem] font-medium tracking-[0.18em] text-gold uppercase">
              Historical recording
            </p>
            <p className="mt-1 font-display text-base leading-snug text-ivory md:text-lg">
              {audio.title}
            </p>
            <p className="mt-1 text-[0.625rem] tracking-[0.14em] text-ivory/50 uppercase">
              {audio.durationLabel}
            </p>
          </div>
        </div>
        <a
          href={audio.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[0.625rem] tracking-[0.12em] text-ivory/65 uppercase underline underline-offset-4 transition-colors hover:text-gold"
        >
          Open recording
          <ExternalLink aria-hidden className="size-3" strokeWidth={1.75} />
        </a>
      </div>

      <div className="mt-4 overflow-hidden border border-gold/15 bg-[#071d15]">
        <iframe
          title={`${audio.title} — historical audio recording`}
          src={audio.embedUrl}
          height={166}
          loading="lazy"
          allow="autoplay; encrypted-media"
          className="block h-[166px] w-full border-0"
        />
      </div>

      <p className="mt-3 text-xs leading-relaxed text-ivory/60">{audio.note}</p>
      <p className="mt-1.5 text-[0.625rem] leading-relaxed text-ivory/45">{audio.credit}</p>
    </div>
  );
}
