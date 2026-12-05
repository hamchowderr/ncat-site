import { ImageZoom } from "fumadocs-ui/components/image-zoom";
import { Step, Steps } from "fumadocs-ui/components/steps";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import type { ComponentProps } from "react";
import { DiscordMark, DropboxMark, GoogleMeetMark, SlackMark, TeamsMark, TelegramMark, ZoomMark } from "@/components/brand/AppLogos";

/**
 * The docs' MDX uses Fumadocs' own components only (Cards, Card, Callout, Steps, code blocks and the rest).
 * Screenshots open larger with Fumadocs' ImageZoom. The app marks are the site's own logos, for the
 * `icon` of an integration's card.
 */
export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    img: (props: ComponentProps<"img">) => <ImageZoom {...(props as ComponentProps<typeof ImageZoom>)} />,
    Step,
    Steps,
    DiscordMark,
    DropboxMark,
    GoogleMeetMark,
    SlackMark,
    TeamsMark,
    TelegramMark,
    ZoomMark,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;
