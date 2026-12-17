"use client";

import React, { useEffect, useRef, useState } from 'react';
import { trackGaGenerateLead } from '@/lib/tracking/ga4/events';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send,
  MessageCircle,
  Building2,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import { cn } from '@/lib/utils'
import { contactFormSchema } from '@/features/contact/model/contactFormSchema'

type ContactFieldName = 'firstName' | 'email' | 'subject' | 'message'
type ContactFieldErrors = Partial<Record<ContactFieldName, string>>

const contactInfo = [
  {
    icon: Phone,
    title: "Infolinia",
    value: "+48 793 993 430",
    subtext: "od 9.00-17.00",
    action: "tel:+48793993430",
    color: "text-green-500",
    bg: "bg-green-500/10"
  },
  {
    icon: Mail,
    title: "Email",
    value: "evapremium.kontakt@gmail.com",
    subtext: "Odpowiadamy w 24h",
    action: "mailto:evapremium.kontakt@gmail.com",
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    icon: MapPin,
    title: "Siedziba",
    value: "Gdynia, Pogórze",
    subtext: "ul. Tadeusza Kościuszki 34/1",
    action: "https://maps.google.com",
    color: "text-red-500",
    bg: "bg-red-500/10"
  }
];

type ContactFormState = 'idle' | 'submitting' | 'success'

export default function ContactSection() {
  const [formState, setFormState] = useState<ContactFormState>('idle');
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({})
  const leadTrackedRef = useRef(false);

  useEffect(() => {
    if (formState !== 'success' || leadTrackedRef.current) {
      return;
    }

    leadTrackedRef.current = true;
    trackGaGenerateLead('contact_form');
  }, [formState]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitError(null)
    setFieldErrors({})

    const form = e.currentTarget
    const payload = {
      firstName: (form.elements.namedItem('firstName') as HTMLInputElement).value.trim(),
      email: (form.elements.namedItem('email') as HTMLInputElement).value.trim(),
      subject: (form.elements.namedItem('subject') as HTMLInputElement).value.trim(),
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value.trim(),
    }

    const parsed = contactFormSchema.safeParse(payload)
    if (!parsed.success) {
      const nextErrors: ContactFieldErrors = {}
      for (const [key, messages] of Object.entries(parsed.error.flatten().fieldErrors)) {
        if (messages?.[0]) {
          nextErrors[key as ContactFieldName] = messages[0]
        }
      }
      setFieldErrors(nextErrors)
      const firstError = Object.values(nextErrors)[0]
      setSubmitError(firstError ?? 'Sprawdź poprawność pól formularza.')
      return
    }

    setFormState('submitting')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      })

      const result = (await response.json()) as {
        success?: boolean
        error?: string
        details?: ContactFieldErrors
      }

      if (!response.ok || !result.success) {
        if (result.details) {
          const apiErrors: ContactFieldErrors = {}
          for (const [key, messages] of Object.entries(result.details)) {
            const msg = Array.isArray(messages) ? messages[0] : messages
            if (msg) {
              apiErrors[key as ContactFieldName] = msg
            }
          }
          setFieldErrors(apiErrors)
        }
        setSubmitError(result.error ?? 'Nie udało się wysłać wiadomości.')
        setFormState('idle')
        return
      }

      setFormState('success')
      form.reset()
    } catch {
      setSubmitError('Błąd połączenia. Sprawdź internet i spróbuj ponownie.')
      setFormState('idle')
    }
  }

  return (
    <div className="bg-[#FFFFFF] pb-20 pt-10">
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 md:px-6">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left Side - Contact Info & Map */}
          <div className="lg:col-span-5 space-y-8">
            {/* Info Cards */}
            <div className="grid gap-4">
              {contactInfo.map((info, idx) => {
                const Icon = info.icon;
                return (
                  <a 
                    key={idx} 
                    href={info.action}
                    className="flex items-center gap-5 p-5 rounded-xl bg-[#FFFFFF] border border-white/5 hover:border-white/20 hover:bg-neutral-100 transition-all duration-300 group"
                  >
                    <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-110", info.bg)}>
                      <Icon className={cn("w-6 h-6", info.color)} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 font-medium mb-1">{info.title}</p>
                      <h4 className="text-lg font-bold text-white group-hover:text-red-500 transition-colors">{info.value}</h4>
                      <p className="text-xs text-gray-400">{info.subtext}</p>
                    </div>
                    <ArrowRight className="ml-auto w-5 h-5 text-gray-400 group-hover:text-white opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                  </a>
                );
              })}
            </div>

            {/* Map Preview */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
              <iframe
                src="https://www.google.com/maps?q=ul.+Tadeusza+Kościuszki+34%2F1,+81-198+Pogórze,+Gdynia&output=embed&hl=pl&z=16"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(85%) grayscale(20%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokalizacja EvaPremium"
                className="opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              />
              <div className="absolute inset-0 pointer-events-none border-2 border-white/5 rounded-2xl" />
            </div>
            
            <div className="p-6 bg-[#FFFFFF] rounded-xl border border-white/5">
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="w-5 h-5 text-gray-400" />
                <h4 className="font-bold text-white">Dane Firmowe</h4>
              </div>
              <div className="space-y-2 text-sm text-gray-400">
                <p>EvaPremium Klaudia Kłosińska</p>
                <p>NIP: 5871715880</p>
                <p>ul. Tadeusza Kościuszki 34/1</p>
                <p>81-198 Pogórze</p>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#FFFFFF] border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 blur-[80px] rounded-full pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-8">
                <MessageCircle className="w-6 h-6 text-red-500" />
                <h3 className="text-2xl font-bold text-white">Napisz do nas</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-gray-400">Imię</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      autoComplete="given-name"
                      placeholder="Wpisz imię"
                      className={cn(
                        'bg-white border-neutral-300 text-neutral-950 placeholder:text-neutral-400 focus:border-red-500 focus:ring-red-500/20 h-12',
                        fieldErrors.firstName && 'border-red-500',
                      )}
                      aria-invalid={!!fieldErrors.firstName}
                      aria-describedby={fieldErrors.firstName ? 'firstName-error' : undefined}
                      required
                    />
                    {fieldErrors.firstName ? (
                      <p id="firstName-error" className="text-sm text-red-600" role="alert">
                        {fieldErrors.firstName}
                      </p>
                    ) : null}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-400">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="twoj@email.com"
                      className={cn(
                        'bg-white border-neutral-300 text-neutral-950 placeholder:text-neutral-400 focus:border-red-500 focus:ring-red-500/20 h-12',
                        fieldErrors.email && 'border-red-500',
                      )}
                      aria-invalid={!!fieldErrors.email}
                      aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                      required
                    />
                    {fieldErrors.email ? (
                      <p id="email-error" className="text-sm text-red-600" role="alert">
                        {fieldErrors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-gray-400">Temat</Label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="Czego dotyczy wiadomość?"
                    className={cn(
                      'bg-white border-neutral-300 text-neutral-950 placeholder:text-neutral-400 focus:border-red-500 focus:ring-red-500/20 h-12',
                      fieldErrors.subject && 'border-red-500',
                    )}
                    aria-invalid={!!fieldErrors.subject}
                    aria-describedby={fieldErrors.subject ? 'subject-error' : undefined}
                    minLength={3}
                    required
                  />
                  {fieldErrors.subject ? (
                    <p id="subject-error" className="text-sm text-red-600" role="alert">
                      {fieldErrors.subject}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-gray-400">Wiadomość</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Treść wiadomości (min. 10 znaków)..."
                    rows={6}
                    className={cn(
                      'bg-white border-neutral-300 text-neutral-950 placeholder:text-neutral-400 focus:border-red-500 focus:ring-red-500/20 resize-none',
                      fieldErrors.message && 'border-red-500',
                    )}
                    aria-invalid={!!fieldErrors.message}
                    aria-describedby="message-hint message-error"
                    minLength={10}
                    required
                  />
                  <p id="message-hint" className="text-xs text-gray-400">
                    Minimum 10 znaków
                  </p>
                  {fieldErrors.message ? (
                    <p id="message-error" className="text-sm text-red-600" role="alert">
                      {fieldErrors.message}
                    </p>
                  ) : null}
                </div>

                {submitError ? (
                  <p
                    className="text-sm text-red-600"
                    role="alert"
                    aria-live="polite"
                  >
                    {submitError}
                  </p>
                ) : null}

                <Button 
                  type="submit" 
                  disabled={formState === 'submitting' || formState === 'success'}
                  className={cn(
                    "w-full h-14 text-base font-bold transition-all duration-300",
                    formState === 'success' 
                      ? "bg-green-600 hover:bg-green-700 text-white"
                      : "bg-red-600 text-white hover:bg-red-700"
                  )}
                >
                  {formState === 'idle' && (
                    <>
                      Wyślij Wiadomość
                      <Send className="ml-2 w-4 h-4" />
                    </>
                  )}
                  {formState === 'submitting' && "Wysyłanie..."}
                  {formState === 'success' && (
                    <>
                      Wysłano Pomyślnie
                      <CheckCircle className="ml-2 w-5 h-5" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
