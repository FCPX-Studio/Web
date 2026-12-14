import { describe, expect, it, vi } from "vitest";
import { buyLabelKind, downloadHref, fileExtension, formatPrice, formatPriceParts, localPricesFromPreview, localizedSize, mainLicense, mergeCatalog, paidLicenses, trialLicense, versionHref } from "./commerce";
import type { DataProduct, ProductLicense } from "./types";

/** Intl sépare nombre et unité par une espace insécable (fine en français). */
const plain = (text: string | undefined) => text?.replace(/[\u00a0\u202f]/g, " ");

const license = (overrides: Partial<ProductLicense> = {}): ProductLicense => ({
  paddle_price_id: "pri_paid",
  name: "2 seats",
  description: null,
  price: 7900,
  currency_code: "EUR",
  activation_seats: 2,
  life_duration_days: null,
  is_trial: false,
  ...overrides,
});

const product = (bundle_id: string, licenses: ProductLicense[] = [license()]): DataProduct => ({
  bundle_id,
  name: bundle_id,
  type: "plugin",
  version: { label: "1.2.0", release_date: "2026-11-01T00:00:00Z", download_path: "x/X-1.2.0.pkg", download_size: 50331648 },
  licenses,
});

describe("mergeCatalog", () => {
  const entries = [
    { bundleId: "com.fcpxstudio.A", slug: "a" },
    { bundleId: "com.fcpxstudio.B", slug: "b" },
  ];

  it("joins TS content and DataAPI products by bundle ID", () => {
    const [merged] = mergeCatalog(entries, [product("com.fcpxstudio.A")]);
    expect(merged.slug).toBe("a");
    expect(merged.version.label).toBe("1.2.0");
    expect(merged.licenses).toHaveLength(1);
  });

  it("hides TS content with no DataAPI product", () => {
    const merged = mergeCatalog(entries, [product("com.fcpxstudio.A")]);
    expect(merged.map((m) => m.slug)).toEqual(["a"]);
  });

  it("skips and reports a DataAPI product with no TS content", () => {
    const onMissing = vi.fn();
    const merged = mergeCatalog(entries, [product("com.fcpxstudio.Unknown"), product("com.fcpxstudio.B")], onMissing);
    expect(merged.map((m) => m.slug)).toEqual(["b"]);
    expect(onMissing).toHaveBeenCalledOnce();
    expect(onMissing.mock.calls[0][0].bundle_id).toBe("com.fcpxstudio.Unknown");
  });

  it("matches bundle IDs exactly (case-sensitive)", () => {
    expect(mergeCatalog(entries, [product("com.fcpxstudio.a")])).toEqual([]);
  });
});

describe("licenses", () => {
  const trial = license({ paddle_price_id: "pri_trial", name: "14-day trial", price: 0, is_trial: true, life_duration_days: 14 });
  const one = license({ paddle_price_id: "pri_1", name: "1 seat", price: 4900, activation_seats: 1 });
  const two = license({ paddle_price_id: "pri_2", name: "2 seats", price: 7900 });
  const item = { version: product("x").version, licenses: [trial, two, one] };

  it("finds the trial, and the paid licenses cheapest first", () => {
    expect(trialLicense(item)).toBe(trial);
    expect(paidLicenses(item)).toEqual([one, two]);
    expect(mainLicense(item)).toBe(one);
  });

  it("picks the button label from the price", () => {
    expect(buyLabelKind(trial)).toBe("trial");
    expect(buyLabelKind(license({ price: 0 }))).toBe("free");
    expect(buyLabelKind(one)).toBe("buy");
  });

  it("uses the free price of an asset as its main license", () => {
    const free = license({ price: 0, name: "Free" });
    expect(mainLicense({ version: item.version, licenses: [free] })).toBe(free);
  });
});

describe("formatPrice", () => {
  it("formats minor units without useless decimals", () => {
    expect(plain(formatPrice({ price: 7900, currency_code: "EUR" }, "en"))).toBe("€79");
    expect(plain(formatPrice({ price: 7900, currency_code: "EUR" }, "fr"))).toBe("79 €");
    expect(plain(formatPrice({ price: 4950, currency_code: "USD" }, "en"))).toBe("$49.50");
    expect(plain(formatPrice({ price: 4950, currency_code: "EUR" }, "fr"))).toBe("49,50 €");
    expect(plain(formatPrice({ price: 0, currency_code: "EUR" }, "en"))).toBe("€0");
  });
});

describe("formatPriceParts", () => {
  const cents = (price: number, currency_code: string, locale: string) =>
    formatPriceParts({ price, currency_code }, locale)
      .filter((p) => p.cents)
      .map((p) => p.text)
      .join("");

  it("isolates the decimal separator and cents", () => {
    expect(cents(3995, "USD", "en")).toBe(".95");
    expect(cents(3995, "USD", "fr")).toBe(",95");
    expect(cents(7900, "EUR", "en")).toBe("");
  });

  it("joins back to formatPrice", () => {
    for (const locale of ["en", "fr"]) {
      const license = { price: 3995, currency_code: "USD" };
      expect(formatPriceParts(license, locale).map((p) => p.text).join("")).toBe(formatPrice(license, locale));
    }
  });
});

describe("localizedSize", () => {
  it("formats bytes per locale", () => {
    expect(plain(localizedSize(50331648, "en"))).toBe("48 MB");
    expect(plain(localizedSize(50331648, "fr"))).toBe("48 Mo");
    expect(plain(localizedSize(2831155, "en"))).toBe("2.7 MB");
    expect(plain(localizedSize(2831155, "fr"))).toBe("2,7 Mo");
    expect(plain(localizedSize(556032, "en"))).toBe("543 kB");
    expect(plain(localizedSize(3 * 1024 ** 3, "fr"))).toBe("3 Go");
  });

  it("returns nothing for an unknown size", () => {
    expect(localizedSize(null, "en")).toBeUndefined();
    expect(localizedSize(undefined, "en")).toBeUndefined();
  });
});

describe("links and files", () => {
  it("builds the direct download link from the download path", () => {
    vi.stubEnv("NEXT_PUBLIC_DOWNLOAD_URL", "https://download.fcpxstudio.shop");
    expect(downloadHref("trim-assist/TrimAssist-1.2.0.pkg")).toBe("https://download.fcpxstudio.shop/trim-assist/TrimAssist-1.2.0.pkg");
    expect(downloadHref("light_leaks/FCPX Light Leaks Studio.zip")).toBe("https://download.fcpxstudio.shop/light_leaks/FCPX%20Light%20Leaks%20Studio.zip");
    vi.unstubAllEnvs();
  });

  it("links the DataAPI download_url as is, else the legacy download_path", () => {
    vi.stubEnv("NEXT_PUBLIC_DOWNLOAD_URL", "https://download.fcpxstudio.shop");
    const url = "https://download.fcpxstudio.shop/light_leaks/FCPX%20Light%20Leaks%20Studio.zip";
    expect(versionHref({ download_url: url })).toBe(url);
    expect(versionHref({ download_url: url, download_path: "ignored/x.zip" })).toBe(url);
    expect(versionHref({ download_path: "light_leaks/FCPX Light Leaks Studio.zip" })).toBe(url);
    expect(versionHref({})).toBeUndefined();
    vi.unstubAllEnvs();
  });

  it("reads the file extension of a download path or URL", () => {
    expect(fileExtension("trim-assist/TrimAssist-1.2.0.pkg")).toBe(".pkg");
    expect(fileExtension("light_leaks/FCPX Light Leaks Studio.zip")).toBe(".zip");
    expect(fileExtension("https://download.fcpxstudio.shop/light_leaks/FCPX%20Light%20Leaks%20Studio.zip")).toBe(".zip");
    expect(fileExtension("dir.v2/README")).toBe("");
  });
});

describe("localPricesFromPreview", () => {
  const preview = (currencyCode: string, total: string, quantity = 1) => ({
    currencyCode,
    details: { lineItems: [{ price: { id: "pri_paid" }, quantity, totals: { total } }] },
  });

  it("garde les centimes tels quels (EUR, TTC)", () => {
    const local = localPricesFromPreview(preview("EUR", "3675"));
    expect(local).toEqual({ pri_paid: { price: 3675, currency_code: "EUR" } });
    expect(plain(formatPrice(local.pri_paid, "fr"))).toBe("36,75 €");
  });

  it("ramène les devises sans centimes en unités mineures (JPY)", () => {
    const local = localPricesFromPreview(preview("JPY", "6403"));
    expect(local.pri_paid).toEqual({ price: 640300, currency_code: "JPY" });
    expect(formatPrice(local.pri_paid, "en")).toBe("¥6,403");
  });

  it("donne le prix unitaire si la quantité est supérieure à 1", () => {
    expect(localPricesFromPreview(preview("USD", "7990", 2)).pri_paid.price).toBe(3995);
  });
});
