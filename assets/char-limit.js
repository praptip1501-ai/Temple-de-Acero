/**
 * Character limit for textareas rendered by snippets/form-field with `char_limit`.
 * maxlength stops typing and pasting at the limit; this keeps the counter under
 * the field in step and swaps it for the limit message once the field is full.
 * Runs once however many fields load it.
 */
(() => {
  if (window.__charLimitReady) return;
  window.__charLimitReady = true;

  const update = (field) => {
    const limit = Number(field.dataset.charLimit);
    const counter = document.getElementById(`${field.id}-count`);
    if (!counter) return;
    const count = field.value.length;
    const full = count >= limit;
    counter.textContent = full ? field.dataset.limitMessage : counter.dataset.template.replace('[count]', String(count));
    counter.toggleAttribute('data-over', full);
  };

  const init = () => document.querySelectorAll('textarea[data-char-limit]').forEach(update);

  document.addEventListener('input', (event) => {
    const field = event.target;
    if (field instanceof HTMLTextAreaElement && field.dataset.charLimit) update(field);
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  document.addEventListener('shopify:section:load', init);
})();
