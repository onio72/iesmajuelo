# Prompt de reconstrucción — Comprensión oral · Escucha, escribe y traduce

Crea una aplicación en español que reproduzca la herramienta descrita. Prompt reconstruido a partir de la versión vigente, no original.

## Modelo e interacción

Banco de 410 frases con unidad, nivel, francés, traducciones admitidas, notas, tópico y etiquetas. Mantén orden original de tópicos y nuevas ampliaciones al final. Filtros y selección Solo este, niveles 1/2/3 con velocidad 0,50/0,68/0,90, cantidades 5/10/20/30/40, SpeechSynthesis fr-FR. Dictado antes de revelar original y traducción; distancia de edición ponderada por palabras: acento 0,2, apóstrofo 0,3, errata de una letra en palabra de ≥4 letras 0,6, sustitución/inserción/omisión 1; nota max(0,round(100(1-coste/N))). Mayúsculas y puntuación general no penalizan. Traducción normalizada y revisión manual de equivalencias; métricas separadas, repetir fallos, boletín de escucha o lectura, soluciones separadas. Sin servidor.

## Requisitos

Entrega HTML, CSS y JavaScript funcionales, diseño adaptable, controles accesibles, etiquetas claras y botón Info en flujo normal. Conserva la finalidad, criterios de evaluación y orden de contenidos; comprueba los casos indicados.

## Banco de datos de la versión actual (410 entradas)

```json
[
  {
    "u": 0,
    "l": 1,
    "fr": "Je m'appelle Lucie.",
    "es": [
      "Me llamo Lucie."
    ],
    "note": "",
    "t": "P",
    "tags": []
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Je suis nouveau dans la classe.",
    "es": [
      "Soy nuevo en la clase."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Elle est nouvelle au collège.",
    "es": [
      "Ella es nueva en el instituto."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Il a treize ans.",
    "es": [
      "Él tiene trece años."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "H"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "J'ai douze ans.",
    "es": [
      "Tengo doce años."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "H"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Tu es mon copain.",
    "es": [
      "Tú eres mi amigo."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "C'est ma copine.",
    "es": [
      "Es mi amiga."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Ma famille habite en Espagne.",
    "es": [
      "Mi familia vive en España."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "I",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "J'habite en France.",
    "es": [
      "Vivo en Francia."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "I"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Il habite au Maroc.",
    "es": [
      "Él vive en Marruecos."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "I"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Elle habite en Belgique.",
    "es": [
      "Ella vive en Bélgica."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "I"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Je suis espagnol.",
    "es": [
      "Soy español."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Elle est française.",
    "es": [
      "Ella es francesa."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Mon père est professeur.",
    "es": [
      "Mi padre es profesor."
    ],
    "note": "",
    "t": "F",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Ma mère est vétérinaire.",
    "es": [
      "Mi madre es veterinaria."
    ],
    "note": "",
    "t": "F",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Mon oncle est boulanger.",
    "es": [
      "Mi tío es panadero."
    ],
    "note": "",
    "t": "F",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Ma tante est pharmacienne.",
    "es": [
      "Mi tía es farmacéutica."
    ],
    "note": "",
    "t": "F",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Mon grand-père est jardinier.",
    "es": [
      "Mi abuelo es jardinero."
    ],
    "note": "",
    "t": "F",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Ma grand-mère est cuisinière.",
    "es": [
      "Mi abuela es cocinera."
    ],
    "note": "",
    "t": "F",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "J'aime le chocolat.",
    "es": [
      "Me gusta el chocolate."
    ],
    "note": "",
    "t": "G",
    "tags": []
  },
  {
    "u": 0,
    "l": 1,
    "fr": "J'adore le basket.",
    "es": [
      "Me encanta el baloncesto."
    ],
    "note": "",
    "t": "G",
    "tags": []
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Tu aimes le sport.",
    "es": [
      "Te gusta el deporte."
    ],
    "note": "",
    "t": "G",
    "tags": []
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Elle adore les musées.",
    "es": [
      "A ella le encantan los museos."
    ],
    "note": "",
    "t": "G",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Il aime le théâtre.",
    "es": [
      "A él le gusta el teatro."
    ],
    "note": "",
    "t": "G",
    "tags": []
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Je n'aime pas les araignées.",
    "es": [
      "No me gustan las arañas."
    ],
    "note": "",
    "t": "G",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "J'aime les jeux vidéo.",
    "es": [
      "Me gustan los videojuegos."
    ],
    "note": "",
    "t": "G",
    "tags": []
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Il a les yeux verts.",
    "es": [
      "Él tiene los ojos verdes."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "H"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Elle a les yeux bleus.",
    "es": [
      "Ella tiene los ojos azules."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "H"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Il est grand.",
    "es": [
      "Él es alto."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Elle est petite.",
    "es": [
      "Ella es baja."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Mon frère est blond.",
    "es": [
      "Mi hermano es rubio."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Ma sœur est brune.",
    "es": [
      "Mi hermana es morena."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Elle est sympathique.",
    "es": [
      "Ella es simpática."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Il est timide.",
    "es": [
      "Él es tímido."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Ma cousine est drôle.",
    "es": [
      "Mi prima es graciosa."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Mon copain est sérieux.",
    "es": [
      "Mi amigo es serio."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Mon père porte des lunettes.",
    "es": [
      "Mi padre lleva gafas."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Ma mère est très gentille.",
    "es": [
      "Mi madre es muy amable."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Il a une barbe.",
    "es": [
      "Él tiene barba."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "H"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Elle est sociable.",
    "es": [
      "Ella es sociable."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Comment tu t'appelles ?",
    "es": [
      "¿Cómo te llamas?"
    ],
    "note": "",
    "t": "P",
    "tags": []
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Quel âge as-tu ?",
    "es": [
      "¿Cuántos años tienes?"
    ],
    "note": "",
    "t": "P",
    "tags": [
      "H"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Où est-ce que tu habites ?",
    "es": [
      "¿Dónde vives?"
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E",
      "I"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Quand est ton anniversaire ?",
    "es": [
      "¿Cuándo es tu cumpleaños?"
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Qui est cette fille ?",
    "es": [
      "¿Quién es esta chica?"
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Pourquoi est-ce que tu aimes le basket ?",
    "es": [
      "¿Por qué te gusta el baloncesto?"
    ],
    "note": "",
    "t": "G",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Est-ce que tu aimes le théâtre ?",
    "es": [
      "¿Te gusta el teatro?"
    ],
    "note": "",
    "t": "G",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Est-ce que tu as des frères ?",
    "es": [
      "¿Tienes hermanos?"
    ],
    "note": "",
    "t": "F",
    "tags": [
      "E",
      "H"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Mon frère est petit et blond.",
    "es": [
      "Mi hermano es bajo y rubio."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Ma sœur est grande et brune.",
    "es": [
      "Mi hermana es alta y morena."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Mon grand-père est gentil et drôle.",
    "es": [
      "Mi abuelo es amable y gracioso."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Ma tante est vétérinaire en France.",
    "es": [
      "Mi tía es veterinaria en Francia."
    ],
    "note": "",
    "t": "F",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Mon oncle est cuisinier au collège.",
    "es": [
      "Mi tío es cocinero en el instituto."
    ],
    "note": "",
    "t": "F",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Elle est timide mais sympathique.",
    "es": [
      "Ella es tímida pero simpática."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Il est sérieux et intelligent.",
    "es": [
      "Él es serio e inteligente."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Mon copain est sportif et optimiste.",
    "es": [
      "Mi amigo es deportista y optimista."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Elle est joyeuse mais distraite.",
    "es": [
      "Ella es alegre pero distraída."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Je préfère le jazz au théâtre.",
    "es": [
      "Prefiero el jazz al teatro."
    ],
    "note": "",
    "t": "G",
    "tags": []
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Nous aimons le chocolat.",
    "es": [
      "Nos gusta el chocolate."
    ],
    "note": "",
    "t": "G",
    "tags": []
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Vous adorez les musées.",
    "es": [
      "Os encantan los museos.",
      "Les encantan los museos."
    ],
    "note": "",
    "t": "G",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Mes amis aiment les jeux vidéo.",
    "es": [
      "A mis amigos les gustan los videojuegos."
    ],
    "note": "",
    "t": "G",
    "tags": []
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Ma mère travaille dans une pharmacie.",
    "es": [
      "Mi madre trabaja en una farmacia."
    ],
    "note": "",
    "t": "F",
    "tags": [
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Mon père travaille dans un collège.",
    "es": [
      "Mi padre trabaja en un instituto."
    ],
    "note": "",
    "t": "F",
    "tags": [
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "J'ai les yeux bleus et les cheveux bruns.",
    "es": [
      "Tengo los ojos azules y el pelo moreno."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "H"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Elle a les cheveux roux et les yeux verts.",
    "es": [
      "Ella tiene el pelo pelirrojo y los ojos verdes."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "H"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Il porte des lunettes et il est timide.",
    "es": [
      "Lleva gafas y es tímido."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Ma grand-mère aime lire.",
    "es": [
      "A mi abuela le gusta leer."
    ],
    "note": "",
    "t": "G",
    "tags": [
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Je parle français et espagnol.",
    "es": [
      "Hablo francés y español."
    ],
    "note": "",
    "t": "P",
    "tags": []
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Tu habites au Portugal ou en Italie ?",
    "es": [
      "¿Vives en Portugal o en Italia?"
    ],
    "note": "",
    "t": "P",
    "tags": [
      "I"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Le frère de Léa est très bavard.",
    "es": [
      "El hermano de Léa es muy hablador."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E",
      "H",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Cette fille est petite et très drôle.",
    "es": [
      "Esta chica es baja y muy graciosa."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Je suis nouveau ici, mais ma sœur connaît déjà la classe.",
    "es": [
      "Soy nuevo aquí, pero mi hermana ya conoce la clase."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Mon copain habite en Belgique et il adore le sport.",
    "es": [
      "Mi amigo vive en Bélgica y le encanta el deporte."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "I"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Je préfère le théâtre, mais ma sœur adore les musées.",
    "es": [
      "Prefiero el teatro, pero a mi hermana le encantan los museos."
    ],
    "note": "",
    "t": "G",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Ma tante est vétérinaire et mon oncle est boulanger.",
    "es": [
      "Mi tía es veterinaria y mi tío es panadero."
    ],
    "note": "",
    "t": "F",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Pourquoi est-ce que ton frère n'aime pas les araignées ?",
    "es": [
      "¿Por qué a tu hermano no le gustan las arañas?"
    ],
    "note": "",
    "t": "G",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Comment s'appelle la fille qui habite au Maroc ?",
    "es": [
      "¿Cómo se llama la chica que vive en Marruecos?"
    ],
    "note": "",
    "t": "P",
    "tags": [
      "I"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Ma grand-mère a les yeux bleus et porte des lunettes.",
    "es": [
      "Mi abuela tiene los ojos azules y lleva gafas."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "H",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Mon père est sérieux, mais il est aussi très gentil.",
    "es": [
      "Mi padre es serio, pero también es muy amable."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Mon frère est un peu timide, mais il est très drôle.",
    "es": [
      "Mi hermano es un poco tímido, pero es muy gracioso."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Mon amie est grande, blonde et très sociable.",
    "es": [
      "Mi amiga es alta, rubia y muy sociable."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Je n'aime pas beaucoup le jazz, je préfère le théâtre.",
    "es": [
      "No me gusta mucho el jazz, prefiero el teatro."
    ],
    "note": "",
    "t": "G",
    "tags": []
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Est-ce que tu habites près du collège ou loin d'ici ?",
    "es": [
      "¿Vives cerca del instituto o lejos de aquí?"
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E",
      "I"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Ma mère est pharmacienne, mais elle aime aussi jardiner.",
    "es": [
      "Mi madre es farmacéutica, pero también le gusta la jardinería."
    ],
    "note": "",
    "t": "F",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Mes copains adorent les jeux vidéo, mais moi, je préfère lire.",
    "es": [
      "A mis amigos les encantan los videojuegos, pero yo prefiero leer."
    ],
    "note": "",
    "t": "G",
    "tags": []
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Qui est le garçon avec les cheveux roux et les yeux verts ?",
    "es": [
      "¿Quién es el chico pelirrojo y de ojos verdes?"
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Elle est souvent distraite, mais elle est très intelligente.",
    "es": [
      "Ella suele estar distraída, pero es muy inteligente."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Mon grand-père est jardinier et ma grand-mère est cuisinière.",
    "es": [
      "Mi abuelo es jardinero y mi abuela es cocinera."
    ],
    "note": "",
    "t": "F",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Comment est ton nouveau copain ? Il est gentil et optimiste.",
    "es": [
      "¿Cómo es tu nuevo amigo? Es amable y optimista."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Pourquoi est-ce que tu préfères le basket aux jeux vidéo ?",
    "es": [
      "¿Por qué prefieres el baloncesto a los videojuegos?"
    ],
    "note": "",
    "t": "G",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Cette fille habite en Espagne, mais ses parents sont français.",
    "es": [
      "Esta chica vive en España, pero sus padres son franceses."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E",
      "I",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Il a une moustache, des lunettes et les cheveux bruns.",
    "es": [
      "Tiene bigote, gafas y el pelo moreno."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "H"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Ma sœur est parfois nerveuse, mais elle est toujours gentille.",
    "es": [
      "Mi hermana está nerviosa a veces, pero siempre es amable."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Nous aimons les musées, mais nous n'aimons pas le cirque.",
    "es": [
      "Nos gustan los museos, pero no nos gusta el circo."
    ],
    "note": "",
    "t": "G",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Est-ce que ton anniversaire est en octobre ou en novembre ?",
    "es": [
      "¿Tu cumpleaños es en octubre o en noviembre?"
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "C'est un pull.",
    "es": [
      "Es un jersey."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "C'est une veste.",
    "es": [
      "Es una chaqueta."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "C'est une robe.",
    "es": [
      "Es un vestido."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "C'est un pantalon.",
    "es": [
      "Es un pantalón."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "C'est une jupe.",
    "es": [
      "Es una falda."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "C'est un chapeau.",
    "es": [
      "Es un sombrero."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "C'est une écharpe.",
    "es": [
      "Es una bufanda."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ce pull est bleu.",
    "es": [
      "Este jersey es azul."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Cette robe est rouge.",
    "es": [
      "Este vestido es rojo."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ce pantalon est noir.",
    "es": [
      "Este pantalón es negro."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ces baskets sont blanches.",
    "es": [
      "Estas zapatillas deportivas son blancas."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Cette veste est verte.",
    "es": [
      "Esta chaqueta es verde."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Mon tee-shirt est jaune.",
    "es": [
      "Mi camiseta es amarilla."
    ],
    "note": "",
    "t": "R",
    "tags": []
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Elle porte une robe.",
    "es": [
      "Ella lleva un vestido."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Il porte un jean.",
    "es": [
      "Él lleva unos vaqueros."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Je porte un sweat.",
    "es": [
      "Llevo una sudadera."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Tu portes une chemise.",
    "es": [
      "Llevas una camisa."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Il met ses chaussures.",
    "es": [
      "Él se pone los zapatos."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "M"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Elle met son chapeau.",
    "es": [
      "Ella se pone su sombrero."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "M"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "J'achète un pull.",
    "es": [
      "Compro un jersey."
    ],
    "note": "",
    "t": "B",
    "tags": [
      "J",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Je veux cette veste.",
    "es": [
      "Quiero esta chaqueta."
    ],
    "note": "",
    "t": "B",
    "tags": [
      "Q",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Je préfère cette jupe.",
    "es": [
      "Prefiero esta falda."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ce pull est joli.",
    "es": [
      "Este jersey es bonito."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Cette robe est élégante.",
    "es": [
      "Este vestido es elegante."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ce tee-shirt est original.",
    "es": [
      "Esta camiseta es original."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ce pantalon est trop long.",
    "es": [
      "Este pantalón es demasiado largo."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "La jupe est trop courte.",
    "es": [
      "La falda es demasiado corta."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "T"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Le sweat est très confortable.",
    "es": [
      "La sudadera es muy cómoda."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "T"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "J'adore ces bottines.",
    "es": [
      "Me encantan estos botines."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Je n'aime pas ce blouson.",
    "es": [
      "No me gusta esta cazadora."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Je cherche des baskets.",
    "es": [
      "Busco unas zapatillas deportivas."
    ],
    "note": "",
    "t": "B",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Le bonnet est rouge.",
    "es": [
      "El gorro es rojo."
    ],
    "note": "",
    "t": "R",
    "tags": []
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Les chaussettes sont bleues.",
    "es": [
      "Los calcetines son azules."
    ],
    "note": "",
    "t": "R",
    "tags": []
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Les sandales sont jolies.",
    "es": [
      "Las sandalias son bonitas."
    ],
    "note": "",
    "t": "R",
    "tags": []
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Cette tenue est super.",
    "es": [
      "Este conjunto de ropa es genial."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ce foulard est très joli.",
    "es": [
      "Este pañuelo es muy bonito."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Je porte un survêtement.",
    "es": [
      "Llevo un chándal."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ce short est trop large.",
    "es": [
      "Este pantalón corto es demasiado ancho."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Cet anorak est confortable.",
    "es": [
      "Este anorak es cómodo."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "J'aime ce chapeau.",
    "es": [
      "Me gusta este sombrero."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Est-ce que je peux acheter ce pull ?",
    "es": [
      "¿Puedo comprar este jersey?"
    ],
    "note": "",
    "t": "B",
    "tags": [
      "J",
      "K",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Tu peux mettre cette veste ?",
    "es": [
      "¿Puedes ponerte esta chaqueta?"
    ],
    "note": "",
    "t": "V",
    "tags": [
      "M",
      "K",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Je voudrais essayer ces baskets.",
    "es": [
      "Me gustaría probarme estas zapatillas deportivas."
    ],
    "note": "",
    "t": "B",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Cette robe est très élégante.",
    "es": [
      "Este vestido es muy elegante."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Ces chaussures sont trop grandes.",
    "es": [
      "Estos zapatos son demasiado grandes."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Ce blouson est très confortable.",
    "es": [
      "Esta cazadora es muy cómoda."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Je préfère ce jean à ce pantalon.",
    "es": [
      "Prefiero estos vaqueros a este pantalón."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Il veut mettre une chemise blanche.",
    "es": [
      "Él quiere ponerse una camisa blanca."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "M",
      "Q",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Elle veut acheter un chapeau rouge.",
    "es": [
      "Ella quiere comprar un sombrero rojo."
    ],
    "note": "",
    "t": "B",
    "tags": [
      "J",
      "Q",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Nous voulons acheter des bottes.",
    "es": [
      "Queremos comprar unas botas."
    ],
    "note": "",
    "t": "B",
    "tags": [
      "J",
      "Q",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Vous pouvez porter ces chaussures.",
    "es": [
      "Podéis llevar estos zapatos.",
      "Pueden llevar estos zapatos."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "K",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Tu aimes cette veste verte ?",
    "es": [
      "¿Te gusta esta chaqueta verde?"
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Je n'aime pas les jupes trop courtes.",
    "es": [
      "No me gustan las faldas demasiado cortas."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "T",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Je trouve ce pull très original.",
    "es": [
      "Este jersey me parece muy original."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "J'aime beaucoup cette écharpe.",
    "es": [
      "Me gusta mucho esta bufanda."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Il y a beaucoup de vêtements dans le placard.",
    "es": [
      "Hay mucha ropa en el armario."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "L",
      "T",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Elle porte une jupe courte et un tee-shirt bleu.",
    "es": [
      "Ella lleva una falda corta y una camiseta azul."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Mon frère porte un survêtement noir.",
    "es": [
      "Mi hermano lleva un chándal negro."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Pourquoi est-ce que tu veux ce bonnet ?",
    "es": [
      "¿Por qué quieres este gorro?"
    ],
    "note": "",
    "t": "B",
    "tags": [
      "Q",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Où est-ce que tu achètes tes vêtements ?",
    "es": [
      "¿Dónde compras tu ropa?"
    ],
    "note": "",
    "t": "B",
    "tags": [
      "J",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Nous allons à la boutique de vêtements.",
    "es": [
      "Vamos a la tienda de ropa."
    ],
    "note": "",
    "t": "B",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Cette chemise est jolie, mais trop grande.",
    "es": [
      "Esta camisa es bonita, pero demasiado grande."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Il met ses baskets pour aller au collège.",
    "es": [
      "Él se pone sus zapatillas deportivas para ir al instituto."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "M"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Tu préfères ce blouson ou cet anorak ?",
    "es": [
      "¿Prefieres esta cazadora o este anorak?"
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Je peux porter ces leggings avec cette veste.",
    "es": [
      "Puedo llevar estas mallas con esta chaqueta."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "K",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Je veux une tenue originale et confortable.",
    "es": [
      "Quiero un conjunto de ropa original y cómodo."
    ],
    "note": "",
    "t": "B",
    "tags": [
      "Q",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Il est très petit, ce chapeau !",
    "es": [
      "¡Este sombrero es muy pequeño!"
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Elle trouve ces bottes trop longues.",
    "es": [
      "A ella estas botas le parecen demasiado largas."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Je n'aime pas ce pantalon, je préfère ce short.",
    "es": [
      "No me gusta este pantalón, prefiero este pantalón corto."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Vous voulez acheter cette robe ?",
    "es": [
      "¿Queréis comprar este vestido?",
      "¿Quieren comprar este vestido?"
    ],
    "note": "",
    "t": "B",
    "tags": [
      "J",
      "Q",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "J'aime cette robe, mais je ne veux pas l'acheter.",
    "es": [
      "Me gusta este vestido, pero no quiero comprarlo."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "J",
      "Q",
      "D",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Ce pull est trop grand pour moi, je ne peux pas le mettre.",
    "es": [
      "Este jersey es demasiado grande para mí, no puedo ponérmelo."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "M",
      "K",
      "D",
      "T",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Ces baskets sont très jolies, mais je ne peux pas les acheter.",
    "es": [
      "Estas zapatillas deportivas son muy bonitas, pero no puedo comprarlas."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "J",
      "K",
      "D",
      "T",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Je préfère cette veste, mais ma sœur préfère le blouson.",
    "es": [
      "Prefiero esta chaqueta, pero mi hermana prefiere la cazadora."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Tu veux ce chapeau ? Je peux te le prêter.",
    "es": [
      "¿Quieres este sombrero? Puedo prestártelo."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "Q",
      "K",
      "D",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Ce pantalon est trop long, mais cette jupe est parfaite.",
    "es": [
      "Este pantalón es demasiado largo, pero esta falda es perfecta."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "J'adore ce sweat vert et je veux le porter demain.",
    "es": [
      "Me encanta esta sudadera verde y quiero llevarla mañana."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "Q",
      "D",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Ma sœur veut acheter cette robe, mais elle la trouve trop chère.",
    "es": [
      "Mi hermana quiere comprar este vestido, pero le parece demasiado caro."
    ],
    "note": "",
    "t": "B",
    "tags": [
      "J",
      "Q",
      "D",
      "T",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Il veut ces chaussures, mais elles sont trop petites pour lui.",
    "es": [
      "Él quiere estos zapatos, pero son demasiado pequeños para él."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "Q",
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Tu peux mettre cette chemise ou ce tee-shirt, comme tu préfères.",
    "es": [
      "Puedes ponerte esta camisa o esta camiseta, como prefieras."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "M",
      "K",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Je ne trouve pas mon chapeau, tu peux m'aider ?",
    "es": [
      "No encuentro mi sombrero, ¿puedes ayudarme?"
    ],
    "note": "",
    "t": "V",
    "tags": [
      "K"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Je voudrais acheter ce blouson, mais il n'est pas très confortable.",
    "es": [
      "Me gustaría comprar esta cazadora, pero no es muy cómoda."
    ],
    "note": "",
    "t": "B",
    "tags": [
      "J",
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Tu aimes ces baskets ? Oui, je les adore !",
    "es": [
      "¿Te gustan estas zapatillas deportivas? ¡Sí, me encantan!"
    ],
    "note": "",
    "t": "V",
    "tags": [
      "D",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Elle porte un anorak rouge parce qu'il fait froid.",
    "es": [
      "Ella lleva un anorak rojo porque hace frío."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Ce foulard est joli, mais je préfère cette écharpe bleue.",
    "es": [
      "Este pañuelo es bonito, pero prefiero esta bufanda azul."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Je veux acheter ces bottines, mais je n'ai pas assez d'argent.",
    "es": [
      "Quiero comprar estos botines, pero no tengo suficiente dinero."
    ],
    "note": "",
    "t": "B",
    "tags": [
      "J",
      "Q",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Le sweat de mon frère est trop large, je ne veux pas le mettre.",
    "es": [
      "La sudadera de mi hermano es demasiado ancha, no quiero ponérmela."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "M",
      "Q",
      "T",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Ces vêtements sont beaux, mais je préfère une tenue plus simple.",
    "es": [
      "Esta ropa es bonita, pero prefiero un conjunto más sencillo."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Est-ce que tu peux me donner cette veste ? Je veux l'essayer.",
    "es": [
      "¿Puedes darme esta chaqueta? Quiero probármela."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "Q",
      "K",
      "D",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Je ne suis pas d'accord : cette robe n'est pas trop courte.",
    "es": [
      "No estoy de acuerdo: este vestido no es demasiado corto."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Je trouve ce chapeau très original, mais il ne me plaît pas.",
    "es": [
      "Este sombrero me parece muy original, pero no me gusta."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Nous voulons acheter ces chaussures, mais elles sont trop chères.",
    "es": [
      "Queremos comprar estos zapatos, pero son demasiado caros."
    ],
    "note": "",
    "t": "B",
    "tags": [
      "J",
      "Q",
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Tu préfères cette chemise ou ce pull pour aller au collège ?",
    "es": [
      "¿Prefieres esta camisa o este jersey para ir al instituto?"
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Je veux mettre cette jupe, mais je ne trouve pas mes chaussures.",
    "es": [
      "Quiero ponerme esta falda, pero no encuentro mis zapatos."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "M",
      "Q",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Mon ami adore les vêtements vintage, mais moi, je préfère les vêtements classiques.",
    "es": [
      "A mi amigo le encanta la ropa vintage, pero yo prefiero la ropa clásica."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "A"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Je m'appelle Paul.",
    "es": [
      "Me llamo Paul."
    ],
    "note": "",
    "t": "P",
    "tags": []
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Je m'appelle Léa.",
    "es": [
      "Me llamo Léa."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "H"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Je m'appelle Emma.",
    "es": [
      "Me llamo Emma."
    ],
    "note": "",
    "t": "P",
    "tags": []
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Je m'appelle Hugo.",
    "es": [
      "Me llamo Hugo."
    ],
    "note": "",
    "t": "P",
    "tags": []
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Je m'appelle Chloé.",
    "es": [
      "Me llamo Chloé."
    ],
    "note": "",
    "t": "P",
    "tags": []
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Je m'appelle Lucas.",
    "es": [
      "Me llamo Lucas."
    ],
    "note": "",
    "t": "P",
    "tags": []
  },
  {
    "u": 0,
    "l": 1,
    "fr": "J'habite en Italie.",
    "es": [
      "Vivo en Italia."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "I"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "J'habite en Allemagne.",
    "es": [
      "Vivo en Alemania."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "I"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "J'habite en Espagne.",
    "es": [
      "Vivo en España."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "I"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "J'habite en Belgique.",
    "es": [
      "Vivo en Bélgica."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "I"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "J'habite au Portugal.",
    "es": [
      "Vivo en Portugal."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "I"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Ma sœur est très timide.",
    "es": [
      "Mi hermana es muy tímida."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Ma tante est très joyeuse.",
    "es": [
      "Mi tía es muy alegre."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Ma copine est très sociable.",
    "es": [
      "Mi amiga es muy sociable."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Ma mère est très optimiste.",
    "es": [
      "Mi madre es muy optimista."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Ma grand-mère est très gentille.",
    "es": [
      "Mi abuela es muy amable."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Ma cousine est très intelligente.",
    "es": [
      "Mi prima es muy inteligente."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Est-ce que ta famille habite en France ?",
    "es": [
      "¿Tu familia vive en Francia?"
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E",
      "I",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Est-ce que ta famille habite en Belgique ?",
    "es": [
      "¿Tu familia vive en Bélgica?"
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E",
      "I",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Est-ce que ta famille habite en Espagne ?",
    "es": [
      "¿Tu familia vive en España?"
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E",
      "I",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Est-ce que ta famille habite en Italie ?",
    "es": [
      "¿Tu familia vive en Italia?"
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E",
      "I",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Est-ce que ta famille habite en Allemagne ?",
    "es": [
      "¿Tu familia vive en Alemania?"
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E",
      "I",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "fr": "Est-ce que ta famille habite au Portugal ?",
    "es": [
      "¿Tu familia vive en Portugal?"
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E",
      "I",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Mon père est cuisinier et il aime le sport.",
    "es": [
      "Mi padre es cocinero y le gusta el deporte."
    ],
    "note": "",
    "t": "F",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Ma mère est professeure et elle aime le sport.",
    "es": [
      "Mi madre es profesora y le gusta el deporte."
    ],
    "note": "",
    "t": "F",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Mon oncle est jardinier et il aime le sport.",
    "es": [
      "Mi tío es jardinero y le gusta el deporte."
    ],
    "note": "",
    "t": "F",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Ma tante est coiffeuse et elle aime le sport.",
    "es": [
      "Mi tía es peluquera y le gusta el deporte."
    ],
    "note": "",
    "t": "F",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Mon grand-père est boulanger et il aime le sport.",
    "es": [
      "Mi abuelo es panadero y le gusta el deporte."
    ],
    "note": "",
    "t": "F",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Ma grand-mère est pharmacienne et elle aime le sport.",
    "es": [
      "Mi abuela es farmacéutica y le gusta el deporte."
    ],
    "note": "",
    "t": "F",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Pourquoi est-ce que tu aimes le théâtre ?",
    "es": [
      "¿Por qué te gusta el teatro?"
    ],
    "note": "",
    "t": "G",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Pourquoi est-ce que tu aimes les musées ?",
    "es": [
      "¿Por qué te gustan los museos?"
    ],
    "note": "",
    "t": "G",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Pourquoi est-ce que tu aimes le jazz ?",
    "es": [
      "¿Por qué te gusta el jazz?"
    ],
    "note": "",
    "t": "G",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Pourquoi est-ce que tu aimes les jeux vidéo ?",
    "es": [
      "¿Por qué te gustan los videojuegos?"
    ],
    "note": "",
    "t": "G",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Pourquoi est-ce que tu aimes le chocolat ?",
    "es": [
      "¿Por qué te gusta el chocolate?"
    ],
    "note": "",
    "t": "G",
    "tags": [
      "E"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ce chapeau est joli.",
    "es": [
      "Este sombrero es bonito."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ce tee-shirt est joli.",
    "es": [
      "Esta camiseta es bonita."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ce blouson est joli.",
    "es": [
      "Esta cazadora es bonita."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ce pantalon est joli.",
    "es": [
      "Este pantalón es bonito."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ce sweat est joli.",
    "es": [
      "Esta sudadera es bonita."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Cette robe est jolie.",
    "es": [
      "Este vestido es bonito."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Cette jupe est jolie.",
    "es": [
      "Esta falda es bonita."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Cette veste est jolie.",
    "es": [
      "Esta chaqueta es bonita."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Cette écharpe est jolie.",
    "es": [
      "Esta bufanda es bonita."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Ce pull est très joli.",
    "es": [
      "Este jersey es muy bonito."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Ce chapeau est très original.",
    "es": [
      "Este sombrero es muy original."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Ce sweat est super confortable.",
    "es": [
      "Esta sudadera es supercómoda."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Cette veste est très élégante.",
    "es": [
      "Esta chaqueta es muy elegante."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Cette jupe est trop courte.",
    "es": [
      "Esta falda es demasiado corta."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Cette robe est très jolie.",
    "es": [
      "Este vestido es muy bonito."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Ce blouson est trop large.",
    "es": [
      "Esta cazadora es demasiado ancha."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Ce tee-shirt est très joli.",
    "es": [
      "Esta camiseta es muy bonita."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Cet anorak est très confortable.",
    "es": [
      "Este anorak es muy cómodo."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "J'aime ce pull, mais je ne veux pas le porter.",
    "es": [
      "Me gusta este jersey, pero no quiero llevarlo."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "Q",
      "D",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "J'aime ce chapeau, mais je ne veux pas le porter.",
    "es": [
      "Me gusta este sombrero, pero no quiero llevarlo."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "Q",
      "D",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "J'aime cet anorak, mais je ne veux pas le porter.",
    "es": [
      "Me gusta este anorak, pero no quiero llevarlo."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "Q",
      "D",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "J'aime ce sweat, mais je ne veux pas le porter.",
    "es": [
      "Me gusta esta sudadera, pero no quiero llevarla."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "Q",
      "D",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "J'aime ce blouson, mais je ne veux pas le porter.",
    "es": [
      "Me gusta esta cazadora, pero no quiero llevarla."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "Q",
      "D",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "J'aime cette robe, mais je ne veux pas la porter.",
    "es": [
      "Me gusta este vestido, pero no quiero llevarlo."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "Q",
      "D",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "J'aime cette veste, mais je ne veux pas la porter.",
    "es": [
      "Me gusta esta chaqueta, pero no quiero llevarla."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "Q",
      "D",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "J'aime cette jupe, mais je ne veux pas la porter.",
    "es": [
      "Me gusta esta falda, pero no quiero llevarla."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "Q",
      "D",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "J'aime cette chemise, mais je ne veux pas la porter.",
    "es": [
      "Me gusta esta camisa, pero no quiero llevarla."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "Q",
      "D",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "J'aime cette écharpe, mais je ne veux pas la porter.",
    "es": [
      "Me gusta esta bufanda, pero no quiero llevarla."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "Q",
      "D",
      "A",
      "C"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Mon copain aime le sport, mais il préfère jouer au basket.",
    "es": [
      "A mi amigo le gusta el deporte, pero prefiere jugar al baloncesto."
    ],
    "note": "",
    "t": "G",
    "tags": []
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Pourquoi est-ce que ta sœur préfère le théâtre au cinéma ?",
    "es": [
      "¿Por qué tu hermana prefiere el teatro al cine?"
    ],
    "note": "",
    "t": "G",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Ma tante habite en Italie et travaille dans un collège.",
    "es": [
      "Mi tía vive en Italia y trabaja en un instituto."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "I",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Je suis espagnole, mais mon meilleur copain est français.",
    "es": [
      "Soy española, pero mi mejor amigo es francés."
    ],
    "note": "",
    "t": "P",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Mon père est très sérieux au travail, mais à la maison il est drôle.",
    "es": [
      "Mi padre es muy serio en el trabajo, pero en casa es gracioso."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Elle est petite, blonde et toujours très joyeuse.",
    "es": [
      "Ella es baja, rubia y siempre está muy alegre."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Mon frère adore les musées, mais il n'aime pas beaucoup lire.",
    "es": [
      "A mi hermano le encantan los museos, pero no le gusta mucho leer."
    ],
    "note": "",
    "t": "G",
    "tags": [
      "E",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Est-ce que ton oncle est cuisinier ou pharmacien ?",
    "es": [
      "¿Tu tío es cocinero o farmacéutico?"
    ],
    "note": "",
    "t": "F",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Ma copine a les cheveux bruns, mais sa sœur est blonde.",
    "es": [
      "Mi amiga tiene el pelo moreno, pero su hermana es rubia."
    ],
    "note": "",
    "t": "D",
    "tags": [
      "E",
      "H",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "fr": "Je n'aime pas les araignées et je n'aime pas non plus le cirque.",
    "es": [
      "No me gustan las arañas y tampoco me gusta el circo."
    ],
    "note": "",
    "t": "G",
    "tags": [
      "E"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Je préfère cette robe à cette jupe.",
    "es": [
      "Prefiero este vestido a esta falda."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Est-ce que tu veux acheter ce chapeau ?",
    "es": [
      "¿Quieres comprar este sombrero?"
    ],
    "note": "",
    "t": "B",
    "tags": [
      "J",
      "Q",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Cette écharpe est trop longue pour moi.",
    "es": [
      "Esta bufanda es demasiado larga para mí."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Ces baskets ne sont pas très confortables.",
    "es": [
      "Estas zapatillas deportivas no son muy cómodas."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Ce tee-shirt est très joli et original.",
    "es": [
      "Esta camiseta es muy bonita y original."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Cette veste est jolie, mais elle est trop petite pour ma sœur.",
    "es": [
      "Esta chaqueta es bonita, pero es demasiado pequeña para mi hermana."
    ],
    "note": "",
    "t": "R",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Je voudrais acheter ces sandales, mais je préfère les baskets.",
    "es": [
      "Me gustaría comprar estas sandalias, pero prefiero las zapatillas deportivas."
    ],
    "note": "",
    "t": "B",
    "tags": [
      "J",
      "D",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Je porte un tee-shirt bleu et une veste verte, mais je préfère le rouge.",
    "es": [
      "Llevo una camiseta azul y una chaqueta verde, pero prefiero el rojo."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Tu peux acheter ce pull, mais je trouve qu'il est trop cher.",
    "es": [
      "Puedes comprar este jersey, pero me parece demasiado caro."
    ],
    "note": "",
    "t": "B",
    "tags": [
      "J",
      "K",
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Ce chapeau est très original et mon frère veut le mettre.",
    "es": [
      "Este sombrero es muy original y mi hermano quiere ponérselo."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "M",
      "Q",
      "D",
      "T",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Je n'aime pas beaucoup ces bottes, je préfère les bottines noires.",
    "es": [
      "No me gustan mucho estas botas, prefiero los botines negros."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D",
      "T",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Tu peux porter cette veste avec ce pantalon noir, c'est très élégant.",
    "es": [
      "Puedes llevar esta chaqueta con este pantalón negro, queda muy elegante."
    ],
    "note": "",
    "t": "V",
    "tags": [
      "K",
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Je trouve ces chaussures trop larges, tu peux les essayer ?",
    "es": [
      "Estos zapatos me parecen demasiado anchos, ¿puedes probártelos?"
    ],
    "note": "",
    "t": "V",
    "tags": [
      "K",
      "D",
      "T",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Ce blouson est original, mais mon père préfère les vêtements classiques.",
    "es": [
      "Esta cazadora es original, pero mi padre prefiere la ropa clásica."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Je voudrais cette robe bleue, mais ma mère préfère la rouge.",
    "es": [
      "Me gustaría este vestido azul, pero mi madre prefiere el rojo."
    ],
    "note": "",
    "t": "O",
    "tags": [
      "D",
      "A"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "t": "F",
    "fr": "Ma sœur est coiffeuse.",
    "es": [
      "Mi hermana es peluquera."
    ],
    "note": "",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "t": "F",
    "fr": "Mon cousin est policier.",
    "es": [
      "Mi primo es policía."
    ],
    "note": "",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "t": "F",
    "fr": "Mon frère est cuisinier.",
    "es": [
      "Mi hermano es cocinero."
    ],
    "note": "",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "t": "F",
    "fr": "Ma tante est professeure.",
    "es": [
      "Mi tía es profesora."
    ],
    "note": "",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "t": "G",
    "fr": "J'aime le cinéma.",
    "es": [
      "Me gusta el cine."
    ],
    "note": "",
    "tags": []
  },
  {
    "u": 0,
    "l": 1,
    "t": "G",
    "fr": "Elle adore la musique.",
    "es": [
      "A ella le encanta la música."
    ],
    "note": "",
    "tags": []
  },
  {
    "u": 0,
    "l": 1,
    "t": "G",
    "fr": "Il préfère le football.",
    "es": [
      "Él prefiere el fútbol."
    ],
    "note": "",
    "tags": []
  },
  {
    "u": 0,
    "l": 2,
    "t": "F",
    "fr": "Ma sœur est professeure dans un collège.",
    "es": [
      "Mi hermana es profesora en un instituto."
    ],
    "note": "",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "t": "F",
    "fr": "Mon cousin est jardinier en Espagne.",
    "es": [
      "Mi primo es jardinero en España."
    ],
    "note": "",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "t": "F",
    "fr": "Mon oncle travaille dans une boulangerie.",
    "es": [
      "Mi tío trabaja en una panadería."
    ],
    "note": "",
    "tags": [
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "t": "F",
    "fr": "Ma tante est pharmacienne à Paris.",
    "es": [
      "Mi tía es farmacéutica en París."
    ],
    "note": "",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "t": "F",
    "fr": "Mon grand-père est coiffeur et très gentil.",
    "es": [
      "Mi abuelo es peluquero y muy amable."
    ],
    "note": "",
    "tags": [
      "E",
      "Y",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 2,
    "t": "G",
    "fr": "Tu préfères le cinéma ou le théâtre ?",
    "es": [
      "¿Prefieres el cine o el teatro?"
    ],
    "note": "",
    "tags": []
  },
  {
    "u": 0,
    "l": 2,
    "t": "G",
    "fr": "Nous aimons beaucoup jouer au basket.",
    "es": [
      "Nos gusta mucho jugar al baloncesto."
    ],
    "note": "",
    "tags": []
  },
  {
    "u": 0,
    "l": 2,
    "t": "G",
    "fr": "Elle préfère la musique aux jeux vidéo.",
    "es": [
      "Ella prefiere la música a los videojuegos."
    ],
    "note": "",
    "tags": []
  },
  {
    "u": 0,
    "l": 3,
    "t": "P",
    "fr": "Je m'appelle Claire, j'ai douze ans et j'habite avec ma famille en France.",
    "es": [
      "Me llamo Claire, tengo doce años y vivo con mi familia en Francia."
    ],
    "note": "",
    "tags": [
      "H",
      "I",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 3,
    "t": "P",
    "fr": "Mon nouveau copain vient d'Espagne, mais maintenant il habite en Belgique.",
    "es": [
      "Mi nuevo amigo viene de España, pero ahora vive en Bélgica."
    ],
    "note": "",
    "tags": [
      "I"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "t": "O",
    "fr": "J'aime ce pull.",
    "es": [
      "Me gusta este jersey."
    ],
    "note": "",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "t": "O",
    "fr": "Je préfère cette robe.",
    "es": [
      "Prefiero este vestido."
    ],
    "note": "",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "t": "O",
    "fr": "Cette jupe me plaît.",
    "es": [
      "Me gusta esta falda."
    ],
    "note": "",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "t": "O",
    "fr": "J'adore ces baskets.",
    "es": [
      "Me encantan estas zapatillas deportivas."
    ],
    "note": "",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "t": "O",
    "fr": "Je n'aime pas ce chapeau.",
    "es": [
      "No me gusta este sombrero."
    ],
    "note": "",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "t": "B",
    "fr": "Je veux ce pull.",
    "es": [
      "Quiero este jersey."
    ],
    "note": "",
    "tags": [
      "Q",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "t": "B",
    "fr": "J'achète cette jupe.",
    "es": [
      "Compro esta falda."
    ],
    "note": "",
    "tags": [
      "J",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "t": "B",
    "fr": "Elle cherche un blouson.",
    "es": [
      "Ella busca una cazadora."
    ],
    "note": "",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "t": "B",
    "fr": "Nous achetons des bottes.",
    "es": [
      "Compramos unas botas."
    ],
    "note": "",
    "tags": [
      "J",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "t": "B",
    "fr": "Tu veux cette écharpe ?",
    "es": [
      "¿Quieres esta bufanda?"
    ],
    "note": "",
    "tags": [
      "Q",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "t": "B",
    "fr": "Je peux acheter ce bonnet ?",
    "es": [
      "¿Puedo comprar este gorro?"
    ],
    "note": "",
    "tags": [
      "J",
      "K",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "t": "B",
    "fr": "Il cherche des sandales.",
    "es": [
      "Él busca unas sandalias."
    ],
    "note": "",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "t": "V",
    "fr": "Je mets mes chaussures.",
    "es": [
      "Me pongo los zapatos."
    ],
    "note": "",
    "tags": [
      "M"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "t": "V",
    "fr": "Elle porte un pantalon.",
    "es": [
      "Ella lleva un pantalón."
    ],
    "note": "",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "t": "V",
    "fr": "Tu mets ton chapeau.",
    "es": [
      "Te pones tu sombrero."
    ],
    "note": "",
    "tags": [
      "M"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "t": "O",
    "fr": "Tu préfères ce pantalon ou ce jean ?",
    "es": [
      "¿Prefieres este pantalón o estos vaqueros?"
    ],
    "note": "",
    "tags": [
      "D"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "t": "V",
    "fr": "Elle met une veste pour aller au collège.",
    "es": [
      "Ella se pone una chaqueta para ir al instituto."
    ],
    "note": "",
    "tags": [
      "M",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "t": "V",
    "fr": "Je porte un pantalon noir et un pull blanc.",
    "es": [
      "Llevo un pantalón negro y un jersey blanco."
    ],
    "note": "",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "t": "V",
    "fr": "Tu peux mettre tes chaussures avant de sortir ?",
    "es": [
      "¿Puedes ponerte los zapatos antes de salir?"
    ],
    "note": "",
    "tags": [
      "M",
      "K"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "t": "R",
    "fr": "Cette veste verte est très élégante, mais je trouve le pantalon noir trop large.",
    "es": [
      "Esta chaqueta verde es muy elegante, pero el pantalón negro me parece demasiado ancho."
    ],
    "note": "",
    "tags": [
      "D",
      "T",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "t": "R",
    "fr": "Cette chemise blanche est parfaite pour la fête, mais ces chaussures sont trop grandes.",
    "es": [
      "Esta camisa blanca es perfecta para la fiesta, pero estos zapatos son demasiado grandes."
    ],
    "note": "",
    "tags": [
      "D",
      "T",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "t": "R",
    "fr": "Le sweat bleu est très confortable, et le jean noir est aussi très joli.",
    "es": [
      "La sudadera azul es muy cómoda y los vaqueros negros también son muy bonitos."
    ],
    "note": "",
    "tags": [
      "T",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "t": "R",
    "fr": "Ce chapeau est trop petit pour mon frère, mais il est parfait pour moi.",
    "es": [
      "Este sombrero es demasiado pequeño para mi hermano, pero es perfecto para mí."
    ],
    "note": "",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "t": "R",
    "fr": "Ces bottes noires sont élégantes, mais elles sont trop grandes pour ma sœur.",
    "es": [
      "Estas botas negras son elegantes, pero son demasiado grandes para mi hermana."
    ],
    "note": "",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "t": "R",
    "fr": "Cette robe rouge est très originale et cette veste noire est super élégante.",
    "es": [
      "Este vestido rojo es muy original y esta chaqueta negra es superelegante."
    ],
    "note": "",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "t": "R",
    "fr": "Ces chaussures sont confortables, mais ce pantalon est trop long et cette veste trop large.",
    "es": [
      "Estos zapatos son cómodos, pero este pantalón es demasiado largo y esta chaqueta demasiado ancha."
    ],
    "note": "",
    "tags": [
      "D",
      "T"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "t": "B",
    "fr": "Je voudrais acheter cette veste rouge, mais ma sœur préfère le blouson bleu.",
    "es": [
      "Me gustaría comprar esta chaqueta roja, pero mi hermana prefiere la cazadora azul."
    ],
    "note": "",
    "tags": [
      "J",
      "D",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "t": "B",
    "fr": "Est-ce que tu peux acheter ces baskets pour la fête de samedi ?",
    "es": [
      "¿Puedes comprar estas zapatillas deportivas para la fiesta del sábado?"
    ],
    "note": "",
    "tags": [
      "J",
      "K",
      "D",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "t": "B",
    "fr": "Nous voulons acheter un pull et une écharpe, mais nous n'avons pas beaucoup d'argent.",
    "es": [
      "Queremos comprar un jersey y una bufanda, pero no tenemos mucho dinero."
    ],
    "note": "",
    "tags": [
      "J",
      "Q",
      "T",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "t": "B",
    "fr": "Je cherche un chapeau noir pour mon frère, mais je ne trouve pas sa taille.",
    "es": [
      "Busco un sombrero negro para mi hermano, pero no encuentro su talla."
    ],
    "note": "",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Le pull est dans le placard.",
    "es": [
      "El jersey está dentro del armario."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "L",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Le chapeau est sur la table.",
    "es": [
      "El sombrero está sobre la mesa."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "L",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Les chaussures sont sous le lit.",
    "es": [
      "Los zapatos están debajo de la cama."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "L",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ma sœur est devant la porte.",
    "es": [
      "Mi hermana está delante de la puerta."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "L",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "La veste est derrière la porte.",
    "es": [
      "La chaqueta está detrás de la puerta."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "L",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "La jupe est entre le pull et la robe.",
    "es": [
      "La falda está entre el jersey y el vestido."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "L",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Le sac est à côté de la chaise.",
    "es": [
      "El bolso está al lado de la silla."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "La boutique est en face de la pharmacie.",
    "es": [
      "La tienda está enfrente de la farmacia."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "L",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "J'habite près de la boulangerie.",
    "es": [
      "Vivo cerca de la panadería."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "L",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Nous habitons loin de la ville.",
    "es": [
      "Vivimos lejos de la ciudad."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Le bonnet est à droite de la veste.",
    "es": [
      "El gorro está a la derecha de la chaqueta."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Le pantalon est à gauche de la robe.",
    "es": [
      "El pantalón está a la izquierda del vestido."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Je suis chez ma tante.",
    "es": [
      "Estoy en casa de mi tía."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "L"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Le miroir est au-dessus de la table.",
    "es": [
      "El espejo está por encima de la mesa."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "L",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Le sac est au-dessous de la fenêtre.",
    "es": [
      "El bolso está por debajo de la ventana."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "L",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Les enfants sont autour de la table.",
    "es": [
      "Los niños están alrededor de la mesa."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "L",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "La chaise est au milieu de la pièce.",
    "es": [
      "La silla está en medio de la habitación."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "L",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Nous habitons au Portugal.",
    "es": [
      "Vivimos en Portugal."
    ],
    "note": "",
    "t": "L",
    "tags": []
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Vous habitez en France.",
    "es": [
      "Vivís en Francia."
    ],
    "note": "",
    "t": "L",
    "tags": []
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ma tante habite à Paris.",
    "es": [
      "Mi tía vive en París."
    ],
    "note": "",
    "t": "L",
    "tags": []
  },
  {
    "u": 1,
    "l": 3,
    "fr": "La veste rouge est sur la chaise et les chaussures sont sous la table.",
    "es": [
      "La chaqueta roja está sobre la silla y los zapatos están debajo de la mesa."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "L",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Mon oncle habite près du collège, en face de la pharmacie.",
    "es": [
      "Mi tío vive cerca del instituto, enfrente de la farmacia."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "L",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Je mets le pull dans le placard, à côté de la robe.",
    "es": [
      "Pongo el jersey dentro del armario, al lado del vestido."
    ],
    "note": "",
    "t": "L",
    "tags": [
      "M",
      "L",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ce sont des pantalons.",
    "es": [
      "Son unos pantalones."
    ],
    "note": "",
    "t": "A",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ce sont des vestes.",
    "es": [
      "Son unas chaquetas."
    ],
    "note": "",
    "t": "A",
    "tags": [
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Le chapeau est noir.",
    "es": [
      "El sombrero es negro."
    ],
    "note": "",
    "t": "A",
    "tags": []
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Les chapeaux sont noirs.",
    "es": [
      "Los sombreros son negros."
    ],
    "note": "",
    "t": "A",
    "tags": []
  },
  {
    "u": 1,
    "l": 1,
    "fr": "La robe est rouge.",
    "es": [
      "El vestido es rojo."
    ],
    "note": "",
    "t": "A",
    "tags": []
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Les robes sont rouges.",
    "es": [
      "Los vestidos son rojos."
    ],
    "note": "",
    "t": "A",
    "tags": []
  },
  {
    "u": 1,
    "l": 1,
    "fr": "L'écharpe est verte.",
    "es": [
      "La bufanda es verde."
    ],
    "note": "",
    "t": "A",
    "tags": []
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Les écharpes sont vertes.",
    "es": [
      "Las bufandas son verdes."
    ],
    "note": "",
    "t": "A",
    "tags": []
  },
  {
    "u": 1,
    "l": 1,
    "fr": "J'achète une chemise et des chaussures.",
    "es": [
      "Compro una camisa y unos zapatos."
    ],
    "note": "",
    "t": "A",
    "tags": [
      "J",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 2,
    "fr": "Nous voulons acheter un pull et des bottes.",
    "es": [
      "Queremos comprar un jersey y unas botas."
    ],
    "note": "",
    "t": "A",
    "tags": [
      "J",
      "Q",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Les vestes sont dans le placard, mais le pantalon est sur la chaise.",
    "es": [
      "Las chaquetas están en el armario, pero el pantalón está sobre la silla."
    ],
    "note": "",
    "t": "A",
    "tags": [
      "L",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Je le porte.",
    "es": [
      "Lo llevo puesto."
    ],
    "note": "",
    "t": "C",
    "tags": [
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Tu la mets.",
    "es": [
      "Te la pones."
    ],
    "note": "",
    "t": "C",
    "tags": [
      "M",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Elle l'achète.",
    "es": [
      "Ella lo compra.",
      "Ella la compra."
    ],
    "note": "",
    "t": "C",
    "tags": [
      "J",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Nous les mettons.",
    "es": [
      "Nos los ponemos.",
      "Nos las ponemos."
    ],
    "note": "",
    "t": "C",
    "tags": [
      "M",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Vous le voulez.",
    "es": [
      "Lo queréis."
    ],
    "note": "",
    "t": "C",
    "tags": [
      "Q",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ils les achètent.",
    "es": [
      "Ellos los compran.",
      "Ellos las compran."
    ],
    "note": "",
    "t": "C",
    "tags": [
      "J",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Je ne la mets pas.",
    "es": [
      "No me la pongo."
    ],
    "note": "",
    "t": "C",
    "tags": [
      "M",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Tu peux les acheter.",
    "es": [
      "Puedes comprarlos.",
      "Puedes comprarlas."
    ],
    "note": "",
    "t": "C",
    "tags": [
      "J",
      "K",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Il veut le mettre.",
    "es": [
      "Él quiere ponérselo."
    ],
    "note": "",
    "t": "C",
    "tags": [
      "M",
      "Q",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Nous pouvons la porter.",
    "es": [
      "Podemos llevarla puesta."
    ],
    "note": "",
    "t": "C",
    "tags": [
      "K",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Vous ne voulez pas l'acheter.",
    "es": [
      "No queréis comprarlo.",
      "No queréis comprarla."
    ],
    "note": "",
    "t": "C",
    "tags": [
      "J",
      "Q",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Cette veste est jolie, mais je ne veux pas la porter.",
    "es": [
      "Esta chaqueta es bonita, pero no quiero llevarla puesta."
    ],
    "note": "",
    "t": "C",
    "tags": [
      "Q",
      "D",
      "A",
      "C"
    ]
  },
  {
    "u": 1,
    "l": 3,
    "fr": "Ces chaussures sont trop grandes et elle ne veut pas les acheter.",
    "es": [
      "Estos zapatos son demasiado grandes y ella no quiere comprarlos."
    ],
    "note": "",
    "t": "C",
    "tags": [
      "J",
      "Q",
      "D",
      "T",
      "A",
      "C"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Je suis professeur.",
    "es": [
      "Soy profesor."
    ],
    "note": "",
    "t": "E",
    "tags": [
      "E",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Tu es vétérinaire.",
    "es": [
      "Eres veterinario."
    ],
    "note": "",
    "t": "E",
    "tags": [
      "E",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Elle est pharmacienne.",
    "es": [
      "Ella es farmacéutica."
    ],
    "note": "",
    "t": "E",
    "tags": [
      "E",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Nous sommes frères.",
    "es": [
      "Somos hermanos."
    ],
    "note": "",
    "t": "E",
    "tags": [
      "E"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Vous êtes cousins.",
    "es": [
      "Sois primos."
    ],
    "note": "",
    "t": "E",
    "tags": [
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Ils sont jardiniers.",
    "es": [
      "Ellos son jardineros."
    ],
    "note": "",
    "t": "E",
    "tags": [
      "E",
      "Z"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "J'ai une sœur.",
    "es": [
      "Tengo una hermana."
    ],
    "note": "",
    "t": "H",
    "tags": [
      "H",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Tu as un frère.",
    "es": [
      "Tienes un hermano."
    ],
    "note": "",
    "t": "H",
    "tags": [
      "H",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Il a deux cousins.",
    "es": [
      "Él tiene dos primos."
    ],
    "note": "",
    "t": "H",
    "tags": [
      "H",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Nous avons trois tantes.",
    "es": [
      "Tenemos tres tías."
    ],
    "note": "",
    "t": "H",
    "tags": [
      "H"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Vous avez un oncle.",
    "es": [
      "Tenéis un tío."
    ],
    "note": "",
    "t": "H",
    "tags": [
      "H",
      "Y"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Elles ont des lunettes.",
    "es": [
      "Ellas tienen gafas."
    ],
    "note": "",
    "t": "H",
    "tags": [
      "H"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Tu habites à Paris.",
    "es": [
      "Vives en París."
    ],
    "note": "",
    "t": "I",
    "tags": [
      "I"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Elle habite en Espagne.",
    "es": [
      "Ella vive en España."
    ],
    "note": "",
    "t": "I",
    "tags": [
      "I"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Nous habitons au Maroc.",
    "es": [
      "Vivimos en Marruecos."
    ],
    "note": "",
    "t": "I",
    "tags": [
      "I"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Vous habitez au Portugal.",
    "es": [
      "Vivís en Portugal."
    ],
    "note": "",
    "t": "I",
    "tags": [
      "I"
    ]
  },
  {
    "u": 0,
    "l": 1,
    "fr": "Ils habitent en Italie.",
    "es": [
      "Ellos viven en Italia."
    ],
    "note": "",
    "t": "I",
    "tags": [
      "I"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Tu achètes une veste.",
    "es": [
      "Compras una chaqueta."
    ],
    "note": "",
    "t": "J",
    "tags": [
      "J",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Il achète un bonnet.",
    "es": [
      "Él compra un gorro."
    ],
    "note": "",
    "t": "J",
    "tags": [
      "J",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Vous achetez une robe.",
    "es": [
      "Compráis un vestido."
    ],
    "note": "",
    "t": "J",
    "tags": [
      "J",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Elles achètent des jupes.",
    "es": [
      "Ellas compran unas faldas."
    ],
    "note": "",
    "t": "J",
    "tags": [
      "J",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Je mets un pantalon.",
    "es": [
      "Me pongo un pantalón."
    ],
    "note": "",
    "t": "M",
    "tags": [
      "M",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Tu mets une chemise.",
    "es": [
      "Te pones una camisa."
    ],
    "note": "",
    "t": "M",
    "tags": [
      "M",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Elle met une veste.",
    "es": [
      "Ella se pone una chaqueta."
    ],
    "note": "",
    "t": "M",
    "tags": [
      "M",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Nous mettons des baskets.",
    "es": [
      "Nos ponemos unas zapatillas deportivas."
    ],
    "note": "",
    "t": "M",
    "tags": [
      "M",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Vous mettez des bottes.",
    "es": [
      "Os ponéis unas botas."
    ],
    "note": "",
    "t": "M",
    "tags": [
      "M",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ils mettent des chapeaux.",
    "es": [
      "Ellos se ponen unos sombreros."
    ],
    "note": "",
    "t": "M",
    "tags": [
      "M",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Je veux un pull.",
    "es": [
      "Quiero un jersey."
    ],
    "note": "",
    "t": "Q",
    "tags": [
      "Q",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Tu veux une robe.",
    "es": [
      "Quieres un vestido."
    ],
    "note": "",
    "t": "Q",
    "tags": [
      "Q",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Il veut acheter ce bonnet.",
    "es": [
      "Él quiere comprar este gorro."
    ],
    "note": "",
    "t": "Q",
    "tags": [
      "J",
      "Q",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Nous voulons des chaussures.",
    "es": [
      "Queremos unos zapatos."
    ],
    "note": "",
    "t": "Q",
    "tags": [
      "Q",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Vous voulez cette veste.",
    "es": [
      "Queréis esta chaqueta."
    ],
    "note": "",
    "t": "Q",
    "tags": [
      "Q",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Elles veulent ces jupes.",
    "es": [
      "Ellas quieren estas faldas."
    ],
    "note": "",
    "t": "Q",
    "tags": [
      "Q",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Je peux acheter ce pull.",
    "es": [
      "Puedo comprar este jersey."
    ],
    "note": "",
    "t": "K",
    "tags": [
      "J",
      "K",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Tu peux mettre cette robe.",
    "es": [
      "Puedes ponerte este vestido."
    ],
    "note": "",
    "t": "K",
    "tags": [
      "M",
      "K",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Elle peut porter ces bottes.",
    "es": [
      "Ella puede llevar estas botas."
    ],
    "note": "",
    "t": "K",
    "tags": [
      "K",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Nous pouvons acheter des vêtements.",
    "es": [
      "Podemos comprar ropa."
    ],
    "note": "",
    "t": "K",
    "tags": [
      "J",
      "K",
      "A"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Vous pouvez mettre ces baskets.",
    "es": [
      "Podéis poneros estas zapatillas deportivas."
    ],
    "note": "",
    "t": "K",
    "tags": [
      "M",
      "K",
      "D"
    ]
  },
  {
    "u": 1,
    "l": 1,
    "fr": "Ils peuvent acheter ces chapeaux.",
    "es": [
      "Ellos pueden comprar estos sombreros."
    ],
    "note": "",
    "t": "K",
    "tags": [
      "J",
      "K",
      "D"
    ]
  }
]
```
