import { LegalLink, LegalList, LegalSection } from "@/components/legal/LegalShell";
import { CONTACT_EMAIL } from "@/lib/siteMetadata";

export default function TermsEs() {
  return (
    <>
      <p>
        Stickly es un proyecto personal y gratuito, hecho y mantenido por una persona. Al usarlo aceptás estos
        términos. Cómo se manejan tus datos está explicado en la{" "}
        <LegalLink href="/privacy">política de privacidad</LegalLink>.
      </p>

      <LegalSection title="Uso de Stickly">
        <LegalList>
          <li>Necesitás una cuenta para usarlo, y sos responsable de cuidar tu contraseña.</li>
          <li>
            Usalo para tus propias notas y recordatorios. No lo uses para hacer algo ilegal, perjudicar a otros, ni
            para intentar saltear sus límites o acceder a datos de otras personas.
          </li>
          <li>
            El asistente (en el tablero y en WhatsApp) tiene límites de uso diarios, y puede no estar disponible
            cuando se agota su cuota compartida. Puede entenderte mal: revisá las notas que crea.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Sin garantías">
        <p>
          Stickly se ofrece &quot;tal cual&quot;, sin garantías de ningún tipo. Puede tener errores, cambiar, no
          estar disponible o dejar de funcionar. Los recordatorios y la sincronización con Calendar se hacen lo mejor
          posible: no dependas de ellos para nada crítico. En la medida en que la ley lo permita, quien lo mantiene
          no es responsable por pérdidas derivadas de su uso, incluidas notas perdidas o recordatorios que no
          llegaron.
        </p>
      </LegalSection>

      <LegalSection title="Tu contenido y tu cuenta">
        <p>
          Tus notas son tuyas. Podés eliminar tu cuenta y todo su contenido cuando quieras desde tu perfil. Una
          cuenta usada en contra de estos términos puede ser suspendida o eliminada.
        </p>
      </LegalSection>

      <LegalSection title="Cambios y contacto">
        <p>
          Estos términos pueden cambiar; esta página va a mostrar la nueva fecha. Seguir usando Stickly después de
          un cambio implica aceptarlo. Para consultas, escribí a{" "}
          <LegalLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</LegalLink>.
        </p>
      </LegalSection>
    </>
  );
}
