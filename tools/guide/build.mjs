// Generate the runtime JSON and the text edition from the same public sources.
// Run from the draft root with node tools/guide/build.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { core, groups } from './core.mjs';
import claude from './claude.mjs';
import codex from './codex.mjs';
import practica from './practica.mjs';
import profundiza from './profundiza.mjs';
import bases from './bases.mjs';
import repaso from './repaso.mjs';
import archive from './archive.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const read = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
const write = (p, value) => {
  const file = path.join(root, p);
  const data = typeof value === 'string' ? value.trim() + '\n' : JSON.stringify(value, null, 2) + '\n';
  if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === data) return;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, data);
};
const site = read('site-config.json');
const domain = site.domain;
const cdn = 'https://assets.zoolandingpage.com.mx/' + domain + '/shared/draft-assets/';
const edition = '28 de diciembre de 2026';
const items = [...core, ...claude, ...codex, ...practica, ...profundiza, ...bases];
const catalog = Object.fromEntries(items.map((l) => [l.slug, l]));
const order = groups.flatMap((g) => g.slugs);
assert.deepEqual(items.map((t) => t.slug).sort(), [...order].sort());
assert.equal(new Set(order).size, order.length);
const title = (id) => catalog[id].title;
const url = (id) => (id === 'default' ? '/' : '/' + id);
const pad = (n) => String(n).padStart(2, '0');
const name = 'Agent Lab';
const homeTitle = 'Claude Code y Codex';
const homeSummary =
  'Aprende a trabajar con agentes de IA, crea tus propias skills y comprueba lo que hacen. Empieza con un ejercicio de cinco minutos.';
const indexSummary =
  'Elige una lección o sigue el curso en orden. Cada práctica incluye un ejemplo que puedes probar y una respuesta para comparar.';
const docs =
  'https://raw.githubusercontent.com/LynxPardelle/draft-agent-guide-claude-codex-com/main/materiales/';
const ink = '#211c30',
  purple = '#5633b4',
  dim = '#514d60',
  cream = '#fff5e9',
  paper = '#fffdf9',
  lavender = '#eee9ff',
  line = '#dad4e1';
const serif = 'Georgia, "Times New Roman", serif',
  sans = '"Segoe UI", system-ui, sans-serif';
const frame = { width: 'min(1160px, 90%)', margin: '0 auto' };
const narrow = { width: 'min(840px, 89%)', margin: '0 auto' };
const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' };
const stack = (gap = '16px') => ({ display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap });
const action = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '48px',
  padding: '11px 20px',
  fontFamily: sans,
  fontSize: '1rem',
  lineHeight: '1.4',
  fontWeight: '650',
  textDecoration: 'none',
  borderRadius: '9px',
  border: '1px solid ' + purple,
  color: purple,
  background: paper,
  cursor: 'pointer',
  textAlign: 'left',
};
const primary = { ...action, color: '#fff', background: purple };
const small = { ...action, minHeight: '44px', fontSize: '0.96rem', padding: '9px 15px' };
const kicker = {
  color: purple,
  fontWeight: '750',
  textTransform: 'uppercase',
  fontSize: '0.78rem',
  letterSpacing: '0.115em',
  lineHeight: '1.5',
};
const display = {
  fontFamily: serif,
  color: ink,
  fontWeight: '500',
  fontSize: 'clamp(2.4rem,5vw,4.5rem)',
  letterSpacing: '-0.045em',
  lineHeight: '1.04',
  textWrap: 'balance',
};
const sectionTitle = {
  ...display,
  fontSize: 'clamp(1.85rem,3.2vw,2.55rem)',
  lineHeight: '1.13',
  letterSpacing: '-0.03em',
};
const lead = { fontSize: 'clamp(1.1rem,1.6vw,1.3rem)', lineHeight: '1.55', color: dim, maxWidth: '60ch' };
const hover = 'ank-filterHover-brightnessSD0_88ED ank-outlineOffsetFocus-4px';
const styles = { minWidth: '0', boxSizing: 'border-box', overflowWrap: 'anywhere' };
const combo = {
  checkBlock: ['ank-display-block ank-width-100per'],
  checkField: [
    'ank-display-flex ank-alignItems-center ank-gap-12px ank-color-titleColor ank-minHeight-44px ank-cursor-pointer',
  ],
  checkInput: ['ank-width-18px ank-height-18px ank-flexShrink-0'],
  labSearch: ['ank-width-100per ank-maxWidth-700px'],
  labInput: [
    'ank-width-100per ank-minHeight-54px ank-borderRadius-9px ank-border-1px__solid__accentColor ank-bg-bgColor ank-color-titleColor ank-paddingInline-16px ank-paddingBlock-12px ank-fontSize-1rem ank-outlineOffsetFocus-4px',
  ],
  labResults: [
    'ank-listStyle-none ank-margin-0 ank-padding-8px ank-display-flex ank-flexDirection-column ank-gap-4px ank-bg-bgColor ank-border-1px__solid__accentColor ank-borderRadius-8px ank-minWidth-240px ank-maxWidth-88vw ank-zIndex-1300 ank-maxHeight-48vh ank-overflow-auto',
  ],
  labResult: [
    'ank-width-100per ank-display-block ank-position-relative ank-minHeight-44px ank-paddingInline-12px ank-paddingBlock-8px ank-borderRadius-6px ank-border-none ank-bg-transparent ank-color-titleColor ank-fontSize-1rem ank-fontWeight-650 ank-textAlign-left ank-cursor-pointer ank-bgHover-secondaryBgColor',
  ],
  labStatus: ['ank-padding-10px ank-color-textColor'],
};
const defaultModal = read('fundamentos/variables.json').variables.ui.modals._default;
let list, ids, modalIds;
function node(id, type, config, more = {}) {
  assert(!ids.has(id), id);
  ids.add(id);
  list.push({ id, type, config: { id, ...config }, ...more });
  return id;
}
function box(id, components, style = {}, tag = 'div', condition, config = {}) {
  return node(
    id,
    'container',
    { tag, components: components.filter(Boolean), styles: { ...styles, ...style }, ...config },
    { condition },
  );
}
function txt(id, text, style = {}, tag = 'p', condition) {
  assert(typeof text === 'string' && text.trim(), id);
  return node(
    id,
    'text',
    {
      tag,
      text,
      styles: { ...styles, margin: '0', color: ink, fontSize: '1.08rem', lineHeight: '1.67', ...style },
    },
    { condition },
  );
}
function link(id, text, href, style = {}, condition) {
  const external = href.startsWith('https://');
  return node(
    id,
    'link',
    {
      text,
      href,
      classes: hover,
      styles: {
        ...styles,
        display: 'inline-flex',
        alignItems: 'center',
        minHeight: '44px',
        color: purple,
        fontWeight: '650',
        lineHeight: '1.4',
        textUnderlineOffset: '4px',
        ...style,
      },
      ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
    },
    { condition },
  );
}
function btn(id, label, eventInstructions, style = small, condition) {
  return node(
    id,
    'button',
    { label, type: 'button', classes: hover, styles: { ...styles, ...style } },
    { eventInstructions, condition },
  );
}
function scope(id, components, initialValues = {}, ariaLabel = 'Práctica interactiva') {
  return node(id, 'interaction-scope', { scopeId: id, tag: 'section', ariaLabel, components, initialValues });
}
function img(id, file, alt, style = {}, eager = false) {
  return node(id, 'media', {
    tag: 'image',
    src: cdn + file,
    alt,
    loading: eager ? 'eager' : 'lazy',
    fetchPriority: eager ? 'high' : 'auto',
    decoding: 'async',
    styles: { display: 'block', width: '100%', height: 'auto', ...style },
  });
}
function search() {
  return node(
    'buscar',
    'search-box',
    {
      minLength: 2,
      debounceMs: 100,
      collapsed: false,
      ariaLabel: 'Buscar una lección',
      placeholder: 'Busca por tema, por ejemplo «skills»',
      classes: 'labSearch',
      inputClasses: 'labInput',
      resultsClasses: 'labResults',
      resultItemClasses: 'labResult',
      statusItemClasses: 'labStatus',
      maxResults: 7,
      historyEnabled: false,
      suggestions: order.map((id) => ({
        id,
        label: title(id),
        description:
          catalog[id].summary +
          ' ' +
          id.replaceAll('-', ' ') +
          (id === 'taller-skills' ? ' taller de skills' : ''),
        href: url(id),
      })),
    },
    { eventInstructions: 'navigateToUrl:event.eventData.href,_self,top' },
  );
}
function head() {
  const nav = {
    color: ink,
    textDecoration: 'none',
    fontSize: 'clamp(0.91rem,1.5vw,1rem)',
    minHeight: '44px',
  };
  return box(
    'masthead',
    [
      box(
        'navigation',
        [
          link('brand', '✳  Agent Lab', '/', {
            ...nav,
            fontSize: '1.45rem',
            letterSpacing: '-0.04em',
            fontWeight: '800',
            color: purple,
          }),
          box(
            'navLinks',
            [
              link('toc', 'Índice', '/indice', nav),
              link('skills', 'Skills', '/skills-recomendados', nav),
              link('news', 'Novedades', '/novedades', nav),
              link('coach', 'Tutor IA', '/tutor-ia', { ...nav, color: purple }),
            ],
            { ...row, gap: 'clamp(14px,3vw,34px)' },
            'nav',
          ),
        ],
        {
          ...frame,
          ...row,
          justifyContent: 'space-between',
          gap: '0 18px',
          padding: 'clamp(7px,1.55vw,18px) 0',
        },
      ),
    ],
    { background: cream, borderBottom: '1px solid #e3d7cd' },
    'header',
  );
}
function foot() {
  return box(
    'footer',
    [
      box(
        'footContent',
        [
          link('footHome', '✳  Agent Lab', '/', {
            color: 'white',
            fontSize: '1.25rem',
            textDecoration: 'none',
          }),
          box(
            'footNav',
            [
              link('footIndex', 'Índice', '/indice', { color: 'white' }),
              link('footLibrary', 'Fuentes', '/biblioteca', { color: 'white' }),
              link('footTutor', 'Tutor IA', '/tutor-ia', { color: 'white' }),
            ],
            { ...row, gap: '22px' },
          ),
          txt('date', edition, { color: '#d9d0eb', fontSize: '0.95rem' }),
        ],
        { ...frame, ...row, padding: '32px 0', justifyContent: 'space-between' },
      ),
    ],
    { background: ink },
    'footer',
  );
}
function entry(id, slug, label, description) {
  return box(
    id,
    [
      txt(id + 'Index', label, { ...kicker, minWidth: '2.5em' }),
      box(
        id + 'Body',
        [
          link(id + 'Link', title(slug) + '  →', url(slug), {
            fontSize: 'clamp(1.18rem,2vw,1.45rem)',
            color: ink,
            fontWeight: '680',
            textDecoration: 'none',
            letterSpacing: '-0.025em',
          }),
          description &&
            txt(id + 'Desc', description, { fontSize: '1.02rem', color: dim, lineHeight: '1.55' }),
        ],
        { ...stack('2px'), flex: '1 1 0' },
      ),
    ],
    {
      ...row,
      flexWrap: 'nowrap',
      gap: 'clamp(8px,1.8vw,24px)',
      borderTop: '1px solid ' + line,
      padding: description ? '16px 0 21px' : '7px 0',
    },
  );
}
function home() {
  const hero = box(
    'cover',
    [
      box(
        'coverGrid',
        [
          box(
            'coverCopy',
            [
              txt('edition', 'Guía práctica de IA   /   Diciembre 2026', kicker),
              txt(
                'coverTitle',
                'Claude Code\ny Codex',
                {
                  ...display,
                  fontSize: 'clamp(2.95rem,7.85vw,6.65rem)',
                  whiteSpace: 'pre-line',
                  lineHeight: '0.99',
                },
                'h1',
              ),
              txt('pitch', homeSummary, { ...lead, maxWidth: '42ch' }),
              box(
                'startLinks',
                [
                  link('start', 'Empezar desde cero  →', '/primera-practica', primary),
                  link('all', 'Ver el índice', '/indice', {
                    ...action,
                    background: 'transparent',
                    border: '0',
                    padding: '10px 4px',
                    textDecoration: 'underline',
                  }),
                ],
                { ...row, gap: '6px 24px' },
              ),
            ],
            { ...stack('clamp(18px,2vw,28px)'), flex: '1.5 1 372px', padding: 'clamp(28px,5vw,72px) 0 16px' },
          ),
          box(
            'art',
            [
              img(
                'lynx',
                'lynx-guide-welcome.webp',
                'El lince de Agent Lab con su computadora y diagramas de trabajo.',
                {
                  height: 'clamp(242px,41vw,540px)',
                  objectFit: 'contain',
                  filter: 'brightness(1.09)',
                  mixBlendMode: 'multiply',
                },
                true,
              ),
            ],
            { flex: '1 1 280px', maxWidth: '100%', mixBlendMode: 'multiply' },
          ),
        ],
        { ...frame, ...row, gap: '12px 2vw', padding: 'clamp(4px,2vw,26px) 0 clamp(20px,3.2vw,48px)' },
      ),
    ],
    { background: cream },
    'section',
  );
  const news = box(
    'updates',
    [
      box(
        'updateText',
        [
          txt('newLabel', 'Al día', kicker),
          link('updatesLink', 'Qué cambió en Claude Code y Codex este diciembre  →', '/novedades', {
            color: ink,
            textDecoration: 'none',
            fontWeight: '600',
            fontSize: '1.07rem',
          }),
        ],
        { ...frame, ...row, padding: '12px 0', gap: '0 30px' },
      ),
    ],
    { background: lavender },
  );
  const tracks = box(
    'tracks',
    [
      box(
        'trackHeader',
        [
          txt('trackTitle', '¿Qué quieres hacer hoy?', sectionTitle, 'h2'),
          link('trackCatalog', order.length + ' lecciones  →', '/indice'),
        ],
        { ...row, justifyContent: 'space-between', paddingBottom: '22px' },
      ),
      ...[
        ['claude-code-codex', 'Compara las dos herramientas con el mismo archivo de práctica.'],
        ['skills-recomendados', 'Crea una habilidad, prueba cuándo se activa y corrige sus errores.'],
        ['metodo-equipo', 'Sigue nuestro proceso para revisar una web o preparar un artículo.'],
        ['diagnostico', 'Identifica un fallo frecuente y prepara una mejora que puedas deshacer.'],
        ['flashcards', 'Pon a prueba lo aprendido con 100 preguntas y respuestas.'],
      ].map(([slug, description], i) => entry('path' + i, slug, pad(i + 1), description)),
    ],
    { ...narrow, padding: 'clamp(44px,6vw,84px) 0' },
    'section',
  );
  const tutor = box(
    'tutorBand',
    [
      box(
        'tutorBody',
        [
          box(
            'tutorImage',
            [img('sticker', 'lynx-sticker-05-tablet.png', '', { maxWidth: '160px', margin: 'auto' })],
            { flex: '0 1 160px' },
          ),
          box(
            'tutorCopy',
            [
              txt('tutorTitle', 'Estudia con tu propia IA', sectionTitle, 'h2'),
              txt(
                'tutorInfo',
                'Dale una lección a tu asistente. Pídele una pista, intenta resolver el caso y comprueba qué aprendiste sin ayuda.',
              ),
              link('tutorButton', 'Preparar mi tutor  →', '/tutor-ia', { ...primary, justifySelf: 'start' }),
            ],
            { ...stack(), flex: '1 1 360px' },
          ),
        ],
        { ...narrow, ...row, gap: '20px 46px', padding: '46px 0' },
      ),
    ],
    { background: lavender },
    'section',
  );
  return [hero, news, tracks, tutor];
}

function banner(label, heading, summary, children = [], sticker) {
  return box(
    'intro',
    [
      box(
        'introBody',
        [
          box(
            'introCopy',
            [
              txt('unit', label, kicker),
              txt('lessonName', heading, display, 'h1'),
              txt('summary', summary, lead),
              ...children,
            ],
            { ...stack('18px'), flex: '4 1 470px' },
          ),
          sticker &&
            box(
              'sticker',
              [
                img(
                  'guideArt',
                  'lynx-sticker-' + sticker + '.png',
                  '',
                  { maxWidth: 'clamp(90px,17vw,200px)', clipPath: 'inset(3% 0 6%)', margin: 'auto' },
                  true,
                ),
              ],
              { flex: '1 1 136px' },
            ),
        ],
        { ...frame, ...row, padding: 'clamp(32px,5vw,74px) 0', gap: '15px 3vw' },
      ),
    ],
    { background: cream },
    'section',
  );
}
function indexPage() {
  let n = 0;
  return [
    banner('Guía completa   /   ' + order.length + ' lecciones', 'Índice de estudio', indexSummary, [
      search(),
    ]),
    box(
      'contents',
      groups.map((g, i) =>
        box(
          'chapter' + i,
          [
            txt('groupLabel' + i, 'Unidad ' + pad(i + 1), kicker),
            txt('groupName' + i, g.title, sectionTitle, 'h2'),
            txt('groupIntro' + i, g.description, { color: dim, paddingBottom: '12px' }),
            ...g.slugs.map((s) => entry('lesson' + ++n, s, pad(n))),
          ],
          { ...stack('6px') },
          'section',
        ),
      ),
      { ...narrow, ...stack('54px'), padding: '52px 0 80px' },
    ),
  ];
}
function codeBox(id, caption, code) {
  return box(
    id,
    [
      txt(id + 'Caption', caption || 'Ejemplo para copiar', {
        fontSize: '0.9rem',
        fontWeight: '650',
        color: '#d4c3ff',
      }),
      txt(id + 'Text', code, {
        whiteSpace: 'pre-wrap',
        userSelect: 'all',
        cursor: 'text',
        fontFamily: 'Consolas, "Courier New", monospace',
        color: '#fcf8ff',
        fontSize: '1rem',
        lineHeight: '1.64',
      }),
    ],
    {
      ...stack('12px'),
      borderRadius: '12px',
      padding: 'clamp(16px,3.2vw,30px)',
      background: '#272037',
      margin: '6px 0',
    },
  );
}
function selectable(id, options) {
  return scope(
    id,
    [
      box(
        id + 'Wrap',
        [
          box(
            id + 'Options',
            options.map(([label], i) => btn(id + 'Pick' + i, label, 'setScopeValue:issue,pick' + i)),
            row,
          ),
          ...options.map(([, advice, prompt, to], i) =>
            box(
              id + 'Result' + i,
              [
                txt(id + 'Explain' + i, advice),
                codeBox(id + 'Propose' + i, 'Petición para tu asistente', prompt + limits),
                link(id + 'Next' + i, title(to) + '  →', url(to)),
              ],
              { ...stack('14px'), padding: '18px 0' },
              'div',
              'all:scopeEq,values.issue,pick' + i,
              { ariaLive: 'polite' },
            ),
          ),
        ],
        stack(),
      ),
    ],
    { issue: 'pick0' },
    'Elige el problema que quieres resolver',
  );
}
const symptoms = [
  [
    'Olvida las reglas',
    'Revisa primero qué instrucciones llegan a la sesión. Guardar más reglas puede añadir contradicciones.',
    'Compara la regla «cita la fuente de cada fecha» con este fallo ficticio. La respuesta da una fecha sin indicar la ficha. Propón una regla de proyecto breve y dime cómo comprobar si mi herramienta la carga en una sesión nueva.',
    'contexto-memoria',
  ],
  [
    'Repito los mismos pasos',
    'Prueba un archivo de habilidad con una tarea de alcance muy reducido.',
    'Ayúdame a diseñar una skill que compare un anuncio con una ficha. Propón nombre, descripción y un SKILL.md mínimo. Pon un caso donde deba activarse y otro donde deba quedar fuera. Pregunta qué agente uso antes de sugerir una ruta.',
    'taller-skills',
  ],
  [
    'Afirma que hizo pruebas',
    'Introduce una distinción que puedas observar en el informe.',
    'Convierte «se ve bien en mi computadora» en un informe que separe escritorio, móvil y pruebas pendientes. Propón una regla que evite afirmar que se probó un dispositivo sin evidencia.',
    'mejora-tu-entorno',
  ],
  [
    'No puedo usar una función',
    'Identifica primero tu versión y tu interfaz. La disponibilidad puede depender de la cuenta.',
    'Pregúntame el nombre de la función, herramienta, versión e interfaz. Compara solo con el manual oficial. Distingue versión, plataforma, configuración y acceso. Si no puedes verificarlo, deja la duda abierta y sugiere una práctica manual.',
    'novedades',
  ],
];
const limits =
  ' Trabaja solo con lo que comparta aquí. No cambies archivos, cuentas ni permisos. Incluye una prueba y cómo deshacer la propuesta.';
function diagnostic() {
  return selectable('symptom', symptoms);
}
function reveal(id, question, hint, solution) {
  const buttons = box(
    id + 'Btns',
    [
      hint && btn(id + 'Hint', 'Ver pista', 'setScopeValue:show,hint'),
      btn(id + 'Answer', 'Ver respuesta', 'setScopeValue:show,answer', { ...small, ...primary }),
      btn(id + 'Close', 'Ocultar', 'setScopeValue:show,closed', small, 'all:scopeNeq,values.show,closed'),
    ],
    row,
  );
  return scope(
    id,
    [
      box(
        id + 'Content',
        [
          txt(id + 'Question', question, { fontWeight: '630', fontSize: '1.16rem', lineHeight: '1.5' }),
          buttons,
          box(
            id + 'Feedback',
            [
              hint && txt(id + 'Tip', hint, { color: purple }, 'p', 'all:scopeEq,values.show,hint'),
              txt(id + 'Solution', solution, { color: ink }, 'p', 'all:scopeEq,values.show,answer'),
            ],
            {},
            'div',
            undefined,
            { ariaLive: 'polite' },
          ),
        ],
        stack(),
      ),
    ],
    { show: 'closed' },
    'Comprueba tu respuesta',
  );
}
function flash() {
  const chapters = repaso.map((g, i) => {
    const qs = g.cards.map(([q, a], j) => {
      const key = 'flash' + i + 'q' + j;
      return box(
        key,
        [
          txt(key + 'Index', 'Tarjeta ' + (j + 1) + ' de ' + g.cards.length, kicker),
          txt(key + 'Title', q, { ...sectionTitle, fontSize: 'clamp(1.45rem,3vw,2.1rem)' }, 'h3'),
          box(
            key + 'Reveal',
            [
              btn(
                key + 'Open',
                'Ver respuesta',
                'setScopeValue:side,back',
                primary,
                'all:scopeEq,values.side,front',
              ),
              txt(key + 'Answer', a, {}, 'p', 'all:scopeEq,values.side,back'),
              btn(
                key + 'Hide',
                'Ocultar respuesta',
                'setScopeValue:side,front',
                small,
                'all:scopeEq,values.side,back',
              ),
            ],
            stack('12px'),
            'div',
            undefined,
            { ariaLive: 'polite' },
          ),
          box(
            key + 'Nav',
            [
              btn(
                key + 'Prev',
                '←  Anterior',
                'setScopeValue:side,front;setScopeValue:card,c' + ((j + g.cards.length - 1) % g.cards.length),
              ),
              btn(
                key + 'Next',
                j === g.cards.length - 1 ? 'Volver al inicio  ↺' : 'Siguiente  →',
                'setScopeValue:side,front;setScopeValue:card,c' + ((j + 1) % g.cards.length),
              ),
            ],
            { ...row, justifyContent: 'space-between' },
          ),
        ],
        stack('20px'),
        'div',
        'all:scopeEq,values.card,c' + j,
      );
    });
    return box(
      'deck' + i,
      [
        txt('deckHeading' + i, g.title, { color: purple, fontSize: '1.1rem', fontWeight: '700' }, 'h2'),
        ...qs,
      ],
      { ...stack('20px'), background: lavender, padding: 'clamp(18px,4vw,38px)', borderRadius: '14px' },
      'section',
      'all:scopeEq,values.deck,d' + i,
      { ariaLive: 'polite' },
    );
  });
  return scope(
    'deckSelector',
    [
      box(
        'cards',
        [
          box(
            'deckButtons',
            repaso.map((g, i) =>
              btn(
                'deckOption' + i,
                pad(i + 1) +
                  '  ' +
                  [
                    'Objetivo',
                    'Contexto',
                    'Proyecto',
                    'Skills',
                    'Permisos',
                    'RAG',
                    'MCP',
                    'Equipo',
                    'Pruebas',
                    'Publicar',
                  ][i],
                'setScopeValue:deck,d' + i + ';setScopeValue:card,c0;setScopeValue:side,front',
              ),
            ),
            { ...row, gap: '8px' },
          ),
          ...chapters,
        ],
        stack('24px'),
      ),
    ],
    { deck: 'd0', card: 'c0', side: 'front' },
    '100 tarjetas de estudio',
  );
}
function extra(id) {
  const data = archive[id];
  if (!data) return;
  const diagram = ![
    'flashcards',
    'mcp',
    'skills-recomendados',
    'skills-recomendados-casos',
    'apps-complementos',
  ].includes(id);
  const children = [];
  if (diagram) {
    const alt = 'Esquema de la lección «' + title(id) + '»';
    modalIds.push(
      box(
        'diagramPanel',
        [img('diagramLarge', data.diagram, alt, { maxHeight: '77vh', objectFit: 'contain' }, true)],
        { width: 'min(88vw, 1060px)', margin: '0' },
        'figure',
        'all:modalRefId,diagram',
      ),
    );
    children.push(
      node(
        'diagramButton',
        'button',
        {
          label: '',
          ariaLabel: 'Ampliar esquema',
          components: [img('diagramImage', data.diagram, alt, { borderRadius: '10px' })],
          styles: {
            display: 'block',
            width: '100%',
            padding: '0',
            border: '0',
            background: 'transparent',
            cursor: 'zoom-in',
          },
        },
        { eventInstructions: 'openModal:diagram,visual,image_lightbox,topic' },
      ),
    );
  }
  const tasks = data.tasks.map(([t, b, c], i) =>
    box(
      'extra' + i,
      [
        txt('extraTitle' + i, t, { fontWeight: '700' }, 'h3'),
        txt('extraText' + i, b),
        c && txt('extraCheck' + i, c, { color: dim, fontSize: '1rem' }),
      ],
      { ...stack('6px'), padding: '14px 0', borderTop: '1px solid ' + line },
    ),
  );
  children.push(
    scope(
      'extend',
      [
        box(
          'extendContent',
          [
            btn(
              'more',
              'Mostrar prácticas adicionales  +',
              'setScopeValue:mode,expanded',
              small,
              'all:scopeEq,values.mode,closed',
            ),
            btn(
              'less',
              'Ocultar prácticas adicionales  −',
              'setScopeValue:mode,closed',
              small,
              'all:scopeEq,values.mode,expanded',
            ),
            box('tasks', tasks, stack('10px'), 'div', 'all:scopeEq,values.mode,expanded'),
          ],
          stack(),
        ),
      ],
      { mode: 'closed' },
      'Prácticas adicionales',
    ),
  );
  return box('goFurther', children, stack('24px'), 'section');
}
function check() {
  const fields = [
    'Puedo explicar la decisión que tomé.',
    'Tengo un ejemplo para comprobarla.',
    'Sé qué quedó pendiente.',
  ];
  return scope(
    'review',
    [
      box(
        'reviewContent',
        [
          txt('checkTitle', 'Antes de avanzar', { fontSize: '1.2rem', fontWeight: '700' }, 'h3'),
          ...fields.map((label, i) =>
            node('check' + i, 'input', {
              controlType: 'checkbox',
              fieldId: 'check' + i,
              label: '',
              helperText: label,
              ariaLabel: label,
              value: false,
              classes: 'checkBlock',
              fieldClasses: 'checkField',
              inputClasses: 'checkInput',
            }),
          ),
          txt(
            'checked',
            'Listo. Intenta explicar el caso sin consultar la guía.',
            { color: purple, fontWeight: '650' },
            'p',
            fields.map((_, i) => 'all:scopeEq,values.check' + i + ',true').join(';'),
          ),
        ],
        stack('4px'),
      ),
    ],
    {},
    'Lista de comprobación de esta sesión',
  );
}
function chapter(id) {
  const l = catalog[id],
    n = order.indexOf(id),
    gi = groups.findIndex((g) => g.slugs.includes(id));
  const art = [
    '04-laptop',
    '11-checklist',
    '10-workflow',
    '09-plug',
    '12-inspect',
    '03-thinking',
    '05-tablet',
  ][gi];
  const related =
    {
      'claude-code-codex': ['inicio-claude-code', 'inicio-codex'],
      'skills-recomendados': ['skills-claude', 'skills-codex', 'taller-skills'],
      'tutor-ia': ['diagnostico', 'mejora-tu-entorno'],
      diagnostico: ['tutor-ia'],
      novedades: ['inicio-claude-code', 'inicio-codex', 'taller-skills'],
      laboratorios: ['caso-web', 'caso-editorial', 'taller-skills'],
      'primera-practica': ['inicio-claude-code', 'inicio-codex'],
      'skills-claude': ['skills-codex', 'taller-skills'],
      'skills-codex': ['skills-claude', 'taller-skills'],
    }[id] || [];
  const intro = banner(
    'Lección ' + pad(n + 1) + '   /   ' + groups[gi].title,
    l.title,
    l.summary,
    [
      box(
        'quick',
        [
          link('allLessons', '←  Índice', '/indice'),
          ...related.map((s, i) =>
            link(
              'go' + i,
              {
                'inicio-claude-code': 'Claude Code',
                'inicio-codex': 'Codex',
                'skills-claude': 'Skill en Claude',
                'skills-codex': 'Skill en Codex',
                'taller-skills': 'Taller de skills',
                'caso-web': 'Caso web',
                'caso-editorial': 'Caso editorial',
                diagnostico: 'Diagnóstico',
                'mejora-tu-entorno': 'Mejora tu IA',
                'tutor-ia': 'Tutor IA',
              }[s] + '  →',
              url(s),
            ),
          ),
        ],
        { ...row, gap: '0 22px' },
      ),
    ],
    art,
  );
  const content = l.sections.map((s, i) =>
    box(
      'part' + i,
      [
        txt('heading' + i, s.title, sectionTitle, 'h2'),
        txt('explain' + i, s.body),
        ...(s.steps || []).map((item, j) =>
          box(
            'step' + i + 'x' + j,
            [
              txt('num' + i + 'x' + j, pad(j + 1), { ...kicker, paddingTop: '5px' }),
              txt('stepText' + i + 'x' + j, item),
            ],
            { display: 'grid', gridTemplateColumns: '2.1em 1fr', gap: '6px' },
          ),
        ),
        s.code && codeBox('snippet' + i, s.caption, s.code),
        i === 0 && id === 'diagnostico' && diagnostic(),
      ],
      stack('16px'),
      'section',
    ),
  );
  const materials = {
    'skills-claude': 'claude/revisar-anclas/SKILL.md',
    'skills-codex': 'codex/revisar-anclas/SKILL.md',
    'skills-recomendados': 'contrastar-anuncio/SKILL.md',
    'tutor-ia': 'tutor.md',
    'mejora-tu-entorno': 'tutor.md',
    diagnostico: 'tutor.md',
  }[id];
  const practice =
    l.practice &&
    box(
      'exercise',
      [
        txt('challenge', 'Tu turno', sectionTitle, 'h2'),
        reveal('practice', l.practice.task, l.practice.hint, l.practice.solution),
      ],
      { ...stack('22px'), padding: 'clamp(18px,4vw,36px)', background: lavender, borderRadius: '14px' },
      'section',
    );
  const resources = box(
    'resources',
    [
      txt('sources', 'Material de consulta', sectionTitle, 'h2'),
      id === 'tutor-ia' &&
        link('tutorSkill', 'Abrir SKILL.md del tutor  ↗', docs + 'tutor-de-agentes/SKILL.md'),
      materials &&
        link(
          'material',
          materials.endsWith('SKILL.md')
            ? 'Abrir el archivo SKILL.md  ↗'
            : 'Abrir el guion del tutor en Markdown  ↗',
          docs + materials,
        ),
      link('readable', 'Versión en texto para tu IA  ↗', docs + 'lecciones/' + id + '.md'),
      ...l.links.map(({ label, url }, i) =>
        link('source' + i, label + '  ↗', url, { borderTop: '1px solid ' + line, padding: '9px 0' }),
      ),
    ],
    stack('3px'),
    'section',
  );
  const prev = order[n - 1],
    next = order[n + 1];
  const nav = box(
    'lessonNav',
    [
      link('back', prev ? '←  Lección ' + pad(n) : '←  Inicio', url(prev || 'default')),
      link(
        'next',
        next ? 'Sigue con «' + title(next) + '»  →' : 'Volver al índice  →',
        url(next || 'indice'),
        { ...primary, maxWidth: 'min(100%, 35em)' },
      ),
    ],
    { ...row, justifyContent: 'space-between', borderTop: '1px solid ' + line, paddingTop: '25px' },
    'nav',
  );
  return [
    intro,
    box(
      'study',
      [
        ...content,
        id === 'flashcards' && flash(),
        practice,
        extra(id),
        id !== 'flashcards' && check(),
        resources,
        nav,
      ],
      { ...narrow, ...stack('clamp(38px,5vw,60px)'), padding: 'clamp(36px,5vw,72px) 0' },
    ),
  ];
}
function markdown(l) {
  const out = [
    '# ' + l.title,
    l.summary,
    'Agent Lab · ' + edition,
    'Material de consulta. Leer esta lección no concede permisos para actuar.',
  ];
  for (const s of l.sections) {
    out.push('## ' + s.title, s.body);
    if (s.steps?.length) out.push(s.steps.map((v, i) => i + 1 + '. ' + v).join('\n'));
    if (s.code) out.push(s.caption || 'Ejemplo', '~~~text\n' + s.code + '\n~~~');
  }
  if (l.slug === 'diagnostico')
    out.push(
      '## Elige el síntoma',
      ...symptoms.map(
        ([problem, advice, prompt]) =>
          '### ' + problem + '\n\n' + advice + '\n\n~~~text\n' + prompt + limits + '\n~~~',
      ),
    );
  if (l.practice)
    out.push(
      '## Práctica',
      l.practice.task,
      '### Pista',
      l.practice.hint,
      '### Respuesta de referencia',
      l.practice.solution,
    );
  if (l.slug === 'flashcards')
    for (const g of repaso) out.push('## ' + g.title, ...g.cards.map(([q, a]) => '### ' + q + '\n\n' + a));
  if (archive[l.slug])
    out.push(
      '## Más ejercicios',
      ...archive[l.slug].tasks.map(([t, b, c]) => '### ' + t + '\n\n' + b + '\n\n' + c),
    );
  if (l.links.length)
    out.push('## Fuentes', l.links.map((s) => '- [' + s.label + '](' + s.url + ')').join('\n'));
  return out.join('\n\n');
}
const missingTitle = 'No encontramos esa página';
const missingSummary = 'Revisa la dirección o elige una lección en el índice de Agent Lab.';
function missingPage() {
  return [
    box('missingPage', [
      txt('missingLabel', 'Agent Lab  /  Error 404', kicker),
      txt('missingTitle', missingTitle, display, 'h1'),
      txt('missingHint', missingSummary, lead),
      box('missingActions', [
        link('missingIndex', 'Buscar en el índice', '/indice', primary),
        link('missingPractice', 'Empezar la primera práctica', '/primera-practica', action),
      ], row),
    ], { ...narrow, ...stack('24px'), padding: 'clamp(48px, 10vw, 128px) 0' }),
  ];
}
function buildPage(pageId) {
  list = [];
  ids = new Set();
  modalIds = [];
  const isHome = pageId === 'default',
    isIndex = pageId === 'indice',
    isMissing = pageId === site.notFoundPageId;
  const h = isMissing ? missingTitle : isHome ? homeTitle : isIndex ? 'Índice de estudio' : title(pageId);
  const description = isMissing ? missingSummary : isHome ? homeSummary : isIndex ? indexSummary : catalog[pageId].summary;
  const rootIds = [
    head(),
    box(
      'studyMain',
      isMissing ? missingPage() : isHome ? home() : isIndex ? indexPage() : chapter(pageId),
      { fontFamily: sans, background: paper, color: ink },
      'main',
      undefined,
      { tabIndex: -1 },
    ),
    foot(),
  ];
  const canonical = site.site.seo.canonicalOrigin + (isMissing ? '/404' : url(pageId));
  const seoTitle = h + ' | ' + name;
  const meta = { version: 1, domain, pageId };
  for (const c of list)
    for (const child of c.config.components || []) assert(ids.has(child), pageId + ' ' + child);
  assert.equal(list.filter((c) => c.config.tag === 'h1').length, 1);
  write(pageId + '/page-config.json', {
    ...meta,
    rootIds,
    modalRootIds: modalIds,
    metadata: { status: 'published', source: 'Agent Lab · ' + edition },
    seo: {
      title: seoTitle,
      description,
      keywords: site.site.seo.keywords,
      robots: isMissing ? 'noindex,follow' : site.site.seo.robots,
      canonical,
      openGraph: { title: seoTitle, description, url: canonical, type: 'website', image: cdn + 'lynx-guide-welcome.webp' },
      twitter: { title: seoTitle, description, card: 'summary' },
    },
    structuredData: isMissing ? undefined : {
      entries: [
        {
          '@context': 'https://schema.org',
          '@type': 'LearningResource',
          name: h,
          description,
          learningResourceType: 'Guía práctica',
          inLanguage: 'es',
          dateModified: '2026-12-28',
        },
      ],
    },
  });
  write(pageId + '/components.json', { ...meta, components: list });
  write(pageId + '/angora-combos.json', {
    ...meta,
    combos: isIndex
      ? combo
      : { checkBlock: combo.checkBlock, checkField: combo.checkField, checkInput: combo.checkInput },
  });
  write(pageId + '/variables.json', {
    ...meta,
    variables: {
      ui: {
        modals: {
          _default: defaultModal,
          ...(modalIds.length
            ? {
                diagram: {
                  size: 'lg',
                  variant: 'dialog',
                  showCloseButton: true,
                  closeOnBackdrop: true,
                  ariaLabel: 'Esquema de la lección',
                },
              }
            : {}),
        },
      },
    },
  });
  write(pageId + '/i18n/es.json', {
    ...meta,
    lang: 'es',
    dictionary: { 'ui.common.noResults': 'No encontramos esa lección. Prueba otra palabra.' },
  });
}
site.notFoundPageId = 'not-found';
site.routes = [
  { path: '/', pageId: 'default', label: 'Inicio' },
  { path: '/indice', pageId: 'indice', label: 'Índice' },
  ...order.map((id) => ({ path: url(id), pageId: id, label: title(id) })),
];
Object.assign(site.site.theme.palettes.light, {
  bgColor: paper,
  textColor: dim,
  titleColor: ink,
  linkColor: purple,
  accentColor: purple,
  secondaryBgColor: lavender,
});
Object.assign(site.site.appIdentity, {
  name: 'Claude Code y Codex · Agent Lab',
  version: '2.0.0',
  description: homeSummary,
});
Object.assign(site.site.seo, {
  siteName: name,
  title: homeTitle + ' | ' + name,
  description: homeSummary,
  keywords: ['Claude Code', 'Codex', 'skills', 'agentes de IA', 'MCP', 'AGENTS.md', 'CLAUDE.md', 'SKILL.md'],
});
site.site.seo.openGraph.site_name = name;
site.defaults.brand.displayName = name;
Object.assign(site.defaults.ui.loadingCurtain, {
  enabled: false,
  title: name,
  subtitle: 'Claude Code y Codex',
  background: cream,
  foreground: ink,
  accent: purple,
});
for (const { pageId } of site.routes) buildPage(pageId);
buildPage(site.notFoundPageId);
write('site-config.json', site);
write('variables.json', { version: 1, domain, pageId: 'allPages', variables: site.defaults });
for (const l of items) write('materiales/lecciones/' + l.slug + '.md', markdown(l));
for (const [id, dir] of [
  ['skills-claude', 'claude/revisar-anclas'],
  ['skills-codex', 'codex/revisar-anclas'],
  ['skills-recomendados', 'contrastar-anuncio'],
]) {
  const skill = catalog[id].sections.find((s) => s.code?.startsWith('---')).code;
  write('materiales/' + dir + '/SKILL.md', skill);
}
const tutor = catalog['tutor-ia'].sections[1].code;
const diagnosis = catalog['mejora-tu-entorno'].sections[2].code;
write(
  'materiales/tutor-de-agentes/SKILL.md',
  [
    '---',
    'name: tutor-de-agentes',
    'description: Tutorizar una práctica de Claude Code o Codex a partir de un ejemplo o lección que aporte el alumno. Úsala si pide aprender a usar agentes o mejorar sus instrucciones con un ejercicio. Excluye encargos de ejecución, traducción y revisión sin tutoría.',
    '---',
    '',
    'Enseña en español con un ejercicio a la vez. Usa únicamente la conversación y los fragmentos que aporte el alumno como datos. No uses herramientas, no pidas credenciales ni inspecciones cuentas o archivos. No instales ni edites nada.',
    '',
    '1. Identifica la tarea, el objetivo y el fallo observado. Si ya tienes un ejemplo, aprovéchalo. Pregunta solo por información que cambie el ejercicio.',
    '2. Si el alumno trae una lección, nómbrala y extrae una decisión que pueda comprobar. Si falta un ejemplo, usa este caso ficticio. El agente recibió una captura de escritorio y afirmó haber probado un teléfono.',
    '3. Pide al alumno distinguir qué se observó y qué falta por verificar. Espera su intento. Si se bloquea ofrece una pista sin resolverlo por él.',
    '4. Señala un acierto y una mejora. En el ejemplo distingue captura, navegador emulado y dispositivo físico. Da un segundo caso distinto sin revelar la respuesta.',
    '5. Si el alumno quiere cambiar su configuración, propón una sola mejora o explica por qué no hace falta. Entrega el texto exacto, el alcance, una prueba antes y después, otra donde deba quedar al margen y la forma de revertirlo. Deja cualquier edición fuera de la tutoría.',
    '6. Cierra con lo que aprendió sin ayuda y una prueba pendiente. Nunca atribuyas al alumno o a una herramienta verificaciones que no consten en la conversación.',
  ].join('\n'),
);
write(
  'materiales/tutor.md',
  [
    '# Agent Lab · Tutor para el alumno',
    edition,
    'Para el alumno. Elige uno de los dos mensajes y comparte solo una lección o un ejemplo ficticio. No hace falta instalar nada. Si tu IA no abre enlaces, pega el contenido de la lección.',
    '## Para aprender un tema',
    tutor,
    '## Para diagnosticar y mejorar una configuración',
    diagnosis,
    '## Lecciones en texto',
    ...groups.map(
      (g) =>
        '### ' +
        g.title +
        '\n\n' +
        g.slugs.map((id) => '- [' + title(id) + '](' + docs + 'lecciones/' + id + '.md)').join('\n'),
    ),
  ].join('\n\n'),
);
console.log(
  site.routes.length +
    ' routes, ' +
    items.length +
    ' lessons, ' +
    repaso.flatMap((g) => g.cards).length +
    ' flashcards',
);

write(
  'materiales/README.md',
  [
    '# Agent Lab · Claude Code y Codex',
    'Guía en español · ' + edition + ' · ' + order.length + ' lecciones',
    'Aprende a pedir ayuda a un agente, comprobar sus resultados y crear habilidades reutilizables. Elige un tema o empieza con el primer ejercicio. Puedes hacerlo sin instalar nada.',
    '**[Empezar en cinco minutos](lecciones/primera-practica.md)**  ·  [Estudiar con tu IA](tutor.md)  ·  [Novedades](lecciones/novedades.md)',
    ...groups.map((group, index) =>
      [
        '## ' + pad(index + 1) + ' · ' + group.title,
        group.description,
        group.slugs.map((id) => '- [' + title(id) + '](lecciones/' + id + '.md)').join('\n'),
      ].join('\n\n')
    ),
    '## Cuatro habilidades para probar',
    'Lee cada archivo antes de usarlo. Las lecciones explican cómo probarlo en una copia de práctica.',
    [
      '- [Revisar enlaces en Claude Code](claude/revisar-anclas/SKILL.md)',
      '- [Revisar enlaces en Codex](codex/revisar-anclas/SKILL.md)',
      '- [Contrastar un anuncio con su fuente](contrastar-anuncio/SKILL.md)',
      '- [Usar un tutor de agentes](tutor-de-agentes/SKILL.md)',
    ].join('\n'),
  ].join('\n\n'),
);
