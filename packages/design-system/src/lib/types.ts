import type { ImageMetadata } from "astro";
import type { Accent, SiteKind, Surface } from "../tokens/index.ts";
import type { IconName } from "../icons/index.ts";

export type { Accent, SiteKind, Surface, IconName };

/** An image: a local import (optimised by astro:assets) or a URL (CMS, CDN). */
export type ImageRef = {
  src: ImageMetadata | string;
  alt: string;
  /** Required for URL sources so the browser can reserve space. */
  width?: number;
  height?: number;
  /** Focal point when the image is cropped. CSP-safe (no inline styles). */
  position?: "top" | "center" | "bottom" | "left" | "right";
};

export type LinkItem = {
  label: string;
  href: string;
  external?: boolean;
  description?: string;
};

export type NavGroup = { title?: string; links: LinkItem[] };

export type NavItem = {
  label: string;
  /** Plain link when there are no groups. With groups, an overview link inside the panel. */
  href?: string;
  groups?: NavGroup[];
  featured?: { title: string; text?: string; href: string; image?: ImageRef };
};

/** Who a page belongs to: the University or one of its microsites. */
export type SiteIdentity = {
  kind: SiteKind;
  /** Full name as it appears in the lockup, e.g. "School of Basic and Applied Sciences". */
  name: string;
  shortName?: string;
  /** Home URL of the site. */
  href: string;
  accent?: Accent;
};

export type MetaItem = { icon?: IconName; text: string; label?: string };

export type AspectRatio = "21:9" | "16:9" | "3:2" | "4:3" | "1:1" | "4:5" | "auto";
