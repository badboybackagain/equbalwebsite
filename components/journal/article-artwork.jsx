const scenes = {
  planning: {
    title: 'Sort topics into those you can explain, those to retry and those needing help',
    content: <>
      <path d="M54 55H346M54 103H346M54 151H346M54 199H346" />
      <path d="m73 78 6 6 12-13M90 124a9 9 0 1 0 0 7m0-14v8h-8M74 170q0-9 8-9t8 8q0 4-8 8v3m0 5v1" />
      <text x="115" y="83">I can explain it</text>
      <text x="115" y="131">I need another try</text>
      <text x="115" y="179">I need help</text>
    </>,
  },
  fees: {
    title: 'Compare teaching time, included support and total cost for two quotes',
    content: <>
      <path d="M42 74H358M42 117H358M42 160H358M42 203H358M172 40V203M265 40V203" />
      <text x="192" y="59">Quote A</text><text x="289" y="59">Quote B</text>
      <text x="52" y="100">Teaching time</text><text x="52" y="143">Included support</text><text x="52" y="186">Total cost</text>
      <path d="M192 99h49m48 0h49M192 142h49m48 0h49M192 185h49m48 0h49" />
    </>,
  },
  travel: {
    title: 'Plan both the trip to the classroom and the journey home',
    content: <>
      <path d="M67 113Q202 4 333 113m-16-1 16 1-3-16M333 137Q202 246 67 137m16 1-16-1 3 16" />
      <text x="162" y="45">After school</text><text x="178" y="222">Return</text>
      <circle cx="67" cy="125" r="4" /><circle cx="333" cy="125" r="4" />
      <text x="86" y="129">Home</text><text x="220" y="129">Kharadi classroom</text>
    </>,
  },
  measure: {
    title: 'A 3 cm by 4 cm photo has a 14 cm border and covers 12 square centimetres',
    content: <>
      <rect x="104" y="53" width="192" height="144" />
      <path d="M152 53V197M200 53V197M248 53V197M104 101H296M104 149H296" strokeDasharray="3 5" />
      <text x="186" y="40">4 cm</text><text x="65" y="129">3 cm</text>
      <text x="141" y="221">The edge and the surface</text>
    </>,
  },
  fractions: {
    title: 'Half a cup fills three sixths. Another third fills two more sixths.',
    content: <>
      <path d="M139 38v174h122V38M139 125h122M139 67h122" />
      <path d="M139 96h122M139 154h122M139 183h122" strokeDasharray="3 4" />
      <text x="276" y="101">Another third</text><text x="276" y="172">Half a cup</text>
      <text x="52" y="71">Five sixths</text><path d="M114 67h25" />
    </>,
  },
  method: {
    title: 'One relationship, two unknowns',
    content: <>
      <path d="M52 190H350M82 42V208" />
      <circle cx="145" cy="86" r="9" /><circle cx="284" cy="86" r="9" />
      <path d="M145 99V142H284V99M145 142V168H284" />
      <text x="112" y="64">known rate</text><text x="109" y="187">find total</text><text x="250" y="187">find units</text>
    </>,
  },
  domain: {
    title: 'A function doubles the input, then adds three. An input of four gives eleven.',
    content: <>
      <rect x="120" y="88" width="160" height="74" rx="4" />
      <path d="M55 125h65m-8-8 8 8-8 8M280 125h65m-8-8 8 8-8 8" />
      <text x="51" y="109">Input 4</text><text x="145" y="129">Double, then add three</text><text x="303" y="109">Output 11</text>
    </>,
  },
  error: {
    title: 'Trace each line to find the first step that breaks equality',
    content: <>
      <path d="M60 58H340M60 125H340M60 192H340" />
      <text x="82" y="45">3(x + 2) = 18</text><text x="82" y="112">3x + 2 = 18</text><text x="82" y="179">first incorrect step</text>
      <circle cx="301" cy="98" r="18" /><path d="M291 88 311 108M311 88 291 108" />
    </>,
  },
  bridge: {
    title: 'A coordinate graph connects equations to their shared solution',
    content: <>
      <path d="M48 196H354M86 221V30" />
      <path d="M106 168 302 66M106 74 302 174" />
      <circle cx="204" cy="117" r="8" /><path d="M204 117V196M204 117H86" strokeDasharray="4 7" />
      <text x="225" y="107">shared point</text><text x="315" y="215">x</text><text x="65" y="40">y</text>
    </>,
  },
  ramp: {
    title: 'The same rise over a longer run gives a gentler gradient',
    content: <>
      <path d="M48 192H356M70 192 145 99H220M70 192 290 99H356" />
      <path d="M145 99V192M290 99V192" strokeDasharray="4 7" />
      <circle cx="145" cy="99" r="6" /><circle cx="290" cy="99" r="6" />
      <text x="94" y="220">3 m run</text><text x="225" y="220">6 m run</text><text x="70" y="83">same rise</text>
    </>,
  },
  parent: {
    title: 'Compare grade and board, learning routine, and travel time',
    content: <>
      <path d="M54 56H346M54 112H346M54 168H346" />
      <circle cx="82" cy="84" r="13" /><path d="m75 84 5 5 10-12" />
      <circle cx="82" cy="140" r="13" /><path d="m75 140 5 5 10-12" />
      <circle cx="82" cy="196" r="13" /><path d="m75 196 5 5 10-12" />
      <text x="113" y="90">grade and board fit</text><text x="113" y="146">learning routine</text><text x="113" y="202">time and travel</text>
    </>,
  },
  support: {
    title: 'A repeated pattern is more useful than one difficult result',
    content: <>
      <path d="M54 190H348M72 211V38" />
      <path d="M96 154 154 154 154 113 212 113 212 71 270 71 270 47 326 47" />
      <circle cx="96" cy="154" r="7" /><circle cx="154" cy="113" r="7" /><circle cx="212" cy="71" r="7" /><circle cx="270" cy="47" r="7" />
      <text x="93" y="222">look across several weeks</text>
    </>,
  },
  group: {
    title: 'Compare participation, feedback and schedule alongside batch size',
    content: <>
      <path d="M54 188H346M54 68H346" />
      <rect x="68" y="96" width="72" height="62" rx="2" /><rect x="164" y="96" width="72" height="62" rx="2" /><rect x="260" y="96" width="72" height="62" rx="2" />
      <path d="M104 106V148M200 106V148M296 106V148" /><circle cx="104" cy="104" r="6" /><circle cx="200" cy="104" r="6" /><circle cx="296" cy="104" r="6" />
      <text x="87" y="216">participation</text><text x="194" y="216">feedback</text><text x="286" y="216">schedule</text>
    </>,
  },
  feedback: {
    title: 'Assessment becomes useful when review leads to another attempt',
    content: <>
      <path d="M202 48 320 112 202 180 84 112Z" />
      <circle cx="202" cy="48" r="7" /><circle cx="320" cy="112" r="7" /><circle cx="202" cy="180" r="7" /><circle cx="84" cy="112" r="7" />
      <text x="166" y="34">attempt</text><text x="279" y="103">review</text><text x="173" y="207">practise</text><text x="50" y="103">retry</text>
    </>,
  },
  boards: {
    title: 'CBSE and CISCE course documents side by side',
    content: <>
      <rect x="48" y="48" width="136" height="154" rx="2" /><rect x="216" y="48" width="136" height="154" rx="2" />
      <path d="M68 82H164M68 108H164M68 134H154M68 160H164M236 82H332M236 108H332M236 134H322M236 160H332" />
      <text x="68" y="70">CBSE</text><text x="236" y="70">CISCE</text>
    </>,
  },
  revision: {
    title: 'Revision moves from notes to mixed work to timed practice',
    content: <>
      <path d="M58 175H346" />
      <circle cx="88" cy="175" r="20" /><circle cx="202" cy="175" r="20" /><circle cx="316" cy="175" r="20" />
      <path d="M111 175H177M225 175H291" /><path d="m165 165 12 10-12 10M279 165l12 10-12 10" />
      <text x="64" y="123">revisit</text><text x="169" y="123">mix</text><text x="280" y="123">time</text>
      <text x="72" y="180">1</text><text x="196" y="180">2</text><text x="310" y="180">3</text>
    </>,
  },
  formula: {
    title: 'The area formula connects the rectangle’s sides to its space',
    content: <>
      <rect x="74" y="63" width="238" height="124" rx="1" />
      <path d="M74 205H312M328 63V187" />
      <text x="175" y="131">A = l × b</text><text x="168" y="229">length l</text><text x="336" y="133">breadth b</text>
    </>,
  },
};

export default function ArticleArtwork({ visual, title, compact = false }) {
  const scene = scenes[visual] || scenes.method;
  return (
    <figure className={`journal-artwork${compact ? ' is-compact' : ''}`}>
      <svg viewBox="0 0 400 250" role="img" aria-label={scene.title}>
        <g className="journal-artwork-lines">{scene.content}</g>
      </svg>
      {!compact && <figcaption>{title}</figcaption>}
    </figure>
  );
}
