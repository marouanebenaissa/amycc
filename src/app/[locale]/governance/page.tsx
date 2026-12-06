import type { Metadata } from 'next'
import { InstitutionalPage } from '@/components/institutional/InstitutionalPage'

const copy = {
  en: {
    eyebrow: 'Governance & accountability',
    title: 'Responsible governance. Shared purpose.',
    description: 'AMYCC is committed to responsible, participatory and transparent governance. This page explains the governance principles and organizational responsibilities that guide our work.',
    sections: [
      { title: 'How the association is governed', description: 'The association’s governance is grounded in its statutes, applicable Moroccan law and the decisions of its duly convened governing bodies.', items: [
        { title: 'General Assembly', description: 'The General Assembly is the association’s member-governance forum. Its responsibilities and decision-making powers are defined by the statutes and applicable rules.' },
        { title: 'Elected governing body', description: 'The association is led by the governing body appointed in accordance with its statutes. Names and mandates should be published only after formal verification.' },
        { title: 'Operational teams and committees', description: 'Teams and committees support the delivery of programs, cultural activities, volunteering and community initiatives under approved responsibilities.' },
      ] },
      { title: 'Our governance commitments', description: 'We aim to make decisions fairly, manage resources responsibly and remain accountable to members, participants and partners.', items: [
        { title: 'Integrity and conflicts of interest', description: 'Decisions should be made in the association’s interests, with potential conflicts disclosed and managed through documented procedures.' },
        { title: 'Financial oversight', description: 'Budgets, expenditure approvals, supporting documents and financial reporting should follow the association’s approved internal procedures.' },
        { title: 'Participation and accountability', description: 'Members should have access to the information and formal processes provided for in the statutes and internal regulations.' },
      ] },
      { title: 'Policies and safeguards', description: 'The association is progressively formalizing the policies that support safe, ethical and effective operations.', items: [
        { title: 'Internal regulations', description: 'Clarify roles, responsibilities, decision-making processes and the practical application of the statutes.' },
        { title: 'Safeguarding and inclusion', description: 'Set clear expectations for respectful participation, non-discrimination and appropriate safeguards, especially when activities involve minors or vulnerable people.' },
        { title: 'Data protection', description: 'Personal information should be collected and handled only for defined purposes, with appropriate access controls and retention practices.' },
      ] },
    ],
    ctaTitle: 'Questions about our governance?',
    ctaDescription: 'Contact the association for institutional information or to discuss governance and accountability matters.',
    ctaLabel: 'Contact AMYCC',
  },
  fr: {
    eyebrow: 'Gouvernance et responsabilité',
    title: 'Une gouvernance responsable, un objectif commun.',
    description: 'L’AMYCC s’engage en faveur d’une gouvernance responsable, participative et transparente. Cette page présente les principes et responsabilités qui encadrent son action.',
    sections: [
      { title: 'Organisation de la gouvernance', description: 'La gouvernance de l’association repose sur ses statuts, le droit marocain applicable et les décisions de ses organes régulièrement constitués.', items: [
        { title: 'Assemblée générale', description: 'L’Assemblée générale constitue l’instance de participation des membres. Ses compétences et ses modalités de décision sont définies par les statuts et les règles applicables.' },
        { title: 'Organe dirigeant élu', description: 'L’association est dirigée par l’organe désigné conformément à ses statuts. Les noms et mandats ne doivent être publiés qu’après vérification officielle.' },
        { title: 'Équipes opérationnelles et commissions', description: 'Les équipes et commissions contribuent aux programmes, activités culturelles, actions bénévoles et initiatives communautaires selon des responsabilités approuvées.' },
      ] },
      { title: 'Nos engagements', description: 'Nous souhaitons prendre des décisions équitables, gérer les ressources avec rigueur et rendre compte aux membres, participants et partenaires.', items: [
        { title: 'Intégrité et conflits d’intérêts', description: 'Les décisions doivent servir l’intérêt de l’association. Les conflits potentiels doivent être déclarés et gérés selon des procédures documentées.' },
        { title: 'Contrôle financier', description: 'Les budgets, validations de dépenses, pièces justificatives et rapports financiers doivent respecter les procédures internes approuvées.' },
        { title: 'Participation et redevabilité', description: 'Les membres doivent pouvoir accéder aux informations et procédures prévues par les statuts et le règlement intérieur.' },
      ] },
      { title: 'Politiques et garanties', description: 'L’association formalise progressivement les politiques nécessaires à un fonctionnement sûr, éthique et efficace.', items: [
        { title: 'Règlement intérieur', description: 'Précise les rôles, responsabilités, processus de décision et modalités pratiques d’application des statuts.' },
        { title: 'Protection et inclusion', description: 'Définit les règles de respect, de non-discrimination et de protection, notamment lorsque les activités concernent des mineurs ou des personnes vulnérables.' },
        { title: 'Protection des données', description: 'Les données personnelles doivent être collectées pour des finalités définies et traitées avec des accès et durées de conservation appropriés.' },
      ] },
    ],
    ctaTitle: 'Une question sur notre gouvernance ?',
    ctaDescription: 'Contactez l’association pour obtenir des informations institutionnelles ou échanger sur la gouvernance et la responsabilité.',
    ctaLabel: 'Contacter l’AMYCC',
  },
  ar: {
    eyebrow: 'الحكامة والمسؤولية',
    title: 'حكامة مسؤولة وهدف مشترك.',
    description: 'تلتزم جمعية روح الفنون والثقافة بمبادئ الحكامة المسؤولة والتشاركية والشفافية. تعرض هذه الصفحة المبادئ والمسؤوليات التنظيمية التي تؤطر عمل الجمعية.',
    sections: [
      { title: 'كيف تُدار الجمعية؟', description: 'تستند حكامة الجمعية إلى قانونها الأساسي والتشريعات المغربية المعمول بها وقرارات أجهزتها المنعقدة وفق المساطر القانونية.', items: [
        { title: 'الجمع العام', description: 'يشكل الجمع العام إطار مشاركة الأعضاء في حكامة الجمعية، وتحدد صلاحياته واختصاصاته وفق القانون الأساسي والقواعد المعمول بها.' },
        { title: 'الجهاز المسير المنتخب', description: 'تُسير الجمعية الهيئة التي يتم تعيينها وفق مقتضيات قانونها الأساسي. ولا تُنشر الأسماء والولايات إلا بعد التحقق الرسمي منها.' },
        { title: 'الفرق واللجان التنفيذية', description: 'تساهم الفرق واللجان في تنفيذ البرامج والأنشطة الثقافية والتطوعية والمبادرات المجتمعية وفق مسؤوليات معتمدة.' },
      ] },
      { title: 'التزاماتنا في الحكامة', description: 'نسعى إلى اتخاذ قرارات منصفة وتدبير الموارد بمسؤولية وتعزيز المساءلة تجاه الأعضاء والمشاركين والشركاء.', items: [
        { title: 'النزاهة وتضارب المصالح', description: 'ينبغي أن تخدم القرارات مصلحة الجمعية، مع التصريح بحالات تضارب المصالح المحتملة ومعالجتها وفق إجراءات موثقة.' },
        { title: 'الرقابة المالية', description: 'تخضع الميزانيات والمصادقة على النفقات والوثائق المثبتة والتقارير المالية للمساطر الداخلية المعتمدة.' },
        { title: 'المشاركة والمساءلة', description: 'يستفيد الأعضاء من المعلومات والمساطر الرسمية المنصوص عليها في القانون الأساسي والنظام الداخلي.' },
      ] },
      { title: 'السياسات والضمانات', description: 'تعمل الجمعية تدريجياً على إرساء السياسات اللازمة لتدبير آمن وأخلاقي وفعال.', items: [
        { title: 'النظام الداخلي', description: 'يوضح الأدوار والمسؤوليات وآليات اتخاذ القرار وكيفيات تطبيق القانون الأساسي.' },
        { title: 'الحماية والإدماج', description: 'يحدد قواعد الاحترام وعدم التمييز والحماية، خصوصاً عندما تشمل الأنشطة قاصرين أو أشخاصاً في وضعية هشاشة.' },
        { title: 'حماية المعطيات', description: 'تُجمع المعطيات الشخصية لأغراض محددة وتُعالج وفق ضوابط مناسبة للولوج والاحتفاظ بها.' },
      ] },
    ],
    ctaTitle: 'هل لديكم استفسار حول حكامة الجمعية؟',
    ctaDescription: 'تواصلوا مع الجمعية للحصول على معلومات مؤسساتية أو لمناقشة قضايا الحكامة والمسؤولية.',
    ctaLabel: 'تواصل مع AMYCC',
  },
} as const

type Locale = keyof typeof copy

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const lang = (locale in copy ? locale : 'ar') as Locale
  const titles = { en: 'Governance | AMYCC', fr: 'Gouvernance | AMYCC', ar: 'حكامة الجمعية | AMYCC' }
  const descriptions = {
    en: 'Discover AMYCC’s governance principles, accountability commitments and organizational responsibilities.',
    fr: 'Découvrez les principes de gouvernance, les engagements de responsabilité et l’organisation de l’AMYCC.',
    ar: 'تعرفوا على مبادئ الحكامة والمسؤولية والهيكلة التنظيمية لجمعية AMYCC.',
  }
  return { title: titles[lang], description: descriptions[lang], alternates: { canonical: `/${lang}/governance` } }
}

export default async function GovernancePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const lang = (locale in copy ? locale : 'ar') as Locale
  return <InstitutionalPage locale={lang} {...copy[lang]} />
}
