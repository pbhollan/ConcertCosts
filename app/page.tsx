import { Music2 } from "lucide-react";
import { LoginForm } from "@/components/LoginForm";
import { ThemeSelector } from "@/components/ThemeSelector";

export default function HomePage() {
  return (
    <div className="min-h-screen hero-gradient">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-8 lg:px-8">
        <div className="flex justify-end">
          <ThemeSelector />
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-10 py-8 lg:flex-row lg:gap-16">
          <section className="max-w-xl text-center lg:text-left">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-primary">
              <Music2 className="h-5 w-5" />
              <span className="font-medium">Your concert memories, organized</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Concert Cost Tracker
            </h1>
            <p className="mt-4 text-lg text-base-content/70">
              Log the shows you attend, track every dollar you spend, rate the fun,
              and see which concerts gave you the best value.
            </p>
            <ul className="mt-6 space-y-2 text-base-content/80">
              <li>• Save ticket, travel, food, and merch costs in one place</li>
              <li>• Compare fun vs. spending with easy charts</li>
              <li>• Switch themes to match your vibe</li>
            </ul>
          </section>

          <LoginForm />
        </div>
      </div>
    </div>
  );
}
