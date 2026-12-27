import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Languages, Wrench } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const SectionTitle = ({ icon: Icon, children }) => (
    <h3 className="flex items-center gap-3 text-xl font-bold mb-6">
        <span className="w-9 h-9 rounded-full bg-accent/10 text-accent flex items-center justify-center">
            <Icon className="w-4 h-4" />
        </span>
        {children}
    </h3>
);

const About = () => {
    const { t } = useLanguage();
    const a = t.about;

    return (
        <section id="about" className="container mx-auto px-4 md:px-8 py-24 scroll-mt-24">
            <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16"
            >
                {/* Story + languages */}
                <div>
                    <div className="flex items-center gap-5 mb-8">
                        {/* Monogram until a portrait photo is added */}
                        <div
                            aria-hidden="true"
                            className="w-20 h-20 shrink-0 rounded-2xl bg-gradient-to-br from-accent to-indigo-600 text-white flex items-center justify-center text-2xl font-bold tracking-tight shadow-lg shadow-accent/20"
                        >
                            EÖ
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{a.title}</h2>
                    </div>
                    <div className="space-y-5 text-lg text-muted leading-relaxed">
                        {a.intro.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                    </div>

                    <div className="mt-12">
                        <SectionTitle icon={Languages}>{a.languagesTitle}</SectionTitle>
                        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {a.languages.map((lang) => (
                                <li key={lang.name} className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl border border-secondary bg-secondary/40">
                                    <span className="font-medium">{lang.name}</span>
                                    <span className="text-xs font-semibold text-accent">{lang.level}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Experience timeline */}
                <div>
                    <SectionTitle icon={Briefcase}>{a.experienceTitle}</SectionTitle>
                    <ol className="relative border-l-2 border-primary/10 ml-4 space-y-8">
                        {a.experience.map((job) => (
                            <li key={job.org + job.period} className="pl-8 relative">
                                <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-accent ring-4 ring-background" />
                                <p className="text-sm font-semibold text-accent mb-1">{job.period}</p>
                                <p className="text-lg font-bold leading-snug">
                                    {job.role} <span className="font-medium text-muted">· {job.org}</span>
                                </p>
                                <p className="mt-1 text-muted leading-relaxed">{job.desc}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </motion.div>

            <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16 mt-20"
            >
                {/* Education */}
                <div>
                    <SectionTitle icon={GraduationCap}>{a.educationTitle}</SectionTitle>
                    <ul className="space-y-4">
                        {a.education.map((ed) => (
                            <li key={ed.degree} className="p-5 rounded-2xl border border-secondary bg-secondary/40">
                                <p className="text-sm font-semibold text-accent mb-1">{ed.period}</p>
                                <p className="font-bold leading-snug">{ed.degree}</p>
                                <p className="text-sm text-muted mt-0.5">{ed.school}</p>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Skills */}
                <div>
                    <SectionTitle icon={Wrench}>{a.skillsTitle}</SectionTitle>
                    <div className="space-y-6">
                        {a.skills.map((group) => (
                            <div key={group.label}>
                                <p className="text-sm font-semibold uppercase tracking-wider text-muted mb-3">{group.label}</p>
                                <ul className="flex flex-wrap gap-2">
                                    {group.items.map((item) => (
                                        <li key={item} className="px-3 py-1.5 rounded-full border border-primary/10 bg-background text-sm font-medium">
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
