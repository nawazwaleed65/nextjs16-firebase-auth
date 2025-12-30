import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-black text-white px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-xl font-bold">MyApp</h1>

        {/* Links */}
        <div className="flex gap-6">
          <Link href="/" className="hover:text-gray-300">
            Home
          </Link>
          <Link href="/signup" className="hover:text-gray-300">
            Sign Up
          </Link>
          <Link href="/login" className="hover:text-gray-300">
            login
          </Link>

        </div>

      </div>
    </nav>
  );
}
