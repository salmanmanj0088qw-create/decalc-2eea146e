import { useRef, useState } from "react";
import { Camera, Mic, MicOff, Sparkles, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Props {
  onEquationDetected: (eq: string) => void;
  currentInput: string;
}

// Phase 2: Input Intelligence — photo OCR, voice dictation, plain-English NLP, smart paste.
export const InputIntelligence = ({ onEquationDetected, currentInput }: Props) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState<null | "photo" | "nlp" | "voice">(null);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  const callNlp = async (text: string, kind: "nlp" | "voice") => {
    setBusy(kind);
    try {
      const { data, error } = await supabase.functions.invoke("nlp-equation", { body: { text } });
      if (error) throw error;
      if (data?.equation) {
        onEquationDetected(data.equation);
        toast.success("Equation parsed", { description: data.equation });
      } else {
        toast.error("No math detected — try rephrasing.");
      }
    } catch (e: any) {
      toast.error("Couldn't parse that", { description: e?.message?.slice(0, 100) });
    } finally {
      setBusy(null);
    }
  };

  const handlePhoto = async (file: File) => {
    setBusy("photo");
    try {
      const b64 = await new Promise<string>((res, rej) => {
        const r = new FileReader();
        r.onload = () => res((r.result as string).split(",")[1] || "");
        r.onerror = rej;
        r.readAsDataURL(file);
      });
      const { data, error } = await supabase.functions.invoke("vision-equation", {
        body: { imageBase64: b64, mimeType: file.type },
      });
      if (error) throw error;
      if (data?.equation) {
        onEquationDetected(data.equation);
        toast.success("Equation extracted from photo", { description: data.equation });
      } else {
        toast.error("Couldn't read the equation — try a clearer photo.");
      }
    } catch (e: any) {
      toast.error("Photo parse failed", { description: e?.message?.slice(0, 100) });
    } finally {
      setBusy(null);
    }
  };

  const toggleVoice = () => {
    const SR: any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      toast.error("Voice input not supported in this browser");
      return;
    }
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      return;
    }
    const rec = new SR();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onstart = () => setListening(true);
    rec.onerror = (e: any) => { setListening(false); toast.error("Voice error: " + e.error); };
    rec.onend = () => setListening(false);
    rec.onresult = (e: any) => {
      const transcript = e.results[0][0].transcript;
      toast.info("Heard: " + transcript);
      callNlp(transcript, "voice");
    };
    recognitionRef.current = rec;
    rec.start();
  };

  const handleAskNlp = () => {
    const t = currentInput.trim();
    if (!t) {
      toast.info("Type a question first, then click ✨ Ask");
      return;
    }
    callNlp(t, "nlp");
  };

  return (
    <div className="flex items-center gap-1.5">
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handlePhoto(f); e.target.value = ""; }}
      />
      <button
        type="button"
        onClick={() => fileRef.current?.click()}
        disabled={busy !== null}
        title="Snap a photo of the equation"
        className="h-8 px-2 rounded-md border border-border bg-background hover:bg-primary/5 hover:border-primary/30 transition-colors flex items-center gap-1 text-[11px] font-medium disabled:opacity-50"
      >
        {busy === "photo" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Camera className="h-3.5 w-3.5" />}
        <span className="hidden sm:inline">Photo</span>
      </button>
      <button
        type="button"
        onClick={toggleVoice}
        disabled={busy !== null && !listening}
        title="Dictate equation"
        className={`h-8 px-2 rounded-md border transition-colors flex items-center gap-1 text-[11px] font-medium disabled:opacity-50 ${listening ? "bg-destructive/10 border-destructive/40 text-destructive animate-pulse" : "border-border bg-background hover:bg-primary/5 hover:border-primary/30"}`}
      >
        {listening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
        <span className="hidden sm:inline">{listening ? "Stop" : "Voice"}</span>
      </button>
      <button
        type="button"
        onClick={handleAskNlp}
        disabled={busy !== null || !currentInput.trim()}
        title="Convert plain English to a math expression"
        className="h-8 px-2 rounded-md border border-primary/40 bg-primary/5 text-primary hover:bg-primary/10 transition-colors flex items-center gap-1 text-[11px] font-semibold disabled:opacity-50"
      >
        {busy === "nlp" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
        <span className="hidden sm:inline">Ask AI</span>
      </button>
    </div>
  );
};
