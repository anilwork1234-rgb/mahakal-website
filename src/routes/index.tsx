import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  MessageCircle,
  Zap,
  ShieldCheck,
  Clock,
  Wallet,
  Headphones,
  Check,
  Star,
} from "lucide-react";
import { getSite } from "@/lib/content.functions";
import { pageHead } from "@/lib/content";
import {
  ContactButton,
  TelegramButton,
  TrustStrip,
  Markdown,
} from "@/components/site";

export const siteQuery = queryOptions({
  queryKey: ["site"],
  queryFn: () => getSite(),
});
const image = "https://mahakalofficial.com/images/cricket-ground.webp";
export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteQuery),
  head: ({ loaderData }) => ({
    ...pageHead(
      loaderData?.pages.find((p) => p.slug === "home"),
      "/",
      loaderData?.settings.siteUrl,
    ),
    meta: [
      ...pageHead(
        loaderData?.pages.find((p) => p.slug === "home"),
        "/",
        loaderData?.settings.siteUrl,
      ).meta,
      { property: "og:image", content: image },
      { name: "twitter:image", content: image },
    ],
  }),
  component: Home,
  errorComponent: () => (
    <div className="container section">
      <h1>Website temporarily unavailable</h1>
      <p>Please try refreshing the page.</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="container section">Page not found</div>
  ),
});
const cards = [
  [
    "Mahakal Book ID",
    "Your main account for sports, exchange and casino on one balance.",
    "mahakal-book-id",
    "cricket-ball-grip-1200.webp",
  ],
  [
    "Mahakal Cricket ID",
    "Match odds, bookmaker, fancy and session markets on every cricket format.",
    "mahakal-cricket-id",
    "mahakal-cricket-id-batsman-1200.webp",
  ],
  [
    "Mahakal Exchange ID",
    "Back and lay against other players with sharper odds and in-play trading.",
    "mahakal-exchange-id",
    "mahakal-exchange-id-stadium-1200.webp",
  ],
  [
    "Mahakal IPL ID",
    "Toss, sessions, player runs and live rates on every IPL match.",
    "mahakal-ipl-id",
    "ipl-night-cricket-stadium-1200.webp",
  ],
] as const;
function Home() {
  const { data } = useSuspenseQuery(siteQuery);
  const home = data.pages.find((p) => p.slug === "home");
  // Editing the homepage Markdown switches it to the owner-authored page.
  if (home && data.editedHome)
    return (
      <main className="container section">
        <Markdown body={home.body} />
      </main>
    );
  return (
    <main>
      <section className="hero container">
        <div className="hero-copy">
          <span className="eyebrow">
            <Star size={12} fill="currentColor" /> INDIA'S TRUSTED ONLINE BOOK
          </span>
          <h1>
            Mahakal Book
            <span>
              India’s Trusted Online
              <br />
              Book & Cricket ID
              <br />
              Provider
            </span>
          </h1>
          <h2>Now directly take your Mahakal Book ID from WhatsApp</h2>
          <p>
            Your trusted gateway to online cricket betting. Get your Mahakal
            Book ID, Mahakal Cricket ID or Mahakal Exchange ID in minutes — one
            secure ID for cricket, IPL, football, tennis and live casino.
          </p>
          <div className="button-row">
            <ContactButton settings={data.settings} />
            <TelegramButton settings={data.settings} />
          </div>
          <div className="hero-stats">
            <div>
              <strong>₹100</strong>
              <small>Min. deposit</small>
            </div>
            <div>
              <strong>24/7</strong>
              <small>WhatsApp support</small>
            </div>
            <div>
              <strong>24 hrs</strong>
              <small>Withdrawals</small>
            </div>
          </div>
        </div>
        <div className="hero-photo">
          <img
            src={image}
            alt="Floodlit cricket stadium with a live match"
            fetchPriority="high"
          />
          <span className="live-pill">
            <i /> LIVE cricket & IPL
          </span>
          <div className="photo-badge badge-left">
            <span>
              <MessageCircle size={22} />
            </span>
            <div>
              <b>ID ready in minutes</b>
              <small>Directly on WhatsApp</small>
            </div>
          </div>
          <div className="photo-badge badge-right">
            <span>
              <Zap size={22} />
            </span>
            <div>
              <b>Fast withdrawal</b>
              <small>UPI & bank, 24/7</small>
            </div>
          </div>
        </div>
      </section>
      <div className="container">
        <TrustStrip />
      </div>
      <section className="container section">
        <div className="section-heading">
          <span className="overline">ONE ID. ENDLESS POSSIBILITIES.</span>
          <h2>
            Choose your <em>Mahakal ID</em>
          </h2>
          <p>Your game. Your way. Find the right ID for you.</p>
        </div>
        <div className="id-grid">
          {cards.map(([title, desc, slug, photo]) => (
            <Link className="id-card" key={slug} to="/$slug" params={{ slug }}>
              <div className="card-photo">
                <img
                  src={"https://mahakalofficial.com/images/photos/" + photo}
                  alt={title}
                  loading="lazy"
                />
                <span>MAHAKAL</span>
              </div>
              <div className="card-content">
                <h3>{title}</h3>
                <p>{desc}</p>
                <span className="text-link">
                  Learn more <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="about-section">
        <div className="container about-grid">
          <div className="about-photo">
            <img
              src="https://mahakalofficial.com/images/photos/indian-cricket-fans-1200.webp"
              alt="Indian cricket fans celebrating in a packed stadium"
              loading="lazy"
            />
            <span>
              <ShieldCheck /> One ID for every game
            </span>
          </div>
          <div>
            <span className="overline">THE MAHAKAL EXPERIENCE</span>
            <h2>
              More than a book.
              <br />
              <em>Your match-day partner.</em>
            </h2>
            <p>
              Mahakal Book — also known as Mahakal Online Book — is an online
              betting ID provider for players in India. Your ID connects
              cricket, exchange, football, tennis and live casino in one
              account.
            </p>
            <p>
              No complicated forms. Talk to a real person on WhatsApp for
              account setup, login help and support.
            </p>
            <div className="check-list">
              {[
                "One secure ID, one balance",
                "English & Hindi support",
                "Demo ID available for practice",
              ].map((t) => (
                <span key={t}>
                  <Check size={16} />
                  {t}
                </span>
              ))}
            </div>
            <ContactButton
              settings={data.settings}
              text="Get Your Mahakal ID"
            />
          </div>
        </div>
      </section>
      <section className="container section">
        <div className="section-heading">
          <span className="overline">SIMPLE. QUICK. DIRECT.</span>
          <h2>
            Your ID in <em>four easy steps</em>
          </h2>
          <p>We deal directly on WhatsApp. Real people, all-time support.</p>
        </div>
        <div className="steps">
          {[
            ["Message us", "Tap the WhatsApp button and speak to our team."],
            ["Share your details", "Share your name and mobile number."],
            ["Deposit from ₹100", "Pay through UPI or bank transfer."],
            ["Get your ID", "Receive your ID, password and login link."],
          ].map(([title, desc], i) => (
            <div className="step" key={title}>
              <span>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="benefits-section">
        <div className="container">
          <div className="section-heading">
            <span className="overline">BUILT AROUND YOU</span>
            <h2>
              Why players choose <em>Mahakal</em>
            </h2>
          </div>
          <div className="benefits-grid">
            {[
              [
                Clock,
                "ID in minutes",
                "Your account is created directly on WhatsApp.",
              ],
              [
                ShieldCheck,
                "One ID for everything",
                "Sports, exchange and casino on one balance.",
              ],
              [
                Wallet,
                "₹100 minimum deposit",
                "Start small with UPI or bank transfer.",
              ],
              [
                Zap,
                "Fast withdrawals",
                "Withdrawals processed within 24 hours.",
              ],
              [
                Headphones,
                "24/7 support",
                "Real people, in English and Hindi.",
              ],
              [
                MessageCircle,
                "Direct & personal",
                "Speak with our team whenever you need help.",
              ],
            ].map(([Icon, title, text]) => {
              const I = Icon as typeof Clock;
              return (
                <div className="benefit" key={String(title)}>
                  <I size={23} />
                  <div>
                    <h3>{String(title)}</h3>
                    <p>{String(text)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="container section faq-section">
        <div>
          <span className="overline">GOOD TO KNOW</span>
          <h2>
            Your questions.
            <br />
            <em>Answered.</em>
          </h2>
          <p>Everything you need to know before you get started.</p>
          <Link className="text-link" to="/$slug" params={{ slug: "contact" }}>
            Talk to our team <ArrowRight size={16} />
          </Link>
        </div>
        <div className="faq-list">
          {[
            [
              "What is a Mahakal Book ID?",
              "A Mahakal Book ID is your personal account: a username, password and login link. It connects sports, exchange and casino in one account.",
            ],
            [
              "How do I get my Mahakal ID?",
              "Contact the team through the verified WhatsApp number on our contact page.",
            ],
            [
              "What is the minimum deposit?",
              "The reference service advertises a ₹100 minimum deposit through UPI or bank transfer.",
            ],
            [
              "How long do withdrawals take?",
              "The reference service advertises withdrawals within 24 hours. Confirm current terms with support.",
            ],
            [
              "Can I try a demo ID first?",
              "Ask the team for a demo ID with virtual points. Demo balances cannot be withdrawn.",
            ],
            [
              "Who can use Mahakal Book?",
              "Adults aged 18 or above, where permitted by local law. Betting involves risk and does not guarantee winnings.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <span>+</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="container closing-cta">
        <span className="overline">MAHAKAL NAAM HI BHAROSA HAI</span>
        <h2>
          Don’t just watch cricket.
          <br />
          <em>Be part of every match.</em>
        </h2>
        <p>Get your Mahakal Book ID directly on WhatsApp.</p>
        <ContactButton settings={data.settings} text="WhatsApp Us for New ID" />
      </section>
      <div className="container responsibility">
        <ShieldCheck size={20} />
        <p>
          <b>Play responsibly.</b> For adults 18+ only. Betting involves risk.
          Set a budget, take breaks, and check the laws where you live.{" "}
          <Link to="/$slug" params={{ slug: "responsible-gaming" }}>
            Learn more →
          </Link>
        </p>
      </div>
    </main>
  );
}
