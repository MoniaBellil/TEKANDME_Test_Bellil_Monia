"use client";
import Link from "next/link";

export default function Header() {
  return (
    <header className="
      w-full 
      flex 
      justify-between 
      items-center 
      py-10 
      px-24 
      border-b 
      border-transparent
      text-[13px]
      tracking-[0.10em]
      uppercase
    ">

      {/* Menu gauche */}
      <nav className="flex gap-14">
      <Link href="/">PROJETS</Link>

        <Link href="/univers" className="hover:opacity-70 transition">
          L’UNIVERS
        </Link>
      </nav>

      {/* Logo centré */}
      <div className="font-playfair text-[28px] tracking-[0.15em]">
        Exquisse
      </div>

      {/* Menu droit */}
      <nav className="flex gap-12">
        <Link href="#" className="hover:opacity-70 transition">
          PRESSE
        </Link>
        <Link href="#" className="hover:opacity-70 transition">
          CARRIÈRES
        </Link>
        <Link href="#" className="hover:opacity-70 transition">
          CONTACT
        </Link>
      </nav>

    </header>
  );
}
