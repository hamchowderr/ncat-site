import { Step, Steps } from "fumadocs-ui/components/steps";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";

/** The docs' MDX uses Fumadocs' own components only (Cards, Card, Callout, Steps, code blocks and the rest). */
export function getMDXComponents(components?: MDXComponents) {
  return { ...defaultMdxComponents, Step, Steps, ...components } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;
