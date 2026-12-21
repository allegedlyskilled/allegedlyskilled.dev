import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import hand from "./hand.svg";
import { otherTools, plugins, topics } from "./tools";

const site = "https://allegedlyskilled.dev";
const github = "https://github.com/allegedlyskilled";
const wiki = `${github}/research/wiki`;
const title = "Claude Code plugins and skills | Allegedly Skilled";
const description =
  "Free, open source Claude Code plugins for git, background threads, SEO, commit style and changelogs. Each one comes with its install command and its limits.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
    siteName: "Allegedly Skilled",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Allegedly Skilled",
      alternateName: ["allegedlyskilled", "allegedlyskilled.dev"],
      url: `${site}/`,
      publisher: { "@id": `${site}/#org` },
    },
    {
      "@type": "Organization",
      "@id": `${site}/#org`,
      name: "Allegedly Skilled",
      alternateName: "allegedlyskilled",
      url: `${site}/`,
      logo: `${site}/logo.png`,
      sameAs: [github],
    },
  ],
};

function ToolList({ tools }: { tools: typeof plugins }) {
  return (
    <ul className="tools">
      {tools.map((tool) => (
        <li key={tool.name} id={tool.name}>
          <div>
            <h3>
              <Image
                src={`/icons/${tool.name}.svg`}
                alt=""
                width={56}
                height={56}
              />
              <a href={`${github}/${tool.name}`}>{tool.name}</a>{" "}
              <span>{tool.tagline}</span>
            </h3>
            <p className="claim">{tool.claim}</p>
            <code>{tool.install}</code>
          </div>
          <p className="note">{tool.finePrint}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="bar">
        <Link className="wordmark" href="/">
          <Image src={hand} alt="" width={27} height={44} />
          Allegedly Skilled
        </Link>
        <a className="button" href={github}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
          </svg>
          GitHub
        </a>
      </header>

      <main>
        <section className="hero">
          <div>
            <h1 className="claim">
              Plugins and skills for Claude Code
            </h1>
            <p className="note">
              Allegedly. Every tool here is listed with its fine print.
            </p>
            <p className="intro">
              Allegedly Skilled is a free, open source marketplace for Claude
              Code, with plugins for git, background threads, SEO, commit style
              and changelogs.
            </p>
            <p className="step">Add the marketplace once in Claude Code:</p>
            <code>/plugin marketplace add allegedlyskilled/marketplace</code>
            <a className="button primary" href="#plugins">
              Install a plugin
            </a>
          </div>
          <Image
            src="/logo.png"
            alt="A cartoon hand in a suit sleeve with its fingers crossed, under an asterisk"
            width={1024}
            height={1024}
            sizes="(max-width: 60rem) 22rem, 34rem"
            preload
          />
        </section>

        <section aria-labelledby="plugins">
          <h2 id="plugins">The plugins, and the fine print</h2>
          <ToolList tools={plugins} />
        </section>

        <section aria-labelledby="other">
          <h2 id="other" className="divider">
            Other tools
          </h2>
          <ToolList tools={otherTools} />
        </section>

        <section className="wiki" aria-labelledby="research">
          <svg viewBox="0 0 46 46" aria-hidden="true">
            <path id="arm" d="M18 0h10v46H18z" />
            <use href="#arm" transform="rotate(60 23 23)" />
            <use href="#arm" transform="rotate(120 23 23)" />
          </svg>
          <div>
            <h2 id="research">The research wiki</h2>
            <p className="claim">
              Research on AI that anyone can read and add to. Every report
              records the tool, model and prompt that produced it, and whether
              its sources have been checked.
            </p>
            <a className="button" href={wiki}>
              Read the wiki
            </a>
            <p className="note">
              A report stays marked Unreviewed until someone other than its
              author has opened the sources.
            </p>
          </div>
          <div>
            <h3>Topics with a report</h3>
            <ul>
              {topics.map((topic) => (
                <li key={topic}>
                  <a href={`${wiki}/${topic.replaceAll(" ", "-")}`}>{topic}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="add">
            <h3>Add your own</h3>
            <p>
              Fork or clone{" "}
              <a href={`${github}/research`}>the research repo</a>, add a page
              and open a pull request. Inside that copy, and only there, the
              plugin has Claude Code write the page and check its sources:
            </p>
            <code>/plugin install research@allegedlyskilled</code>
          </div>
        </section>
      </main>

      <footer>
        <p>
          Found a bug? Open an issue on the tool&apos;s repo on{" "}
          <a href={github}>GitHub</a>.
        </p>
        <p>The tools are GPL-3.0. The research is CC0.</p>
        <p>An independent project, not affiliated with Anthropic.</p>
      </footer>
    </>
  );
}
