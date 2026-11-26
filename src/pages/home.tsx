import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

const greeting = "Hello World";

export function HomePage() {
  const [introFinished, setIntroFinished] = useState(false);
  const [closed, setClosed] = useState(false);
  const closedHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (closed) closedHeading.current?.focus();
  }, [closed]);

  function closeApp() {
    setClosed(true);
    // The browser may refuse to close this window; keep the ended state.
    window.close();
  }

  return (
    <section lang="de" aria-label="Hello World" className="hello-stage grid min-h-64 flex-1 place-items-center overflow-hidden px-4 text-center">
      {closed ? (
        <div>
          <h1 ref={closedHeading} tabIndex={-1} className="text-base font-semibold">
            App beendet
          </h1>
          <p className="mt-2 text-sm">Du kannst dieses Fenster jetzt schließen.</p>
        </div>
      ) : (
        <div className="relative w-full">
          <h1
            className="hello-intro text-5xl font-semibold tracking-tight"
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget && event.animationName === "hello-arrive") {
                setIntroFinished(true);
              }
            }}
          >
            <span className={introFinished ? "hello-ink hello-colors" : "hello-ink"} lang="en">
              {greeting}
            </span>
          </h1>
          {introFinished && (
            <div className="absolute inset-x-0 top-full mt-6 flex justify-center">
              <Button type="button" size="lg" className="hello-close min-h-11" onClick={closeApp}>
                Schließen
              </Button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
