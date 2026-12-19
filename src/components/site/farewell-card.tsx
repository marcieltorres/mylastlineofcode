import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Farewell } from "@/content/site";

import { CodeLine } from "./code-line";

export function FarewellCard({ farewell }: { farewell: Farewell }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="min-w-0 font-mono wrap-anywhere">{farewell.handle}</CardTitle>
        <CardDescription>
          {farewell.when} · {farewell.where}
        </CardDescription>
        <CardAction>
          <Badge variant="secondary">{farewell.language}</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3">
        <CodeLine segments={farewell.line} />
        <p className="text-muted-foreground">
          <span className="font-mono text-xs tracking-wider text-foreground uppercase">Editor</span>{" "}
          {farewell.editor}
        </p>
        <p className="text-muted-foreground">
          <span className="font-mono text-xs tracking-wider text-foreground uppercase">Reason</span>{" "}
          {farewell.reason}
        </p>
      </CardContent>
      {farewell.note && (
        <CardFooter className="border-t py-3 italic">&quot;{farewell.note}&quot;</CardFooter>
      )}
    </Card>
  );
}
