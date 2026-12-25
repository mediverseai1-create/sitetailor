import Link from "next/link";
export default function NotFound() {
  return (
    <main className="px-6 py-32 text-center">
      <h1 className="text-5xl">This page does not exist</h1>
      <p className="mt-6 text-lg"><Link href="/" className="underline">Return to the home page</Link></p>
    </main>
  );
}
