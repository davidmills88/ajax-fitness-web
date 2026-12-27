/**
 * Written by the legal workspace on 12/27/2026 after reviewing what this
 * site actually uses (Vercel Analytics, Gym Lead Machine forms, the Wellyx
 * checkout link, the Google Map on /contact). Tell legal before adding any
 * other tracker: the cookie and sharing sections would have to change.
 */
export type PrivacyBlock = { heading?: string; paragraphs?: string[]; list?: string[] };

export function privacyPolicy(email: string): PrivacyBlock[] {
  return [
    {
      paragraphs: [
        "Last updated: December 2026",
        "This policy explains what information Ajax Fitness (100 Obermeyer Place LLC, “Ajax Fitness,” “we,” “us”) collects through this website, how we use it, and the choices you have. It covers this website. When you buy a membership or use one of the services named below, that company’s own terms and privacy policy also apply.",
      ],
    },
    {
      heading: "What we collect",
      list: [
        "Information you give us. When you fill in a contact, tour, personal-training or cancellation form, we collect what you enter: usually your name, email address, phone number, what you’re interested in, and your message.",
        "Purchases. Memberships and passes are bought on the secure checkout page of our membership provider, Wellyx. Wellyx collects your payment and billing details. We do not see or store your full card number.",
        "Site usage. We use Vercel Web Analytics to count visits. It does not use cookies and does not identify you. It records things like the page viewed, the site that referred you, browser and device type, and country.",
        "Map. Our contact page shows an embedded Google Map. When it loads, Google may collect information under its own privacy policy.",
      ],
    },
    {
      heading: "How we use it",
      list: [
        "to reply to you, book tours and consultations, and set up and manage your membership;",
        "to send you information about Ajax Fitness that you asked for or that relates to your membership (you can opt out at any time);",
        "to run and improve our website and services;",
        "to meet our legal obligations and to protect our members, staff and business.",
      ],
    },
    {
      heading: "Who we share it with",
      paragraphs: [
        "We do not sell or rent your personal information, and we do not share it with others for their advertising. We share it only with:",
      ],
      list: [
        "service providers that run parts of our business for us: currently Gym Lead Machine (our customer and messaging system, which receives website form submissions), Wellyx (memberships, bookings and payments) and Vercel (website hosting and analytics). They may use it only to provide their services to us;",
        "authorities or others when the law requires it, or when needed to protect someone’s safety or our rights;",
        "a buyer or successor if our business is sold or reorganized.",
      ],
    },
    {
      heading: "Emails and texts",
      paragraphs: [
        "If you give us your email address or phone number, we may contact you about your enquiry, bookings or membership. We send marketing texts only if you have agreed to receive them. Message and data rates may apply. Reply STOP to any text to stop texts, or use the unsubscribe link in any email. Opting out of marketing does not stop messages about your account or bookings.",
      ],
    },
    {
      heading: "Cookies",
      paragraphs: [
        "This website does not use advertising or tracking cookies of its own. The embedded forms (Gym Lead Machine), the Wellyx checkout and Google Maps are run by those companies and may set their own cookies. You can block or delete cookies in your browser settings.",
      ],
    },
    {
      heading: "How long we keep it",
      paragraphs: [
        "We keep enquiry details for as long as they are useful for following up. We keep member details while you are a member and afterwards for as long as we need them for our records, taxes and legal obligations. After that we delete the information or remove anything that identifies you.",
      ],
    },
    {
      heading: "Security",
      paragraphs: [
        "We use reasonable safeguards and reputable providers to protect your information. No website or email system is completely secure.",
      ],
    },
    {
      heading: "Your choices",
      paragraphs: [
        `You can ask us to show you, correct or delete the personal information we hold about you, or to stop contacting you. Email us at ${email}. We may need to confirm who you are, and we may keep some information where the law requires it.`,
      ],
    },
    {
      heading: "Children",
      paragraphs: [
        "This website is not intended for children under 13, and we do not knowingly collect their information. If you think a child has given us information, contact us and we will delete it.",
      ],
    },
    {
      heading: "Links to other sites",
      paragraphs: [
        "Our site links to other sites, such as social media and maps. We are not responsible for their privacy practices.",
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: [
        "We may update this policy from time to time. We will post the new version on this page with a new “last updated” date.",
      ],
    },
    {
      heading: "Contact us",
      paragraphs: [
        "Ajax Fitness, 100 Obermeyer Place, Unit 105, Aspen, CO 81611",
        email,
      ],
    },
  ];
}
