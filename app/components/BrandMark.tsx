import Link from "next/link";

export default function BrandMark({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="brand" onClick={onClick}>
      <span className="brand__mark" aria-hidden>
        AX
      </span>
      <span className="brand__name">
        <strong>ARAX</strong> Solutions Trust
      </span>
    </Link>
  );
}
