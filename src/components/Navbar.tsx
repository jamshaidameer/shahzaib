"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-md">
      <h1 className="text-2xl font-extrabold text-blue-600">MyProduct</h1>
      <div className="space-x-6">
        <Link href="/" className="hover:text-blue-600 font-medium">Home</Link>
        <Link href="/about" className="hover:text-blue-600 font-medium">About</Link>
        <Link href="/services" className="hover:text-blue-600 font-medium">Services</Link>
        <Link href="/contact" className="hover:text-blue-600 font-medium">Contact</Link>
      </div>
    </nav>
  );
}
