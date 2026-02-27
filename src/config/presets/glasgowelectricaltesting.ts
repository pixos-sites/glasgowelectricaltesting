import type { BusinessPreset } from "../template.types";

export const glasgowelectricaltestingPreset: BusinessPreset = {
  id: "glasgowelectricaltesting",
  brand: {
    companyName: "Glasgow Electrical Testing",
    shortName: "GET",
    fontHeading: "'Montserrat', sans-serif",
    fontBody: "'Open Sans', sans-serif",
    accent: "#EA580C",
    accentHover: "#C2410C",
    accentSoft: "#FFF7ED",
    accentInk: "#7C2D12",
    accentOnAccent: "#FFFFFF",
    heroOverlayStart: "rgba(40, 15, 5, 0.92)",
    heroOverlayMid: "rgba(40, 15, 5, 0.66)",
    heroOverlayEnd: "rgba(40, 15, 5, 0.32)",
    mobileNavLabel: "Glasgow Electrical",
    useBsLogo: false,
    logoImage: "/images/glasgowelectricaltesting/logo.png",
  },
  contact: {
    phoneDisplay: "07476 998420",
    phoneHref: "tel:07476998420",
    email: "info@glasgowelectricaltesting.com",
    emailHref: "mailto:info@glasgowelectricaltesting.com",
    location: "Glasgow, Scotland",
    serviceAreaLine: "Covering Glasgow & across Scotland",
    // PLACEHOLDER: Opening hours not confirmed — update before launch.
    openingHours: "Mon–Fri 8am–6pm",
  },
  nav: {
    links: [
      { label: "Services", href: "#services" },
      { label: "Why Us", href: "#why-us" },
      { label: "Reviews", href: "#testimonials" },
      { label: "Contact", href: "#contact" },
    ],
    desktopCtaLabel: "Get a Free Quote",
    mobileCallLabel: "Call Us",
    mobileCtaLabel: "Free Quote",
  },
  hero: {
    badge: "Fully Certified · 20+ Years Experience · Family-Run",
    titleLine1: "Glasgow's Trusted",
    titleLine2: "Electrical Testing Specialists",
    description:
      "Family-run electricians serving Glasgow and across Scotland. Electrical testing certificates, installations and maintenance for homeowners, landlords and businesses — done properly, every time.",
    primaryCtaLabel: "Get a Free Quote",
    primaryCtaHref: "#contact",
    secondaryCtaLabel: "Our Services",
    secondaryCtaHref: "#services",
    callLabel: "Call us for a same-day response",
    ratingLabel: "Over 80% of our work comes from returning clients",
    backgroundImage: "/images/glasgowelectricaltesting/male-electrician-works-switchboard-using-electrical-connection-cable.jpg",
    backgroundAlt: "Electrician working on switchboard electrical connections",
  },
  trustBar: [
    { icon: "award", value: "20+", label: "Years Experience" },
    { icon: "shield", value: "Fully", label: "Certified & Insured" },
    { icon: "users", value: "Family", label: "Run Business" },
    { icon: "map-pin", value: "Glasgow", label: "& All Scotland" },
  ],
  services: {
    badge: "What We Do",
    title: "Electrical Testing & Installations, Done Right",
    description:
      "From legally-required EICRs for landlords to full commercial electrical inspections — fully certified, fully insured, and trusted by homeowners and businesses across Scotland.",
    enquireLabel: "Enquire about this service",
    items: [
      {
        title: "Domestic EICR",
        description:
          "A thorough inspection and test of your home's fixed wiring — covering sockets, switches, lighting, consumer units and all hidden wiring. Scottish landlords are legally required to carry out an EICR every 5 years. Reports from £120.",
        image: "/images/glasgowelectricaltesting/electrician-check-voltage-electrical-fuse-box.jpg",
        features: ["Legally required for landlords", "From £120", "Full written report"],
      },
      {
        title: "Commercial EICR",
        description:
          "Detailed inspection and testing of your business premises' electrical systems. Covers fixed wiring, distribution boards, sockets, lighting and all commercial installations — keeping you legally compliant under the Electricity at Work Regulations 1989.",
        image: "/images/glasgowelectricaltesting/electrical-technician-working-switchboard-with-fuses-uses-tablet.jpg",
        features: ["Legal compliance", "Distribution board testing", "Full certification"],
      },
      {
        title: "Industrial EICR",
        description:
          "Comprehensive inspection of industrial premises including factories, warehouses and plants. Goes beyond domestic and commercial checks — covering heavier machinery, complex systems and higher electrical demands. HSE-compliant reporting.",
        image: "/images/glasgowelectricaltesting/man-electrical-technician-working-switchboard-with-fuses-installation-connection-electrical-equipment-close-up.jpg",
        features: ["HSE compliant", "Heavy machinery covered", "Industrial-grade inspection"],
      },
      {
        // PLACEHOLDER: Confirm this service is offered — not explicitly listed on website.
        title: "Electrical Installations",
        description:
          "New electrical installations for domestic and commercial properties. From rewiring and consumer unit upgrades to new circuits and sockets — carried out to BS 7671 standards by our fully certified team.",
        image: "/images/glasgowelectricaltesting/electrician-is-using-digital-meter-measure-voltage-power-outlet.jpg",
        features: ["BS 7671 standards", "Fully certified", "Certification provided"],
      },
      {
        // PLACEHOLDER: Confirm this service is offered — not explicitly listed on website.
        title: "Electrical Repairs & Maintenance",
        description:
          "Fault finding, electrical repairs and ongoing maintenance for homes and businesses. Quick response, reliable work, and clear pricing with no hidden charges.",
        image: "/images/glasgowelectricaltesting/electrician-wall-socket-with-electronic-multimeter-wire-multimeter-hands-close-up.jpg",
        features: ["Fault finding", "Quick response", "Clear pricing"],
      },
      {
        // PLACEHOLDER: Confirm this service is offered — not explicitly listed on website.
        title: "Consumer Unit Replacement",
        description:
          "Upgrade your fuse box to a modern consumer unit with RCD protection. Improves safety, meets current regulations and is required on many older properties before an EICR can pass.",
        image: "/images/glasgowelectricaltesting/service-maintenance-worker-repairing.jpg",
        features: ["RCD protection", "Meets current regs", "Fully certified"],
      },
    ],
  },
  process: {
    badge: "How It Works",
    title: "Straightforward from First Call to Completed Report",
    description:
      "No fuss, no hidden costs. Just professional electrical testing and installation work carried out properly by our fully certified team.",
    steps: [
      {
        icon: "message-square",
        step: "1",
        title: "Call or Enquire",
        description:
          "Contact us to describe the work you need. We'll confirm availability and arrange a convenient time to visit.",
      },
      {
        icon: "clipboard-list",
        step: "2",
        title: "Clear Quote",
        description:
          "You'll receive a straight price before we start — no hidden charges, no surprises.",
      },
      {
        icon: "hard-hat",
        step: "3",
        title: "Work Carried Out",
        description:
          "Our fully certified engineers carry out the inspection or installation professionally and efficiently.",
      },
      {
        icon: "check-circle",
        step: "4",
        title: "Certified & Documented",
        description:
          "You receive your EICR certificate or installation documentation on completion. Landlords get everything they need for compliance.",
      },
    ],
  },
  portfolio: {
    // PLACEHOLDER: Portfolio items are demo examples — replace with real project details before launch.
    badge: "Recent Work",
    title: "Electrical Testing & Installation Projects",
    description:
      "A selection of recent EICR inspections and electrical work carried out across Glasgow and Scotland for domestic, commercial and industrial clients.",
    categories: ["All", "Domestic EICR", "Commercial EICR", "Industrial", "Installations"],
    items: [
      {
        id: 1,
        // PLACEHOLDER: Demo portfolio item.
        title: "Domestic EICR — Landlord Certificate",
        location: "Glasgow West End",
        description: "Full domestic EICR for private landlord ahead of new tenancy. Report completed and certificate issued same day.",
        image: "/images/glasgowelectricaltesting/man-electrical-technician-working-switchboard-with-fuses.jpg",
        category: "Domestic EICR",
      },
      {
        id: 2,
        // PLACEHOLDER: Demo portfolio item.
        title: "Commercial EICR — Office Premises",
        location: "Glasgow City Centre",
        description: "Full commercial EICR inspection of 3-floor office building. All systems tested and compliance certificate issued.",
        image: "/images/glasgowelectricaltesting/male-electrician-overalls-focused-work-switchboard-with-fuses-using-tablet.jpg",
        category: "Commercial EICR",
      },
      {
        id: 3,
        // PLACEHOLDER: Demo portfolio item.
        title: "Industrial EICR — Warehouse Facility",
        location: "Clydebank",
        description: "Industrial electrical inspection covering heavy machinery connections, distribution boards and all fixed wiring across a large warehouse site.",
        image: "/images/glasgowelectricaltesting/inspector-checks-actual-output-voltage-level-inverter.jpg",
        category: "Industrial",
      },
      {
        id: 4,
        // PLACEHOLDER: Demo portfolio item.
        title: "Consumer Unit Replacement",
        location: "Bearsden, Glasgow",
        description: "Old fuse board replaced with modern consumer unit with full RCD protection. EICR carried out post-installation.",
        image: "/images/glasgowelectricaltesting/male-electrician-works-switchboard-using-electrical-connection-cable.jpg",
        category: "Installations",
      },
      {
        id: 5,
        // PLACEHOLDER: Demo portfolio item.
        title: "Domestic EICR — HMO Property",
        location: "Partick, Glasgow",
        description: "EICR inspection for 6-bedroom HMO property. Full report and remedial works completed to meet HMO licensing requirements.",
        image: "/images/glasgowelectricaltesting/yellow-voltage-indicator-blue-background-free-space-testing-verification-electrical-networks.jpg",
        category: "Domestic EICR",
      },
      {
        id: 6,
        // PLACEHOLDER: Demo portfolio item.
        title: "Commercial EICR — Retail Unit",
        location: "Glasgow Southside",
        description: "Periodic inspection and testing of retail premises. Distribution board, emergency lighting and all circuits tested and certified.",
        image: "/images/glasgowelectricaltesting/electrical-technician-working-switchboard-with-fuses-uses-tablet.jpg",
        category: "Commercial EICR",
      },
    ],
  },
  whyChooseUs: {
    badge: "Why Choose Us",
    title: "The Electrical Testing Team Glasgow Trusts",
    description:
      "Certified, experienced, and trusted — over 80% of our business comes from returning clients because we do the job properly, every single time.",
    items: [
      {
        icon: "shield",
        title: "Certified & Qualified Electricians",
        description:
          "Every inspection and installation is carried out by our fully certified engineers — fully qualified, fully insured, and working to the highest standards.",
      },
      {
        icon: "award",
        title: "20+ Years of Experience",
        description:
          "Two decades of electrical testing and installation experience across domestic, commercial and industrial properties throughout Scotland.",
      },
      {
        icon: "users",
        title: "Family-Run Business",
        description:
          "A family business that takes pride in every job. You deal with the same trusted team from first call to final certification.",
      },
      {
        icon: "check-circle",
        title: "80% Repeat Business",
        description:
          "Over 80% of our work comes from returning clients and referrals — a straightforward measure of the service and quality we deliver.",
      },
      {
        icon: "pound-sterling",
        title: "Clear, Honest Pricing",
        description:
          "Domestic EICRs from £120. No hidden charges, no surprises. You get a straight price before we start.",
      },
      {
        icon: "clipboard-list",
        title: "Full Documentation",
        description:
          "Every job comes with complete certification and documentation. Landlords get everything they need for legal compliance, issued on the day.",
      },
    ],
  },
  testimonials: {
    badge: "Reviews",
    title: "What Our Clients Say",
    description:
      // PLACEHOLDER: Real testimonials to be sourced from client before launch.
      "Trusted by homeowners, landlords and businesses across Glasgow and Scotland. Here's the kind of feedback we receive.",
    averageRatingValue: "5.0 / 5",
    averageRatingText: "Google Reviews",
    items: [
      {
        // PLACEHOLDER: Demo testimonial — replace with real Google/Checkatrade reviews.
        name: "Margaret F.",
        location: "Glasgow West End",
        project: "Domestic EICR",
        rating: 5,
        text: "Very professional and thorough. The EICR was carried out quickly and the certificate was issued the same day. Excellent communication throughout. Would use again and would recommend.",
      },
      {
        // PLACEHOLDER: Demo testimonial — replace with real Google/Checkatrade reviews.
        name: "David H.",
        location: "Glasgow City Centre",
        project: "Commercial EICR",
        rating: 5,
        text: "Used Glasgow Electrical Testing for our office premises. Great service — clear quote upfront, arrived on time, and the report was comprehensive. Very easy to deal with.",
      },
      {
        // PLACEHOLDER: Demo testimonial — replace with real Google/Checkatrade reviews.
        name: "Linda K.",
        location: "Bearsden",
        project: "Landlord EICR Certificate",
        rating: 5,
        text: "I've used them three times now for my rental properties. Always reliable, always professional, and the documentation is exactly what my tenants and local council need. Highly recommend.",
      },
      {
        // PLACEHOLDER: Demo testimonial — replace with real Google/Checkatrade reviews.
        name: "James O.",
        location: "Clydebank",
        project: "Industrial EICR",
        rating: 5,
        text: "Thorough and professional. Our warehouse inspection was handled efficiently and the report was detailed and clear. Exactly what we needed for our insurance and HSE requirements.",
      },
    ],
  },
  contactForm: {
    badge: "Get in Touch",
    title: "Request a Quote or Book an Inspection",
    description:
      "Call us on 07476 998420 or fill in the form and we'll get back to you the same day. Domestic EICRs from £120.",
    introTitle: "Based in Glasgow, Covering All of Scotland",
    introDescription:
      "Certified electricians. Fully insured. Clear pricing on every job.",
    submitLabel: "Send Enquiry",
    successTitle: "Enquiry Received",
    successBodyPrefix: "Thanks for getting in touch,",
    successBodySuffix:
      "We'll be in touch the same day to discuss your requirements and confirm a quote.",
    resetLabel: "Send another enquiry",
    privacyNote: "Your details are never shared with third parties.",
    nameLabel: "Your Name",
    namePlaceholder: "e.g. John Smith",
    phoneLabel: "Phone Number",
    phonePlaceholder: "e.g. 07700 900000",
    emailLabel: "Email Address",
    emailPlaceholder: "e.g. john@example.com",
    serviceLabel: "Service Required",
    servicePlaceholder: "Select a service",
    messageLabel: "Tell Us More",
    messagePlaceholder:
      "e.g. property type, number of circuits, whether it's for a landlord certificate, or any other useful details.",
    options: [
      { value: "domestic-eicr", label: "Domestic EICR" },
      { value: "commercial-eicr", label: "Commercial EICR" },
      { value: "industrial-eicr", label: "Industrial EICR" },
      { value: "electrical-installation", label: "Electrical Installation" },
      { value: "electrical-repair", label: "Electrical Repair / Fault Finding" },
      { value: "consumer-unit", label: "Consumer Unit Replacement" },
      { value: "other", label: "Other / Not Sure" },
    ],
    trustBadges: [],
    // PLACEHOLDER: Add web3forms key before launch.
  },
  footer: {
    description:
      "Electrical testing and installation across Glasgow and Scotland. Domestic, commercial and industrial EICRs from £120. Family-run, 20+ years experience.",
    servicesTitle: "Services",
    services: [
      "Domestic EICR",
      "Commercial EICR",
      "Industrial EICR",
      "Electrical Installations",
      "Electrical Repairs",
      "Consumer Unit Replacement",
    ],
    areasTitle: "Areas Covered",
    areas: [
      "Glasgow City",
      "West End & Bearsden",
      "Southside & East End",
      "Clydebank & Dumbarton",
      "Paisley & Renfrewshire",
      "All of Scotland",
    ],
    ctaTitle: "Need an Electrician or EICR?",
    ctaDescription:
      "Call us directly or send an enquiry — same-day response, clear pricing, full certification.",
    ctaLabel: "Get a Free Quote",
    // PLACEHOLDER: Update review label with real Google review count.
    reviewsLabel: "5.0 — Google Reviews",
    legalName: "Glasgow Electrical Testing",
    privacyLabel: "Privacy Policy",
    termsLabel: "Terms of Service",
  },
};
