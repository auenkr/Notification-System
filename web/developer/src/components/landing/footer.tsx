import Link from "next/link"
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Github } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"

export default function Footer() {
  return (
    <footer className="w-full border-t bg-background flex flex-col items-center">
      <div className="container px-4 py-12 md:px-6 md:py-16 lg:py-20">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-lg font-bold">NotifyHub</h3>
            <p className="text-sm text-muted-foreground">
              A unified platform for sending SMS and email notifications with powerful delivery, analytics, and
              management tools.
            </p>
            <div className="flex space-x-4">
              <Button asChild variant="ghost" size="icon">
                <Link href="#" aria-label="Facebook">
                  <Facebook className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="icon">
                <Link href="#" aria-label="Twitter">
                  <Twitter className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="icon">
                <Link href="#" aria-label="Instagram">
                  <Instagram className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="icon">
                <Link href="#" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="icon">
                <Link href="#" aria-label="GitHub">
                  <Github className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Product</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Button asChild variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                  <Link href="#features">Features</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                  <Link href="#pricing">Pricing</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                  <Link href="/documentation">Documentation</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                  <Link href="/api">API Reference</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                  <Link href="/status">Status</Link>
                </Button>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Button asChild variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                  <Link href="/about">About Us</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                  <Link href="/blog">Blog</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                  <Link href="/careers">Careers</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                  <Link href="/press">Press</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                  <Link href="/partners">Partners</Link>
                </Button>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <span className="text-muted-foreground">123 Innovation Street, Tech City, TC 10101</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-muted-foreground" />
                <Button asChild variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                  <Link href="tel:+1234567890">+1 (234) 567-890</Link>
                </Button>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <Button asChild variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                  <Link href="mailto:info@notifyhub.com">info@notifyhub.com</Link>
                </Button>
              </li>
            </ul>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} NotifyHub. All rights reserved.</p>
          <div className="mt-2 flex justify-center space-x-4">
            <Button asChild variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
              <Link href="/privacy">Privacy Policy</Link>
            </Button>
            <Button asChild variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
              <Link href="/terms">Terms of Service</Link>
            </Button>
            <Button asChild variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
              <Link href="/cookies">Cookie Policy</Link>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
