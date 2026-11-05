"use client";

import { useActionState } from "react";
import {
  submitContactForm,
  type ContactFormState,
} from "../services/contact.service";
import { useLanguage } from "../../i18n";
import { homeLocaleEs } from "../locales/es";
import { homeLocaleEn } from "../locales/en";

const initialState: ContactFormState = {
  success: false,
  error: null,
  fieldErrors: {},
};

export const ContactMe = () => {
  const { t } = useLanguage();
  const homeT = t({ es: homeLocaleEs, en: homeLocaleEn });

  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialState,
  );

  if (state.success) {
    return (
      <div className="mx-auto w-full max-w-6xl">
        <div className="glass-panel mx-auto w-full max-w-xl rounded-2xl px-8 py-10 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-green-500/30 bg-green-500/10">
            <span className="text-2xl">✓</span>
          </div>
          <h3 className="text-xl font-semibold text-white">
            {homeT.bookACall.successTitle}
          </h3>
          <p className="mt-2 text-sm text-zinc-400">
            {homeT.bookACall.successMessage}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="text-center">
        <h2 className="text-4xl font-black uppercase text-white sm:text-5xl whitespace-pre-line">
          {homeT.bookACall.heroTitle}
        </h2>
      </div>

      <div className="glass-panel mx-auto mt-10 w-full max-w-xl rounded-2xl px-8 py-10">
        <h3 className="text-center text-xl font-semibold text-white">
          {homeT.bookACall.formTitle}
        </h3>

        {state.error && (
          <div className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-400">
            {state.error}
          </div>
        )}

        <form action={formAction} className="mt-8 space-y-5">
          <div className="space-y-2">
            <label
              htmlFor="service"
              className="text-xs font-mono uppercase tracking-[0.3em] text-zinc-300"
            >
              {homeT.bookACall.serviceLabel}
            </label>
            <select
              id="service"
              name="service"
              className="w-full rounded-lg border border-aperture-gray bg-transparent px-4 py-3 text-sm text-white outline-none transition focus:border-aperture-orange focus:ring-2 focus:ring-aperture-orange/30"
              defaultValue=""
              required
            >
              <option value="" disabled className="bg-black text-white">
                {homeT.bookACall.servicePlaceholder}
              </option>
              <option value="full-stack" className="bg-black text-white">
                {homeT.bookACall.serviceOptions.fullstack}
              </option>
              <option value="ui-ux" className="bg-black text-white">
                {homeT.bookACall.serviceOptions.uiux}
              </option>
              <option value="optimization" className="bg-black text-white">
                {homeT.bookACall.serviceOptions.optimization}
              </option>
              <option value="consulting" className="bg-black text-white">
                {homeT.bookACall.serviceOptions.consulting}
              </option>
            </select>
            {state.fieldErrors.service && (
              <p className="text-xs text-red-400">{state.fieldErrors.service[0]}</p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-xs font-mono uppercase tracking-[0.3em] text-zinc-300"
            >
              {homeT.bookACall.emailLabel}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder={homeT.bookACall.emailPlaceholder}
              className="w-full rounded-lg border border-aperture-gray bg-transparent px-4 py-3 text-sm text-white outline-none transition focus:border-aperture-orange focus:ring-2 focus:ring-aperture-orange/30"
              required
            />
            {state.fieldErrors.email && (
              <p className="text-xs text-red-400">{state.fieldErrors.email[0]}</p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="project"
              className="text-xs font-mono uppercase tracking-[0.3em] text-zinc-300"
            >
              {homeT.bookACall.projectLabel}
            </label>
            <textarea
              id="project"
              name="project"
              rows={4}
              placeholder={homeT.bookACall.projectPlaceholder}
              className="w-full resize-none rounded-lg border border-aperture-gray bg-transparent px-4 py-3 text-sm text-white outline-none transition focus:border-aperture-orange focus:ring-2 focus:ring-aperture-orange/30"
              required
            />
            {state.fieldErrors.project && (
              <p className="text-xs text-red-400">{state.fieldErrors.project[0]}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-lg border border-aperture-orange bg-aperture-orange/10 px-4 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-aperture-orange transition hover:bg-aperture-orange hover:text-black disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? homeT.bookACall.submittingButton : homeT.bookACall.submitButton}
          </button>
        </form>
      </div>
    </div>
  );
};
