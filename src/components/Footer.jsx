import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
    const { t } = useLanguage();

    return (
        <footer className="py-12 border-t border-secondary bg-background">
            <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-muted text-sm">
                    © {new Date().getFullYear()} Ertan Özaydin. {t.footer.rights}
                </div>
                <div className="flex gap-6">
                    <a target="_blank" rel="noopener noreferrer" aria-label="GitHub" href="https://github.com/Ertoun" className="p-2 -m-2 text-muted hover:text-accent transition-colors"><Github className="w-5 h-5" /></a>
                    <a target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" href="https://www.linkedin.com/in/ertan-ozaydin/" className="p-2 -m-2 text-muted hover:text-accent transition-colors"><Linkedin className="w-5 h-5" /></a>
                    <a aria-label="Email" href={`mailto:${t.contact.email}`} className="p-2 -m-2 text-muted hover:text-accent transition-colors"><Mail className="w-5 h-5" /></a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
