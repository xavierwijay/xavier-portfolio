import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="section missing">
      <p className="eyebrow">404</p>
      <h1>
        Page <em>not found.</em>
      </h1>
      <Link className="pill" href="/">
        Back to Xavier.
      </Link>
    </main>
  );
}
