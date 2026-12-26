import { useQuery } from "@tanstack/react-query";
import { getSite } from "@/lib/content.functions";
import { Link, useRouterState, useHydrated } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  Menu,
  X,
  MessageCircle,
  Send,
  ShieldCheck,
  Crown,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { SiteSettings } from "@/lib/content";
import { defaultSettings } from "@/lib/content";

export const navigation = [
  ["Book ID", "mahakal-book-id"],
  ["Cricket ID", "mahakal-cricket-id"],
  ["Exchange ID", "mahakal-exchange-id"],
  ["IPL ID", "mahakal-ipl-id"],
  ["Blog", "blog"],
  ["Contact", "contact"],
] as const;
export function ContactButton({
  settings = defaultSettings,
  text = "Get Your ID Now",
}: {
  settings?: SiteSettings;
  text?: string;
}) {
  return settings.whatsapp ? (
    <a
      className="gold-button"
      href={`https://wa.me/${settings.whatsapp}?text=Hi%2C%20I%20want%20a%20Mahakal%20Book%20ID`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <MessageCircle size={17} />
      {text}
      <ArrowRight size={17} />
    </a>
  ) : (
    <Link className="gold-button" to="/$slug" params={{ slug: "contact" }}>
      <MessageCircle size={17} />
      {text}
      <ArrowRight size={17} />
    </Link>
  );
}
export function Header() {
  const { data } = useQuery({ queryKey: ["site"], queryFn: () => getSite() });
  const settings = data?.settings ?? defaultSettings;
  const hydrated = useHydrated();
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  if (path.startsWith("/admin")) return null;
  return (
    <header
      className="site-header"
      data-testid={hydrated ? "site-ready" : "site-pending"}
    >
      <div className="header-inner">
        <Link to="/" className="brand">
          <span className="brand-symbol">
            <Crown size={25} />
            <small>M</small>
          </span>
          <span>
            {settings.name.toUpperCase()}
            <small>ONLINE BOOK</small>
          </span>
        </Link>
        <nav className={open ? "nav open" : "nav"} aria-label="Main navigation">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            activeProps={{ className: "active" }}
            activeOptions={{ exact: true }}
          >
            Home
          </Link>
          {navigation.map(([name, slug]) => (
            <Link
              key={slug}
              to="/$slug"
              params={{ slug }}
              onClick={() => setOpen(false)}
            >
              {name}
            </Link>
          ))}
        </nav>
        <div className="header-action">
          <ContactButton settings={settings} />
        </div>
        <button
          className="menu-button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function Footer() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  if (path.startsWith("/admin")) return null;
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">
            MAHAKAL <span>ONLINE BOOK</span>
          </div>
          <p>
            Your trusted gateway to online cricket.
            <br />
            One ID. Every match. All-time support.
          </p>
          <span className="adult-badge">18+ · Play responsibly</span>
        </div>
        <div>
          <h3>Explore</h3>
          {navigation.slice(0, 4).map(([name, slug]) => (
            <Link key={slug} to="/$slug" params={{ slug }}>
              {name}
            </Link>
          ))}
        </div>
        <div>
          <h3>Help & resources</h3>
          {[
            ["Deposit & withdrawal", "deposit-withdrawal"],
            ["Login help", "login"],
            ["Mobile access", "app-download"],
            ["Responsible gaming", "responsible-gaming"],
          ].map(([name, slug]) => (
            <Link key={slug} to="/$slug" params={{ slug: slug! }}>
              {name}
            </Link>
          ))}
        </div>
        <div>
          <h3>Here when you need us</h3>
          <p>
            Support in English & Hindi.
            <br />
            Check our verified contact details.
          </p>
          <Link className="text-link" to="/$slug" params={{ slug: "contact" }}>
            Contact support <ArrowRight size={14} />
          </Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} Mahakal Book. All rights reserved.
        </span>
        <span>Betting involves risk. Check your local laws.</span>
        <Link to="/admin">Admin panel</Link>
      </div>
    </footer>
  );
}
export function Markdown({ body }: { body: string }) {
  return (
    <div className="prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => {
            if (href?.startsWith("/") && !href.startsWith("//")) {
              const slug = href.slice(1);
              return slug ? (
                <Link to="/$slug" params={{ slug }}>
                  {children}
                </Link>
              ) : (
                <Link to="/">{children}</Link>
              );
            }
            return (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {children}
              </a>
            );
          },
          img: ({ src, alt }) => (
            <img src={src} alt={alt ?? ""} loading="lazy" />
          ),
        }}
      >
        {body}
      </ReactMarkdown>
    </div>
  );
}
export function TelegramButton({ settings }: { settings: SiteSettings }) {
  return settings.telegram ? (
    <a
      className="outline-button"
      href={settings.telegram}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Send size={17} />
      Join Telegram
    </a>
  ) : (
    <Link className="outline-button" to="/$slug" params={{ slug: "contact" }}>
      <Send size={17} />
      Join Telegram
    </Link>
  );
}
export function TrustStrip() {
  return (
    <div className="trust-strip">
      {[
        "All-time customer support",
        "Secure & private transactions",
        "All UPI & bank payments",
        "Fast withdrawal & refill",
        "Demo ID available",
        "Hindi & English support",
      ].map((s) => (
        <span key={s}>
          <ShieldCheck size={14} />
          {s}
        </span>
      ))}
    </div>
  );
}
