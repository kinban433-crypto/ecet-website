'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { contactInfo } from '@/data/ecetData';

interface Fields {
  name: string;
  email: string;
  phone: string;
  position: string;
  portfolio: string;
  message: string;
}

const empty: Fields = {
  name: '',
  email: '',
  phone: '',
  position: '',
  portfolio: '',
  message: '',
};

const positions = [
  'Ingénieur structure',
  'Ingénieur électricité / fluides',
  'Technicien VRD / génie civil',
  'Chef de projet',
  'Candidature spontanée',
];

const inputClass =
  'mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-heading outline-none transition-colors focus:border-forest focus:ring-2 focus:ring-forest/15';

export default function CareersForm() {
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
    if (!form.position) next.position = 'Veuillez sélectionner un poste.';
    if (!form.message.trim()) next.message = 'Présentez brièvement votre profil.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSent(true);
  };

  const mailto = `mailto:${contactInfo.careersEmail}?subject=${encodeURIComponent(
    `Candidature — ${form.position} — ${form.name}`
  )}&body=${encodeURIComponent(
    [
      `Nom : ${form.name}`,
      `Email : ${form.email}`,
      `Téléphone : ${form.phone || '—'}`,
      `Poste : ${form.position}`,
      `CV / portfolio : ${form.portfolio || '—'}`,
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
        <h2 className="mt-4 text-2xl text-heading">Candidature prête à être envoyée</h2>
        <p className="mt-2 text-sm leading-relaxed text-body">
          Merci {form.name}. Envoyez votre candidature par email, en joignant votre CV, à{' '}
          <a href={`mailto:${contactInfo.careersEmail}`} className="font-medium text-forest underline">
            {contactInfo.careersEmail}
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
            Nouvelle candidature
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
      <h2 className="text-2xl text-heading">Postuler chez ECET</h2>
      <p className="mt-1 text-sm text-body">
        Renseignez votre profil : votre candidature sera préparée pour un envoi par email avec
        votre CV.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="career-name" className="block text-xs font-semibold text-heading">
            Nom complet *
          </label>
          <input
            id="career-name"
            type="text"
            value={form.name}
            onChange={setField('name')}
            className={inputClass}
            placeholder="Votre nom"
          />
          {errors.name ? <p className="mt-1 text-xs text-red-700">{errors.name}</p> : null}
        </div>

        <div>
          <label htmlFor="career-email" className="block text-xs font-semibold text-heading">
            Email *
          </label>
          <input
            id="career-email"
            type="email"
            value={form.email}
            onChange={setField('email')}
            className={inputClass}
            placeholder="vous@exemple.ma"
          />
          {errors.email ? <p className="mt-1 text-xs text-red-700">{errors.email}</p> : null}
        </div>

        <div>
          <label htmlFor="career-phone" className="block text-xs font-semibold text-heading">
            Téléphone
          </label>
          <input
            id="career-phone"
            type="tel"
            value={form.phone}
            onChange={setField('phone')}
            className={inputClass}
            placeholder="+212 …"
          />
        </div>

        <div>
          <label htmlFor="career-position" className="block text-xs font-semibold text-heading">
            Poste visé *
          </label>
          <select
            id="career-position"
            value={form.position}
            onChange={setField('position')}
            className={inputClass}
          >
            <option value="">Sélectionner un poste</option>
            {positions.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          {errors.position ? <p className="mt-1 text-xs text-red-700">{errors.position}</p> : null}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="career-portfolio" className="block text-xs font-semibold text-heading">
          Lien CV / LinkedIn / portfolio
        </label>
        <input
          id="career-portfolio"
          type="url"
          value={form.portfolio}
          onChange={setField('portfolio')}
          className={inputClass}
          placeholder="https://…"
        />
      </div>

      <div className="mt-4">
        <label htmlFor="career-message" className="block text-xs font-semibold text-heading">
          Votre parcours *
        </label>
        <textarea
          id="career-message"
          rows={5}
          value={form.message}
          onChange={setField('message')}
          className={inputClass}
          placeholder="Formation, expérience et motivation…"
        />
        {errors.message ? <p className="mt-1 text-xs text-red-700">{errors.message}</p> : null}
      </div>

      <button
        type="submit"
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Préparer ma candidature
      </button>
    </form>
  );
}
