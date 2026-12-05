import { motion } from 'framer-motion';
import { Linkedin, Github, Mail, ArrowUp, Instagram } from 'lucide-react';
import DecryptedText from './reactbits/DecryptedText';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative py-24 px-8 md:px-20 bg-[#f7f4f0] border-t border-[#deddd8] transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-16 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="max-w-md"
          >
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] mb-6 font-bold text-[#5b5a57]">
              <span className="w-12 h-[1px] bg-[#deddd8]" />
              Get In Touch
            </div>
            <h3 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter text-[#141414]">
              <DecryptedText
                text="LET'S BUILD TOGETHER."
                speed={40}
                maxIterations={8}
                encryptedClassName="text-[#5b5a57]"
              />
            </h3>
            <p className="text-lg leading-relaxed font-light text-[#5b5a57]">
              Open for strategic engineering, product management roles, and technical consulting partnerships.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
            className="flex flex-col gap-4 w-full md:w-auto min-w-[280px]"
          >
            {[
              { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/rawat-priyanshu' },
              { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/lowwhiskey' },
              { icon: Github, label: 'GitHub', href: 'https://github.com/therealrawat' },
              { icon: Mail, label: 'Email', href: 'mailto:priyanshurawat.business@gmail.com' },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-5 rounded-xl border border-[#deddd8] bg-[#eeede9]/80 hover:border-[#141414]/40 hover:bg-[#e3e2dd] hover:shadow-[0_6px_20px_rgba(20,20,20,0.06)] transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <social.icon className="w-5 h-5 text-[#5b5a57] group-hover:text-[#141414] transition-colors" />
                  <span className="text-[11px] uppercase tracking-[0.3em] text-[#141414] transition-colors font-bold">
                    {social.label}
                  </span>
                </div>
                <ArrowUp className="w-4 h-4 rotate-45 text-[#5b5a57] group-hover:text-[#141414] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </motion.div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-10 border-t border-[#deddd8]">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#5b5a57] font-bold">
            © {currentYear} PRIYANSHU RAWAT. ALL RIGHTS RESERVED.
          </p>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#5b5a57] hover:text-[#141414] transition-colors font-bold"
          >
            BACK TO TOP
            <div className="w-8 h-8 rounded-xl border border-[#deddd8] bg-[#eeede9] group-hover:border-[#141414]/40 group-hover:bg-[#e3e2dd] flex items-center justify-center transition-colors">
              <ArrowUp className="w-3.5 h-3.5 text-[#5b5a57] group-hover:text-[#141414] transition-all group-hover:-translate-y-0.5" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
