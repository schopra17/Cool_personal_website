import { personalInfo, projects, press } from '../data/portfolioData';
import { posts, formatDate } from '../lib/posts';
import { navigate, scrollToSection } from '../lib/useHashRoute';
import PhotoSlideshow from './PhotoSlideshow';
import Media from './Media';
import { heroSlideshow } from '../data/portfolioData';
import { folderPhotos } from '../lib/photos';

/* The reference desktop had a now-playing panel and a system monitor. Same
   furniture, repurposed: the side column carries the latest post and whatever
   is actually on the bench, both read from real data rather than hardcoded. */

/* Featured projects window above the home window: one tile per line of
   work, each opening its project. A tile shows, in order of preference:
     1. src/assets/photos/featured/<project id>.mp4 (or .jpg/.png), a clip cut
        just for this strip, so a project can feature a different shot than
        its card;
     2. the first .mp4 in the project's own folder;
     3. the project's first still.
   Projects with nothing to show are skipped, so adding photos is enough to
   make a tile appear. */
const REEL: { id: string; label: string }[] = [
  { id: 'proj1',  label: 'Robots in deformable ground' },
  { id: 'proj2',  label: 'Jamming feet' },
  { id: 'proj4',  label: 'Flapping wing robots' },
  { id: 'proj5',  label: 'Embedded sensing' },
  { id: 'proj11', label: 'Pupper' },
  { id: 'proj13', label: "Maker's Pet" },
  { id: 'proj12', label: 'Robot arm' },
  { id: 'proj8',  label: 'Dexcom' },
];

const isClip = (src: string) => /\.mp4($|\?)/i.test(src);
const featured = folderPhotos('featured');

const reel = REEL.flatMap(r => {
  const p = projects.find(x => x.id === r.id);
  if (!p) return [];
  const override = featured.find(f => f.name === r.id);
  const photos = p.photos ?? [];
  const item = override ?? photos.find(ph => isClip(ph.src)) ?? photos[0];
  return item ? [{ ...r, title: p.title, item }] : [];
});

export default function Hero() {
  const scroll = (id: string) => scrollToSection(id);

  const latest = posts[0];
  const currentProjects = projects.filter(p => p.category === 'Current Projects');

  return (
    <section id="hero" className="hero-section">
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="hero-bg-glow" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-6 pt-28 pb-16" style={{ position: 'relative', zIndex: 1, width: '100%' }}>
        {reel.length > 0 && (
          <div className="win hero-featured">
            <div className="win-bar">
              <div className="win-dots" aria-hidden="true">
                <span className="win-dot" />
                <span className="win-dot" />
              </div>
              <span className="win-title">~/shivam $ featured projects</span>
            </div>
            <ul className="win-body hero-reel" aria-label="Featured projects" style={{ ['--reel-n' as string]: reel.length }}>
              {reel.map(r => (
                <li key={r.id}>
                  <button
                    className="hero-reel-tile"
                    onClick={() => navigate('/project/' + r.id)}
                    aria-label={`Open project: ${r.title}`}
                  >
                    <Media item={r.item} alt="" eager className={isClip(r.item.src) ? 'is-clip' : 'is-still'} />
                    <span className="hero-reel-label font-mono">{r.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="hero-desk">

          {/* ── Main window ── */}
          <div className="win hero-win-main">
            <div className="win-bar">
              <div className="win-dots" aria-hidden="true">
                <span className="win-dot" />
                <span className="win-dot" />
              </div>
              <span className="win-title">~/shivam $ home</span>
            </div>

            <div className="win-body hero-win-main-body">
              <div className="hero-name-row">
                <div style={{ flex: '1 1 320px', minWidth: 0 }}>
                  <div className="hero-eyebrow">
                    <span className="hero-dot" aria-hidden="true" />
                    <span className="hero-eyebrow-lines">
                      <span>Staff Engineer at Dexcom</span>
                      <span>PhD Robotics, UC San Diego</span>
                    </span>
                  </div>

                  <h1 className="hero-name">
                    Shivam<br />
                    <span className="hero-name-accent">
                      Chopra, PhD<span className="hero-cursor" aria-hidden="true">_</span>
                    </span>
                  </h1>

                  <p className="hero-tagline">Building hardware that senses, moves, and makes this world a better place for the people.</p>
                </div>

                {personalInfo.photo && (
                  <figure className="photo-frame hero-photo">
                    <img src={personalInfo.photo} alt={personalInfo.name} width={1600} height={2133} fetchPriority="high" />
                  </figure>
                )}
              </div>

              <p className="hero-sub">
                I'm a mechanical engineer and systems-level hardware lead with a PhD in Mechanical
                Engineering (Robotics) from UC San Diego. My work spans early-stage robotic systems,
                published in IEEE and covered by outlets like New Atlas, and wearable hardware
                development at Dexcom, where I lead subsystem architecture from concept through
                build readiness and validation.
              </p>

              {/* Two buttons, not three: the work itself and the resume. The
                  profile links sit below as plain links, so GitHub stays one
                  click away without being presented as headline evidence. */}
              <div className="hero-cta">
                <button className="btn-primary" onClick={() => scroll('projects')}>View Projects</button>
                <a href={personalInfo.resumeUrl} target="_blank" rel="noreferrer" className="btn-ghost">Resume ↗</a>
              </div>

              <div className="hero-links font-mono">
                {[
                  { label: 'Google Scholar', href: personalInfo.scholar },
                  { label: 'LinkedIn',       href: personalInfo.linkedin },
                  { label: 'GitHub',         href: personalInfo.github },
                ].filter(l => l.href).map((l, i) => (
                  <span key={l.label}>
                    {i > 0 && <span className="hero-links-sep" aria-hidden="true">·</span>}
                    <a href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>
                  </span>
                ))}
              </div>

              {press.length > 0 && (
                <div className="hero-press" aria-label="Press coverage">
                  <span className="hero-press-label font-mono">Work featured in</span>
                  <ul className="hero-press-list">
                    {press.map(p => (
                      <li key={p.name}>
                        {p.url
                          ? <a href={p.url} target="_blank" rel="noreferrer">{p.name}</a>
                          : p.name}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* ── Side column ── */}
          <div className="hero-side">

            {/* Rotating slideshow — hidden until real photos exist */}
            <PhotoSlideshow slides={heroSlideshow} title="gallery" />

            {/* Latest writing */}
            {latest && (
              <div className="win">
                <div className="win-bar">
                  <div className="win-dots" aria-hidden="true">
                    <span className="win-dot" />
                    <span className="win-dot" />
                  </div>
                  <span className="win-title">recent updates</span>
                </div>
                <div className="win-body">
                  <p className="bench-title">
                    {formatDate(latest.date)} · {latest.readingTime} min read
                  </p>
                  {/* The headline is the point of this panel, so it gets the
                      display face rather than the small muted body style. */}
                  <p className="bench-headline">{latest.title}</p>
                  <button className="bench-link font-mono" onClick={() => navigate('/blog/' + latest.slug)}>
                    Read ↗
                  </button>
                </div>
              </div>
            )}

            {/* Current platforms */}
            {currentProjects.length > 0 && (
              <div className="win">
                <div className="win-bar">
                  <div className="win-dots" aria-hidden="true">
                    <span className="win-dot win-dot-live" />
                    <span className="win-dot" />
                  </div>
                  <span className="win-title">current projects</span>
                </div>
                <div className="win-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                  {currentProjects.map(p => (
                    <div key={p.id} style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                      {p.photos?.[0] && (
                        <div className="bench-thumb" aria-hidden="true">
                          <Media item={p.photos[0]} alt="" />
                        </div>
                      )}
                      <div>
                        <p className="bench-headline bench-headline-sm">{p.title}</p>
                        <p className="bench-desc">{p.description}</p>
                        {p.website && (
                          <a className="bench-link font-mono" href={p.website} target="_blank" rel="noreferrer">
                            {p.websiteLabel ?? 'Project site'} ↗
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                  <button className="bench-link font-mono" onClick={() => scroll('current-projects')}>
                    Open ↗
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
