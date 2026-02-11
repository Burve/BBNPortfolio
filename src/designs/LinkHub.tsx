import { useEffect, useState } from 'react';
import { content, platformNames, type Article, type Project } from '../data/content';

const projectCategoryLabels: Record<Project['type'], string> = {
  github: 'TEMPLATE',
  fiction: 'FICTION',
  community: 'COMMUNITY',
};

function formatNumber(n: number): string {
  return n.toString().padStart(2, '0');
}

function resolveAvatarImageSrc(avatarImage: string): string {
  const isExternal = /^(https?:)?\/\//i.test(avatarImage);
  const isSpecialScheme = /^(data:|blob:)/i.test(avatarImage);

  if (isExternal || isSpecialScheme) {
    return avatarImage;
  }

  const normalizedPath = avatarImage.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${normalizedPath}`;
}

function ArticleCard({ article, index }: { article: Article; index: number }) {
  const platforms = Object.entries(article.links) as [keyof typeof platformNames, string][];

  return (
    <article
      className="editorial-fade-in"
      style={{ animationDelay: `${150 + index * 120}ms` }}
    >
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 py-8 sm:py-10">
        {/* Oversized editorial number */}
        <div className="shrink-0 select-none" aria-hidden="true">
          <span
            className="text-6xl sm:text-7xl font-semibold leading-none text-[#b8963e]/30"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {formatNumber(index + 1)}
          </span>
        </div>

        {/* Card content */}
        <div className="flex-1 min-w-0">
          <h3
            className="text-xl sm:text-2xl font-semibold text-[#1a1a1a] leading-snug mb-2"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {article.title}
          </h3>

          <p
            className="text-[15px] leading-relaxed text-[#6b6560] mb-4 max-w-xl"
            style={{ fontFamily: "'Libre Franklin', sans-serif" }}
          >
            {article.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="inline-block px-3 py-0.5 text-[10px] font-medium uppercase border border-[#b8963e]/40 text-[#b8963e] rounded-full"
                style={{
                  fontFamily: "'Libre Franklin', sans-serif",
                  letterSpacing: '0.12em',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Platform links */}
          <nav
            className="flex flex-wrap items-center gap-x-1 gap-y-1 text-[13px] text-[#6b6560]"
            style={{ fontFamily: "'Libre Franklin', sans-serif" }}
            aria-label={`Read "${article.title}" on other platforms`}
          >
            {platforms.map(([platform, url], i) => (
              <span key={platform} className="inline-flex items-center">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[#1a1a1a] hover:text-[#b8963e] transition-colors duration-300"
                  aria-label={`Read on ${platformNames[platform]}`}
                >
                  Read on {platformNames[platform]}
                </a>
                {i < platforms.length - 1 && (
                  <span className="mx-2 text-[#d4cdc4] select-none" aria-hidden="true">
                    &middot;
                  </span>
                )}
              </span>
            ))}
          </nav>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isSkool = project.type === 'community';

  return (
    <article
      className={`editorial-fade-in rounded-sm p-6 sm:p-8 transition-colors duration-300 ${
        isSkool ? 'bg-[#f5f0e6]' : 'bg-[#faf7f2]'
      }`}
      style={{ animationDelay: `${600 + index * 120}ms` }}
    >
      <span
        className="inline-block text-[10px] font-medium uppercase text-[#b8963e] mb-3"
        style={{
          fontFamily: "'Libre Franklin', sans-serif",
          letterSpacing: '0.15em',
        }}
      >
        {projectCategoryLabels[project.type]}
      </span>

      <h3
        className="text-xl sm:text-2xl font-semibold text-[#1a1a1a] leading-snug mb-2"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        {project.title}
      </h3>

      <p
        className="text-[15px] leading-relaxed text-[#6b6560] mb-5 max-w-lg"
        style={{ fontFamily: "'Libre Franklin', sans-serif" }}
      >
        {project.description}
      </p>

      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="editorial-link group/arrow inline-flex items-center gap-2 text-[#1a1a1a] font-medium text-sm hover:text-[#b8963e] transition-colors duration-300"
        style={{ fontFamily: "'Libre Franklin', sans-serif" }}
        aria-label={project.cta}
      >
        <span>{project.cta}</span>
        <span
          className="inline-block transition-transform duration-300 ease-out group-hover/arrow:translate-x-1.5"
          aria-hidden="true"
        >
          &rarr;
        </span>
      </a>
    </article>
  );
}

export default function LinkHub() {
  const [mounted, setMounted] = useState(false);
  const [avatarImageFailed, setAvatarImageFailed] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { brand, articles, projects, social } = content;
  const avatarImageSrc = brand.avatarImage?.trim()
    ? resolveAvatarImageSrc(brand.avatarImage.trim())
    : null;

  useEffect(() => {
    setAvatarImageFailed(false);
  }, [avatarImageSrc]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Libre+Franklin:wght@400;500&display=swap');

        @keyframes editorialFadeIn {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .editorial-fade-in {
          opacity: 0;
          animation: editorialFadeIn 0.7s cubic-bezier(0.23, 1, 0.32, 1) forwards;
        }

        .editorial-link {
          position: relative;
          text-decoration: none;
        }

        .editorial-link::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 0;
          height: 1px;
          background-color: #b8963e;
          transition: width 0.35s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .editorial-link:hover::after {
          width: 100%;
        }

        .editorial-rule {
          border: none;
          border-top: 1px solid #d4cdc4;
        }

        .editorial-rule-gold {
          border: none;
          border-top: 1px solid #b8963e;
          opacity: 0.4;
        }
      `}</style>

      <div
        className={`min-h-screen bg-[#faf7f2] text-[#1a1a1a] transition-opacity duration-500 ${
          mounted ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ fontFamily: "'Libre Franklin', sans-serif" }}
      >
        {/* ── Header ──────────────────────────────────────────────── */}
        <header className="pt-16 sm:pt-24 pb-12 px-6">
          <div className="max-w-2xl mx-auto text-center editorial-fade-in">
            {/* Avatar */}
            <div
              className="mx-auto mb-8 w-20 h-20 rounded-full border-2 border-[#b8963e]/50 flex items-center justify-center bg-[#f0ebe3] overflow-hidden"
              aria-hidden="true"
            >
              {avatarImageSrc && !avatarImageFailed ? (
                <img
                  src={avatarImageSrc}
                  alt=""
                  className="w-full h-full object-cover"
                  onError={() => {
                    setAvatarImageFailed(true);
                  }}
                />
              ) : (
                <span
                  className="text-xl font-semibold text-[#b8963e]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {brand.avatarPlaceholder}
                </span>
              )}
            </div>

            {/* Title */}
            <h1
              className="text-4xl md:text-5xl font-semibold tracking-tight text-[#1a1a1a] mb-2"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {brand.name.toUpperCase()}
            </h1>

            {/* Subtitle */}
            <p
              className="text-xs font-medium uppercase text-[#6b6560] mb-6"
              style={{
                fontFamily: "'Libre Franklin', sans-serif",
                letterSpacing: '0.15em',
              }}
            >
              {brand.network.toUpperCase()}
            </p>

            {/* Gold rule */}
            <hr className="editorial-rule-gold max-w-32 mx-auto mb-6" />

            {/* Tagline */}
            <p
              className="text-lg sm:text-xl italic text-[#6b6560] max-w-md mx-auto"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {brand.tagline}
            </p>
          </div>
        </header>

        {/* ── Articles Section ────────────────────────────────────── */}
        <section className="px-6 pb-16" aria-label="Selected Writing">
          <div className="max-w-2xl mx-auto">
            {/* Section label */}
            <div
              className="editorial-fade-in"
              style={{ animationDelay: '100ms' }}
            >
              <hr className="editorial-rule mb-10" />
              <h2
                className="text-[11px] font-medium uppercase text-[#6b6560] mb-2"
                style={{
                  fontFamily: "'Libre Franklin', sans-serif",
                  letterSpacing: '0.15em',
                }}
              >
                Selected Writing
              </h2>
            </div>

            {/* Article cards */}
            <div>
              {articles.map((article, i) => (
                <div key={article.id}>
                  <ArticleCard article={article} index={i} />
                  {i < articles.length - 1 && (
                    <hr className="editorial-rule" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Projects Section ────────────────────────────────────── */}
        <section
          className="px-6 py-16 bg-[#f0ebe3]"
          aria-label="Projects and Community"
        >
          <div className="max-w-2xl mx-auto">
            {/* Section label */}
            <div
              className="editorial-fade-in"
              style={{ animationDelay: '500ms' }}
            >
              <h2
                className="text-[11px] font-medium uppercase text-[#6b6560] mb-10"
                style={{
                  fontFamily: "'Libre Franklin', sans-serif",
                  letterSpacing: '0.15em',
                }}
              >
                Projects &amp; Community
              </h2>
            </div>

            {/* Project cards */}
            <div className="flex flex-col gap-6">
              {projects.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Footer ──────────────────────────────────────────────── */}
        <footer className="px-6 py-16" aria-label="Site footer">
          <div className="max-w-2xl mx-auto">
            <hr className="editorial-rule mb-10" />

            <div
              className="editorial-fade-in text-center"
              style={{ animationDelay: '800ms' }}
            >
              {/* Social links */}
              <nav
                className="flex justify-center items-center gap-x-2 mb-8 text-[13px] text-[#6b6560]"
                style={{ fontFamily: "'Libre Franklin', sans-serif" }}
                aria-label="Social links"
              >
                <a
                  href={social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[#1a1a1a] hover:text-[#b8963e] transition-colors duration-300"
                  aria-label="X"
                >
                  X
                </a>
                <span className="text-[#d4cdc4] select-none" aria-hidden="true">
                  &middot;
                </span>
                <a
                  href={social.bluesky}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[#1a1a1a] hover:text-[#b8963e] transition-colors duration-300"
                  aria-label="Bluesky"
                >
                  Bluesky
                </a>
                <span className="text-[#d4cdc4] select-none" aria-hidden="true">
                  &middot;
                </span>
                <a
                  href={social.email}
                  className="editorial-link text-[#1a1a1a] hover:text-[#b8963e] transition-colors duration-300"
                  aria-label="Email"
                >
                  Email
                </a>
              </nav>

              {/* Network name */}
              <p
                className="text-sm italic text-[#6b6560] mb-3"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {brand.network}
              </p>

              {/* Copyright */}
              <p
                className="text-[11px] text-[#6b6560]/60"
                style={{ fontFamily: "'Libre Franklin', sans-serif" }}
              >
                &copy; {new Date().getFullYear()} {brand.name}. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
