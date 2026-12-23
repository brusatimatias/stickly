import { LegalLink, LegalList, LegalSection } from "@/components/legal/LegalShell";
import { CONTACT_EMAIL } from "@/lib/siteMetadata";
import { GOOGLE_PERMISSIONS_URL, GOOGLE_USER_DATA_POLICY_URL } from "@/content/legal/links";

export default function PrivacyEs() {
  return (
    <>
      <p>
        Stickly es un proyecto personal: un tablero semanal de notas adhesivas con recordatorios, un asistente y
        sincronización con Google Calendar. Esta página explica qué guarda sobre vos, para qué, quién más lo maneja
        y cómo borrarlo. Stickly no vende tus datos, no muestra publicidad y no te sigue en otros sitios.
      </p>

      <LegalSection title="Qué guarda Stickly">
        <LegalList>
          <li>
            <strong>Tu cuenta:</strong> email, nombre y foto de perfil (la de Google o la que subas), tu zona
            horaria y, si definís una, tu contraseña (guardada solo como hash bcrypt).
          </li>
          <li>
            <strong>Tus notas:</strong> título, descripción, lugar, fecha y hora, y si están hechas o son borradores.
          </li>
          <li>
            <strong>Los tokens de acceso de Google</strong>, si iniciás sesión con Google, cifrados (AES-256-GCM).
            Le permiten a Stickly mantener al día los eventos de Calendar de tus notas sincronizadas.
          </li>
          <li>
            <strong>Configuración de notificaciones y dispositivos:</strong> tus preferencias de recordatorios y,
            por cada navegador donde activás las notificaciones, la dirección que le da su servicio de push y el
            idioma a usar.
          </li>
          <li>
            <strong>WhatsApp</strong>, si lo vinculás: tu número y los últimos 30 minutos de tu conversación con el
            asistente, para que pueda seguir el hilo. Los mensajes más viejos se borran.
          </li>
          <li>
            <strong>Uso del asistente:</strong> la hora de cada mensaje que enviás, para aplicar los límites de uso.
            La conversación del chat del tablero no se guarda: se pierde al recargar la página.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Datos de Google">
        <p>
          Cuando iniciás sesión con Google, Stickly recibe tu email, nombre y foto de perfil, y pide permiso para
          administrar eventos de tu Google Calendar (<code>calendar.events</code>). Usa ese permiso solo para crear,
          actualizar y borrar los eventos de las notas que elegís sincronizar, y para darse cuenta si borraste
          alguno desde Calendar. Nunca lee, lista ni modifica ningún otro evento de tu calendario.
        </p>
        <p>
          El uso y la transferencia a cualquier otra app de la información recibida de las APIs de Google cumplen
          la <LegalLink href={GOOGLE_USER_DATA_POLICY_URL}>Google API Services User Data Policy</LegalLink>,
          incluidos los requisitos de Uso Limitado (Limited Use). Los datos de Google no se comparten con nadie, no
          se usan para publicidad ni para entrenar modelos de IA.
        </p>
        <p>
          Podés revocar el acceso de Stickly cuando quieras desde las{" "}
          <LegalLink href={GOOGLE_PERMISSIONS_URL}>apps conectadas de tu cuenta de Google</LegalLink>. Eliminar tu
          cuenta de Stickly también lo revoca.
        </p>
      </LegalSection>

      <LegalSection title="Quién más maneja tus datos">
        <p>Estos servicios procesan datos para Stickly, solo para dar la función indicada:</p>
        <LegalList>
          <li>
            <strong>Google Gemini</strong> (el asistente, en el tablero y en WhatsApp): recibe los mensajes que le
            escribís al asistente y las notas que crea o lista para vos. No tu nombre, tu email ni tus datos de
            Calendar. Stickly usa el nivel gratuito de la API de Gemini, en el que Google puede usar ese contenido
            para mejorar sus productos y personas pueden revisarlo, así que no le escribas al asistente nada que no
            quieras que se lea.
          </li>
          <li>
            <strong>Meta (WhatsApp Cloud API)</strong>, si usás el asistente por WhatsApp: transporta tus mensajes y
            las respuestas.
          </li>
          <li>
            <strong>El servicio de push de tu navegador</strong> (Google, Mozilla, Apple o Microsoft), si activás las
            notificaciones: las entrega. Su contenido va cifrado, así que solo tu dispositivo puede leerlo.
          </li>
          <li>
            <strong>Upstash QStash</strong>: programa los recordatorios. Solo recibe el id de la nota y la hora del
            aviso, no su contenido.
          </li>
          <li>
            <strong>Vercel</strong> (hosting y estadísticas anónimas de visitas, sin cookies) y{" "}
            <strong>Neon</strong> (la base de datos).
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          Stickly usa solo las cookies que necesita para funcionar: tu sesión, tu idioma y tu tema. No hay cookies
          de publicidad ni de seguimiento.
        </p>
      </LegalSection>

      <LegalSection title="Borrar tus datos">
        <p>
          Podés eliminar tu cuenta desde tu perfil, en &quot;Eliminar cuenta&quot;. Eso borra al instante tu cuenta,
          notas, configuración, dispositivos e historial de WhatsApp, y revoca el acceso de Stickly a tu cuenta de
          Google. Los eventos que sincronizaste con Google Calendar quedan en tu calendario, donde podés borrarlos
          vos. También podés desvincular WhatsApp o apagar las notificaciones desde el perfil cuando quieras.
        </p>
      </LegalSection>

      <LegalSection title="Menores">
        <p>Stickly no está pensado para menores de 13 años y no recopila sus datos a sabiendas.</p>
      </LegalSection>

      <LegalSection title="Cambios y contacto">
        <p>
          Si esta política cambia, se actualiza esta página junto con su fecha. Para consultas o pedidos, escribí a{" "}
          <LegalLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</LegalLink>.
        </p>
      </LegalSection>
    </>
  );
}
