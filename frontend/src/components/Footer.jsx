import { Link } from 'react-router-dom';
import { FiFilm, FiGithub, FiTwitter, FiInstagram, FiYoutube } from 'react-icons/fi';

const footerLinks = {
  Movies: [
    { label: 'Browse All', to: '/movies' },
    { label: 'Action', to: '/movies?genre=Action' },
    { label: 'Sci-Fi', to: '/movies?genre=Sci-Fi' },
    { label: 'Drama', to: '/movies?genre=Drama' },
    { label: 'Thriller', to: '/movies?genre=Thriller' },
  ],
  Account: [
    { label: 'My Profile', to: '/profile' },
    { label: 'Watchlist', to: '/profile' },
    { label: 'Login', to: '/login' },
    { label: 'Register', to: '/register' },
  ],
  Help: [
    { label: 'FAQ', to: '#' },
    { label: 'Contact Us', to: '#' },
    { label: 'Privacy Policy', to: '#' },
    { label: 'Terms of Service', to: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#0d0f20] border-t border-[#1e2140] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl mb-4">
              <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
                <FiFilm className="text-white" size={18} />
              </div>
              <span className="text-gradient">MovieWebPro</span>
            </Link>
            <p className="text-[#8892b0] text-sm leading-relaxed mb-6">
              Your ultimate destination for streaming and downloading the finest movies from around the world. Enjoy cinema without boundaries.
            </p>
            <div className="flex items-center gap-4">
              {[FiGithub, FiTwitter, FiInstagram, FiYoutube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-[#1e2140] flex items-center justify-center text-[#8892b0] hover:text-[#FF3C4E] hover:bg-[#2a2d4a] transition-all duration-200">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">{category}</h3>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-[#8892b0] text-sm hover:text-[#FF3C4E] transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1e2140] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#8892b0] text-xs">
            © {new Date().getFullYear()} MovieWebPro. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-[#8892b0]">Made with ❤️ for cinema lovers</span>
            <div className="flex gap-1">
              {['4K', 'HD', 'HLS'].map(b => (
                <span key={b} className="badge badge-quality text-[10px] px-1.5">{b}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
