# Prompt de reconstrucción — Vocabulario de francés · Temas 0 y 1

Crea una aplicación en español que reproduzca la herramienta descrita. Prompt reconstruido a partir de la versión vigente, no original.

## Modelo e interacción

Banco de 198 entradas con ID, unidad, francés y español; conserva 1–163 y añade ampliaciones al final. Filtros unidad, tema (familia, profesiones, ropa, localización y otros), niveles, cantidades 10/20/30/40, modalidades de elección FR↔ES, escritura y audio con dictado/traducción. Reparto equilibrado sin repetir vocablo por tanda. SpeechSynthesis fr-FR y voces disponibles, velocidad 0,6–1,1 inicial 0,8. Corrección de variantes, crédito 0,8 por errores de acento, resultados parciales, repetir fallos, léxico consultable, boletín imprimible sin audio con soluciones opcionales. Sin servidor.

## Requisitos

Entrega HTML, CSS y JavaScript funcionales, diseño adaptable, controles accesibles, etiquetas claras y botón Info en flujo normal. Conserva la finalidad, criterios de evaluación y orden de contenidos; comprueba los casos indicados.

## Banco de datos de la versión actual (198 entradas)

```json
[
  {
    "id": 1,
    "u": 0,
    "fr": "un copain",
    "es": "un amigo / compañero"
  },
  {
    "id": 2,
    "u": 0,
    "fr": "une copine",
    "es": "una amiga / compañera"
  },
  {
    "id": 3,
    "u": 0,
    "fr": "un collège",
    "es": "un instituto"
  },
  {
    "id": 4,
    "u": 0,
    "fr": "une classe",
    "es": "una clase"
  },
  {
    "id": 5,
    "u": 0,
    "fr": "la rentrée",
    "es": "la vuelta a clase"
  },
  {
    "id": 6,
    "u": 0,
    "fr": "le théâtre",
    "es": "el teatro"
  },
  {
    "id": 7,
    "u": 0,
    "fr": "les musées",
    "es": "los museos"
  },
  {
    "id": 8,
    "u": 0,
    "fr": "le chocolat",
    "es": "el chocolate"
  },
  {
    "id": 9,
    "u": 0,
    "fr": "le sport",
    "es": "el deporte"
  },
  {
    "id": 10,
    "u": 0,
    "fr": "le basket",
    "es": "el baloncesto"
  },
  {
    "id": 11,
    "u": 0,
    "fr": "les jeux vidéo",
    "es": "los videojuegos"
  },
  {
    "id": 12,
    "u": 0,
    "fr": "les araignées",
    "es": "las arañas"
  },
  {
    "id": 13,
    "u": 0,
    "fr": "le cirque",
    "es": "el circo"
  },
  {
    "id": 14,
    "u": 0,
    "fr": "le jazz",
    "es": "el jazz"
  },
  {
    "id": 15,
    "u": 0,
    "fr": "lire",
    "es": "leer"
  },
  {
    "id": 16,
    "u": 0,
    "fr": "aimer",
    "es": "gustar"
  },
  {
    "id": 17,
    "u": 0,
    "fr": "adorer",
    "es": "encantar"
  },
  {
    "id": 18,
    "u": 0,
    "fr": "habiter",
    "es": "vivir / residir"
  },
  {
    "id": 19,
    "u": 0,
    "fr": "s'appeler",
    "es": "llamarse"
  },
  {
    "id": 20,
    "u": 0,
    "fr": "être",
    "es": "ser / estar"
  },
  {
    "id": 21,
    "u": 0,
    "fr": "avoir",
    "es": "tener / haber"
  },
  {
    "id": 22,
    "u": 0,
    "fr": "la famille",
    "es": "la familia"
  },
  {
    "id": 23,
    "u": 0,
    "fr": "le père",
    "es": "el padre"
  },
  {
    "id": 24,
    "u": 0,
    "fr": "la mère",
    "es": "la madre"
  },
  {
    "id": 25,
    "u": 0,
    "fr": "la tante",
    "es": "la tía"
  },
  {
    "id": 26,
    "u": 0,
    "fr": "l'oncle",
    "es": "el tío"
  },
  {
    "id": 27,
    "u": 0,
    "fr": "le grand-père",
    "es": "el abuelo"
  },
  {
    "id": 28,
    "u": 0,
    "fr": "la grand-mère",
    "es": "la abuela"
  },
  {
    "id": 29,
    "u": 0,
    "fr": "professeur(e)",
    "es": "profesor / profesora"
  },
  {
    "id": 30,
    "u": 0,
    "fr": "vétérinaire",
    "es": "veterinario / veterinaria"
  },
  {
    "id": 31,
    "u": 0,
    "fr": "boulanger / boulangère",
    "es": "panadero / panadera"
  },
  {
    "id": 32,
    "u": 0,
    "fr": "cuisinier / cuisinière",
    "es": "cocinero / cocinera"
  },
  {
    "id": 33,
    "u": 0,
    "fr": "jardinier / jardinière",
    "es": "jardinero / jardinera"
  },
  {
    "id": 34,
    "u": 0,
    "fr": "coiffeur / coiffeuse",
    "es": "peluquero / peluquera"
  },
  {
    "id": 35,
    "u": 0,
    "fr": "policier / policière",
    "es": "policía"
  },
  {
    "id": 36,
    "u": 0,
    "fr": "pharmacien / pharmacienne",
    "es": "farmacéutico / farmacéutica"
  },
  {
    "id": 37,
    "u": 0,
    "fr": "grand / grande",
    "es": "alto / alta; grande"
  },
  {
    "id": 38,
    "u": 0,
    "fr": "petit / petite",
    "es": "bajo / baja; pequeño / pequeña"
  },
  {
    "id": 39,
    "u": 0,
    "fr": "blond / blonde",
    "es": "rubio / rubia"
  },
  {
    "id": 40,
    "u": 0,
    "fr": "brun / brune",
    "es": "moreno / morena"
  },
  {
    "id": 41,
    "u": 0,
    "fr": "roux / rousse",
    "es": "pelirrojo / pelirroja"
  },
  {
    "id": 42,
    "u": 0,
    "fr": "les yeux bleus",
    "es": "los ojos azules"
  },
  {
    "id": 43,
    "u": 0,
    "fr": "les yeux verts",
    "es": "los ojos verdes"
  },
  {
    "id": 44,
    "u": 0,
    "fr": "une moustache",
    "es": "un bigote"
  },
  {
    "id": 45,
    "u": 0,
    "fr": "une barbe",
    "es": "una barba"
  },
  {
    "id": 46,
    "u": 0,
    "fr": "des lunettes",
    "es": "unas gafas"
  },
  {
    "id": 47,
    "u": 0,
    "fr": "sympathique",
    "es": "simpático / simpática"
  },
  {
    "id": 48,
    "u": 0,
    "fr": "antipathique",
    "es": "antipático / antipática"
  },
  {
    "id": 49,
    "u": 0,
    "fr": "joyeux / joyeuse",
    "es": "alegre"
  },
  {
    "id": 50,
    "u": 0,
    "fr": "triste",
    "es": "triste"
  },
  {
    "id": 51,
    "u": 0,
    "fr": "drôle",
    "es": "gracioso / graciosa"
  },
  {
    "id": 52,
    "u": 0,
    "fr": "sérieux / sérieuse",
    "es": "serio / seria"
  },
  {
    "id": 53,
    "u": 0,
    "fr": "sociable",
    "es": "sociable"
  },
  {
    "id": 54,
    "u": 0,
    "fr": "timide",
    "es": "tímido / tímida"
  },
  {
    "id": 55,
    "u": 0,
    "fr": "nerveux / nerveuse",
    "es": "nervioso / nerviosa"
  },
  {
    "id": 56,
    "u": 0,
    "fr": "gentil / gentille",
    "es": "amable"
  },
  {
    "id": 57,
    "u": 0,
    "fr": "méchant / méchante",
    "es": "malvado / malvada"
  },
  {
    "id": 58,
    "u": 0,
    "fr": "distrait / distraite",
    "es": "distraído / distraída"
  },
  {
    "id": 59,
    "u": 0,
    "fr": "intelligent / intelligente",
    "es": "inteligente"
  },
  {
    "id": 60,
    "u": 0,
    "fr": "optimiste",
    "es": "optimista"
  },
  {
    "id": 61,
    "u": 0,
    "fr": "pessimiste",
    "es": "pesimista"
  },
  {
    "id": 62,
    "u": 0,
    "fr": "paresseux / paresseuse",
    "es": "perezoso / perezosa"
  },
  {
    "id": 63,
    "u": 0,
    "fr": "bavard / bavarde",
    "es": "hablador / habladora"
  },
  {
    "id": 64,
    "u": 0,
    "fr": "désordonné / désordonnée",
    "es": "desordenado / desordenada"
  },
  {
    "id": 65,
    "u": 0,
    "fr": "gourmand / gourmande",
    "es": "glotón / glotona"
  },
  {
    "id": 66,
    "u": 0,
    "fr": "étourdi / étourdie",
    "es": "despistado / despistada"
  },
  {
    "id": 67,
    "u": 0,
    "fr": "rigolo / rigolote",
    "es": "gracioso / graciosa"
  },
  {
    "id": 68,
    "u": 0,
    "fr": "têtu / têtue",
    "es": "terco / terca"
  },
  {
    "id": 69,
    "u": 0,
    "fr": "où ?",
    "es": "¿dónde?"
  },
  {
    "id": 70,
    "u": 0,
    "fr": "qui ?",
    "es": "¿quién?"
  },
  {
    "id": 71,
    "u": 0,
    "fr": "comment ?",
    "es": "¿cómo?"
  },
  {
    "id": 72,
    "u": 0,
    "fr": "quand ?",
    "es": "¿cuándo?"
  },
  {
    "id": 73,
    "u": 0,
    "fr": "pourquoi ?",
    "es": "¿por qué?"
  },
  {
    "id": 74,
    "u": 0,
    "fr": "le pays",
    "es": "el país"
  },
  {
    "id": 75,
    "u": 0,
    "fr": "la ville",
    "es": "la ciudad"
  },
  {
    "id": 76,
    "u": 0,
    "fr": "l'Espagne",
    "es": "España"
  },
  {
    "id": 77,
    "u": 0,
    "fr": "la France",
    "es": "Francia"
  },
  {
    "id": 78,
    "u": 0,
    "fr": "le Maroc",
    "es": "Marruecos"
  },
  {
    "id": 79,
    "u": 0,
    "fr": "le Portugal",
    "es": "Portugal"
  },
  {
    "id": 80,
    "u": 0,
    "fr": "la Belgique",
    "es": "Bélgica"
  },
  {
    "id": 81,
    "u": 0,
    "fr": "l'Allemagne",
    "es": "Alemania"
  },
  {
    "id": 82,
    "u": 0,
    "fr": "l'Italie",
    "es": "Italia"
  },
  {
    "id": 83,
    "u": 1,
    "fr": "les vêtements",
    "es": "la ropa"
  },
  {
    "id": 84,
    "u": 1,
    "fr": "un tee-shirt",
    "es": "una camiseta"
  },
  {
    "id": 85,
    "u": 1,
    "fr": "une chemise",
    "es": "una camisa"
  },
  {
    "id": 86,
    "u": 1,
    "fr": "un sweat",
    "es": "una sudadera"
  },
  {
    "id": 87,
    "u": 1,
    "fr": "un pull",
    "es": "un jersey"
  },
  {
    "id": 88,
    "u": 1,
    "fr": "une veste",
    "es": "una chaqueta"
  },
  {
    "id": 89,
    "u": 1,
    "fr": "un blouson",
    "es": "una cazadora"
  },
  {
    "id": 90,
    "u": 1,
    "fr": "un anorak",
    "es": "un anorak"
  },
  {
    "id": 91,
    "u": 1,
    "fr": "un short",
    "es": "un pantalón corto"
  },
  {
    "id": 92,
    "u": 1,
    "fr": "une jupe",
    "es": "una falda"
  },
  {
    "id": 93,
    "u": 1,
    "fr": "un pantalon",
    "es": "un pantalón"
  },
  {
    "id": 94,
    "u": 1,
    "fr": "un jean",
    "es": "unos vaqueros"
  },
  {
    "id": 95,
    "u": 1,
    "fr": "des leggings",
    "es": "unas mallas"
  },
  {
    "id": 96,
    "u": 1,
    "fr": "une robe",
    "es": "un vestido"
  },
  {
    "id": 97,
    "u": 1,
    "fr": "un survêtement",
    "es": "un chándal"
  },
  {
    "id": 98,
    "u": 1,
    "fr": "des chaussettes",
    "es": "unos calcetines"
  },
  {
    "id": 99,
    "u": 1,
    "fr": "des chaussures",
    "es": "unos zapatos"
  },
  {
    "id": 100,
    "u": 1,
    "fr": "des bottes",
    "es": "unas botas"
  },
  {
    "id": 101,
    "u": 1,
    "fr": "des bottines",
    "es": "unos botines"
  },
  {
    "id": 102,
    "u": 1,
    "fr": "des baskets",
    "es": "unas zapatillas deportivas"
  },
  {
    "id": 103,
    "u": 1,
    "fr": "des sandales",
    "es": "unas sandalias"
  },
  {
    "id": 104,
    "u": 1,
    "fr": "un bonnet",
    "es": "un gorro"
  },
  {
    "id": 105,
    "u": 1,
    "fr": "un chapeau",
    "es": "un sombrero"
  },
  {
    "id": 106,
    "u": 1,
    "fr": "une écharpe",
    "es": "una bufanda"
  },
  {
    "id": 107,
    "u": 1,
    "fr": "un foulard",
    "es": "un pañuelo"
  },
  {
    "id": 108,
    "u": 1,
    "fr": "les accessoires",
    "es": "los complementos"
  },
  {
    "id": 109,
    "u": 1,
    "fr": "une tenue",
    "es": "un conjunto de ropa"
  },
  {
    "id": 110,
    "u": 1,
    "fr": "une boutique",
    "es": "una tienda"
  },
  {
    "id": 111,
    "u": 1,
    "fr": "un marché",
    "es": "un mercado"
  },
  {
    "id": 112,
    "u": 1,
    "fr": "un placard",
    "es": "un armario"
  },
  {
    "id": 113,
    "u": 1,
    "fr": "porter",
    "es": "llevar puesto"
  },
  {
    "id": 114,
    "u": 1,
    "fr": "acheter",
    "es": "comprar"
  },
  {
    "id": 115,
    "u": 1,
    "fr": "mettre",
    "es": "ponerse / colocar"
  },
  {
    "id": 116,
    "u": 1,
    "fr": "vouloir",
    "es": "querer"
  },
  {
    "id": 117,
    "u": 1,
    "fr": "pouvoir",
    "es": "poder"
  },
  {
    "id": 118,
    "u": 1,
    "fr": "trouver",
    "es": "encontrar"
  },
  {
    "id": 119,
    "u": 1,
    "fr": "venir",
    "es": "venir"
  },
  {
    "id": 120,
    "u": 1,
    "fr": "aller",
    "es": "ir"
  },
  {
    "id": 121,
    "u": 1,
    "fr": "décider",
    "es": "decidir"
  },
  {
    "id": 122,
    "u": 1,
    "fr": "aider",
    "es": "ayudar"
  },
  {
    "id": 123,
    "u": 1,
    "fr": "bleu / bleue",
    "es": "azul"
  },
  {
    "id": 124,
    "u": 1,
    "fr": "vert / verte",
    "es": "verde"
  },
  {
    "id": 125,
    "u": 1,
    "fr": "jaune",
    "es": "amarillo / amarilla"
  },
  {
    "id": 126,
    "u": 1,
    "fr": "noir / noire",
    "es": "negro / negra"
  },
  {
    "id": 127,
    "u": 1,
    "fr": "blanc / blanche",
    "es": "blanco / blanca"
  },
  {
    "id": 128,
    "u": 1,
    "fr": "rouge",
    "es": "rojo / roja"
  },
  {
    "id": 129,
    "u": 1,
    "fr": "joli / jolie",
    "es": "bonito / bonita"
  },
  {
    "id": 130,
    "u": 1,
    "fr": "élégant / élégante",
    "es": "elegante"
  },
  {
    "id": 131,
    "u": 1,
    "fr": "original / originale",
    "es": "original"
  },
  {
    "id": 132,
    "u": 1,
    "fr": "classique",
    "es": "clásico / clásica"
  },
  {
    "id": 133,
    "u": 1,
    "fr": "vintage",
    "es": "vintage / retro"
  },
  {
    "id": 134,
    "u": 1,
    "fr": "confortable",
    "es": "cómodo / cómoda"
  },
  {
    "id": 135,
    "u": 1,
    "fr": "long / longue",
    "es": "largo / larga"
  },
  {
    "id": 136,
    "u": 1,
    "fr": "court / courte",
    "es": "corto / corta"
  },
  {
    "id": 137,
    "u": 1,
    "fr": "large",
    "es": "ancho / ancha"
  },
  {
    "id": 138,
    "u": 1,
    "fr": "solide",
    "es": "resistente"
  },
  {
    "id": 139,
    "u": 1,
    "fr": "super",
    "es": "genial / estupendo"
  },
  {
    "id": 140,
    "u": 1,
    "fr": "très",
    "es": "muy"
  },
  {
    "id": 141,
    "u": 1,
    "fr": "trop",
    "es": "demasiado"
  },
  {
    "id": 142,
    "u": 1,
    "fr": "beaucoup",
    "es": "mucho"
  },
  {
    "id": 143,
    "u": 1,
    "fr": "presque",
    "es": "casi"
  },
  {
    "id": 144,
    "u": 1,
    "fr": "mais",
    "es": "pero"
  },
  {
    "id": 145,
    "u": 1,
    "fr": "avec",
    "es": "con"
  },
  {
    "id": 146,
    "u": 1,
    "fr": "ce",
    "es": "este (masculino)"
  },
  {
    "id": 147,
    "u": 1,
    "fr": "cet",
    "es": "este (ante vocal o h muda)"
  },
  {
    "id": 148,
    "u": 1,
    "fr": "cette",
    "es": "esta"
  },
  {
    "id": 149,
    "u": 1,
    "fr": "ces",
    "es": "estos / estas"
  },
  {
    "id": 150,
    "u": 1,
    "fr": "me / m'",
    "es": "me"
  },
  {
    "id": 151,
    "u": 1,
    "fr": "te / t'",
    "es": "te"
  },
  {
    "id": 152,
    "u": 1,
    "fr": "le / l'",
    "es": "lo"
  },
  {
    "id": 153,
    "u": 1,
    "fr": "la / l'",
    "es": "la"
  },
  {
    "id": 154,
    "u": 1,
    "fr": "nous",
    "es": "nos"
  },
  {
    "id": 155,
    "u": 1,
    "fr": "vous",
    "es": "os / a usted(es)"
  },
  {
    "id": 156,
    "u": 1,
    "fr": "les",
    "es": "los / las"
  },
  {
    "id": 157,
    "u": 1,
    "fr": "être d'accord",
    "es": "estar de acuerdo"
  },
  {
    "id": 158,
    "u": 1,
    "fr": "ne pas être d'accord",
    "es": "no estar de acuerdo"
  },
  {
    "id": 159,
    "u": 1,
    "fr": "j'adore !",
    "es": "¡me encanta!"
  },
  {
    "id": 160,
    "u": 1,
    "fr": "je préfère...",
    "es": "prefiero..."
  },
  {
    "id": 161,
    "u": 1,
    "fr": "ça me plaît",
    "es": "me gusta"
  },
  {
    "id": 162,
    "u": 1,
    "fr": "ça ne me plaît pas",
    "es": "no me gusta"
  },
  {
    "id": 163,
    "u": 1,
    "fr": "est-ce que je peux... ?",
    "es": "¿puedo...?"
  },
  {
    "id": 164,
    "u": 0,
    "fr": "le frère",
    "es": "el hermano",
    "cat": "family"
  },
  {
    "id": 165,
    "u": 0,
    "fr": "la sœur",
    "es": "la hermana",
    "cat": "family"
  },
  {
    "id": 166,
    "u": 0,
    "fr": "le cousin",
    "es": "el primo",
    "cat": "family"
  },
  {
    "id": 167,
    "u": 0,
    "fr": "la cousine",
    "es": "la prima",
    "cat": "family"
  },
  {
    "id": 168,
    "u": 0,
    "fr": "les parents",
    "es": "los padres",
    "cat": "family"
  },
  {
    "id": 169,
    "u": 0,
    "fr": "le fils",
    "es": "el hijo",
    "cat": "family"
  },
  {
    "id": 170,
    "u": 0,
    "fr": "la fille",
    "es": "la hija",
    "cat": "family"
  },
  {
    "id": 171,
    "u": 0,
    "fr": "les grands-parents",
    "es": "los abuelos",
    "cat": "family"
  },
  {
    "id": 172,
    "u": 1,
    "fr": "dans",
    "es": "dentro de / en",
    "cat": "place"
  },
  {
    "id": 173,
    "u": 1,
    "fr": "sur",
    "es": "sobre / encima de",
    "cat": "place"
  },
  {
    "id": 174,
    "u": 1,
    "fr": "sous",
    "es": "debajo de",
    "cat": "place"
  },
  {
    "id": 175,
    "u": 1,
    "fr": "devant",
    "es": "delante de",
    "cat": "place"
  },
  {
    "id": 176,
    "u": 1,
    "fr": "derrière",
    "es": "detrás de",
    "cat": "place"
  },
  {
    "id": 177,
    "u": 1,
    "fr": "entre",
    "es": "entre",
    "cat": "place"
  },
  {
    "id": 178,
    "u": 1,
    "fr": "à côté de",
    "es": "al lado de",
    "cat": "place"
  },
  {
    "id": 179,
    "u": 1,
    "fr": "en face de",
    "es": "enfrente de",
    "cat": "place"
  },
  {
    "id": 180,
    "u": 1,
    "fr": "près de",
    "es": "cerca de",
    "cat": "place"
  },
  {
    "id": 181,
    "u": 1,
    "fr": "loin de",
    "es": "lejos de",
    "cat": "place"
  },
  {
    "id": 182,
    "u": 1,
    "fr": "à droite de",
    "es": "a la derecha de",
    "cat": "place"
  },
  {
    "id": 183,
    "u": 1,
    "fr": "à gauche de",
    "es": "a la izquierda de",
    "cat": "place"
  },
  {
    "id": 184,
    "u": 1,
    "fr": "chez",
    "es": "en casa de",
    "cat": "place"
  },
  {
    "id": 185,
    "u": 1,
    "fr": "au-dessus de",
    "es": "por encima de",
    "cat": "place"
  },
  {
    "id": 186,
    "u": 1,
    "fr": "au-dessous de",
    "es": "por debajo de",
    "cat": "place"
  },
  {
    "id": 187,
    "u": 1,
    "fr": "autour de",
    "es": "alrededor de",
    "cat": "place"
  },
  {
    "id": 188,
    "u": 1,
    "fr": "au milieu de",
    "es": "en medio de",
    "cat": "place"
  },
  {
    "id": 189,
    "u": 1,
    "fr": "la table",
    "es": "la mesa",
    "cat": "place"
  },
  {
    "id": 190,
    "u": 1,
    "fr": "la chaise",
    "es": "la silla",
    "cat": "place"
  },
  {
    "id": 191,
    "u": 1,
    "fr": "le lit",
    "es": "la cama",
    "cat": "place"
  },
  {
    "id": 192,
    "u": 1,
    "fr": "la porte",
    "es": "la puerta",
    "cat": "place"
  },
  {
    "id": 193,
    "u": 1,
    "fr": "la fenêtre",
    "es": "la ventana",
    "cat": "place"
  },
  {
    "id": 194,
    "u": 1,
    "fr": "le sac",
    "es": "el bolso / la bolsa",
    "cat": "place"
  },
  {
    "id": 195,
    "u": 1,
    "fr": "la pharmacie",
    "es": "la farmacia",
    "cat": "place"
  },
  {
    "id": 196,
    "u": 1,
    "fr": "la boulangerie",
    "es": "la panadería",
    "cat": "place"
  },
  {
    "id": 197,
    "u": 1,
    "fr": "la pièce",
    "es": "la habitación",
    "cat": "place"
  },
  {
    "id": 198,
    "u": 1,
    "fr": "le miroir",
    "es": "el espejo",
    "cat": "place"
  }
]
```
