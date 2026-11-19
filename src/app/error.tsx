"use client";

import { Button } from "@/components/ui/button";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-32 text-center">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="h-section mt-4 text-ink">That didn&apos;t light.</h1>
      <p className="mt-5 text-mute">An unexpected error occurred. Please try again.</p>
      <Button className="mt-10" onClick={reset}>Try again</Button>
    </div>
  );
}
