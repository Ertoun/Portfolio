// Real visuals extracted from the PDF portfolio, attached to each case study.
// `cover` is used on cards and the detail hero; `gallery` renders as a "Process & visuals" strip.
import wezenStudio from '../assets/work/wezen_studio.webp';
import wezenStatus from '../assets/work/wezen_status.webp';
import dsSpecs from '../assets/work/ds_specs.webp';
import dsButtons from '../assets/work/ds_buttons.webp';
import uxdaySummary from '../assets/work/uxday_summary.webp';
import uxdayStats from '../assets/work/uxday_stats.webp';
import uxdayPie from '../assets/work/uxday_pie.webp';
import appsalesForm from '../assets/work/appsales_form.webp';
import appsalesDocs from '../assets/work/appsales_docs.webp';
import btpLanding from '../assets/work/btp_landing.webp';
import btpDash from '../assets/work/btp_dash.webp';
import userflow from '../assets/work/userflow.webp';

export const approachVisual = {
    src: userflow,
    caption: {
        en: 'User-flow map from a research project: one color per persona, touchpoints and new ideas layered on the existing journey.',
        fr: "Cartographie de parcours issue d'un projet de recherche : une couleur par persona, points de contact et nouvelles idées superposés au parcours existant.",
    },
};

export const caseStudyMedia = {
    results: {
        cover: wezenStudio,
        gallery: [
            { src: wezenStudio, caption: { en: 'Wezen Translation Studio, the platform interface used by the largest number of users.', fr: "Wezen Translation Studio, l'interface de la plateforme utilisée par le plus grand nombre." } },
        ],
    },
    leadership: {
        cover: dsSpecs,
        gallery: [
            { src: dsSpecs, caption: { en: 'UI specs: spacing, sizing and behaviour documented for the developers.', fr: 'Specs UI : espacements, tailles et comportements documentés pour les développeurs.' } },
            { src: dsButtons, caption: { en: 'Design system components: every button state, refreshed on top of Angular Material.', fr: "Composants du design system : tous les états de boutons, modernisés sur la base d'Angular Material." } },
            { src: wezenStatus, caption: { en: 'Modernised interfaces: platform status and empty states.', fr: 'Interfaces modernisées : statut de la plateforme et états vides.' } },
            { src: uxdaySummary, caption: { en: 'UX Day: a day dedicated to UX tickets, presented to the whole team.', fr: "UX Day : une journée dédiée aux tickets UX, présentée à toute l'équipe." } },
            { src: uxdayStats, caption: { en: 'UX Day dashboard: ~8 months of practice, 11 reporters, 22 design pages on Figma.', fr: 'Dashboard UX Day : ~8 mois de pratique, 11 contributeurs, 22 pages de design sur Figma.' } },
            { src: uxdayPie, caption: { en: '137+ UX tickets, split by type: user flows, layout, accessibility, research.', fr: '137+ tickets UX, répartis par type : parcours, mise en page, accessibilité, recherche.' } },
        ],
    },
    scale: {
        cover: appsalesForm,
        gallery: [
            { src: appsalesForm, caption: { en: 'The 100+ field client form, restructured around the agent\'s conversation, with a notes sidebar.', fr: "Le formulaire client de 100+ champs, restructuré selon la conversation de l'agent, avec une barre de notes." } },
            { src: appsalesDocs, caption: { en: 'Back office: a checklist tracking mandatory and optional documents before a property goes on sale.', fr: 'Back-office : une checklist des documents obligatoires et facultatifs avant la mise en vente.' } },
        ],
    },
    product: {
        cover: btpLanding,
        gallery: [
            { src: btpLanding, caption: { en: 'Landing page: the promise in one screen, with project space, smart tags and on-the-go access.', fr: "Landing page : la promesse en un écran, avec espace projet, tags intelligents et accès en mobilité." } },
            { src: btpDash, caption: { en: 'Project dashboard: files, upload and a logbook of every action.', fr: 'Tableau de bord projet : fichiers, import et carnet de bord de chaque action.' } },
        ],
    },
};
