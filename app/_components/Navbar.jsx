"use client";
import {
  ChevronDown,
  FileText,
  GraduationCap,
  LayoutDashboard,
  PenBox,
  StarsIcon,
} from "lucide-react";
import logo from "../../public/logo.svg";
import Image from "next/image";
import Link from "next/link";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
  useUser,
} from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useEffect } from "react";

const Navbar = () => {
  const { isSignedIn } = useUser();
  useEffect(() => {
    if (!isSignedIn) return;
    fetch("/api/check-user", {
      method: "GET",
      credentials: "include", 
    });
  }, [isSignedIn]);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm supports-backdrop-filter:bg-background/60">
      <div className="w-11/12 mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link
          href="/"
          className="flex items-center space-x-2 font-bold text-lg text-primary hover:text-primary/90 transition-colors"
        >
          <Image src={logo} alt="Logo"></Image>
          <span className="sr-only sm:not-sr-only">AI Career Coach</span>
        </Link>

        <div className="flex items-center space-x-2 md:space-x-4">
          <SignedIn>
            <Link href={"/dashboard"}>
              <Button variant={"outline"}>
                <LayoutDashboard className="h-4 w-4 "></LayoutDashboard>
                <span className="hidden md:block">Industry Insights</span>
              </Button>
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button>
                  <StarsIcon className="h-4 w-4 mr-2"></StarsIcon>
                  <span className="hidden md:block">Growth Tools</span>
                  <ChevronDown className="h-4 w-4 "></ChevronDown>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <Link href={"/resume"} className="flex items-center gap-2">
                    <FileText></FileText>
                    <span>Build Resume</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link
                    href={"/cover-letter"}
                    className="flex items-center gap-2"
                  >
                    <PenBox></PenBox>
                    <span>Cover Letter</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href={"/interview"} className="flex items-center gap-2">
                    <GraduationCap></GraduationCap>
                    <span>Interview Pre</span>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SignedIn>
          <SignedOut>
            <SignInButton>
              <button variant={"outline"}>Sign In</button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10",
                  userButtonPopoverCard: "shadow-xl",
                  userPreviewMainIdentifier: "font-semibold",
                },
              }}
              afterSignOutUrl="/"
            />
          </SignedIn>
        </div>
        {/* 
        <nav className="hidden md:flex space-x-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium transition-colors text-muted-foreground hover:text-foreground p-2 rounded-md"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex space-x-2">
          <button className="h-8 px-3 rounded-md text-sm font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors">
            লগইন
          </button>

          <button className="h-8 px-3 rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
            সাইন আপ
          </button>
        </div>

        <button
          className="md:hidden p-2 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t border-border shadow-lg bg-background p-4 absolute w-full transition-all duration-300 ease-in-out">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={toggleMenu}
                className="text-base font-medium transition-colors text-foreground hover:bg-muted p-2 rounded-md"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-border flex flex-col space-y-2">
            <button className="w-full py-2 rounded-md text-sm font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors">
              লগইন
            </button>
            <button className="w-full py-2 rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
              সাইন আপ
            </button>
          </div>
        </div>
      )} */}
      </div>
    </header>
  );
};

export default Navbar;
