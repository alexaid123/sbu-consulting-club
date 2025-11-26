"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, Linkedin, Instagram, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Events", href: "/events" },
  { name: "Executive Board", href: "/executive-board" },
];

const socials = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/sbu-consulting-club/",
    icon: Linkedin,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/sbuconsultingclub/",
    icon: Instagram,
  },
  {
    name: "Email",
    href: "mailto:stony.brook.consulting.club@gmail.com",
    icon: Mail,
  },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/image.png"
            alt="SBU Consulting Club Logo"
            width={40}
            height={40}
            className="h-10 w-10"
          />
          <span className="hidden text-lg font-semibold text-foreground sm:block">
            SBU Consulting Club
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:gap-x-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Social Icons */}
        <div className="hidden items-center gap-4 md:flex">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label={social.name}
            >
              <social.icon className="h-5 w-5" />
            </a>
          ))}
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px] sm:w-[320px]">
            <SheetHeader className="text-left">
              <SheetTitle className="flex items-center gap-3">
                <Image
                  src="/images/image.png"
                  alt="SBU Consulting Club Logo"
                  width={32}
                  height={32}
                  className="h-8 w-8"
                />
                <span className="text-base font-semibold">
                  SBU Consulting Club
                </span>
              </SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-2">
              {navigation.map((item) => (
                <SheetClose asChild key={item.name}>
                  <Link
                    href={item.href}
                    className="rounded-lg px-3 py-2 text-base font-medium text-foreground transition-colors hover:bg-secondary"
                  >
                    {item.name}
                  </Link>
                </SheetClose>
              ))}
            </div>
            <div className="mt-2 border-t border-border pt-6">
              <p className="mb-4 px-3 text-sm font-medium text-muted-foreground">
                Connect with us
              </p>
              <div className="flex gap-4 px-3">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
                    aria-label={social.name}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
