import { plain } from './dom.js';
// Reads aloud with a voice that is on the phone itself, so it works with no signal.
const synth = typeof speechSynthesis === 'undefined' ? null : speechSynthesis;
function voice() {
  if (!synth) return null;
  const local = synth.getVoices().filter((v) => v.localService && v.lang.toLowerCase().startsWith('en'));
  return local.find((v) => /en[-_]gb/i.test(v.lang)) || local[0] || null;
}
export const canSpeak = () => !!voice();
export const onVoices = (f) => { if (synth) synth.addEventListener?.('voiceschanged', f); };
export function hush() { if (synth) synth.cancel(); }
export function speak(...texts) {
  const v = voice();
  if (!v) return;
  hush();
  for (const t of texts.filter(Boolean)) {
    const u = new SpeechSynthesisUtterance(plain(t));
    u.voice = v;
    u.lang = v.lang;
    u.rate = 0.95;
    synth.speak(u);
  }
}
