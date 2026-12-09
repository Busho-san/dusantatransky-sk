// Vizuálne motívy obrazoviek Wrapped. Iba geometria a existujúce assety webu,
// všetky texty prichádzajú z src/data/wrapped.content.json.
import React from "react"

import monkey from "../../images/monkey.svg"
import banana from "../../images/banana.svg"
import bananaSurf from "../../images/banana_surf.svg"

const d = (i, step) => ({ animationDelay: `${i * step}ms` })

const Grid = ({ count }) => {
  const cols = 11
  const rows = Math.ceil(count / cols)
  return (
    <svg viewBox={`0 0 ${cols * 12 - 2} ${rows * 12 - 2}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <rect
          key={i}
          className="pop ac-fill"
          x={(i % cols) * 12}
          y={Math.floor(i / cols) * 12}
          width="10"
          height="10"
          style={d(i, 14)}
        />
      ))}
    </svg>
  )
}

const Dots = ({ total, highlighted }) => {
  const cols = 12
  const rows = Math.ceil(total / cols)
  return (
    <svg viewBox={`0 0 ${cols * 11} ${rows * 11}`} aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <circle
          key={i}
          className={"pop " + (i < highlighted ? "ac-fill" : "fg-line")}
          cx={(i % cols) * 11 + 5.5}
          cy={Math.floor(i / cols) * 11 + 5.5}
          r="4"
          style={d(i, 16)}
        />
      ))}
    </svg>
  )
}

const Team = ({ people, leads }) => (
  <svg viewBox="0 0 300 190" aria-hidden="true">
    {leads.map((l, i) => (
      <g key={l} className="pop" style={d(i, 140)}>
        <circle className="ac-fill" cx={55 + i * 95} cy="58" r="44" />
        <text className="lbl" x={55 + i * 95} y="64" textAnchor="middle">
          {l}
        </text>
      </g>
    ))}
    {Array.from({ length: people }, (_, i) => (
      <circle
        key={i}
        className="pop fg-fill"
        cx={18 + i * 22}
        cy="160"
        r="8"
        style={d(i + 4, 60)}
      />
    ))}
  </svg>
)

const Rings = () => (
  <svg viewBox="-100 -100 200 200" aria-hidden="true">
    {Array.from({ length: 15 }, (_, i) => (
      <circle
        key={i}
        className="ring"
        r={(i + 1) * 6.4}
        style={d(i, 45)}
      />
    ))}
  </svg>
)

const Students = ({ students, label }) => (
  <svg viewBox="0 0 300 120" aria-hidden="true">
    {Array.from({ length: students }, (_, i) => (
      <rect
        key={i}
        className="pop fg-fill"
        x={(i % 13) * 15}
        y={26 + Math.floor(i / 13) * 15}
        width="11"
        height="11"
        style={d(i, 30)}
      />
    ))}
    <g className="pop" style={d(30, 30)}>
      <rect className="ac-fill" x="210" y="10" width="90" height="90" />
      <text className="lbl sm" x="255" y="60" textAnchor="middle">
        {label}
      </text>
    </g>
  </svg>
)

const Table = () => (
  <svg viewBox="0 0 300 170" aria-hidden="true">
    <circle className="fg-line seat" cx="70" cy="40" r="16" />
    <rect className="ac-fill" x="30" y="76" width="240" height="18" rx="9" />
    <circle className="fg-fill mover" cx="70" cy="40" r="16" />
  </svg>
)

const Venn = ({ left, right }) => (
  <svg viewBox="0 0 300 180" aria-hidden="true">
    <g className="slide-l">
      <circle className="fg-fill" cx="100" cy="90" r="74" />
      <text className="lbl inv" x="74" y="96" textAnchor="middle">
        {left}
      </text>
    </g>
    <g className="slide-r">
      <circle className="fg-line thick" cx="200" cy="90" r="74" />
      <text className="lbl" x="226" y="96" textAnchor="middle">
        {right}
      </text>
    </g>
  </svg>
)

export const Visual = ({ screen, hero }) => {
  const v = screen.visual || {}
  switch (screen.motif) {
    case "intro":
      return (
        <div className="intro-art" aria-hidden="true">
          <span className="sun" />
          <img className="monkey" src={monkey} alt="" width="512" height="512" />
        </div>
      )
    case "rings":
      return (
        <>
          <Rings />
          {hero}
        </>
      )
    case "grid":
      return <Grid count={v.count} />
    case "team":
      return <Team people={v.people} leads={v.leads} />
    case "dots":
      return (
        <figure className="dots">
          <Dots total={v.total} highlighted={v.highlighted} />
          <figcaption>{v.caption}</figcaption>
        </figure>
      )
    case "stamps":
      return (
        <div className="stamps">
          {v.stamps.map((s, i) => (
            <div key={s.title} className={"stamp s" + i}>
              <b>{s.title}</b>
              <span>{s.text}</span>
            </div>
          ))}
        </div>
      )
    case "marquee":
      return (
        <div className="marquee" aria-hidden="true">
          {v.items.map((t, i) => (
            <div key={t} className={"stripe st" + (i % 2)}>
              <div className="track">
                {[0, 1].map(k => (
                  <span key={k}>
                    {t}&nbsp;&nbsp;·&nbsp;&nbsp;{t}&nbsp;&nbsp;·&nbsp;&nbsp;
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )
    case "students":
      return <Students students={v.students} label={v.label} />
    case "table":
      return <Table />
    case "venn":
      return <Venn left={v.left} right={v.right} />
    case "products":
      return null
    case "zero":
      return (
        <>
          {hero}
          <img className="banana" src={banana} alt="" aria-hidden="true" width="100" height="100" />
        </>
      )
    case "year":
      return hero
    case "ending":
      return (
        <img className="surf" src={bananaSurf} alt="" aria-hidden="true" width="100" height="100" />
      )
    default:
      return null
  }
}
