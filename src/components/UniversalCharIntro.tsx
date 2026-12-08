import { useEffect } from 'react';

const DURATION_MS = 2500;

const EXCLUDED_SELECTOR =
  'svg, canvas, script, style, noscript, textarea, input, select, option, [data-no-char-roll], .sr-only';

function buildCharSequence(target: string): string[] {
  if (target === 'A') return ['A'];
  const code = target.charCodeAt(0);

  if (code >= 65 && code <= 90) {
    const seq: string[] = [];
    for (let c = 65; c <= code; c++) seq.push(String.fromCharCode(c));
    return seq;
  }

  if (code >= 97 && code <= 122) {
    const seq: string[] = ['A', 'F', 'L', 'R', 'Z'];
    for (let c = 97; c <= code; c++) seq.push(String.fromCharCode(c));
    return seq;
  }

  if (code >= 48 && code <= 57) {
    const seq: string[] = ['A', 'M', 'Z'];
    for (let c = 48; c <= code; c++) seq.push(String.fromCharCode(c));
    return seq;
  }

  return ['A', 'K', 'Z', '#', '&', '*', target];
}

function getRolledChar(target: string, progress: number): string {
  if (progress <= 0) return 'A';
  if (progress >= 1) return target;
  const seq = buildCharSequence(target);
  const idx = Math.min(seq.length - 1, Math.floor(progress * seq.length));
  return seq[idx];
}

export function UniversalCharIntro() {
  useEffect(() => {
    try {
      if (typeof window === 'undefined') return undefined;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return undefined;
      }
    } catch {
      return undefined;
    }

    const entries: Array<{ node: Text; original: string }> = [];
    let rafId: number | null = null;

    const restoreAll = () => {
      for (let i = 0; i < entries.length; i++) {
        const { node, original } = entries[i];
        if (node.isConnected && node.nodeValue !== original) {
          node.nodeValue = original;
        }
      }
    };

    try {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          if (!node.nodeValue || !/\S/.test(node.nodeValue)) {
            return NodeFilter.FILTER_REJECT;
          }
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          if (parent.closest(EXCLUDED_SELECTOR)) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        },
      });

      let current: Node | null;
      while ((current = walker.nextNode())) {
        entries.push({
          node: current as Text,
          original: current.nodeValue ?? '',
        });
      }

      if (entries.length === 0) {
        return undefined;
      }

      const startTime = performance.now();

      const tick = (now: number) => {
        try {
          const elapsed = now - startTime;
          const progress = Math.min(1, Math.max(0, elapsed / DURATION_MS));

          if (progress >= 1) {
            restoreAll();
            return;
          }

          for (let i = 0; i < entries.length; i++) {
            const { node, original } = entries[i];
            if (!node.isConnected) continue;

            let out = '';
            for (let j = 0; j < original.length; j++) {
              const ch = original[j];
              if (/\s/.test(ch)) {
                out += ch;
              } else {
                out += getRolledChar(ch, progress);
              }
            }
            if (node.nodeValue !== out) {
              node.nodeValue = out;
            }
          }

          rafId = window.requestAnimationFrame(tick);
        } catch {
          restoreAll();
        }
      };

      tick(startTime);

      return () => {
        if (rafId !== null) window.cancelAnimationFrame(rafId);
        restoreAll();
      };
    } catch {
      restoreAll();
      return undefined;
    }
  }, []);

  return null;
}
