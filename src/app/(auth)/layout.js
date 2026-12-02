import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

export default function AuthLayout({ children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-primary to-emerald-700 p-12 text-white lg:flex">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-white/15">
            F
          </span>
          FundPulse
        </Link>
        <div>
          <h2 className="text-3xl font-bold leading-tight">
            Trust-first crowdfunding for verified impact.
          </h2>
          <p className="mt-4 max-w-md text-white/85">
            Join a community where every credit is traceable, every creator is
            reviewed, and every milestone is shared openly with backers.
          </p>
        </div>
        <p className="text-sm text-white/70">
          © {new Date().getFullYear()} FundPulse
        </p>
      </div>

      <div className="flex flex-col">
        <div className="p-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-body hover:text-primary"
          >
            <FiArrowLeft /> Back to Home
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center p-6">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>
    </div>
  );
}