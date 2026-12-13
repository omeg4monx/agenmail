import { AlertCircle, Check, Mail } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

type Tone = "default" | "success" | "error";

interface ToastItem {
  id: number;
  message: string;
  tone: Tone;
}

type PushToast = (message: string, tone?: Tone) => void;

const ToastContext = createContext<PushToast>(() => {});

// Each tone gets its own meaning-carrying color and icon, never color alone.
const TONE: Record<Tone, { border: string }> = {
  default: { border: "var(--hairline)" },
  success: { border: "color-mix(in oklab, var(--success) 55%, transparent)" },
  error: { border: "color-mix(in oklab, var(--danger) 55%, transparent)" },
};

function TONE_ICON({ tone }: { tone: Tone }) {
  if (tone === "error") return <AlertCircle className="size-4 shrink-0 text-danger" />;
  if (tone === "success") return <Check className="size-4 shrink-0 text-success" />;
  return <Mail className="size-4 shrink-0 text-accent" />;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const counter = useRef(0);
  const timers = useRef<number[]>([]);

  // Clear pending dismiss timers on unmount so they cannot fire into a dead tree.
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const push = useCallback<PushToast>((message, tone = "default") => {
    counter.current += 1;
    const id = counter.current;
    setItems((previous) => [...previous.slice(-2), { id, message, tone }]);
    timers.current.push(
      window.setTimeout(() => setItems((previous) => previous.filter((item) => item.id !== id)), 2400),
    );
  }, []);

  const value = useMemo(() => push, [push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-[90] flex flex-col items-center gap-2">
        {items.map((item) => (
          <div
            key={item.id}
            role="status"
            className="animate-toast glass card-shadow flex items-center gap-2 rounded-full border px-4 py-2.5 text-base font-medium"
            style={{ borderColor: TONE[item.tone].border }}
          >
            <TONE_ICON tone={item.tone} />
            <span className="max-w-[70vw] truncate">{item.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): PushToast {
  return useContext(ToastContext);
}
