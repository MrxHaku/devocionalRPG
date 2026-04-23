/* ═══════════════════════════════════════════════════════════
   LA PALABRA — DEVOCIONAL RPG
   app.js  —  Data · State · Game Logic · UI · API
═══════════════════════════════════════════════════════════ */

'use strict';

// ════════════════════════════════════════════════════════════
// DATA — 66 BOOKS  (bollsId = Bolls.life book number 1-66)
// ════════════════════════════════════════════════════════════
const BOOKS = [
  // ── PENTATEUCO ──────────────────────────────────────────
  { id:'genesis',      name:'Génesis',        subtitle:'En el principio',                  chapters:50,  xp:120, emoji:'🌱', section:'pentateuco',  testament:'at', bollsId:1,
    item:{ emoji:'🍎', name:'Fruto Prohibido', desc:'El fruto del árbol del conocimiento. Recuerda el origen de todo.' },
    achievement:{ title:'En el Principio', desc:'Leíste la historia de la creación, la caída y los patriarcas.' },
    charPrimary:  { name:'Adán',    role:'Los Primeros Seres Humanos',   emoji:'👫', reason:'El origen de toda la humanidad.' },
    charSecondary:{ name:'Melquisedec',   role:'El Sacerdote Eterno',          emoji:'🧙', reason:'Figura mística sin genealogía, prefiguración de Cristo.' } },

  { id:'exodo',        name:'Éxodo',          subtitle:'El Dios que libera',               chapters:40,  xp:100, emoji:'🔥', section:'pentateuco',  testament:'at', bollsId:2,
    item:{ emoji:'🪨', name:'Las Tablas de Piedra', desc:'Los Diez Mandamientos entregados en el Sinaí.' },
    achievement:{ title:'El Gran Éxodo', desc:'Cruzaste el Mar Rojo junto al pueblo de Dios.' },
    charPrimary:  { name:'Moisés',       role:'El Libertador',                emoji:'👴', reason:'Conductor del pueblo, mediador entre Dios e Israel.' },
    charSecondary:{ name:'Bezaleel',     role:'Artesano del Tabernáculo',     emoji:'🔨', reason:'Ungido para construir el lugar sagrado — maestro del inventario.' } },

  { id:'levitico',     name:'Levítico',       subtitle:'La santidad de Dios',              chapters:27,  xp:80,  emoji:'🕯️', section:'pentateuco',  testament:'at', bollsId:3,
    item:{ emoji:'🕯️', name:'Candelabro (Menorá)', desc:'Símbolo de la santidad divina y la presencia de Dios.' },
    achievement:{ title:'Santo Como Él', desc:'Completaste el libro de los sacrificios y la ley de pureza.' },
    charPrimary:  { name:'Aarón',        role:'El Sumo Sacerdote',            emoji:'⚜️', reason:'Primer sumo sacerdote, mediador del pueblo ante Dios.' },
    charSecondary:{ name:'Finees',       role:'El Celoso de la Santidad',     emoji:'⚡', reason:'Representa el celo extremo por la santidad de la ley.' } },

  { id:'numeros',      name:'Números',        subtitle:'El desierto',                      chapters:36,  xp:90,  emoji:'🏕️', section:'pentateuco',  testament:'at', bollsId:4,
    item:{ emoji:'🧭', name:'Brújula del Desierto', desc:'Guía a quien vaga cuarenta años buscando la promesa.' },
    achievement:{ title:'Cuarenta Años', desc:'Caminaste el desierto con Israel y aprendiste de su queja y su fe.' },
    charPrimary:  { name:'Caleb',        role:'El Creyente Incansable',       emoji:'🦁', reason:'Uno de los dos que creyeron en la conquista contra todo pronóstico.' },
    charSecondary:{ name:'Josué',        role:'El Sucesor Elegido',           emoji:'⚔️', reason:'El otro creyente, futuro líder de la conquista.' } },

  { id:'deuteronomio', name:'Deuteronomio',   subtitle:'El último sermón',                 chapters:34,  xp:90,  emoji:'📜', section:'pentateuco',  testament:'at', bollsId:5,
    item:{ emoji:'📜', name:'Pergamino de Moisés', desc:'El testamento final antes de ver la tierra prometida.' },
    achievement:{ title:'El Último Sermón', desc:'Escuchaste las palabras finales de Moisés al pueblo de Israel.' },
    charPrimary:  { name:'El Anciano de Israel', role:'La Voz de la Tradición',  emoji:'🧓', reason:'Representa la repetición de la ley y la transmisión de la fe.' },
    charSecondary:{ name:'Moisés Gobernante',    role:'El Líder que Cede el Mando', emoji:'👑', reason:'La preparación para la muerte del líder y la continuidad del pueblo.' } },

  // ── HISTÓRICOS ──────────────────────────────────────────
  { id:'josue',        name:'Josué',          subtitle:'La tierra prometida',              chapters:24,  xp:80,  emoji:'⚔️', section:'historicos',  testament:'at', bollsId:6,
    item:{ emoji:'🪨', name:'Piedra del Jordán', desc:'Una de las doce piedras sacadas del Jordán como memorial eterno.' },
    achievement:{ title:'Sé Fuerte y Valiente', desc:'Conquistaste la tierra prometida junto a Josué.' },
    charPrimary:  { name:'Josué',        role:'El Conquistador Fiel',         emoji:'⚔️', reason:'Líder de la conquista, modelo de obediencia.' },
    charSecondary:{ name:'Rahab',        role:'La Fe en el Hilo Escarlata',   emoji:'🔴', reason:'Extranjera cuya fe permitió la entrada del pueblo a Jericó.' } },

  { id:'jueces',       name:'Jueces',         subtitle:'El ciclo de la caída',             chapters:21,  xp:75,  emoji:'🗡️', section:'historicos',  testament:'at', bollsId:7,
    item:{ emoji:'🦁', name:'Quijada de Asno', desc:'El arma con la que Sansón venció a mil filisteos.' },
    achievement:{ title:'El Ciclo Roto', desc:'Viste el patrón de apostasía, opresión y rescate de Israel.' },
    charPrimary:  { name:'Gedeón',       role:'El Guerrero Inseguro',         emoji:'🏺', reason:'Elegido en su debilidad para vencer con solo 300 hombres.' },
    charSecondary:{ name:'Débora',       role:'La Jueza y Profetisa',         emoji:'🌿', reason:'Lideró ejércitos y gobernó Israel con sabiduría divina.' } },

  { id:'rut',          name:'Rut',            subtitle:'Fidelidad y redención',            chapters:4,   xp:40,  emoji:'🌾', section:'historicos',  testament:'at', bollsId:8,
    item:{ emoji:'🌾', name:'Gavilla de Rut', desc:'El grano recogido en el campo de Booz — símbolo de gracia inmerecida.' },
    achievement:{ title:'Donde Tú Vayas', desc:'Acompañaste a Rut en su fidelidad extraordinaria.' },
    charPrimary:  { name:'Rut',          role:'La Leal de Moab',              emoji:'🌾', reason:'Ancestro de la línea real, símbolo de lealtad que va más allá del deber.' },
    charSecondary:{ name:'Booz',         role:'El Redentor',                  emoji:'⚖️', reason:'El redentor-kinsman, tipo de Cristo que restaura lo perdido.' } },

  { id:'samuel1',      name:'1 Samuel',       subtitle:'El rey del pueblo',                chapters:31,  xp:90,  emoji:'👑', section:'historicos',  testament:'at', bollsId:9,
    item:{ emoji:'🪃', name:'Honda de David', desc:'La honda con la que un pastor venció al gigante Goliat.' },
    achievement:{ title:'Un Corazón para Dios', desc:'Viste nacer el reino y a David el ungido.' },
    charPrimary:  { name:'Samuel',       role:'El Hacedor de Reyes',          emoji:'📯', reason:'Profeta y juez que ungió a los dos primeros reyes de Israel.' },
    charSecondary:{ name:'David Joven',  role:'El Pastor Guerrero',           emoji:'🎵', reason:'El muchacho que venció gigantes y escribía salmos.' } },

  { id:'samuel2',      name:'2 Samuel',       subtitle:'El rey según Dios',                chapters:24,  xp:85,  emoji:'🏰', section:'historicos',  testament:'at', bollsId:10,
    item:{ emoji:'🏹', name:'Arco de David', desc:'El arco del rey guerrero, poeta y hombre según el corazón de Dios.' },
    achievement:{ title:'El Trono de David', desc:'Viste la gloria y la caída del rey más amado de Israel.' },
    charPrimary:  { name:'Samuel',       role:'El Hacedor de Reyes',          emoji:'📯', reason:'Continúa el arco narrativo iniciado en 1 Samuel.' },
    charSecondary:{ name:'David Joven',  role:'El Pastor Guerrero',           emoji:'🎵', reason:'Su reinado completo y sus fallos más humanos.' } },

  { id:'reyes1',       name:'1 Reyes',        subtitle:'La sabiduría y la división',       chapters:22,  xp:80,  emoji:'💎', section:'historicos',  testament:'at', bollsId:11,
    item:{ emoji:'💎', name:'Trono de Salomón', desc:'Símbolo de la cima de la sabiduría y la gloria de Israel.' },
    achievement:{ title:'Más Sabio que Todos', desc:'Viste el templo construido y el reino dividido.' },
    charPrimary:  { name:'Elías',        role:'El Profeta de Fuego',          emoji:'🔥', reason:'El profeta que confrontó al mal con poder sobrenatural.' },
    charSecondary:{ name:'Salomón',      role:'La Sabiduría y Sus Consecuencias', emoji:'💡', reason:'La sabiduría máxima y el costo del corazón dividido.' } },

  { id:'reyes2',       name:'2 Reyes',        subtitle:'El exilio',                        chapters:25,  xp:80,  emoji:'🔥', section:'historicos',  testament:'at', bollsId:12,
    item:{ emoji:'🔥', name:'Manto de Elías', desc:'El manto que cayó sobre Eliseo al ascender el profeta en fuego.' },
    achievement:{ title:'La Caída del Reino', desc:'Viste la destrucción de Samaria y Jerusalén.' },
    charPrimary:  { name:'Elías',        role:'El Profeta de Fuego',          emoji:'🔥', reason:'El ascenso en fuego de Elías, punto culminante del ciclo profético.' },
    charSecondary:{ name:'Salomón',      role:'La Sabiduría y Sus Consecuencias', emoji:'💡', reason:'La caída final del reino como consecuencia del alejamiento de Dios.' } },

  { id:'cronicas1',    name:'1 Crónicas',     subtitle:'El linaje de David',               chapters:29,  xp:70,  emoji:'📋', section:'historicos',  testament:'at', bollsId:13,
    item:{ emoji:'🎺', name:'Trompeta del Templo', desc:'La trompeta de la adoración en el templo de Dios.' },
    achievement:{ title:'El Linaje Real', desc:'Recorriste la genealogía y la historia del reinado de David.' },
    charPrimary:  { name:'Esdras el Escriba', role:'El Guardián de la Ley',   emoji:'📚', reason:'El escriba que registró la historia fiel de Israel.' },
    charSecondary:{ name:'Josafat',      role:'El Rey de la Alabanza',        emoji:'🎶', reason:'El rey que venció mediante la adoración en lugar de la batalla.' } },

  { id:'cronicas2',    name:'2 Crónicas',     subtitle:'La gloria y la ruina',             chapters:36,  xp:75,  emoji:'🏛️', section:'historicos',  testament:'at', bollsId:14,
    item:{ emoji:'🏛️', name:'Columna del Templo', desc:'Un fragmento del gran templo antes de su destrucción.' },
    achievement:{ title:'Gloria y Cenizas', desc:'Viste la historia del templo desde su gloria hasta su ruina.' },
    charPrimary:  { name:'Esdras el Escriba', role:'El Guardián de la Ley',   emoji:'📚', reason:'Continúa el registro histórico del pueblo de Dios.' },
    charSecondary:{ name:'Josafat',      role:'El Rey de la Alabanza',        emoji:'🎶', reason:'Modelo de liderazgo espiritual en tiempos de crisis.' } },

  { id:'esdras',       name:'Esdras',         subtitle:'El regreso',                       chapters:10,  xp:55,  emoji:'🔨', section:'historicos',  testament:'at', bollsId:15,
    item:{ emoji:'🔨', name:'Martillo del Restaurador', desc:'El pueblo reconstruye lo que fue destruido.' },
    achievement:{ title:'El Gran Regreso', desc:'Regresaste del exilio y reconstruiste el altar.' },
    charPrimary:  { name:'Nehemías',     role:'El Constructor de Muros',      emoji:'🧱', reason:'El gran restaurador que lideró la reconstrucción.' },
    charSecondary:{ name:'Zorobabel',    role:'El Reconstructor del Templo',  emoji:'🏗️', reason:'El príncipe que lideró el primer retorno del exilio.' } },

  { id:'nehemias',     name:'Nehemías',       subtitle:'Los muros restaurados',            chapters:13,  xp:60,  emoji:'🧱', section:'historicos',  testament:'at', bollsId:16,
    item:{ emoji:'🧱', name:'Piedra del Muro', desc:'Una piedra del muro de Jerusalén reconstruido en 52 días.' },
    achievement:{ title:'El Muro en 52 Días', desc:'Reconstruiste los muros de Jerusalén con Nehemías.' },
    charPrimary:  { name:'Nehemías',     role:'El Constructor de Muros',      emoji:'🧱', reason:'Lideró la reconstrucción y la reforma espiritual de Israel.' },
    charSecondary:{ name:'Zorobabel',    role:'El Reconstructor del Templo',  emoji:'🏗️', reason:'Símbolo de la perseverancia frente a la oposición.' } },

  { id:'ester',        name:'Ester',          subtitle:'Para este momento',                chapters:10,  xp:55,  emoji:'👸', section:'historicos',  testament:'at', bollsId:17,
    item:{ emoji:'👑', name:'Corona de Ester', desc:'La corona de una reina que salvó a su pueblo con valentía.' },
    achievement:{ title:'Para Este Momento', desc:'Acompañaste a Ester en su acto de valentía que salvó a Israel.' },
    charPrimary:  { name:'Ester',        role:'La Reina Valiente',            emoji:'👸', reason:'La reina que arriesgó su vida para salvar a su pueblo.' },
    charSecondary:{ name:'Mardoqueo',    role:'El Estratega Fiel',            emoji:'🎭', reason:'El que no se doblegó ante el mal y movió las piezas del rescate.' } },

  // ── POÉTICOS ────────────────────────────────────────────
  { id:'job',          name:'Job',            subtitle:'El dolor y la soberanía',          chapters:42,  xp:95,  emoji:'🌪️', section:'poeticos',    testament:'at', bollsId:18,
    item:{ emoji:'⚖️', name:'Balanza de Job', desc:'Símbolo del hombre justo que pregunta a Dios en el dolor.' },
    achievement:{ title:'¿Dónde Estabas Tú?', desc:'Sostuviste el peso del sufrimiento y escuchaste la voz de Dios.' },
    charPrimary:  { name:'Job',          role:'El Sufriente Justo',           emoji:'🌪️', reason:'El hombre que sobrevivió el boss final del dolor.' },
    charSecondary:{ name:'Eliú',         role:'El Defensor de la Justicia',   emoji:'⚡', reason:'El joven que defendió la justicia de Dios con palabras más sabias.' } },

  { id:'salmos',       name:'Salmos',         subtitle:'El corazón que ora',               chapters:150, xp:180, emoji:'🎵', section:'poeticos',    testament:'at', bollsId:19,
    item:{ emoji:'🪕', name:'Arpa de David', desc:'El instrumento del rey poeta que expresó toda emoción humana ante Dios.' },
    achievement:{ title:'Alaba Alma Mía', desc:'Recorriste los 150 salmos: el libro de oración de la humanidad.' },
    charPrimary:  { name:'David el Salmista', role:'El Poeta del Corazón',   emoji:'🎵', reason:'El rey que expresó toda emoción ante Dios con música.' },
    charSecondary:{ name:'Asaf',         role:'El Músico del Templo',         emoji:'🎶', reason:'El director musical que escribió 12 salmos de profundidad litúrgica.' } },

  { id:'proverbios',   name:'Proverbios',     subtitle:'Sabiduría práctica',               chapters:31,  xp:85,  emoji:'💡', section:'poeticos',    testament:'at', bollsId:20,
    item:{ emoji:'🕊️', name:'Paloma de la Sabiduría', desc:'La sabiduría personificada que clama en las plazas.' },
    achievement:{ title:'El Principio de Todo', desc:'Interiorizaste 31 días de sabiduría para vivir.' },
    charPrimary:  { name:'Salomón el Sabio', role:'El Rey Filósofo',          emoji:'💎', reason:'La búsqueda del sentido de la vida y sus consecuencias.' },
    charSecondary:{ name:'Agur',         role:'El Humilde ante el Conocimiento', emoji:'📿', reason:'El sabio que reconoció los límites del entendimiento humano.' } },

  { id:'eclesiastes',  name:'Eclesiastés',    subtitle:'Vanidad de vanidades',             chapters:12,  xp:60,  emoji:'🌬️', section:'poeticos',    testament:'at', bollsId:21,
    item:{ emoji:'🌀', name:'Espiral del Predicador', desc:'Símbolo del hombre que lo tuvo todo y descubrió que solo Dios llena.' },
    achievement:{ title:'Vanidad de Vanidades', desc:'Reflexionaste sobre el sentido de la vida con el Predicador.' },
    charPrimary:  { name:'Salomón el Sabio', role:'El Rey Filósofo',          emoji:'💎', reason:'El predicador que exploró los límites del conocimiento y el placer.' },
    charSecondary:{ name:'Agur',         role:'El Humilde ante el Conocimiento', emoji:'📿', reason:'La humildad como respuesta al vacío del saber humano.' } },

  { id:'cantares',     name:'Cantares',       subtitle:'El amor sagrado',                  chapters:8,   xp:50,  emoji:'🌹', section:'poeticos',    testament:'at', bollsId:22,
    item:{ emoji:'🌹', name:'Rosa de Sarón', desc:'La flor del amor sagrado, alegoría de la relación Dios-humanidad.' },
    achievement:{ title:'La Rosa de Sarón', desc:'Leíste el poema del amor más hermoso de la Escritura.' },
    charPrimary:  { name:'La Sulamita',  role:'La Amada',                     emoji:'💃', reason:'Representa el amor puro y la alegoría de la relación Dios-Hombre.' },
    charSecondary:{ name:'El Amado',     role:'El Buscador del Alma',         emoji:'🌹', reason:'El esposo que busca, ama y restaura — tipo de Cristo.' } },

  // ── PROFETAS MAYORES ────────────────────────────────────
  { id:'isaias',       name:'Isaías',         subtitle:'El evangelio antes del evangelio', chapters:66,  xp:140, emoji:'🦅', section:'mayores',     testament:'at', bollsId:23,
    item:{ emoji:'🪶', name:'Pluma de Isaías', desc:'La pluma del profeta que vio a Cristo 700 años antes de la cruz.' },
    achievement:{ title:'El Quinto Evangelio', desc:'Leíste las profecías de Isaías que anunciaron a Jesús.' },
    charPrimary:  { name:'Isaías',       role:'El Profeta de las Visiones',   emoji:'🦅', reason:'El profeta de las visiones majestuosas y la prefiguración de Cristo.' },
    charSecondary:{ name:'El Siervo Sufriente', role:'La Profecía Encarnada', emoji:'👤', reason:'La figura mesiánica que anuncia al Cristo crucificado.' } },

  { id:'jeremias',     name:'Jeremías',       subtitle:'El profeta llorón',                chapters:52,  xp:120, emoji:'😢', section:'mayores',     testament:'at', bollsId:24,
    item:{ emoji:'🏺', name:'Vasija del Alfarero', desc:'La vasija que Dios moldea según su voluntad, aun cuando se rompe.' },
    achievement:{ title:'El Profeta Llorón', desc:'Acompañaste a Jeremías en su dolor y su fidelidad.' },
    charPrimary:  { name:'Jeremías',     role:'El Profeta que Lloró',         emoji:'😢', reason:'El profeta que lloró por su nación y anunció la nueva alianza.' },
    charSecondary:{ name:'Baruc',        role:'El Escriba Fiel',              emoji:'✍️', reason:'El fiel escriba y amigo de Jeremías que preservó sus palabras.' } },

  { id:'lamentaciones',name:'Lamentaciones',  subtitle:'El llanto por Jerusalén',          chapters:5,   xp:45,  emoji:'💧', section:'mayores',     testament:'at', bollsId:25,
    item:{ emoji:'💧', name:'Lágrima de Sión', desc:'El llanto de Jeremías sobre las ruinas de la ciudad santa.' },
    achievement:{ title:'Sobre las Ruinas', desc:'Lloraste con Jeremías sobre la caída de Jerusalén.' },
    charPrimary:  { name:'Jeremías',     role:'El Profeta que Lloró',         emoji:'😢', reason:'El lamentador de Sión que expresó el dolor colectivo de Israel.' },
    charSecondary:{ name:'Baruc',        role:'El Escriba Fiel',              emoji:'✍️', reason:'El compañero que acompañó al profeta en sus horas más oscuras.' } },

  { id:'ezequiel',     name:'Ezequiel',       subtitle:'Las visiones de Dios',             chapters:48,  xp:115, emoji:'👁️', section:'mayores',     testament:'at', bollsId:26,
    item:{ emoji:'🌊', name:'Agua del Templo', desc:'El río que fluye del templo de Dios y sana todo lo que toca.' },
    achievement:{ title:'El Valle de los Huesos', desc:'Viste los huesos secos vivir y el templo eterno descender.' },
    charPrimary:  { name:'Ezequiel',     role:'El Profeta Visionario',        emoji:'👁️', reason:'Famoso por sus visiones psicodélicas — muy estilo RPG visual.' },
    charSecondary:{ name:'El Querubín',  role:'El Guardián Celestial',        emoji:'🔥', reason:'Las criaturas celestiales que rodean el trono de Dios.' } },

  { id:'daniel',       name:'Daniel',         subtitle:'Fe en el exilio',                  chapters:12,  xp:70,  emoji:'🦁', section:'mayores',     testament:'at', bollsId:27,
    item:{ emoji:'🗿', name:'Roca que Rueda', desc:'La roca no hecha por manos humanas que destruye todos los imperios.' },
    achievement:{ title:'En el Foso de los Leones', desc:'Mantuviste la fe con Daniel en medio del exilio.' },
    charPrimary:  { name:'Daniel',       role:'El Intérprete de Sueños',      emoji:'🦁', reason:'El intérprete de sueños que mantuvo la fe en el corazón del imperio.' },
    charSecondary:{ name:'Abednego',     role:'El Que Sobrevivió al Fuego',  emoji:'🔥', reason:'Junto a sus compañeros, sobrevivieron el horno por su fe.' } },

  // ── PROFETAS MENORES ────────────────────────────────────
  { id:'oseas',        name:'Oseas',          subtitle:'El amor que no rinde',             chapters:14,  xp:55,  emoji:'💍', section:'menores',     testament:'at', bollsId:28,
    item:{ emoji:'💍', name:'Anillo del Pacto', desc:'El anillo de Oseas — símbolo del amor fiel de Dios a un pueblo infiel.' },
    achievement:{ title:'Amor Más Allá del Dolor', desc:'Viste el amor de Dios a través del matrimonio de Oseas.' },
    charPrimary:  { name:'Jonás',        role:'La Misión Forzada',            emoji:'🐋', reason:'Representa la misericordia de Dios más allá de fronteras.' },
    charSecondary:{ name:'Habacuc',      role:'El que Cuestiona desde la Torre', emoji:'🗼', reason:'El profeta que cuestiona a Dios y aprende a confiar en la oscuridad.' } },

  { id:'joel',         name:'Joel',           subtitle:'El día del Señor',                 chapters:3,   xp:35,  emoji:'🌿', section:'menores',     testament:'at', bollsId:29,
    item:{ emoji:'🌧️', name:'Lluvia Tardía', desc:'La lluvia prometida del Espíritu derramado sobre toda carne.' },
    achievement:{ title:'Derramaré Mi Espíritu', desc:'Leíste la promesa del Espíritu que se cumplió en Pentecostés.' },
    charPrimary:  { name:'Jonás',        role:'La Misión Forzada',            emoji:'🐋', reason:'Profeta de la soberanía divina sobre naciones.' },
    charSecondary:{ name:'Habacuc',      role:'El que Cuestiona desde la Torre', emoji:'🗼', reason:'El profeta que ve el juicio y busca entender a Dios.' } },

  { id:'amos',         name:'Amós',           subtitle:'La justicia social',               chapters:9,   xp:45,  emoji:'⚖️', section:'menores',     testament:'at', bollsId:30,
    item:{ emoji:'⚖️', name:'Plomada de Amós', desc:'La plomada con la que Dios mide la justicia de su pueblo.' },
    achievement:{ title:'El Rugido del León', desc:'Escuchaste el llamado a la justicia del pastor-profeta Amós.' },
    charPrimary:  { name:'Jonás',        role:'La Misión Forzada',            emoji:'🐋', reason:'Profeta llamado a hablar verdad al poder.' },
    charSecondary:{ name:'Habacuc',      role:'El que Cuestiona desde la Torre', emoji:'🗼', reason:'El que espera pacientemente la justicia de Dios.' } },

  { id:'abdias',       name:'Abdías',         subtitle:'El juicio de Edom',                chapters:1,   xp:20,  emoji:'🦅', section:'menores',     testament:'at', bollsId:31,
    item:{ emoji:'🏔️', name:'Piedra de Edom', desc:'Una piedra del monte Seír, donde el orgullo encontró su juicio.' },
    achievement:{ title:'El Libro Más Breve del AT', desc:'Leíste el libro más corto del Antiguo Testamento.' },
    charPrimary:  { name:'Jonás',        role:'La Misión Forzada',            emoji:'🐋', reason:'Profetas menores compartidos por la unidad narrativa del grupo.' },
    charSecondary:{ name:'Habacuc',      role:'El que Cuestiona desde la Torre', emoji:'🗼', reason:'La soberanía de Dios sobre las naciones.' } },

  { id:'jonas',        name:'Jonás',          subtitle:'La misericordia de Dios',          chapters:4,   xp:40,  emoji:'🐋', section:'menores',     testament:'at', bollsId:32,
    item:{ emoji:'🐋', name:'Escama del Gran Pez', desc:'Del pez que salvó a Jonás — prefiguración de la resurrección.' },
    achievement:{ title:'En el Vientre del Pez', desc:'Viste la gracia de Dios alcanzar incluso a la ciudad enemiga.' },
    charPrimary:  { name:'Jonás',        role:'La Misión Forzada',            emoji:'🐋', reason:'El profeta que huyó de Dios y fue alcanzado por su gracia.' },
    charSecondary:{ name:'Habacuc',      role:'El que Cuestiona desde la Torre', emoji:'🗼', reason:'La misericordia de Dios más allá de todo límite humano.' } },

  { id:'miqueas',      name:'Miqueas',        subtitle:'Justicia, misericordia y humildad', chapters:7,  xp:45,  emoji:'🌄', section:'menores',     testament:'at', bollsId:33,
    item:{ emoji:'🌄', name:'Piedra de Belén', desc:'Una piedra de la ciudad donde el Mesías había de nacer.' },
    achievement:{ title:'Actuar con Justicia', desc:'Aprendiste a obrar con justicia, amar la misericordia y humillarte.' },
    charPrimary:  { name:'Jonás',        role:'La Misión Forzada',            emoji:'🐋', reason:'Profeta llamado a denunciar la injusticia.' },
    charSecondary:{ name:'Habacuc',      role:'El que Cuestiona desde la Torre', emoji:'🗼', reason:'La esperanza en la restauración futura.' } },

  { id:'nahum',        name:'Nahúm',          subtitle:'El juicio de Nínive',              chapters:3,   xp:30,  emoji:'⚡', section:'menores',     testament:'at', bollsId:34,
    item:{ emoji:'⚡', name:'Rayo del Juicio', desc:'El rayo de la justicia divina que cayó sobre Nínive la grande.' },
    achievement:{ title:'Nínive Destruida', desc:'Viste la conclusión del arco narrativo que comenzó con Jonás.' },
    charPrimary:  { name:'Jonás',        role:'La Misión Forzada',            emoji:'🐋', reason:'El arco Jonás-Nahúm completa la historia de Nínive.' },
    charSecondary:{ name:'Habacuc',      role:'El que Cuestiona desde la Torre', emoji:'🗼', reason:'El juicio final como respuesta a la injusticia.' } },

  { id:'habacuc',      name:'Habacuc',        subtitle:'El justo por la fe',               chapters:3,   xp:35,  emoji:'🗼', section:'menores',     testament:'at', bollsId:35,
    item:{ emoji:'🗼', name:'Torre de Vigía', desc:'La torre donde Habacuc esperó la respuesta de Dios.' },
    achievement:{ title:'El Justo Vivirá por Fe', desc:'Aprendiste a confiar en Dios cuando el mundo no tiene sentido.' },
    charPrimary:  { name:'Jonás',        role:'La Misión Forzada',            emoji:'🐋', reason:'Profeta que vivió entre la queja y la confianza.' },
    charSecondary:{ name:'Habacuc',      role:'El que Cuestiona desde la Torre', emoji:'🗼', reason:'El modelo del creyente honesto que espera la respuesta divina.' } },

  { id:'sofonias',     name:'Sofonías',       subtitle:'El remanente fiel',                chapters:3,   xp:30,  emoji:'🌅', section:'menores',     testament:'at', bollsId:36,
    item:{ emoji:'🌅', name:'Alba del Remanente', desc:'La promesa de un amanecer para el pequeño remanente fiel.' },
    achievement:{ title:'El Pequeño Remanente', desc:'Viste la promesa de restauración para los humildes de corazón.' },
    charPrimary:  { name:'Jonás',        role:'La Misión Forzada',            emoji:'🐋', reason:'Profetas del exilio y la restauración.' },
    charSecondary:{ name:'Habacuc',      role:'El que Cuestiona desde la Torre', emoji:'🗼', reason:'La esperanza para el remanente que permanece fiel.' } },

  { id:'hageo',        name:'Hageo',          subtitle:'Reconstruye el templo',            chapters:2,   xp:25,  emoji:'🏗️', section:'menores',     testament:'at', bollsId:37,
    item:{ emoji:'🏗️', name:'Andamio de Hageo', desc:'Símbolo de la reconstrucción del templo y la vida espiritual.' },
    achievement:{ title:'Considera Tu Camino', desc:'Escuchaste el llamado de Hageo a priorizar la casa de Dios.' },
    charPrimary:  { name:'Jonás',        role:'La Misión Forzada',            emoji:'🐋', reason:'Profeta del período post-exílico.' },
    charSecondary:{ name:'Habacuc',      role:'El que Cuestiona desde la Torre', emoji:'🗼', reason:'El llamado a reconstruir lo que fue destruido.' } },

  { id:'zacarias',     name:'Zacarías',       subtitle:'El profeta mesiánico',             chapters:14,  xp:60,  emoji:'🕊️', section:'menores',     testament:'at', bollsId:38,
    item:{ emoji:'🐴', name:'Caballo Blanco', desc:'El jinete del caballo blanco que Zacarías vio en visión profética.' },
    achievement:{ title:'El Rey que Viene', desc:'Viste las visiones de Zacarías que apuntan directamente a Cristo.' },
    charPrimary:  { name:'Jonás',        role:'La Misión Forzada',            emoji:'🐋', reason:'Profeta del retorno y la esperanza mesiánica.' },
    charSecondary:{ name:'Habacuc',      role:'El que Cuestiona desde la Torre', emoji:'🗼', reason:'Las visiones del fin apuntan al Cristo que viene.' } },

  { id:'malaquias',    name:'Malaquías',      subtitle:'El último profeta',                chapters:4,   xp:40,  emoji:'☀️', section:'menores',     testament:'at', bollsId:39,
    item:{ emoji:'☀️', name:'Sol de Justicia', desc:'El sol que sale con sanidad en sus alas — última promesa del AT.' },
    achievement:{ title:'El Último Profeta', desc:'Completaste el Antiguo Testamento. 400 años de silencio comienzan.' },
    charPrimary:  { name:'Jonás',        role:'La Misión Forzada',            emoji:'🐋', reason:'El último mensajero antes del silencio de Dios.' },
    charSecondary:{ name:'Habacuc',      role:'El que Cuestiona desde la Torre', emoji:'🗼', reason:'La espera del Elías que ha de venir — Juan el Bautista.' } },

  // ── EVANGELIOS ──────────────────────────────────────────
  { id:'mateo',        name:'Mateo',          subtitle:'El Rey Mesías',                    chapters:28,  xp:100, emoji:'👑', section:'evangelios',  testament:'nt', bollsId:40,
    item:{ emoji:'⭐', name:'Estrella de Belén', desc:'La estrella que guió a los magos al Rey de reyes.' },
    achievement:{ title:'El Rey de los Judíos', desc:'Leíste el evangelio que conecta el AT con el NT.' },
    charPrimary:  { name:'Mateo el Cobrador', role:'El Discípulo Inesperado', emoji:'💰', reason:'El recaudador que lo dejó todo para seguir al Rey.' },
    charSecondary:{ name:'Los Magos de Oriente', role:'Los Primeros Buscadores', emoji:'⭐', reason:'Los sabios que reconocieron al Rey mucho antes que su propio pueblo.' } },

  { id:'marcos',       name:'Marcos',         subtitle:'El siervo que actúa',              chapters:16,  xp:70,  emoji:'⚡', section:'evangelios',  testament:'nt', bollsId:41,
    item:{ emoji:'🐂', name:'Yugo del Siervo', desc:'El yugo del Hijo del Hombre que vino a servir, no a ser servido.' },
    achievement:{ title:'Inmediatamente', desc:'Corriste con Marcos a través de la vida de Jesús en plena acción.' },
    charPrimary:  { name:'El Joven Marcos',  role:'El Evangelista de Acción',  emoji:'⚡', reason:'El autor del evangelio más rápido y de acción.' },
    charSecondary:{ name:'El Centurión',     role:'El Romano que Creyó',       emoji:'🏛️', reason:'El romano que reconoció al Hijo de Dios al pie de la cruz.' } },

  { id:'lucas',        name:'Lucas',          subtitle:'El Hijo del Hombre',               chapters:24,  xp:90,  emoji:'🌿', section:'evangelios',  testament:'nt', bollsId:42,
    item:{ emoji:'🕊️', name:'Paloma del Jordán', desc:'La paloma que descendió sobre Jesús en su bautismo.' },
    achievement:{ title:'Lo Perdido Fue Hallado', desc:'Leíste el evangelio más completo de la vida de Jesús.' },
    charPrimary:  { name:'Lucas el Médico',  role:'El Investigador Detallista', emoji:'🩺', reason:'El médico historiador que entrevistó testigos oculares.' },
    charSecondary:{ name:'Zaqueo',           role:'El Transformado por Cristo', emoji:'🌳', reason:'El hombre que cambió completamente tras un encuentro con Jesús.' } },

  { id:'juan',         name:'Juan',           subtitle:'El Verbo que se hizo carne',       chapters:21,  xp:90,  emoji:'💡', section:'evangelios',  testament:'nt', bollsId:43,
    item:{ emoji:'🌊', name:'Agua Viva', desc:'El agua que Jesús prometió a la mujer junto al pozo — vida eterna.' },
    achievement:{ title:'En el Principio Era el Verbo', desc:'Contemplaste la divinidad de Cristo con el apóstol amado.' },
    charPrimary:  { name:'Juan el Amado',    role:'El Discípulo del Amor',    emoji:'❤️', reason:'El discípulo que entendió el amor como núcleo del evangelio.' },
    charSecondary:{ name:'Lázaro',           role:'El que Volvió de la Muerte', emoji:'🪦', reason:'El amigo de Jesús que experimentó la resurrección en carne propia.' } },

  // ── HISTORIA NT ─────────────────────────────────────────
  { id:'hechos',       name:'Hechos',         subtitle:'El nacimiento de la iglesia',      chapters:28,  xp:95,  emoji:'🔥', section:'historia_nt', testament:'nt', bollsId:44,
    item:{ emoji:'🔥', name:'Lengua de Fuego', desc:'El fuego de Pentecostés que dio vida a la iglesia.' },
    achievement:{ title:'Recibiréis Poder', desc:'Viste el Espíritu Santo moverse desde Jerusalén hasta Roma.' },
    charPrimary:  { name:'Pablo',            role:'El Perseguidor Convertido', emoji:'⚔️', reason:'El apóstol de los gentiles que cambió el mundo con sus viajes.' },
    charSecondary:{ name:'Esteban',          role:'El Primer Mártir',          emoji:'💎', reason:'El primero en dar la vida por su fe en el Cristo resucitado.' } },

  // ── PABLO ────────────────────────────────────────────────
  { id:'romanos',      name:'Romanos',        subtitle:'El evangelio completo',            chapters:16,  xp:80,  emoji:'⚖️', section:'pablo',       testament:'nt', bollsId:45,
    item:{ emoji:'⚖️', name:'Escudo de la Justicia', desc:'La justicia de Dios que se revela de fe en fe.' },
    achievement:{ title:'Justificados por Fe', desc:'Comprendiste el evangelio más completo explicado por Pablo.' },
    charPrimary:  { name:'Timoteo',          role:'El Discípulo Fiel',         emoji:'📜', reason:'El joven pastor que recibió las cartas más personales de Pablo.' },
    charSecondary:{ name:'Tito',             role:'El Líder en las Naciones',  emoji:'🏛️', reason:'El compañero de Pablo que llevó el evangelio a Creta.' } },

  { id:'corintios1',   name:'1 Corintios',    subtitle:'La iglesia y sus dones',           chapters:16,  xp:70,  emoji:'💌', section:'pablo',       testament:'nt', bollsId:46,
    item:{ emoji:'💌', name:'Carta del Amor', desc:'El himno al amor del capítulo 13 — la cumbre de la ética cristiana.' },
    achievement:{ title:'El Amor Más Grande', desc:'Aprendiste a edificar una iglesia centrada en el amor.' },
    charPrimary:  { name:'Timoteo',          role:'El Discípulo Fiel',         emoji:'📜', reason:'El mensajero enviado a corregir a la iglesia de Corinto.' },
    charSecondary:{ name:'Tito',             role:'El Líder en las Naciones',  emoji:'🏛️', reason:'El modelo de líder que enfrenta conflictos con gracia.' } },

  { id:'corintios2',   name:'2 Corintios',    subtitle:'La debilidad y la gracia',         chapters:13,  xp:60,  emoji:'💪', section:'pablo',       testament:'nt', bollsId:47,
    item:{ emoji:'💪', name:'Aguijón de Pablo', desc:'La debilidad que Pablo llevaba — donde Dios perfecciona su poder.' },
    achievement:{ title:'Mi Poder en la Debilidad', desc:'Viste la gracia de Dios brillar en los vasos de barro.' },
    charPrimary:  { name:'Timoteo',          role:'El Discípulo Fiel',         emoji:'📜', reason:'El portador de noticias entre Pablo y la iglesia conflictiva.' },
    charSecondary:{ name:'Tito',             role:'El Líder en las Naciones',  emoji:'🏛️', reason:'El restaurador de la relación rota entre Pablo y Corinto.' } },

  { id:'galatas',      name:'Gálatas',        subtitle:'Libertad en Cristo',               chapters:6,   xp:45,  emoji:'🔓', section:'pablo',       testament:'nt', bollsId:48,
    item:{ emoji:'🔓', name:'Cadena Rota', desc:'La cadena de la ley que Cristo rompió para darnos libertad.' },
    achievement:{ title:'Para Libertad Fuisteis Llamados', desc:'Comprendiste la libertad del evangelio frente a la ley.' },
    charPrimary:  { name:'Timoteo',          role:'El Discípulo Fiel',         emoji:'📜', reason:'El aprendiz que vivió la gracia del evangelio sin condiciones.' },
    charSecondary:{ name:'Tito',             role:'El Líder en las Naciones',  emoji:'🏛️', reason:'El gentil que no fue circuncidado — símbolo de la libertad cristiana.' } },

  { id:'efesios',      name:'Efesios',        subtitle:'La iglesia cuerpo de Cristo',      chapters:6,   xp:45,  emoji:'🛡️', section:'pablo',       testament:'nt', bollsId:49,
    item:{ emoji:'🛡️', name:'Armadura Completa', desc:'La armadura de Dios para estar firmes contra las asechanzas.' },
    achievement:{ title:'Más de lo que Pedimos', desc:'Fuiste elevado a los lugares celestiales en Cristo.' },
    charPrimary:  { name:'Timoteo',          role:'El Discípulo Fiel',         emoji:'📜', reason:'El pastor de Éfeso a quien Pablo encomendó la iglesia.' },
    charSecondary:{ name:'Tito',             role:'El Líder en las Naciones',  emoji:'🏛️', reason:'El modelo de líder que viste en las cartas pastorales.' } },

  { id:'filipenses',   name:'Filipenses',     subtitle:'El gozo en toda circunstancia',    chapters:4,   xp:38,  emoji:'😊', section:'pablo',       testament:'nt', bollsId:50,
    item:{ emoji:'🎁', name:'Ofrenda de Filipos', desc:'El regalo de la iglesia que llenó de gozo el corazón de Pablo.' },
    achievement:{ title:'Todo Lo Puedo en Cristo', desc:'Encontraste el secreto del contentamiento con Pablo.' },
    charPrimary:  { name:'Timoteo',          role:'El Discípulo Fiel',         emoji:'📜', reason:'El único compañero que Pablo pudo enviar de confianza.' },
    charSecondary:{ name:'Tito',             role:'El Líder en las Naciones',  emoji:'🏛️', reason:'El gozo como fruto del evangelio vivido en comunidad.' } },

  { id:'colosenses',   name:'Colosenses',     subtitle:'Cristo, todo y en todo',           chapters:4,   xp:38,  emoji:'✨', section:'pablo',       testament:'nt', bollsId:51,
    item:{ emoji:'✨', name:'Plenitud de Cristo', desc:'El Cristo que llena todas las cosas — cabeza de toda creación.' },
    achievement:{ title:'Todo en Todos', desc:'Viste la preeminencia absoluta de Cristo en Colosenses.' },
    charPrimary:  { name:'Timoteo',          role:'El Discípulo Fiel',         emoji:'📜', reason:'El colaborador que llevó el evangelio de la preeminencia de Cristo.' },
    charSecondary:{ name:'Tito',             role:'El Líder en las Naciones',  emoji:'🏛️', reason:'El líder que mantuvo a Cristo como centro frente a la herejía.' } },

  { id:'tesalonicenses1', name:'1 Tesalonicenses', subtitle:'La esperanza del regreso',  chapters:5,   xp:38,  emoji:'☁️', section:'pablo',       testament:'nt', bollsId:52,
    item:{ emoji:'🎺', name:'Trompeta Final', desc:'La trompeta que sonará al regreso de Cristo para su pueblo.' },
    achievement:{ title:'Siempre con el Señor', desc:'Recibiste la esperanza del regreso de Cristo.' },
    charPrimary:  { name:'Timoteo',          role:'El Discípulo Fiel',         emoji:'📜', reason:'El enviado a confirmar la fe de la joven iglesia de Tesalónica.' },
    charSecondary:{ name:'Tito',             role:'El Líder en las Naciones',  emoji:'🏛️', reason:'La esperanza escatológica como motor de la vida santa.' } },

  { id:'tesalonicenses2', name:'2 Tesalonicenses', subtitle:'Firmeza hasta el fin',      chapters:3,   xp:28,  emoji:'⏳', section:'pablo',       testament:'nt', bollsId:53,
    item:{ emoji:'⏳', name:'Reloj de Arena', desc:'El tiempo que queda — llamado a la firmeza y la esperanza.' },
    achievement:{ title:'Firmes hasta el Final', desc:'Fuiste instruido en la firmeza mientras esperas el día del Señor.' },
    charPrimary:  { name:'Timoteo',          role:'El Discípulo Fiel',         emoji:'📜', reason:'El mensajero de la instrucción para una iglesia confundida.' },
    charSecondary:{ name:'Tito',             role:'El Líder en las Naciones',  emoji:'🏛️', reason:'La firmeza doctrinal como respuesta a la confusión escatológica.' } },

  { id:'timoteo1',     name:'1 Timoteo',      subtitle:'Cómo ser un buen ministro',        chapters:6,   xp:40,  emoji:'📣', section:'pablo',       testament:'nt', bollsId:54,
    item:{ emoji:'📣', name:'Voz del Mentor', desc:'Las instrucciones del apóstol al joven pastor que lidera con fe.' },
    achievement:{ title:'Sé Ejemplo', desc:'Recibiste las instrucciones pastorales de Pablo a Timoteo.' },
    charPrimary:  { name:'Timoteo',          role:'El Discípulo Fiel',         emoji:'📜', reason:'El joven pastor destinatario de esta carta personal.' },
    charSecondary:{ name:'Tito',             role:'El Líder en las Naciones',  emoji:'🏛️', reason:'El modelo del líder que enfrenta el desafío con fe y carácter.' } },

  { id:'timoteo2',     name:'2 Timoteo',      subtitle:'Las últimas palabras de Pablo',    chapters:4,   xp:38,  emoji:'🏁', section:'pablo',       testament:'nt', bollsId:55,
    item:{ emoji:'🏁', name:'Corona del Corredor', desc:'La corona de justicia guardada para los que aman la venida de Cristo.' },
    achievement:{ title:'He Terminado la Carrera', desc:'Leíste las palabras finales de Pablo antes de su martirio.' },
    charPrimary:  { name:'Timoteo',          role:'El Discípulo Fiel',         emoji:'📜', reason:'El hijo en la fe que recibió el legado final de Pablo.' },
    charSecondary:{ name:'Tito',             role:'El Líder en las Naciones',  emoji:'🏛️', reason:'El último testigo del apóstol antes de su muerte.' } },

  { id:'tito',         name:'Tito',           subtitle:'Orden en la iglesia',              chapters:3,   xp:28,  emoji:'🏛️', section:'pablo',       testament:'nt', bollsId:56,
    item:{ emoji:'🏛️', name:'Pilar de la Iglesia', desc:'La iglesia bien ordenada, firme y llena de buenas obras.' },
    achievement:{ title:'Sano en la Fe', desc:'Aprendiste a edificar una iglesia de carácter sólido.' },
    charPrimary:  { name:'Timoteo',          role:'El Discípulo Fiel',         emoji:'📜', reason:'El aprendiz que comparte la misión con Tito.' },
    charSecondary:{ name:'Tito',             role:'El Líder en las Naciones',  emoji:'🏛️', reason:'El destinatario de esta carta — líder en Creta.' } },

  { id:'filemon',      name:'Filemón',        subtitle:'El perdón que transforma',         chapters:1,   xp:20,  emoji:'🤝', section:'pablo',       testament:'nt', bollsId:57,
    item:{ emoji:'🤝', name:'Apretón de Filemón', desc:'El perdón que Pablo pide para Onésimo — el evangelio en miniatura.' },
    achievement:{ title:'Ya No Siervo sino Hermano', desc:'Leíste el más corto y más humano de los libros de Pablo.' },
    charPrimary:  { name:'Timoteo',          role:'El Discípulo Fiel',         emoji:'📜', reason:'El co-remitente de esta carta íntima sobre el perdón.' },
    charSecondary:{ name:'Tito',             role:'El Líder en las Naciones',  emoji:'🏛️', reason:'La gracia que transforma las relaciones como núcleo del evangelio.' } },

  // ── GENERALES ────────────────────────────────────────────
  { id:'hebreos',      name:'Hebreos',        subtitle:'Cristo, el sumo sacerdote',        chapters:13,  xp:65,  emoji:'⛩️', section:'generales',   testament:'nt', bollsId:58,
    item:{ emoji:'⛩️', name:'Velo Rasgado', desc:'El velo del templo que se rasgó — acceso directo a Dios por Cristo.' },
    achievement:{ title:'Mejor Pacto', desc:'Viste a Cristo como el cumplimiento del sacerdocio levítico.' },
    charPrimary:  { name:'Santiago',         role:'El Hermano del Señor',      emoji:'🔨', reason:'Los hermanos de Jesús que escribieron sobre la fe práctica.' },
    charSecondary:{ name:'Judas (no Iscariote)', role:'El Defensor de la Fe', emoji:'⚔️', reason:'Los hermanos del Señor que defendieron la verdad del evangelio.' } },

  { id:'santiago',     name:'Santiago',       subtitle:'La fe que actúa',                  chapters:5,   xp:45,  emoji:'🔨', section:'generales',   testament:'nt', bollsId:59,
    item:{ emoji:'🔨', name:'Martillo del Hacedor', desc:'La fe que no solo escucha la Palabra sino que la practica.' },
    achievement:{ title:'Fe sin Obras está Muerta', desc:'Aprendiste que la fe verdadera siempre produce fruto.' },
    charPrimary:  { name:'Santiago',         role:'El Hermano del Señor',      emoji:'🔨', reason:'El líder de la iglesia de Jerusalén que enseñó la fe práctica.' },
    charSecondary:{ name:'Judas (no Iscariote)', role:'El Defensor de la Fe', emoji:'⚔️', reason:'El hermano del Señor que escribió contra la perversión de la gracia.' } },

  { id:'pedro1',       name:'1 Pedro',        subtitle:'Esperanza en el sufrimiento',      chapters:5,   xp:42,  emoji:'🪨', section:'generales',   testament:'nt', bollsId:60,
    item:{ emoji:'🪨', name:'Piedra Viva', desc:'Cristo la piedra viva, y nosotros edificados sobre Él.' },
    achievement:{ title:'Piedras Vivas', desc:'Encontraste esperanza en el sufrimiento con el apóstol Pedro.' },
    charPrimary:  { name:'Santiago',         role:'El Hermano del Señor',      emoji:'🔨', reason:'Las cartas generales comparten la voz de los líderes apostólicos.' },
    charSecondary:{ name:'Judas (no Iscariote)', role:'El Defensor de la Fe', emoji:'⚔️', reason:'La piedra como símbolo de la firmeza de la fe.' } },

  { id:'pedro2',       name:'2 Pedro',        subtitle:'Contra el error',                  chapters:3,   xp:32,  emoji:'🔦', section:'generales',   testament:'nt', bollsId:61,
    item:{ emoji:'🔦', name:'Antorcha de la Verdad', desc:'La Escritura como lámpara que ilumina en el lugar oscuro.' },
    achievement:{ title:'La Estrella de la Mañana', desc:'Fuiste advertido contra los falsos maestros y confirmado en la verdad.' },
    charPrimary:  { name:'Santiago',         role:'El Hermano del Señor',      emoji:'🔨', reason:'La guardia apostólica de la verdad del evangelio.' },
    charSecondary:{ name:'Judas (no Iscariote)', role:'El Defensor de la Fe', emoji:'⚔️', reason:'La antorcha de la Escritura como arma contra el error.' } },

  { id:'juan1',        name:'1 Juan',         subtitle:'Dios es amor',                     chapters:5,   xp:42,  emoji:'❤️', section:'generales',   testament:'nt', bollsId:62,
    item:{ emoji:'❤️', name:'Corazón de Juan', desc:'El apóstol del amor que nos dice: Dios es amor.' },
    achievement:{ title:'Dios es Amor', desc:'Permaneciste en el amor de Dios con el apóstol Juan.' },
    charPrimary:  { name:'Santiago',         role:'El Hermano del Señor',      emoji:'🔨', reason:'Las cartas de amor del círculo apostólico tardío.' },
    charSecondary:{ name:'Judas (no Iscariote)', role:'El Defensor de la Fe', emoji:'⚔️', reason:'El amor como criterio de autenticidad de la fe.' } },

  { id:'juan2',        name:'2 Juan',         subtitle:'Permaneced en la doctrina',         chapters:1,   xp:18,  emoji:'📩', section:'generales',   testament:'nt', bollsId:63,
    item:{ emoji:'📩', name:'Carta a la Elegida', desc:'La nota breve que llama a permanecer en la verdad del amor.' },
    achievement:{ title:'Permaneced en la Verdad', desc:'Recibiste la segunda carta del apóstol amado.' },
    charPrimary:  { name:'Santiago',         role:'El Hermano del Señor',      emoji:'🔨', reason:'Las cartas breves del anciano Juan a comunidades específicas.' },
    charSecondary:{ name:'Judas (no Iscariote)', role:'El Defensor de la Fe', emoji:'⚔️', reason:'La fidelidad doctrinal como expresión del amor genuino.' } },

  { id:'juan3',        name:'3 Juan',         subtitle:'La hospitalidad cristiana',         chapters:1,   xp:18,  emoji:'🏠', section:'generales',   testament:'nt', bollsId:64,
    item:{ emoji:'🏠', name:'Mesa de Gayo', desc:'La mesa del cristiano hospitalario que recibe a los hermanos.' },
    achievement:{ title:'Camina en la Verdad', desc:'Aprendiste el valor de la hospitalidad con Gayo.' },
    charPrimary:  { name:'Santiago',         role:'El Hermano del Señor',      emoji:'🔨', reason:'La comunidad del amor que se expresa en hospitalidad concreta.' },
    charSecondary:{ name:'Judas (no Iscariote)', role:'El Defensor de la Fe', emoji:'⚔️', reason:'La verdad caminando en la vida cotidiana.' } },

  { id:'judas',        name:'Judas',          subtitle:'Contender por la fe',              chapters:1,   xp:22,  emoji:'⚔️', section:'generales',   testament:'nt', bollsId:65,
    item:{ emoji:'⚔️', name:'Espada del Contendor', desc:'La espada para defender la fe entregada una vez a los santos.' },
    achievement:{ title:'Contended Ardientemente', desc:'Recibiste el llamado a defender la fe con valentía.' },
    charPrimary:  { name:'Santiago',         role:'El Hermano del Señor',      emoji:'🔨', reason:'Los hermanos del Señor como guardianes finales de la fe.' },
    charSecondary:{ name:'Judas (no Iscariote)', role:'El Defensor de la Fe', emoji:'⚔️', reason:'El hermano de Jesús que escribió el llamado urgente a la defensa de la fe.' } },

  // ── APOCALIPSIS ──────────────────────────────────────────
  { id:'apocalipsis',  name:'Apocalipsis',    subtitle:'El Cordero vence',                 chapters:22,  xp:110, emoji:'🌟', section:'apocalipsis', testament:'nt', bollsId:66,
    item:{ emoji:'🌟', name:'Corona del Vencedor', desc:'La corona de vida para el que vence — el final de toda historia.' },
    achievement:{ title:'¡Maranatha!', desc:'Completaste la Biblia. Viste el trono de Dios y la Nueva Jerusalén.' },
    charPrimary:  { name:'El Anciano de Días', role:'La Gloria Final',         emoji:'⚡', reason:'La figura del trono divino — la victoria última y eterna.' },
    charSecondary:{ name:'El Vencedor',       role:'El Campeón del Fin',       emoji:'🌟', reason:'El creyente fiel que supera cada prueba y recibe la corona.' } },
];

// ════════════════════════════════════════════════════════════
// GROUP ACHIEVEMENTS  (per PDF)
// ════════════════════════════════════════════════════════════
const GROUP_ACHIEVEMENTS = [
  {
    id:'tabernacle_architect',
    title:'Arquitecto del Tabernáculo',
    desc:'Completaste Éxodo y Levítico.',
    icon:'🏺',
    books:['exodo','levitico'],
    charUnlock:{ name:'Bezaleel', role:'El Artesano Ungido', emoji:'🔨' },
    item:{ emoji:'🏺', name:'Incensario de Oro', desc:'El incensario del sumo sacerdote. Reduce la ansiedad durante pasajes difíciles.' },
    xpBonus:150
  },
  {
    id:'shepherd_heart',
    title:'Corazón de Pastor',
    desc:'Completaste los Salmos y 1 Samuel.',
    icon:'🎵',
    books:['salmos','samuel1'],
    charUnlock:{ name:'David el Pastor', role:'El Rey Poeta', emoji:'🎵' },
    item:{ emoji:'🪨', name:'Honda de Cinco Piedras', desc:'La honda de David. Aumenta la precisión en el estudio bíblico.' },
    xpBonus:200
  },
  {
    id:'desert_trial',
    title:'El Desierto de la Prueba',
    desc:'Completaste el Pentateuco completo (5 libros).',
    icon:'🔥',
    books:['genesis','exodo','levitico','numeros','deuteronomio'],
    charUnlock:null,
    item:{ emoji:'🌊', name:'Columna de Nube y Fuego', desc:'El mapa del desierto. Resalta los temas principales de los 5 libros de Moisés.' },
    xpBonus:350
  },
  {
    id:'faith_defender',
    title:'Defensor de la Fe',
    desc:'Completaste los cuatro Evangelios.',
    icon:'🛡️',
    books:['mateo','marcos','lucas','juan'],
    charUnlock:{ name:'Pedro el Apóstol', role:'La Piedra de la Iglesia', emoji:'🪨' },
    item:{ emoji:'🎣', name:'Red de Pescador', desc:'La red de Pedro. Permite guardar y memorizar más versículos.' },
    xpBonus:300
  },
  {
    id:'exile_visionary',
    title:'Visionario del Exilio',
    desc:'Completaste Daniel y Ezequiel.',
    icon:'👁️',
    books:['daniel','ezequiel'],
    charUnlock:{ name:'Gabriel el Mensajero', role:'El Ángel del Anuncio', emoji:'✨' },
    item:{ emoji:'🔥', name:'Carbón Encendido', desc:'El carbón del serafín. Limpia los labios y aumenta la capacidad de explicar lo leído.' },
    xpBonus:200
  }
];

// ════════════════════════════════════════════════════════════
// SECTIONS & LEVELS
// ════════════════════════════════════════════════════════════
const SECTIONS = {
  pentateuco:  { label:'Pentateuco',         desc:'Los 5 libros de Moisés' },
  historicos:  { label:'Libros Históricos',  desc:'La historia del pueblo de Israel' },
  poeticos:    { label:'Libros Poéticos',    desc:'Sabiduría, oración y poesía' },
  mayores:     { label:'Profetas Mayores',   desc:'Los grandes profetas de Israel' },
  menores:     { label:'Profetas Menores',   desc:'Los doce profetas menores' },
  evangelios:  { label:'Evangelios',         desc:'La vida y obra de Jesús' },
  historia_nt: { label:'Historia del NT',    desc:'El nacimiento de la iglesia' },
  pablo:       { label:'Cartas de Pablo',    desc:'Las epístolas apostólicas' },
  generales:   { label:'Cartas Generales',   desc:'Las epístolas a la iglesia' },
  apocalipsis: { label:'Apocalipsis',        desc:'La revelación final' },
};

const LEVELS = [
  { level:1,  xp:0,     title:'Iniciado',           emoji:'🌱' },
  { level:2,  xp:150,   title:'Aprendiz',            emoji:'📖' },
  { level:3,  xp:350,   title:'Lector Fiel',         emoji:'🕯️' },
  { level:4,  xp:650,   title:'Buscador',            emoji:'🔍' },
  { level:5,  xp:1050,  title:'Estudiante',          emoji:'📜' },
  { level:6,  xp:1550,  title:'Discípulo',           emoji:'🙏' },
  { level:7,  xp:2200,  title:'Guardián',            emoji:'⚔️' },
  { level:8,  xp:3000,  title:'Peregrino',           emoji:'🚶' },
  { level:9,  xp:4000,  title:'Profeta',             emoji:'🔥' },
  { level:10, xp:5200,  title:'Salmista',            emoji:'🎵' },
  { level:11, xp:6600,  title:'Evangelista',         emoji:'📣' },
  { level:12, xp:8200,  title:'Apóstol',             emoji:'⭐' },
  { level:13, xp:10000, title:'Sabio',               emoji:'💡' },
  { level:14, xp:12000, title:'Vidente',             emoji:'👁️' },
  { level:15, xp:14500, title:'Anciano',             emoji:'🏛️' },
  { level:16, xp:17500, title:'Heraldo del Reino',   emoji:'🎺' },
  { level:17, xp:21000, title:'Centinela',           emoji:'🗼' },
  { level:18, xp:25000, title:'Ungido',              emoji:'👑' },
  { level:19, xp:30000, title:'Hijo del Amanecer',   emoji:'🌅' },
  { level:20, xp:36000, title:'Portador del Verbo',  emoji:'✝️' },
];

const VERSIONS = {
  RVR60: { code:'RVR60', label:'Reina Valera 1960' },
  RVR95: { code:'RVR95', label:'Reina Valera 1995' },
};

// Testament ordering for locking
const AT_ORDER = BOOKS.filter(b=>b.testament==='at').map(b=>b.id);
const NT_ORDER = BOOKS.filter(b=>b.testament==='nt').map(b=>b.id);

const FIRST_AT = AT_ORDER[0]; // 'genesis'
const FIRST_NT = NT_ORDER[0]; // 'mateo'

// ════════════════════════════════════════════════════════════
// STATE / SAVE
// ════════════════════════════════════════════════════════════
const SAVE_KEY = 'biblia_rpg_v4';

function getSave() {
  try { return JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); }
  catch(e) { return {}; }
}
function putSave(d) { localStorage.setItem(SAVE_KEY, JSON.stringify(d)); }

// Chapters
function chKey(bookId, ch) { return `${bookId}_ch${ch}`; }
function isChDone(bookId, ch) { return !!getSave()[chKey(bookId, ch)]; }
function markCh(bookId, ch, val) {
  const s = getSave();
  s[chKey(bookId, ch)] = val;
  // record last session date
  s._lastSession = Date.now();
  putSave(s);
}
function toggleCh(bookId, ch) { markCh(bookId, ch, !isChDone(bookId, ch)); }

// Book read counts (1st complete = primary char, 2nd = secondary)
function getReadCount(bookId) { return getSave()[`${bookId}_reads`] || 0; }
function incReadCount(bookId) {
  const s = getSave();
  s[`${bookId}_reads`] = (s[`${bookId}_reads`] || 0) + 1;
  putSave(s);
}

function getBookProgress(bookId) {
  const book = BOOKS.find(b=>b.id===bookId);
  if (!book) return { done:0, total:0 };
  let done = 0;
  for (let i=1; i<=book.chapters; i++) if (isChDone(bookId,i)) done++;
  return { done, total:book.chapters };
}
function isBookCompleted(bookId) {
  const { done, total } = getBookProgress(bookId);
  return done >= total && total > 0;
}

function isBookUnlocked(bookId) {
  if (bookId === FIRST_AT || bookId === FIRST_NT) return true;
  const book = BOOKS.find(b=>b.id===bookId);
  if (!book) return false;
  const order = book.testament==='at' ? AT_ORDER : NT_ORDER;
  const idx = order.indexOf(bookId);
  if (idx <= 0) return true;
  return isBookCompleted(order[idx-1]);
}

function getTotalXP() {
  let xp = 0;
  BOOKS.forEach(b => {
    const { done, total } = getBookProgress(b.id);
    if (total > 0) xp += Math.round((done/total) * b.xp);
  });
  // Add group achievement bonuses
  GROUP_ACHIEVEMENTS.forEach(ga => {
    if (isGroupAchievementUnlocked(ga)) xp += ga.xpBonus;
  });
  return xp;
}

function getLevelData(xp) {
  let current = LEVELS[0];
  for (let i=LEVELS.length-1; i>=0; i--) {
    if (xp >= LEVELS[i].xp) { current = LEVELS[i]; break; }
  }
  const next = LEVELS.find(l=>l.xp>xp) || null;
  const prevXp = current.xp;
  const nextXp = next ? next.xp : current.xp + 5000;
  const pct = next ? Math.round(((xp-prevXp)/(nextXp-prevXp))*100) : 100;
  return { current, next, pct, xp, prevXp, nextXp };
}

function getCompletedBooks() { return BOOKS.filter(b=>isBookCompleted(b.id)); }

// Group achievements
function isGroupAchievementUnlocked(ga) {
  return ga.books.every(bid => isBookCompleted(bid));
}

// Character roster
function getUnlockedCharacters() {
  const chars = [];
  BOOKS.forEach(book => {
    const reads = getReadCount(book.id);
    if (reads >= 1) chars.push({ ...book.charPrimary, source:`${book.name} — 1ª lectura`, bookId:book.id, slot:'primary' });
    if (reads >= 2) chars.push({ ...book.charSecondary, source:`${book.name} — 2ª lectura`, bookId:book.id, slot:'secondary' });
  });
  // Group achievement chars
  GROUP_ACHIEVEMENTS.forEach(ga => {
    if (ga.charUnlock && isGroupAchievementUnlocked(ga)) {
      chars.push({ ...ga.charUnlock, source:ga.title, bookId:`group_${ga.id}`, slot:'group' });
    }
  });
  return chars;
}

// Equipped character & items
function getEquipped() {
  const s = getSave();
  return {
    charId: s._equippedChar || null,
    item1:  s._equippedItem1 || null,
    item2:  s._equippedItem2 || null,
  };
}
function equipChar(charId) {
  const s = getSave(); s._equippedChar = charId; putSave(s);
}
function equipItem(bookId, slot) {
  const s = getSave();
  const key = slot===1 ? '_equippedItem1' : '_equippedItem2';
  if (s[key] === bookId) { s[key] = null; } // toggle off
  else { s[key] = bookId; }
  putSave(s);
}

// Hollow state (> 7 days without a session)
function isHollow() {
  const s = getSave();
  if (!s._lastSession) return false;
  const diff = Date.now() - s._lastSession;
  return diff > 7 * 24 * 60 * 60 * 1000;
}
function getLastSessionText() {
  const s = getSave();
  if (!s._lastSession) return 'Sin sesiones registradas';
  const days = Math.floor((Date.now() - s._lastSession) / (1000*60*60*24));
  if (days === 0) return 'Última sesión: hoy';
  if (days === 1) return 'Última sesión: ayer';
  return `Última sesión: hace ${days} días`;
}

// ════════════════════════════════════════════════════════════
// UI MODULE
// ════════════════════════════════════════════════════════════
const UI = {
  // Generic toast queue
  _achTimer: null,

  showAchievementToast(icon, title, desc, xpText, topLabel='Logro desbloqueado', borderColor='') {
    const t = document.getElementById('ach-toast');
    document.getElementById('ach-toast-top').textContent = topLabel;
    document.getElementById('ach-toast-icon').textContent = icon;
    document.getElementById('ach-toast-title').textContent = title;
    document.getElementById('ach-toast-desc').textContent = desc;
    document.getElementById('ach-toast-xp').textContent = xpText;
    t.style.borderLeftColor = borderColor || '';
    t.style.borderColor = borderColor || '';
    t.classList.add('show');
    clearTimeout(this._achTimer);
    this._achTimer = setTimeout(() => {
      t.classList.remove('show');
      t.style.borderLeftColor = '';
      t.style.borderColor = '';
    }, 5500);
  },

  showCharacterToast(charObj, bookName) {
    document.getElementById('char-toast-avatar').textContent = charObj.emoji;
    document.getElementById('char-toast-name').textContent = charObj.name;
    document.getElementById('char-toast-role').textContent = charObj.role;
    document.getElementById('char-toast-from').textContent = charObj.source || bookName;
    document.getElementById('char-toast-overlay').classList.add('show');
    document.getElementById('char-toast').classList.add('show');
  },

  closeCharToast() {
    document.getElementById('char-toast-overlay').classList.remove('show');
    document.getElementById('char-toast').classList.remove('show');
  },

  showLevelUp(levelObj) {
    document.getElementById('lu-num').textContent = levelObj.level;
    document.getElementById('lu-title').textContent = levelObj.emoji + ' ' + levelObj.title;
    document.getElementById('lu-overlay').classList.add('show');
    document.getElementById('lu-toast').classList.add('show');
  },

  closeLevelUp() {
    document.getElementById('lu-overlay').classList.remove('show');
    document.getElementById('lu-toast').classList.remove('show');
  },

  updateNav() {
    const xp = getTotalXP();
    const ld = getLevelData(xp);
    const completed = getCompletedBooks().length;
    const hollow = isHollow();

    document.getElementById('nav-level').textContent   = `Nv. ${ld.current.level}`;
    document.getElementById('nav-level-name').textContent = ld.current.title;
    document.getElementById('nav-xp-bar').style.width  = ld.pct + '%';
    document.getElementById('nav-xp-label').textContent = xp + ' XP';

    const pct66 = Math.round((completed/66)*100);
    document.getElementById('nav-prog-fill').style.width   = pct66 + '%';
    document.getElementById('nav-prog-text').textContent   = `${completed} / 66 libros`;

    // Character in nav
    const chars = getUnlockedCharacters();
    const eq = getEquipped();
    const equippedChar = chars.find(c => c.bookId === eq.charId);
    if (equippedChar) {
      document.getElementById('nav-char-avatar').textContent = equippedChar.emoji;
      document.getElementById('nav-char-name').textContent   = equippedChar.name;
      document.getElementById('nav-char-title').textContent  = equippedChar.role;
    } else {
      document.getElementById('nav-char-avatar').textContent = ld.current.emoji;
      document.getElementById('nav-char-name').textContent   = 'Yo';
      document.getElementById('nav-char-title').textContent  = ld.current.title;
    }

    // Hollow
    const nav = document.getElementById('topnav');
    nav.classList.toggle('hollow', hollow);
  },
};

// ════════════════════════════════════════════════════════════
// READER MODULE
// ════════════════════════════════════════════════════════════
const Reader = {
  state: { bookId:null, chapter:1, version:'RVR60' },

  open(bookId, chapter) {
    this.state.bookId  = bookId;
    this.state.chapter = chapter;
    document.getElementById('screen-app').classList.remove('active');
    document.getElementById('screen-reader').classList.add('active');
    this._updateUI();
    this._fetch();
  },

  close() {
    document.getElementById('screen-reader').classList.remove('active');
    document.getElementById('screen-app').classList.add('active');
    if (this.state.bookId && document.getElementById('view-book').classList.contains('active')) {
      App.renderBookDetail(this.state.bookId);
    }
    UI.updateNav();
  },

  setVersion(ver) {
    this.state.version = ver;
    document.getElementById('ver-rvr60').classList.toggle('active', ver==='RVR60');
    document.getElementById('ver-rvr95').classList.toggle('active', ver==='RVR95');
    this._updateUI();
    this._fetch();
  },

  prev() {
    if (this.state.chapter <= 1) return;
    this.state.chapter--;
    this._updateUI(); this._fetch(); window.scrollTo(0,0);
  },

  next() {
    const book = BOOKS.find(b=>b.id===this.state.bookId);
    if (!book || this.state.chapter >= book.chapters) return;
    this.state.chapter++;
    this._updateUI(); this._fetch(); window.scrollTo(0,0);
  },

  toggleMark() {
    const { bookId, chapter } = this.state;
    const wasCompleted = isBookCompleted(bookId);
    const wasReads = getReadCount(bookId);
    toggleCh(bookId, chapter);
    const nowCompleted = isBookCompleted(bookId);
    this._updateMarkBtn();

    if (!wasCompleted && nowCompleted) {
      const prevXP = getTotalXP() - BOOKS.find(b=>b.id===bookId).xp;
      Game.onBookComplete(bookId, prevXP, wasReads);
    }
    UI.updateNav();
  },

  _updateMarkBtn() {
    const { bookId, chapter } = this.state;
    const done = isChDone(bookId, chapter);
    const btn = document.getElementById('reader-mark-btn');
    btn.textContent = done ? '✓ Leído' : 'Marcar leído';
    btn.classList.toggle('done', done);
  },

  _updateUI() {
    const { bookId, chapter, version } = this.state;
    const book = BOOKS.find(b=>b.id===bookId);
    if (!book) return;
    document.getElementById('reader-back-btn').textContent   = `← ${book.name}`;
    document.getElementById('reader-book-name').textContent  = book.name;
    document.getElementById('reader-ch-label').textContent   = `Capítulo ${chapter} de ${book.chapters}`;
    document.getElementById('reader-ch-title').textContent   = `${book.name} ${chapter}`;
    document.getElementById('reader-ver-badge').textContent  = VERSIONS[version]?.label || version;
    document.getElementById('prev-ch-btn').disabled  = chapter <= 1;
    document.getElementById('next-ch-btn').disabled  = chapter >= book.chapters;
    document.getElementById('prev-ch-btn2').disabled = chapter <= 1;
    document.getElementById('next-ch-btn2').disabled = chapter >= book.chapters;
    this._updateMarkBtn();
  },

  async _fetch() {
    const { bookId, chapter, version } = this.state;
    const book = BOOKS.find(b=>b.id===bookId);
    if (!book) return;
    const content = document.getElementById('reader-content');
    content.innerHTML = '<div class="reader-loading"><p>Cargando texto sagrado...</p><span class="reader-spinner"></span></div>';

    const url = `https://bolls.life/get-text/${version}/${book.bollsId}/${chapter}/`;
    try {
      const resp = await fetch(url);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const verses = await resp.json();
      if (!Array.isArray(verses) || verses.length === 0) throw new Error('empty');
      this._renderVerses(verses);
      document.getElementById('reader-footer').textContent =
        `${book.name} ${chapter} · ${VERSIONS[version]?.label} · bolls.life`;
    } catch(err) {
      const bvVersion = version==='RVR60' ? 'RVR1960' : 'RVR1995';
      content.innerHTML = `
        <div class="reader-error">
          <p>No se pudo cargar el texto en este momento.</p>
          <p>Puedes leer el capítulo en Bible Gateway:</p>
          <a href="https://www.biblegateway.com/passage/?search=${encodeURIComponent(book.name)}+${chapter}&version=${bvVersion}"
             target="_blank" rel="noopener">
            📖 Abrir ${book.name} ${chapter} →
          </a>
          <p style="margin-top:12px">O marca el capítulo manualmente con el botón de arriba.</p>
        </div>`;
      document.getElementById('reader-footer').textContent = '';
    }
  },

  _renderVerses(verses) {
    const content = document.getElementById('reader-content');
    content.innerHTML = '';
    verses.forEach(v => {
      const row = document.createElement('div');
      row.className = 'verse-row';
      const text = (v.text || '').replace(/<[^>]*>/g, '').trim();
      row.innerHTML = `<span class="verse-num">${v.verse}</span><span class="verse-text">${text}</span>`;
      content.appendChild(row);
    });
  },
};

// ════════════════════════════════════════════════════════════
// GAME MODULE — achievements, level ups, character unlocks
// ════════════════════════════════════════════════════════════
const Game = {
  onBookComplete(bookId, prevXP, prevReads) {
    const book = BOOKS.find(b=>b.id===bookId);
    if (!book) return;

    // Increment read counter
    incReadCount(bookId);
    const newReads = getReadCount(bookId);

    // Show achievement toast
    UI.showAchievementToast(
      book.item.emoji,
      book.achievement.title,
      book.achievement.desc,
      `+${book.xp} XP · Reliquia: ${book.item.name}`,
      'Logro desbloqueado'
    );

    // Show character unlock after a delay
    const charToUnlock = newReads === 1 ? book.charPrimary : newReads === 2 ? book.charSecondary : null;
    if (charToUnlock) {
      setTimeout(() => {
        const charObj = { ...charToUnlock, source:`${book.name} — ${newReads===1?'1ª':'2ª'} lectura` };
        UI.showCharacterToast(charObj, book.name);
      }, 3000);
    }

    // Check group achievements
    GROUP_ACHIEVEMENTS.forEach(ga => {
      if (isGroupAchievementUnlocked(ga) && !getSave()[`ga_shown_${ga.id}`]) {
        const s = getSave(); s[`ga_shown_${ga.id}`] = true; putSave(s);
        setTimeout(() => {
          UI.showAchievementToast(
            ga.icon, ga.title,
            `${ga.desc} +${ga.xpBonus} XP · ${ga.item.name}`,
            `+${ga.xpBonus} XP BONUS`,
            'Logro de Grupo Desbloqueado',
            '#8a6abf'
          );
          if (ga.charUnlock) {
            setTimeout(() => UI.showCharacterToast({ ...ga.charUnlock, source:ga.title }, ga.title), 3000);
          }
        }, 6500);
      }
    });

    // Check level up
    const newXP = getTotalXP();
    const prevLevel = getLevelData(prevXP).current.level;
    const newLevel  = getLevelData(newXP).current.level;
    if (newLevel > prevLevel) {
      const lvData = getLevelData(newXP);
      setTimeout(() => UI.showLevelUp(lvData.current), 2200);
    }

    UI.updateNav();
  },
};

// ════════════════════════════════════════════════════════════
// APP MODULE — navigation & rendering
// ════════════════════════════════════════════════════════════
const App = {
  // ── Entry ──────────────────────────────────────────────
  enterApp() {
    document.getElementById('screen-landing').classList.remove('active');
    document.getElementById('screen-app').classList.add('active');
    this._spawnParticles();
    this.showTimeline();
    UI.updateNav();
  },

  // ── View switching ─────────────────────────────────────
  showTimeline() {
    this._setView('view-timeline');
    document.getElementById('btn-timeline').classList.add('active');
    document.getElementById('btn-character').classList.remove('active');
    this.renderTimeline();
    UI.updateNav();
  },

  showCharacter() {
    this._setView('view-character');
    document.getElementById('btn-timeline').classList.remove('active');
    document.getElementById('btn-character').classList.add('active');
    this.renderCharacter();
    UI.updateNav();
  },

  showBook(bookId) {
    if (!isBookUnlocked(bookId)) { this._showLockedToast(); return; }
    this._setView('view-book');
    this.renderBookDetail(bookId);
    window.scrollTo(0,0);
    UI.updateNav();
  },

  _setView(activeId) {
    ['view-timeline','view-character','view-book'].forEach(id => {
      document.getElementById(id).classList.toggle('active', id===activeId);
    });
  },

  // Proxy reader
  openReader(bookId, chapter) { Reader.open(bookId, chapter); },
  closeReader()               { Reader.close(); },
  setVersion(ver)             { Reader.setVersion(ver); },
  prevChapter()               { Reader.prev(); },
  nextChapter()               { Reader.next(); },
  toggleMarkCurrent()         { Reader.toggleMark(); },

  // ── Locked toast ───────────────────────────────────────
  _showLockedToast() {
    UI.showAchievementToast('🔒','Libro bloqueado','Completa el libro anterior para desbloquear este.',
      '','Contenido bloqueado','var(--text3)');
  },

  // ── TIMELINE ───────────────────────────────────────────
  renderTimeline() {
    const body = document.getElementById('tl-body');
    body.innerHTML = '';

    const AT_SECTIONS = ['pentateuco','historicos','poeticos','mayores','menores'];
    const NT_SECTIONS = ['evangelios','historia_nt','pablo','generales','apocalipsis'];

    const render = (label, sections, delay) => {
      const booksOf = BOOKS.filter(b=>sections.includes(b.section));
      const done    = booksOf.filter(b=>isBookCompleted(b.id)).length;
      const div = document.createElement('div');
      div.className = 'testament-section fade-in';
      div.style.animationDelay = delay+'s';
      div.innerHTML = `
        <p class="testament-label">${label} · ${done} / ${booksOf.length} libros</p>
        <h2 class="testament-title">${label==='AT'?'Antiguo Testamento':'Nuevo Testamento'}</h2>
        <div class="testament-rule"></div>`;

      sections.forEach(secId => {
        const sec   = SECTIONS[secId];
        const books = BOOKS.filter(b=>b.section===secId);
        const catDiv = document.createElement('div');
        catDiv.className = 'category-group';
        catDiv.innerHTML = `<p class="category-label">${sec.label} — ${sec.desc}</p><div class="books-grid" id="bg-${secId}"></div>`;
        div.appendChild(catDiv);

        const grid = catDiv.querySelector(`#bg-${secId}`);
        books.forEach(book => {
          const unlocked  = isBookUnlocked(book.id);
          const { done:d, total } = getBookProgress(book.id);
          const pct       = total>0 ? Math.round((d/total)*100) : 0;
          const completed = pct===100;
          const inProgress= pct>0 && pct<100;
          const reads     = getReadCount(book.id);
          const tile      = document.createElement('div');

          if (!unlocked) {
            tile.className = 'book-tile locked';
            tile.innerHTML = `
              <span class="locked-icon">🔒</span>
              <p class="locked-name">${book.name}</p>
              <p class="locked-blur">${book.subtitle} · ${book.chapters} cap</p>
              <span class="locked-tag">Completa el libro anterior</span>`;
            tile.onclick = () => this._showLockedToast();
          } else {
            tile.className = `book-tile${completed?' completed':inProgress?' in-progress':''}${reads>=2?' second-read':''}`;
            tile.onclick   = () => this.showBook(book.id);
            const charEmoji = reads>=1 ? book.charPrimary.emoji : '···';
            tile.innerHTML = `
              <span class="tile-emoji">${book.emoji}</span>
              ${reads>=2 ? '<span class="tile-second-badge">2ª lectura</span>' : ''}
              <p class="tile-name">${book.name}</p>
              <p class="tile-chapters">${book.chapters} cap · ${book.xp} XP</p>
              <span class="tile-char-preview" title="${reads>=1?book.charPrimary.name:'Personaje por descubrir'}">${charEmoji}</span>
              <div class="tile-progress">
                <div class="tile-bar"><div class="tile-bar-fill" style="width:${pct}%"></div></div>
                <span class="tile-pct">${pct}%</span>
              </div>
              <div class="tile-check">
                <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                  <path d="M1 3.5L3 5.5L8 1" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              ${!completed?`<span class="tile-xp">+${book.xp}xp</span>`:''}`;
          }
          grid.appendChild(tile);
        });
      });
      body.appendChild(div);
    };

    render('AT', AT_SECTIONS, 0.05);
    render('NT', NT_SECTIONS, 0.15);
  },

  // ── BOOK DETAIL ────────────────────────────────────────
  renderBookDetail(bookId) {
    const book = BOOKS.find(b=>b.id===bookId);
    if (!book) return;
    const { done, total } = getBookProgress(bookId);
    const pct       = total>0 ? Math.round((done/total)*100) : 0;
    const completed = pct===100;
    const reads     = getReadCount(bookId);

    const header = document.getElementById('bk-header');
    header.innerHTML = `
      <div class="bk-title-block fade-in">
        <p class="bk-eyebrow">${SECTIONS[book.section]?.label||''} · ${book.chapters} capítulos · ${book.xp} XP</p>
        <h1 class="bk-title">${book.emoji} ${book.name}</h1>
        <p class="bk-subtitle">${book.subtitle}</p>
        <p class="bk-desc">${book.achievement.desc}</p>

        <!-- Character reward: primary -->
        <div class="bk-char-reward${reads>=1?' bk-char-done':''}">
          <span class="bk-char-reward-icon">${reads>=1 ? book.charPrimary.emoji : '🔒'}</span>
          <div>
            <p class="bk-char-reward-label">1ª lectura completa — Personaje primario</p>
            <p class="bk-char-reward-name">${reads>=1 ? book.charPrimary.name : '???'}</p>
            <p class="bk-char-reward-sub">${reads>=1 ? book.charPrimary.role : 'Completa el libro para revelar'}</p>
          </div>
        </div>

        <!-- Character reward: secondary -->
        <div class="bk-char-reward second-read" style="margin-top:8px">
          <span class="bk-char-reward-icon">${reads>=2 ? book.charSecondary.emoji : '🔒'}</span>
          <div>
            <p class="bk-char-reward-label">2ª lectura completa — Personaje secundario</p>
            <p class="bk-char-reward-name">${reads>=2 ? book.charSecondary.name : '???'}</p>
            <p class="bk-char-reward-sub">${reads>=2 ? book.charSecondary.role : 'Relee el libro para revelar'}</p>
          </div>
        </div>

        <!-- Item reward -->
        <div class="bk-item-reward" style="margin-top:12px">
          <span class="bk-item-icon">${book.item.emoji}</span>
          <div>
            <p class="bk-item-label">Reliquia al completar</p>
            <p class="bk-item-name">${book.item.name}</p>
          </div>
        </div>
      </div>

      <div class="bk-stats-block fade-in" style="animation-delay:0.1s">
        <div class="bk-stat-row">
          <div class="bk-stat"><p class="bk-stat-val" id="bk-done">${done}</p><p class="bk-stat-key">Leídos</p></div>
          <div class="bk-stat"><p class="bk-stat-val">${total}</p><p class="bk-stat-key">Total</p></div>
          <div class="bk-stat"><p class="bk-stat-val" id="bk-pct">${pct}%</p><p class="bk-stat-key">Avance</p></div>
        </div>
        ${reads>=1 ? `<p class="bk-read2-info">📖 Lecturas completadas: ${reads} / 2 · ${reads>=2?'Personaje secundario desbloqueado ✓':'Relee para desbloquear personaje secundario'}</p>` : ''}
        <button class="bk-complete-btn" id="bk-complete-btn"
          onclick="App.markAllChapters('${bookId}')" ${completed?'disabled':''}>
          ${completed ? '✓ Libro completado' : 'Marcar libro completo'}
        </button>
        <button class="nav-btn" onclick="App.showTimeline()" style="margin-top:8px;width:100%;text-align:center;">← Todos los libros</button>
      </div>`;

    // Chapters
    const chapCont = document.getElementById('bk-chapters');
    chapCont.innerHTML = `
      <p class="chapters-intro fade-in">
        Haz clic en un capítulo para leerlo. El check verde indica capítulo leído.
      </p>
      <div class="chapters-grid fade-in" id="ch-grid" style="animation-delay:0.1s"></div>`;

    const grid = document.getElementById('ch-grid');
    for (let i=1; i<=book.chapters; i++) {
      const btn = document.createElement('button');
      const d   = isChDone(bookId, i);
      btn.className = `ch-btn${d?' done':''}`;
      btn.id = `ch-${i}`;
      btn.innerHTML = `${i}<span class="ch-btn-lbl">${d?'✓':''}</span>`;
      btn.onclick = () => Reader.open(bookId, i);
      grid.appendChild(btn);
    }
  },

  markAllChapters(bookId) {
    const book = BOOKS.find(b=>b.id===bookId);
    if (!book) return;
    const prevXP   = getTotalXP();
    const wasComp  = isBookCompleted(bookId);
    const wasReads = getReadCount(bookId);
    const s = getSave();
    for (let i=1; i<=book.chapters; i++) s[chKey(bookId,i)] = true;
    s._lastSession = Date.now();
    putSave(s);
    // Update UI buttons
    for (let i=1; i<=book.chapters; i++) {
      const btn = document.getElementById(`ch-${i}`);
      if (btn) { btn.className='ch-btn done'; btn.innerHTML=`${i}<span class="ch-btn-lbl">✓</span>`; }
    }
    const { done } = getBookProgress(bookId);
    document.getElementById('bk-done').textContent = done;
    document.getElementById('bk-pct').textContent  = '100%';
    const cb = document.getElementById('bk-complete-btn');
    if (cb) { cb.disabled=true; cb.textContent='✓ Libro completado'; }

    if (!wasComp) Game.onBookComplete(bookId, prevXP, wasReads);
    UI.updateNav();
  },

  // ── CHARACTER VIEW ─────────────────────────────────────
  renderCharacter() {
    const xp        = getTotalXP();
    const ld        = getLevelData(xp);
    const completed = getCompletedBooks();
    const totalCh   = BOOKS.reduce((a,b)=>a+getBookProgress(b.id).done, 0);
    const chars     = getUnlockedCharacters();
    const eq        = getEquipped();
    const hollow    = isHollow();

    // ── Stats (right panel)
    document.getElementById('char-lv-text').textContent      = ld.current.level;
    document.getElementById('char-title-display').textContent= ld.current.title;
    document.getElementById('char-xp-fill').style.width      = ld.pct + '%';
    document.getElementById('char-xp-text').textContent      = `${xp.toLocaleString()} / ${ld.next?ld.next.xp.toLocaleString():'∞'} XP`;
    document.getElementById('cs-books').textContent          = completed.length;
    document.getElementById('cs-chapters').textContent       = totalCh;
    document.getElementById('cs-xp').textContent             = xp.toLocaleString();
    document.getElementById('cs-chars').textContent          = chars.length;
    document.getElementById('char-last-session').textContent = getLastSessionText();

    // ── Center stage: character image
    const equippedChar = chars.find(c=>c.bookId===eq.charId);
    this._updateCharFigure(equippedChar, ld);

    // ── Hollow
    const hollowBanner = document.getElementById('char-hollow-banner');
    if (hollowBanner) {
      hollowBanner.style.display = hollow ? 'flex' : 'none';
      if (hollow) document.getElementById('char-hollow-text').textContent =
        `Estado Hueco — ${getLastSessionText()}`;
    }
    // Hollow tint on center glow
    const glow = document.getElementById('char-center-glow');
    if (glow) glow.style.background = hollow
      ? 'radial-gradient(circle, rgba(160,60,20,0.22) 0%, rgba(160,60,20,0.06) 45%, transparent 70%)'
      : 'radial-gradient(circle, rgba(201,146,58,0.22) 0%, rgba(201,146,58,0.06) 45%, transparent 70%)';

    // ── Portrait grid (left)
    this._renderPortraitGrid(chars, eq);

    // ── Relic diamond (right)
    this._renderRelicDiamond(eq);

    // ── Tab panels
    this._renderGroupAch();
    this._renderInventory(eq);
    this._renderAchievements(completed);

    // Spawn center particles
    this._spawnCenterParticles();
  },

  // ── Character figure image in center ───────────────────
  _updateCharFigure(equippedChar, ld) {
    const img   = document.getElementById('char-figure-img');
    const emoji = document.getElementById('char-figure-emoji');
    const label = document.getElementById('char-player-label');
    const title = document.getElementById('char-player-title');

    if (equippedChar) {
      // Build filename: lowercase, no spaces/accents for the file
      const filename = this._charNameToFile(equippedChar.name);
      const src = `Media/${filename}.png`;
      img.src = src;
      img.style.display = 'block';
      emoji.style.display = 'none';
      emoji.textContent = equippedChar.emoji;
      label.textContent = equippedChar.name.toUpperCase();
      title.textContent = equippedChar.role.toUpperCase();
    } else {
      img.src = 'Media/default.png';
      img.style.display = 'block';
      emoji.style.display = 'none';
      emoji.textContent = ld.current.emoji;
      label.textContent = 'PERSONAJE';
      title.textContent = 'CREACIÓN DE DIOS';
    }
  },

  // Normalize character name to filename
  _charNameToFile(name) {
    // e.g. "Adán / Eva" -> "adan_eva", "Melquisedec" -> "melquisedec"
    return name
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g,'') // remove accents
      .replace(/\//g,'_')
      .replace(/\s+/g,'_')
      .replace(/[^a-z0-9_]/g,'')
      .replace(/_+/g,'_')
      .replace(/^_|_$/g,'');
  },

  // ── Portrait grid (left 3×3+) ──────────────────────────
  _renderPortraitGrid(chars, eq) {
    const grid = document.getElementById('char-portrait-grid');
    if (!grid) return;
    grid.innerHTML = '';

    // Gather all unlocked chars in order, plus locked placeholders up to 9
    const unlockedList = [];
    BOOKS.forEach(book => {
      const reads = getReadCount(book.id);
      if (reads >= 2) {
        unlockedList.push({ bookId:book.id, char:book.charSecondary, reads, isDefault:false });
      } else if (reads >= 1) {
        unlockedList.push({ bookId:book.id, char:book.charPrimary, reads, isDefault:false });
      }
    });
    GROUP_ACHIEVEMENTS.forEach(ga => {
      if (ga.charUnlock && isGroupAchievementUnlocked(ga)) {
        unlockedList.push({ bookId:`group_${ga.id}`, char:ga.charUnlock, reads:1, isDefault:false });
      }
    });

    // Default slot always first
    const defaultActive = !eq.charId || eq.charId === 'default';
    const defaultSlot = document.createElement('div');
    defaultSlot.className = `portrait-slot${defaultActive?' active-portrait':''}`;
    const defImg = document.createElement('img');
    defImg.src = 'Media/default.png';
    defImg.alt = 'Default';
    defImg.onerror = () => { defImg.style.display='none'; defaultSlot.innerHTML += '<span style="font-size:32px">🌱</span>'; };
    const defTip = document.createElement('span');
    defTip.className = 'portrait-slot-tip';
    defTip.textContent = 'Yo · Nómada';
    defaultSlot.appendChild(defImg);
    defaultSlot.appendChild(defTip);
    defaultSlot.onclick = () => { equipChar('default'); this.renderCharacter(); UI.updateNav(); };
    grid.appendChild(defaultSlot);

    // Unlocked chars
    unlockedList.forEach((entry, i) => {
      const isActive = eq.charId === entry.bookId;
      const slot = document.createElement('div');
      slot.className = `portrait-slot${isActive?' active-portrait':''}`;

      const filename = this._charNameToFile(entry.char.name);
      const img = document.createElement('img');
      img.src = `Media/${filename}.png`;
      img.alt = entry.char.name;
      img.onerror = () => {
        img.style.display='none';
        const em = document.createElement('span');
        em.style.cssText = 'font-size:28px;line-height:1';
        em.textContent = entry.char.emoji;
        slot.appendChild(em);
      };
      const tip = document.createElement('span');
      tip.className = 'portrait-slot-tip';
      tip.textContent = entry.char.name;
      const num = document.createElement('span');
      num.className = 'portrait-slot-num';
      num.textContent = i+2; // 1 is default

      slot.appendChild(img);
      slot.appendChild(tip);
      slot.appendChild(num);
      slot.onclick = () => { equipChar(entry.bookId); this.renderCharacter(); UI.updateNav(); };
      grid.appendChild(slot);
    });

    // Fill remaining slots up to 9 with locked
    const totalShown = 1 + unlockedList.length;
    const lockedCount = Math.max(0, 9 - totalShown);
    for (let i=0; i<lockedCount; i++) {
      const slot = document.createElement('div');
      slot.className = 'portrait-slot locked-portrait';
      slot.innerHTML = '<span class="portrait-slot-lock">🔒</span>';
      grid.appendChild(slot);
    }
  },

  // ── Relic diamond (4 slots) ────────────────────────────
  _relicSlots: ['top','left','right','bottom'],

  _renderRelicDiamond(eq) {
    const slots = { top:eq.relic_top, left:eq.relic_left, right:eq.relic_right, bottom:eq.relic_bottom };
    let effectLines = [];

    this._relicSlots.forEach(pos => {
      const bookId = slots[pos];
      const book   = bookId ? BOOKS.find(b=>b.id===bookId) : null;
      const iconEl = document.getElementById(`rslot-${pos}-icon`);
      const nameEl = document.getElementById(`rslot-${pos}-name`);
      const slotEl = document.getElementById(`rslot-${pos}`);

      if (book) {
        iconEl.textContent = book.item.emoji;
        nameEl.textContent = book.item.name.split(' ').slice(0,1).join(' ');
        slotEl.classList.add('filled');
        // Compute relic effect
        effectLines.push(RELIC_EFFECTS[bookId] || `${book.item.emoji} ${book.item.name}`);
      } else {
        iconEl.textContent = '+';
        nameEl.textContent = 'Vacío';
        slotEl.classList.remove('filled');
      }
    });

    const effectEl = document.getElementById('char-relic-effect');
    if (effectLines.length) {
      effectEl.innerHTML = effectLines.map(e=>`<div>${e}</div>`).join('');
    } else {
      effectEl.innerHTML = '<div style="color:var(--text3);font-style:italic">Sin reliquias equipadas</div>';
    }
  },

  cycleRelicSlot(pos) {
    // Opens the inventory tab and highlights slot
    CharTabs.show('inventory');
    // Visual feedback
    const slotEl = document.getElementById(`rslot-${pos}`);
    slotEl.style.borderColor = 'var(--gold2)';
    setTimeout(()=>slotEl.style.borderColor='', 600);
    // Store which slot is being assigned
    getSave()._pendingRelicSlot = pos;
    // Slight scroll to inventory
    const invGrid = document.getElementById('inventory-grid');
    if (invGrid) invGrid.scrollIntoView({ behavior:'smooth', block:'start' });
  },

  // ── Group achievements ──────────────────────────────────
  _renderGroupAch() {
    const grid = document.getElementById('group-ach-grid');
    if (!grid) return;
    grid.innerHTML = '';
    const unlocked = GROUP_ACHIEVEMENTS.filter(ga=>isGroupAchievementUnlocked(ga)).length;
    const countEl = document.getElementById('group-ach-count');
    if (countEl) countEl.textContent = `${unlocked} / ${GROUP_ACHIEVEMENTS.length}`;

    GROUP_ACHIEVEMENTS.forEach(ga => {
      const isUnlocked = isGroupAchievementUnlocked(ga);
      const chip = document.createElement('div');
      chip.className = `group-ach-chip${isUnlocked?' unlocked':' locked'}`;
      chip.innerHTML = isUnlocked ? `
        <span class="group-ach-icon">${ga.icon}</span>
        <div>
          <p class="group-ach-title">${ga.title}</p>
          <p class="group-ach-desc">${ga.desc}</p>
          <p class="group-ach-reward">${ga.item.emoji} ${ga.item.name} · +${ga.xpBonus} XP</p>
        </div>` : `
        <span class="group-ach-icon">🔒</span>
        <div>
          <p class="group-ach-title">???</p>
          <p class="group-ach-desc">Completa el grupo de libros requerido.</p>
        </div>`;
      grid.appendChild(chip);
    });
  },

  // ── Inventory (4-slot diamond assignment) ───────────────
  _renderInventory(eq) {
    const grid = document.getElementById('inventory-grid');
    if (!grid) return;
    grid.innerHTML = '';
    const completedBooks = getCompletedBooks();
    const countEl = document.getElementById('inv-count');
    if (countEl) countEl.textContent = `${completedBooks.length} / 66 ítems`;

    const relicSlots = { top:eq.relic_top, left:eq.relic_left, right:eq.relic_right, bottom:eq.relic_bottom };
    const equippedIds = new Set(Object.values(relicSlots).filter(Boolean));

    BOOKS.forEach(book => {
      const isDone     = isBookCompleted(book.id);
      const isEquipped = equippedIds.has(book.id);
      const slot       = document.createElement('div');
      slot.className   = `inv-slot${isDone?' filled':' empty'}${isEquipped?' equipped-item':''}`;

      if (isDone) {
        const slotName = isEquipped
          ? Object.entries(relicSlots).find(([,v])=>v===book.id)?.[0] || ''
          : '';
        slot.innerHTML = `
          <span class="inv-emoji">${book.item.emoji}</span>
          <span class="inv-name">${book.item.name.split(' ').slice(0,2).join(' ')}</span>
          <div class="inv-tooltip">
            <p class="inv-tooltip-name">${book.item.emoji} ${book.item.name}</p>
            <p class="inv-tooltip-desc">${book.item.desc}</p>
            <p style="color:var(--text3);font-family:var(--ff-mono);font-size:8px;margin-top:4px;">${RELIC_EFFECTS[book.id]||''}</p>
            ${isEquipped?`<p style="color:var(--gold);font-family:var(--ff-mono);font-size:9px;margin-top:4px;">✓ Slot: ${slotName.toUpperCase()}</p>`:''}
          </div>`;
        slot.onclick = () => this._assignRelicToSlot(book.id);
      } else {
        slot.innerHTML = `<span class="inv-emoji">🔒</span><span class="inv-name">???</span>`;
      }
      grid.appendChild(slot);
    });
  },

  _assignRelicToSlot(bookId) {
    const s = getSave();
    const pending = s._pendingRelicSlot || 'top';
    const slotKey = `relic_${pending}`;

    // Toggle: if already in this slot, remove it
    if (s[slotKey] === bookId) { s[slotKey] = null; }
    else { s[slotKey] = bookId; }
    delete s._pendingRelicSlot;
    putSave(s);
    this.renderCharacter();
  },

  // ── Book achievements ───────────────────────────────────
  _renderAchievements(completed) {
    const grid = document.getElementById('achievements-grid');
    if (!grid) return;
    grid.innerHTML = '';
    const countEl = document.getElementById('ach-count');
    if (countEl) countEl.textContent = `${completed.length} / 66`;

    BOOKS.forEach(book => {
      const isDone = isBookCompleted(book.id);
      const chip   = document.createElement('div');
      chip.className = `achievement-chip${isDone?' unlocked':' locked-chip'}`;
      chip.innerHTML = isDone ? `
        <span class="ach-icon">${book.item.emoji}</span>
        <div>
          <p class="ach-name">${book.achievement.title}</p>
          <p class="ach-desc">${book.achievement.desc}</p>
        </div>` : `
        <span class="ach-icon">🔒</span>
        <div>
          <p class="ach-name" style="color:var(--text3)">???</p>
          <p class="ach-desc">Completa ${book.name} para revelar.</p>
        </div>`;
      grid.appendChild(chip);
    });
  },

  // ── Particles (landing + center stage) ─────────────────
  _spawnParticles() {
    const c = document.getElementById('particles');
    if (!c) return;
    for (let i=0; i<30; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}vh;animation-duration:${8+Math.random()*12}s;animation-delay:${Math.random()*8}s;width:${1+Math.random()*2}px;height:${1+Math.random()*2}px;`;
      c.appendChild(p);
    }
  },

  _spawnCenterParticles() {
    const c = document.getElementById('char-center-particles');
    if (!c || c.childElementCount > 5) return; // only once
    for (let i=0; i<20; i++) {
      const p = document.createElement('div');
      p.className = 'char-particle';
      const size = 1 + Math.random()*2.5;
      p.style.cssText = `
        left:${20+Math.random()*60}%;
        bottom:${Math.random()*30}%;
        width:${size}px; height:${size}px;
        animation-duration:${6+Math.random()*10}s;
        animation-delay:${Math.random()*6}s;`;
      c.appendChild(p);
    }
  },
};

// ════════════════════════════════════════════════════════════
// RELIC EFFECTS  — what each item does when equipped
// ════════════════════════════════════════════════════════════
const RELIC_EFFECTS = {
  genesis:      '🍎 +10% XP en libros del AT',
  exodo:        '🪨 Desbloquea acceso anticipado a 1 libro',
  levitico:     '🕯️ Doble XP en días consecutivos de lectura',
  numeros:      '🧭 Muestra % de avance en todos los libros',
  deuteronomio: '📜 Recordatorio diario de lectura activado',
  josue:        '🪨 +15% XP en libros históricos',
  jueces:       '🦁 Resistencia al estado Hueco (+2 días)',
  rut:          '🌾 +5% XP global permanente',
  samuel1:      '🪃 Capítulos de Salmos cuentan doble XP',
  samuel2:      '🏹 +20% XP en libros poéticos',
  reyes1:       '💎 Desvela el nombre del siguiente personaje',
  reyes2:       '🔥 +10% XP en libros proféticos',
  cronicas1:    '🎺 Logros de grupo dan +50 XP extra',
  cronicas2:    '🏛️ Progreso visible sin abrir el libro',
  esdras:       '🔨 Libros completados otorgan +1 reliquia',
  nehemias:     '🧱 Estado Hueco tarda 10 días (no 7)',
  ester:        '👑 +25% XP al completar un libro de una vez',
  job:          '⚖️ XP de capítulos difíciles ×1.5',
  salmos:       '🪕 +15% XP en todos los capítulos',
  proverbios:   '🕊️ Un proverbio diario como notificación',
  eclesiastes:  '🌀 Muestra reflexión aleatoria de tus notas',
  cantares:     '🌹 El personaje equipado gana aura dorada',
  isaias:       '🪶 +20% XP en evangelios',
  jeremias:     '🏺 Capítulos leídos no se pueden desmarcar',
  lamentaciones:'💧 XP no se pierde en estado Hueco',
  ezequiel:     '🌊 Visiones: revela imagen de personaje bloq.',
  daniel:       '🗿 +30% XP en libros del NT',
  oseas:        '💍 +10% XP en cartas de Pablo',
  joel:         '🌧️ Doble XP primer capítulo de cada libro',
  amos:         '⚖️ Logros de grupo se desbloquean antes',
  abdias:       '🏔️ Libros de 1 capítulo dan 50 XP fijo',
  jonas:        '🐋 +15% XP si lees fuera de tu zona horaria',
  miqueas:      '🌄 Personaje secundario requiere solo 1.5× lectura',
  nahum:        '⚡ +20% XP al completar un libro sin pausas',
  habacuc:      '🗼 Estado Hueco avisa 2 días antes',
  sofonias:     '🌅 Primer libro del día da +10 XP extra',
  hageo:        '🏗️ Muestra personaje bloqueado próximo',
  zacarias:     '🐴 Visiones: partículas especiales en el escenario',
  malaquias:    '☀️ +25% XP al terminar el AT completo',
  mateo:        '⭐ +10% XP en los 4 Evangelios',
  marcos:       '🐂 Capítulos se marcan con un click',
  lucas:        '🕊️ +15% XP en Hechos',
  juan:         '🌊 Glow azul en el escenario del personaje',
  hechos:       '🔥 +20% XP en cartas generales',
  romanos:      '⚖️ XP base de todos los capítulos +5',
  corintios1:   '💌 Reliquias de cartas de Pablo ×1.25 XP',
  corintios2:   '💪 Capítulos difíciles (>40 vers.) dan +10 XP',
  galatas:      '🔓 Desbloquea 1 libro bloqueado a elección',
  efesios:      '🛡️ +15% XP cuando el personaje está equipado',
  filipenses:   '🎁 Doble XP los domingos',
  colosenses:   '✨ Todos los ítems del inventario visibles',
  tesalonicenses1:'🎺 Alerta de nivel próximo a alcanzar',
  tesalonicenses2:'⏳ Nivel de XP se muestra en el nav siempre',
  timoteo1:     '📣 +10% XP en cartas pastorales',
  timoteo2:     '🏁 Bonificación al terminar el NT: +200 XP',
  tito:         '🏛️ Organiza libros por % de avance',
  filemon:      '🤝 +5% XP global acumulado',
  hebreos:      '⛩️ +20% XP en cartas generales',
  santiago:     '🔨 Capítulos con reflexión escrita +5 XP',
  pedro1:       '🪨 +10% XP en todas las cartas',
  pedro2:       '🔦 Revela descripción de próximo logro',
  juan1:        '❤️ +15% XP en todos los libros del NT',
  juan2:        '📩 Libro del día resaltado en la timeline',
  juan3:        '🏠 Personajes bloqueados muestran silueta',
  judas:        '⚔️ +30% XP al leer 2 o más capítulos por día',
  apocalipsis:  '🌟 +50% XP en todo después de completar la Biblia',
};

// ════════════════════════════════════════════════════════════
// RELIC SAVE HELPERS  (4 named slots)
// ════════════════════════════════════════════════════════════
// Override getEquipped to use named diamond slots
function getEquipped() {
  const s = getSave();
  return {
    charId:      s._equippedChar    || null,
    relic_top:   s.relic_top        || null,
    relic_left:  s.relic_left       || null,
    relic_right: s.relic_right      || null,
    relic_bottom:s.relic_bottom     || null,
  };
}

// ════════════════════════════════════════════════════════════
// CHAR TABS MODULE
// ════════════════════════════════════════════════════════════
const CharTabs = {
  show(tabId) {
    ['character','inventory','achievements'].forEach(id => {
      document.getElementById(`tab-${id}`).classList.toggle('active', id===tabId);
      document.getElementById(`tabpanel-${id}`).classList.toggle('active', id===tabId);
    });
    if (tabId === 'character') App.renderCharacter();
  }
};

// ════════════════════════════════════════════════════════════
// BOOT
// ════════════════════════════════════════════════════════════
App._spawnParticles();
