import { GraduationCap } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="h-6 w-6 text-primary" />
              <span className="font-serif font-bold text-xl text-white">Bright Future</span>
            </div>
            <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
              Empowering the next generation with essential computer and language skills for a brighter tomorrow.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="/" className="hover:text-primary transition-colors" data-testid="footer-link-home">Home</a></li>
              <li><a href="/skills" className="hover:text-primary transition-colors" data-testid="footer-link-skills">Our Skills</a></li>
              <li><a href="#" className="hover:text-primary transition-colors" data-testid="footer-link-about">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors" data-testid="footer-link-contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>123 Education Lane</li>
              <li>Learning City, ED 12345</li>
              <li>contact@brightfuture.edu</li>
              <li>(555) 123-4567</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Bright Future School. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}