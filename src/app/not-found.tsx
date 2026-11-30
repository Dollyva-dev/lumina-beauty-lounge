import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
      <h1 className="text-3xl font-semibold">Page Not Found</h1>
      <p className="mt-2 text-sm opacity-75">
        The page you are looking for does not exist.
      </p>
      <Link href="/" className="mt-6 underline">
        Return Home
      </Link>
    </main>
  );
}
