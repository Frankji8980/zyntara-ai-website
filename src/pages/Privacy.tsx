import { Footer } from '../components/Footer'
import { PageShell } from '../components/PageShell'
import { EMAIL } from '../lib/content'

export function Privacy() {
  return (
    <>
      <PageShell kicker="Legal · Draft for review" title="Privacy notice">
        <div className="max-w-2xl space-y-10 text-[16px] leading-relaxed text-black/80 sm:text-[18px]">
          <p>
            This draft explains how the Zyntara AI website handles information.
            It should be reviewed before the website is published as a final
            legal notice.
          </p>
          <section>
            <h2 className="mb-3 text-[22px] text-black">Information you provide</h2>
            <p>
              We may receive information you choose to send by email, through
              an enquiry form, or through the Chinese-language support assistant
              (中文客服). Please do not
              submit passwords, API keys, customer records, financial account
              information or other confidential material through the website.
            </p>
          </section>
          <section>
            <h2 className="mb-3 text-[22px] text-black">Chinese-language support assistant</h2>
            <p>
              The 中文客服 button opens a demonstration of a Chinese-language
              customer support assistant. It runs with a separate hosting
              provider and is served through this website. Messages you type
              are sent to an AI service provider (currently Anthropic) to
              generate a response. The demonstration uses simulated trading
              accounts only: you sign in with a trial profile, and no real
              account details are requested. Conversations are held in the
              service&apos;s memory while a session is active and are not
              written to a Zyntara database. A session cookie keeps the trial
              sign-in, and your IP address is used only to apply usage limits.
              Infrastructure providers may process technical logs under their
              own terms.
            </p>
          </section>
          <section>
            <h2 className="mb-3 text-[22px] text-black">How information is used</h2>
            <p>
              Information may be used to respond to enquiries, understand a
              proposed workflow, improve the website and protect the service
              from misuse. We do not sell personal information.
            </p>
          </section>
          <section>
            <h2 className="mb-3 text-[22px] text-black">Contact</h2>
            <p>
              For a privacy question or request, email{' '}
              <a className="underline underline-offset-2" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
              .
            </p>
          </section>
          <p className="text-[13px] text-black/45">Last updated: 17 December 2026</p>
        </div>
      </PageShell>
      <Footer />
    </>
  )
}
