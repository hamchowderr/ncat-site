"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Menu } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";
import { MENU, MENU_LINKS, type MenuItem } from "@/components/menu";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { trialUrl } from "@/lib/trial";

const TRIAL = trialUrl();

/** The site's look for the bar's triggers and links, on top of shadcn's trigger style. */
const BAR_ITEM = "h-auto cursor-pointer no-underline rounded-full bg-transparent px-3.5 py-2 text-[15px] text-(--soft) hover:bg-(--panel) hover:text-foreground focus:bg-(--panel) data-[state=open]:bg-(--panel) data-[state=open]:text-foreground";

function ItemLink({ item, className, onClick, children }: { item: MenuItem; className: string; onClick?: () => void; children: ReactNode }) {
  return item.href.startsWith("/") ? (
    <Link className={className} href={item.href} onClick={onClick}>
      {children}
    </Link>
  ) : (
    <a className={className} href={item.href} onClick={onClick}>
      {children}
    </a>
  );
}

function Card({ item }: { item: MenuItem }) {
  return (
    <>
      <span className="mm-icon" aria-hidden="true" inert>
        {item.icon}
      </span>
      <span className="min-w-0">
        <span className="mm-name">{item.label}</span>
        <span className="mm-line">{item.line}</span>
      </span>
    </>
  );
}

/**
 * The site header. On a computer it is a shadcn Navigation Menu: Product, Use cases and Resources each
 * open a panel of cards (hover, click, or the keyboard). On a phone the menu button opens a shadcn Sheet
 * with each group as an Accordion section.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link className="brand" href="/">
          <BrandMark /> takewon
        </Link>
        <NavigationMenu aria-label="Main" className="nav-links static">
          <NavigationMenuList>
            {MENU.map((m) => (
              <NavigationMenuItem key={m.label}>
                <NavigationMenuTrigger className={BAR_ITEM}>{m.label}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul aria-label={m.label} className={cn("grid gap-2 p-2 md:w-[min(1040px,calc(100vw-48px))]", m.items.length > 6 ? "grid-cols-4" : "grid-cols-3")}>
                    {m.items.map((it) => (
                      <li key={it.label}>
                        <NavigationMenuLink asChild className="mm-card">
                          <ItemLink item={it} className="mm-card">
                            <Card item={it} />
                          </ItemLink>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            ))}
            {MENU_LINKS.map((l) => (
              <NavigationMenuItem key={l.href}>
                <NavigationMenuLink asChild active={l.href === pathname} className={cn(navigationMenuTriggerStyle(), BAR_ITEM)}>
                  <Link href={l.href} aria-current={l.href === pathname ? "page" : undefined}>
                    {l.label}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <div className="nav-r">
          {TRIAL ? (
            <a className="btn dark sm" href={TRIAL}>
              Start free trial
            </a>
          ) : (
            <Link className="btn dark sm" href="#early">
              Join the Beta
            </Link>
          )}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button className="menu-btn" type="button" aria-label="Menu">
                <Menu size={22} aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent id="mnav" side="right" className="w-full gap-0 overflow-y-auto sm:max-w-sm">
              <SheetHeader>
                <SheetTitle asChild>
                  <Link className="brand" href="/" onClick={close}>
                    <BrandMark /> takewon
                  </Link>
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Menu" className="px-4 pb-6">
                <Accordion type="single" collapsible>
                  {MENU.map((m) => (
                    <AccordionItem key={m.label} value={m.label} className="border-0">
                      <AccordionTrigger className="cursor-pointer items-center py-3.5 text-[17px] hover:no-underline">{m.label}</AccordionTrigger>
                      <AccordionContent className="grid gap-1 pb-2">
                        {m.items.map((it) => (
                          <ItemLink key={it.label} item={it} className="mm-card" onClick={close}>
                            <Card item={it} />
                          </ItemLink>
                        ))}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
                {MENU_LINKS.map((l) => (
                  <Link key={l.href} className="block py-3.5 text-[17px] font-medium no-underline" href={l.href} aria-current={l.href === pathname ? "page" : undefined} onClick={close}>
                    {l.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
