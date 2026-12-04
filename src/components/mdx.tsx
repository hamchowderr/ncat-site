import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";

/** The docs' MDX uses Fumadocs' own components only (Cards, Card, code blocks and the rest). */
export function getMDXComponents(components?: MDXComponents) {
  return { ...defaultMdxComponents, ...components } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;
