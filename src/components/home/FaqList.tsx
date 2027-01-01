"use client";

import { Plus } from "lucide-react";
import { useEffect, useRef, type MouseEvent } from "react";
import type { FaqAnswer } from "@/lib/faq-schema";
import { Reveal } from "./motion";

const FOLD_MS = 450;
const FOLD_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
/** Lets the browser keep one answer open at a time when scripts are unavailable. */
const GROUP = "home-faq";

const answerOf = (item: HTMLDetailsElement) => item.querySelector<HTMLElement>(":scope > p");

function unfold(item: HTMLDetailsElement) {
  item.open = true;
  const answer = answerOf(item);
  if (!answer) return;
  const { height, paddingBottom } = getComputedStyle(answer);
  answer.animate(
    { height: ["0px", height], paddingBottom: ["0px", paddingBottom] },
    { duration: FOLD_MS, easing: FOLD_EASE },
  );
  answer.firstElementChild?.animate(
    { transform: ["translateY(0.875rem)", "none"] },
    { duration: 500, easing: "ease-out" },
  );
}

function fold(item: HTMLDetailsElement) {
  if (!item.open || item.dataset.closing !== undefined) return;
  const answer = answerOf(item);
  if (!answer) {
    item.open = false;
    return;
  }
  // The question's "open" styling ends now; the answer stays in place until it has folded away.
  item.dataset.closing = "";
  const { height, paddingBottom } = getComputedStyle(answer);
  const text = answer.firstElementChild?.animate(
    { transform: ["none", "translateY(0.875rem)"] },
    { duration: 500, easing: "ease-out", fill: "forwards" },
  );
  const folding = answer.animate(
    { height: [height, "0px"], paddingBottom: [paddingBottom, "0px"] },
    { duration: FOLD_MS, easing: FOLD_EASE, fill: "forwards" },
  );
  folding.onfinish = () => {
    item.open = false;
    delete item.dataset.closing;
    folding.cancel();
    text?.cancel();
  };
}

/**
 * The questions, as native <details> elements: every answer is in the page's
 * HTML and the list works with no JavaScript at all. With JavaScript, opening
 * and closing is animated and opening one question folds the other away.
 */
export function FaqList({ faqs }: { faqs: readonly FaqAnswer[] }) {
  const list = useRef<HTMLUListElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof Element.prototype.animate !== "function") return;
    animated.current = true;
    // From here this component keeps one answer open at a time, so the
    // outgoing answer can fold away instead of vanishing.
    list.current?.querySelectorAll("details").forEach((item) => item.removeAttribute("name"));
  }, []);

  function onQuestionClick(event: MouseEvent<HTMLElement>) {
    if (!animated.current) return; // leave it to the browser
    const item = event.currentTarget.parentElement;
    if (!(item instanceof HTMLDetailsElement)) return;
    event.preventDefault();
    if (item.dataset.closing !== undefined) return;
    if (item.open) {
      fold(item);
      return;
    }
    list.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach(fold);
    unfold(item);
  }

  return (
    <ul ref={list} className="border-t border-ink/20">
      {faqs.map((item, i) => (
        <Reveal
          as="li"
          key={item.question}
          y={22}
          duration={0.7}
          delay={Math.min(i, 5) * 0.05}
          margin="0px 0px -8% 0px"
          className="relative border-b border-ink/20"
        >
          <details name={GROUP} open={i === 0} className="group/faq">
            <summary
              onClick={onQuestionClick}
              className="group flex w-full cursor-pointer list-none items-center gap-5 py-6 text-left [&::-webkit-details-marker]:hidden"
            >
              {/* Drawn with CSS so the question's text is the question alone */}
              <span
                aria-hidden
                data-n={String(i + 1).padStart(2, "0")}
                className="rh-eyebrow w-6 shrink-0 text-ink/45 transition-colors duration-300 before:content-[attr(data-n)] rh-open:text-brand"
              />
              <h3 className="flex-1 font-display text-2xl font-bold uppercase leading-[1.02] transition-transform duration-300 ease-out rh-group-hover:translate-x-1.5 sm:text-[1.75rem]">
                {item.question}
              </h3>
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-ink/20 transition-[background-color,border-color,color,transform] duration-300 ease-out rh-group-hover:border-ink rh-group-hover:bg-ink rh-group-hover:text-white rh-open:rotate-45 rh-open:border-brand rh-open:bg-brand rh-open:text-white">
                <Plus aria-hidden className="size-5" />
              </span>
            </summary>
            {/* Directly after the question: the site check pairs each <summary> with the <p> that follows it */}
            <p className="max-w-2xl overflow-hidden pb-7 pl-11 pr-4 text-[1.0625rem] leading-relaxed text-ink/75 sm:pr-16">
              <span className="block">{item.answer}</span>
            </p>
          </details>
          {/* Marks the question you have open */}
          <span
            aria-hidden
            className="rh-faq-mark absolute -left-3 bottom-0 top-0 w-[3px] rounded-full bg-brand sm:-left-5"
          />
        </Reveal>
      ))}
    </ul>
  );
}
