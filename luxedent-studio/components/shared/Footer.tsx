import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-brand-primary text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h4 className="font-display text-lg font-semibold text-white mb-4">LuxeDent</h4>
          <p className="text-sm leading-relaxed">Where luxury meets dentistry. Beverly Hills, CA.</p>
        </div>
        <div>
          <h5 className="text-white font-medium mb-3">Quick Links</h5>
          <ul className="space-y-2 text-sm">
            {[['About', '/about'], ['Services', '/services'], ['Gallery', '/gallery'], ['FAQ', '/faq']].map(([label, href]) => (
              <li key={href}><Link href={href} className="hover:text-white transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h5 className="text-white font-medium mb-3">Legal</h5>
          <ul className="space-y-2 text-sm">
            <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="text-white font-medium mb-3">Contact</h5>
          <ul className="space-y-2 text-sm">
            <li>123 Smile Avenue, Beverly Hills</li>
            <li><a href="tel:+15551234567" className="hover:text-white transition-colors">+1 (555) 123-4567</a></li>
            <li><a href="mailto:hello@luxedent.studio" className="hover:text-white transition-colors">hello@luxedent.studio</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 pt-8 border-t border-slate-700 text-center text-sm">
        &copy; {new Date().getFullYear()} LuxeDent Studio. All rights reserved.
      </div>
    </footer>
  )
}
