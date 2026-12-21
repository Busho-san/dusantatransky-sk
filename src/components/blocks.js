// Spoločné stavebné bloky stránok. Štýly sú prevzaté z pôvodných
// layoutov (Služby, Klienti, Bushido, pätička), aby vzhľad ostal rovnaký.
import React, { useEffect } from "react"
import styled from "styled-components"
import { Link } from "gatsby"

import Burger, { LinkedInIcon, SubstackIcon } from "./burger"
import Avatar from "./avatar"
import { LINKS } from "../data/links"
import hand from "../images/hand.gif"

/* ---------- rámec stránky ---------- */

const BurgerWrapper = styled.div`
  position: fixed;
  width: 100vw;
  height: 30px;
  top: 0;
  right: 0;
  z-index: 99999;
`

const AvatarWrapper = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  z-index: 9999;
`

// Prepína farbu burgera podľa toho, či je pod ním tmavá sekcia.
const NavColor = () => {
  useEffect(() => {
    const update = () => {
      const x = window.innerWidth - 60
      const els = document.elementsFromPoint
        ? document.elementsFromPoint(x, 100)
        : []
      const section = els
        .map(el => el.closest && el.closest("[data-tone]"))
        .find(Boolean)
      const dark = section && section.getAttribute("data-tone") === "dark"
      document.body.classList.toggle("on-dark", !!dark)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])
  return null
}

export const PageShell = ({ children }) => (
  <div style={{ width: "100%", overflowX: "hidden", position: "relative" }}>
    <NavColor />
    <BurgerWrapper>
      <Burger />
    </BurgerWrapper>
    <AvatarWrapper>
      <Link to="/" aria-label="Domov">
        <Avatar />
      </Link>
    </AvatarWrapper>
    {children}
  </div>
)

/* ---------- sekcie ---------- */

const tones = {
  dark: { bg: "var(--black)", fg: "var(--white)", stroke: "var(--white)" },
  light: { bg: "var(--white)", fg: "var(--black)", stroke: "var(--black)" },
  orange: { bg: "var(--orange)", fg: "var(--black)", stroke: "var(--black)" },
}

const SectionWrapper = styled.section`
  width: 100%;
  background: ${p => tones[p.tone].bg};
  padding: 90px 0;
  position: relative;
  overflow-x: clip;
  * {
    color: ${p => tones[p.tone].fg};
  }
  h2 {
    padding-top: 0;
    margin: 0 0 24px;
  }
  .outline {
    font-family: "MyWebFont", sans-serif;
    font-weight: normal;
    line-height: 0.95;
    font-size: 64px;
    letter-spacing: 0;
    color: transparent;
    -webkit-text-stroke: 1px ${p => tones[p.tone].stroke};
  }
  .eyebrow {
    margin-bottom: 18px;
  }
  .lead {
    font-size: 20px;
    line-height: 1.8;
    max-width: 700px;
  }
  a.textLink {
    background-image: linear-gradient(
      120deg,
      var(--orange) 0%,
      var(--orange) 100%
    );
    background-repeat: no-repeat;
    background-size: 100% 7%;
    background-position: 0 100%;
    transition: 0.3s linear;
    &:hover {
      background-size: 100% 20%;
    }
  }
  @media (max-width: 1000px) {
    padding: 64px 0;
    .outline {
      font-size: 10vw;
    }
  }
`

const Inner = styled.div`
  width: 900px;
  margin: 0 auto;
  @media (max-width: 1000px) {
    width: 100%;
    padding: 0 25px;
  }
`

export const Section = ({ id, tone = "light", children }) => (
  <SectionWrapper id={id} tone={tone} data-tone={tone === "dark" ? "dark" : "light"}>
    <Inner>{children}</Inner>
  </SectionWrapper>
)

// Pravý blok so šírkou 70 % (z layoutu Služby)
export const BlokRight = styled.div.attrs({ className: "blok" })`
  position: relative;
  width: 70%;
  margin-left: 30%;
  padding: 24px 0;
  p {
    padding: 0 25px 25px 0;
  }
  @media (max-width: 1000px) {
    width: 100%;
    margin-left: 0;
    padding: 25px 0;
    p {
      padding: 0 0 25px 0;
    }
  }
`

// Riadok s horným okrajom (z layoutu Bushido)
export const Rule = styled.div`
  border-top: 1px solid currentColor;
  padding: 28px 0;
  display: grid;
  grid-template-columns: 36% 1fr;
  column-gap: 40px;
  align-items: start;
  & > * {
    grid-column: 1 / -1;
  }
  & > h2,
  & > h3 {
    grid-column: 1;
  }
  & > .blok {
    grid-column: 2;
    grid-row: 1 / span 4;
    width: 100%;
    margin-left: 0;
    padding: 0;
  }
  & > h2.outline {
    font-size: 48px;
    margin-bottom: 12px;
  }
  & > h2:not(.outline) {
    font-size: 36px;
    line-height: 1.2;
  }
  h3 {
    margin-bottom: 12px;
  }
  @media (max-width: 800px) {
    grid-template-columns: 1fr;
    & > .blok {
      grid-column: 1;
      grid-row: auto;
      padding-top: 12px;
    }
    & > h2.outline {
      font-size: 10vw;
    }
  }
  .meta {
    font-weight: 900;
    font-size: 14px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--orange) !important;
  }
  p {
    padding-bottom: 20px;
  }
`

export const Tag = styled.span`
  display: inline-block;
  font-weight: 900;
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
  border: 1px solid currentColor;
  padding: 2px 8px;
  margin-left: 10px;
  vertical-align: middle;
`

export const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 28px;
  margin-top: 28px;
`

const ButtonLink = styled.a`
  display: inline-block;
  font-family: "Raleway", sans-serif;
  font-weight: 900;
  font-size: 14px;
  letter-spacing: 3px;
  text-transform: uppercase;
  padding: 16px 26px;
  background: var(--orange);
  color: var(--black) !important;
  transition: 0.2s;
  &:hover {
    background: var(--black);
    color: var(--orange) !important;
  }
  &.ghost {
    background: transparent;
    box-shadow: inset 0 0 0 2px currentColor;
    color: inherit !important;
  }
  &.ghost:hover {
    background: var(--orange);
    color: var(--black) !important;
    box-shadow: none;
  }
`

export const Button = ({ href, ghost, children, external }) => (
  <ButtonLink
    href={href}
    className={ghost ? "ghost" : ""}
    {...(external
      ? { target: "_blank", rel: "noopener noreferrer" }
      : {})}
  >
    {children}
  </ButtonLink>
)

// Podčiarknutý textový link (z pätičky homepage)
export const UnderLink = styled.a`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 900;
  font-size: 14px;
  letter-spacing: 3px;
  text-transform: uppercase;
  svg {
    width: 16px;
    height: 16px;
    fill: currentColor;
  }
  &:before {
    content: "";
    width: 100%;
    position: absolute;
    left: 0;
    bottom: -4px;
    height: 2px;
    background-color: currentColor;
  }
  &:after {
    content: "";
    position: absolute;
    width: 100%;
    height: 2px;
    bottom: -4px;
    left: 0;
    background-color: var(--orange);
    transform: scaleX(0);
    transition: all 0.2s ease-in-out 0s;
    transform-origin: 0% 0%;
  }
  &:hover:after {
    transform: scaleX(1);
  }
`

/* ---------- pás dôkazov ---------- */

// Vľavo dve veľké čísla, vpravo štyri funkcie v mriežke 2 × 2.
const Strip = styled.div`
  background: var(--black);
  padding: 56px 50px;
  && * {
    color: var(--white);
  }
  .inner {
    max-width: 1100px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 40px 72px;
    align-items: center;
  }
  .stats {
    display: flex;
    gap: 40px;
  }
  .stat b {
    display: block;
    font-family: "MyWebFont", sans-serif;
    font-weight: normal;
    font-size: 72px;
    line-height: 1;
    color: var(--orange) !important;
  }
  .stat span {
    display: block;
    margin-top: 8px;
    font-weight: 900;
    font-size: 13px;
    letter-spacing: 3px;
    text-transform: uppercase;
  }
  .sep {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
  }
  ul {
    list-style: none;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0 40px;
  }
  li {
    border-top: 1px solid #3a3a3a;
    padding: 16px 0 16px 22px;
    position: relative;
    font-weight: 700;
    font-size: 17px;
    line-height: 1.4;
    &:before {
      content: "";
      position: absolute;
      left: 0;
      top: 24px;
      width: 8px;
      height: 8px;
      background: var(--orange);
    }
    a {
      font-size: inherit;
      font-weight: inherit;
      background-image: linear-gradient(var(--orange), var(--orange));
      background-repeat: no-repeat;
      background-size: 100% 2px;
      background-position: 0 100%;
    }
    a:hover {
      color: var(--orange) !important;
    }
  }
  @media (max-width: 1000px) {
    padding: 44px 25px;
    .inner {
      grid-template-columns: 1fr;
    }
  }
  @media (max-width: 600px) {
    .stat b {
      font-size: 56px;
    }
    ul {
      grid-template-columns: 1fr;
    }
    li {
      font-size: 16px;
    }
  }
`

export const ProofStrip = () => (
  <Strip data-tone="dark">
    <div className="inner">
      <div className="stats">
        <div className="stat">
          <b>15+</b>
          <span>rokov</span>
        </div>
        <span className="sep"> · </span>
        <div className="stat">
          <b>200+</b>
          <span>značiek</span>
        </div>
      </div>
      <ul>
        <li>
          <a href={LINKS.adma} target="_blank" rel="noopener noreferrer">
            Podpredseda ADMA
          </a>
        </li>
        <li>MBA v špecializácii Mastery in AI</li>
        <li>Spoluautor predmetu o AI na Univerzite Komenského</li>
        <li>
          <a href={LINKS.umelina} target="_blank" rel="noopener noreferrer">
            Zakladajúci porotca festivalu UMELINA
          </a>
        </li>
      </ul>
    </div>
  </Strip>
)

/* ---------- kontakt + pätička (z footer.js) ---------- */

const ContactWrapper = styled.section`
  display: block;
  width: 100%;
  padding: 90px 50px 0 50px;
  overflow: hidden;
  position: relative;
  background: var(--black);
  * {
    color: var(--white);
  }
  .inner {
    width: 900px;
    margin: 0 auto;
  }
  h2 {
    padding-top: 0;
  }
  .footer_mail {
    color: var(--black);
    -webkit-text-stroke: 1px var(--white);
    margin-top: 48px;
    margin-bottom: 24px;
    word-break: break-word;
    &:hover {
      color: var(--orange);
      -webkit-text-stroke: 1px var(--black);
    }
  }
  .socials {
    display: flex;
    justify-content: center;
    gap: 40px;
    margin-bottom: 56px;
  }
  .bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid #2c2c2c;
    padding: 20px 0;
    font-size: 14px;
    color: #a9a9a9;
  }
  .hand_gif {
    width: 60px;
  }
  @media (max-width: 1000px) {
    padding: 64px 25px 0 25px;
    .inner {
      width: 100%;
    }
  }
`

export const Contact = () => (
  <ContactWrapper id="kontakt" data-tone="dark">
    <div className="inner">
      <h2>Dajme AI poriadnu robotu.</h2>
      <p className="lead">
        Workshop, prednáška alebo niečo, čo sa ťažko pomenúva. Napíšte mi.
      </p>
    </div>
    <a className="footer_mail" href={LINKS.email}>
      dusan@tatransky.sk
    </a>
    <div className="socials">
      <UnderLink href={LINKS.linkedin} target="_blank" rel="me noopener noreferrer">
        <LinkedInIcon /> LinkedIn
      </UnderLink>
      <UnderLink href={LINKS.substack} target="_blank" rel="me noopener noreferrer">
        <SubstackIcon /> Substack
      </UnderLink>
    </div>
    <div className="inner bottom">
      <span>© {new Date().getFullYear()} Mgr. Dušan Tatranský, MBA</span>
      <UnderLink href={LINKS.en} hrefLang="en" lang="en">
        English version
      </UnderLink>
      <img loading="lazy" className="hand_gif" src={hand} alt="" />
    </div>
  </ContactWrapper>
)
