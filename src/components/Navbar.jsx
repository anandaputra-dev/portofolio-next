
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import TombolTema from "@/components/TombolTema";
export default function Navbar() {
    const pathname = usePathname();

    const menu = [
        { href: "/", label: "Beranda" },
        { href: "/tentang", label: "Tentang" },
        { href: "/proyek", label: "Proyek" },
        { href: "/kontak", label: "Kontak" },
    ];

    return (
        <header className="bg-utama text-white">
            <nav className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 md:flex-row md:items-center md:justify-between">

                <Link href="/" className="text-xl font-bold">
                    Ananda Putra
                </Link>

                <ul className="flex flex-wrap gap-x-5 gap-y-2">
                    {menu.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className={
                                    pathname === item.href
                                        ? "text-white font-bold"
                                        : "text-gray-200 hover:text-white"
                                }
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <TombolTema />
            </nav>
        </header>
    );
}
