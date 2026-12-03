import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main" className="not-found">
      <div className="container">
        <p className="not-found__code">404</p>
        <h1 className="page-intro__title" style={{ margin: "12px auto 0" }}>
          Page not found.
        </h1>
        <p className="lead">
          The page you are looking for has moved or no longer exists.
        </p>
        <div className="btn-row">
          <Link href="/" className="btn btn--light">
            Back to home
            <ArrowRight size={16} strokeWidth={2} />
          </Link>
          <Link href="/contact" className="btn btn--outline-light">
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}
