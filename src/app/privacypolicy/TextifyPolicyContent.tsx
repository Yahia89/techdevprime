import Image from "next/image";
import type { ReactNode } from "react";

const appStoreUrl =
  "https://apps.apple.com/us/app/textify-find-in-text/id6443910980";
const privacyEmail = "info@techdevprime.com";

function PolicySection({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="relative overflow-hidden rounded-2xl border border-slate-900 bg-slate-900/40 p-6 transition-colors duration-300 hover:border-slate-800/80 md:p-8"
    >
      <div className="pointer-events-none absolute top-0 right-0 h-32 w-32 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent" />
      <h3
        id={id}
        className="mb-4 flex items-center gap-3 text-lg font-medium text-white md:text-xl"
      >
        <span
          aria-hidden="true"
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-indigo-900/50 bg-indigo-950/50 font-mono text-sm text-indigo-400"
        >
          {number}
        </span>
        {title}
      </h3>
      <div className="max-w-[70ch] space-y-4 text-sm leading-relaxed text-slate-400 md:text-base">
        {children}
      </div>
    </section>
  );
}

export default function TextifyPolicyContent() {
  return (
    <div className="space-y-12">
      <header className="flex flex-col gap-6 border-b border-slate-900 pb-8 md:flex-row md:items-center">
        <Image
          src="/textify-icon.png"
          alt=""
          width={96}
          height={96}
          className="h-20 w-20 shrink-0 rounded-2xl border border-slate-800/80 bg-slate-900 object-cover shadow-xl md:h-24 md:w-24"
        />
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
            Textify Privacy Policy
          </h2>
          <p className="mt-1 max-w-xl text-slate-400">
            Scan images and PDFs, then find the text you need.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <div className="flex w-fit items-center gap-2 rounded-md border border-indigo-900/50 bg-indigo-950/30 px-2 py-1 font-mono text-xs text-indigo-400">
              <span>Last updated</span>
              <time dateTime="2026-11-30">November 30, 2026</time>
            </div>
            <a
              href={appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 select-none items-center gap-2 rounded-lg border border-slate-800 bg-black px-3 text-white shadow-md transition-all duration-200 hover:border-slate-700 hover:bg-slate-900 active:scale-[0.98]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 shrink-0 fill-current text-white"
              >
                <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.48C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.41 10.1 17.41 12.63C17.45 15.65 20.06 16.66 20.08 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM15.97 4.17C16.63 3.37 17.07 2.28 16.95 1C15.85 1.04 14.51 1.73 13.72 2.66C13.07 3.42 12.5 4.5 12.64 5.77C13.87 5.87 15.12 5.17 15.97 4.17Z" />
              </svg>
              <span className="flex flex-col text-left">
                <span className="font-sans text-[7.5px] leading-none tracking-wide text-slate-400">
                  Download on the
                </span>
                <span className="mt-0.5 font-sans text-[11px] leading-tight font-semibold text-white">
                  App Store
                </span>
              </span>
            </a>
          </div>
        </div>
      </header>

      <div className="grid gap-8">
        <PolicySection id="textify-information" number={1} title="Information Textify uses">
          <p>
            Textify uses Firebase Authentication to manage account access. When
            you sign in with Apple, Textify receives an account identifier and
            any name and email address Apple shares with the app. If you choose
            Hide My Email, Apple may share a relay address. Guest use has a
            separate app identity so Textify can operate the service and enforce
            usage limits.
          </p>
          <p>
            Textify sends the image region you choose for recognition to Google
            Cloud Vision through its Firebase service. Scans and results you
            save to the Library stay on your device unless you choose to share
            them or use the PDF cloud features described below.
          </p>
          <p>
            When you request page usage for a PDF, Textify uploads the file to
            Google Cloud Storage to inspect the selected pages and prepare a
            quote. After you confirm processing, Textify sends pages that need
            OCR to Google Cloud Vision. Textify associates the job, filename,
            page selection, extracted text, and processing status with your
            account so you can retrieve your result and manage your jobs. A
            processing copy is used even with cloud backup off. Turning on cloud
            backup saves a separate original for your account and uses your
            plan’s storage allowance.
          </p>
          <p>
            Apple bills Textify subscriptions through the App Store. Textify and
            RevenueCat use account and transaction identifiers, product,
            subscription status, and renewal or expiration information to
            activate benefits, restore purchases, apply usage limits, handle
            billing events, and report subscription activity. Textify does not
            receive your payment card details from Apple.
          </p>
          <p>
            Where PDF completion notifications are available, opting in lets
            Textify store an installation identifier, push token, and language
            preference to deliver an alert through Expo Push Service and Apple
            Push Notification service. The alert uses a generic completion
            message. The app checks whether your account can open the job when
            you tap it. You can change notification permission in iOS Settings.
          </p>
          <p>
            Textify uses account, usage, and service-security records to limit
            abuse, protect documents, calculate plan usage, and resolve
            processing errors. Firebase and Google Cloud run authentication,
            request verification, storage, and document processing. RevenueCat
            processes subscription information and can receive a device
            identifier and technical request information from its SDK. Expo and
            Apple deliver optional alerts. Textify does not use document content
            or subscription information for advertising.
          </p>
        </PolicySection>

        <PolicySection
          id="textify-retention"
          number={2}
          title="Retention, deletion, and choices"
        >
          <p>
            Textify keeps job and result data so you can recover processing and
            open your results. Processing files and results can remain in
            service storage after a job finishes. If you chose to keep an
            original in the cloud, it is stored separately and is available
            through your authorized account.
          </p>
          <p>
            Use the job’s deletion action in PDF Jobs to remove an eligible job
            and its hosted files. Use the account deletion option in Profile to
            request deletion of your Textify account and its associated hosted
            data. Files already saved or exported to your device are managed
            separately. Google Cloud Storage can retain recoverable copies of
            deleted PDF objects for seven days before permanent removal. Some
            subscription records may still be retained by Apple or RevenueCat.
            Manage an active subscription in your Apple Account settings.
          </p>
        </PolicySection>

        <section
          aria-labelledby="textify-contact"
          className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-dashed border-slate-800 bg-slate-900/20 p-6 md:flex-row md:items-center md:p-8"
        >
          <div>
            <h3 id="textify-contact" className="font-semibold text-white">
              Contact
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              For questions about the policy, data handling, or deletion,
              contact Textify.
            </p>
          </div>
          <a
            href={`mailto:${privacyEmail}`}
            className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-950/30 transition-all hover:bg-indigo-500 active:scale-95"
          >
            {privacyEmail}
          </a>
        </section>
      </div>
    </div>
  );
}
