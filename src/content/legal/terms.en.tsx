import { LegalLink, LegalList, LegalSection } from "@/components/legal/LegalShell";
import { CONTACT_EMAIL } from "@/lib/siteMetadata";

export default function TermsEn() {
  return (
    <>
      <p>
        Stickly is a free personal project, built and maintained by one person. By using it you accept these terms.
        How your data is handled is explained in the <LegalLink href="/privacy">privacy policy</LegalLink>.
      </p>

      <LegalSection title="Using Stickly">
        <LegalList>
          <li>You need an account to use it, and you&apos;re responsible for keeping your password safe.</li>
          <li>
            Use it for your own notes and reminders. Don&apos;t use it to break the law, to harm others, or to try
            to get around its limits or access other people&apos;s data.
          </li>
          <li>
            The assistant (on the board and on WhatsApp) has daily usage limits, and it may be unavailable when its
            shared quota runs out. It can misunderstand you: check the notes it creates.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="No guarantees">
        <p>
          Stickly is provided &quot;as is&quot;, without warranties of any kind. It may have errors, change, be
          unavailable or shut down. Reminders and Calendar sync are best-effort: don&apos;t rely on them for
          anything critical. As far as the law allows, the maintainer isn&apos;t liable for any loss that comes from
          using it, including lost notes or missed reminders.
        </p>
      </LegalSection>

      <LegalSection title="Your content and your account">
        <p>
          Your notes are yours. You can delete your account and everything in it at any time from your profile. An
          account used in breach of these terms may be suspended or deleted.
        </p>
      </LegalSection>

      <LegalSection title="Changes and contact">
        <p>
          These terms may change; this page will show the new date. Using Stickly after a change means you accept
          it. For questions, write to <LegalLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</LegalLink>.
        </p>
      </LegalSection>
    </>
  );
}
