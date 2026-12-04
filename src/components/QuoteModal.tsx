'use client';

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { services, contactInfo } from '@/data/ecetData';
import { QUOTE_MODAL_EVENT } from '@/lib/quoteModal';

interface FormState {
  name: string;
  organisation: string;
  phone: string;
  email: string;
  service: string;
  description: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const emptyForm: FormState = {
  name: '',
  organisation: '',
  phone: '',
  email: '',
  service: '',
  description: '',
};

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) {
    errors.name = 'Veuillez saisir votre nom complet.';
  }
  if (!form.organisation.trim()) {
    errors.organisation = 'Veuillez indiquer votre entreprise ou organisation.';
  }
  if (!form.phone.trim()) {
    errors.phone = 'Veuillez saisir votre numéro de téléphone ou WhatsApp.';
  }
  if (!form.email.trim()) {
    errors.email = 'Veuillez saisir votre adresse email.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Veuillez saisir une adresse email valide.';
  }
  if (!form.service) {
    errors.service = 'Veuillez sélectionner un service.';
  }
  return errors;
}

export default function QuoteModal() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    const handler = () => {
      setOpen(true);
      setSubmitted(false);
      setForm(emptyForm);
      setErrors({});
    };
    window.addEventListener(QUOTE_MODAL_EVENT, handler);
    return () => window.removeEventListener(QUOTE_MODAL_EVENT, handler);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (!open) return null;

  const setField = (field: keyof FormState) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleReset = () => {
    setForm(emptyForm);
    setSubmitted(false);
    setErrors({});
  };

  let whatsappUrl = contactInfo.whatsappUrl;

  if (submitted) {
    const message = [
      'Bonjour ECET,',
      `Nom : ${form.name}`,
      `Entreprise : ${form.organisation}`,
      `Téléphone / WhatsApp : ${form.phone}`,
      `Email : ${form.email}`,
      `Service : ${form.service}`,
      form.description ? `Description du projet : ${form.description}` : '',
    ]
      .filter((line) => line.length > 0)
      .join('\n');
    whatsappUrl = `${contactInfo.whatsappUrl}?text=${encodeURIComponent(message)}`;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-lg rounded-lg bg-surface p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Fermer"
          className="absolute right-4 top-4 rounded p-1 text-body hover:text-heading"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div>
            <h3 className="text-2xl font-bold text-heading">Demande envoyée</h3>
            <p className="mt-3 text-body">
              Merci {form.name}. Votre demande a été enregistrée. Vous pouvez l’envoyer
              directement via WhatsApp ou continuer votre inscription.
            </p>
            <div className="mt-6 rounded-md border border-border bg-surface-subtle p-4 text-sm">
              <p>
                <span className="font-semibold text-heading">Nom :</span> {form.name}
              </p>
              <p>
                <span className="font-semibold text-heading">Entreprise :</span> {form.organisation}
              </p>
              <p>
                <span className="font-semibold text-heading">Téléphone / WhatsApp :</span> {form.phone}
              </p>
              <p>
                <span className="font-semibold text-heading">Email :</span> {form.email}
              </p>
              <p>
                <span className="font-semibold text-heading">Service :</span> {form.service}
              </p>
              {form.description ? (
                <p>
                  <span className="font-semibold text-heading">Description :</span> {form.description}
                </p>
              ) : null}
            </div>
            <div className="mt-8 space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="block rounded-md bg-steel px-4 py-2 text-center font-semibold text-white"
              >
                Envoyer via WhatsApp
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="w-full rounded-md border border-border px-4 py-2 font-semibold text-heading"
              >
                Nouvelle demande
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <h3 className="text-2xl font-bold text-heading">Demande d’Étude</h3>
            <p className="mt-2 text-sm text-body">
              Remplissez le formulaire pour être contacté par ECET.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label htmlFor="quote-name" className="block text-sm font-semibold text-heading">
                  Nom complet *
                </label>
                <input
                  id="quote-name"
                  type="text"
                  value={form.name}
                  onChange={setField('name')}
                  placeholder="Votre nom"
                  className="mt-1 w-full rounded-md border border-border px-3 py-2 text-body outline-none focus:border-steel"
                />
                {errors.name ? <p className="mt-1 text-sm text-red-600">{errors.name}</p> : null}
              </div>

              <div>
                <label htmlFor="quote-organisation" className="block text-sm font-semibold text-heading">
                  Entreprise / Organisation *
                </label>
                <input
                  id="quote-organisation"
                  type="text"
                  value={form.organisation}
                  onChange={setField('organisation')}
                  placeholder="Nom de votre entreprise"
                  className="mt-1 w-full rounded-md border border-border px-3 py-2 text-body outline-none focus:border-steel"
                />
                {errors.organisation ? (
                  <p className="mt-1 text-sm text-red-600">{errors.organisation}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="quote-phone" className="block text-sm font-semibold text-heading">
                  Téléphone / WhatsApp *
                </label>
                <input
                  id="quote-phone"
                  type="tel"
                  value={form.phone}
                  onChange={setField('phone')}
                  placeholder="+212 …"
                  className="mt-1 w-full rounded-md border border-border px-3 py-2 text-body outline-none focus:border-steel"
                />
                {errors.phone ? <p className="mt-1 text-sm text-red-600">{errors.phone}</p> : null}
              </div>

              <div>
                <label htmlFor="quote-email" className="block text-sm font-semibold text-heading">
                  Email *
                </label>
                <input
                  id="quote-email"
                  type="email"
                  value={form.email}
                  onChange={setField('email')}
                  placeholder="vous@exemple.ma"
                  className="mt-1 w-full rounded-md border border-border px-3 py-2 text-body outline-none focus:border-steel"
                />
                {errors.email ? <p className="mt-1 text-sm text-red-600">{errors.email}</p> : null}
              </div>

              <div>
                <label htmlFor="quote-service" className="block text-sm font-semibold text-heading">
                  Service *
                </label>
                <select
                  id="quote-service"
                  value={form.service}
                  onChange={setField('service')}
                  className="mt-1 w-full rounded-md border border-border px-3 py-2 text-body outline-none focus:border-steel"
                >
                  <option value="">Sélectionner un service</option>
                  {services.map((s) => (
                    <option key={s.title} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
                {errors.service ? <p className="mt-1 text-sm text-red-600">{errors.service}</p> : null}
              </div>

              <div>
                <label htmlFor="quote-description" className="block text-sm font-semibold text-heading">
                  Description du projet
                </label>
                <textarea
                  id="quote-description"
                  rows={4}
                  value={form.description}
                  onChange={setField('description')}
                  placeholder="Présentez brièvement votre projet"
                  className="mt-1 w-full rounded-md border border-border px-3 py-2 text-body outline-none focus:border-steel"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-8 w-full rounded-md bg-steel px-4 py-2 font-semibold text-white"
            >
              Envoyer la demande
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
