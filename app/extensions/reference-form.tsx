'use client';

import { useState, type FormEvent } from 'react';
import { pageReference, utcNow, validateCapture } from '../../extensions/chrome/capture.mjs';
import type { BrowserCapture } from '../../lib/local/browser-capture';

export default function ReferenceForm({ example = false, synthetic, review }: {
  example?: boolean; synthetic: boolean; review: (capture: BrowserCapture) => void;
}) {
  const [error, setError] = useState('');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (key: string) => String(data.get(key) ?? '').trim();
    try {
      const capture: BrowserCapture = { format: 'tav-browser-capture', version: 1, id: crypto.randomUUID(),
        reality: synthetic ? 'synthetic' : 'real', author: field('author'),
        source: { url: pageReference(field('url')), title: field('title'), observedAt: new Date(field('observed')).toISOString().replace(/\.\d{3}Z$/, 'Z') },
        field: { id: field('id'), component: field('component'), name: field('name'), value: field('value') } };
      validateCapture(capture);
      if (capture.source.observedAt > utcNow()) throw new Error('Choose a page observation time in the past.');
      setError(''); review(capture);
    } catch (e) { setError(e instanceof Error ? e.message : 'Check the reference and try again.'); }
  }
  return <form className="reference-form" onSubmit={submit}>
    <label>Page link<input required type="url" name="url" placeholder="https://" defaultValue={example ? 'https://example.invalid/camera/revisions/C18' : ''} maxLength={2048}/></label>
    <label>Page title<input required name="title" defaultValue={example ? 'Camera calibration record' : ''} maxLength={120}/></label>
    <div className="reference-pair"><label>Component<input required name="component" defaultValue={example ? 'Wrist camera' : ''} maxLength={120}/></label>
    <label>Recorded value<input required name="value" defaultValue={example ? 'C18' : ''} maxLength={512}/></label></div>
    <label>Field name<input required name="name" defaultValue={example ? 'Calibration revision' : ''} maxLength={120}/></label>
    <label>Field ID<input required name="id" placeholder="camera.calibration" defaultValue={example ? 'camera.calibration' : ''} maxLength={80}/></label>
    <label>Reported by<input required name="author" defaultValue={example ? 'Demo engineer' : ''} maxLength={120}/></label>
    <label>Page observed at (local time)<input required name="observed" type="datetime-local" defaultValue={example ? '2026-09-01T09:00' : ''}/></label>
    {error && <p role="alert">{error}</p>}
    <button type="submit">Review reference</button>
  </form>;
}
