import type { Metadata } from 'next';
import { localWorkspace, MarketingShell } from '../marketing-shell';
import CapturePreview from './capture-preview';
import './capture.css';

export const metadata: Metadata = { title: 'Browser capture - Tav', description: 'Save a reviewed page reference alongside a robot test.', alternates: { canonical: '/extensions/' } };

export default function ExtensionsPage() {
  return <MarketingShell active="Chrome extension"><div className="clip-layout m-wrap">
    <section className="clip-intro"><p className="m-kicker">Tav for Chrome</p><h1>Bring the reference with you.</h1>
    <p>Keep a camera revision, a firmware release, or a part number beside the robot test that used it.</p>
    <a className="m-button" href={localWorkspace ? '/workspace/' : '/app/'}>Open workspace</a>
    <p className="clip-caption">Choose a robot and open <strong>Add a page reference</strong>. Paste a link and review the details.</p>
    <details><summary>Use the Chrome extension</summary><p>Pin Tav to capture the current page title and link. Copy the approved capture, then paste it under <strong>Add a page reference</strong> in your workspace.</p>
    <p>Developer preview. Not published in the Chrome Web Store.</p><a href="/downloads/tav-chrome-extension.zip" download>Get developer package</a>
    <p>Extract the ZIP. In <code>chrome://extensions</code>, enable Developer mode, choose Load unpacked and select the extracted folder.</p></details></section>
    <CapturePreview/></div></MarketingShell>;
}
