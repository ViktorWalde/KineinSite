import type { ImageMetadata } from "astro";
import type { Locale } from "../i18n/config.ts";

type Text = Record<Locale, string>;
interface ScreenSource {
  version: Text;
  capturedAt: string;
  environment: Text;
  shots: readonly {
    id: string;
    title: Text;
    image: ImageMetadata;
    alt: Text;
    caption: Text;
  }[];
}

// Formato das capturas reais da IDE exibidas no site e a conversão para um
// idioma. As capturas do protótipo 0.4 ficam em development-screens.ts.
export function screensFor(source: ScreenSource, locale: Locale) {
  return {
    version: source.version[locale],
    capturedAt: source.capturedAt,
    environment: source.environment[locale],
    shots: source.shots.map((shot) => ({
      id: shot.id,
      image: shot.image,
      title: shot.title[locale],
      alt: shot.alt[locale],
      caption: shot.caption[locale],
    })),
  };
}
export type { ScreenSource };
