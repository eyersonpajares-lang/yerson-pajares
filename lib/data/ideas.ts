import type { IdeaArticle } from "@/types/content";

export const ideas: IdeaArticle[] = [
  {
    slug: "el-viaje-de-la-informacion",
    title: {
      es: "El viaje de la información: cómo darle cauce en obra",
      en: "The journey of information: how to channel it on site",
    },
    excerpt: {
      es: "La información en obra rara vez se pierde: llega tarde. Cómo viaja del campo a la actividad que la necesita, y por qué conviene un sistema que recuerde por nosotros.",
      en: "Site information is rarely lost: it arrives late. How it travels from the field to the activity that needs it, and why we need a system that remembers for us.",
    },
    date: "2026-11-10",
    category: "Project Controls",
    readingTime: 5,
    content: {
      es: "Del hecho observado en campo a la condición que habilita el trabajo siguiente.\n\nLa información no se perdió. Estuvo siempre en el lugar correcto, y aun así llegó tarde. Este artículo cuenta cómo viaja la información en obra y por qué un sistema que no dependa de la memoria de nadie es lo que más puede ayudarnos.\n\nLa información nace en campo. Al vaciar el concreto de la cimentación de un poste, el encofrado dejó un remanente atrapado en los pernos de anclaje. El capataz lo vio y lo reportó. En ese momento era un hecho claro, con su ubicación, su causa y su evidencia a la vista.\n\nViaja y se estanca. El reporte del capataz pasó al informe del supervisor, y calidad lo registró en el suyo. Cada área lo guardó donde le correspondía, con el nombre que usa su propio formato, y ahí se quedó. Nadie se equivocó: la información estaba en dos lugares correctos, pero ninguno la conectaba con lo que venía después. Mientras no hubiera una fecha cerca, nada la empujaba a seguir.\n\nReaparece cuando ya es tarde. Llegó el momento del izaje del poste y la información volvió a aparecer, ya no como un remanente de encofrado sino como una restricción: sin liberar los pernos, la estructura no se podía montar. Hubo que buscar quién lo reportó, dónde quedó, qué se hizo desde entonces y quién debía resolverlo. Todo lo que la información no había recorrido en días se aceleró en pocas horas, para transformarla hasta que dejara de ser restricción.\n\nLa información siempre estuvo. Lo que faltó fue que alguien, o algo, la llevara hacia la actividad que la iba a necesitar.\n\nSomos frágiles, y la información es cada vez más. Una obra genera cada vez más información: metrados, fotos, protocolos, avisos de despacho, permisos. Quien la recibe, además, está haciendo otras diez cosas. No somos superdotados para recordar cada pendiente, y no tendríamos por qué serlo. Cuando la información vive en un papel, en una libreta o en la memoria de una persona, su destino depende de que esa persona tenga un momento libre justo cuando hace falta, y en obra casi nunca lo tiene. La información no se pierde por descuido de nadie: se pierde porque la estamos haciendo depender de algo frágil. Y mientras más se genera, más frágil es esa dependencia.\n\nUn sistema a la medida de tu obra. Seguramente ya existen muchos sistemas para esto. Pero un sistema predefinido te pide que adaptes tu obra a él: sus formatos, sus campos, sus tiempos. Lo que propongo es lo contrario: crear un sistema adaptado a las condiciones de tu obra o de tu proyecto actual, con sus responsables reales, sus plazos reales y los canales que su gente ya usa.\n\nAprender a crear el sistema, más que aprender a adaptarse a uno ya hecho, es lo más interesante de las nuevas tecnologías, porque hoy permiten que quien conoce la obra construya el suyo. La condición es una sola: que el sistema recuerde por nosotros, de forma constante, y que no dependa de que alguien se acuerde de revisarlo.\n\nLo que estamos haciendo. En nuestro caso estamos implementando un sistema con Claude que avisa de forma constante sobre las restricciones del proyecto. Cuando una condición queda pendiente, se la recuerda al responsable, con copia a los involucrados, y lo vuelve a hacer con más frecuencia a medida que se acerca la fecha en que se necesita. Pregunta si ya está resuelta, pide la nueva fecha cuando hace falta y pide la causa cuando el plazo ya venció.\n\nComo el celular es el lugar por donde más información llega a las personas, también sumamos un chatbot por ese canal, para que la información esté donde la gente ya está mirando. En la historia del remanente de encofrado, el aviso habría llegado al responsable de liberar los pernos días antes del izaje, no el día del izaje.\n\nLa información nos sigue. Antes, las personas perseguíamos la información. Ahora la información nos sigue a nosotros, insiste y llega a tiempo, para que podamos transformarla y trabajarla antes de que sea demasiado tarde.",
      en: "From the fact observed in the field to the condition that enables the next piece of work.\n\nThe information wasn't lost. It was always in the right place, and it still arrived late. This article follows how information travels on a construction site, and why a system that doesn't depend on anyone's memory is what can help us most.\n\nInformation is born in the field. While pouring the concrete for a pole foundation, the formwork left a remnant trapped in the anchor bolts. The foreman saw it and reported it. At that moment it was a clear fact, with its location, its cause and its evidence in plain sight.\n\nIt travels, and then it stalls. The foreman's report went into the supervisor's report, and quality logged it in theirs. Each area filed it where it belonged, under the name its own format uses, and there it stayed. Nobody made a mistake: the information was in two correct places, but neither connected it to what came next. As long as no date was close, nothing pushed it forward.\n\nIt reappears when it's already late. Then came the pole lift, and the information showed up again, no longer as a formwork remnant but as a constraint: until the bolts were cleared, the structure couldn't be erected. We had to find out who reported it, where it ended up, what had been done since and who had to fix it. Everything the information hadn't covered in days was rushed through in a few hours, until it stopped being a constraint.\n\nThe information was always there. What was missing was someone, or something, to carry it to the activity that would need it.\n\nWe're fragile, and there's more and more information. A site generates more information every day: quantities, photos, inspection records, delivery notices, permits. Whoever receives it is also doing ten other things. We aren't built to remember every open item, and we shouldn't have to be. When information lives on paper, in a notebook or in someone's memory, its fate depends on that person having a free moment exactly when it's needed, and on site they almost never do. Information isn't lost through anyone's carelessness: it's lost because we make it depend on something fragile. And the more of it we generate, the more fragile that dependence becomes.\n\nA system built for your site. There are surely plenty of systems for this already. But an off-the-shelf system asks you to adapt your project to it: its formats, its fields, its timing. What I propose is the opposite: build a system adapted to the conditions of your site or your current project, with its real owners, its real deadlines and the channels its people already use.\n\nLearning to build the system, rather than learning to adapt to a ready-made one, is the most interesting thing about new technology, because today it lets the people who know the site build their own. There is only one condition: the system has to remember for us, constantly, without depending on someone remembering to check it.\n\nWhat we're doing. On our project we're implementing a system with Claude that constantly flags the project's constraints. When a condition is still open, it reminds the owner, copying everyone involved, and does so more often as the date it's needed gets closer. It asks whether it's been resolved, asks for a new date when needed, and asks for the cause once the deadline has passed.\n\nSince the phone is where most information reaches people, we also added a chatbot on that channel, so the information is where people are already looking. In the formwork remnant story, the alert would have reached the person responsible for clearing the bolts days before the lift, not on the day of the lift.\n\nInformation follows us. We used to chase information. Now information follows us, insists, and arrives on time, so we can transform it and work on it before it's too late.",
    },
    tags: ["Project Controls", "Constraints", "AI"],
    externalUrl:
      "https://www.linkedin.com/pulse/el-viaje-de-la-informaci%C3%B3n-c%C3%B3mo-darle-cauce-en-obra-yerson-pajares-96tie/",
    published: true,
  },
  {
    slug: "whatsapp-como-reporte-diario",
    title: {
      es: "El problema de utilizar WhatsApp como reporte diario de obra",
      en: "The problem with using WhatsApp as a daily site report",
    },
    excerpt: {
      es: "Los mensajes de WhatsApp son rápidos de enviar, pero difíciles de estructurar, buscar y convertir en información útil para Project Controls.",
      en: "WhatsApp messages are quick to send, but hard to structure, search, and turn into information Project Controls can actually use.",
    },
    date: "2026-08-18",
    category: "Project Controls",
    readingTime: 4,
    content: {
      es: "En muchos proyectos, el reporte diario de obra termina viviendo en un chat de WhatsApp: fotos, notas de voz, mensajes sueltos de distintos frentes. Es rápido para el supervisor, pero costoso para Project Controls, que necesita reconstruir manualmente qué avanzó, qué se restringió y qué recursos se usaron.\n\nEl costo no es solo tiempo. Es información que se pierde, se duplica o queda ambigua. Un reporte estructurado — con campos definidos para actividades, restricciones, recursos y avance — no elimina la velocidad de WhatsApp, pero sí la convierte en datos que se pueden analizar, cruzar con Primavera P6 y llevar a un dashboard.",
      en: "In many projects, the daily site report ends up living inside a WhatsApp chat: photos, voice notes, loose messages from different fronts. It's fast for the supervisor, but expensive for Project Controls, who has to manually reconstruct what progressed, what was restricted, and what resources were used.\n\nThe cost isn't just time — it's information that gets lost, duplicated, or left ambiguous. A structured report, with defined fields for activities, restrictions, resources and progress, doesn't remove the speed of WhatsApp, but it does turn it into data that can be analyzed, cross-checked against Primavera P6, and pushed into a dashboard.",
    },
    tags: ["Project Controls", "Construction Tech", "AI"],
    relatedProjectSlug: "projexa",
    published: true,
  },
  {
    slug: "power-bi-vs-ai-dashboards",
    title: {
      es: "Power BI vs AI-generated dashboards: ¿cómo cambiará Project Controls?",
      en: "Power BI vs AI-generated dashboards: how will Project Controls change?",
    },
    excerpt: {
      es: "Los dashboards siguen siendo tan buenos como los datos que los alimentan. La pregunta no es la herramienta, sino qué tan estructurada llega la información de campo.",
      en: "Dashboards are only ever as good as the data behind them. The real question isn't the tool — it's how structured the field data is by the time it gets there.",
    },
    date: "2026-07-30",
    category: "AI & Data",
    readingTime: 5,
    content: {
      es: "Power BI seguirá siendo una herramienta central para Project Controls, pero la conversación está cambiando: ya no se trata solo de construir el dashboard correcto, sino de automatizar cómo llegan los datos a él.\n\nUn modelo de AI puede ayudar a estructurar reportes de campo, detectar restricciones recurrentes o resumir avances, pero no reemplaza el criterio del ingeniero de Project Controls para interpretar esos datos dentro del contexto del proyecto.",
      en: "Power BI will keep being a central tool for Project Controls, but the conversation is shifting: it's no longer just about building the right dashboard, but about automating how the data gets there in the first place.\n\nAn AI model can help structure field reports, flag recurring restrictions, or summarize progress, but it doesn't replace the judgment of a Project Controls engineer interpreting that data within the project's context.",
    },
    tags: ["Power BI", "AI", "Data"],
    published: true,
  },
  {
    slug: "wba-linea-de-transmision",
    title: {
      es: "Cómo estructuro una WBS para una línea de transmisión",
      en: "How I structure a WBS for a transmission line",
    },
    excerpt: {
      es: "Una WBS por tramo, torre y actividad tipo permite que el cronograma refleje cómo realmente avanza la construcción en campo.",
      en: "A WBS organized by section, tower and activity type lets the schedule actually reflect how construction progresses in the field.",
    },
    date: "2026-06-12",
    category: "Planning",
    readingTime: 4,
    content: {
      es: "Para líneas de transmisión, prefiero una WBS jerárquica: tramo → torre → tipo de actividad (cimentación, montaje, tendido, pruebas). Esto permite generar curvas S por tramo, identificar cuellos de botella por frente y facilitar el 3WLA sin perder trazabilidad hacia el cronograma maestro.\n\nEl error común es construir la WBS solo por disciplina, lo que dificulta ver el avance físico real de cada torre.",
      en: "For transmission lines, I prefer a hierarchical WBS: section → tower → activity type (foundation, assembly, stringing, testing). This makes it possible to generate S-Curves per section, spot bottlenecks per front, and run 3WLA without losing traceability to the master schedule.\n\nThe common mistake is building the WBS only by discipline, which makes it harder to see the real physical progress of each tower.",
    },
    tags: ["WBS", "Planning", "Infrastructure"],
    published: true,
  },
];
