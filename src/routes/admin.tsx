import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  SignInButton,
  SignOutButton,
  ManageAccountButton,
} from "@lovable.dev/lovable-auth-js";
import { useState } from "react";
import {
  LayoutDashboard,
  FileText,
  Settings,
  ArrowUpRight,
  Save,
  ShieldCheck,
  Plus,
  Search,
  ChevronRight,
  Globe,
  Database,
} from "lucide-react";
import { lovable } from "@/integrations/lovable-client";
import { getAdminSite, savePage, saveSettings } from "@/lib/content.functions";
import { isOwner, type ContentPage, type SiteSettings } from "@/lib/content";
import { Markdown } from "@/components/site";
export const Route = createFileRoute("/admin")({
  validateSearch: (
    s: Record<string, unknown>,
  ): { error?: string; error_description?: string } => ({
    ...(typeof s["error"] === "string" ? { error: s["error"] } : {}),
    ...(typeof s["error_description"] === "string"
      ? { error_description: s["error_description"] }
      : {}),
  }),
  head: () => ({
    meta: [
      { title: "Content Studio | Mahakal" },
      { name: "description", content: "Private Mahakal website management." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Mahakal Content Studio" },
      { property: "og:description", content: "Private website management" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Admin,
});
function Admin() {
  const { data: session, isPending } = lovable.auth.useSession();
  const router = useRouter();
  const search = Route.useSearch();
  const [authError, setAuthError] = useState("");
  if (!session)
    return (
      <main className="admin-login">
        <div>
          <ShieldCheck size={38} />
          <span className="overline">MAHAKAL CONTENT STUDIO</span>
          <h1>
            Your website.
            <br />
            <em>Your control.</em>
          </h1>
          <p>
            Sign in with the website owner's account to manage pages, content
            and search settings.
          </p>
          <SignInButton
            client={lovable.auth}
            callbackURL="/admin"
            errorCallbackURL="/admin"
            locale="en"
            onSignedIn={() => {
              void router.invalidate();
            }}
            onError={(e) => setAuthError(e.message)}
          >
            <button className="gold-button">
              {isPending ? "Checking session…" : "Sign in to admin"}
            </button>
          </SignInButton>
          {(authError || search.error) && (
            <p role="alert">
              {authError ||
                search.error_description ||
                "Sign-in did not complete. Please try again."}
            </p>
          )}
          <Link className="text-link" to="/">
            ← Back to website
          </Link>
        </div>
      </main>
    );
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="admin-brand" to="/">
          MAHAKAL<span>CONTENT STUDIO</span>
        </Link>
        <span className="sidebar-label">WORKSPACE</span>
        <div className="sidebar-item active">
          <LayoutDashboard size={18} /> Website management
        </div>
        <Link className="sidebar-item" to="/" target="_blank">
          <Globe size={18} /> View website
          <ArrowUpRight size={14} />
        </Link>
        <div className="sidebar-bottom">
          <ShieldCheck size={18} />
          <span>Private owner workspace</span>
          <ManageAccountButton client={lovable.auth} locale="en">
            <button>Manage account</button>
          </ManageAccountButton>
          <SignOutButton
            client={lovable.auth}
            callbackURL="/"
            onSignedOut={() => {
              void router.invalidate();
            }}
          >
            <button>Sign out</button>
          </SignOutButton>
        </div>
      </aside>
      <main className="admin-main">
        <header className="admin-top">
          <span>
            <LayoutDashboard size={16} /> Workspace / <b>Overview</b>
          </span>
          <span className="user-pill">
            {session.user.name || session.user.email || "Website owner"}
          </span>
        </header>
        {isOwner(session.user.id) ? (
          <Workspace />
        ) : (
          <div className="admin-heading">
            <h1>Owner access required</h1>
            <p>
              You are signed in, but this account is not authorized to edit the
              website.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
function Workspace() {
  const query = useQuery({
    queryKey: ["admin-site"],
    queryFn: () => getAdminSite(),
    retry: false,
  });
  const [tab, setTab] = useState<"pages" | "settings">("pages");
  const [selected, setSelected] = useState<ContentPage | null>(null);
  const [search, setSearch] = useState("");
  const [preview, setPreview] = useState(false);
  const [message, setMessage] = useState("");
  const client = useQueryClient();
  const save = useServerFn(savePage);
  const saveConfig = useServerFn(saveSettings);
  const refresh = () => {
    void client.invalidateQueries({ queryKey: ["admin-site"] });
    void client.invalidateQueries({ queryKey: ["site"] });
    void client.invalidateQueries({ queryKey: ["site-page"] });
  };
  const mutation = useMutation({
    mutationFn: save,
    onSuccess: () => {
      setMessage("Page saved to MongoDB.");
      refresh();
    },
    onError: (e) => setMessage(e.message),
  });
  const configMutation = useMutation({
    mutationFn: saveConfig,
    onSuccess: () => {
      setMessage("Settings saved to MongoDB.");
      refresh();
    },
    onError: (e) => setMessage(e.message),
  });
  return (
    <div className="admin-content">
      <div className="admin-heading">
        <div>
          <span className="overline">YOUR DIGITAL HOME, MANAGED.</span>
          <h1>Website overview</h1>
          <p>
            Make it yours. Manage content, pages and how you appear in search.
          </p>
        </div>
        <Link className="outline-button" to="/" target="_blank">
          View website <ArrowUpRight size={16} />
        </Link>
      </div>
      {query.isPending ? (
        <p>Loading your workspace…</p>
      ) : query.error ? (
        <div role="alert" className="setup-notice">
          {query.error.message}
        </div>
      ) : (
        query.data && (
          <>
            <div className="admin-stats">
              <div>
                <FileText />
                <span>
                  Total pages<strong>{query.data.pages.length}</strong>
                </span>
                <small>Content library</small>
              </div>
              <div>
                <Globe />
                <span>
                  Published pages
                  <strong>
                    {query.data.pages.filter((p) => p.published).length}
                  </strong>
                </span>
                <small>Visible on your website</small>
              </div>
              <div>
                <Database />
                <span>
                  MongoDB
                  <strong>
                    {query.data.connected ? "Connected" : "Setup needed"}
                  </strong>
                </span>
                <small>
                  {query.data.connected
                    ? "Persistent content storage"
                    : "Reference content preview"}
                </small>
              </div>
            </div>
            {!query.data.connected && (
              <div className="setup-notice">
                <Database size={21} />
                <div>
                  <b>
                    Your website is ready for content. Connect MongoDB to save.
                  </b>
                  <p>
                    Add MONGODB_URI in Project Settings → Secrets, or in your
                    Vercel environment settings. Until connected, this is a
                    read-only reference preview. No changes will be saved.
                  </p>
                </div>
              </div>
            )}
            <div className="admin-tabs">
              <button
                className={tab === "pages" ? "active" : ""}
                onClick={() => {
                  setTab("pages");
                  setMessage("");
                }}
              >
                <FileText size={16} />
                Pages & content
              </button>
              <button
                className={tab === "settings" ? "active" : ""}
                onClick={() => {
                  setTab("settings");
                  setMessage("");
                }}
              >
                <Settings size={16} />
                Site settings & SEO
              </button>
            </div>
            {message && (
              <div role="status" className="setup-notice">
                {message}
              </div>
            )}
            {tab === "settings" ? (
              <SettingsEditor
                key={JSON.stringify(query.data.settings)}
                initial={query.data.settings}
                connected={query.data.connected}
                saving={configMutation.isPending}
                onSave={(s) => configMutation.mutate({ data: s })}
              />
            ) : selected ? (
              <div className="editor-panel">
                <div className="panel-heading">
                  <button
                    className="text-link"
                    onClick={() => {
                      setSelected(null);
                      setMessage("");
                    }}
                  >
                    ← All pages
                  </button>
                  <div className="button-row">
                    <button
                      className="outline-button"
                      onClick={() => setPreview(!preview)}
                    >
                      {preview ? "Edit content" : "Preview content"}
                    </button>
                    <button
                      className="gold-button"
                      disabled={!query.data.connected || mutation.isPending}
                      onClick={() => mutation.mutate({ data: selected })}
                    >
                      <Save size={16} />
                      {mutation.isPending ? "Saving…" : "Save page"}
                    </button>
                  </div>
                </div>
                {preview ? (
                  <Markdown body={selected.body} />
                ) : (
                  <>
                    <div className="form-grid">
                      <label>
                        Page title
                        <input
                          value={selected.title}
                          onChange={(e) =>
                            setSelected({ ...selected, title: e.target.value })
                          }
                        />
                      </label>
                      <label>
                        Page slug
                        <input
                          value={selected.slug}
                          onChange={(e) =>
                            setSelected({ ...selected, slug: e.target.value })
                          }
                        />
                        <small>
                          Lowercase words separated by hyphens. Home uses
                          “home”.
                        </small>
                      </label>
                    </div>
                    <label>
                      Search description
                      <textarea
                        rows={3}
                        value={selected.description}
                        onChange={(e) =>
                          setSelected({
                            ...selected,
                            description: e.target.value,
                          })
                        }
                      />
                      <small>
                        {selected.description.length} characters · aim for
                        150–160
                      </small>
                    </label>
                    <label>
                      Page content (Markdown)
                      <textarea
                        className="markdown-editor"
                        rows={20}
                        value={selected.body}
                        onChange={(e) =>
                          setSelected({ ...selected, body: e.target.value })
                        }
                      />
                      <small>
                        Use # for headings, **bold**, and [text](link). Raw HTML
                        is not rendered.
                      </small>
                    </label>
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={selected.published}
                        onChange={(e) =>
                          setSelected({
                            ...selected,
                            published: e.target.checked,
                          })
                        }
                      />
                      Published — visible on the public website
                    </label>
                  </>
                )}
              </div>
            ) : (
              <div className="pages-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Your pages</h2>
                    <p>Edit your website, one page at a time.</p>
                  </div>
                  <button
                    className="gold-button"
                    onClick={() =>
                      setSelected({
                        slug: "new-page",
                        title: "New page",
                        description: "Describe your page for search engines.",
                        body: "# New page\n\nAdd your content here.",
                        published: false,
                      })
                    }
                  >
                    <Plus size={16} />
                    New page
                  </button>
                </div>
                <div className="search-box">
                  <Search size={17} />
                  <input
                    aria-label="Search pages"
                    placeholder="Search pages…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <div className="page-table">
                  <div className="table-label">
                    <span>PAGE NAME</span>
                    <span>STATUS</span>
                    <span>ACTION</span>
                  </div>
                  {query.data.pages
                    .filter((p) =>
                      p.title.toLowerCase().includes(search.toLowerCase()),
                    )
                    .map((p) => (
                      <button
                        className="page-row"
                        key={p.slug}
                        onClick={() => {
                          setSelected({ ...p });
                          setPreview(false);
                          setMessage("");
                        }}
                      >
                        <span className="page-name">
                          <span className="page-icon">
                            <FileText size={18} />
                          </span>
                          <span>
                            <b>{p.title}</b>
                            <small>
                              {p.slug === "home" ? "/" : "/" + p.slug}
                            </small>
                          </span>
                        </span>
                        <span
                          className={
                            p.published ? "status-pill" : "status-pill draft"
                          }
                        >
                          {p.published ? "Published" : "Draft"}
                        </span>
                        <span className="edit-action">
                          Edit page <ChevronRight size={15} />
                        </span>
                      </button>
                    ))}
                </div>
              </div>
            )}
          </>
        )
      )}
    </div>
  );
}
function SettingsEditor({
  initial,
  connected,
  saving,
  onSave,
}: {
  initial: SiteSettings;
  connected: boolean;
  saving: boolean;
  onSave: (s: SiteSettings) => void;
}) {
  const [s, setS] = useState(initial);
  return (
    <form
      className="editor-panel"
      onSubmit={(e) => {
        e.preventDefault();
        onSave(s);
      }}
    >
      <div className="panel-heading">
        <div>
          <h2>Site settings</h2>
          <p>Your brand, verified contact links and public website address.</p>
        </div>
        <button className="gold-button" disabled={!connected || saving}>
          <Save size={16} />
          {saving ? "Saving…" : "Save settings"}
        </button>
      </div>
      <label>
        Website name
        <input
          value={s.name}
          onChange={(e) => setS({ ...s, name: e.target.value })}
        />
      </label>
      <label>
        WhatsApp number
        <input
          placeholder="Country code and number, digits only"
          value={s.whatsapp}
          onChange={(e) => setS({ ...s, whatsapp: e.target.value })}
        />
        <small>
          Use your own verified number. Leave empty to disable direct WhatsApp
          links.
        </small>
      </label>
      <label>
        Telegram link
        <input
          placeholder="https://t.me/your_channel"
          value={s.telegram}
          onChange={(e) => setS({ ...s, telegram: e.target.value })}
        />
      </label>
      <label>
        Published website address
        <input
          placeholder="https://your-domain.com"
          value={s.siteUrl}
          onChange={(e) => setS({ ...s, siteUrl: e.target.value })}
        />
        <small>
          Used for canonical links and sharing URLs. Do not enter a preview
          address.
        </small>
      </label>
      <div className="seo-info">
        <ShieldCheck size={20} />
        <div>
          <b>Search-ready by default</b>
          <p>
            Each page has its own title, description and canonical link. The
            admin panel stays excluded from search. Edit page titles and
            descriptions in Pages & content.
          </p>
        </div>
      </div>
    </form>
  );
}
