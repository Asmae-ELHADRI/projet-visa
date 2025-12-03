"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";

export function LanguageSwitcher() {
  const [open, setOpen] = React.useState(false);

  const changeLocale = (locale: string) => {
    console.log("Change locale to", locale);
    setOpen(false);
  };

  return (
    <div className="relative inline-block">
      <Button variant="outline" onClick={() => setOpen(!open)}>
        Language
      </Button>

      {open && (
        <div className="absolute mt-2 w-25 rounded-md border bg-white shadow-lg z-50">
          <button
            className="w-full px-4 py-2 text-left hover:bg-gray-100"
            onClick={() => changeLocale("en")}
          >
            English
          </button>
          <button
            className="w-full px-4 py-2 text-left hover:bg-gray-100"
            onClick={() => changeLocale("fr")}
          >
            Français
          </button>
          <button
            className="w-full px-4 py-2 text-left hover:bg-gray-100"
            onClick={() => changeLocale("ar")}
          >
            العربية
          </button>
        </div>
      )}
    </div>
  );
}
export default LanguageSwitcher;