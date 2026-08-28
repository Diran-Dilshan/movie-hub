import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  FiMail, FiPhone, FiMapPin, FiSend, FiUser,
  FiMessageSquare, FiChevronDown, FiTwitter,
  FiInstagram, FiYoutube, FiGithub
} from 'react-icons/fi';

const faqs = [
  {
    q: 'Is MovieWebPro free to use?',
    a: 'Yes! MovieWebPro is completely free. Browse, stream, and download movies at no cost. Premium plans coming soon for 4K and offline viewing.'
  },
  {
    q: 'How do I download a movie?',
    a: 'Go to any movie detail page and click the "Download" button. Choose your preferred format (MP4 HD or SD) and the download will begin instantly.'
  },
  {
    q: 'Which streaming formats are supported?',
    a: 'We support HLS (HTTP Live Streaming) adaptive bitrate streaming, which automatically adjusts quality based on your internet speed. MP4 direct streams are also available.'
  },
  {
    q: 'Can I watch movies on my mobile device?',
    a: 'Absolutely! MovieWebPro is fully responsive and works seamlessly on smartphones, tablets, laptops, and desktops.'
  },
  {
    q: 'How do I report a broken stream or missing movie?',
    a: 'Use the contact form on this page or email us at support@moviewebpro.com. We typically resolve issues within 24 hours.'
  },
  {
    q: 'How do I become an admin?',
    a: 'Admin access is by invitation only. If you are a content partner or moderator, please contact us via the form below.'
  },
];

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      className="border border-[#2a2d4a] rounded-xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-[#1e2140]/60 transition-colors"
      >
        <span className="text-white font-medium text-sm">{faq.q}</span>
        <FiChevronDown
          className={`text-[#FF3C4E] flex-shrink-0 ml-3 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          size={16}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <p className="px-5 pb-4 text-[#8892b0] text-sm leading-relaxed">{faq.a}</p>
      </motion.div>
    </motion.div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);

  const subjects = ['General Inquiry', 'Report a Bug', 'Missing Movie', 'Broken Stream', 'Partnership', 'Other'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill all required fields');
      return;
    }
    setSending(true);
    await new Promise(r => setTimeout(r, 1800));
    toast.success('Message sent! We\'ll get back to you within 24 hours 📬');
    setForm({ name: '', email: '', subject: '', message: '' });
    setSending(false);
  };

  const inputClass = `w-full bg-[#0d0f1e] border border-[#2a2d4a] rounded-xl px-4 py-3 text-white 
    placeholder:text-[#8892b0] outline-none focus:border-[#FF3C4E] focus:ring-2 focus:ring-[#FF3C4E]/10 
    transition-all duration-200 text-sm`;

  const contactInfo = [
    { icon: <FiMail size={20} />, label: 'Email Us', value: 'support@moviewebpro.com', href: 'mailto:support@moviewebpro.com' },
    { icon: <FiPhone size={20} />, label: 'Call Us', value: '+1 (800) 555-0199', href: 'tel:+18005550199' },
    { icon: <FiMapPin size={20} />, label: 'Our Studio', value: 'Los Angeles, CA 90001, USA', href: '#' },
  ];

  const socials = [
    { icon: <FiTwitter size={18} />, label: 'Twitter', color: '#1DA1F2', href: '#' },
    { icon: <FiInstagram size={18} />, label: 'Instagram', color: '#E1306C', href: '#' },
    { icon: <FiYoutube size={18} />, label: 'YouTube', color: '#FF0000', href: '#' },
    { icon: <FiGithub size={18} />, label: 'GitHub', color: '#ccd6f6', href: '#' },
  ];

  return (
    <div className="min-h-screen pt-20 pb-20">
      {/* Hero Banner */}
      <div className="relative py-20 mb-16 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-[#FF3C4E]/8 via-transparent to-transparent" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #FF3C4E, #6B2D5E, transparent)' }} />
          {/* Floating particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full bg-[#FF3C4E]"
              style={{ left: `${15 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}
              animate={{ y: [-8, 8, -8], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.5 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
            />
          ))}
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#FF3C4E]/10 border border-[#FF3C4E]/30 rounded-full text-[#FF3C4E] text-xs font-semibold uppercase tracking-widest mb-6"
          >
            <FiMessageSquare size={12} /> Get in Touch
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl sm:text-6xl font-black text-white mb-4 leading-tight"
          >
            We'd love to <span className="text-gradient">hear from you</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-[#8892b0] text-lg max-w-xl mx-auto"
          >
            Have a question, suggestion, or spotted a bug? Drop us a message and our team will respond within 24 hours.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-16">
          {/* Left — Contact Info */}
          <div className="lg:col-span-2 space-y-5">
            {/* Contact Cards */}
            {contactInfo.map((item, i) => (
              <motion.a
                key={i}
                href={item.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="card p-5 flex items-center gap-4 hover:border-[#FF3C4E]/40 group transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg"
                  style={{ boxShadow: '0 0 20px rgba(255,60,78,0.3)' }}>
                  {item.icon}
                </div>
                <div>
                  <p className="text-[#8892b0] text-xs uppercase tracking-wider mb-0.5">{item.label}</p>
                  <p className="text-white font-medium text-sm">{item.value}</p>
                </div>
              </motion.a>
            ))}

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 }}
              className="card p-5"
            >
              <p className="text-[#8892b0] text-xs uppercase tracking-wider mb-4">Follow Us</p>
              <div className="grid grid-cols-2 gap-3">
                {socials.map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    className="flex items-center gap-2.5 px-3 py-2.5 bg-[#0d0f1e] rounded-lg border border-[#2a2d4a] hover:border-[#FF3C4E]/40 transition-colors group"
                  >
                    <span style={{ color: s.color }} className="group-hover:scale-110 transition-transform">{s.icon}</span>
                    <span className="text-[#ccd6f6] text-sm font-medium">{s.label}</span>
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Response time badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45 }}
              className="card p-5 border-[#FF3C4E]/20"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-xs font-semibold uppercase tracking-wider">Support Online</span>
              </div>
              <p className="text-white text-sm font-medium mb-1">Average Response Time</p>
              <p className="text-[#FF3C4E] text-2xl font-black">Under 24 hours</p>
              <p className="text-[#8892b0] text-xs mt-2">Mon – Fri, 9am – 9pm PST</p>
            </motion.div>
          </div>

          {/* Right — Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3 card p-8"
          >
            <h2 className="text-2xl font-black text-white mb-1">Send a Message</h2>
            <p className="text-[#8892b0] text-sm mb-6">All fields marked with * are required</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-[#8892b0] uppercase tracking-wider block mb-1.5">Full Name *</label>
                  <div className="relative">
                    <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8892b0]" size={14} />
                    <input
                      id="contact-name"
                      className={`${inputClass} pl-10`}
                      placeholder="John Doe"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-[#8892b0] uppercase tracking-wider block mb-1.5">Email Address *</label>
                  <div className="relative">
                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8892b0]" size={14} />
                    <input
                      id="contact-email"
                      type="email"
                      className={`${inputClass} pl-10`}
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs text-[#8892b0] uppercase tracking-wider block mb-1.5">Subject</label>
                <select
                  id="contact-subject"
                  className={inputClass}
                  value={form.subject}
                  onChange={e => setForm({ ...form, subject: e.target.value })}
                >
                  <option value="">Select a topic...</option>
                  {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs text-[#8892b0] uppercase tracking-wider block mb-1.5">Message *</label>
                <textarea
                  id="contact-message"
                  rows={6}
                  className={inputClass}
                  placeholder="Tell us what's on your mind..."
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <button
                id="contact-submit"
                type="submit"
                disabled={sending}
                className="btn-primary w-full justify-center py-3.5 text-base font-semibold disabled:opacity-50 relative overflow-hidden group"
              >
                <span className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12" />
                {sending ? (
                  <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Sending...</>
                ) : (
                  <><FiSend size={16} /> Send Message</>
                )}
              </button>
            </form>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-white mb-2">Frequently Asked <span className="text-gradient">Questions</span></h2>
            <p className="text-[#8892b0]">Quick answers to the most common questions.</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => <FAQItem key={i} faq={faq} index={i} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
