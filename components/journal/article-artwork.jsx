const scenes = {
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
    title: 'Inputs enter a function only when the rule allows them',
    content: <>
      <path d="M42 184H358M74 211V34" />
      <path d="M118 158 176 117 235 75 302 47" />
      <circle cx="118" cy="158" r="7" /><circle cx="176" cy="117" r="7" /><circle cx="235" cy="75" r="7" /><circle cx="302" cy="47" r="7" />
      <path d="M118 158V184M176 117V184M235 75V184M302 47V184" strokeDasharray="3 7" />
      <text x="86" y="232">allowed inputs</text><text x="263" y="232">outputs</text>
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
    title: 'A parent compares fit using questions that can be answered',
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
    title: 'Batch size is one question within a larger learning arrangement',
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
    title: 'Compare the current documents for the student’s exact course',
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
