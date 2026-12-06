import type { Metadata } from 'next'
import { InstitutionalPage } from '@/components/institutional/InstitutionalPage'

const copy = {
  en: {
    eyebrow: 'Transparency & accountability',
    title: 'Openness builds lasting trust.',
    description: 'AMYCC believes that trust is earned through clear information, responsible stewardship and honest communication. This page describes the information we intend to make available as it is formally approved for publication.',
    sections: [
      { title: 'Institutional information', description: 'Core organizational information helps members, supporters and partners understand who we are and how we operate.', items: [
        { title: 'Legal identity', description: 'The association’s official name, legal status and registration details should be shared through verified institutional records.' },
        { title: 'Statutes and internal regulations', description: 'Approved governing documents explain the association’s purpose, membership framework and internal decision-making arrangements.' },
        { title: 'Governance information', description: 'Verified information about governing bodies, responsibilities and formal decisions may be published where appropriate.' },
      ] },
      { title: 'Activities and results', description: 'We aim to report on activities and outcomes in a way that is useful, accurate and respectful of participants’ privacy.', items: [
        { title: 'Annual activity reports', description: 'Reports should describe completed activities, objectives, participation and lessons learned for the relevant reporting period.' },
        { title: 'Program and impact updates', description: 'Program updates should distinguish planned activities from completed work and use evidence-based results.' },
        { title: 'Financial reporting', description: 'Financial summaries and approved reports should explain income, expenditure and the use of funds in a clear and responsible manner.' },
      ] },
      { title: 'Responsible publication', description: 'Only accurate, approved and appropriate materials should be made public. Sensitive information must remain protected.', items: [
        { title: 'Approval before publication', description: 'Documents should be reviewed and authorized by the appropriate association representatives before publication.' },
        { title: 'Privacy and safeguarding', description: 'Personal data, beneficiary details, signatures, contact information and confidential records must be removed or protected.' },
        { title: 'Requesting information', description: 'Institutional partners may contact AMYCC to request relevant documents, subject to availability, authorization and applicable privacy requirements.' },
      ] },
    ],
    ctaTitle: 'Need institutional documents?',
    ctaDescription: 'Contact AMYCC to discuss the documents and information relevant to a potential partnership or institutional inquiry.',
    ctaLabel: 'Request information',
  },
  fr: {
    eyebrow: 'Transparence et responsabilité',
    title: 'La transparence construit une confiance durable.',
    description: 'L’AMYCC considère que la confiance repose sur une information claire, une gestion responsable et une communication sincère. Cette page présente les informations destinées à être publiées après validation officielle.',
    sections: [
      { title: 'Informations institutionnelles', description: 'Les informations essentielles permettent aux membres, soutiens et partenaires de comprendre notre identité et notre fonctionnement.', items: [
        { title: 'Identité juridique', description: 'La dénomination officielle, le statut juridique et les informations d’enregistrement doivent être communiqués à partir de documents institutionnels vérifiés.' },
        { title: 'Statuts et règlement intérieur', description: 'Les documents approuvés précisent l’objet de l’association, les modalités d’adhésion et les règles de décision interne.' },
        { title: 'Informations sur la gouvernance', description: 'Les informations vérifiées sur les organes dirigeants, leurs responsabilités et les décisions formelles peuvent être publiées lorsque cela est approprié.' },
      ] },
      { title: 'Activités et résultats', description: 'Nous souhaitons rendre compte des activités et résultats de manière utile, exacte et respectueuse de la vie privée des participants.', items: [
        { title: 'Rapports annuels d’activités', description: 'Les rapports décrivent les activités réalisées, les objectifs, la participation et les enseignements de la période concernée.' },
        { title: 'Programmes et impact', description: 'Les bilans doivent distinguer les activités prévues des réalisations et présenter des résultats fondés sur des éléments vérifiables.' },
        { title: 'Rapports financiers', description: 'Les synthèses et rapports approuvés doivent expliquer clairement les recettes, les dépenses et l’utilisation des fonds.' },
      ] },
      { title: 'Publication responsable', description: 'Seuls les documents exacts, approuvés et appropriés doivent être rendus publics. Les informations sensibles doivent être protégées.', items: [
        { title: 'Validation préalable', description: 'Les documents doivent être examinés et autorisés par les représentants compétents avant leur publication.' },
        { title: 'Vie privée et protection', description: 'Les données personnelles, informations sur les bénéficiaires, signatures, coordonnées et dossiers confidentiels doivent être retirés ou protégés.' },
        { title: 'Demande d’information', description: 'Les partenaires institutionnels peuvent contacter l’AMYCC pour demander des documents pertinents, sous réserve de leur disponibilité, autorisation et des règles applicables.' },
      ] },
    ],
    ctaTitle: 'Besoin de documents institutionnels ?',
    ctaDescription: 'Contactez l’AMYCC pour échanger sur les documents et informations utiles à un partenariat ou à une demande institutionnelle.',
    ctaLabel: 'Demander des informations',
  },
  ar: {
    eyebrow: 'الشفافية والمساءلة',
    title: 'الانفتاح أساس الثقة المستدامة.',
    description: 'تؤمن جمعية AMYCC بأن الثقة تُبنى من خلال وضوح المعلومات والتدبير المسؤول والتواصل الصادق. تعرض هذه الصفحة المعلومات التي تعتزم الجمعية إتاحتها بعد المصادقة الرسمية على نشرها.',
    sections: [
      { title: 'المعلومات المؤسساتية', description: 'تساعد المعلومات التنظيمية الأساسية الأعضاء والداعمين والشركاء على فهم هوية الجمعية وكيفية اشتغالها.', items: [
        { title: 'الهوية القانونية', description: 'يتم تقديم الاسم الرسمي والوضع القانوني ومعلومات التسجيل استناداً إلى الوثائق المؤسساتية التي تم التحقق منها.' },
        { title: 'القانون الأساسي والنظام الداخلي', description: 'توضح الوثائق المصادق عليها أهداف الجمعية وشروط العضوية وآليات اتخاذ القرار الداخلي.' },
        { title: 'معلومات الحكامة', description: 'يمكن نشر المعلومات المؤكدة حول أجهزة التسيير ومسؤولياتها وقراراتها الرسمية متى كان ذلك مناسباً.' },
      ] },
      { title: 'الأنشطة والنتائج', description: 'نسعى إلى تقديم تقارير مفيدة ودقيقة حول الأنشطة والنتائج مع احترام خصوصية المشاركين.', items: [
        { title: 'التقارير السنوية للأنشطة', description: 'تعرض التقارير الأنشطة المنجزة والأهداف والمشاركة والدروس المستفادة خلال الفترة المعنية.' },
        { title: 'البرامج والأثر', description: 'ينبغي أن تميز تحديثات البرامج بين الأنشطة المبرمجة والمنجزة وأن تستند النتائج إلى معطيات قابلة للتحقق.' },
        { title: 'التقارير المالية', description: 'توضح الملخصات والتقارير المصادق عليها المداخيل والمصاريف وكيفية استعمال الموارد بشكل واضح ومسؤول.' },
      ] },
      { title: 'النشر المسؤول', description: 'لا تُنشر إلا المواد الدقيقة والمصادق عليها والملائمة، مع حماية المعلومات الحساسة.', items: [
        { title: 'المصادقة قبل النشر', description: 'تخضع الوثائق للمراجعة والترخيص من ممثلي الجمعية المختصين قبل نشرها.' },
        { title: 'الخصوصية والحماية', description: 'يجب حذف أو حماية المعطيات الشخصية ومعلومات المستفيدين والتوقيعات وبيانات الاتصال والملفات السرية.' },
        { title: 'طلب المعلومات', description: 'يمكن للشركاء المؤسساتيين التواصل مع AMYCC لطلب الوثائق المناسبة، وفق توفرها والترخيص بنشرها ومتطلبات حماية المعطيات.' },
      ] },
    ],
    ctaTitle: 'هل تحتاجون إلى وثائق مؤسساتية؟',
    ctaDescription: 'تواصلوا مع AMYCC لمناقشة الوثائق والمعلومات المناسبة لشراكة محتملة أو استفسار مؤسساتي.',
    ctaLabel: 'طلب المعلومات',
  },
} as const

type Locale = keyof typeof copy

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const lang = (locale in copy ? locale : 'ar') as Locale
  const titles = { en: 'Transparency | AMYCC', fr: 'Transparence | AMYCC', ar: 'الشفافية | AMYCC' }
  const descriptions = {
    en: 'Learn how AMYCC approaches institutional transparency, activity reporting and responsible publication.',
    fr: 'Découvrez l’approche de l’AMYCC en matière de transparence institutionnelle, de rapports d’activités et de publication responsable.',
    ar: 'تعرفوا على نهج AMYCC في الشفافية المؤسساتية والتقارير والنشر المسؤول.',
  }
  return { title: titles[lang], description: descriptions[lang], alternates: { canonical: `/${lang}/transparency` } }
}

export default async function TransparencyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const lang = (locale in copy ? locale : 'ar') as Locale
  return <InstitutionalPage locale={lang} {...copy[lang]} />
}
