import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">

      <div className="max-w-7xl mx-auto flex justify-between items-center">

        <h1 className="font-bold text-xl">
          Interview Prep Platform
        </h1>

        <div className="space-x-6">

          <Link
            href="/"
            className="hover:text-gray-200"
          >
            Home
          </Link>

          <Link
            href="/dsa"
            className="hover:text-gray-200"
          >
            DSA
          </Link>

          <Link
            href="/dbms"
            className="hover:text-gray-200"
          >
            DBMS
          </Link>

          <Link
            href="/java"
            className="hover:text-gray-200"
          >
            Java
          </Link>

          <Link
            href="/mock-interview"
            className="hover:text-gray-200"
          >
            Mock Interview
          </Link>

          <Link
            href="/notes"
            className="hover:text-gray-200"
          >
            Notes
          </Link>

        </div>

      </div>

    </nav>
  );
}