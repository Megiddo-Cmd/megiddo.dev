import { useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, Code2, Command, Github,
  Globe2, Layers3, Menu, Sparkles, Terminal, Wrench, X,
} from 'lucide-react';
import { GlassCard } from './components/GlassCard';
import { content, type Language } from './data/content';

const languages: Language[] = ['ko', 'en', 'ja'];
const languageNames: Record<Language, string> = { ko: 'KR', en: 'EN', ja: 'JP' };
const navIds = ['top', 'about', 'toolbox', 'archive'] as const;

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 42 42" fill="none">
        <path d="M21 3.5 25.6 16.4 38.5 21l-12.9 4.6L21 38.5l-4.6-12.9L3.5 21l12.9-4.6L21 3.5Z" fill="currentColor" />
        <circle cx="21" cy="21" r="3.4" fill="#101820" />
      </svg>
    </span>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>('ko');
  const [menuOpen, setMenuOpen] = useState(false);
  const t = content[language];

  const closeMenu = () => setMenuOpen(false);
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    closeMenu();
  };

  return (
    <div className="site-shell" id="top">
      <div className="ambient ambient--cyan" aria-hidden="true" />
      <div className="ambient ambient--violet" aria-hidden="true" />
      <div className="ambient ambient--blue" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <header className="topbar glass-card glass-card--quiet">
        <a className="brand" href="#top" onClick={(event) => { event.preventDefault(); scrollTo('top'); }} aria-label="Megiddo, home">
          <BrandMark />
          <span className="brand-name">MEGIDDO<span className="brand-period">.</span></span>
          <span className="brand-divider" />
          <span className="brand-caption">DEV ARCHIVE</span>
        </a>

        <nav className={`main-nav ${menuOpen ? 'main-nav--open' : ''}`} aria-label="Main navigation">
          {navIds.map((id) => {
            const label = id === 'top' ? t.nav.home : id === 'about' ? t.nav.about : id === 'toolbox' ? t.nav.stack : t.nav.work;
            return <a key={id} href={`#${id}`} onClick={(event) => { event.preventDefault(); scrollTo(id); }}>{label}</a>;
          })}
        </nav>

        <div className="topbar-actions">
          <div className="language-switch" role="group" aria-label="Select language">
            {languages.map((lang) => (
              <button key={lang} type="button" onClick={() => setLanguage(lang)} className={language === lang ? 'is-active' : ''} aria-pressed={language === lang}>
                {languageNames[lang]}
              </button>
            ))}
          </div>
          <a className="topbar-github" href="https://github.com/Megiddo-Cmd" target="_blank" rel="noreferrer" aria-label="Megiddo-Cmd on GitHub"><Github size={17} /></a>
          <button type="button" className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-mark"><Sparkles size={12} /></span>{t.eyebrow}</div>
            <h1 id="hero-title"><span className="hero-greeting">{t.greeting}</span><br /><span className="hero-name">{t.name}<span className="hero-period">.</span></span></h1>
            <p className="hero-line">{t.heroLine}</p>
            <p className="hero-description">{t.heroCopy}</p>
            <div className="hero-buttons">
              <button className="button button--primary" type="button" onClick={() => scrollTo('archive')}>
                {t.nav.work}<ArrowDown size={15} />
              </button>
              <a className="button button--ghost" href="https://github.com/Megiddo-Cmd" target="_blank" rel="noreferrer">
                <Github size={16} /> GitHub <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="hero-footnote"><span className="footnote-line" /> <span>{t.motto}</span></div>
          </div>

          <div className="hero-side">
            <GlassCard className="profile-card" tone="bright">
              <div className="profile-card__topline"><span className="micro-label">PROFILE / 001</span><span className="online-indicator"><i /> OPEN TO CURIOSITY</span></div>
              <div className="profile-avatar" aria-hidden="true"><span className="avatar-orbit avatar-orbit--one" /><span className="avatar-orbit avatar-orbit--two" /><span className="avatar-core"><BrandMark /></span><span className="avatar-star avatar-star--one">✳</span><span className="avatar-star avatar-star--two">✦</span></div>
              <div className="profile-card__identity"><span className="identity-handle">@MEGIDDO-CMD</span><span className="identity-motto">{t.motto}</span></div>
              <div className="profile-card__meta"><span><Globe2 size={14} />{t.location}</span><span><Terminal size={14} />{t.status}</span></div>
              <div className="profile-card__index"><span>DEV ARCHIVE</span><span>EST. IN PROGRESS <span className="index-dot" /></span></div>
            </GlassCard>
            <div className="hero-side-note"><span className="note-symbol">✳</span><span>Curiosity in,<br />useful things out.</span></div>
          </div>
          <div className="hero-index"><span>SCROLL TO EXPLORE</span><span className="hero-index__line" /></div>
        </section>

        <section className="about section-wrap" id="about" aria-labelledby="about-title">
          <div className="section-heading">
            <p className="section-kicker">{t.aboutKicker}</p>
            <h2 id="about-title">{t.aboutTitle}</h2>
          </div>
          <div className="about-body">
            <p className="about-lead">{t.aboutCopy}</p>
            <GlassCard className="quote-card" tone="quiet">
              <span className="quote-mark">“</span>
              <p>{t.motto}</p>
              <span className="quote-byline">— MEGIDDO / ALWAYS LEARNING</span>
            </GlassCard>
          </div>
          <div className="interest-header"><span className="section-kicker">{t.interestTitle}</span><span className="interest-rule" /></div>
          <div className="interest-list">
            {t.interests.map((item, index) => {
              const Icon = index === 0 ? Command : index === 1 ? Wrench : Layers3;
              return (
                <GlassCard key={item.number} as="article" className="interest-card" tone="quiet">
                  <span className="interest-number">{item.number}</span>
                  <span className="interest-icon"><Icon size={19} strokeWidth={1.6} /></span>
                  <div className="interest-text"><h3>{item.title}</h3><p>{item.copy}</p></div>
                  <ArrowUpRight className="interest-arrow" size={16} />
                </GlassCard>
              );
            })}
          </div>
        </section>

        <section className="toolbox section-wrap" id="toolbox" aria-labelledby="toolbox-title">
          <div className="section-heading section-heading--row">
            <div><p className="section-kicker">{t.stackKicker}</p><h2 id="toolbox-title">{t.stackTitle}</h2></div>
            <div className="toolbox-stamp"><Code2 size={17} /><span>LEARN<br />BY MAKING</span></div>
          </div>
          <div className="toolbox-columns">
            <GlassCard className="toolbox-panel" tone="bright">
              <div className="panel-head"><span className="panel-icon"><Code2 size={16} /></span><span className="micro-label">01 — CODE</span></div>
              <h3>{t.languagesTitle}</h3>
              <div className="skill-tags">{t.stackItems.map((item, i) => <span className={`skill-tag skill-tag--${i + 1}`} key={item}><i />{item}</span>)}</div>
              <p className="panel-caption">Things I use, things I’m learning.</p>
            </GlassCard>
            <GlassCard className="toolbox-panel toolbox-panel--tools" tone="quiet">
              <div className="panel-head"><span className="panel-icon"><Wrench size={16} /></span><span className="micro-label">02 — ENVIRONMENT</span></div>
              <h3>{t.systemsTitle}</h3>
              <div className="tool-list">{t.toolItems.map((item) => <span className="tool-chip" key={item}><Check size={12} />{item}</span>)}</div>
              <p className="panel-caption">Configured around how I like to work.</p>
            </GlassCard>
            <div className="toolbox-aside"><span className="aside-orbit"><Sparkles size={18} /></span><p>Small steps.<br /><em>Real things.</em></p><span className="aside-meta">A WORK IN PROGRESS — AND THAT’S THE POINT.</span></div>
          </div>
        </section>

        <section className="archive section-wrap" id="archive" aria-labelledby="archive-title">
          <div className="section-heading section-heading--row archive-heading">
            <div><p className="section-kicker">{t.workKicker}</p><h2 id="archive-title">{t.workTitle}</h2></div>
            <span className="archive-count"><span>01</span> / PROJECT</span>
          </div>
          <GlassCard as="article" className="project-card" tone="bright">
            <div className="project-art" aria-hidden="true">
              <div className="project-art__grid" />
              <div className="project-art__orbit project-art__orbit--a" />
              <div className="project-art__orbit project-art__orbit--b" />
              <span className="project-art__spark project-art__spark--a">✳</span>
              <span className="project-art__spark project-art__spark--b">✦</span>
              <div className="project-glyph"><span className="glyph-bracket">{'{'}</span><span className="glyph-c">C</span><span className="glyph-arrow">→</span><span className="glyph-bracket">{'<'}</span></div>
              <span className="project-art__label">BLOCKS / COMPILE / CREATE</span>
            </div>
            <div className="project-info">
              <div className="project-topline"><span className="project-type"><i />{t.projectType}</span><span className="project-number">PROJECT_001</span></div>
              <h3>{t.projectTitle}<span className="hero-period">.</span></h3>
              <p>{t.projectCopy}</p>
              <div className="project-tags">{t.projectTags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <div className="project-actions">
                <a className="button button--primary" href="https://cinder-megiddo-cmd.vercel.app" target="_blank" rel="noreferrer">{t.openProject}<ArrowUpRight size={15} /></a>
                <a className="source-link" href="https://github.com/Megiddo-Cmd/Cinder" target="_blank" rel="noreferrer"><Github size={15} />{t.sourceCode}</a>
              </div>
              <span className="project-card__corner" aria-hidden="true">C / 01</span>
            </div>
          </GlassCard>
          <div className="archive-bottom"><p>{t.archiveNote}</p><a className="archive-link" href="https://github.com/Megiddo-Cmd" target="_blank" rel="noreferrer">{t.githubCta}<ArrowRight size={16} /></a></div>
        </section>

        <section className="closing section-wrap" aria-label="Closing note">
          <div className="closing-line" />
          <div className="closing-mark"><BrandMark /></div>
          <p>{t.footer}</p>
          <a href="#top" className="back-top" onClick={(event) => { event.preventDefault(); scrollTo('top'); }}><ArrowDown size={14} />{t.top}</a>
        </section>
      </main>

      <footer className="site-footer section-wrap"><span>© {new Date().getFullYear()} MEGIDDO-CMD</span><span>MADE WITH CURIOSITY <span className="footer-spark">✳</span></span><a href="https://github.com/Megiddo-Cmd" target="_blank" rel="noreferrer"><Github size={13} />GITHUB</a></footer>
    </div>
  );
}
