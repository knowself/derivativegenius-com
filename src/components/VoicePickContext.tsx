"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

// The five voices a client can pick today. All Kokoro voices, cleared for
// client work. Each sample reads the same line:
// "Your story, told right — with your face, your words, and your brand."
export const VOICES = [
  { id: "heart", name: "Heart", blurb: "Warm female voice", src: "/voices/heart.mp3" },
  { id: "bella", name: "Bella", blurb: "Bright female voice", src: "/voices/bella.mp3" },
  { id: "sarah", name: "Sarah", blurb: "Energetic female voice", src: "/voices/sarah.mp3" },
  { id: "adam", name: "Adam", blurb: "Deep male voice", src: "/voices/adam.mp3" },
  { id: "michael", name: "Michael", blurb: "Conversational male voice", src: "/voices/michael.mp3" },
] as const;

export type VoiceId = (typeof VOICES)[number]["id"];

const STORAGE_KEY = "dg-reel-voice-pick";

type VoicePick = {
  selected: VoiceId | null;
  select: (id: VoiceId) => void;
};

const VoicePickContext = createContext<VoicePick>({
  selected: null,
  select: () => {},
});

export function VoicePickProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<VoiceId | null>(null);

  // Remember the pick across visits. Read in an effect so the server
  // and the client render the same first paint.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && VOICES.some((v) => v.id === saved)) {
        setSelected(saved as VoiceId);
      }
    } catch {
      // Private mode or blocked storage — the pick just won't persist.
    }
  }, []);

  const select = (id: VoiceId) => {
    setSelected(id);
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // See above.
    }
  };

  return (
    <VoicePickContext.Provider value={{ selected, select }}>
      {children}
    </VoicePickContext.Provider>
  );
}

export function useVoicePick(): VoicePick {
  return useContext(VoicePickContext);
}

/** One line under the buy button showing which voice the reel will use. */
export function VoicePickStatus() {
  const { selected } = useVoicePick();
  const voice = VOICES.find((v) => v.id === selected);
  return (
    <p
      className="text-base leading-relaxed text-muted-foreground"
      aria-live="polite"
    >
      {voice
        ? `Your reel will use ${voice.name}'s voice.`
        : "No voice picked yet — hear them below, or pay now and we'll ask."}
    </p>
  );
}
