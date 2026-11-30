import { expect, test } from "@playwright/test";

const canonical = "https://achmaddaniel.nielcode.com";
const seo = {
  en: {
    locale: "en-US",
    title: "Achmad Daniel Syahputra | Creative Developer, Bekasi",
    description:
      "Achmad Daniel Syahputra is a creative developer in Bekasi, Indonesia, building fast websites, Android apps and backends with Next.js, GSAP, Flutter and Go.",
  },
  id: {
    locale: "id-ID",
    title: "Achmad Daniel Syahputra | Creative Developer Bekasi",
    description:
      "Achmad Daniel Syahputra, creative developer asal Bekasi yang membangun website cepat, aplikasi Android, dan backend dengan Next.js, GSAP, Flutter, dan Go.",
  },
};

for (const [lang, { locale, title, description }] of Object.entries(seo)) {
  test.describe(locale, () => {
    test.use({ locale, reducedMotion: "reduce" });

    test("serves the original metadata and renders without browser errors", async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });

      expect((await page.goto("/"))?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page).toHaveTitle(title);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        "content",
        description,
      );
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        canonical,
      );
      await expect(page.locator("#contact")).toBeAttached();
      expect(errors).toEqual([]);
    });
  });
}

test("keeps legacy locale redirects and unknown URL status", async ({
  request,
}) => {
  const legacy = await request.get("/id/missing-portfolio-page?ref=old", {
    maxRedirects: 0,
  });
  expect(legacy.status()).toBe(301);
  expect(legacy.headers().location).toBe("/missing-portfolio-page?ref=old");
  expect(legacy.headers()["set-cookie"]).toContain("i18nlang=id");
  const missing = await request.get("/missing-portfolio-page");
  expect(missing.status()).toBe(404);
});

test("serves legacy media URLs after moving the files", async ({ request }) => {
  const images = [
    "achmad-daniel.webp",
    "background.webp",
    "favget-1.webp",
    "favget-2.webp",
    "kunime.webp",
    "kupass-1.webp",
    "kupass-2.webp",
    "kupass.webp",
    "nielcode-1.webp",
    "nielcode-2.webp",
    "nielcode.webp",
    "og-image-800-600.png",
    "og-image.png",
  ];
  for (const image of images) {
    const response = await request.head("/assets/images/" + image);
    expect(response.status(), image).toBe(200);
    expect(response.headers()["content-type"], image).toMatch(/^image\//);
  }

  const optimized = await request.get("/_next/image", {
    params: { url: "/assets/images/achmad-daniel.webp", w: 640, q: 75 },
  });
  expect(optimized.status()).toBe(200);
  expect(optimized.headers()["content-type"]).toMatch(/^image\//);

  const video = await request.get("/assets/videos/test-video.mp4", {
    headers: { range: "bytes=0-63" },
  });
  expect(video.status()).toBe(206);
  expect((await video.body()).byteLength).toBe(64);

  for (const locale of ["EN", "ID"]) {
    const resume = await request.head(
      "/assets/document/Resume%20-%20Achmad%20Daniel%20Syahputra_" +
        locale +
        ".pdf",
    );
    expect(resume.status()).toBe(200);
    expect(resume.headers()["content-type"]).toContain("application/pdf");
  }

  const favicon = await request.head("/favicon.ico");
  expect(favicon.status()).toBe(200);
  expect(favicon.headers()["content-type"]).toMatch(/^image\//);
});

test("serves the boilerplate security headers", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["x-powered-by"]).toBeUndefined();
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["permissions-policy"]).toBe(
    "camera=(), microphone=(), geolocation=()",
  );
});

test("limits writes without affecting public reads", async ({
  request,
}, info) => {
  const headers = {
    "x-real-ip": info.project.name === "mobile" ? "192.0.2.1" : "192.0.2.2",
  };
  const url = "/missing-portfolio-write";
  for (let count = 0; count < 20; count++) {
    expect((await request.post(url, { headers })).status()).toBe(404);
  }
  const response = await request.post(url, { headers });
  expect(response.status()).toBe(429);
  expect(Number(response.headers()["retry-after"])).toBeGreaterThan(0);
  expect((await request.get("/", { headers })).status()).toBe(200);
});

test.describe("responsive layout", () => {
  test.use({ reducedMotion: "reduce" });
  for (const width of [360, 390, 768, 1024, 1280, 1440, 1920, 2560]) {
    test(
      "does not overflow at " + width + " px",
      async ({ page, isMobile }) => {
        test.skip(isMobile, "One viewport sweep per run");
        await page.setViewportSize({ width, height: 900 });
        await page.goto("/");
        await expect
          .poll(() =>
            page.evaluate(
              () => document.documentElement.scrollWidth - window.innerWidth,
            ),
          )
          .toBeLessThanOrEqual(0);
      },
    );
  }
});
