/**
 * Legal page copy.
 *
 * NOTE FOR REVIEW — these are plain-language drafts written to be accurate about
 * how the site actually works and to make no regulatory, advisory or performance
 * claim. They are not legal advice and have not been reviewed by counsel. Have a
 * lawyer review them before launch, particularly the governing-law clause and
 * anything touching SEBI's perimeter.
 */
import { site } from './site';

export type LegalSection = { heading: string; paragraphs: string[] };
export type LegalDoc = { title: string; intro: string; sections: LegalSection[] };

export const privacy: LegalDoc = {
  title: 'Privacy Policy',
  intro: `This policy explains what information ${site.name} collects through this website, why we collect it, and what we do with it.`,
  sections: [
    {
      heading: 'What we collect',
      paragraphs: [
        'We collect only what you choose to send us through the enquiry form on this site: your name, your email address, your company name if you provide one, the type of work you are interested in, and the description of the system you want built.',
        'This website does not use advertising cookies, tracking pixels or third-party analytics. Your selections in the feature library are held in your browser for the length of your visit and are never transmitted anywhere unless you submit the enquiry form.',
      ],
    },
    {
      heading: 'How we use it',
      paragraphs: [
        'We use the information you send us solely to respond to your enquiry and to discuss the work you are asking about. We do not sell, rent or share it with third parties for marketing, and we do not add you to a mailing list.',
      ],
    },
    {
      heading: 'How it reaches us',
      paragraphs: [
        'Enquiry form submissions are delivered to our email inbox through a third-party form-delivery service. That service processes the message in transit in order to deliver it. It does not use the content for its own purposes.',
      ],
    },
    {
      heading: 'How long we keep it',
      paragraphs: [
        'We keep enquiry correspondence for as long as needed to respond to you and, where an engagement follows, for as long as our business records require. You can ask us to delete your enquiry at any time.',
      ],
    },
    {
      heading: 'Your choices',
      paragraphs: [
        `You can ask us what information we hold about you, ask us to correct it, or ask us to delete it. Write to ${site.email} and we will action the request.`,
      ],
    },
    {
      heading: 'Changes',
      paragraphs: [
        'If this policy changes we will update this page. Material changes will be reflected in the date shown below.',
      ],
    },
  ],
};

export const terms: LegalDoc = {
  title: 'Terms of Use',
  intro: `These terms govern your use of this website. They do not govern any engagement between you and ${site.name} — that is covered by a separate written agreement.`,
  sections: [
    {
      heading: 'About this website',
      paragraphs: [
        `This website describes software development services offered by ${site.name}. It is informational. Nothing on it is an offer to sell a security, a financial product, a trading algorithm, or a strategy, and nothing on it constitutes investment, financial, legal or tax advice.`,
        'Descriptions of our capabilities are general. The scope, cost and timeline of any actual work are agreed in writing before that work begins.',
      ],
    },
    {
      heading: 'No reliance',
      paragraphs: [
        'The content on this site is provided as-is and without warranty of any kind. We make no representation that the information is complete, current or suitable for your circumstances. You should not act on anything here without taking your own advice.',
      ],
    },
    {
      heading: 'Illustrations',
      paragraphs: [
        'Any diagram, outline or visual on this site is illustrative and conceptual. It does not depict real trading activity, real positions, real results or real data, and it is not a representation of past or expected performance.',
      ],
    },
    {
      heading: 'Intellectual property',
      paragraphs: [
        `The design, text and graphics of this website belong to ${site.name}. You may view and share them, but you may not reproduce them commercially without permission.`,
        'Work we produce under a client engagement is governed by that engagement, not by these terms.',
      ],
    },
    {
      heading: 'Liability',
      paragraphs: [
        `To the extent permitted by law, ${site.name} is not liable for any loss arising from your use of, or reliance on, this website.`,
      ],
    },
    {
      heading: 'Governing law',
      paragraphs: [
        'These terms are governed by the laws of India, and the courts of India have exclusive jurisdiction over any dispute arising from them.',
      ],
    },
  ],
};

export const disclaimer: LegalDoc = {
  title: 'Risk Disclaimer',
  intro: `Please read this carefully. It sets out what ${site.name} does, what it does not do, and the risks involved in automated trading.`,
  sections: [
    {
      heading: 'What we are',
      paragraphs: [
        `${site.name} is a software development business. We write, deploy and maintain computer programs that execute trading logic supplied by our clients. We are engaged as contractors to build software to a specification.`,
      ],
    },
    {
      heading: 'What we are not',
      paragraphs: [
        'We are not an investment adviser, research analyst, portfolio manager, broker or distributor of financial products, and we are not registered as any of those.',
        'We do not provide investment advice, recommendations, research, trading tips or signals. We do not tell clients what to trade, when to trade it, or at what size.',
        'We do not sell, licence, distribute or subscribe out ready-made trading algorithms or strategies. Every system we build is built to a client’s own specification, is owned by that client, and runs under that client’s control in that client’s own broker account.',
      ],
    },
    {
      heading: 'Your responsibility',
      paragraphs: [
        'The trading logic in any system we build is yours. The decision to trade it, the capital committed to it, and the results of doing so are yours.',
        'You are responsible for ensuring that your trading activity complies with all applicable law, regulation, exchange rules and the terms of your broker, including any rules governing algorithmic or automated order entry. You are responsible for obtaining any approval your broker or exchange requires before running an automated system.',
      ],
    },
    {
      heading: 'Risk warning',
      paragraphs: [
        'Trading and investing in financial markets carries substantial risk, including the total loss of the capital committed. Derivatives, including options, can lose value rapidly and can produce losses exceeding the amount initially committed.',
        'Automated systems carry additional risk beyond market risk. Software can contain defects. Servers, networks and broker interfaces can fail, disconnect or behave unexpectedly. Orders can be delayed, rejected, partially filled or duplicated. Market conditions can move faster than a system can respond. No system can be guaranteed to operate without interruption or error.',
        'We make no representation or warranty as to the profitability, performance or suitability of any system we build, and we give no assurance of any outcome.',
      ],
    },
    {
      heading: 'Questions',
      paragraphs: [
        `If anything here is unclear, write to ${site.email} before engaging us.`,
      ],
    },
  ],
};
