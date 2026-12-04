export const QUOTE_MODAL_EVENT = 'ecet:open-quote';

export function openQuoteModal() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(QUOTE_MODAL_EVENT));
  }
}
