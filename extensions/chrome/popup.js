import { pageReference, utcNow, validateCapture } from './capture.mjs';

const element = id => document.getElementById(id);
let observedAt;
let captureId = crypto.randomUUID();
const report = message => { element('error').textContent = message; element('error').focus(); };

try {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  element('url').value = pageReference(tab?.url);
  element('title').value = (tab?.title || 'Page reference').replace(/[\u0000-\u001f\u007f]/g, ' ').slice(0, 120);
  observedAt = utcNow();
  element('observed').textContent = observedAt;
  element('fields').disabled = false;
  element('status').textContent = 'Review the reference and enter the version you want to record.';
} catch {
  element('status').textContent = 'This page is unavailable.';
  report('Open an ordinary HTTP or HTTPS website, then click Tav again. Browser settings, extension pages, the Chrome Web Store and local files are not supported.');
}

element('capture-form').addEventListener('input', () => {
  element('approved').checked = false;
  element('workspace').hidden = true;
  element('status').textContent = 'Review the updated reference before copying.';
  captureId = crypto.randomUUID();
});
// Checkbox changes must not reset their own approval.
element('approved').addEventListener('input', event => event.stopPropagation());

element('capture-form').addEventListener('submit', async event => {
  event.preventDefault();
  element('error').textContent = '';
  if (!element('approved').checked || !observedAt) return;

  element('fields').disabled = true;
  try {
    const capture = validateCapture({ format: 'tav-browser-capture', version: 1, id: captureId,
      reality: element('reality').value, author: element('author').value.trim(),
      source: { url: element('url').value.trim(), title: element('title').value.trim(), observedAt },
      field: { id: element('field-id').value.trim(), component: element('component').value.trim(), name: element('name').value.trim(), value: element('value').value.trim() } });
    await navigator.clipboard.writeText(JSON.stringify(capture));
    element('workspace').hidden = false;
    element('status').textContent = 'Copied. In Tav, select your robot and paste under Add a page reference > From Chrome extension.';
  } catch (error) {
    report(error instanceof Error && error.message.startsWith('Chrome capture:') ? error.message : 'Chrome could not copy this capture. Keep the popup focused and try again.');
  } finally {
    element('fields').disabled = false;

  }
});
