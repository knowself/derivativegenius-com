"use client";

import { useCallback, useRef, useState } from "react";
import { Mic, Pause, Play } from "lucide-react";

// The five voices a client can pick today. All Kokoro voices, cleared for
// client work. Each sample reads the same line:
// "Your story, told right — with your face, your words, and your brand."
const VOICES = [
  { id: "heart", name: "Heart", blurb: "Warm female voice", src: "/voices/heart.mp3" },
  { id: "bella", name: "Bella", blurb: "Bright female voice", src: "/voices/bella.mp3" },
  { id: "sarah", name: "Sarah", blurb: "Energetic female voice", src: "/voices/sarah.mp3" },
  { id: "adam", name: "Adam", blurb: "Deep male voice", src: "/voices/adam.mp3" },
  { id: "michael", name: "Michael", blurb: "Conversational male voice", src: "/voices/michael.mp3" },
] as const;

type VoiceId = (typeof VOICES)[number]["id"];

export default function VoicePicker() {
  const [playingId, setPlayingId] = useState<VoiceId | null>(null);
  const [failedId, setFailedId] = useState<VoiceId | null>(null);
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
        your business — then tell us your pick when you send your photos and
        story.
      </p>
      <ul className="mt-6 divide-y divide-border overflow-hidden rounded-2xl border bg-card">
        {VOICES.map((voice) => {
          const isPlaying = playingId === voice.id;
          const failed = failedId === voice.id;
          return (
            <li key={voice.id} className="flex items-center gap-4 p-4 sm:p-5">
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
