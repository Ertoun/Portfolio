import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import ContactCTA from '../components/ContactCTA';
import { caseStudyMedia } from '../constants/caseStudyMedia';

const CaseStudyDetail = () => {
    const { id } = useParams();
    const { t, language } = useLanguage();

    const caseStudy = t.caseStudies.items[id];
    const media = caseStudyMedia[id];

    // Handle invalid ID
    if (!caseStudy) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">{t.caseStudies.notFound}</h2>
                    <Link to="/case-studies" className="text-primary underline">{t.caseStudies.back}</Link>
                </div>
            </div>
        );
    }

    // Determine Prev/Next Logic
    // Convert object items to array to find indices
    const itemKeys = Object.keys(t.caseStudies.items);
    const currentIndex = itemKeys.indexOf(id);
    const nextIndex = (currentIndex + 1) % itemKeys.length;
    const nextKey = itemKeys[nextIndex];
    const nextCaseStudy = t.caseStudies.items[nextKey];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <main className="min-h-screen bg-background text-primary">
            {/* Header: title + cover screenshot (real work, not stock photos) */}
            <header className="container mx-auto px-4 md:px-8 pt-12 md:pt-16">
                <Link to="/case-studies" className="inline-flex items-center gap-2 text-muted hover:text-primary mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    {t.caseStudies.back}
                </Link>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-6xl font-bold tracking-tight max-w-4xl"
                >
                    {caseStudy.title}
                </motion.h1>
                {media?.cover && (
                    <motion.img
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        src={media.cover}
                        alt={media.gallery?.[0]?.caption[language] || ''}
                        className="mt-10 w-full max-h-[60vh] object-cover object-top rounded-3xl border border-secondary bg-white shadow-xl"
                    />
                )}
            </header>

            <div className="container mx-auto px-4 md:px-8 py-12">
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 lg:grid-cols-3 gap-12"
                >
                    {/* Sidebar / Metadata */}
                    <motion.aside variants={itemVariants} className="lg:col-span-1 space-y-8">
                        <div className="p-6 bg-secondary/30 rounded-2xl border border-secondary">
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-2">{t.caseStudies.roleLabel}</h3>
                                    <div className="flex items-center gap-2 font-medium">
                                        <User className="w-4 h-4 text-accent" />
                                        {caseStudy.role}
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-2">{t.caseStudies.durationLabel}</h3>
                                    <div className="flex items-center gap-2 font-medium">
                                        <Calendar className="w-4 h-4 text-accent" />
                                        {caseStudy.duration}
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-2">{t.caseStudies.tagsLabel}</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {caseStudy.tags.map(tag => (
                                            <span key={tag} className="px-2 py-1 bg-secondary rounded-md text-xs font-medium">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.aside>

                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-16">
                        {/* Challenge */}
                        <motion.section variants={itemVariants}>
                            <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                                <span className="w-8 h-[2px] bg-accent inline-block"></span>
                                {caseStudy.challenge.title}
                            </h2>
                            <p className="text-lg text-muted leading-relaxed">
                                {caseStudy.challenge.content}
                            </p>
                        </motion.section>

                        {/* Solution */}
                        <motion.section variants={itemVariants}>
                            <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                                <span className="w-8 h-[2px] bg-accent inline-block"></span>
                                {caseStudy.solution.title}
                            </h2>
                            <p className="text-lg text-muted leading-relaxed">
                                {caseStudy.solution.content}
                            </p>
                        </motion.section>

                        {/* Process & visuals */}
                        {media?.gallery?.length > 0 && (
                            <motion.section variants={itemVariants}>
                                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                    <span className="w-8 h-[2px] bg-accent inline-block"></span>
                                    {t.caseStudies.galleryTitle}
                                </h2>
                                <div className="grid grid-cols-1 gap-10">
                                    {media.gallery.map((img) => (
                                        <figure key={img.src}>
                                            <a href={img.src} target="_blank" rel="noopener noreferrer" className="block rounded-2xl overflow-hidden border border-secondary bg-white shadow-sm hover:shadow-lg transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                                                <img src={img.src} alt={img.caption[language]} loading="lazy" className="w-full h-auto" />
                                            </a>
                                            <figcaption className="mt-3 text-sm text-muted">{img.caption[language]}</figcaption>
                                        </figure>
                                    ))}
                                </div>
                            </motion.section>
                        )}

                        {/* Result */}
                        <motion.section variants={itemVariants}>
                            <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                                <span className="w-8 h-[2px] bg-accent inline-block"></span>
                                {caseStudy.result.title}
                            </h2>
                            <p className="text-lg text-muted leading-relaxed mb-8">
                                {caseStudy.result.content}
                            </p>
                            
                            {/* Key Stats Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                {caseStudy.result.stats.map((stat, i) => (
                                    <div key={i} className="p-6 bg-accent/5 rounded-2xl border border-accent/10 text-center">
                                        <div className="text-3xl font-bold text-accent mb-1">{stat.value}</div>
                                        <div className="text-sm font-medium text-muted">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.section>
                    </div>
                </motion.div>

                {/* Next Project Navigation */}
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20 pt-10 border-t border-secondary"
                >
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="text-center md:text-left">
                            <p className="text-muted mb-2">{t.caseStudies.nextProject}</p>
                            <h3 className="text-2xl font-bold">{nextCaseStudy.title}</h3>
                        </div>
                        <Link 
                            to={`/case-studies/${nextKey}`}
                            className="group flex items-center gap-4 px-8 py-4 bg-secondary/50 hover:bg-secondary rounded-full transition-all"
                        >
                             <span>{t.caseStudies.readStory}</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </motion.div>

                {/* Global CTA */}
                <ContactCTA />
            </div>
        </main>
    );
};

export default CaseStudyDetail;
