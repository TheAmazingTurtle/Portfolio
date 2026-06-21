import {
  ArrowUpRight,
  Building2,
  CalendarClock,
  ChevronDown,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Search,
  Star,
  Sun,
  Users,
  X,
} from "lucide-react";
import { type ReactNode, useEffect, useMemo, useState } from "react";
import githubRepos from "./data/githubRepos.json";
import { projects } from "./data/projects";
import type { Project, RepoContributor, RepoMeta } from "./data/types";

const repos = githubRepos as RepoMeta[];
const githubProfileUrl = "https://github.com/TheAmazingTurtle";
const linkedInProfileUrl = "https://www.linkedin.com/in/kent-francis-genilo-49aa02329/";
const emailAddress = "kentgenilo0504@gmail.com";
const emailHref = `mailto:${emailAddress}`;
const avatarUrl = "https://avatars.githubusercontent.com/u/196742540?v=4";
const aboutImageUrl = "assets/genilo-picture.jpg";
const upvImageUrl = "assets/upv-school.jpeg";
const upvCreditUrl =
  "https://www.linkedin.com/posts/the-university-of-the-philippines-visayas-share-7054742276194926592-3Dlj/";
const themeStorageKey = "portfolio-theme";
const projectsRouteHash = "#/projects";
const profileReadmeFullName = "TheAmazingTurtle/TheAmazingTurtle";
const primaryNavLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
];

type Theme = "light" | "dark";
type SkillLogo = {
  name: string;
  iconUrl: string;
  caption?: string;
  darkInvert?: boolean;
};

const deviconBaseUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const languageSkills: SkillLogo[] = [
  { name: "TypeScript", iconUrl: `${deviconBaseUrl}/typescript/typescript-original.svg` },
  { name: "JavaScript", iconUrl: `${deviconBaseUrl}/javascript/javascript-original.svg` },
  { name: "Dart", iconUrl: `${deviconBaseUrl}/dart/dart-original.svg` },
  { name: "C++", iconUrl: `${deviconBaseUrl}/cplusplus/cplusplus-original.svg` },
  { name: "Java", iconUrl: `${deviconBaseUrl}/java/java-original.svg` },
  { name: "Kotlin", iconUrl: `${deviconBaseUrl}/kotlin/kotlin-original.svg` },
  { name: "PHP", iconUrl: `${deviconBaseUrl}/php/php-original.svg` },
  { name: "HTML5", iconUrl: `${deviconBaseUrl}/html5/html5-original.svg` },
  { name: "CSS3", iconUrl: `${deviconBaseUrl}/css3/css3-original.svg` },
];

const toolSkills: SkillLogo[] = [
  { name: "React", iconUrl: `${deviconBaseUrl}/react/react-original.svg` },
  { name: "Vite", iconUrl: `${deviconBaseUrl}/vitejs/vitejs-original.svg` },
  { name: "Flutter", iconUrl: `${deviconBaseUrl}/flutter/flutter-original.svg` },
  { name: "Godot", caption: "GDScript", iconUrl: `${deviconBaseUrl}/godot/godot-original.svg` },
  { name: "SQLite", iconUrl: `${deviconBaseUrl}/sqlite/sqlite-original.svg` },
  { name: "Git", iconUrl: `${deviconBaseUrl}/git/git-original.svg` },
  { name: "GitHub", iconUrl: `${deviconBaseUrl}/github/github-original.svg`, darkInvert: true },
];

const combinedSkills = [...languageSkills, ...toolSkills];
const extraSkillTags = ["Riverpod", "GoRouter", "Drift", "Material 3", "Canvas UI", "GitHub Pages"];

const getInitialTheme = (): Theme => {
  if (typeof window === "undefined") {
    return "light";
  }

  const storedTheme = window.localStorage.getItem(themeStorageKey);

  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

const getCurrentHash = () => (typeof window === "undefined" ? "" : window.location.hash);

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));

const byMostRecentlyPushed = (first: RepoMeta, second: RepoMeta) =>
  new Date(second.pushedAt).getTime() - new Date(first.pushedAt).getTime();

const languageClassName = (language: string | null) =>
  `language-dot ${language ? `language-${language.toLowerCase().replace(/[^a-z0-9]+/g, "-")}` : ""}`;

function AppLink({
  href,
  children,
  variant = "secondary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  return (
    <a className={`button-link ${variant}`} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

function ThemeToggle({
  theme,
  nextTheme,
  onToggle,
  className = "",
  showLabel = false,
}: {
  theme: Theme;
  nextTheme: Theme;
  onToggle: () => void;
  className?: string;
  showLabel?: boolean;
}) {
  return (
    <button
      className={`theme-toggle${className ? ` ${className}` : ""}`}
      type="button"
      aria-label={`Switch to ${nextTheme} mode`}
      aria-pressed={theme === "dark"}
      title={`Switch to ${nextTheme} mode`}
      onClick={onToggle}
    >
      {theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
      {showLabel && <span>Switch to {nextTheme} mode</span>}
    </button>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const repo = repos.find((item) => item.fullName === project.fullName);
  const repoUrl = repo?.url ?? `https://github.com/${project.fullName}`;
  const liveUrl = project.liveUrl ?? repo?.homepageUrl;
  const updatedAt = repo?.pushedAt ? formatDate(repo.pushedAt) : "Recently";
  const language = repo?.primaryLanguage ?? "Project";
  const ownerLabel = repo?.ownerType === "Organization" ? repo.owner : "Personal";

  return (
    <article className="project-card">
      <div className="project-card-header">
        <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
        <div>
          <p className="eyebrow">
            {ownerLabel} - {project.role}
          </p>
          <h3>{project.title}</h3>
        </div>
        <span className="project-language">
          <span className={languageClassName(language)} />
          {language}
        </span>
      </div>

      <p className="project-summary">{project.summary}</p>

      <div className="tag-row" aria-label={`${project.title} technologies`}>
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      <details className="project-details">
        <summary>Highlights</summary>
        <ul className="highlight-list">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </details>

      <div className="card-footer">
        <span className="updated-meta">
          <CalendarClock size={16} aria-hidden="true" />
          Updated {updatedAt}
        </span>
        <div className="link-row">
          {liveUrl && (
            <AppLink href={liveUrl} variant="primary">
              <ExternalLink size={16} aria-hidden="true" />
              Live
            </AppLink>
          )}
          <AppLink href={repoUrl}>
            <Github size={16} aria-hidden="true" />
            Code
          </AppLink>
        </div>
      </div>
    </article>
  );
}

const getRepoSearchText = (repo: RepoMeta) =>
  [
    repo.fullName,
    repo.name,
    repo.owner,
    repo.description,
    repo.primaryLanguage,
    (repo.contributors ?? []).map((contributor) => contributor.login).join(" "),
    repo.repositoryTopics.join(" "),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

function ContributorCredits({ contributors }: { contributors: RepoContributor[] }) {
  const visibleContributors = contributors.slice(0, 3);
  const hiddenCount = Math.max(contributors.length - visibleContributors.length, 0);

  return (
    <div className="repo-credits compact" aria-label="Contributor credits">
      <span className="credits-label">
        <Users size={14} aria-hidden="true" />
        Credits
      </span>
      {visibleContributors.length > 0 ? (
        <div className="contributor-list compact">
          {visibleContributors.map((contributor) => (
            <a
              href={contributor.url}
              target="_blank"
              rel="noreferrer"
              key={contributor.login}
              title={`${contributor.login}: ${contributor.contributions} contributions`}
            >
              <img src={contributor.avatarUrl} alt="" />
              {contributor.login}
            </a>
          ))}
          {hiddenCount > 0 && <span className="contributor-more">+{hiddenCount}</span>}
        </div>
      ) : (
        <p>Unavailable</p>
      )}
    </div>
  );
}

function RepoRow({ repo }: { repo: RepoMeta }) {
  return (
    <article className="repo-row">
      <div className="repo-row-main">
        <span className="repo-owner">{repo.owner}</span>
        <h3>
          <a href={repo.url} target="_blank" rel="noreferrer">
            {repo.name}
          </a>
        </h3>
        {repo.description && <p>{repo.description}</p>}
      </div>

      <div className="repo-row-meta">
        <span>
          <span className={languageClassName(repo.primaryLanguage)} />
          {repo.primaryLanguage ?? "Unspecified"}
        </span>
        <span>
          <Star size={14} aria-hidden="true" />
          {repo.stargazerCount}
        </span>
        <span>
          <CalendarClock size={14} aria-hidden="true" />
          {formatDate(repo.pushedAt)}
        </span>
        {repo.ownerType === "Organization" && (
          <span>
            <Building2 size={14} aria-hidden="true" />
            Org
          </span>
        )}
        {repo.isFork && <span>Fork</span>}
      </div>

      <ContributorCredits contributors={repo.contributors ?? []} />

      <a
        className="repo-row-link"
        href={repo.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${repo.fullName}`}
      >
        <ArrowUpRight size={18} aria-hidden="true" />
      </a>
    </article>
  );
}

function RepoBrowser() {
  const [query, setQuery] = useState("");
  const personalRepos = useMemo(() => repos.filter((repo) => repo.ownerType === "User"), []);

  const filteredRepos = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return personalRepos;
    }

    return personalRepos.filter((repo) => getRepoSearchText(repo).includes(normalizedQuery));
  }, [personalRepos, query]);

  return (
    <section className="content-section" id="repositories">
      <div className="section-heading">
        <p className="eyebrow">Public GitHub</p>
        <h2>Personal Repos</h2>
        <p>
          A compact index of public personal repositories, kept factual and easy to scan after the
          featured work.
        </p>
      </div>

      <label className="search-control">
        <Search size={18} aria-hidden="true" />
        <span className="sr-only">Search repositories</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search personal repos"
        />
      </label>

      <div className="repo-list" aria-live="polite">
        {filteredRepos.map((repo) => (
          <RepoRow repo={repo} key={repo.fullName} />
        ))}
      </div>
    </section>
  );
}

function OrganizationWorkSection() {
  const organizationRepos = useMemo(() => repos.filter((repo) => repo.ownerType === "Organization"), []);
  const organizationGroups = useMemo(
    () =>
      [...new Set(organizationRepos.map((repo) => repo.owner))]
        .sort()
        .map((owner) => ({
          owner,
          repos: organizationRepos.filter((repo) => repo.owner === owner),
        })),
    [organizationRepos],
  );

  return (
    <section className="content-section" id="org-work">
      <div className="section-heading">
        <p className="eyebrow">Collaboration</p>
        <h2>Org Work</h2>
        <p>
          Public repositories from organizations, grouped by the team account they belong to and
          credited to contributors.
        </p>
      </div>

      <div className="organization-repo-groups">
        {organizationGroups.map((group) => (
          <section className="organization-repo-group" key={group.owner}>
            <div className="organization-heading">
              <Building2 size={20} aria-hidden="true" />
              <h3>{group.owner}</h3>
              <span>{group.repos.length} repos</span>
            </div>
            <div className="repo-list">
              {group.repos.map((repo) => (
                <RepoRow repo={repo} key={repo.fullName} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}

function RepoProjectCard({ repo }: { repo: RepoMeta }) {
  const fallbackDescription =
    repo.ownerType === "Organization"
      ? `Public organization project from ${repo.owner}.`
      : "Public personal project from TheAmazingTurtle.";

  return (
    <article className="repo-project-card">
      <div className="repo-project-card-top">
        <div>
          <span className="repo-owner">
            {repo.ownerType === "Organization" ? repo.owner : "Personal Project"}
          </span>
          <h3>
            <a href={repo.url} target="_blank" rel="noreferrer">
              {repo.name}
            </a>
          </h3>
        </div>
        <span className="project-language">
          <span className={languageClassName(repo.primaryLanguage)} />
          {repo.primaryLanguage ?? "Project"}
        </span>
      </div>

      <p>{repo.description ?? fallbackDescription}</p>

      <div className="repo-row-meta">
        <span>
          <CalendarClock size={14} aria-hidden="true" />
          {formatDate(repo.pushedAt)}
        </span>
        <span>
          <Star size={14} aria-hidden="true" />
          {repo.stargazerCount}
        </span>
        {repo.ownerType === "Organization" && (
          <span>
            <Building2 size={14} aria-hidden="true" />
            Org
          </span>
        )}
        {repo.isFork && <span>Fork</span>}
      </div>

      <ContributorCredits contributors={repo.contributors ?? []} />

      <div className="card-footer">
        <span className="updated-meta">
          <CalendarClock size={16} aria-hidden="true" />
          Updated {formatDate(repo.pushedAt)}
        </span>
        <div className="link-row">
          {repo.homepageUrl && (
            <AppLink href={repo.homepageUrl} variant="primary">
              <ExternalLink size={16} aria-hidden="true" />
              Live
            </AppLink>
          )}
          <AppLink href={repo.url}>
            <Github size={16} aria-hidden="true" />
            Code
          </AppLink>
        </div>
      </div>
    </article>
  );
}

function ProjectsPage() {
  const projectRepos = useMemo(
    () =>
      [...repos]
        .filter((repo) => repo.fullName !== profileReadmeFullName)
        .sort(byMostRecentlyPushed),
    [],
  );
  const personalRepos = useMemo(
    () => projectRepos.filter((repo) => repo.ownerType === "User"),
    [projectRepos],
  );
  const organizationGroups = useMemo(
    () =>
      [...new Set(projectRepos.filter((repo) => repo.ownerType === "Organization").map((repo) => repo.owner))]
        .sort((first, second) => first.localeCompare(second))
        .map((owner) => ({
          owner,
          repos: projectRepos.filter((repo) => repo.owner === owner).sort(byMostRecentlyPushed),
        })),
    [projectRepos],
  );

  return (
    <main className="projects-page" id="top">
      <section className="content-section page-hero" aria-labelledby="all-projects-title">
        <p className="eyebrow">Projects</p>
        <h1 id="all-projects-title">All Projects</h1>
        <p>
          A complete scan of public GitHub projects, grouped with personal work first and
          organization work after it.
        </p>
        <div className="hero-actions">
          <a className="button-link primary internal" href="#projects">
            Back Home
          </a>
        </div>
      </section>

      <section className="content-section project-page-section" aria-labelledby="personal-projects-title">
        <div className="section-heading">
          <p className="eyebrow">Personal</p>
          <h2 id="personal-projects-title">Personal Projects</h2>
          <p>{personalRepos.length} public personal repositories from TheAmazingTurtle.</p>
        </div>
        <div className="repo-project-grid">
          {personalRepos.map((repo) => (
            <RepoProjectCard repo={repo} key={repo.fullName} />
          ))}
        </div>
      </section>

      <section className="content-section project-page-section" aria-labelledby="organization-projects-title">
        <div className="section-heading">
          <p className="eyebrow">Organizations</p>
          <h2 id="organization-projects-title">Organization Projects</h2>
          <p>Public organization repositories grouped by team account.</p>
        </div>

        <div className="organization-repo-groups">
          {organizationGroups.map((group) => (
            <section className="organization-repo-group" key={group.owner}>
              <div className="organization-heading">
                <Building2 size={20} aria-hidden="true" />
                <h3>{group.owner}</h3>
                <span>{group.repos.length} repos</span>
              </div>
              <div className="repo-project-grid">
                {group.repos.map((repo) => (
                  <RepoProjectCard repo={repo} key={repo.fullName} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}

export function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [currentHash, setCurrentHash] = useState(getCurrentHash);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const nextTheme = theme === "light" ? "dark" : "light";
  const isProjectsPage = currentHash === projectsRouteHash;
  const featuredProjects = projects.filter((project) => project.featured);
  const toggleTheme = () => setTheme(nextTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem(themeStorageKey, theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
      setIsMenuOpen(false);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !isMenuOpen) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    if (currentHash === projectsRouteHash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    if (currentHash.startsWith("#") && currentHash.length > 1) {
      window.requestAnimationFrame(() => {
        document.getElementById(currentHash.slice(1))?.scrollIntoView();
      });
    }
  }, [currentHash]);

  return (
    <div className="site-frame">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="Kent Genilo home">
            <img src={avatarUrl} alt="" />
            <span>Kent Genilo</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {primaryNavLinks.map((link) => (
              <a href={link.href} key={link.href}>
                {link.label}
              </a>
            ))}
            <ThemeToggle theme={theme} nextTheme={nextTheme} onToggle={toggleTheme} />
          </nav>

          <button
            className="mobile-menu-button"
            type="button"
            aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          >
            {isMenuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <div className={`mobile-nav-layer${isMenuOpen ? " open" : ""}`} aria-hidden={!isMenuOpen}>
        <button
          className="mobile-nav-backdrop"
          type="button"
          aria-label="Close navigation"
          tabIndex={isMenuOpen ? 0 : -1}
          onClick={() => setIsMenuOpen(false)}
        />
        <aside className="mobile-nav-panel" id="mobile-navigation" aria-label="Mobile navigation">
          <div className="mobile-nav-header">
            <span>Menu</span>
            <button type="button" aria-label="Close navigation" onClick={() => setIsMenuOpen(false)}>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile primary navigation">
            {primaryNavLinks.map((link) => (
              <a href={link.href} key={link.href} onClick={() => setIsMenuOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>
          <ThemeToggle
            theme={theme}
            nextTheme={nextTheme}
            onToggle={toggleTheme}
            className="drawer-theme-toggle"
            showLabel
          />
        </aside>
      </div>

      <div className="site-shell">
        {isProjectsPage ? (
        <ProjectsPage />
      ) : (
        <main id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-greeting">Eyooo~</p>
            <h1 className="hero-title" id="hero-title">I'm Kent Genilo</h1>
            <div className="hero-actions">
              <a className="hero-about-button internal" href="#about">
                <span>About Me</span>
                <ChevronDown size={22} aria-hidden="true" />
              </a>
            </div>
            <div className="hero-socials" aria-label="Social media links">
              <a
                className="social-icon-button"
                href={linkedInProfileUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <Linkedin size={18} aria-hidden="true" />
              </a>
              <a
                className="social-icon-button"
                href={githubProfileUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <Github size={18} aria-hidden="true" />
              </a>
              <a className="social-icon-button" href={emailHref} aria-label="Email" title="Email">
                <Mail size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
          <aside className="hero-profile" aria-label="GitHub profile picture">
            <img className="hero-avatar" src={avatarUrl} alt="Kent Genilo GitHub avatar" />
          </aside>
        </section>

        <section className="content-section about-section" id="about" aria-labelledby="about-title">
          <div className="about-panel">
            <img className="about-avatar" src={aboutImageUrl} alt="Kent Genilo portrait" />
            <div className="about-copy">
              <p className="eyebrow">About Me</p>
              <h2 id="about-title">Kent Genilo</h2>
              <p>
                I'm a student developer from Iloilo, Philippines, currently studying at the
                University of the Philippines Visayas. I enjoy building practical web apps, mobile
                tools, and small games, and I like turning class projects and experiments into
                things people can actually try.
              </p>
              <div className="contact-list" aria-label="Contact details">
                <a href={emailHref}>
                  <Mail size={18} aria-hidden="true" />
                  <span>Email: {emailAddress}</span>
                </a>
                <span>
                  <MapPin size={18} aria-hidden="true" />
                  <span>Place: Iloilo, Philippines</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section skills-section" id="skills" aria-labelledby="skills-title">
          <div className="section-heading">
            <p className="eyebrow">Skills & Abilities</p>
            <h2 id="skills-title">Languages and Tools</h2>
            <p>
              A focused mix of languages, frameworks, engines, and tools I use for web apps,
              mobile projects, local data, and games.
            </p>
          </div>

          <div className="skill-logo-grid unified-skill-grid" aria-label="Skills and abilities">
            {combinedSkills.map((skill) => (
              <div
                className={`skill-logo-tile${skill.darkInvert ? " dark-invert" : ""}`}
                key={skill.name}
              >
                <img src={skill.iconUrl} alt={`${skill.name} logo`} loading="lazy" />
                <strong>{skill.name}</strong>
                {skill.caption && <span>{skill.caption}</span>}
              </div>
            ))}
          </div>

          <div className="skill-tag-panel" aria-label="Additional skills">
            {extraSkillTags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </section>

        <section className="content-section education-section" id="education" aria-labelledby="education-title">
          <div className="section-heading education-heading">
            <h2 id="education-title">Education</h2>
          </div>

          <article className="education-card">
            <img
              className="education-image"
              src={upvImageUrl}
              alt="University of the Philippines Visayas campus building"
              loading="lazy"
            />
            <div className="education-copy">
              <h3>Bachelor of Science in Computer Science</h3>
              <p className="education-school">University of the Philippines Visayas | Miagao, Iloilo</p>
              <p className="education-years">2023 - 2027</p>
              <a className="education-credit" href={upvCreditUrl} target="_blank" rel="noreferrer">
                Photo credit: University of the Philippines Visayas
              </a>
            </div>
          </article>
        </section>

        <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
          <div className="section-heading-row">
            <div className="section-heading">
              <p className="eyebrow">Projects</p>
              <h2 id="projects-title">Featured Projects</h2>
              <p>
                Six public projects selected for product completeness, contribution weight, live
                demos, recency, and variety across personal and organization work.
              </p>
            </div>
            <a className="button-link primary internal" href={projectsRouteHash}>
              View All
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="project-grid">
            {featuredProjects.map((project, index) => (
              <ProjectCard project={project} index={index} key={project.fullName} />
            ))}
          </div>
        </section>
        </main>
        )}

      <footer className="site-footer">
        <section className="footer-brand" aria-labelledby="footer-brand-title">
          <h2 id="footer-brand-title">Kent's Portfolio</h2>
          <p>Thank you for visiting my portfolio. I appreciate you taking the time to explore my work.</p>
        </section>

        <section className="footer-links" aria-labelledby="footer-links-title">
          <h2 id="footer-links-title">Quick Links</h2>
          <nav aria-label="Footer navigation">
            {primaryNavLinks.map((link) => (
              <a href={link.href} key={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </section>

        <section className="footer-contact" aria-labelledby="footer-contact-title">
          <h2 id="footer-contact-title">Contact Info</h2>
          <div className="footer-contact-list">
            <a href={emailHref}>
              <Mail size={18} aria-hidden="true" />
              <span>{emailAddress}</span>
            </a>
            <span>
              <MapPin size={18} aria-hidden="true" />
              <span>Iloilo, Philippines</span>
            </span>
          </div>
          <div className="footer-socials" aria-label="Social links">
            <a href={linkedInProfileUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={18} aria-hidden="true" />
            </a>
            <a href={githubProfileUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={18} aria-hidden="true" />
            </a>
            <a href={emailHref} aria-label="Email">
              <Mail size={18} aria-hidden="true" />
            </a>
          </div>
        </section>
      </footer>
      </div>
    </div>
  );
}
