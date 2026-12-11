import type { Language } from '@/lib/i18n/translations';

type ExpandedPost = {
  flow: readonly [title: string, ...steps: string[]];
  sections: readonly (readonly [heading: string, ...paragraphs: string[]])[];
};

export const EXPANDED_POSTS = {
  en: [
    {
      flow: ["Salon closing checklist","Review tomorrow","Save service notes","Reconcile checkout","Assign open items"],
      sections: [
        ["Set a closing time for the work you can control", "If the last guest leaves at seven, the team shouldn’t have to discover at seven that there are three unclosed tickets and a voicemail about tomorrow’s first appointment. Move small tasks earlier. Have each provider finish their own service note before taking the next guest, and let the front desk flag unresolved payments while the provider is still nearby.", "Give the closer a short window for the final sweep. If that window consistently runs long, write down what spills over. A repeated problem belongs in the daily workflow, where it can be handled as it happens."],
        ["Separate the closing list from the opening list", "The closer handles anything that would surprise the morning team or leave the day’s sales unclear. That includes a payment that hasn’t been recorded, a request to move an early appointment, or a guest who needs a call before arriving. Restocking a shelf can wait if it won’t affect the first service.", "For each open item, leave a name, a next action, and a deadline. “Maya to confirm the 9:30 color consultation before 9:00” gives the opener enough to act. “Follow up with client” makes them reconstruct the whole story."],
        ["Walk through a busy Friday", "Say a stylist runs late, the receptionist takes a request to move Saturday’s first appointment, and a guest buys shampoo after the service has already been added to their ticket. The stylist saves the formula. The receptionist flags the change as pending rather than leaving it in a private text thread. The closer checks the retail sale before reconciling the ticket.", "On Saturday morning, the opener has one item to resolve: call the guest and confirm the new time. Everything else is already where the team expects it."],
        ["Review the routine after one week", "Ask the people who close most often which step still sends them looking across apps or calling a colleague. Change one part of the routine at a time. If service notes go missing on busy days, for example, put a minute between services for the note and have the provider write it while the details are still fresh."],
        ["Try a two-minute opening check", "Ask tomorrow’s opener to look at the schedule and the handoff, then explain what they’d do first. If they have to ask who owns a task or whether a change was confirmed, the handoff needs one more detail. Keep the checklist short enough to use on the nights when the team is tired."],
      ],
    },
    {
      flow: ["Salon checkout flow","Confirm the price","Review the ticket","Apply the deposit","Take payment","Offer rebooking"],
      sections: [
        ["Make deposits easy to explain", "Use the same deposit language on the booking page and at the front desk. If a guest puts down $20 on an $80 service, the team should know whether that $20 is applied to the total and how to check it before asking for the remaining balance. Agree on who handles questions about refunds and exceptions.", "Start with the services where the policy matters most, such as longer color appointments or services that require preparation. Give staff one clear explanation they can repeat in their own words."],
        ["Build the ticket as the visit happens", "When the guest agrees to an add-on, record it while the decision is fresh. If a stylist recommends shampoo and the guest takes a bottle to reception, make sure the front desk knows it belongs on the ticket. The person handling payment can then review the same visit the provider just completed.", "A quick read-back catches misunderstandings: “That’s your cut, the treatment we added, and the shampoo. Your deposit is already applied.” It also makes it easier for a guest to ask about a line item before being charged."],
        ["Give the front desk a plan for exceptions", "Practice what to do when a card is declined, a guest wants to split a bill, or a deposit doesn’t appear. For an apparent duplicate charge, check the original payment status before trying again. If the payment can’t be confirmed quickly, have a manager handle that conversation while someone else keeps the line moving.", "Keep pricing corrections and refund decisions with whoever has authority to make them. That prevents a new receptionist from having to invent a policy in front of a guest."],
        ["Make rebooking useful", "Offer a time that makes sense for the service and the guest’s routine. A barber might suggest the same Saturday slot in three weeks. A stylist could suggest a longer window if the guest wants to grow out a cut. If the guest isn’t ready, give them the booking link so they can choose later."],
        ["Use the end of the day to spot friction", "Review mismatched tickets, unexpected discounts, and payments that needed a manager. Look for repeat causes. If the same add-on keeps being missed, fix the service handoff. If guests ask about the same deposit every day, rewrite the booking explanation and see whether the questions drop the following week."],
      ],
    },
    {
      flow: ["Booking admin workflow","Count interruptions","Improve booking","Send reminders","Review exceptions"],
      sections: [
        ["Measure the interruptions you actually get", "Keep a tally for five working days. Use simple categories: availability, appointment changes, confirmations, directions, pricing, and follow-ups. Include how each request came in, whether it was a call, a text, or a social DM. A two-minute tally at the end of each shift is enough.", "Look for the busiest category and pick one fix. If guests can’t find your entrance, a better confirmation message may save more time than changing anything about the booking flow."],
        ["Make online booking answer common questions", "Use service names a new guest understands. A first-time color client may not know which technical service to select, so explain who each option is for and when to book a consultation. Include approximate duration and the starting price where applicable.", "Try booking on your phone as if you’ve never been to the studio. Check whether the link is easy to find, whether the services are distinguishable, and whether the confirmation tells you what to do next."],
        ["Keep reminders brief and actionable", "A good reminder gives the date, time, location, and a clear way to request a change. If parking is tricky or there’s a prep instruction for that service, include it where it will be useful. Keep the same details in the confirmation so guests can refer back to them.", "Decide who checks replies and when. An automated reminder saves time only if a guest who needs to move their appointment knows how to reach someone."],
        ["Give the team a small window for exceptions", "Set aside a predictable block for callbacks, waitlist follow-ups, and schedule changes that need a person. Give urgent issues a clear escalation path so a same-day cancellation doesn’t sit untouched until closing. For routine questions, let the team finish the appointment they’re in before switching tasks."],
        ["Compare the next week with the first", "Repeat the tally after changing one thing. If availability messages drop but change requests rise, check whether guests can find the rescheduling instructions. Keep the changes that remove repeated work without making it harder for clients to get help. Then choose the next interruption to tackle."],
      ],
    },
    {
      flow: ["Five stages of a studio visit","Book","Check in","Save client notes","Take payment","Rebook"],
      sections: [
        ["1. Build a schedule people can trust", "Set realistic durations for each service, including cleanup where needed. If a new color consultation regularly takes longer than a maintenance visit, give it a different slot. Review team availability before opening up the next week’s bookings so the front desk doesn’t inherit conflicts."],
        ["2. Give arrivals a visible queue", "Agree on how to mark scheduled guests and walk-ins when they arrive. Tell walk-ins who will give them an estimate and when it will be updated. During a rush, the queue should tell a teammate whether someone is waiting, being served, or ready to pay."],
        ["3. Keep service history where the team can find it", "Use the client profile for information that matters to the next visit: formula, service result, preferences, or agreed changes. Record details while they’re fresh, and only include what the team needs to provide the service. Keep access limited to the people who need the information."],
        ["4. Close the visit with a complete ticket", "Review the service, retail items, discounts, and any deposit before taking payment. Decide who updates the ticket if a provider adds a treatment. A short shared routine helps the front desk handle an unfamiliar visit without interrupting the person who did the service."],
        ["5. Make the next visit easy to book", "Suggest a cadence based on the service. Give the guest the option to reserve now or use the AirBook link later. To roll out all five systems, follow one real appointment from booking to checkout and see where a teammate has to ask for missing information. Fix that step first, then repeat with a walk-in or a more complex service."],
      ],
    },
    {
      flow: ["Shift handoff workflow","Record the change","Assign the next action","Confirm with the guest","Update the calendar"],
      sections: [
        ["Decide what belongs in the calendar and the profile", "The calendar answers when, with whom, and for how long. The client profile answers what the next provider needs to know. If a guest moves from 2:30 to 3:00 and requests a different color finish, update the appointment time in the calendar and record the service preference in the profile.", "A team chat can alert someone that the slot changed. Once the change is confirmed, update the calendar so the next person can rely on it without searching message history."],
        ["Use a short format for the items still open", "For every unresolved item, write what changed, who owns the next action, and when it needs to happen. “Guest requested 3:00; Dani to confirm by noon” tells the next shift that the earlier booking still needs attention. Close the loop by updating the appointment once the guest confirms.", "Use the same format at reception and at the chair. A handoff that always uses the same few fields is easy to scan even when the studio is busy."],
        ["Practice with a rescheduled color appointment", "Imagine a guest calls while their stylist is off. Reception checks which times can accommodate the service and puts a callback on the handoff list. The stylist’s notes already contain the formula and the finish the guest wanted, so the next provider can prepare once the time is confirmed.", "If reception can’t tell how long the service needs, assign someone to check before promising a slot. That small pause prevents a ripple of delays if the appointment needs extra processing time."],
        ["Protect the detail without over-sharing", "Write notes that help the next person deliver the service. Keep sensitive preferences or service history in the client profile, where access can be limited. Use a handoff to say who should follow up, and avoid copying private client details into a general team chat."],
        ["Check whether the next shift can act", "Give a teammate the calendar and handoff without any verbal explanation. Can they find the right appointment, tell whether it’s confirmed, and identify the next step? If they hesitate, agree where that information belongs. Try it again on a busy day when several visits have changed."],
      ],
    },
  ],
  es: [
    {
      flow: ["Lista de cierre del salón","Revisar mañana","Guardar notas","Revisar cobros","Asignar pendientes"],
      sections: [
        ["Fija una hora de cierre", "Reserva unos minutos para revisar lo pendiente. Pide a cada profesional que termine sus notas entre citas para que el cierre no acumule toda la carga."],
        ["Separa las tareas de mañana", "Resuelve hoy lo que pueda afectar la primera cita o dejar un cobro sin aclarar. Deja la reposición de productos para mañana si no afecta el primer servicio."],
        ["Prueba con un viernes ocupado", "Si una clienta pide cambiar su cita del sábado, registra la solicitud como pendiente y asigna a recepción la confirmación. Guarda la fórmula y revisa el producto vendido antes de cerrar el cobro."],
        ["Haz un seguimiento durante una semana", "Anota qué tareas se desbordan. Si siempre faltan notas de color, reserva un minuto al final del servicio para anotarlas."],
        ["Comprueba el relevo", "Pídele a quien abre que lea la agenda y te diga qué haría primero. Si necesita preguntar quién hará la llamada, añade un responsable y una hora límite."],
      ],
    },
    {
      flow: ["Proceso de cobro","Confirmar precio","Revisar cuenta","Aplicar anticipo","Cobrar","Ofrecer otra cita"],
      sections: [
        ["Explica los anticipos", "Usa las mismas palabras al reservar y al cobrar. Si el anticipo se descuenta del total, recepción debe saber dónde comprobarlo."],
        ["Completa la cuenta durante la visita", "Anota los extras en cuanto el cliente los apruebe. Incluye los productos que lleve a recepción y repasa la cuenta con el cliente antes de cobrar."],
        ["Prepara las excepciones", "Acordad cómo actuar si se rechaza una tarjeta o no aparece un anticipo. Comprueba el estado del pago original antes de repetir un cobro."],
        ["Ofrece una cita útil", "Sugiere un horario acorde al servicio y a la rutina del cliente. Si no quiere decidir en ese momento, comparte el enlace de reservas."],
        ["Revisa los problemas frecuentes", "Si siempre falta el mismo extra en la cuenta, mejora el traspaso a recepción. Si las preguntas se repiten, aclara la política en la página de reservas."],
      ],
    },
    {
      flow: ["Gestión de reservas","Contar interrupciones","Mejorar reservas","Enviar recordatorios","Revisar excepciones"],
      sections: [
        ["Cuenta las interrupciones", "Durante cinco días, anota si las consultas son de disponibilidad, cambios, confirmaciones, ubicación o precios. Empieza por la más frecuente."],
        ["Simplifica la reserva en línea", "Usa nombres que entienda una persona nueva. Explica cuándo reservar una consulta y prueba el enlace desde tu móvil, como si nunca hubieras visitado el salón."],
        ["Haz que el recordatorio sea útil", "Incluye día, hora, ubicación y cómo solicitar un cambio. Decide quién revisa las respuestas para que las excepciones no se pierdan."],
        ["Reserva un rato para gestiones", "Agrupa devoluciones de llamadas y consultas de lista de espera. Define quién responde a cambios urgentes del mismo día."],
        ["Compara las dos semanas", "Repite el recuento. Si bajan las consultas sobre horarios pero suben las de cambios, revisa si las instrucciones para reprogramar se encuentran fácilmente."],
      ],
    },
    {
      flow: ["Cinco pasos de una visita","Reservar","Registrar llegada","Guardar notas","Cobrar","Volver a reservar"],
      sections: [
        ["1. Una agenda fiable", "Ajusta las duraciones al trabajo real e incluye el tiempo de preparación. Revisa la disponibilidad del equipo antes de abrir nuevas reservas."],
        ["2. Una cola visible", "Marca las llegadas con y sin cita. Decide quién estima la espera y quién actualiza ese dato durante las horas ocupadas."],
        ["3. Un historial útil", "Guarda fórmulas y preferencias que ayuden en la próxima visita. Limita el acceso a quienes necesitan esos datos para prestar el servicio."],
        ["4. Una cuenta completa", "Revisa extras, productos y anticipos antes de cobrar. Define quién actualiza la cuenta cuando cambia un servicio."],
        ["5. Una próxima cita sencilla", "Ofrece una fecha según el servicio o comparte el enlace. Prueba los cinco pasos con una cita real y corrige primero el punto donde falta información."],
      ],
    },
    {
      flow: ["Cambio de turno","Registrar cambio","Asignar acción","Confirmar con el cliente","Actualizar agenda"],
      sections: [
        ["Separa agenda y ficha", "Anota el horario en la agenda y la preferencia de color en la ficha. El chat puede avisar del cambio, pero la agenda debe reflejar la confirmación."],
        ["Escribe el próximo paso", "Registra qué cambió, quién actuará y antes de cuándo. «Recepción confirma las 15:00 antes del mediodía» es una instrucción que se puede ejecutar."],
        ["Ensaya un cambio de hora", "Si la estilista no está, recepción busca un hueco que permita realizar todo el servicio. Si faltan datos sobre la duración, confírmalos antes de prometer un horario."],
        ["Cuida los datos del cliente", "Guarda detalles delicados en la ficha con acceso limitado. En la nota de relevo, indica quién debe actuar sin copiar información privada al chat del equipo."],
        ["Comprueba el relevo", "Pide a alguien del siguiente turno que encuentre la cita y diga si está confirmada y qué debe hacer. Si duda, aclara dónde se guarda cada dato."],
      ],
    },
  ],
  de: [
    {
      flow: ["Checkliste zum Salonabschluss","Morgen prüfen","Notizen speichern","Zahlungen prüfen","Offene Aufgaben zuweisen"],
      sections: [
        ["Plane einen festen Abschluss ein", "Halte vor Feierabend ein paar Minuten für offene Termine und Zahlungen frei. Behandlungsnotizen entstehen direkt nach der Leistung, solange die Details noch klar sind."],
        ["Trenne Abschluss und Öffnung", "Erledige heute, was den ersten Termin gefährden oder eine Zahlung offenlassen würde. Alles andere kommt mit Zuständigkeit und Frist auf die Liste für morgen."],
        ["Übe mit einem vollen Freitag", "Wenn ein Gast den Samstagstermin verschieben möchte, bleibt die Anfrage offen, bis der Empfang den neuen Termin bestätigt. Prüfe gleichzeitig, ob der Produktverkauf erfasst ist."],
        ["Prüfe den Ablauf nach einer Woche", "Notiere wiederkehrende Verzögerungen. Wenn Farbrezepturen regelmäßig fehlen, plane am Ende der Behandlung eine Minute für den Eintrag ein."],
        ["Teste die Übergabe", "Bitte das Frühteam, aus Kalender und Notiz den ersten Schritt abzuleiten. Ist unklar, wer anruft oder bis wann, ergänze genau diese Information."],
      ],
    },
    {
      flow: ["Ablauf an der Kasse","Preis bestätigen","Beleg prüfen","Anzahlung anrechnen","Kassieren","Folgetermin anbieten"],
      sections: [
        ["Erkläre Anzahlungen einheitlich", "Beschreibe bei der Buchung und an der Kasse gleich, wann die Anzahlung angerechnet wird. Das Team sollte vor dem Kassieren wissen, wo sie steht."],
        ["Erfasse Extras während des Besuchs", "Trage Extras ein, sobald der Gast zustimmt. Prüfe an der Kasse auch mitgenommene Produkte und lies die Positionen vor der Zahlung kurz vor."],
        ["Bereite Ausnahmen vor", "Klärt, wer bei abgelehnter Karte oder fehlender Anzahlung hilft. Prüfe den ursprünglichen Zahlungsstatus, bevor du eine Abbuchung erneut startest."],
        ["Biete einen passenden Folgetermin an", "Vorschläge sollten zum Service und zum Tagesablauf des Gastes passen. Wer sich später entscheiden möchte, bekommt den Buchungslink."],
        ["Suche nach Mustern", "Fehlt immer dieselbe Zusatzleistung auf der Rechnung, verbessere die Übergabe. Gibt es oft Fragen zur Anzahlung, überarbeite den Buchungshinweis."],
      ],
    },
    {
      flow: ["Buchungen organisieren","Unterbrechungen zählen","Buchung verbessern","Erinnerungen senden","Ausnahmen prüfen"],
      sections: [
        ["Zähle Unterbrechungen", "Erfasse fünf Tage lang Fragen zu freien Zeiten, Änderungen, Bestätigung, Anfahrt und Preisen. Beginne mit den häufigsten Fällen."],
        ["Mach die Online-Buchung verständlich", "Verwende klare Namen für Leistungen. Erkläre, wann eine Beratung nötig ist, und teste den Buchungslink selbst auf dem Handy."],
        ["Schreibe hilfreiche Erinnerungen", "Nenne Datum, Uhrzeit, Ort und einen Weg für Änderungswünsche. Kläre, wer Antworten prüft, damit sie nicht liegen bleiben."],
        ["Plane Zeit für Ausnahmen", "Bündle Rückrufe und Wartelistenanfragen. Bestimme eine Ansprechperson für dringende Änderungen am selben Tag."],
        ["Vergleiche die Wochen", "Wiederhole die Strichliste. Wenn Fragen zu freien Zeiten sinken, aber mehr Gäste nach Umbuchungen fragen, prüfe die Hinweise zur Terminänderung."],
      ],
    },
    {
      flow: ["Fünf Schritte eines Salonbesuchs","Buchen","Ankunft erfassen","Notizen speichern","Kassieren","Folgetermin buchen"],
      sections: [
        ["1. Ein verlässlicher Kalender", "Plane realistische Behandlungszeiten inklusive Vorbereitung. Prüfe die Verfügbarkeit des Teams, bevor du weitere Termine freigibst."],
        ["2. Sichtbare Ankünfte", "Markiere Gäste mit und ohne Termin. Legt fest, wer die Wartezeit einschätzt und bei Verzögerungen aktualisiert."],
        ["3. Eine nützliche Kundenhistorie", "Speichere Farbformeln und Wünsche, die für den nächsten Termin wichtig sind. Gib nur den Personen Zugriff, die diese Angaben für ihre Arbeit brauchen."],
        ["4. Ein vollständiger Kassiervorgang", "Prüfe Extras, Produkte und Anzahlungen vor der Zahlung. Klärt, wer den Beleg bei einer geänderten Behandlung aktualisiert."],
        ["5. Ein einfacher Folgetermin", "Biete einen passenden Termin oder den Buchungslink an. Verfolge einen echten Besuch durch alle fünf Schritte und verbessere zuerst die Stelle, an der Informationen fehlen."],
      ],
    },
    {
      flow: ["Schichtübergabe","Änderung erfassen","Aufgabe zuweisen","Beim Gast bestätigen","Kalender aktualisieren"],
      sections: [
        ["Trenne Kalender und Kundenprofil", "Ändere die Uhrzeit im Kalender und die Farbwünsche im Profil. Der Chat kann Bescheid geben, doch der Kalender zeigt, ob die Änderung bestätigt ist."],
        ["Halte den nächsten Schritt fest", "Schreibe auf, was sich geändert hat, wer handelt und bis wann. Beispiel: «Empfang bestätigt 15 Uhr bis Mittag.»"],
        ["Übe eine Umbuchung", "Ist die Fachkraft nicht da, sucht der Empfang einen Termin mit ausreichend Zeit. Klärt die Dauer, bevor ihr eine Uhrzeit versprecht."],
        ["Schütze Kundendaten", "Speichere sensible Details im Kundenprofil mit beschränktem Zugriff. In der Übergabe steht, wer nachfasst, ohne private Angaben in den Teamchat zu kopieren."],
        ["Teste mit der nächsten Schicht", "Kann die neue Schicht den Termin finden und erkennen, ob er bestätigt ist und was noch fehlt? Wenn nicht, legt einen eindeutigen Ablageort fest."],
      ],
    },
  ],
  fr: [
    {
      flow: ["Liste de fermeture du salon","Vérifier demain","Enregistrer les notes","Vérifier la caisse","Attribuer les tâches"],
      sections: [
        ["Fixez un créneau de fermeture", "Gardez quelques minutes pour les rendez-vous et paiements en suspens. Demandez à chaque membre de l’équipe de noter les détails de sa prestation avant de passer au client suivant."],
        ["Séparez fermeture et ouverture", "Réglez aujourd’hui ce qui pourrait perturber la première visite ou laisser un paiement en suspens. Pour demain, indiquez qui s’en charge et dans quel délai."],
        ["Prenez l’exemple d’un vendredi chargé", "Un rendez-vous du samedi doit être déplacé et un produit a été ajouté à la vente. L’accueil note que l’horaire reste à confirmer et la personne qui ferme vérifie le ticket avant de partir."],
        ["Faites le point après une semaine", "Notez les tâches qui débordent. Si les formules couleur manquent régulièrement, prévoyez une minute à la fin de la prestation pour les saisir."],
        ["Testez la transmission", "Demandez à l’équipe du matin de lire le planning et de dire par quoi elle commencerait. Ajoutez un responsable et une échéance si le prochain geste reste flou."],
      ],
    },
    {
      flow: ["Parcours en caisse","Confirmer le prix","Vérifier le ticket","Déduire l’acompte","Encaisser","Proposer un rendez-vous"],
      sections: [
        ["Expliquez les acomptes clairement", "Utilisez la même explication lors de la réservation et du paiement. L’accueil doit savoir comment vérifier l’acompte et s’il est déduit du total."],
        ["Complétez le ticket au fil de la visite", "Notez les suppléments dès qu’ils sont acceptés. Ajoutez aussi les produits emportés, puis relisez les lignes avec le client avant d’encaisser."],
        ["Préparez les cas particuliers", "Décidez qui intervient si la carte est refusée ou si un acompte n’apparaît pas. Vérifiez l’état du premier paiement avant de retenter un débit."],
        ["Proposez un rendez-vous adapté", "Suggérez une date qui correspond à la prestation et aux habitudes du client. S’il préfère décider plus tard, partagez le lien de réservation."],
        ["Repérez ce qui se répète", "Si un supplément est souvent oublié, revoyez le passage en caisse. Si les mêmes questions sur l’acompte reviennent, clarifiez les conditions à la réservation."],
      ],
    },
    {
      flow: ["Gestion des réservations","Compter les interruptions","Simplifier la réservation","Envoyer les rappels","Traiter les exceptions"],
      sections: [
        ["Comptez les interruptions", "Pendant cinq jours, classez les questions par sujet : disponibilités, changements, confirmations, accès ou tarifs. Commencez par le sujet le plus fréquent."],
        ["Simplifiez la réservation en ligne", "Donnez aux prestations des noms compréhensibles et précisez quand une consultation est nécessaire. Testez le lien sur votre téléphone comme un nouveau client."],
        ["Rendez les rappels utiles", "Indiquez la date, l’heure, le lieu et la marche à suivre pour déplacer la visite. Décidez qui consulte les réponses et à quel moment."],
        ["Réservez du temps aux exceptions", "Regroupez les rappels téléphoniques et les demandes de liste d’attente. Précisez qui s’occupe des changements urgents le jour même."],
        ["Comparez les deux semaines", "Refaites le relevé. Si les questions sur les créneaux diminuent mais que celles sur les reports augmentent, vérifiez si les instructions sont faciles à trouver."],
      ],
    },
    {
      flow: ["Cinq étapes d’une visite","Réserver","Signaler l’arrivée","Enregistrer les notes","Encaisser","Reprendre rendez-vous"],
      sections: [
        ["1. Un agenda fiable", "Prévoyez des durées réalistes, préparation comprise. Vérifiez les disponibilités de l’équipe avant d’ouvrir de nouveaux créneaux."],
        ["2. Des arrivées visibles", "Indiquez qui est arrivé, avec ou sans rendez-vous. Désignez la personne qui annonce et actualise le temps d’attente."],
        ["3. Un historique utile", "Notez les formules et préférences utiles pour la prochaine visite. Limitez l’accès aux membres de l’équipe qui en ont besoin pour assurer la prestation."],
        ["4. Un ticket complet", "Vérifiez les suppléments, produits et acomptes avant d’encaisser. Désignez la personne qui met le ticket à jour si la prestation change."],
        ["5. Un prochain rendez-vous facile", "Proposez une date ou partagez le lien. Suivez une vraie visite à travers les cinq étapes, puis corrigez en priorité celle où une information manque."],
      ],
    },
    {
      flow: ["Transmission entre équipes","Noter le changement","Attribuer la tâche","Confirmer avec le client","Mettre à jour le planning"],
      sections: [
        ["Distinguez planning et fiche client", "Modifiez l’horaire dans le planning et notez les souhaits de couleur dans la fiche. Le chat peut signaler le changement, tandis que le planning indique s’il est confirmé."],
        ["Écrivez le prochain geste", "Précisez le changement, la personne responsable et l’échéance. Par exemple : « L’accueil confirme 15 h avant midi. »"],
        ["Simulez un report", "Si le coiffeur est absent, l’accueil cherche un créneau assez long. En cas de doute sur la durée, vérifiez-la avant de promettre un horaire."],
        ["Protégez les informations privées", "Gardez les détails sensibles dans la fiche à accès limité. Dans la transmission, indiquez qui doit agir sans copier ces informations dans le chat collectif."],
        ["Vérifiez avec l’équipe suivante", "Peut-elle retrouver le rendez-vous, voir s’il est confirmé et dire ce qu’il reste à faire ? Si elle hésite, décidez où cet élément doit être consigné."],
      ],
    },
  ],
} satisfies Record<Language, readonly ExpandedPost[]>;
