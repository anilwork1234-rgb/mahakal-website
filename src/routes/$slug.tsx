import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getSite } from "@/lib/content.functions";
import { pageHead } from "@/lib/content";
import { Markdown, ContactButton, TelegramButton } from "@/components/site";
const pageQuery = (slug: string) =>
  queryOptions({
    queryKey: ["site-page", slug],
    queryFn: async () => {
      const site = await getSite();
      const page = site.pages.find((p) => p.slug === slug);
      if (!page) throw notFound();
      return { ...site, page };
    },
  });
export const Route = createFileRoute("/$slug")({
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(pageQuery(params.slug)),
  head: ({ loaderData, params }) =>
    pageHead(loaderData?.page, "/" + params.slug, loaderData?.settings.siteUrl),
  component: Content,
  errorComponent: () => (
    <div className="container section">
      <h1>Page unavailable</h1>
      <p>Please refresh to try again.</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="container section">
      <h1>Page not found</h1>
      <Link to="/">Back to home</Link>
    </div>
  ),
});
function Content() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(pageQuery(slug));
  return (
    <main className="container article-page">
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>{data.page.title.split(" – ")[0]}</span>
      </div>
      <Markdown body={data.page.body} />
      {slug === "contact" ? (
        <div className="contact-panel">
          {data.settings.whatsapp ? (
            <>
              <h2>Contact our team</h2>
              <div className="button-row">
                <ContactButton
                  settings={data.settings}
                  text="Chat on WhatsApp"
                />
                <TelegramButton settings={data.settings} />
              </div>
            </>
          ) : (
            <>
              <h2>Contact details pending</h2>
              <p>
                The owner has not added a verified support number yet. Please do
                not use numbers from the reference website.
              </p>
            </>
          )}
        </div>
      ) : (
        <div className="article-cta">
          <h2>Need a hand?</h2>
          <ContactButton settings={data.settings} />
        </div>
      )}
    </main>
  );
}
