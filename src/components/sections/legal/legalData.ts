export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocument {
  title: string;
  summary: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export const PRIVACY_DOCUMENT: LegalDocument = {
  title: "Privacy Policy",
  summary:
    "How DevEleven handles project inquiries, browser preferences, and personal information when you visit develeven.net.",
  lastUpdated: "December 2026",
  sections: [
    {
      id: "information-we-collect",
      number: "01",
      title: "Information we collect",
      paragraphs: [
        "We collect only the information you choose to share with us directly, such as when you send an email, start a WhatsApp chat, or submit a project brief.",
      ],
      bullets: [
        "Contact details such as your name, email address, and company or project name.",
        "Project context you include in your message, such as scope notes, links, budget range, and target timelines.",
        "Standard server access logs processed by our hosting provider, such as request time, browser type, and approximate region, used solely for reliability and security.",
      ],
    },
    {
      id: "how-we-use-information",
      number: "02",
      title: "How we use your information",
      paragraphs: [
        "We use your information strictly to respond to your inquiry, scope potential work, deliver contracted projects, and maintain security on our site.",
        "We do not sell, rent, or trade your personal information to third parties, and we do not add inquiry contacts to unsolicited marketing lists.",
      ],
    },
    {
      id: "local-storage-and-preferences",
      number: "03",
      title: "Local storage and preferences",
      paragraphs: [
        "This website uses minimal browser local storage only to remember interface preferences you select. We do not use invasive advertising trackers or cross-site tracking cookies.",
      ],
      bullets: [
        "develeven_lang: remembers your selected language preference in the switcher.",
        "dv-currency: remembers whether you prefer USD or BDT estimates on the pricing page.",
      ],
    },
    {
      id: "third-party-services",
      number: "04",
      title: "Third-party services",
      paragraphs: [
        "We rely on standard hosting and email providers to operate this website and communicate with clients. Our site also links to external platforms such as GitHub, LinkedIn, X, Discord, and WhatsApp.",
        "When you follow an external link, that platform's own privacy policy governs how it processes your information.",
      ],
    },
    {
      id: "data-retention-and-security",
      number: "05",
      title: "Data retention and security",
      paragraphs: [
        "We retain project correspondence and client records only as long as necessary to support active engagements, respond to follow-up questions, or satisfy legal and accounting obligations.",
        "We take reasonable technical and organizational steps to keep project communications and shared materials protected from unauthorized access.",
      ],
    },
    {
      id: "your-rights",
      number: "06",
      title: "Your rights",
      paragraphs: [
        "You may request access to, correction of, or deletion of personal information you have shared with us at any time. Just email contact@develeven.net with your request and we will respond promptly.",
      ],
    },
    {
      id: "changes-and-contact",
      number: "07",
      title: "Changes and contact",
      paragraphs: [
        "If we update this Privacy Policy, we will post the revised version on this page and update the date above. For any questions about privacy or data handling, email contact@develeven.net.",
      ],
    },
  ],
};

export const TERMS_DOCUMENT: LegalDocument = {
  title: "Terms of Service",
  summary:
    "Plain-English terms governing your use of develeven.net and how engineering projects with DevEleven are scoped and delivered.",
  lastUpdated: "December 2026",
  sections: [
    {
      id: "using-this-website",
      number: "01",
      title: "Using this website",
      paragraphs: [
        "The content on develeven.net is provided for general information about our studio, services, and representative work. By browsing this site, you agree to use it lawfully and not attempt to disrupt, scrape, or compromise its infrastructure.",
      ],
    },
    {
      id: "proposals-scope-and-pricing",
      number: "02",
      title: "Proposals, scope, and pricing",
      paragraphs: [
        "Prices displayed on our pricing page are starting estimates in USD and BDT for typical project scopes. They do not represent a binding offer or final quote.",
        "Before any build starts, we send a written proposal confirming exact deliverables, milestones, timeline, currency, taxes, and commercial terms. Any scope changes requested after kickoff are reviewed and approved in writing before additional work begins.",
      ],
    },
    {
      id: "intellectual-property",
      number: "03",
      title: "Intellectual property and ownership",
      paragraphs: [
        "Upon completion and final payment under an agreed project proposal, full ownership of custom deliverables, source code, and project-specific assets transfers directly to the client with no vendor lock-in.",
        "DevEleven retains ownership of its studio name, logo, website content, and any pre-existing general-purpose utilities, templates, or open-source libraries used in delivery (licensed appropriately for your project).",
      ],
    },
    {
      id: "client-responsibilities",
      number: "04",
      title: "Client responsibilities",
      paragraphs: [
        "Smooth delivery depends on timely collaboration. Clients are responsible for providing accurate content, required assets, prompt review feedback, and authorized access to any third-party accounts needed for development or deployment.",
        "Clients confirm they hold the necessary rights to share any copy, media, designs, or existing codebases provided to us for a project.",
      ],
    },
    {
      id: "third-party-platforms",
      number: "05",
      title: "Third-party platforms and hosting",
      paragraphs: [
        "Domains, cloud hosting, CMS platforms, payment gateways, APIs, and third-party software licenses remain subject to their respective providers' terms and pricing.",
        "Unless explicitly covered by a written maintenance retainer, DevEleven is not responsible for outages, pricing changes, or policy changes introduced by third-party services.",
      ],
    },
    {
      id: "warranties-and-liability",
      number: "06",
      title: "Warranties and limitation of liability",
      paragraphs: [
        "We build every project with care, clean architecture, and testing practices appropriate to the agreed scope. This website itself is provided on an as-is basis without warranties of uninterrupted availability.",
        "To the extent permitted by applicable law, DevEleven is not liable for indirect or consequential damages arising from use of this website. Liability for contracted services is governed by the applicable written agreement and capped at fees paid under that agreement.",
      ],
    },
    {
      id: "changes-and-contact",
      number: "07",
      title: "Changes and contact",
      paragraphs: [
        "We may revise these Terms of Service from time to time by posting an updated version on this page. Questions about these terms or an upcoming engagement can be sent to contact@develeven.net.",
      ],
    },
  ],
};
