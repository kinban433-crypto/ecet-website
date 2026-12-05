'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { contactInfo, services } from '@/data/ecetData';

interface Fields {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const empty: Fields = { name: '', email: '', phone: '', subject: '', message: '' };
const inputClass =
  'mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-heading outline-none transition-colors focus:border-forest focus:ring-2 focus:ring-forest/15';

export default function ContactForm() {
  const [form, setForm] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sent, setSent] = useState(false);

  const setField =
    (field: keyof Fields) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!form.name.trim()) next.name = 'Veuillez saisir votre nom.';
    if (!form.email.trim()) next.email = 'Veuillez saisir votre email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Veuillez saisir une adresse email valide.';
    if (!form.message.trim()) next.message = 'Veuillez décrire votre demande.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSent(true);
  };

  const mailto = `mailto:${contactInfo.email}?subject=${encodeURIComponent(
    `Contact site — ${form.subject || 'Demande'}`
  )}&body=${encodeURIComponent(
    [
      `Nom : ${form.name}`,
      `Email : ${form.email}`,
      `Téléphone : ${form.phone || '—'}`,
      `Sujet : ${form.subject || '—'}`,
      '',
      form.message,
    ].join('\n')
  )}`;

  if (sent) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-7">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest/10 text-forest">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-2xl text-heading">Message prêt à être envoyé</h2>
        <p className="mt-2 text-sm leading-relaxed text-body">
          Merci {form.name}. Votre message a été préparé : envoyez-le depuis votre application
          mail, ou écrivez-nous directement à{' '}
          <a href={`mailto:${contactInfo.email}`} className="font-medium text-forest underline">
            {contactInfo.email}
          </a>
          .
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <a
            href={mailto}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            Envoyer par email
          </a>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setForm(empty);
            }}
            className="rounded-full border border-border px-5 py-3 text-sm font-semibold text-heading transition-colors hover:bg-cream"
          >
            Nouveau message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="rounded-2xl border border-border bg-surface p-6 md:p-7"
    >
      <h2 className="text-2xl text-heading">Écrivez-nous</h2>
      <p className="mt-1 text-sm text-body">
        Décrivez votre besoin : nous revenons vers vous sous 24 à 48 heures ouvrées.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-heading">
            Nom complet *
          </label>
          <input
            id="contact-name"
            type="text"
            value={form.name}
            onChange={setField('name')}
            className={inputClass}
            placeholder="Votre nom"
          />
          {errors.name ? <p className="mt-1 text-xs text-red-700">{errors.name}</p> : null}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-heading">
            Email *
          </label>
          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={setField('email')}
            className={inputClass}
            placeholder="vous@exemple.ma"
          />
          {errors.email ? <p className="mt-1 text-xs text-red-700">{errors.email}</p> : null}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold text-heading">
            Téléphone
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={form.phone}
            onChange={setField('phone')}
            className={inputClass}
            placeholder="+212 …"
          />
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-xs font-semibold text-heading">
            Sujet
          </label>
          <select
            id="contact-subject"
            value={form.subject}
            onChange={setField('subject')}
            className={inputClass}
          >
            <option value="">Sélectionner un sujet</option>
            {services.map((s) => (
              <option key={s.title} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Autre demande">Autre demande</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className="block text-xs font-semibold text-heading">
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={form.message}
          onChange={setField('message')}
          className={inputClass}
          placeholder="Votre projet, sa localisation et vos attentes…"
        />
        {errors.message ? <p className="mt-1 text-xs text-red-700">{errors.message}</p> : null}
      </div>

      <button
        type="submit"
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Envoyer le message
      </button>
    </form>
  );
}
