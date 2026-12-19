import type { Metadata } from "next";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuLinkItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const metadata: Metadata = {
  title: "Design system | MyLastLineOfCode",
  robots: { index: false, follow: false },
};

const colorTokens = [
  "background",
  "foreground",
  "card",
  "primary",
  "secondary",
  "muted",
  "muted-foreground",
  "accent",
  "destructive",
  "border",
] as const;

const syntaxTokens = ["keyword", "string", "function", "number", "comment"] as const;

const buttonVariants = ["default", "secondary", "outline", "ghost", "destructive", "link"] as const;

const badgeVariants = ["default", "secondary", "outline", "destructive"] as const;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-heading text-sm tracking-widest text-muted-foreground uppercase">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function DesignPage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-12 px-4 py-12 sm:px-6 sm:py-16">
      <header className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-bold">Design system</h1>
        <p className="text-muted-foreground">
          Internal reference for tokens and base components. Light and dark follow your system.
        </p>
      </header>

      <Section title="Colors">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {colorTokens.map((token) => (
            <li key={token} className="flex flex-col gap-2">
              <span
                className="h-12 rounded-md border"
                style={{ backgroundColor: `var(--${token})` }}
              />
              <code className="font-mono text-xs">--{token}</code>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Syntax">
        <ul className="flex flex-wrap gap-4 font-mono text-sm">
          {syntaxTokens.map((token) => (
            <li key={token} style={{ color: `var(--syntax-${token})` }}>
              --syntax-{token}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Typography">
        <p className="font-heading text-2xl font-bold">Heading: Geist Mono</p>
        <p>Body: Geist. My hands have retired. So has my reduce.</p>
        <p className="font-mono text-sm">Code: Geist Mono</p>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap gap-3">
          {buttonVariants.map((variant) => (
            <Button key={variant} variant={variant}>
              {variant}
            </Button>
          ))}
        </div>
      </Section>

      <Section title="Button sizes">
        <p className="text-sm text-muted-foreground">
          Below the sm breakpoint every size grows (default 40px, sm 36px, lg 44px, icon 40px) so
          fingers can hit it. From sm up they keep the compact desktop density.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {(["sm", "default", "lg"] as const).map((size) => (
            <Button key={size} variant="outline" size={size}>
              size {size}
            </Button>
          ))}
        </div>
      </Section>

      <Section title="Badges">
        <div className="flex flex-wrap gap-3">
          {badgeVariants.map((variant) => (
            <Badge key={variant} variant={variant}>
              {variant}
            </Badge>
          ))}
        </div>
      </Section>

      <Section title="Avatar">
        <div className="flex items-center gap-3">
          {(["sm", "default", "lg"] as const).map((size) => (
            <Avatar key={size} size={size}>
              <AvatarFallback>RR</AvatarFallback>
            </Avatar>
          ))}
          <Avatar size="lg">
            <AvatarImage src="/favicon.ico" alt="Avatar with image" />
            <AvatarFallback>IM</AvatarFallback>
          </Avatar>
        </div>
      </Section>

      <Section title="Dropdown menu">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>Open menu</DropdownMenuTrigger>
          <DropdownMenuContent className="w-48">
            <DropdownMenuGroup>
              <DropdownMenuLabel>@regex_reluctant</DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuLinkItem href="#">Visit the farewell</DropdownMenuLinkItem>
            <DropdownMenuItem>Retire gracefully</DropdownMenuItem>
            <DropdownMenuItem variant="destructive">Delete the last line</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Section>

      <Section title="Alert dialog">
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="destructive" />}>
            Retire the line
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogMedia>
                <span className="font-mono text-sm">{"//"}</span>
              </AlertDialogMedia>
              <AlertDialogTitle>Retire this line for good?</AlertDialogTitle>
              <AlertDialogDescription>
                It leaves the wall. There is no undo, only a new commit.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Keep it</AlertDialogCancel>
              <AlertDialogAction variant="destructive">Retire it</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </Section>

      <Section title="Sheet">
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>Open sheet</SheetTrigger>
          <SheetContent closeLabel="Close sheet">
            <SheetHeader>
              <SheetTitle>The side panel</SheetTitle>
              <SheetDescription>Used by the mobile menu in the header.</SheetDescription>
            </SheetHeader>
            <SheetFooter>
              <SheetClose render={<Button variant="outline" />}>Back to the editor</SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </Section>

      <Section title="Card">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>@regex_reluctant</CardTitle>
            <CardDescription>Mid 2023, office in Sao Paulo, 11:47 PM, third coffee</CardDescription>
            <CardAction>
              <Badge variant="secondary">JavaScript</Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <pre className="overflow-x-auto rounded-md bg-muted p-3 font-mono text-sm">
              <code>
                <span className="text-syntax-function">console</span>.
                <span className="text-syntax-function">log</span>(
                <span className="text-syntax-string">&quot;here&quot;</span>);{" "}
                <span className="text-syntax-comment">{"// the last one"}</span>
              </code>
            </pre>
          </CardContent>
          <CardFooter className="border-t py-3 text-muted-foreground">
            Reason: Copilot suggested it and I accepted
          </CardFooter>
        </Card>
      </Section>
    </main>
  );
}
