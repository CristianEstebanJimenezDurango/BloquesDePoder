import "./style.css";

/* ==========================================================================
   BLOQUES DE PODER — Interactividad principal (Vite + vanilla ES6)
   Configuración centralizada de rutas reales para GitHub Pages / local
   ========================================================================== */

const asset = (file) => `${import.meta.env.BASE_URL}assets/${encodeURI(file)}`;

const MEDIA_ASSETS = {
  // Texturas de fondo rotativas (ubicadas en public/assets/)
  textures: [
    asset("textura-1.jpg"),
    asset("textura-2.jpg"),
    asset("textura-3.jpg")
  ],
  // Banner panorámico real opcional (dejar vacío "" para mostrar el fondo fallback)
  banner: asset("banner-mural.jpg"),
  // Fotografías reales opcionales para las 3 acciones del caso
  caseImages: [
    asset("Imagen-A.jpg"),
    asset("Imagen-B.jpg"),
    asset("Imagen-C.jpg")
  ],
  // Íconos SVG para los 8 mosaicos y el emblema del banner (public/assets/icons/)
  partIcons: {
    R: asset("icons/resumen.svg"),
    P: asset("icons/problema.svg"),
    C: asset("icons/concepto.svg"),
    O: asset("icons/objetivos.svg"),
    EA: asset("icons/estadodelarte.svg"), // Verifica coincidencia exacta en disco (p. ej. "icon restado del arte.svg")
    ME: asset("icons/marco.svg"),
    MP: asset("icons/mapa.svg"),
    EW: asset("icons/ecosistema.svg")
  },
  // Video experimental: soporta URL de YouTube/Vimeo o archivo .mp4 local
  // Si está vacío "", se ejecuta la animación HTML5 Canvas
  experimentalVideo: "https://www.youtube.com/embed/pLQV4fg0fnI?si=RITZfyOZ4fasyBJ-",
  // Galería de 9 láminas (reemplazables por archivos WebP/JPG en public/assets/)
  gallery: [
    asset("galeria-01.jpg"),
    asset("galeria-02.jpg"),
    asset("galeria-03.jpg"),
    asset("galeria-04.jpg"),
    asset("galeria-05.jpg"),
    asset("galeria-06.jpg"),
    asset("galeria-07.jpg"),
    asset("galeria-08.jpg"),
    asset("galeria-09.jpg")
  ],
  // Archivos descargables (nombre exacto de public/assets/)
  downloads: {
    pdf: asset("Bloques de poder - Digital.pdf"),
    ppt: asset("Bloques-de-poder-Presentacion.pptx"),
    pasacalles: asset("Bloques-de-poder-Pasacalles.pdf")
  }
};

/* ==========================================================================
   DATOS VERBATIM DE BLOQUES DE PODER (PDF + POSTER)
   ========================================================================== */

const CASE_ACTIONS = [
  {
    id: 0,
    actionLabel: "Acción 1",
    date: "12 de septiembre de 2020",
    title: "“Nos están matando”",
    slogan: "NOS ESTÁN MATANDO!!",
    accent: "#f2ede2",
    outline: "#831a1e",
    text: "En plena emergencia sanitaria, la indignación pudo más que el confinamiento. Más de setenta personas —artistas, grafiteros, gestores culturales y realizadores audiovisuales— se reunieron en Medellín para intervenir cerca de 250 metros de muro sobre la vía regional del barrio La Paralela con la frase “Nos están matando”. La acción, organizada por la Comunidad de Pintura Callejera, fue una denuncia directa frente a los asesinatos sistemáticos de jóvenes, líderes sociales, firmantes de paz, mujeres, indígenas y defensores de derechos humanos, así como frente a la postura del Gobierno nacional ante esas muertes."
  },
  {
    id: 1,
    actionLabel: "Acción 2",
    date: "31 de diciembre de 2024",
    title: "“Nos están matando” (retoma)",
    slogan: "NOS ESTÁN MATANDO!!",
    accent: "#b8b4ad",
    outline: "#c4421a",
    text: "Antes de que cerrara el año, y tras el borrado del mural por la Alcaldía, la comunidad lo repintó como acto de dignidad y reafirmación política. En menos de 24 horas, artistas, grafiteros y ciudadanos se articularon, consiguieron materiales —pinturas, aerosoles, brochas, rodillos— y restauraron la frase en el mismo lugar. La rematerialización de la obra era en sí misma el mensaje: el mural regresaba para reclamar memoria de las víctimas, justicia ante el asesinato continuado de artistas y líderes sociales, y libertad creativa para inscribir en el espacio público exigencias de paz y no repetición."
  },
  {
    id: 2,
    actionLabel: "Acción 3",
    date: "9 de enero de 2025",
    title: "“El arte no se calla”",
    slogan: "EL ARTE NO SE CALLA",
    accent: "#feee00",
    outline: "#211915",
    text: "Luego de que un concejal del partido Centro Democrático borrara nuevamente el mural, artistas, grafiteros, realizadores audiovisuales, activistas, docentes e influenciadores políticos contestaron el 9 de enero con una nueva intervención: los rostros de Débora Arango, Pedro Nel Gómez y Jaime Garzón tomaron el muro junto a la frase “El arte no se calla”. La acción fue un rechazo explícito a la intervención del político, una denuncia de las formas violentas de silenciamiento y un llamado de atención sobre el uso distorsionado de mecanismos que históricamente los pueblos han empleado para disputar en la calle las políticas e injusticias de los gobiernos. El mural, amplificado por medios de comunicación alternativos y masivos, permanece hasta hoy."
  }
];

// Flechas bidireccionales curvas (rojo = retorno, espresso = avance)
const ECO_ARROW_DOWN = `
  <svg viewBox="0 0 80 76" class="eco-arrow-svg eco-arrow-svg--down" aria-hidden="true">
    <path d="M43 66 Q24 42 21 12" fill="none" stroke="#831a1e" stroke-width="4.6" stroke-linecap="round"/>
    <path d="M16 22.5 L21 12 L28 21" fill="none" stroke="#831a1e" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M34 10 Q37 40 56 64" fill="none" stroke="#211915" stroke-width="4.6" stroke-linecap="round"/>
    <path d="M45 60 L56 64 L54.5 52.5" fill="none" stroke="#211915" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`;

const ECO_ARROW_UP = `
  <svg viewBox="0 0 80 76" class="eco-arrow-svg eco-arrow-svg--up" aria-hidden="true">
    <path d="M41 12 Q46 38 25 65" fill="none" stroke="#831a1e" stroke-width="4.6" stroke-linecap="round"/>
    <path d="M26 53.5 L25 65 L36 60.5" fill="none" stroke="#831a1e" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M38 65 Q59 38 54 12" fill="none" stroke="#211915" stroke-width="4.6" stroke-linecap="round"/>
    <path d="M50 23 L54 12 L62 21" fill="none" stroke="#211915" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`;

const PRESENTATION_PARTS = {
  R: {
    code: "R",
    title: "Resumen",
    html: `
      <div class="panel-prose">
        <p>La investigación creación propone comprender el graffiti mural como un artefacto comunicativo, estético y político que se constituye como una tecnología de la memoria frente a las lógicas tradicionales que suelen excluir o impedir las expresiones que utilizan individualidades y colectividades para comunicarse desde las calles. Centrado en el caso de las inscripciones “Nos están matando” y “El arte no se calla” en la Comuna 5 Castilla (Medellín), el proyecto analiza cómo estas consignas —pintadas, borradas y repintadas— condensan la resistencia colectiva y formas del duelo ante las crisis de derechos humanos en Colombia. Mediante perspectivas y herramientas de reconstrucción, análisis crítico de discursos multimodales y multimediales, laboratorios de apropiación y sistematización de memorias mediáticas, esta propuesta busca señalar que la manifestación artística y política constituye una narrativa transmedia, un documento expandido y un archivo afectivo. De este modo, el proyecto desde lo conceptual y empírico pretende rematerializar registros y medios dispersos en dispositivos creativos entretejidos —una plataforma digital, un fotolibro y una exposición museográfica—, al experimentar y transformar acciones y remediaciones en representaciones semiótico discursivas: visuales, textuales y gráficas, las cuales reivindican a quienes realizan estas prácticas como agentes de apuestas estético-políticas y de reparación simbólica.</p>
      </div>
    `
  },
  P: {
    code: "P",
    title: "Problema",
    html: `
      <div class="panel-prose">
        <p>La incapacidad de los marcos documentales y comunicativos tradicionales —anclados en nociones canónicas de estabilidad, orden y autoría fija— para capturar, conservar e interpretar la naturaleza efímera, colectiva y en constante disputa del graffiti mural político contemporáneo. El caso de los macro murales evidencia esta grieta: al transitar entre la pintura, la borradura institucional y la repintada (cada momento con su consecuente viralización digital), los acontecimientos generan formas sígnicas de expresión o un material disperso, inestable y líquido (compuesto por capas de pintura, fotografías, videos y debates en redes) que los circuitos y algoritmos suelen marginar. Ante este vacío, el proyecto plantea la urgencia de experimentar enfoques y convergencias de medios para asumir el graffiti como registro narrativo, memoria subterránea y vestigio (residual) de la realidad. De este modo, se busca conceptualizar, diseñar y aplicar herramientas capaces de asir estas prácticas, transformando restos en fuentes documentales y dispositivos de conocimiento, derecho a la ciudad, y recuperación intermedial en el contexto de la movilización creativa, las luchas gráficas y el (pos)conflicto colombiano.</p>
      </div>
    `
  },
  C: {
    code: "C",
    title: "Concepto",
    html: `
      <div class="panel-prose">
        <p>El graffiti mural de letras gigantes (estilo “bloques”) “Nos están matando” y “El arte no se calla”. Surgido en 2020 como una denuncia y acto de resistencia colectiva frente al asesinato sistemático de líderes sociales y la violencia estatal, este macromural se convirtió en un complejo palimpsesto de resistencia que, entre 2024 y 2025, enfrentó tanto debates internos con la crew internacional 1UP, la censura de la administración distrital y el borrado por cuenta propia de un concejal del partido de derecha Centro Democrático. Lejos de ser silenciados por estos intentos de “limpieza”, la red de artistas, grafiteros y colectivos contestó mediante la autogestión, la retoma, los comunicados, y la viralización de sus acciones y posturas. Este pulso estético y político, que llegó a escalar hasta el debate de la agenda presidencial, demuestra la potencia del postgraffiti como infraestructura de comunicación alternativa que cuenta con estrategias para existir ante los intentos de eliminación del paisaje urbanalizado.</p>
      </div>
    `
  },
  O: {
    code: "O",
    title: "Objetivos",
    html: `
      <div class="panel-prose">
        <p>Resignificar las categorías de narrativa y documento mediante una investigación creación que estudia los graffitis murales “Nos están matando” y “El arte no se calla”, como signos inestables, narrativas transmedia y documentos expandidos, cuyo ciclo de vida —aparición, borradura y repintada— en el espacio público de Medellín (2020–2025) opera como disputa de memorias de re-existencia en contextos de posconflicto. Para lograrlo, se articulan cuatro horizontes claros:</p>
        <ol class="objectives-list">
          <li><span class="obj-num">1</span><span>Fundamentar conceptual y empíricamente el valor del graffiti como un archivo poroso mediante el cruce de la semiótica, las ciencias de la información y los estudios de memoria.</span></li>
          <li><span class="obj-num">2</span><span>Construir un corpus multiforme que sistematice los rastros materiales y digitales del muro, así como laboratorios de apropiación colectiva y conversaciones en profundidad con los actores sobre estas huellas sígnicas.</span></li>
          <li><span class="obj-num">3</span><span>Crear narrativas expandidas que rematerialicen este archivo en dispositivos estético comunicativos —una plataforma digital, un fotolibro y una exposición—.</span></li>
          <li><span class="obj-num">4</span><span>Validar el modelo de investigación creación junto a la academia, organizaciones de derechos humanos, y el gremio del graffiti y el arte urbano.</span></li>
        </ol>
        <p>De este modo, la investigación explora temas que cruzan artes, comunicaciones, memorias y conocimiento situado, transformando las expresiones de la calle en herramientas legítimas y fuentes documentales de reparación simbólica, justicia social y construcción de paz.</p>
      </div>
    `
  },
  EA: {
    code: "EA",
    title: "Estado del arte",
    html: `
      <div class="panel-prose">
        <p>Se analizó un corpus global de 87 estudios especializados mediante el Plan de Análisis Maestro (PAM) y la Metodología de Estado del Arte Semiautomático Integrado (MEASI), revelando un amplio interés desde diversas disciplinas por el campo del graffiti, y un desplazamiento epistémico que transita de la criminología punitiva (teoría de las ventanas rotas) hacia marcos posestructuralistas, geografías radicales y estéticas decoloniales.</p>
      </div>

      <div class="stats-layout">
        <div class="stat-group">
          <h4>Distribución del Corpus</h4>
          <div class="bar-row">
            <div class="bar-label"><span>Prioridad Alta</span><span class="bar-value">49.4%</span></div>
            <div class="bar-track"><div class="bar-fill" data-width="49.4%"></div></div>
            <p class="bar-note">Peritaje forense local e investigación creación.</p>
          </div>
          <div class="bar-row">
            <div class="bar-label"><span>Prioridad Media</span><span class="bar-value">34.5%</span></div>
            <div class="bar-track"><div class="bar-fill" data-width="34.5%"></div></div>
            <p class="bar-note">Marcos político-semióticos comparados como Chile y Grecia.</p>
          </div>
          <div class="bar-row">
            <div class="bar-label"><span>Prioridad Baja</span><span class="bar-value">16.1%</span></div>
            <div class="bar-track"><div class="bar-fill" data-width="16.1%"></div></div>
            <p class="bar-note">Taxonomías materiales del trazo.</p>
          </div>
        </div>

        <div class="stat-group">
          <h4>Enfoque metodológico</h4>
          <div class="bar-row">
            <div class="bar-label"><span>Cualitativo puro</span><span class="bar-value">88.5%</span></div>
            <div class="bar-track"><div class="bar-fill" data-width="88.5%"></div></div>
          </div>
          <div class="bar-row">
            <div class="bar-label"><span>Mixto</span><span class="bar-value">11.5%</span></div>
            <div class="bar-track"><div class="bar-fill" data-width="11.5%"></div></div>
          </div>
          <p class="bar-note" style="margin-top:0.75rem; font-size:0.86rem;">Las herramientas tradicionales como la iconografía e iconología coexisten con metodologías forenses, estudios críticos y cartografías colaborativas, asociadas a experimentaciones y código abierto.</p>
        </div>
      </div>

      <div class="panel-prose">
        <p><strong style="color:var(--yellow);">Sesgo de supervivencia:</strong> Las fuentes advierten la extrema vulnerabilidad del dato material primario debido a la velocidad de la asepsia urbana. Esto obliga al investigador a operar una curaduría del muro real, dependiendo de los multimodos y multimedios de la remediación en interfaces virtuales o muros digitales, para neutralizar la censura en el espacio público.</p>
        <p><strong style="color:var(--yellow);">Categorías de extracción:</strong> A partir de un zoom temático —a las consignas— y espacial —en Medellín— se valoraron 16 estudios del Estado del arte, extrayéndose cinco categorías:</p>
      </div>

      <ul class="ea-categories">
        <li><strong>Ciudad de muros, duelo de paredes:</strong> El muro arquitectónico entendido como una trinchera de fricción dialéctica, corporal y cromática.</li>
        <li><strong>Ciclo material (pintar-borrar-repintar):</strong> La inscripción y reinvención constante de la superficie como memorias impedidas que provocan y deslegitiman el accionar institucional.</li>
        <li><strong>Disputas estéticas sobre los espacios:</strong> El uso del macro muralismo de shock y la escala cenital de la imagen drone como mecanismos de interrupción de la ciudad, efectos y afectos digitales parte de los sistemas sígnicos urbanalizados.</li>
        <li><strong>Red de prácticas históricas:</strong> Contranarrativas territoriales y afectivas, estéticas de re-existencia y representaciones del duelo y las memorias que confrontan de forma directa los necroterritorios y el higienismo.</li>
        <li><strong>Imagen como rastro:</strong> El registro documental y transmedia de la consigna que otorga presencia óntica radical a los cuerpos y rostros ausentes, actuando como un indicio inapelable de reparación y no repetición, al dar presencia a la ausencia.</li>
      </ul>

      <div class="panel-prose">
        <p>El estado del arte expresa que, si bien el graffiti es objeto de múltiples aproximaciones como práctica cultural, comunicativa y artística, el caso estudiado permanece escasamente documentado, interpretado y rematerializado. Esta ausencia otorga originalidad, relevancia y pertinencia a la propuesta de investigación creación, al generar formas de conocer y experimentar entonadas desde las comunicaciones, las memorias y las narrativas alrededor de las disputas estéticas y simbólicas por la reparación, la verdad y el espacio público.</p>
      </div>
    `
  },
  ME: {
    code: "ME",
    title: "Marco experimental",
    html: `
      <div class="matrix-wrap">
        <table class="matrix-table">
          <thead>
            <tr>
              <th>Estrategias</th>
              <th>Acciones experimentales</th>
              <th>Instrumentos y registros</th>
              <th>Conocimiento posible (incluyendo el error)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Estrategias" class="matrix-strategy">Rastreos</td>
              <td data-label="Acciones experimentales">Recolección y catalogación de vestigios</td>
              <td data-label="Instrumentos y registros">Bitácora del residuo / Ficha autoral / Diario reflexivo</td>
              <td data-label="Conocimiento posible (incluyendo el error)">Qué memorias han sobrevivido, cuáles han sido borradas y por qué</td>
            </tr>
            <tr>
              <td data-label="Estrategias" class="matrix-strategy">Resignificados</td>
              <td data-label="Acciones experimentales">Conversaciones, bricolaje, collage, recorridos, reconstrucción material, ensayos</td>
              <td data-label="Instrumentos y registros">Protocolo de conversación / Cuaderno de proceso / Bitácora curatorial</td>
              <td data-label="Conocimiento posible (incluyendo el error)">Cómo circulan y se transforman las memorias en narrativas al pasar por manos distintas</td>
            </tr>
            <tr>
              <td data-label="Estrategias" class="matrix-strategy">Rematerializaciones</td>
              <td data-label="Acciones experimentales">Desarrollo de Archivo híbrido, fotolibro, exposición, vídeos, dibujos, códices, web-memoria</td>
              <td data-label="Instrumentos y registros">Repositorio / Memoria editorial, audiovisual, ilustrada y expográfica / Glosario colaborativo / Sistematización</td>
              <td data-label="Conocimiento posible (incluyendo el error)">Qué formas sostienen las prácticas estéticas, la memoria política y cuáles cuestionan, incomodan o provocan</td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  },
  MP: {
    code: "MP",
    title: "Mapa de plataformas",
    html: `
      <div class="panel-prose">
        <p>Cruces de tecnologías (modalidades y medialidades) y dimensiones (analógicas y digitales).</p>
      </div>
      <div class="platform-dims">
        <div class="platform-dim platform-dim--root">
          <h4>El canal matriz (Plataforma)</h4>
          <ul>
            <li>Sitio Web (Repositorio de memorias, interacciones y convergencias – 9 micrositios).</li>
          </ul>
        </div>
        <div class="platform-dim">
          <h4>Dimensión digital</h4>
          <ul>
            <li>Redes sociales (X, Facebook, Instagram, TikTok, etc., para pauta y orgánico).</li>
            <li>Plataforma de mensajería (WhatsApp y Telegram para redes de difusión).</li>
          </ul>
        </div>
        <div class="platform-dim">
          <h4>Dimensión editorial y gráfica (Soportes análogos/BTL)</h4>
          <ul>
            <li>Poster (Contiene y condensa en modo textual, gráfico y visual).</li>
            <li>Publicaciones tipo fanzines (Dispositivo físico).</li>
            <li>Stickers y Afiches (Promoción callejera urbana).</li>
            <li>Códigos QR (Puente tecnológico).</li>
          </ul>
        </div>
        <div class="platform-dim">
          <h4>Dimensión territorial</h4>
          <ul>
            <li>Espacios de Co-creación y Apropiación Social del Conocimiento como conversaciones, laboratorios y recorridos (Conexión socioespacial y comunitaria).</li>
          </ul>
        </div>
        <div class="platform-dim">
          <h4>Dimensión académica</h4>
          <ul>
            <li>Espacios de circulación (Coloquios, seminarios, diálogos de saberes, exposiciones).</li>
            <li>Publicación de ponencias, artículos e intervenciones.</li>
          </ul>
        </div>
      </div>
    `
  },
  EW: {
    code: "EW",
    title: "Ecosistema web: Canal matriz",
    html: `
      <div class="panel-prose">
        <p>Una plataforma red: Portal compuesto por 9 micrositios interconectados que articulan investigación, creación, resignificados, rematerializaciones, participación y mediaciones.</p>
      </div>
      <div class="eco-flow-wrap">
        <div class="eco-flow-card" role="region" aria-label="Diagrama de flujo del ecosistema web">
          <div class="eco-flow-grid">
            <!-- Fila superior (4 nodos) -->
            <button type="button" class="eco-stage-node eco-node--provocar" data-eco="provocar" aria-pressed="false">
              <span class="eco-node-title">PROVOCAR</span>
              <span class="eco-node-sub">(Muro)</span>
            </button>

            <button type="button" class="eco-stage-node eco-node--narrar" data-eco="narrar" aria-pressed="false">
              <span class="eco-node-title">NARRAR</span>
              <span class="eco-node-sub">(Fotolibro · Audiovisuales · Dibujos · Expografías)</span>
            </button>

            <button type="button" class="eco-stage-node eco-node--reflexionar" data-eco="reflexionar" aria-pressed="false">
              <span class="eco-node-title">REFLEXIONAR</span>
              <span class="eco-node-sub">(Anaquel)</span>
            </button>

            <button type="button" class="eco-stage-node eco-node--retornar" data-eco="retornar" aria-pressed="false">
              <span class="eco-node-title">RETORNAR <span class="eco-node-bracket">[MURO]</span></span>
              <span class="eco-node-sub">(Nuevos archivos, rematerializaciones y memorias)</span>
            </button>

            <!-- Conectores curvos bidireccionales -->
            <div class="eco-arrow eco-arrow--1" aria-hidden="true">${ECO_ARROW_DOWN}</div>
            <div class="eco-arrow eco-arrow--2" aria-hidden="true">${ECO_ARROW_UP}</div>
            <div class="eco-arrow eco-arrow--3" aria-hidden="true">${ECO_ARROW_DOWN}</div>
            <div class="eco-arrow eco-arrow--4" aria-hidden="true">${ECO_ARROW_UP}</div>
            <div class="eco-arrow eco-arrow--5" aria-hidden="true">${ECO_ARROW_DOWN}</div>
            <div class="eco-arrow eco-arrow--6" aria-hidden="true">${ECO_ARROW_UP}</div>

            <!-- Fila inferior (3 nodos) -->
            <button type="button" class="eco-stage-node eco-node--coleccionar" data-eco="coleccionar" aria-pressed="false">
              <span class="eco-node-title">COLECCIONAR</span>
              <span class="eco-node-bracket">[PRESERVAR]</span>
              <span class="eco-node-sub">(Archivo Afectivo del caso y el proceso)</span>
            </button>

            <button type="button" class="eco-stage-node eco-node--activar" data-eco="activar" aria-pressed="false">
              <span class="eco-node-title">ACTIVAR</span>
              <span class="eco-node-bracket">[PARTICIPAR]</span>
              <span class="eco-node-sub">(Glosario · Laboratorios · Recorridos)</span>
            </button>

            <button type="button" class="eco-stage-node eco-node--nombrar" data-eco="nombrar" aria-pressed="false">
              <span class="eco-node-title">NOMBRAR</span>
              <span class="eco-node-sub">(Comunidad)</span>
            </button>
          </div>
        </div>

        <div class="eco-detail" id="ecoDetail" aria-live="polite">
          <span class="eco-detail-kicker">Portal red</span>
          <h4>Canal matriz · 9 micrositios</h4>
          <p>Haz clic en cualquiera de las 7 estaciones del diagrama para leer su función dentro del ecosistema. Vuelve a hacer clic sobre la estación activa para regresar a esta vista general.</p>
        </div>
      </div>
    `
  }
};

const ECO_NODES = {
  canal: {
    kicker: "Portal red",
    title: "Canal matriz · 9 micrositios",
    desc: "Portal compuesto por 9 micrositios interconectados que articulan investigación, creación, resignificados, rematerializaciones, participación y mediaciones."
  },
  provocar: {
    kicker: "Eje de apertura",
    title: "PROVOCAR (Muro)",
    desc: "Punto de entrada y fricción visual donde la consigna pública interrumpe el paisaje urbanalizado e invita a leer el muro como acontecimiento político."
  },
  narrar: {
    kicker: "Rematerializaciones",
    title: "NARRAR",
    desc: "Fotolibro, audiovisuales, dibujos y expografías que recomponen los registros dispersos en narrativas expandidas y experiencias sensibles."
  },
  reflexionar: {
    kicker: "Producción crítica",
    title: "REFLEXIONAR (Anaquel)",
    desc: "Biblioteca de ensayos, ponencias, artículos y marcos teóricos que fundamentan el graffiti como documento expandido y tecnología de la memoria."
  },
  retornar: {
    kicker: "Ciclo abierto",
    title: "RETORNAR [MURO]",
    desc: "Nuevos archivos, rematerializaciones y memorias que devuelven la reflexión al espacio callejero y reactivan el ciclo pintar–borrar–repintar."
  },
  coleccionar: {
    kicker: "Resguardo activo",
    title: "COLECCIONAR [PRESERVAR]",
    desc: "Archivo afectivo del caso y del proceso: capas de pintura, registros fotográficos, videos, comunicados y huellas digitales frente a la asepsia urbana."
  },
  activar: {
    kicker: "Apropiación social",
    title: "ACTIVAR [PARTICIPAR]",
    desc: "Glosario colaborativo, laboratorios de apropiación y recorridos guiados que enlazan la plataforma digital con el territorio y sus comunidades."
  },
  nombrar: {
    kicker: "Voz situada",
    title: "NOMBRAR (Comunidad)",
    desc: "Espacio para las voces de grafiteros, colectivos, habitantes y defensores de derechos humanos que sostienen la memoria viva de la Comuna 5 Castilla."
  }
};

const GALLERY_PLATES = [
  { label: "01 · 2020", title: "Panorámica aérea — La Paralela", desc: "Vista cenital de los ~250 metros intervenidos sobre la vía regional en septiembre de 2020.", word: "NOS ESTÁN", bg: "#1c1512", fg: "#f2ede2", accent: "#831a1e" },
  { label: "02 · BLOQUE", title: "Construcción tipográfica estilo bloques", desc: "Letras monumentales delineadas en negro y rojo para garantizar lectura cenital y vehicular.", word: "MATANDO!!", bg: "#261b18", fg: "#feee00", accent: "#831a1e" },
  { label: "03 · CALLE", title: "Acción colectiva — 12 de septiembre", desc: "Más de setenta artistas, grafiteros, gestores culturales y realizadores reunidos en pandemia.", word: "COMUNA 5", bg: "#181412", fg: "#f2ede2", accent: "#feee00" },
  { label: "04 · BORRADURA", title: "Huella del primer blanqueamiento", desc: "Capas institucionales de pintura gris sobre la consigna original antes de su retoma.", word: "BORRAR", bg: "#2c2927", fg: "#c9c0ae", accent: "#831a1e" },
  { label: "05 · RETOMA", title: "31 de diciembre de 2024 — Menos de 24 horas", desc: "La comunidad articula pinturas, aerosoles, brochas y rodillos para restaurar el mensaje.", word: "REPINTAR", bg: "#211915", fg: "#f2ede2", accent: "#c4421a" },
  { label: "06 · CENSURA", title: "Segunda disputa — Inicio de 2025", desc: "El borrado por cuenta propia de un concejal detona una respuesta nacional e internacional.", word: "DISPUTA", bg: "#1a1110", fg: "#831a1e", accent: "#feee00" },
  { label: "07 · 2025", title: "“El arte no se calla” — 9 de enero", desc: "Los rostros de Débora Arango, Pedro Nel Gómez y Jaime Garzón se suman al muro amarillo.", word: "EL ARTE", bg: "#211915", fg: "#feee00", accent: "#831a1e" },
  { label: "08 · ARCHIVO", title: "Transferencia y residuo material", desc: "Rematerialización editorial de fotogramas y capas cromáticas en clave de investigación creación.", word: "NO SE CALLA", bg: "#2a1816", fg: "#feee00", accent: "#f2ede2" },
  { label: "09 · MEMORIA", title: "Tránsito nocturno — Avenida Regional", desc: "Persistencia del muro como tecnología de la memoria y derecho a la ciudad en Medellín.", word: "MEMORIA", bg: "#120d0b", fg: "#feee00", accent: "#831a1e" }
];

/* ==========================================================================
   UTILIDADES: GENERADOR DE SVG ARTÍSTICO PARA FALLBACKS Y CACHÉ DE IMÁGENES
   ========================================================================== */

const loadedImages = new Set();
const failedImages = new Set();

function createMuralSvg(slogan, subtext, bg, fg, outline, index) {
  const stripeOffset = (index * 37) % 120;
  return `
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="g${index}" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="7" r="1" fill="${fg}" opacity="0.16"/>
          <circle cx="17" cy="19" r="0.8" fill="${outline}" opacity="0.22"/>
        </pattern>
      </defs>
      <rect width="800" height="600" fill="${bg}"/>
      <!-- Textura muro / ladrillo sutil -->
      <path d="M0,${240 + (index % 3) * 18} Q400,${195 + (index % 2) * 24} 800,${235 - (index % 3) * 14} L800,430 Q400,475 0,425 Z" fill="#171210" stroke="${outline}" stroke-width="3" opacity="0.92"/>
      <rect x="0" y="${260 - stripeOffset * 0.2}" width="800" height="14" fill="${outline}" opacity="0.25"/>
      <rect width="800" height="600" fill="url(#g${index})"/>
      <!-- Líneas viales inferiores -->
      <line x1="0" y1="505" x2="800" y2="490" stroke="${fg}" stroke-width="3" stroke-dasharray="36 22" opacity="0.45"/>
      <text x="50%" y="346" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="${slogan.length > 14 ? 72 : 96}" letter-spacing="4" fill="${fg}" stroke="${outline}" stroke-width="10" paint-order="stroke">${slogan}</text>
      <text x="50%" y="405" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="18" letter-spacing="4" fill="${fg}" opacity="0.82">${subtext}</text>
      <!-- Chorreados -->
      <g fill="${outline}" opacity="0.62">
        <rect x="${120 + stripeOffset}" y="356" width="6" height="58" rx="3"/>
        <rect x="${134 + stripeOffset}" y="356" width="4" height="34" rx="2"/>
        <rect x="${610 - stripeOffset * 0.6}" y="356" width="5" height="48" rx="2.5"/>
      </g>
      <text x="28" y="48" font-family="Space Grotesk, sans-serif" font-size="14" letter-spacing="3" fill="${fg}" opacity="0.6">MEDELLÍN · LA PARALELA</text>
    </svg>
  `;
}

function tryLoadRealImage(url, onSuccess) {
  if (!url || failedImages.has(url)) return;
  if (loadedImages.has(url)) {
    onSuccess(url);
    return;
  }
  const img = new Image();
  img.onload = () => {
    loadedImages.add(url);
    onSuccess(url);
  };
  img.onerror = () => {
    failedImages.add(url);
  };
  img.src = url;
}

function toYouTubeEmbedUrl(url) {
  if (!url) return "";
  try {
    const parsed = new URL(url);
    let id = "";
    if (parsed.hostname.includes("youtu.be")) {
      id = parsed.pathname.slice(1).split("/")[0];
    } else if (parsed.pathname.startsWith("/embed/")) {
      id = parsed.pathname.split("/embed/")[1].split("/")[0];
    } else if (parsed.pathname.startsWith("/shorts/")) {
      id = parsed.pathname.split("/shorts/")[1].split("/")[0];
    } else {
      id = parsed.searchParams.get("v") || "";
    }
    if (!id) return url;
    const origin = parsed.hostname.includes("youtube-nocookie")
      ? "https://www.youtube-nocookie.com"
      : "https://www.youtube.com";
    return `${origin}/embed/${id}?rel=0`;
  } catch {
    return url;
  }
}

/* ==========================================================================
   1. TEXTURAS DE FONDO PROCEDURALES + ROTACIÓN AUTOMÁTICA
   ========================================================================== */

function generateProceduralTexture(variant) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 576;
  const ctx = canvas.getContext("2d");

  if (variant === 0) {
    // Textura 1: negro profundo con rayones finos diagonales y motas de polvo
    ctx.fillStyle = "#080706";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < 4200; i++) {
      const a = Math.random() * 0.22;
      ctx.fillStyle = `rgba(242,237,226,${a})`;
      ctx.fillRect(Math.random() * 1024, Math.random() * 576, Math.random() < 0.9 ? 1.3 : 2.4, 1.3);
    }
    ctx.strokeStyle = "rgba(242,237,226,0.18)";
    for (let s = 0; s < 14; s++) {
      ctx.lineWidth = Math.random() * 1.1 + 0.4;
      ctx.beginPath();
      const x = Math.random() * 1024;
      const y = Math.random() * 576;
      ctx.moveTo(x, y);
      ctx.lineTo(x + (Math.random() - 0.5) * 420, y + (Math.random() - 0.5) * 280);
      ctx.stroke();
    }
  } else if (variant === 1) {
    // Textura 2: concreto/estuco carbón erosionado con trazos verticales
    ctx.fillStyle = "#100e0d";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let x = 0; x < 1024; x += 6) {
      const alpha = Math.random() * 0.08;
      ctx.fillStyle = `rgba(180,175,168,${alpha})`;
      ctx.fillRect(x, 0, Math.random() * 12 + 2, 576);
    }
    for (let i = 0; i < 9500; i++) {
      const g = Math.floor(Math.random() * 120 + 60);
      ctx.fillStyle = `rgba(${g},${g - 4},${g - 8},${Math.random() * 0.14})`;
      ctx.fillRect(Math.random() * 1024, Math.random() * 576, Math.random() * 3 + 1, Math.random() * 2 + 1);
    }
  } else {
    // Textura 3: placa fotográfica oscura con bordes blancos raspados
    ctx.fillStyle = "#0e0c0b";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < 2400; i++) {
      ctx.fillStyle = `rgba(242,237,226,${Math.random() * 0.1})`;
      ctx.fillRect(Math.random() * 1024, Math.random() * 576, 1.5, 1.5);
    }
    ctx.strokeStyle = "rgba(242,237,226,0.58)";
    for (let b = 0; b < 4; b++) {
      ctx.lineWidth = 2 + Math.random() * 4;
      ctx.setLineDash([20 + Math.random() * 40, 8 + Math.random() * 20]);
      ctx.strokeRect(4 + b * 2, 4 + b * 2, 1016 - b * 4, 568 - b * 4);
    }
    ctx.setLineDash([]);
    ctx.fillStyle = "rgba(242,237,226,0.42)";
    for (let k = 0; k < 220; k++) {
      const edge = k % 4;
      if (edge === 0) ctx.fillRect(Math.random() * 1024, Math.random() * 14, Math.random() * 18, 2);
      if (edge === 1) ctx.fillRect(Math.random() * 1024, 562 + Math.random() * 14, Math.random() * 18, 2);
      if (edge === 2) ctx.fillRect(Math.random() * 14, Math.random() * 576, 2, Math.random() * 18);
      if (edge === 3) ctx.fillRect(1010 + Math.random() * 14, Math.random() * 576, 2, Math.random() * 18);
    }
  }
  return canvas.toDataURL("image/jpeg", 0.85);
}

function initBackgroundTextures() {
  const layers = [
    document.getElementById("texLayer0"),
    document.getElementById("texLayer1"),
    document.getElementById("texLayer2")
  ];
  const buttons = Array.from(document.querySelectorAll(".tex-btn"));
  const pauseBtn = document.getElementById("texPauseBtn");
  const pauseIcon = document.getElementById("texPauseIcon");

  layers.forEach((layer, idx) => {
    // Fallback procedural inmediato (funciona sin archivos externos)
    layer.style.backgroundImage = `url("${generateProceduralTexture(idx)}")`;
    // Si el archivo real existe en public/assets/textura-X.jpg, lo reemplaza suavemente
    tryLoadRealImage(MEDIA_ASSETS.textures[idx], (url) => {
      layer.style.backgroundImage = `url("${url}")`;
    });
  });

  let current = 0;
  let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer = null;

  function setTexture(index) {
    current = ((index % layers.length) + layers.length) % layers.length;
    layers.forEach((l, i) => l.classList.toggle("is-active", i === current));
    buttons.forEach((b, i) => b.classList.toggle("is-active", i === current));
  }

  function updatePauseUi() {
    pauseBtn.setAttribute("aria-pressed", String(paused));
    pauseIcon.innerHTML = paused
      ? '<polygon points="6,4 20,12 6,20"></polygon>'
      : '<rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect>';
  }

  function startRotation() {
    stopRotation();
    if (!paused) {
      timer = window.setInterval(() => setTexture(current + 1), 7500);
    }
  }

  function stopRotation() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setTexture(Number(btn.dataset.tex));
      startRotation();
    });
  });

  pauseBtn.addEventListener("click", () => {
    paused = !paused;
    updatePauseUi();
    startRotation();
  });

  updatePauseUi();
  startRotation();
}

/* ==========================================================================
   2. BANNER CON PARALLAX SUTIL + ÍCONO DE ESTADO DEL ARTE EN EL EMBLEMA
   ========================================================================== */

function initBanner() {
  const realImg = document.getElementById("bannerRealImg");
  const artwork = document.getElementById("bannerArtwork");
  const bannerIcon = document.getElementById("banner-ea-icon");

  // Reutiliza MEDIA_ASSETS.partIcons.EA sin volver a codificar la URI
  if (bannerIcon && MEDIA_ASSETS.partIcons.EA) {
    bannerIcon.src = MEDIA_ASSETS.partIcons.EA;
  }

  tryLoadRealImage(MEDIA_ASSETS.banner, (url) => {
    realImg.src = url;
    realImg.hidden = false;
    artwork.hidden = true;
  });

  const parallax = document.getElementById("bannerParallax");
  if (!parallax || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      const rect = parallax.getBoundingClientRect();
      const shift = Math.max(-24, Math.min(24, (rect.top - window.innerHeight * 0.25) * -0.05));
      parallax.style.setProperty("--banner-shift", `${shift}px`);
      ticking = false;
    });
  }, { passive: true });
}

/* ==========================================================================
   3. IMÁGENES CASO (3 TARJETAS + LIGHTBOX)
   ========================================================================== */

function initCaseCards() {
  const grid = document.getElementById("caseGrid");
  grid.innerHTML = CASE_ACTIONS.map((item, idx) => `
    <button type="button" class="case-card" role="listitem" data-case-idx="${idx}" aria-label="Abrir ${item.actionLabel}: ${item.title}">
      <div class="case-visual" id="caseVisual${idx}">
        ${createMuralSvg(item.slogan, item.date.toUpperCase(), "#211915", item.accent, item.outline, idx)}
        <span class="case-date-pill">${item.date}</span>
      </div>
      <div class="case-body">
        <span class="case-action-label">${item.actionLabel}</span>
        <h3 class="case-title">${item.title}</h3>
        <p class="case-excerpt">${item.text}</p>
        <span class="case-cta">Leer narrativa →</span>
      </div>
    </button>
  `).join("");

  CASE_ACTIONS.forEach((item, idx) => {
    tryLoadRealImage(MEDIA_ASSETS.caseImages[idx], (url) => {
      const container = document.getElementById(`caseVisual${idx}`);
      const img = document.createElement("img");
      img.src = url;
      img.alt = `${item.actionLabel} — ${item.title} (${item.date})`;
      const oldSvg = container.querySelector("svg");
      if (oldSvg) oldSvg.replaceWith(img);
    });
  });

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".case-card");
    if (!card) return;
    openLightbox("case", Number(card.dataset.caseIdx));
  });
}

/* ==========================================================================
   4. PARTES PRESENTACIÓN (8 MOSAICOS CON ÍCONOS SVG, ARIA Y BARRAS ANIMADAS)
   ========================================================================== */

function initPresentationTabs() {
  const row = document.getElementById("tilesRow");
  const tabs = Array.from(row.querySelectorAll(".part-tile"));
  const stage = document.getElementById("presentationStage");

  // Asigna cada archivo SVG de public/assets/icons/ como imagen directa
  tabs.forEach((tab) => {
    const iconEl = tab.querySelector(".tile-icon");
    const iconUrl = MEDIA_ASSETS.partIcons[tab.dataset.part];
    if (iconEl && iconUrl) {
      iconEl.src = iconUrl;
    }
  });

  function renderPart(code) {
    const data = PRESENTATION_PARTS[code];
    if (!data) return;

    tabs.forEach((t) => {
      const active = t.dataset.part === code;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
      t.tabIndex = active ? 0 : -1;
    });

    const iconUrl = MEDIA_ASSETS.partIcons[code];
    const headingIcon = iconUrl
      ? `<img class="panel-heading-icon" src="${iconUrl}" alt="" aria-hidden="true">`
      : "";

    stage.innerHTML = `
      <article class="part-panel" role="tabpanel" id="panel-${code}" aria-labelledby="tab-${code}">
        <div class="panel-header">
          <div class="panel-heading-group">
            ${headingIcon}
            <h3 class="panel-heading">${data.title}</h3>
          </div>
          <span class="panel-code-tag">${data.code}</span>
        </div>
        ${data.html}
      </article>
    `;

    // Animar barras de Estado del arte al activar EA
    if (code === "EA") {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          stage.querySelectorAll(".bar-fill").forEach((bar) => {
            bar.style.width = bar.dataset.width || "0%";
          });
        }, 60);
      });
    }

    // Conectar nodos interactivos del flujo Ecosistema web
    if (code === "EW") {
      const detail = stage.querySelector("#ecoDetail");
      const nodes = Array.from(stage.querySelectorAll(".eco-stage-node"));
      let activeKey = null;

      const selectNode = (key) => {
        const nextKey = activeKey === key ? "canal" : key;
        const info = ECO_NODES[nextKey];
        if (!info) return;
        activeKey = nextKey === "canal" ? null : nextKey;

        nodes.forEach((n) => {
          const isActive = n.dataset.eco === activeKey;
          n.classList.toggle("is-active", isActive);
          n.setAttribute("aria-pressed", String(isActive));
        });

        detail.innerHTML = `
          <span class="eco-detail-kicker">${info.kicker}</span>
          <h4>${info.title}</h4>
          <p>${info.desc}</p>
        `;
      };

      nodes.forEach((node) => {
        node.addEventListener("click", () => selectNode(node.dataset.eco));
      });
    }
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => renderPart(tab.dataset.part));
    tab.addEventListener("keydown", (ev) => {
      if (ev.key === "ArrowRight") {
        ev.preventDefault();
        tabs[(idx + 1) % tabs.length].focus();
        tabs[(idx + 1) % tabs.length].click();
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        tabs[(idx - 1 + tabs.length) % tabs.length].focus();
        tabs[(idx - 1 + tabs.length) % tabs.length].click();
      }
    });
  });

  renderPart("R");
}

/* ==========================================================================
   5. VIDEO EXPERIMENTAL (EMBED EXTERNO O ANIMACIÓN CANVAS DEL CICLO)
   ========================================================================== */

function initExperimentalVideo() {
  const extMount = document.getElementById("videoExternalMount");
  const canvasWrap = document.getElementById("videoCanvasWrap");
  const src = (MEDIA_ASSETS.experimentalVideo || "").trim();

  if (src) {
    extMount.hidden = false;
    canvasWrap.hidden = true;
    const isYouTube =
      src.includes("youtube.com") ||
      src.includes("youtu.be") ||
      src.includes("youtube-nocookie.com");
    const isVimeo = src.includes("vimeo.com");

    if (isYouTube || isVimeo) {
      const iframe = document.createElement("iframe");
      iframe.src = isYouTube ? toYouTubeEmbedUrl(src) : src;
      iframe.title = "Video experimental — Bloques de poder";
      iframe.loading = "lazy";
      iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      iframe.setAttribute(
        "allow",
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      );
      iframe.allowFullscreen = true;
      extMount.replaceChildren(iframe);
    } else {
      const video = document.createElement("video");
      video.src = src;
      video.controls = true;
      video.playsInline = true;
      extMount.replaceChildren(video);
    }
    return;
  }

  const canvas = document.getElementById("expVideoCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const phaseBtns = Array.from(document.querySelectorAll(".phase-btn"));
  const playBtn = document.getElementById("videoPlayBtn");
  const fsBtn = document.getElementById("videoFullscreenBtn");
  const timelineFill = document.getElementById("videoTimelineFill");

  const CYCLE_MS = 12000;
  let elapsed = 0;
  let lastTime = performance.now();
  let rafId = null;
  let playing = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setPhaseButtons(p) {
    phaseBtns.forEach((b, i) => b.classList.toggle("is-active", i === p));
  }

  function updatePlayUi() {
    playBtn.textContent = playing ? "Pausar" : "Reproducir";
    playBtn.setAttribute("aria-pressed", String(!playing));
  }

  function renderScene() {
    const progress = elapsed / CYCLE_MS;
    const phase = Math.min(2, Math.floor(progress * 3));
    const localT = (progress * 3) - phase;
    setPhaseButtons(phase);
    timelineFill.style.width = `${(progress * 100).toFixed(2)}%`;

    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = "#16110f";
    ctx.fillRect(0, 0, w, h);

    // Franja del muro de La Paralela
    ctx.fillStyle = "#221a16";
    ctx.beginPath();
    ctx.moveTo(0, 120);
    ctx.quadraticCurveTo(w * 0.5, 68, w, 125);
    ctx.lineTo(w, 435);
    ctx.quadraticCurveTo(w * 0.5, 480, 0, 425);
    ctx.closePath();
    ctx.fill();

    // Grano sutil de aerosol / película
    for (let i = 0; i < 65; i++) {
      ctx.fillStyle = i % 2 === 0 ? "rgba(254,238,0,0.08)" : "rgba(242,237,226,0.06)";
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    if (phase === 0) {
      const revealW = Math.min(w, w * (0.1 + localT * 1.05));
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, revealW, h);
      ctx.clip();
      ctx.font = "900 108px Anton, Impact, sans-serif";
      ctx.lineWidth = 10;
      ctx.strokeStyle = "#831a1e";
      ctx.strokeText("NOS ESTÁN MATANDO!!", w / 2, h * 0.46);
      ctx.fillStyle = "#f2ede2";
      ctx.fillText("NOS ESTÁN MATANDO!!", w / 2, h * 0.46);
      ctx.restore();

      ctx.font = "700 18px Space Grotesk, sans-serif";
      ctx.fillStyle = "#feee00";
      ctx.fillText("ACCIÓN 1 · 12 DE SEPTIEMBRE DE 2020 · ~250 METROS DE MURO", w / 2, 62);
    } else if (phase === 1) {
      ctx.font = "900 108px Anton, Impact, sans-serif";
      ctx.lineWidth = 10;
      ctx.strokeStyle = "#831a1e";
      ctx.strokeText("NOS ESTÁN MATANDO!!", w / 2, h * 0.46);
      ctx.fillStyle = "#f2ede2";
      ctx.fillText("NOS ESTÁN MATANDO!!", w / 2, h * 0.46);

      const wipeW = w * Math.min(1, localT * 1.15);
      ctx.fillStyle = "rgba(42, 36, 33, 0.92)";
      ctx.fillRect(0, 128, wipeW, 290);
      ctx.fillStyle = "#831a1e";
      ctx.fillRect(wipeW - 10, 120, 10, 306);

      ctx.font = "700 18px Space Grotesk, sans-serif";
      ctx.fillStyle = "#f2ede2";
      ctx.fillText("CENSURA, BORRADO Y RETOMA EN MENOS DE 24 HORAS · 2024", w / 2, 62);
    } else {
      ctx.font = "900 108px Anton, Impact, sans-serif";
      ctx.fillStyle = "rgba(131,26,30,0.22)";
      ctx.fillText("NOS ESTÁN MATANDO!!", w / 2, h * 0.42);

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, w * Math.min(1, 0.08 + localT * 1.12), h);
      ctx.clip();
      ctx.font = "900 112px Anton, Impact, sans-serif";
      ctx.lineWidth = 14;
      ctx.strokeStyle = "#211915";
      ctx.strokeText("EL ARTE NO SE CALLA", w / 2, h * 0.47);
      ctx.fillStyle = "#feee00";
      ctx.fillText("EL ARTE NO SE CALLA", w / 2, h * 0.47);
      ctx.restore();

      ctx.font = "700 18px Space Grotesk, sans-serif";
      ctx.fillStyle = "#feee00";
      ctx.fillText("ACCIÓN 3 · 9 DE ENERO DE 2025 · DÉBORA ARANGO · PEDRO NEL GÓMEZ · JAIME GARZÓN", w / 2, 62);
    }

    // Líneas viales inferiores
    ctx.strokeStyle = "rgba(254, 238, 0, 0.35)";
    ctx.setLineDash([28, 22]);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, h - 98);
    ctx.lineTo(w, h - 98);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function tick(now) {
    const dt = now - lastTime;
    lastTime = now;
    elapsed = (elapsed + dt) % CYCLE_MS;
    renderScene();
    if (playing) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  function startLoop() {
    if (rafId !== null) return;
    lastTime = performance.now();
    rafId = window.requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  phaseBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.phase);
      elapsed = idx * (CYCLE_MS / 3) + 200;
      renderScene();
    });
  });

  playBtn.addEventListener("click", () => {
    playing = !playing;
    updatePlayUi();
    if (playing) {
      startLoop();
    } else {
      stopLoop();
    }
  });

  fsBtn.addEventListener("click", () => {
    const frame = document.getElementById("videoFrame");
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (frame.requestFullscreen) {
      frame.requestFullscreen().catch(() => {});
    }
  });

  updatePlayUi();
  renderScene();
  if (playing) startLoop();
}

/* ==========================================================================
   6. GALERÍA FOTOS — ACORDEÓN DE FRANJAS VERTICALES
   ========================================================================== */

let activeGalleryIndex = 3; // Empieza con una franja central desplegada (fiel al boceto)

function initSlatGallery() {
  const container = document.getElementById("slatGallery");
  const idxLabel = document.getElementById("galleryIndexLabel");
  const totalLabel = document.getElementById("galleryTotalLabel");
  const titleEl = document.getElementById("galleryActiveTitle");
  const descEl = document.getElementById("galleryActiveDesc");
  const openBtn = document.getElementById("galleryOpenLightboxBtn");

  totalLabel.textContent = String(GALLERY_PLATES.length).padStart(2, "0");

  container.innerHTML = GALLERY_PLATES.map((plate, idx) => `
    <button type="button" class="slat-item ${idx === activeGalleryIndex ? "is-active" : ""}" data-slat-idx="${idx}" aria-label="Ver lámina ${idx + 1}: ${plate.title}">
      ${createMuralSvg(plate.word, plate.label, plate.bg, plate.fg, plate.accent, idx + 10)}
      <div class="slat-overlay">
        <span class="slat-vertical-tag">${plate.label}</span>
      </div>
      <span class="slat-active-badge">${plate.label}</span>
    </button>
  `).join("");

  GALLERY_PLATES.forEach((plate, idx) => {
    tryLoadRealImage(MEDIA_ASSETS.gallery[idx], (url) => {
      const slat = container.querySelector(`[data-slat-idx="${idx}"]`);
      if (!slat) return;
      const img = document.createElement("img");
      img.src = url;
      img.alt = `${plate.title} — ${plate.desc}`;
      const oldSvg = slat.querySelector("svg");
      if (oldSvg) oldSvg.replaceWith(img);
    });
  });

  function setActiveSlat(idx) {
    activeGalleryIndex = ((idx % GALLERY_PLATES.length) + GALLERY_PLATES.length) % GALLERY_PLATES.length;
    Array.from(container.querySelectorAll(".slat-item")).forEach((el, i) => {
      el.classList.toggle("is-active", i === activeGalleryIndex);
    });
    const current = GALLERY_PLATES[activeGalleryIndex];
    idxLabel.textContent = String(activeGalleryIndex + 1).padStart(2, "0");
    titleEl.textContent = current.title;
    descEl.textContent = current.desc;
  }

  container.addEventListener("click", (e) => {
    const slat = e.target.closest(".slat-item");
    if (!slat) return;
    const idx = Number(slat.dataset.slatIdx);
    if (idx === activeGalleryIndex) {
      openLightbox("gallery", idx);
    } else {
      setActiveSlat(idx);
    }
  });

  container.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveSlat(activeGalleryIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveSlat(activeGalleryIndex - 1);
    }
  });

  openBtn.addEventListener("click", () => openLightbox("gallery", activeGalleryIndex));
  setActiveSlat(activeGalleryIndex);
}

/* ==========================================================================
   7. LIGHTBOX COMPARTIDO (IMÁGENES CASO + GALERÍA FOTOS)
   ========================================================================== */

let lightboxState = { mode: "case", index: 0 };

function openLightbox(mode, index) {
  lightboxState = { mode, index };
  renderLightbox();
  const lb = document.getElementById("lightbox");
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("lightboxClose").focus();
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  lb.hidden = true;
  document.body.style.overflow = "";
}

function renderLightboxMedia(media, realUrl, altText, fallbackSvg) {
  if (realUrl && loadedImages.has(realUrl)) {
    media.innerHTML = `<img src="${realUrl}" alt="${altText}">`;
    return;
  }
  media.innerHTML = fallbackSvg;
  tryLoadRealImage(realUrl, (url) => {
    media.innerHTML = `<img src="${url}" alt="${altText}">`;
  });
}

function renderLightbox() {
  const media = document.getElementById("lightboxMedia");
  const tag = document.getElementById("lightboxTag");
  const title = document.getElementById("lightboxTitle");
  const desc = document.getElementById("lightboxDesc");

  if (lightboxState.mode === "case") {
    const item = CASE_ACTIONS[lightboxState.index];
    tag.textContent = `${item.actionLabel} · ${item.date}`;
    title.textContent = item.title;
    desc.textContent = item.text;
    renderLightboxMedia(
      media,
      MEDIA_ASSETS.caseImages[lightboxState.index],
      item.title,
      createMuralSvg(item.slogan, item.date.toUpperCase(), "#211915", item.accent, item.outline, lightboxState.index + 30)
    );
  } else {
    const plate = GALLERY_PLATES[lightboxState.index];
    tag.textContent = `Lámina ${lightboxState.index + 1} / ${GALLERY_PLATES.length} · ${plate.label}`;
    title.textContent = plate.title;
    desc.textContent = plate.desc;
    renderLightboxMedia(
      media,
      MEDIA_ASSETS.gallery[lightboxState.index],
      plate.title,
      createMuralSvg(plate.word, plate.label, plate.bg, plate.fg, plate.accent, lightboxState.index + 40)
    );
  }
}

function stepLightbox(delta) {
  const total = lightboxState.mode === "case" ? CASE_ACTIONS.length : GALLERY_PLATES.length;
  lightboxState.index = (lightboxState.index + delta + total) % total;
  renderLightbox();
}

function initLightbox() {
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxBackdrop").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightboxNext").addEventListener("click", () => stepLightbox(1));

  document.addEventListener("keydown", (e) => {
    const lb = document.getElementById("lightbox");
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });
}

/* ==========================================================================
   8. BOTONES DE DESCARGA (PDF, PPT, PASACALLES)
   ========================================================================== */

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.hidden = false;
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 4200);
}

function initDownloads() {
  const labels = {
    pdf: "PDF digital",
    ppt: "presentación PPT",
    pasacalles: "Pasacalles gráfico"
  };

  document.querySelectorAll("[data-dl-key]").forEach((anchor) => {
    const key = anchor.dataset.dlKey;
    const href = MEDIA_ASSETS.downloads[key];
    const displayHref = href ? decodeURI(href) : "";
    if (href) {
      anchor.setAttribute("href", href);
    }

    anchor.addEventListener("click", async (ev) => {
      if (!href) {
        ev.preventDefault();
        showToast(`No hay ruta configurada para ${labels[key]}.`);
        return;
      }
      if (window.location.protocol === "file:") {
        showToast(`Ubica tu archivo de ${labels[key]} en "${displayHref}" para activar la descarga directa.`);
        return;
      }
      try {
        const res = await fetch(href, { method: "HEAD" });
        if (!res.ok) {
          ev.preventDefault();
          showToast(`Archivo aún no cargado en el servidor: ${displayHref}`);
        }
      } catch {
        ev.preventDefault();
        showToast(`Ubica tu archivo de ${labels[key]} en "${displayHref}" para activar la descarga.`);
      }
    });
  });
}

/* ==========================================================================
   INICIALIZACIÓN
   ========================================================================== */

function boot() {
  initBackgroundTextures();
  initBanner();
  initCaseCards();
  initPresentationTabs();
  initExperimentalVideo();
  initSlatGallery();
  initLightbox();
  initDownloads();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
