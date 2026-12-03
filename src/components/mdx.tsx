import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import { DocCode } from "@/components/DocCode";
import { DocHelp } from "@/components/DocHelp";
import { DocIndex } from "@/components/DocIndex";
import {
  AdminKeyCode,
  CorsRuleCode,
  LocalPrompt,
  RunStatusCode,
  SendOnBodyCode,
  ServerPrompt,
  SetupBackendCode,
  StartServicesCode,
  UpdateServerCode,
  WebhookCallCode,
} from "@/components/DocPrompts";
import { HostedAppLink } from "@/components/docs/HostedAppLink";
import { MachineTable } from "@/components/docs/MachineTable";
import { AiAppsSettingsLink, ContactEmailLink, McpAddress, McpConnectSteps, McpToolTables } from "@/components/docs/McpDocs";

/** What the docs' MDX files can use besides Markdown. */
export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    DocCode,
    DocHelp,
    DocIndex,
    LocalPrompt,
    ServerPrompt,
    StartServicesCode,
    AdminKeyCode,
    SetupBackendCode,
    CorsRuleCode,
    UpdateServerCode,
    WebhookCallCode,
    RunStatusCode,
    SendOnBodyCode,
    HostedAppLink,
    MachineTable,
    McpAddress,
    AiAppsSettingsLink,
    McpConnectSteps,
    McpToolTables,
    ContactEmailLink,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;
