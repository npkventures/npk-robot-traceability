'use client';

import { useState } from 'react';
import type { BrowserCapture } from '../../lib/local/browser-capture';
import ReferenceForm from './reference-form';

export default function CapturePreview() {
  const [record, setRecord] = useState<BrowserCapture>();
  return <section className="clip-card" aria-label="Interactive capture preview">
    <div className="clip-bar"><strong>Tav Capture</strong><span>Synthetic example</span></div>
    <div className="clip-sheet"><h2>{record ? 'Reference reviewed' : 'Capture a reference'}</h2>
    {record ? <div role="status"><p>{record.field.component} / {record.field.name}</p><strong>{record.field.value}</strong><p>{record.source.title}<br/>{record.source.url}</p><p>This preview stays in this tab.</p><button type="button" onClick={() => setRecord(undefined)}>Try another example</button></div>
      : <ReferenceForm example synthetic review={setRecord}/>}</div>
  </section>;
}
