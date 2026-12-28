import { useState, type FormEvent } from 'react';
import type { Address, Draft } from '../core/mail-provider';
import { t } from './i18n';

interface Props {
  onSend: (draft: Draft) => Promise<void>;
  onCancel: () => void;
}

export function Compose({ onSend, onCancel }: Props) {
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const recipients = parseRecipients(to);
    if (!recipients) return setError(t.invalidRecipient);
    setSending(true);
    try {
      await onSend({ to: recipients, subject, text });
    } catch {
      setError(t.sendFailed);
      setSending(false);
    }
  }

  return (
    <form className="compose" onSubmit={submit} noValidate>
      <label>{t.to}<input value={to} onChange={(e) => setTo(e.target.value)} autoFocus /></label>
      <label>{t.subject}<input value={subject} onChange={(e) => setSubject(e.target.value)} /></label>
      <label className="grow">{t.body}<textarea value={text} onChange={(e) => setText(e.target.value)} /></label>
      {error && <p className="warning" role="alert">{error}</p>}
      <div className="actions">
        <button type="button" onClick={onCancel}>{t.cancel}</button>
        <button type="submit" className="primary" disabled={sending}>{t.send}</button>
      </div>
    </form>
  );
}

function parseRecipients(value: string): Address[] | null {
  const emails = value.split(/[,;]/).map((part) => part.trim()).filter(Boolean);
  const valid = emails.length > 0 && emails.every((email) => /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email));
  return valid ? emails.map((email) => ({ email })) : null;
}
