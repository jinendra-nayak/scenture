import { cacheLife } from "next/cache";

/** `new Date()` is request-time data under Cache Components; cache the year so the shell stays static. */
export async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
