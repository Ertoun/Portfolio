import React from 'react';
import { Menu, X, Download, FileText, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import { useLanguage } from '../context/LanguageContext';
import ThemeToggle from './ThemeToggle';
import portfolioPdf from '../assets/portfolio.pdf';
import resumePdfFR from '../assets/CV Ertan OZAYDIN - UX DESIGN - French.pdf';
import resumePdfEN from '../assets/CV Ertan OZAYDIN - UX DESIGN - English.pdf';

const Header = () => {
    const [isOpen, setIsOpen] = React.useState(false);
    const location = useLocation();

    // Close the mobile menu whenever the route changes
    React.useEffect(() => { setIsOpen(false); }, [location.pathname]);
    const { t, language, toggleLanguage } = useLanguage();

    const resumePdf = language === 'en' ? resumePdfEN : resumePdfFR;
    const resumeFileName = language === 'en'
        ? 'CV Ertan OZAYDIN - UX DESIGN - English.pdf'
        : 'CV Ertan OZAYDIN - UX DESIGN - French.pdf';

    const links = [
        { name: t.header.home, path: '/' },
        { name: t.header.caseStudies, path: '/case-studies' },
        { name: t.header.works, path: '/works' },
        { name: t.header.about, path: '/', hash: 'about' },
    ];

    // "About" is a section of the home page: active when we are on it
    const isActive = (link) =>
        link.hash
            ? location.pathname === '/' && location.hash === `#${link.hash}`
            : location.pathname === link.path && !(link.path === '/' && location.hash === '#about');

    return (
        <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-secondary">
            <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
                <Link to="/" className="flex flex-col leading-none text-primary" aria-label="Ertan Özaydin — Senior UX/UI Designer">
                    <span className="text-xl font-bold tracking-tighter">Ertan Özaydin<span className="text-accent">.</span></span>
                    <span className="text-xs font-medium text-muted tracking-wide mt-1">Senior UX/UI Designer</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden xl:flex items-center gap-6 whitespace-nowrap" aria-label="Main">
                    {links.map((link) => {
                        const LinkTag = link.hash ? HashLink : Link;
                        return (
                            <LinkTag
                                key={link.name}
                                to={link.hash ? `/#${link.hash}` : link.path}
                                smooth={link.hash ? true : undefined}
                                aria-current={isActive(link) ? 'page' : undefined}
                                className={`text-sm font-medium transition-colors ${isActive(link) ? 'text-accent' : 'text-muted hover:text-primary'}`}
                            >
                                {link.name}
                            </LinkTag>
                        );
                    })}

                    <ThemeToggle />

                    <button
                        onClick={toggleLanguage}
                        aria-label={language === 'en' ? 'Passer en français' : 'Switch to English'}
                        className="flex items-center gap-1 text-sm font-medium text-muted hover:text-primary transition-colors"
                    >
                        <Globe className="w-4 h-4" />
                        <span>{language === 'en' ? 'FR' : 'EN'}</span>
                    </button>

                    <a
                        href={portfolioPdf}
                        download="Ertan-Ozaydin-Portfolio.pdf"
                        title="PDF · 9 MB"
                        className="flex items-center gap-2 px-4 py-2.5 border border-primary/15 text-primary rounded-full text-sm font-semibold hover:bg-secondary transition-all"
                    >
                        <Download className="w-4 h-4" />
                        <span>{t.header.downloadPortfolio}</span>
                    </a>
                    <a
                        href={resumePdf}
                        download={resumeFileName}
                        title="PDF · 1.6 MB"
                        className="flex items-center gap-2 px-5 py-2.5 bg-primary text-background rounded-full text-sm font-semibold hover:opacity-90 transition-all"
                    >
                        <FileText className="w-4 h-4" />
                        <span>{t.header.downloadResume}</span>
                    </a>
                </nav>

                {/* Mobile Toggle */}
                <div className="flex items-center gap-2 xl:hidden">
                    <ThemeToggle />
                    <button
                        onClick={toggleLanguage}
                        aria-label={language === 'en' ? 'Passer en français' : 'Switch to English'}
                        className="flex items-center gap-1 p-2 text-sm font-medium text-muted"
                    >
                        <Globe className="w-4 h-4" />
                        <span>{language === 'en' ? 'FR' : 'EN'}</span>
                    </button>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isOpen}
                        aria-controls="mobile-nav"
                        className="p-2 text-muted"
                    >
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.nav
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        id="mobile-nav"
                        aria-label="Mobile"
                        className="xl:hidden bg-background border-b border-secondary overflow-hidden"
                    >
                        <div className="flex flex-col p-4 gap-4">
                            {links.map((link) => {
                                const LinkTag = link.hash ? HashLink : Link;
                                return (
                                    <LinkTag
                                        key={link.name}
                                        to={link.hash ? `/#${link.hash}` : link.path}
                                        // wait for the menu to collapse, otherwise the page shifts mid-scroll
                                        scroll={link.hash ? (el) => setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350) : undefined}
                                        onClick={() => setIsOpen(false)}
                                        aria-current={isActive(link) ? 'page' : undefined}
                                        className={`text-lg font-medium ${isActive(link) ? 'text-accent' : 'text-muted'}`}
                                    >
                                        {link.name}
                                    </LinkTag>
                                );
                            })}
                            <a
                                href={resumePdf}
                                download={resumeFileName}
                                className="flex items-center justify-center gap-2 px-4 py-3 bg-primary text-background rounded-full text-sm font-semibold w-full"
                            >
                                <FileText className="w-4 h-4" />
                                <span>{t.header.downloadResume}</span>
                                <span className="opacity-60 font-normal">· PDF 1.6 MB</span>
                            </a>
                            <a
                                href={portfolioPdf}
                                download="Ertan-Ozaydin-Portfolio.pdf"
                                className="flex items-center justify-center gap-2 px-4 py-3 border border-primary/15 text-primary rounded-full text-sm font-semibold w-full"
                            >
                                <Download className="w-4 h-4" />
                                <span>{t.header.downloadPortfolio}</span>
                                <span className="opacity-60 font-normal">· PDF 9 MB</span>
                            </a>
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
