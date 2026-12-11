"use client";

import { useCallback, useRef, useState } from "react";
import { Check, Mic, Pause, Play } from "lucide-react";
import { VOICES, useVoicePick, type VoiceId } from "./VoicePickContext";

export default function VoicePicker() {
  const [playingId, setPlayingId] = useState<VoiceId | null>(null);
  const [failedId, setFailedId] = useState<VoiceId | null>(null);
  const { selected, select } = useVoicePick();
  const audioRefs = useRef<Map<VoiceId, HTMLAudioElement | null> | null>(null);

  const getAudioMap = () => {
    if (!audioRefs.current) {
      audioRefs.current = new Map<VoiceId, HTMLAudioElement | null>();
    }
    return audioRefs.current;
  };

  const toggle = useCallback(
    (id: VoiceId) => {
      const audio = getAudioMap().get(id);
      if (!audio) return;
      if (playingId === id) {
        audio.pause();
        setPlayingId(null);
        return;
      }
      if (playingId) {
        getAudioMap().get(playingId)?.pause();
      }
      setFailedId((current) => (current === id ? null : current));
      audio
        .play()
        .then(() => setPlayingId(id))
        .catch(() => setFailedId(id));
    },
    [playingId]
  );

  return (
    <section aria-labelledby="voice-heading" className="mt-14">
      <h2
        id="voice-heading"
        className="text-balance text-2xl font-extrabold tracking-tight text-foreground"
      >
        Pick your voice
      </h2>
      <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
        Hear each voice read the same line. Pick the one that sounds like
        your business — your pick is attached to your payment
        automatically, so there&apos;s nothing extra to send.
      </p>
      <ul className="mt-6 divide-y divide-border overflow-hidden rounded-2xl border bg-card">
        {VOICES.map((voice) => {
          const isPlaying = playingId === voice.id;
          const failed = failedId === voice.id;
          const isSelected = selected === voice.id;
          return (
            <li
              key={voice.id}
              className={`flex items-center gap-4 p-4 sm:p-5 ${
                isSelected ? "bg-primary/5" : ""
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(voice.id)}
                aria-label={
                  isPlaying
                    ? `Pause ${voice.name} sample`
                    : `Play ${voice.name} sample`
                }
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {isPlaying ? (
                  <Pause
                    className="h-6 w-6"
                    aria-hidden="true"
                    fill="currentColor"
                  />
                ) : (
                  <Play
                    className="ml-0.5 h-6 w-6"
                    aria-hidden="true"
                    fill="currentColor"
                  />
                )}
              </button>
              <span className="min-w-0">
                <span className="block text-lg font-bold leading-snug text-foreground">
                  {voice.name}
                </span>
                <span className="mt-0.5 block text-lg leading-relaxed text-muted-foreground">
                  {voice.blurb}
                </span>
                {failed ? (
                  <span className="mt-0.5 block text-base leading-relaxed text-foreground">
                    That sample didn’t load. Tap play to try again.
                  </span>
                ) : null}
              </span>
              <button
                type="button"
                onClick={() => select(voice.id)}
                aria-pressed={isSelected}
                aria-label={
                  isSelected
                    ? `${voice.name} is your pick`
                    : `Use ${voice.name} for your reel`
                }
                className={`ml-auto flex h-11 shrink-0 items-center gap-2 rounded-full px-4 text-base font-bold transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : "bg-primary/10 text-primary"
                }`}
              >
                {isSelected ? (
                  <>
                    <Check className="h-5 w-5" aria-hidden="true" strokeWidth={3} />
                    Selected
                  </>
                ) : (
                  "Use this voice"
                )}
              </button>
              <audio
                ref={(el) => {
                  getAudioMap().set(voice.id, el);
                }}
                src={voice.src}
                preload="none"
                aria-hidden="true"
                onEnded={() =>
                  setPlayingId((current) =>
                    current === voice.id ? null : current
                  )
                }
              />
            </li>
          );
        })}
        <li className="flex items-center gap-4 p-4 sm:p-5">
          <span
            aria-hidden="true"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-muted"
          >
            <Mic className="h-6 w-6 text-muted-foreground" />
          </span>
          <span className="min-w-0">
            <span className="block text-lg font-bold leading-snug text-foreground">
              Joe’s voice{" "}
              <span className="ml-1 rounded-full bg-primary/10 px-2.5 py-1 text-sm font-bold text-primary">
                Coming soon
              </span>
            </span>
            <span className="mt-0.5 block text-lg leading-relaxed text-muted-foreground">
              Joe himself, reading your reel.
            </span>
          </span>
        </li>
      </ul>
    </section>
  );
}
