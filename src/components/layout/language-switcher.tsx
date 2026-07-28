"use client";

import { useState } from "react";
import { Globe } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/content/site";

export function LanguageSwitcher() {
  const [current, setCurrent] = useState<string>(siteConfig.languages[0].code);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-1.5 px-3 text-xs font-semibold uppercase">
          <Globe className="h-4 w-4" />
          {current}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {siteConfig.languages.map((lang) => (
          <DropdownMenuItem key={lang.code} onSelect={() => setCurrent(lang.code)}>
            <span className="w-8 text-xs font-semibold uppercase text-muted-foreground">
              {lang.code}
            </span>
            {lang.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
