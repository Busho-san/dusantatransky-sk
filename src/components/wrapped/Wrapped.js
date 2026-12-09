// DUŠAN WRAPPED 2026. Texty a adresáti sú v src/data/wrapped.content.json,
// tento súbor ich iba zobrazuje. Štýly sú izolované v komponente Root.
import React, { useState, useEffect, useRef, useCallback } from "react"

import content from "../../data/wrapped.content.json"
import { Visual } from "./visuals"
import { Root } from "./styles"

const NBSP = " "

// Typografia webu: nedeliteľná medzera po jednopísmenových slovách a za číslom.
const typo = s => {
  if (typeof s !== "string") return s
  let out = s
  for (let k = 0; k < 2; k++) {
    out = out.replace(/(^|[\s(„])([aikosuvzAIKOSUVZ]) /g, `$1$2${NBSP}`)
  }
  return out.replace(/(\d) (?=\S)/g, `$1${NBSP}`)
}

// *text* v content súbore = kurzíva (názov kampane a pod.)
const rich = s =>
  typo(s)
    .split(/\*(.+?)\*/)
    .map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))

const plain = s => typo(String(s || "")).replace(/\*/g, "")

const useReducedMotion = () => {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    if (!window.matchMedia) return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const set = () => setReduced(mq.matches)
    set()
    mq.addListener(set)
    return () => mq.removeListener(set)
  }, [])
  return reduced
}

// Animované počítadlo. Bez JS a pri reduced-motion ukazuje rovno finálne číslo.
const Count = ({ to, from = 0, active, reduced }) => {
  const [v, setV] = useState(to)
  useEffect(() => {
    if (!active || reduced || to === from) {
      setV(to)
      return undefined
    }
    let raf
    let start
    const dur = to - from > 50 ? 1300 : 1000
    const step = t => {
      if (!start) start = t
      const p = Math.min(1, (t - start) / dur)
      const e = 1 - Math.pow(1 - p, 3)
      setV(Math.round(from + (to - from) * e))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    setV(from)
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [active, reduced, to, from])
  return (
    <span className="num">
      <span aria-hidden="true">{v}</span>
      <span className="sr">{to}</span>
    </span>
  )
}

const Words = ({ text }) =>
  typo(text)
    .split(" ")
    .map((w, i) => (
      <React.Fragment key={i}>
        <span className="w" style={{ "--d": i }}>
          {w}
        </span>{" "}
      </React.Fragment>
    ))

const screenTitle = s => {
  if (s.headline) return s.headline
  return (s.stats || [])
    .map(st => `${st.value} ${st.unit}`.trim())
    .join(" ")
}

const Screen = ({ s, idx, cur, reduced, ui, children }) => {
  const active = idx === cur
  const heroStat = s.heroNumber && s.stats && s.stats[0]
  const hero = heroStat ? (
    <div className="hero">
      <Count to={heroStat.value} from={heroStat.from} active={active} reduced={reduced} />
    </div>
  ) : null
  const textStats = s.stats ? (heroStat ? s.stats.slice(1) : s.stats) : []
  const Heading = idx === 0 ? "h1" : "h2"

  return (
    <section
      className={
        `scr t-${s.theme} m-${s.motif}` +
        (active ? " on" : idx < cur ? " past" : "")
      }
      aria-hidden={!active}
      aria-roledescription="obrazovka"
      aria-label={plain(screenTitle(s))}
    >
      <div className="vis">
        {s.motif === "products" ? (
          <ul className="cards">
            {s.visual.products.map((p, i) => (
              <li key={p.name} className="card" style={{ "--d": i }}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={active ? 0 : -1}
                >
                  <b>{p.name}</b>
                  <span>{typo(p.text)}</span>
                  <i>
                    {p.label} <span aria-hidden="true">↗</span>
                    <span className="sr"> ({ui.newWindow})</span>
                  </i>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <Visual screen={s} hero={hero} />
        )}
      </div>

      <div className="txt">
        {s.motif === "intro" ? (
          <>
            <p className="kicker">{s.kicker}</p>
            <Heading className="mega">
              {s.headline.split(" ").map((w, i) => (
                <span key={w} className={"w line l" + i} style={{ "--d": i }}>
                  {w}
                </span>
              ))}
            </Heading>
            <p className="sub">{s.sub}</p>
          </>
        ) : s.headline ? (
          <Heading className="big">
            <Words text={s.headline} />
          </Heading>
        ) : textStats.length || (heroStat && heroStat.unit) ? (
          <Heading className={"big" + (textStats.length > 1 ? " md" : "")}>
            {heroStat && heroStat.unit && (
              <span className="sr">{heroStat.value} </span>
            )}
            {heroStat && heroStat.unit && (
              <span className="w unit" style={{ "--d": 0 }}>
                {heroStat.unit}
              </span>
            )}
            {textStats.map((st, i) => (
              <span key={i} className="w stat" style={{ "--d": i }}>
                <Count to={st.value} from={st.from} active={active} reduced={reduced} />
                {NBSP}
                <span className="unit">{typo(st.unit)}</span>
              </span>
            ))}
          </Heading>
        ) : (
          heroStat && <h2 className="sr">{heroStat.value}</h2>
        )}

        {s.motif === "marquee" && (
          <ul className="sr">
            {s.visual.items.map(t => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}

        {(s.body || []).map((b, i) => (
          <p key={i} className="body" style={{ "--d": i }}>
            {rich(b)}
          </p>
        ))}
        {s.punch && <p className="punch">{typo(s.punch)}</p>}
        {s.highlight && <p className="highlight">{typo(s.highlight)}</p>}
        {children}
      </div>
    </section>
  )
}

const Wrapped = () => {
  const { screens, ui, contact } = content
  const total = screens.length + 1
  const [cur, setCur] = useState(0)
  const [ending, setEnding] = useState(content.ending.default)
  const [copied, setCopied] = useState(false)
  const reduced = useReducedMotion()
  const touch = useRef(null)
  const suppressClick = useRef(false)
  const wheel = useRef({ last: 0, acc: 0, fired: false })

  const go = useCallback(
    fn => setCur(c => Math.max(0, Math.min(total - 1, fn(c)))),
    [total]
  )
  const next = useCallback(() => go(c => c + 1), [go])
  const prev = useCallback(() => go(c => c - 1), [go])

  // Personalizovaný záver podľa ?for= (neznámy adresát = všeobecný záver)
  useEffect(() => {
    try {
      const key = (new URLSearchParams(window.location.search).get("for") || "")
        .trim()
        .toLowerCase()
      const r = content.recipients[key]
      if (r && r.ending) setEnding({ ...content.ending.default, ...r.ending })
    } catch (e) {
      /* starý prehliadač: ostane všeobecný záver */
    }
  }, [])

  // Klávesnica
  useEffect(() => {
    const onKey = e => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      const onControl = e.target.closest && e.target.closest("a,button")
      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
          e.preventDefault()
          next()
          break
        case " ":
        case "Spacebar":
          if (onControl) return
          e.preventDefault()
          if (e.shiftKey) prev()
          else next()
          break
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
          e.preventDefault()
          prev()
          break
        case "Home":
          e.preventDefault()
          go(() => 0)
          break
        case "End":
          e.preventDefault()
          go(() => total - 1)
          break
        default:
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [next, prev, go, total])

  // Koliesko / touchpad: jedno gesto = jedna obrazovka
  useEffect(() => {
    const onWheel = e => {
      const w = wheel.current
      const now = Date.now()
      const gap = now - w.last
      w.last = now
      if (gap > 260) {
        w.fired = false
        w.acc = 0
      }
      if (w.fired) return
      w.acc += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      if (Math.abs(w.acc) > 30) {
        w.fired = true
        if (w.acc > 0) next()
        else prev()
      }
    }
    window.addEventListener("wheel", onWheel, { passive: true })
    return () => window.removeEventListener("wheel", onWheel)
  }, [next, prev])

  const onTouchStart = e => {
    const t = e.touches[0]
    touch.current = { x: t.clientX, y: t.clientY }
  }
  const onTouchEnd = e => {
    if (!touch.current) return
    const t = e.changedTouches[0]
    const dx = t.clientX - touch.current.x
    const dy = t.clientY - touch.current.y
    touch.current = null
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 45) return
    suppressClick.current = true
    setTimeout(() => (suppressClick.current = false), 450)
    const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy
    if (delta < 0) next()
    else prev()
  }
  const onClick = e => {
    if (suppressClick.current) return
    if (e.target.closest("a,button")) return
    if (window.getSelection && String(window.getSelection())) return
    if (e.clientX < window.innerWidth * 0.3) prev()
    else next()
  }

  const share = async () => {
    const url = content.meta.shareUrl
    const coarse =
      window.matchMedia && window.matchMedia("(pointer: coarse)").matches
    if (navigator.share && coarse) {
      try {
        await navigator.share({
          title: content.meta.shareTitle,
          text: content.meta.shareText,
          url,
        })
        return
      } catch (err) {
        if (err && err.name === "AbortError") return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
    } catch (err) {
      const ta = document.createElement("textarea")
      ta.value = url
      ta.setAttribute("readonly", "")
      ta.style.position = "fixed"
      ta.style.opacity = "0"
      document.body.appendChild(ta)
      ta.select()
      document.execCommand("copy")
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2600)
  }

  const endingScreen = {
    id: "ending",
    theme: content.ending.theme,
    motif: "ending",
    headline: ending.title,
  }
  const all = [...screens, endingScreen]
  const current = all[cur]
  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(
    contact.emailSubject
  )}`
  const pad = n => String(n).padStart(2, "0")
  const liveText =
    ui.screenOf.replace("{n}", cur + 1).replace("{total}", total) +
    ": " +
    plain(screenTitle(current))

  return (
    <Root
      className={`r-${current.theme}`}
      onClick={onClick}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <header className="top">
        <ol className="progress" aria-hidden="true">
          {all.map((s, i) => (
            <li
              key={s.id}
              className={i < cur ? "done" : i === cur ? "cur" : ""}
            >
              <i />
            </li>
          ))}
        </ol>
        <div className="meta" aria-hidden="true">
          <span>Dušan Wrapped 2026</span>
          <span>
            {pad(cur + 1)} / {pad(total)}
          </span>
        </div>
      </header>

      <main className="stage">
        {screens.map((s, i) => (
          <Screen key={s.id} s={s} idx={i} cur={cur} reduced={reduced} ui={ui}>
            {i === 0 && (
              <p className="hint">
                <span className="h-touch">{ui.hintTouch}</span>
                <span className="h-pointer">{ui.hintPointer}</span>
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </p>
            )}
          </Screen>
        ))}
        <Screen s={endingScreen} idx={total - 1} cur={cur} reduced={reduced} ui={ui}>
          <div className="end">
            <a
              className="cta"
              href={mailto}
              tabIndex={cur === total - 1 ? 0 : -1}
            >
              {ending.cta} <span aria-hidden="true">→</span>
            </a>
            <ul className="contacts">
              <li>
                <a href={mailto} tabIndex={cur === total - 1 ? 0 : -1}>
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={cur === total - 1 ? 0 : -1}
                >
                  {contact.linkedinLabel}
                  <span className="sr"> ({ui.newWindow})</span>
                </a>
              </li>
              <li>
                <a href={contact.web} tabIndex={cur === total - 1 ? 0 : -1}>
                  {contact.webLabel}
                </a>
              </li>
            </ul>
            <div className="actions">
              <button
                type="button"
                onClick={share}
                tabIndex={cur === total - 1 ? 0 : -1}
              >
                {ui.share}
              </button>
              <button
                type="button"
                onClick={() => go(() => 0)}
                tabIndex={cur === total - 1 ? 0 : -1}
              >
                {ui.replay}
              </button>
              <span className="copied" role="status">
                {copied ? ui.copied : ""}
              </span>
            </div>
          </div>
        </Screen>
      </main>

      <nav className="nav" aria-label="Ovládanie">
        <button
          type="button"
          onClick={prev}
          disabled={cur === 0}
          aria-label={ui.prev}
        >
          ←
        </button>
        <button
          type="button"
          onClick={next}
          disabled={cur === total - 1}
          aria-label={ui.next}
        >
          →
        </button>
      </nav>

      <p className="sr" aria-live="polite" aria-atomic="true">
        {liveText}
      </p>
    </Root>
  )
}

export default Wrapped
