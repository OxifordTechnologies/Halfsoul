"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

type Message = {
  id: number;
  sender: "visitor" | "assistant";
  text: string;
};

type CompanyReply = {
  text: string;
  followUps: string[];
};

const WELCOME_MESSAGE =
  "I'm Soulmate, the HALF SOUL guide. Ask me about our services, design approach, locations, or how to begin a project.";

const SUGGESTED_QUESTIONS = [
  "About our studio",
  "Our services",
  "Our locations",
  "Our design process",
];

function getCompanyResponse(question: string): CompanyReply {
  const query = question.toLowerCase();

  if (/where|location|kochi|bengaluru|bangalore|thodupuzha/.test(query)) {
    return {
      text: "HALF SOUL INTERIORS is based in Thodupuzha, Kerala. For a project enquiry, you can reach our studio at halfsoul.interiors@gmail.com.",
      followUps: ["How do we begin?", "About our studio", "Tell us about your project"],
    };
  }

  if (/service|residential|commercial|space plan|what do you do/.test(query)) {
    return {
      text: "Our services include residential interior design, commercial interior design, and space planning. We shape each brief around the space, your needs, and how you want it to feel.",
      followUps: ["What is your design process?", "Can you handle residential projects?", "How do we begin?"],
    };
  }

  if (/process|how|start|begin|stages/.test(query)) {
    return {
      text: "We begin by understanding your lifestyle and the space, then develop layouts, concepts, and material selections. From detailed design through execution and styling, we guide the project toward a considered handover.",
      followUps: ["What services do you offer?", "Where is the studio?", "Tell us about your project"],
    };
  }

  if (/material|style|value|approach|design/.test(query)) {
    return {
      text: "Our approach balances warm minimalism, honest natural materials, spatial harmony, and emotional comfort. We aim for refined spaces that feel personal and timeless.",
      followUps: ["What services do you offer?", "What is your design process?", "Tell us about your project"],
    };
  }

  if (/contact|email|reach|enquiry|enquire/.test(query)) {
    return {
      text: "You can contact HALF SOUL INTERIORS at halfsoul.interiors@gmail.com or send a project enquiry through our contact page.",
      followUps: ["How do we begin?", "Where is the studio?", "About our studio"],
    };
  }

  if (/about|company|studio|who are|half soul/.test(query)) {
    return {
      text: "HALF SOUL INTERIORS is a luxury interior design studio based in Thodupuzha, Kerala. We create refined, timeless spaces that balance aesthetic precision with everyday comfort.",
      followUps: ["What services do you offer?", "What is your design process?", "Where is the studio?"],
    };
  }

  return {
    text: "I can help with information about HALF SOUL INTERIORS, our services, design approach, locations, and project process. For a specific project, please contact our studio at halfsoul.interiors@gmail.com.",
    followUps: ["About our studio", "What services do you offer?", "How do we begin?"],
  };
}

export default function CompanyChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [showLauncherLogo, setShowLauncherLogo] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, sender: "assistant", text: WELCOME_MESSAGE },
  ]);
  const [followUps, setFollowUps] = useState<string[]>([]);
  const nextMessageId = useRef(1);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const logoTimeoutRef = useRef<number | null>(null);
  const panelTitleId = useId();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "end",
    });
  }, [isOpen, messages, prefersReducedMotion]);

  useEffect(() => {
    if (isOpen || prefersReducedMotion) {
      return;
    }

    const interval = window.setInterval(() => {
      setShowLauncherLogo(true);
      logoTimeoutRef.current = window.setTimeout(() => {
        setShowLauncherLogo(false);
      }, 2200);
    }, 9000);

    return () => {
      window.clearInterval(interval);
      if (logoTimeoutRef.current !== null) {
        window.clearTimeout(logoTimeoutRef.current);
        logoTimeoutRef.current = null;
      }
    };
  }, [isOpen, prefersReducedMotion]);

  function sendQuestion(question: string) {
    const text = question.trim();
    if (!text) return;

    const visitorId = nextMessageId.current++;
    const responseId = nextMessageId.current++;
    const reply = getCompanyResponse(text);
    setMessages((current) => [
      ...current,
      { id: visitorId, sender: "visitor", text },
      { id: responseId, sender: "assistant", text: reply.text },
    ]);
    setFollowUps(reply.followUps);
    setInput("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendQuestion(input);
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-modal="false"
            aria-labelledby={panelTitleId}
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            style={{ maxHeight: "min(42rem, calc(100dvh - 7rem))" }}
            className="fixed bottom-20 right-4 z-[70] flex max-h-[calc(100dvh-7rem)] w-[22rem] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-[1.75rem] border border-white/70 bg-[#FBF9F6] shadow-[0_28px_90px_rgba(38,38,38,0.3)] ring-1 ring-[#262626]/5"
          >
            <header className="relative flex items-center justify-between gap-3 border-b border-[#D9C2AD]/25 bg-gradient-to-br from-[#262626] via-[#332922] to-[#734E39] px-4 py-4 text-[#F6F3EE]">
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#D9C2AD]/70 bg-[#D9C2AD] shadow-inner">
                  <Image
                    src="/brand/half soul circle logo.jpeg"
                    alt=""
                    fill
                    sizes="40px"
                    className="object-cover scale-[1.05]"
                  />
                </div>
                <div className="min-w-0">
                  <h2
                    id={panelTitleId}
                    className="truncate text-[15px] font-semibold tracking-wide"
                  >
                    HALF SOUL
                  </h2>
                  <p className="mt-1 flex items-center gap-1.5 text-[9px] font-medium tracking-[0.16em] uppercase text-[#E5CCB7]">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
                    </span>
                    Soulmate · Online
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close Soulmate"
                onClick={() => setIsOpen(false)}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[#F6F3EE]/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9C2AD]"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </header>

            <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto bg-[linear-gradient(180deg,#FBF9F6_0%,#F6F3EE_100%)] px-4 py-5">
              <div
                role="log"
                aria-live="polite"
                aria-relevant="additions"
                className="flex flex-col gap-3.5"
              >
                {messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.24,
                      delay: prefersReducedMotion ? 0 : Math.min(index * 0.04, 0.12),
                    }}
                    className={`flex gap-2 ${
                      message.sender === "visitor"
                        ? "items-end justify-end"
                        : "items-start"
                    }`}
                  >
                    {message.sender === "assistant" && (
                      <span
                        aria-hidden="true"
                        className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#734E39] text-[#F6F3EE] shadow-sm"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                      </span>
                    )}
                    <div
                      className={`max-w-[calc(100%-2.25rem)] rounded-2xl px-3.5 py-3 shadow-sm ${
                        message.sender === "visitor"
                          ? "rounded-br-md bg-[#734E39] text-[#F6F3EE]"
                          : "rounded-bl-md border border-[#D9C2AD]/40 bg-white/95 text-[#262626]/85"
                      }`}
                    >
                      {message.id === 0 && (
                        <span className="mb-1.5 block text-[9px] font-semibold tracking-[0.18em] uppercase text-[#9A7157]">
                          Welcome
                        </span>
                      )}
                      <p className="text-[13px] leading-[1.65]">{message.text}</p>
                    </div>
                  </motion.div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {messages.length === 1 && (
                <div className="space-y-2.5">
                  <p className="text-[9px] font-semibold tracking-[0.18em] uppercase text-[#8F735F]">
                    Quick questions
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {SUGGESTED_QUESTIONS.map((question, index) => (
                    <motion.button
                      key={question}
                      type="button"
                      onClick={() => sendQuestion(question)}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 8 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.24,
                        delay: prefersReducedMotion ? 0 : 0.08 + index * 0.05,
                      }}
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      className="group flex min-h-14 items-center justify-between gap-2 rounded-xl border border-[#D9C2AD]/55 bg-white/75 px-3 py-2.5 text-left text-[11px] font-medium leading-snug text-[#734E39] shadow-[0_2px_8px_rgba(38,38,38,0.03)] transition-colors hover:border-[#734E39]/40 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#734E39]"
                    >
                      <span>{question}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-[#9A7157] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {messages.length > 1 && followUps.length > 0 && (
                <div className="space-y-2">
                  <p className="text-[9px] font-semibold tracking-[0.18em] uppercase text-[#8F735F]">
                    Ask another question
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {followUps.map((question) =>
                      question === "Tell us about your project" ? (
                        <Link
                          key={question}
                          href="/contact"
                          className="rounded-full border border-[#734E39]/20 bg-white px-3 py-2 text-[11px] font-medium text-[#734E39] transition-colors hover:border-[#734E39]/40 hover:bg-[#734E39]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#734E39]"
                        >
                          {question}
                        </Link>
                      ) : (
                        <button
                          key={question}
                          type="button"
                          onClick={() => sendQuestion(question)}
                          className="rounded-full border border-[#734E39]/20 bg-white px-3 py-2 text-[11px] font-medium text-[#734E39] transition-colors hover:border-[#734E39]/40 hover:bg-[#734E39]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#734E39]"
                        >
                          {question}
                        </button>
                      ),
                    )}
                  </div>
                </div>
              )}

              {messages.length > 1 && (
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-between gap-3 self-stretch rounded-xl border border-[#734E39]/15 bg-[#734E39]/5 px-3.5 py-3 text-xs font-semibold tracking-wide text-[#734E39] transition-colors hover:border-[#734E39]/30 hover:bg-[#734E39]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#734E39]"
                >
                  <span>
                    <span className="block text-[9px] font-medium tracking-[0.14em] uppercase text-[#8F735F]">
                      Ready to begin?
                    </span>
                    <span className="mt-0.5 block">Tell us about your project</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[#D9C2AD]/35 bg-white/85 p-3"
            >
              <label className="sr-only" htmlFor={`${panelTitleId}-input`}>
                Ask about HALF SOUL INTERIORS
              </label>
              <input
                id={`${panelTitleId}-input`}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask Soulmate..."
                className="min-w-0 flex-1 rounded-full border border-[#D9C2AD]/60 bg-[#F6F3EE] px-4 py-3 text-[13px] text-[#262626] outline-none placeholder:text-[#262626]/45 focus:border-[#734E39] focus:ring-2 focus:ring-[#734E39]/15"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={!input.trim()}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#734E39] text-[#F6F3EE] shadow-sm transition-[background-color,transform] hover:scale-105 hover:bg-[#262626] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#734E39]"
              >
                <Send aria-hidden="true" className="h-4 w-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        aria-label={isOpen ? "Close Soulmate" : "Open Soulmate"}
        aria-expanded={isOpen}
        onClick={() => {
          setShowLauncherLogo(false);
          setIsOpen((open) => !open);
        }}
        className={`fixed bottom-4 right-4 z-[70] inline-flex h-14 items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#D9C2AD]/60 bg-[#734E39] text-sm font-semibold text-[#F6F3EE] shadow-[0_10px_30px_rgba(38,38,38,0.24)] transition-[background-color,transform,width,padding] hover:-translate-y-0.5 hover:bg-[#262626] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#734E39] ${
          showLauncherLogo && !isOpen ? "w-14 px-0" : "px-4"
        }`}
      >
        {isOpen ? (
          <>
            <X aria-hidden="true" className="h-5 w-5" />
            <span>Close guide</span>
          </>
        ) : showLauncherLogo ? (
          <motion.span
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, rotate: -18, scale: 0.72 }
            }
            animate={{ opacity: 1, rotate: 360, scale: [1, 1.32, 1] }}
            transition={{
              opacity: { duration: prefersReducedMotion ? 0 : 0.2 },
              rotate: { duration: prefersReducedMotion ? 0 : 1.8, ease: "easeInOut" },
              scale: {
                duration: prefersReducedMotion ? 0 : 1.8,
                times: [0, 0.5, 1],
                ease: "easeInOut",
              },
            }}
            className="relative h-14 w-14 overflow-hidden rounded-full"
          >
            <Image
              src="/brand/mark-beige.png"
              alt="HALF SOUL"
              fill
              sizes="56px"
              className="scale-[1.55] object-cover"
            />
          </motion.span>
        ) : (
          <>
            <MessageCircle aria-hidden="true" className="h-5 w-5" />
            <span>Soulmate</span>
          </>
        )}
      </button>
    </>
  );
}
