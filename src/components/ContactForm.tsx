import { useState, type FormEvent, type ReactElement } from 'react';

type Props = {
  labels: {
    namePlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    messageLabel?: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
    ok: string;
    error: string;
  };
  className?: string;
  visibleLabels?: boolean;
};

export default function ContactForm({ labels, className = 'footer__form', visibleLabels = false }: Props) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          phone: data.get('phone'),
          message: data.get('message'),
          company: data.get('company'),
        }),
      });
      if (!res.ok) throw new Error('fail');
      setStatus('ok');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  function field(label: string, control: ReactElement) {
    if (!visibleLabels) return control;
    return <label className="contact-form__field"><span>{label}</span>{control}</label>;
  }

  return (
    <form className={className} onSubmit={onSubmit}>
      <input
        name="company"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hp-field"
      />
      {field(labels.namePlaceholder, <input
        name="name"
        type="text"
        required
        maxLength={120}
        aria-label={labels.namePlaceholder}
        placeholder={visibleLabels ? undefined : labels.namePlaceholder}
        autoComplete="name"
      />)}
      {field(labels.emailPlaceholder, <input
        name="email"
        type="email"
        required
        maxLength={254}
        aria-label={labels.emailPlaceholder}
        placeholder={visibleLabels ? undefined : labels.emailPlaceholder}
        autoComplete="email"
      />)}
      {field(labels.phonePlaceholder, <input
        name="phone"
        type="tel"
        maxLength={40}
        aria-label={labels.phonePlaceholder}
        placeholder={visibleLabels ? undefined : labels.phonePlaceholder}
        autoComplete="tel"
      />)}
      {field(labels.messageLabel ?? labels.messagePlaceholder, <textarea
        name="message"
        required
        maxLength={4000}
        aria-label={labels.messageLabel ?? labels.messagePlaceholder}
        placeholder={labels.messagePlaceholder}
      />)}
      <button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? labels.sending : labels.submit}
      </button>
      {status === 'ok' && <p className="status" role="status">{labels.ok}</p>}
      {status === 'error' && <p className="status" role="alert">{labels.error}</p>}
    </form>
  );
}
