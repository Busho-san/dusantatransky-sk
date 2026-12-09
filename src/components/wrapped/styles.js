// Štýly stránky /wrapped. Všetko je vnorené pod Root, takže nič nepresakuje
// na ostatné podstránky. Farby a fonty sú z identity webu (global.css).
import styled from "styled-components"

const BLACK = "#030303"
const WHITE = "#f5f5f5"
const ORANGE = "#f68848"
const DISPLAY = `"MyWebFont", "Raleway", sans-serif` // FreeFat, len čísla a latinka bez diakritiky
const SANS = `"Raleway", sans-serif`
const EASE = "cubic-bezier(.2,.8,.2,1)"

export const Root = styled.div`
  position: fixed;
  inset: 0;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
  font-family: ${SANS};
  font-size: 16px;
  line-height: 1.35;
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
  user-select: none;
  background: var(--bg);
  color: var(--fg);
  transition: background-color 0.4s ${EASE}, color 0.4s ${EASE};

  /* neutralizuje globálne pravidlá webu (* { font-size: 16px; color }) */
  & * {
    font-size: inherit;
    color: inherit;
    line-height: inherit;
    font-weight: inherit;
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  & ul,
  & ol {
    list-style: none;
  }
  & em {
    font-style: normal;
    font-weight: 900;
    box-shadow: inset 0 -0.35em 0 rgba(3, 3, 3, 0.18);
  }

  &.r-dark,
  & .t-dark {
    --bg: ${BLACK};
    --fg: ${WHITE};
    --ac: ${ORANGE};
    --num: ${ORANGE};
  }
  &.r-light,
  & .t-light {
    --bg: ${WHITE};
    --fg: ${BLACK};
    --ac: ${ORANGE};
    --num: ${BLACK};
  }
  &.r-orange,
  & .t-orange {
    --bg: ${ORANGE};
    --fg: ${BLACK};
    --ac: ${BLACK};
    --num: ${BLACK};
  }

  & .sr {
    position: absolute !important;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
  & :focus-visible {
    outline: 3px solid var(--fg);
    outline-offset: 3px;
  }

  /* ---------- horná lišta ---------- */
  & .top {
    position: absolute;
    z-index: 5;
    top: 0;
    left: 0;
    right: 0;
    padding: max(10px, env(safe-area-inset-top)) 12px 0;
    pointer-events: none;
  }
  & .progress {
    display: flex;
    gap: 4px;
  }
  & .progress li {
    flex: 1;
    height: 3px;
    border-radius: 2px;
    background: currentColor;
    opacity: 1;
    position: relative;
    overflow: hidden;
  }
  & .progress li::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--bg);
    opacity: 0.7;
  }
  & .progress li i {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 0;
    background: currentColor;
    z-index: 1;
  }
  & .progress li.done i,
  & .progress li.cur i {
    width: 100%;
  }
  & .progress li.cur i {
    animation: wr-fill 0.5s ${EASE} both;
  }
  & .meta {
    display: flex;
    justify-content: space-between;
    margin-top: 10px;
    font-size: 11px;
    font-weight: 900;
    letter-spacing: 0.18em;
    text-transform: uppercase;
  }

  /* ---------- obrazovky ---------- */
  & .stage {
    position: absolute;
    inset: 0;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
  }
  & .scr {
    position: absolute;
    inset: 0;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
    padding: 58px 0 max(78px, calc(env(safe-area-inset-bottom) + 70px));
    background: var(--bg);
    color: var(--fg);
    opacity: 0;
    visibility: hidden;
    transform: translateX(6%);
    transition: opacity 0.4s ${EASE}, transform 0.45s ${EASE},
      visibility 0s linear 0.45s;
  }
  & .scr.past {
    transform: translateX(-6%);
  }
  & .scr.on {
    opacity: 1;
    visibility: visible;
    transform: none;
    transition: opacity 0.4s ${EASE}, transform 0.45s ${EASE};
    z-index: 2;
  }

  & .vis {
    flex: 1 1 0;
    min-height: 0;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 10px 24px;
    container-type: size;
  }
  & .vis > svg {
    width: 100%;
    height: 100%;
    max-width: 560px;
    overflow: visible;
  }
  & .txt {
    flex: none;
    padding: 0 24px;
    max-width: 780px;
  }

  & .big {
    font-family: ${SANS};
    font-weight: 900;
    font-size: clamp(34px, min(11vw, 7.4vh), 96px);
    line-height: 0.98;
    letter-spacing: -0.02em;
    margin-bottom: 14px;
  }
  & .big.md {
    font-size: clamp(30px, min(9vw, 6vh), 84px);
  }
  & .big .stat {
    display: block;
  }
  & .num {
    font-family: ${DISPLAY};
    font-weight: 400;
    color: var(--num);
    letter-spacing: 0;
    font-variant-numeric: tabular-nums;
  }
  & .big .num {
    font-size: 1.32em;
    line-height: 0.8;
  }
  & .w {
    display: inline-block;
  }
  & .body {
    font-size: clamp(15px, min(4.2vw, 2.3vh), 21px);
    line-height: 1.42;
    max-width: 36em;
    margin-bottom: 10px;
  }
  & .punch {
    font-weight: 700;
    font-size: clamp(15px, min(4.4vw, 2.5vh), 23px);
    line-height: 1.3;
    max-width: 30em;
    margin-top: 12px;
    padding-left: 14px;
    border-left: 4px solid var(--ac);
  }
  & .highlight {
    display: inline-block;
    margin-top: 16px;
    padding: 10px 14px 12px;
    background: ${ORANGE};
    color: ${BLACK};
    font-weight: 900;
    font-size: clamp(22px, min(7vw, 4.6vh), 52px);
    line-height: 1.05;
    transform: rotate(-1.5deg);
  }

  /* hero číslo vo vizuálnej časti */
  & .hero {
    position: absolute;
    inset: 0;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
  }
  & .hero .num {
    font-size: min(44vh, 66vw);
    font-size: min(92cqh, 70cqw);
    line-height: 0.8;
  }
  & .m-zero .hero .num {
    font-family: ${SANS};
    font-weight: 900;
    font-size: min(60vh, 90vw);
    font-size: min(120cqh, 92cqw);
    line-height: 0.75;
  }
  & .m-year .hero .num {
    font-size: min(26vh, 26vw);
    font-size: min(70cqh, 24cqw);
  }

  /* SVG triedy */
  & .ac-fill {
    fill: var(--ac);
  }
  & .fg-fill {
    fill: var(--fg);
  }
  & .fg-line {
    fill: none;
    stroke: var(--fg);
    stroke-width: 1.4;
  }
  & .fg-line.thick {
    stroke-width: 5;
  }
  & .lbl {
    font-family: ${SANS};
    font-weight: 900;
    font-size: 15px;
    fill: ${BLACK};
    letter-spacing: 0.02em;
  }
  & .lbl.sm {
    font-size: 11px;
  }
  & .lbl.inv {
    fill: ${ORANGE};
  }
  & .ring {
    fill: none;
    stroke: ${BLACK};
    stroke-width: 1.3;
    opacity: 0.32;
  }
  & .t-dark .lbl.inv {
    fill: ${BLACK};
  }

  /* intro */
  & .intro-art {
    position: relative;
    width: min(70cqh, 82cqw);
    height: min(70cqh, 82cqw);
  }
  & .sun {
    position: absolute;
    inset: 8%;
    top: 8%;
    left: 8%;
    right: 8%;
    bottom: 8%;
    border-radius: 50%;
    background: ${ORANGE};
  }
  & .monkey {
    position: absolute;
    width: 62%;
    height: auto;
    right: -4%;
    bottom: -2%;
    filter: brightness(0) invert(1);
  }
  & .kicker {
    font-weight: 900;
    font-size: 13px;
    letter-spacing: 0.32em;
    text-transform: uppercase;
    color: ${ORANGE};
    margin-bottom: 6px;
  }
  & .mega {
    font-family: ${DISPLAY};
    font-weight: 400;
    text-transform: uppercase;
    font-size: clamp(56px, min(19vw, 13vh), 170px);
    line-height: 0.86;
    margin-bottom: 10px;
  }
  & .mega .line {
    display: block;
  }
  & .mega .l1 {
    color: transparent;
    -webkit-text-stroke: 2px ${ORANGE};
  }
  & .sub {
    font-weight: 900;
    font-size: clamp(18px, 5vw, 26px);
    margin-bottom: 8px;
  }
  & .hint {
    margin-top: 14px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    opacity: 0.85;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  & .h-pointer {
    display: none;
  }
  @media (hover: hover) and (pointer: fine) {
    & .h-pointer {
      display: inline;
    }
    & .h-touch {
      display: none;
    }
  }
  & .hint .arrow {
    font-size: 18px;
    color: ${ORANGE};
    display: inline-block;
  }

  /* dots */
  & .dots {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    height: 100%;
    justify-content: center;
    gap: 10px;
  }
  & .dots svg {
    width: 100%;
    max-width: 460px;
    flex: 0 1 auto;
    min-height: 0;
    max-height: calc(100% - 30px);
  }
  & .dots figcaption {
    font-weight: 900;
    font-size: 12px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  /* stamps */
  & .stamps {
    position: relative;
    width: min(100cqw, 150cqh, 560px);
    height: min(72cqw, 100cqh, 400px);
  }
  & .stamp {
    position: absolute;
    width: 52%;
    aspect-ratio: 1;
    border-radius: 50%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 8%;
  }
  & .stamp b {
    font-family: ${DISPLAY};
    font-weight: 400;
    text-transform: uppercase;
    font-size: min(9cqw, 13cqh, 50px);
    line-height: 0.9;
  }
  & .stamp span {
    margin-top: 6%;
    font-weight: 900;
    font-size: min(3.2cqw, 4.4cqh, 16px);
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  & .stamp.s0 {
    left: 0;
    top: 0;
    background: ${BLACK};
    color: ${WHITE};
    transform: rotate(-10deg);
  }
  & .stamp.s1 {
    right: 0;
    bottom: 0;
    background: ${WHITE};
    color: ${BLACK};
    transform: rotate(8deg);
  }

  /* marquee */
  & .marquee {
    width: 100%;
    margin: 0 -24px;
    width: calc(100% + 48px);
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: min(3cqh, 16px);
    height: 100%;
  }
  & .stripe {
    overflow: hidden;
    white-space: nowrap;
    padding: min(1.6cqh, 10px) 0;
    font-weight: 900;
    text-transform: uppercase;
    font-size: min(9cqh, 6.4cqw, 54px);
    line-height: 1;
  }
  & .stripe.st0 {
    background: ${ORANGE};
    color: ${BLACK};
    transform: rotate(-2.5deg);
  }
  & .stripe.st1 {
    color: transparent;
    -webkit-text-stroke: 1.5px ${WHITE};
    transform: rotate(2deg);
  }
  & .track {
    display: inline-flex;
  }

  /* products */
  & .cards {
    width: 100%;
    max-width: 620px;
    display: grid;
    gap: 12px;
    align-content: center;
    height: 100%;
  }
  & .card a {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: min(2.4cqh, 18px) 18px;
    border: 2px solid ${WHITE};
    color: ${WHITE};
    text-decoration: none;
    transition: background-color 0.2s, color 0.2s;
    user-select: text;
  }
  & .card b {
    font-family: ${DISPLAY};
    font-weight: 400;
    font-size: clamp(26px, min(8vw, 5vh), 46px);
    line-height: 0.9;
  }
  & .card span {
    font-size: clamp(14px, 3.8vw, 17px);
    line-height: 1.35;
  }
  & .card i {
    font-style: normal;
    font-weight: 900;
    font-size: 13px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${ORANGE};
  }
  & .card a:hover {
    background: ${ORANGE};
    border-color: ${ORANGE};
    color: ${BLACK};
  }
  & .card a:hover i {
    color: ${BLACK};
  }

  /* zero */
  & .banana {
    position: absolute;
    width: min(34cqh, 34cqw);
    height: auto;
    left: 50%;
    top: 50%;
    transform: translate(-10%, -30%) rotate(18deg);
  }

  /* table */
  & .seat {
    stroke-dasharray: 4 4;
    opacity: 0.6;
  }

  /* ending */
  & .surf {
    width: min(78cqh, 70cqw);
    height: auto;
  }
  & .m-ending .big {
    font-size: clamp(34px, min(10vw, 6.6vh), 92px);
  }
  & .cta {
    display: inline-flex;
    gap: 12px;
    align-items: center;
    margin-top: 6px;
    padding: 16px 22px;
    background: ${BLACK};
    color: ${WHITE};
    font-weight: 900;
    font-size: clamp(18px, 5vw, 24px);
    text-decoration: none;
    transition: transform 0.2s ${EASE};
  }
  & .cta:hover {
    transform: translateY(-2px);
  }
  & .t-orange .cta:focus-visible,
  & .t-orange :focus-visible {
    outline-color: ${BLACK};
  }
  & .contacts {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 18px;
    margin-top: 16px;
    font-weight: 700;
    font-size: 15px;
  }
  & .contacts a {
    text-decoration: underline;
    text-underline-offset: 3px;
    text-decoration-thickness: 2px;
  }
  & .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    margin-top: 16px;
  }
  & .actions button {
    appearance: none;
    border: 2px solid ${BLACK};
    background: transparent;
    color: ${BLACK};
    font-family: ${SANS};
    font-weight: 900;
    font-size: 13px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 10px 14px;
    cursor: pointer;
  }
  & .actions button:hover {
    background: ${BLACK};
    color: ${ORANGE};
  }
  & .copied {
    font-weight: 700;
    font-size: 14px;
  }

  /* spodné ovládanie */
  & .nav {
    position: absolute;
    z-index: 5;
    right: 16px;
    bottom: max(16px, env(safe-area-inset-bottom));
    display: flex;
    gap: 10px;
  }
  & .nav button {
    appearance: none;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 2px solid currentColor;
    background: transparent;
    color: inherit;
    font-family: ${SANS};
    font-weight: 900;
    font-size: 20px;
    line-height: 1;
    cursor: pointer;
    transition: background-color 0.2s, color 0.2s, opacity 0.2s;
  }
  & .nav button:hover:not(:disabled) {
    background: var(--fg);
    color: var(--bg);
  }
  & .nav button:disabled {
    opacity: 0.25;
    cursor: default;
  }

  /* ---------- desktop ---------- */
  @media (min-width: 900px) and (min-aspect-ratio: 1/1) {
    & .top {
      padding: 16px 28px 0;
    }
    & .meta {
      font-size: 12px;
    }
    & .scr {
      flex-direction: row-reverse;
      align-items: center;
      padding: 80px 64px 100px;
      gap: 48px;
    }
    & .vis {
      flex: 1 1 46%;
      height: 100%;
    }
    & .txt {
      flex: 1 1 54%;
      padding: 0;
    }
    & .m-marquee .vis,
    & .m-products .vis {
      flex-basis: 50%;
    }
    & .marquee {
      margin: 0;
      width: 100%;
    }
    & .big,
    & .m-ending .big {
      font-size: clamp(48px, min(6.4vw, 11vh), 124px);
    }
    & .big.md {
      font-size: clamp(42px, min(5.4vw, 9.4vh), 104px);
    }
    & .body {
      font-size: clamp(17px, 1.45vw, 22px);
    }
    & .punch {
      font-size: clamp(19px, 1.7vw, 26px);
    }
    & .nav {
      right: 28px;
      bottom: 28px;
    }
  }

  /* ---------- pohyb ---------- */
  & .scr.on .w {
    animation: wr-up 0.55s ${EASE} both;
    animation-delay: calc(var(--d, 0) * 80ms + 120ms);
  }
  & .scr.on .body,
  & .scr.on .sub,
  & .scr.on .kicker,
  & .scr.on .end,
  & .scr.on .dots figcaption {
    animation: wr-fade 0.5s ${EASE} both;
    animation-delay: calc(var(--d, 0) * 90ms + 380ms);
  }
  & .scr.on .punch,
  & .scr.on .hint {
    animation: wr-fade 0.5s ${EASE} both;
    animation-delay: 650ms;
  }
  & .scr.on .highlight {
    animation: wr-stamp 0.5s ${EASE} both;
    animation-delay: 900ms;
  }
  & .scr.on .pop {
    transform-box: fill-box;
    transform-origin: center;
    animation: wr-pop 0.45s ${EASE} both;
  }
  & .scr.on .ring {
    transform-box: fill-box;
    transform-origin: center;
    animation: wr-ring 0.8s ${EASE} both;
  }
  & .scr.on .hero .num {
    animation: wr-hero 0.7s ${EASE} both;
  }
  & .scr.on.m-zero .hero .num {
    animation: wr-slam 0.75s cubic-bezier(0.3, 1.6, 0.5, 1) both;
  }
  & .scr.on .banana {
    animation: wr-banana 1.1s ${EASE} 0.5s both;
  }
  & .scr.on .sun {
    animation: wr-hero 0.8s ${EASE} both;
  }
  & .scr.on .monkey {
    animation: wr-peek 0.9s ${EASE} 0.35s both;
  }
  & .scr.on .hint .arrow {
    animation: wr-nudge 1.4s ease-in-out 1.2s infinite;
  }
  & .scr.on .stamp.s0 {
    animation: wr-stamp0 0.55s cubic-bezier(0.3, 1.5, 0.5, 1) 0.15s both;
  }
  & .scr.on .stamp.s1 {
    animation: wr-stamp1 0.55s cubic-bezier(0.3, 1.5, 0.5, 1) 0.4s both;
  }
  & .scr.on .stripe .track {
    animation: wr-marquee 16s linear infinite;
  }
  & .scr.on .stripe:nth-child(2n) .track {
    animation-direction: reverse;
    animation-duration: 19s;
  }
  & .scr.on .stripe {
    animation: wr-fade 0.5s ${EASE} both;
  }
  & .scr.on .stripe:nth-child(2) {
    animation-delay: 0.1s;
  }
  & .scr.on .stripe:nth-child(3) {
    animation-delay: 0.2s;
  }
  & .scr.on .stripe:nth-child(4) {
    animation-delay: 0.3s;
  }
  & .scr.on .card {
    animation: wr-up 0.55s ${EASE} both;
    animation-delay: calc(var(--d, 0) * 140ms + 150ms);
  }
  & .scr.on .mover {
    transform-box: fill-box;
    animation: wr-cross 1.4s cubic-bezier(0.6, 0, 0.2, 1) 0.5s both;
  }
  & .mover {
    transform: translate(160px, 90px);
  }
  & .scr.on .slide-l {
    animation: wr-left 0.7s ${EASE} both;
  }
  & .scr.on .slide-r {
    animation: wr-right 0.7s ${EASE} both;
  }
  & .scr.on .surf {
    animation: wr-surf 2.6s ease-in-out infinite;
  }

  @keyframes wr-fill {
    from {
      width: 0;
    }
  }
  @keyframes wr-up {
    from {
      opacity: 0;
      transform: translateY(0.6em);
    }
  }
  @keyframes wr-fade {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
  }
  @keyframes wr-pop {
    from {
      opacity: 0;
      transform: scale(0.2);
    }
  }
  @keyframes wr-ring {
    from {
      opacity: 0;
      transform: scale(0.3);
    }
  }
  @keyframes wr-hero {
    from {
      opacity: 0;
      transform: scale(0.82);
    }
  }
  @keyframes wr-slam {
    from {
      opacity: 0;
      transform: scale(2.4);
    }
  }
  @keyframes wr-banana {
    0% {
      opacity: 0;
      transform: translate(80%, -260%) rotate(-140deg);
    }
    70% {
      opacity: 1;
      transform: translate(-10%, -26%) rotate(26deg);
    }
    100% {
      transform: translate(-10%, -30%) rotate(18deg);
    }
  }
  @keyframes wr-peek {
    from {
      opacity: 0;
      transform: translate(30%, 10%) rotate(12deg);
    }
  }
  @keyframes wr-nudge {
    0%,
    100% {
      transform: none;
    }
    50% {
      transform: translateX(6px);
    }
  }
  @keyframes wr-stamp {
    from {
      opacity: 0;
      transform: rotate(-1.5deg) scale(1.4);
    }
  }
  @keyframes wr-stamp0 {
    from {
      opacity: 0;
      transform: rotate(-40deg) scale(1.6);
    }
  }
  @keyframes wr-stamp1 {
    from {
      opacity: 0;
      transform: rotate(40deg) scale(1.6);
    }
  }
  @keyframes wr-marquee {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }
  @keyframes wr-cross {
    from {
      transform: translate(0, 0);
    }
    55% {
      transform: translate(160px, 0);
    }
    to {
      transform: translate(160px, 90px);
    }
  }
  @keyframes wr-left {
    from {
      opacity: 0;
      transform: translateX(-30px);
    }
  }
  @keyframes wr-right {
    from {
      opacity: 0;
      transform: translateX(30px);
    }
  }
  @keyframes wr-surf {
    0%,
    100% {
      transform: translateY(0) rotate(-3deg);
    }
    50% {
      transform: translateY(-12px) rotate(3deg);
    }
  }

  /* bez pohybu: všetko rovno vo finálnom stave */
  @media (prefers-reduced-motion: reduce) {
    &,
    & * {
      animation: none !important;
      transition: none !important;
    }
    & .scr {
      transform: none;
    }
  }
`
