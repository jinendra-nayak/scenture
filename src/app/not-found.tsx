import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-32 text-center">
      <p className="eyebrow">404</p>
      <h1 className="h-section mt-4 text-ink">This page has gone out.</h1>
      <p className="mt-5 text-mute">We couldn&apos;t find what you were looking for, but the candles are all still lit.</p>
      <ButtonLink href="/shop" className="mt-10">Back to the shop</ButtonLink>
    </div>
  );
}
