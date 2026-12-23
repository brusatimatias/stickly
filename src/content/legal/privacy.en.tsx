import { LegalLink, LegalList, LegalSection } from "@/components/legal/LegalShell";
import { CONTACT_EMAIL } from "@/lib/siteMetadata";
import { GOOGLE_PERMISSIONS_URL, GOOGLE_USER_DATA_POLICY_URL } from "@/content/legal/links";

export default function PrivacyEn() {
  return (
    <>
      <p>
        Stickly is a personal project: a weekly board of sticky notes with reminders, an assistant and Google
        Calendar sync. This page explains what it stores about you, why, who else handles it and how to delete it.
        Stickly doesn&apos;t sell your data, doesn&apos;t show ads and doesn&apos;t track you across other sites.
      </p>

      <LegalSection title="What Stickly stores">
        <LegalList>
          <li>
            <strong>Your account:</strong> email, name and profile picture (from Google, or the picture you
            upload), your time zone and, if you set one, a password (stored only as a bcrypt hash).
          </li>
          <li>
            <strong>Your notes:</strong> title, description, location, date and time, and whether they&apos;re done
            or drafts.
          </li>
          <li>
            <strong>Google access tokens</strong>, if you sign in with Google, encrypted (AES-256-GCM). They let
            Stickly keep the Calendar events of your synced notes up to date.
          </li>
          <li>
            <strong>Notification settings and devices:</strong> your reminder preferences and, for each browser
            where you turn notifications on, the address its push service gives it and the language to use.
          </li>
          <li>
            <strong>WhatsApp</strong>, if you link it: your phone number and the last 30 minutes of your
            conversation with the assistant, so it can follow up on what you said. Older messages are deleted.
          </li>
          <li>
            <strong>Assistant usage:</strong> the time of each message you send, to enforce the usage limits. The
            board&apos;s chat conversation itself isn&apos;t stored: it&apos;s lost when you reload the page.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Google user data">
        <p>
          When you sign in with Google, Stickly receives your email, name and profile picture, and asks for
          permission to manage events in your Google Calendar (<code>calendar.events</code>). It uses that permission
          only to create, update and delete the events of the notes you choose to sync, and to notice when you
          deleted one of them in Calendar. It never reads, lists or changes any other event in your calendar.
        </p>
        <p>
          Stickly&apos;s use and transfer to any other app of information received from Google APIs will adhere to
          the <LegalLink href={GOOGLE_USER_DATA_POLICY_URL}>Google API Services User Data Policy</LegalLink>,
          including the Limited Use requirements. Google user data is not shared with anyone, not used for
          advertising and not used to train AI models.
        </p>
        <p>
          You can revoke Stickly&apos;s access at any time from your{" "}
          <LegalLink href={GOOGLE_PERMISSIONS_URL}>Google account&apos;s connected apps</LegalLink>. Deleting your
          Stickly account revokes it too.
        </p>
      </LegalSection>

      <LegalSection title="Who else handles your data">
        <p>These services process data on Stickly&apos;s behalf, only to provide the feature they&apos;re listed for:</p>
        <LegalList>
          <li>
            <strong>Google Gemini</strong> (the assistant, on the board and on WhatsApp): receives the messages you
            write to the assistant and the notes it creates or lists for you. Not your name, email or Calendar
            data. Stickly uses the Gemini API&apos;s free tier, under which Google may use that content to improve
            its products and people may review it, so don&apos;t write anything to the assistant you wouldn&apos;t
            want read.
          </li>
          <li>
            <strong>Meta (WhatsApp Cloud API)</strong>, if you use the WhatsApp assistant: carries your messages
            and the replies.
          </li>
          <li>
            <strong>Your browser&apos;s push service</strong> (Google, Mozilla, Apple or Microsoft), if you turn
            notifications on: delivers them. Their content is encrypted so only your device can read it.
          </li>
          <li>
            <strong>Upstash QStash</strong>: schedules reminders. It only receives the note&apos;s id and the time
            to remind you, not its content.
          </li>
          <li>
            <strong>Vercel</strong> (hosting, and anonymous visit statistics without cookies) and{" "}
            <strong>Neon</strong> (the database).
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          Stickly only sets the cookies it needs to work: your session, your language and your theme. There are no
          advertising or tracking cookies.
        </p>
      </LegalSection>

      <LegalSection title="Deleting your data">
        <p>
          You can delete your account from your profile, in &quot;Delete account&quot;. That deletes your account,
          notes, settings, devices and WhatsApp history right away, and revokes Stickly&apos;s access to your Google
          account. Events you synced to Google Calendar stay in your calendar, where you can delete them yourself.
          You can also unlink WhatsApp or turn notifications off from the profile at any time.
        </p>
      </LegalSection>

      <LegalSection title="Children">
        <p>Stickly isn&apos;t meant for children under 13 and doesn&apos;t knowingly collect their data.</p>
      </LegalSection>

      <LegalSection title="Changes and contact">
        <p>
          If this policy changes, this page will be updated along with its date. For questions or requests, write to{" "}
          <LegalLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</LegalLink>.
        </p>
      </LegalSection>
    </>
  );
}
