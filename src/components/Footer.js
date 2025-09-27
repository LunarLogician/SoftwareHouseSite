export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-lg">D</span>
              </div>
              <span className="text-white font-bold text-xl">Devsinc</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Driving tomorrow's possibilities through innovative technology solutions 
              and strategic partnerships.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-black transition-colors">
                <span className="text-sm">Li</span>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-black transition-colors">
                <span className="text-sm">Tw</span>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-black transition-colors">
                <span className="text-sm">Fb</span>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold mb-6">Services</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Product Engineering</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Cloud & DevOps</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Data & AI</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Design & UX</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Digital Transformation</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-bold mb-6">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Case Studies</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-6">Get In Touch</h3>
            <div className="space-y-4">
              <p className="text-gray-400">
                Ready to start your project?
              </p>
              <a 
                href="#contact" 
                className="inline-block pill"
              >
                Let's Talk Business
              </a>
              <div className="pt-4">
                <p className="text-gray-400 text-sm">
                  hello@devsinc.com
                </p>
                <p className="text-gray-400 text-sm">
                  +1 (555) 123-4567
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2024 Devsinc. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
