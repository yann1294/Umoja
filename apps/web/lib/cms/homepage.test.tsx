import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import en from "../../messages/en.json";
import fr from "../../messages/fr.json";
import { PUBLIC_CONTENT_SURFACES } from "./public-surfaces";
import { cmsBlocksSchema, type CmsPage } from "./domain";
import { ContentEditorForm } from "../../components/cms/content-editor-form";
import HomePage from "../../app/[locale]/page";

const state = vi.hoisted(() => ({ page: null as CmsPage | null }));
vi.mock("./service", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./service")>()),
  getSupabasePublishedCmsPage: vi.fn(async () => state.page),
}));
vi.mock("next-intl/server", () => ({
  getTranslations: async ({ locale }: { locale: "en" | "fr" }) => {
    const messages = locale === "en" ? en.Home : fr.Home;
    const read = (key: string) =>
      key
        .split(".")
        .reduce<unknown>((value, part) => (value as Record<string, unknown>)[part], messages);
    return Object.assign(read, { raw: read });
  },
}));

const homepage = PUBLIC_CONTENT_SURFACES.find((surface) => surface.key === "homepage")!;
beforeEach(() => {
  state.page = null;
});

describe("homepage editorial integration", () => {
  for (const locale of ["en", "fr"] as const) {
    it(`renders every ${locale} structured field and preserves omitted-field fallback`, async () => {
      const blocks = homepage.fields.map(({ key }, index) => ({
        type: "field" as const,
        key,
        label: key,
        value: `${locale} editorial copy ${index}`,
      }));
      state.page = { blocks: cmsBlocksSchema.parse(blocks) } as CmsPage;
      const { container, unmount } = render(
        await HomePage({ params: Promise.resolve({ locale }) }),
      );
      for (const block of blocks) expect(container).toHaveTextContent(block.value);
      unmount();
      state.page = {
        blocks: blocks.filter((block) => block.key !== "engagement.individual.details.0.value"),
      } as CmsPage;
      render(await HomePage({ params: Promise.resolve({ locale }) }));
      expect(
        screen.getByText((locale === "en" ? en : fr).Home.engagement.individualDetails[0].value),
      ).toBeVisible();
    });

    it(`exposes and retains every ${locale} field in a draft editor`, () => {
      const blocks = homepage.fields.map(({ key }, index) => ({
        type: "field" as const,
        key,
        label: key,
        value: `${locale} draft ${index}`,
      }));
      const page = {
        stableKey: "homepage:home",
        slug: "home",
        locale,
        title: "Draft",
        blocks,
        state: "draft",
      } as CmsPage;
      const { container } = render(
        <ContentEditorForm
          locale={locale}
          page={page}
          action={async () => ({ ok: true, message: "Saved" })}
        />,
      );
      const form = new FormData(container.querySelector("form")!);
      for (const block of blocks) expect(form.get(block.key)).toBe(block.value);
      expect(form.get("contentLocale")).toBe(locale);
    });
  }
});
