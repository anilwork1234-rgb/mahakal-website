import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";

import { WhatsAppChat } from "@/components/site";
import { defaultSettings } from "@/lib/content";

const state = vi.hoisted(() => ({ path: "/", whatsapp: "" }));
vi.mock("@/lib/content.functions", () => ({ getSite: vi.fn() }));
vi.mock("@tanstack/react-router", () => ({
  Link: ({
    params,
    children,
    ...rest
  }: {
    params: { slug: string };
    children: ReactNode;
  }) => (
    <a {...rest} href={`/${params.slug}`}>
      {children}
    </a>
  ),
  useRouterState: () => state.path,
  useHydrated: () => true,
}));

const show = () => {
  const client = new QueryClient();
  client.setQueryData(["site"], {
    settings: { ...defaultSettings, whatsapp: state.whatsapp },
  });
  return renderToStaticMarkup(
    <QueryClientProvider client={client}>
      <WhatsAppChat />
    </QueryClientProvider>,
  );
};

describe("Floating WhatsApp button", () => {
  beforeEach(() => {
    state.path = "/";
    state.whatsapp = "";
  });
  it("opens a chat with the saved number", () => {
    state.whatsapp = "919999999999";
    expect(show()).toContain('href="https://wa.me/919999999999?text=');
  });
  it("opens the contact page when no number is saved", () =>
    expect(show()).toContain('href="/contact"'));
  it("stays hidden in the admin area", () => {
    state.path = "/admin";
    expect(show()).toBe("");
  });
});
