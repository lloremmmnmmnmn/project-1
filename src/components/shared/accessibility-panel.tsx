"use client";

import { useEffect, useState } from "react";
import { Accessibility, Minus, Plus, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const STORAGE_KEY = "a11y-preferences";

interface A11yPrefs {
  largeText: boolean;
  highContrast: boolean;
  reduceMotion: boolean;
  underlineLinks: boolean;
}

const defaultPrefs: A11yPrefs = {
  largeText: false,
  highContrast: false,
  reduceMotion: false,
  underlineLinks: false,
};

const classMap: Record<keyof A11yPrefs, string> = {
  largeText: "large-text",
  highContrast: "high-contrast",
  reduceMotion: "reduce-motion",
  underlineLinks: "underline-links",
};

function applyPrefs(prefs: A11yPrefs) {
  const root = document.documentElement;
  (Object.keys(prefs) as (keyof A11yPrefs)[]).forEach((key) => {
    root.classList.toggle(classMap[key], prefs[key]);
  });
}

export function AccessibilityPanel() {
  const [prefs, setPrefs] = useState<A11yPrefs>(defaultPrefs);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = { ...defaultPrefs, ...JSON.parse(stored) };
        setPrefs(parsed);
        applyPrefs(parsed);
      }
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!loaded) return;
    applyPrefs(prefs);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  }, [prefs, loaded]);

  const toggle = (key: keyof A11yPrefs) =>
    setPrefs((p) => ({ ...p, [key]: !p[key] }));

  const reset = () => setPrefs(defaultPrefs);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Accessibility settings"
        >
          <Accessibility className="h-[1.15rem] w-[1.15rem]" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">Accessibility settings</h2>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={reset}
            className="h-8 px-2 text-xs text-muted-foreground"
          >
            <RotateCcw className="mr-1 h-3.5 w-3.5" />
            Reset
          </Button>
        </div>
        <Separator className="my-4" />
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Minus className="h-3.5 w-3.5 text-muted-foreground" />
              <Label htmlFor="a11y-large-text" className="text-sm">
                Larger text
              </Label>
              <Plus className="h-3.5 w-3.5 text-muted-foreground" />
            </div>
            <Switch
              id="a11y-large-text"
              checked={prefs.largeText}
              onCheckedChange={() => toggle("largeText")}
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="a11y-contrast" className="text-sm">
              High contrast
            </Label>
            <Switch
              id="a11y-contrast"
              checked={prefs.highContrast}
              onCheckedChange={() => toggle("highContrast")}
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="a11y-motion" className="text-sm">
              Reduce motion
            </Label>
            <Switch
              id="a11y-motion"
              checked={prefs.reduceMotion}
              onCheckedChange={() => toggle("reduceMotion")}
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="a11y-underline" className="text-sm">
              Underline links
            </Label>
            <Switch
              id="a11y-underline"
              checked={prefs.underlineLinks}
              onCheckedChange={() => toggle("underlineLinks")}
            />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
