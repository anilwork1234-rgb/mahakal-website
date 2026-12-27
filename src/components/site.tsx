import { useQuery } from "@tanstack/react-query";
import { getSite } from "@/lib/content.functions";
import { Link, useRouterState, useHydrated } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Menu, X, Send, ShieldCheck } from "lucide-react";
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
const whatsappUrl = (number: string) =>
  `https://wa.me/${number}?text=Hi%2C%20I%20want%20a%20Mahakal%20Book%20ID`;
function WhatsAppIcon({ size }: { size: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}
export function WhatsAppChat() {
  const { data } = useQuery({ queryKey: ["site"], queryFn: () => getSite() });
  const path = useRouterState({ select: (s) => s.location.pathname });
  if (path.startsWith("/admin")) return null;
  const number = data?.settings.whatsapp;
  // Without a saved number, open the contact page like the other buttons do.
  return number ? (
    <a
      className="whatsapp-chat"
      href={whatsappUrl(number)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon size={32} />
    </a>
  ) : (
    <Link
      className="whatsapp-chat"
      to="/$slug"
      params={{ slug: "contact" }}
      aria-label="Contact support"
    >
      <WhatsAppIcon size={32} />
    </Link>
  );
}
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
      href={whatsappUrl(settings.whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon size={18} />
      {text}
      <ArrowRight size={17} />
    </a>
  ) : (
    <Link className="gold-button" to="/$slug" params={{ slug: "contact" }}>
      <WhatsAppIcon size={18} />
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
          <img
            className="brand-logo"
            src="/logo.webp"
            alt=""
            width={54}
            height={54}
          />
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
          <img
            className="footer-logo"
            src="/logo.webp"
            alt=""
            width={84}
            height={84}
            loading="lazy"
          />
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
