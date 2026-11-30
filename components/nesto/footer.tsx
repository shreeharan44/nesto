import { ArrowUpRight, Phone } from 'lucide-react'

const footerLinks = [['Home', '#home'], ['Amenities', '#amenities'], ['Rooms', '#rooms'], ['Location', '#location'], ['Contact', '#contact']]

export function Footer() {
  return <footer className="footer"><div className="footer-top"><a className="brand" href="#home"><span>NESTO</span><small>The Signature Homestay</small></a><p className="footer-note">A little more room<br />to be yourself.</p><div className="footer-address"><span>COME FIND US</span><p>Anna Nagar West<br />Chennai, Tamil Nadu</p></div><div className="footer-contact"><span>SAY HELLO</span><a href="tel:+918525996605"><Phone size={14} /> 85259 96605</a><a href="https://wa.me/918525996605" target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={14} /></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} NESTO Homestay</span><nav aria-label="Footer navigation">{footerLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav><span>MADE FOR BETTER DAYS</span></div></footer>
}
