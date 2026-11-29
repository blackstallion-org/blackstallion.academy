import { Cta, Label } from "@/components/film/Marks";
import { HomeHeadline as Headline } from "./HomeTypography";
import { app } from "@/lib/content/app";
import { reelNo } from "@/lib/content/site";

/**
 * Home · the Sovereign App, in brief (founder's launch directive, part 03, Touchpoint 1, 29 Nov 2026): how parents and instructors
 * stay aligned after every session, in one line, and the way into Reel 25. Not a software spec sheet.
 */
export function AppHighlight() {
  return (
    <section aria-labelledby="app-highlight-h" className="gutter relative py-[clamp(5rem,12vh,9rem)]">
      <div className="grid gap-8 border-t border-line pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:items-end md:gap-16">
        <div>
          <Label reel={reelNo("/app")}>The Sovereign App</Label>
          <Headline id="app-highlight-h" className="mt-4" inscription={app.home.inscription} voice={app.home.voice} />
        </div>
        <div>
          <p className="t-story max-w-md text-sand">{app.home.body}</p>
          <div className="mt-8"><Cta href="/app">{app.home.cta}</Cta></div>
        </div>
      </div>
    </section>
  );
}
