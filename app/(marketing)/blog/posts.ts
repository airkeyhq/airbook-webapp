import type { Language } from '@/lib/i18n/translations';
import { EXPANDED_POSTS } from './expanded-posts';

const POST_METADATA = [
  {"slug":"how-to-run-your-service-business-without-burning-out","category":"Clients","author":"Sophia Kensington","avatar":"/hp1-mirror/assets/images/blog-avatar-1.png","date":"Mar 27, 2026","cover":"/hp1-mirror/assets/images/blog-salon-closing.webp"},
  {"slug":"get-paid-without-the-stress","category":"Payments","author":"Oliver Blackthorne","avatar":"/hp1-mirror/assets/images/blog-avatar-3.png","date":"Mar 10, 2026","cover":"/hp1-mirror/assets/images/blog-salon-checkout.webp"},
  {"slug":"how-to-spend-less-time-on-admin","category":"Work","author":"Oliver Blackthorne","avatar":"/hp1-mirror/assets/images/blog-avatar-3.png","date":"Feb 10, 2026","cover":"/hp1-mirror/assets/images/blog-salon-admin.webp"},
  {"slug":"the-5-systems-every-service-business-needs","category":"System","author":"Mira Lark","avatar":"/hp1-mirror/assets/images/blog-avatar-2.png","date":"Jan 31, 2026","cover":"/hp1-mirror/assets/images/blog-studio-systems.webp"},
  {"slug":"why-your-workflow-feels-messy","category":"Growth","author":"Oliver Blackthorne","avatar":"/hp1-mirror/assets/images/blog-avatar-3.png","date":"Jan 19, 2026","cover":"/hp1-mirror/assets/images/blog-shift-handoff.webp"},
];

const POST_COPY = {
  en: [
    [
      "A calmer closing routine for your salon",
      "Close the day without chasing notes, stray payments, or tomorrow’s confirmations.",
      "Start with tomorrow",
      "Scan the AirBook calendar for early appointments, service changes, and gaps. Give the opening team one short handoff with anything they need to know, from a first-time color consultation to a guest who asked to move their appointment.",
      "Put a finish line on admin",
      "Save formulas and preferences on the client profile while they’re fresh. Check that completed services and retail sales are accounted for, then leave anything nonurgent for tomorrow’s opening checklist.",
    ],
    [
      "A smoother checkout for salons and barbershops",
      "Set expectations before the appointment, then make it easy to pay and rebook on the way out.",
      "Make the price clear before the service",
      "Show the base price when guests book. Confirm any add-ons before you start, and explain deposits or cancellation terms up front so the total at checkout feels familiar.",
      "Build one checkout routine",
      "In AirBook, check the service and retail items together and account for any deposit before taking payment. Once the receipt is sorted, offer a return appointment that fits the service, whether it’s a fringe trim or a root touch-up.",
    ],
    [
      "How to spend less time on salon admin",
      "Trade repeated booking texts and reminder calls for a routine your front desk can keep up with.",
      "Notice what keeps interrupting you",
      "For one week, track the questions that pull you away from the chair. If most people ask about availability, put your AirBook booking link where guests already look, such as your website and social profile.",
      "Automate the repeatable parts",
      "Use appointment reminders for routine details. Keep personal follow-ups, like a check-in after a first color service, with the stylist who can answer questions. Review exceptions in one short admin block rather than between guests.",
    ],
    [
      "Five systems that keep a busy studio running",
      "Give bookings, arrivals, client notes, payments, and rebooking a clear place in the day.",
      "From booking to the chair",
      "First, keep service durations and team availability accurate in the AirBook calendar. Second, use a shared check-in or walk-in queue so the front desk can tell who’s waiting and who’s ready for their next guest.",
      "From the chair to the next visit",
      "Third, save formulas and preferences in the guest’s profile. Fourth, reconcile services and retail at checkout. Fifth, suggest the next visit before the guest leaves. Assign each step to a role so it still happens when the owner is off.",
    ],
    [
      "Stop losing client details between shifts",
      "Keep the right details available from the first booking through the next visit.",
      "Pick one place for each detail",
      "Keep appointment changes on the AirBook calendar and service notes on the client profile. If a guest mentions a sensitivity or a preferred finish, record it after the service so the next provider can find it.",
      "Give exceptions an owner",
      "If a guest needs a callback or a service needs more time, decide who will handle it and by when. Before closing, review those open items together so the morning team knows exactly what’s left.",
    ],
  ],
  es: [
    [
      "Un cierre más tranquilo para tu salón",
      "Termina el día con la agenda, las notas y los cobros en orden.",
      "Empieza por la agenda de mañana",
      "Revisa en AirBook las primeras citas, los cambios y los huecos. Deja al equipo de apertura un resumen breve de lo que necesita saber, como una primera consulta de color o una cita pendiente de cambiar.",
      "Ponle un límite a la administración",
      "Guarda las fórmulas y preferencias en el perfil del cliente mientras las tienes frescas. Revisa los servicios y productos cobrados y deja lo que no sea urgente para mañana.",
    ],
    [
      "Un cobro más ágil para salones y barberías",
      "Aclara los precios al reservar y facilita el pago y la próxima cita al salir.",
      "Aclara el precio antes del servicio",
      "Muestra el precio base al reservar, confirma los extras antes de empezar y explica los anticipos o las condiciones de cancelación.",
      "Sigue la misma rutina de cobro",
      "Revisa en AirBook los servicios y productos y aplica cualquier anticipo antes de cobrar. Entrega el recibo y ofrece una nueva cita según el servicio, como un retoque de raíz.",
    ],
    [
      "Cómo dedicar menos tiempo a la gestión del salón",
      "Reduce los mensajes de reserva y las llamadas de confirmación.",
      "Detecta qué te interrumpe",
      "Durante una semana, anota las preguntas que te alejan de tu trabajo. Si casi todas son sobre horarios, comparte el enlace de reservas de AirBook en tu web y redes.",
      "Automatiza las tareas repetitivas",
      "Usa los recordatorios para los detalles habituales. Deja el seguimiento personal, como llamar después de un primer servicio de color, en manos del profesional que atendió al cliente.",
    ],
    [
      "Cinco sistemas para organizar un salón ocupado",
      "Dale un lugar claro a las reservas, las llegadas, las notas, el cobro y la próxima cita.",
      "De la reserva al sillón",
      "Primero, mantén al día las duraciones y los horarios del equipo en AirBook. Segundo, usa una lista compartida de llegadas y visitas sin cita para saber quién está esperando.",
      "Del sillón a la próxima visita",
      "Tercero, guarda fórmulas y preferencias en el perfil. Cuarto, revisa los servicios y productos al cobrar. Quinto, propón una próxima cita antes de que el cliente se vaya. Asigna un responsable a cada paso.",
    ],
    [
      "Que los detalles del cliente no se pierdan entre turnos",
      "Mantén la información a mano desde la reserva hasta la siguiente visita.",
      "Elige un lugar para cada dato",
      "Guarda los cambios de cita en la agenda de AirBook y las notas de servicio en el perfil del cliente. Apunta después del servicio si alguien menciona una sensibilidad o un acabado preferido.",
      "Asigna las excepciones",
      "Si hay que devolver una llamada o ampliar una cita, acuerden quién se encarga y cuándo. Repasen los pendientes antes de cerrar para que el equipo de mañana sepa qué queda.",
    ],
  ],
  de: [
    [
      "Entspannter Feierabend im Salon",
      "Bring Termine, Kundennotizen und Zahlungen vor dem Feierabend in Ordnung.",
      "Schau zuerst auf morgen",
      "Prüfe im AirBook-Kalender die ersten Termine, Änderungen und freien Zeiten. Gib dem Frühteam eine kurze Übergabe, etwa zu einer ersten Farbberatung oder einem Terminwunsch.",
      "Setze der Büroarbeit ein Ende",
      "Speichere Farbformeln und Wünsche direkt im Kundenprofil. Prüfe die abgerechneten Leistungen und Produkte und verschiebe alles, was warten kann, auf morgen.",
    ],
    [
      "Einfacher kassieren im Salon und Barbershop",
      "Kläre den Preis vor dem Termin und erleichtere das Bezahlen und Wiederbuchen.",
      "Kläre den Preis vor der Behandlung",
      "Zeige den Grundpreis bei der Buchung, bestätige Extras vor Beginn und erkläre Anzahlungen und Stornobedingungen rechtzeitig.",
      "Ein fester Ablauf an der Kasse",
      "Prüfe in AirBook Leistungen und Produkte und berücksichtige Anzahlungen. Biete nach dem Beleg einen passenden Folgetermin an, etwa für den nächsten Ansatz.",
    ],
    [
      "Weniger Büroarbeit im Salon",
      "Spare dir wiederholte Buchungsnachrichten und Anrufe zur Bestätigung.",
      "Finde heraus, was dich unterbricht",
      "Notiere eine Woche lang die häufigsten Fragen. Wenn die meisten Gäste nach freien Terminen fragen, teile deinen AirBook-Buchungslink auf der Website und in deinen Profilen.",
      "Automatisiere Routineaufgaben",
      "Nutze Terminerinnerungen für Standardinfos. Persönliche Rückfragen, etwa nach der ersten Farbbehandlung, bleiben beim Teammitglied, das die Behandlung durchgeführt hat.",
    ],
    [
      "Fünf Abläufe für einen gut organisierten Salon",
      "Plane Buchung, Ankunft, Kundennotizen, Bezahlung und Folgetermin als feste Schritte.",
      "Von der Buchung bis zum Platz",
      "Erstens: Halte Behandlungsdauer und Teamverfügbarkeit in AirBook aktuell. Zweitens: Nutze eine gemeinsame Anmeldeliste, damit der Empfang auch spontane Gäste im Blick hat.",
      "Vom Platz zum nächsten Besuch",
      "Drittens: Speichere Farbformeln und Wünsche im Kundenprofil. Viertens: Prüfe Leistungen und Produkte beim Kassieren. Fünftens: Biete einen Folgetermin an. Lege für jeden Schritt fest, wer zuständig ist.",
    ],
    [
      "Kundeninfos bei der Schichtübergabe sichern",
      "Mach wichtige Details von der Buchung bis zum nächsten Besuch auffindbar.",
      "Ein fester Ort für jede Information",
      "Notiere Terminänderungen im AirBook-Kalender und Behandlungsdetails im Kundenprofil. Halte Unverträglichkeiten oder Wünsche zum Styling direkt nach dem Termin fest.",
      "Klare Zuständigkeiten für offene Punkte",
      "Bestimmt, wer einen Rückruf übernimmt oder einen Termin verlängert und bis wann. Geht offene Punkte vor Feierabend durch, damit das Frühteam sie übernehmen kann.",
    ],
  ],
  fr: [
    [
      "Une fermeture plus sereine pour votre salon",
      "Terminez la journée avec des notes, des paiements et un planning à jour.",
      "Commencez par le planning de demain",
      "Consultez dans AirBook les premiers rendez-vous, les changements et les créneaux libres. Laissez à l’équipe du matin un bref récapitulatif, par exemple pour une première consultation couleur ou un rendez-vous à déplacer.",
      "Fixez une fin aux tâches administratives",
      "Notez les formules et les préférences dans la fiche client pendant qu’elles sont fraîches. Vérifiez les prestations et les produits encaissés, puis reportez ce qui peut attendre.",
    ],
    [
      "Un encaissement plus fluide au salon et chez le barbier",
      "Annoncez le prix dès la réservation et facilitez le paiement et la reprise de rendez-vous.",
      "Clarifiez le prix avant la prestation",
      "Affichez le prix de base à la réservation, confirmez les suppléments avant de commencer et expliquez les acomptes et conditions d’annulation.",
      "Adoptez une routine en caisse",
      "Vérifiez les prestations et produits dans AirBook et déduisez l’acompte avant d’encaisser. Après le reçu, proposez un rendez-vous adapté à la prestation, par exemple pour une retouche des racines.",
    ],
    [
      "Moins de temps passé à gérer votre salon",
      "Réduisez les échanges de messages et les appels de confirmation.",
      "Repérez ce qui vous interrompt",
      "Pendant une semaine, notez les questions les plus fréquentes. Si elles portent surtout sur les disponibilités, ajoutez le lien de réservation AirBook à votre site et à vos profils.",
      "Automatisez les tâches répétitives",
      "Utilisez les rappels pour les informations habituelles. Confiez les suivis personnels, comme un appel après une première coloration, à la personne qui a réalisé la prestation.",
    ],
    [
      "Cinq étapes pour organiser le quotidien de votre salon",
      "Structurez les réservations, les arrivées, les notes, les paiements et les prochains rendez-vous.",
      "De la réservation au fauteuil",
      "Premièrement, gardez les durées des prestations et les disponibilités de l’équipe à jour dans AirBook. Deuxièmement, utilisez une liste d’arrivée commune pour suivre aussi les visites sans rendez-vous.",
      "Du fauteuil à la prochaine visite",
      "Troisièmement, enregistrez les formules et les préférences dans la fiche client. Quatrièmement, vérifiez les prestations et produits en caisse. Cinquièmement, proposez un prochain rendez-vous. Attribuez chaque étape à une personne.",
    ],
    [
      "Gardez les infos clients d’une équipe à l’autre",
      "Retrouvez les détails utiles de la réservation à la prochaine visite.",
      "Un endroit pour chaque information",
      "Notez les changements de rendez-vous dans le calendrier AirBook et les détails des prestations dans la fiche client. Consignez les sensibilités ou les préférences de finition après la prestation.",
      "Attribuez les tâches qui restent",
      "Décidez qui rappelle le client ou prolonge un rendez-vous, et avant quand. Faites le point avant la fermeture pour que l’équipe du matin sache ce qui reste à faire.",
    ],
  ],
} satisfies Record<Language, readonly (readonly [string, string, string, string, string, string])[]>;

type ArticleSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  closing?: string;
};

export function getBlogPosts(language: Language) {
  return POST_METADATA.map((post, index) => {
    const [title, excerpt, firstHeading, firstParagraph, secondHeading, secondParagraph] = POST_COPY[language][index];
    const { sections: expandedSections, flow: [flowTitle, ...flowSteps] } = EXPANDED_POSTS[language][index];
    const sections: ArticleSection[] = [
      { id: 'get-started', heading: firstHeading, paragraphs: [firstParagraph] },
      { id: 'put-it-into-practice', heading: secondHeading, paragraphs: [secondParagraph] },
      ...expandedSections.map(([heading, ...paragraphs], sectionIndex) => ({
        id: `workflow-${sectionIndex + 1}`,
        heading,
        paragraphs,
      })),
    ];
    return { ...post, id: post.slug, tag: post.category, title, excerpt, intro: [excerpt], sections, flowTitle, flowSteps };
  });
}
