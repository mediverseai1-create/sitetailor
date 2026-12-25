import Link from "next/link";
export default function Cta() {
  return (
    <div className="mt-10 flex flex-wrap justify-center gap-8">
      <Link href="/signup" className="btn btn-primary">Sign up</Link>
      <Link href="/login" className="btn btn-light">Sign in</Link>
    </div>
  );
}
