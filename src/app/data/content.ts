export interface NavigationItem {
  label: string;
  href: `#${string}`;
}

export interface Talent {
  name: string;
  niche: string;
  image: string;
}

export interface Partner {
  name: string;
  logoUrl: string;
}

export interface ServiceItem {
  title: string;
  description: string;
}

export interface ServicesContent {
  title: string;
  subtitle: string;
  tiktokLive: {
    title: string;
    description: string;
    email: string;
  };
  talentManagement: {
    title: string;
    items: ServiceItem[];
  };
  influencerMarketing: {
    title: string;
    description: string;
    items: ServiceItem[];
  };
}

export interface ContactFormContent {
  title: string;
  nameLabel: string;
  emailLabel: string;
  subjectLabel: string;
  messageLabel: string;
  submitButton: string;
  sendingButton: string;
  successMessage: string;
}

export interface ContactInfo {
  title: string;
  subtitle: string;
  email: string;
  phone: string;
  address: string;
  mapUrl: string;
  form: ContactFormContent;
}

export interface SiteContent {
  header: {
    logo: {
      line1: string;
      line2: string;
      subtitle: string;
    };
    nav: NavigationItem[];
    contactButton: string;
  };
  hero: {
    titleLine1: string;
    titleLine2: string;
    titleLine3: string;
    subtitle: string;
    bulletPoints: string[];
  };
  services: ServicesContent;
  about: {
    title: string;
    paragraphs: string[];
    weList: string[];
    cards: string[];
  };
  talentsSection: {
    title: string;
    subtitle: string;
    buttonText: string;
  };
  partnersSection: {
    title: string;
    subtitle: string;
  };
  contact: ContactInfo;
  footer: {
    description: string;
    copyright: string;
    navigationTitle: string;
    navigationLinks: NavigationItem[];
    expertiseTitle: string;
    expertiseItems: string[];
    contactTitle: string;
    socialLinks: {
      label: string;
      href: string;
      ariaLabel: string;
    }[];
    legalLinks: {
      label: string;
      href: string;
    }[];
  };
  cta: {
    title: string;
    description: string;
    buttonText: string;
  };
  talents: Talent[];
  partners: Partner[];
}

export const SITE_CONTENT: SiteContent = {
  header: {
    logo: {
      line1: 'VIRAL',
      line2: 'NATION',
      subtitle: 'Romania',
    },
    nav: [
      { label: 'Live TikTok', href: '#services' },
      { label: 'About Us', href: '#about' },
      { label: 'Talents', href: '#talents' },
      { label: 'Partners', href: '#partners' },
    ],
    contactButton: 'Contact',
  },
  hero: {
    titleLine1: 'Elevate Your',
    titleLine2: 'Influence',
    titleLine3: 'With Viral Nation.',
    subtitle:
      "Where talents go viral. We craft authentic connections, amplify your brand's presence, and drive exponential growth.",
    bulletPoints: [
      'Strategies',
      'Brand Marketing',
      "Amplify Your Brand's Presence",
      'Exponential Growth For Talents',
    ],
  },
  services: {
    title: 'Our Expertise',
    subtitle:
      'Comprehensive solutions designed to catapult your brand into the spotlight and maximize influencer potential.',
    tiktokLive: {
      title: 'TikTok Live',
      description:
        'Master the art of real-time engagement. We provide the strategies and support to make your live sessions highly profitable and engaging.',
      email: 'tiktok@viralnation.ro',
    },
    talentManagement: {
      title: 'Talent Management',
      items: [
        {
          title: 'Personalized Growth Plans',
          description: 'Customized strategies to enhance your online presence and reach.',
        },
        {
          title: 'Premium Brand Collaborations',
          description: 'Opportunities to collaborate with renowned brands in meaningful ways.',
        },
        {
          title: 'Professional Development',
          description: 'Guidance and support to refine your content creation and personal brand.',
        },
        {
          title: 'Strategic Networking',
          description: 'Connect with like-minded influencers and industry professionals.',
        },
        {
          title: 'Amplified Visibility',
          description: "Access to Viral Nation's broad network for increased exposure.",
        },
      ],
    },
    influencerMarketing: {
      title: 'Influencer Marketing Campaigns',
      description:
        'Full spectrum services from influencer selection to campaign execution, ensuring your brand story is told effectively.',
      items: [
        {
          title: 'Tailored Strategies',
          description: "Crafted campaigns that align with your brand's unique identity and objectives.",
        },
        {
          title: 'High-Impact Collaborations',
          description: 'Partner with top-tier influencers to maximize engagement and reach.',
        },
        {
          title: 'Creative Content',
          description: 'Access to exceptional content creators who tell your brand story effectively.',
        },
        {
          title: 'Data-Driven Insights',
          description: 'Utilize performance metrics to refine strategies for optimal results.',
        },
        {
          title: 'Comprehensive Solutions',
          description: 'Full spectrum services from influencer selection to campaign execution.',
        },
      ],
    },
  },
  about: {
    title: 'About Us',
    paragraphs: [
      "Welcome to Viral Nation Romania, your gateway to unlocking the true potential of influencer marketing and talent management. Our agency is dedicated to propelling your brand's reach to new heights through strategic partnerships with influential voices across various platforms.",
      "At Viral Nation Romania, we understand the power of authentic connections. Our team specializes in identifying and nurturing talents that resonate with your brand's values, ensuring that every collaboration is a seamless blend of creativity and purpose. Whether you're aiming to boost brand awareness, drive engagement, or enhance your online presence, our comprehensive suite of services has you covered.",
      'Our services encompass a spectrum of offerings, from influencer identification and campaign strategy to content creation and performance analysis.',
      "We believe that every brand has a unique story, and we're here to help you tell it in the most compelling way possible. With a track record of successful campaigns and a network of top-tier influencers, we are poised to catapult your brand into the spotlight.",
      'Experience the Viral Nation Romania difference - where innovation meets influence, and your success becomes our mission. Join us on this journey to create meaningful connections and reshape the digital landscape together.',
    ],
    weList: [
      'help our influencers develop their business, while they focus on creating the best possible content',
      'negotiate contracts',
      'seek out new brand opportunities',
      "expand our influencers' reach off-line through traditional media opportunities such as speaking engagements event appearances, content licensing, casting calls and new media opportunities such as app development digital series development collaborations across social media platforms with other influencers",
      'deal with the management of top artists and influencers from different fields and areas of interest',
    ],
    cards: [
      'Viral Nation Romania is one of the most important marketing influencer agencies in Romania.',
      'Together with our partners, we create the most viral online promotion campaigns for over dozens of brands known locally, but especially internationally.',
      "Our relationships with a wide range of companies and brands allow us to secure the ideal influencer services for every online campaign, while remaining at the forefront of new media content development and activation. Social platforms have made it difficult for influencers to organically reach their entire audience, and that's why we're here to help.",
      'Our goal is to implement campaigns that are benchmarks in this industry of influencer marketing.',
    ],
  },
  talentsSection: {
    title: 'Featured Talents',
    subtitle:
      'Discover the creative minds shaping the digital landscape. Our exclusive roster of top-tier content creators.',
    buttonText: 'View All Talents',
  },
  partnersSection: {
    title: 'Trusted By',
    subtitle: 'We collaborate with industry-leading brands to create impactful, authentic campaigns.',
  },
  contact: {
    title: 'Reach Us',
    subtitle: 'Ready to elevate your brand or talent profile? Get in touch with our team today.',
    email: 'office@viralnation.ro',
    phone: '+40720990989',
    address: 'Bd. Schitu Magureanu nr. 27-33, sector 1, Bucuresti',
    mapUrl:
      'https://www.google.com/maps/place/Viral+Nation+Romania/@44.4376182,26.0877509,15z/data=!4m6!3m5!1s0x40b1ffe2881767b3:0x15b86d50fb5ccb67!8m2!3d44.4376182!4d26.0877509!16s%2Fg%2F11t_hsr0yf?entry=ttu',
    form: {
      title: 'Contact Form',
      nameLabel: 'Full name',
      emailLabel: 'Email',
      subjectLabel: 'Subject',
      messageLabel: 'Message',
      submitButton: 'Send a message',
      sendingButton: 'Sending...',
      successMessage: "Your message has been sent successfully. We'll be in touch soon!",
    },
  },
  footer: {
    description:
      'The premier influencer marketing and talent management agency in Romania. Elevating influence, creating impact.',
    copyright: '(c) 2026 Viral Nation Romania. All rights reserved.',
    navigationTitle: 'Navigation',
    navigationLinks: [
      { label: 'Services', href: '#services' },
      { label: 'Talents', href: '#talents' },
      { label: 'About Us', href: '#about' },
      { label: 'Partners', href: '#partners' },
    ],
    expertiseTitle: 'Expertise',
    expertiseItems: [
      'TikTok Live Management',
      'Talent Representation',
      'Brand Campaigns',
      'Content Strategy',
    ],
    contactTitle: 'Contact',
    socialLinks: [
      {
        label: 'in',
        href: 'https://www.linkedin.com',
        ariaLabel: 'LinkedIn',
      },
      {
        label: 'ig',
        href: 'https://www.instagram.com/viralnation.ro',
        ariaLabel: 'Instagram',
      },
      {
        label: 'tt',
        href: 'https://www.tiktok.com/@viralnation.ro',
        ariaLabel: 'TikTok',
      },
    ],
    legalLinks: [
      { label: 'Privacy Policy', href: 'https://www.viralnation.ro/privacy' },
      { label: 'Terms & Conditions', href: 'https://www.viralnation.ro/terms' },
      { label: 'Code of Conduct', href: 'https://www.viralnation.ro/code-of-conduct' },
      {
        label: 'Global Anti-Corruption Compliance Policy',
        href: 'https://www.viralnation.ro/anti-corruption',
      },
    ],
  },
  cta: {
    title: 'Ready to go viral?',
    description: "Let's discuss how we can elevate your brand or talent profile to the next level.",
    buttonText: 'Get in Touch',
  },
  talents: [
    {
      name: 'ADAM',
      niche: 'hairstylist - content creator',
      image:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/talents%2FADAM.jpg?alt=media&token=39283b61-3112-49f9-b6cd-5bf22d23f71f',
    },
    {
      name: 'ALEXANDRA BALASA',
      niche: 'medical resident - content creator',
      image:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/talents%2FALEXANDRA%20BALASA.jpg?alt=media&token=ce371204-9c76-4a04-a193-0c29cff5f088',
    },
    {
      name: 'ALEXANDRA ELENA',
      niche: 'content creator',
      image:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/talents%2FALEXANDRA%20ELENA.jpg?alt=media&token=1ebc52a4-12e3-4f95-bce8-495d6e75ac5c',
    },
    {
      name: 'ALEXANDRA IOSIF',
      niche: 'content creator',
      image:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/talents%2Falexandra-iosif.png?alt=media&token=86005507-ca59-478f-80cd-38dcc73fd52e',
    },
    {
      name: 'ALEXANDRU TANASA',
      niche: 'make-up artist - model',
      image:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/talents%2Falexandru-tanasa.png?alt=media&token=c6415670-f831-47e4-803e-7511ab0e7b51',
    },
    {
      name: 'ANDRA SPATAR',
      niche: 'nutrition & dietetics',
      image:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/talents%2Fandra%20spatar.PNG?alt=media&token=43b59f60-345a-471e-9c23-872bfc5eb8f2',
    },
    {
      name: 'ANDREAS COSTA',
      niche: 'vlogger - gamer - content creator',
      image:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/talents%2FANDREAS%20COSTA.jpg?alt=media&token=789d6508-739d-4a07-a117-215420cf6458',
    },
    {
      name: 'ANDREEA CERCEL',
      niche: 'cooking - lifestyle - content creator',
      image:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/talents%2Fandreea%20cercel.PNG?alt=media&token=1dd1aacf-e945-421e-9d5c-f5bf1a04f16b',
    },
    {
      name: 'ANDREEA PLETEA',
      niche: 'beauty - lifestyle - content creator',
      image:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/talents%2FANDREEA%20PLETEA.jpeg?alt=media&token=ca8fe689-cdf2-46d6-8946-2715be42e2cc',
    },
  ],
  partners: [
    {
      name: 'Cheetos',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2FCheetos-logo-PNG1.png?alt=media&token=4a5e6f66-7cf3-4e0a-83e8-74d31dbd1b46',
    },
    {
      name: 'Honor',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2FHONOR_logo.png?alt=media&token=e91e75ae-181b-4f3d-86c5-92e64455d86e',
    },
    {
      name: 'Jacobs',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2FJacobs-Logo.png?alt=media&token=a79e5c4e-613c-4147-8a34-7cdfc9d50539',
    },
    {
      name: 'Loreal',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2FLoreal_logo_PNG4.png?alt=media&token=86ca3f94-e34e-4662-8e23-bb350b8a8ce0',
    },
    {
      name: 'Milka',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2FMilka_logo_PNG7.png?alt=media&token=cf39342c-1d3e-4ee3-a5da-4528b448bb47',
    },
    {
      name: 'Reserved',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2FReserved-logo.png?alt=media&token=40b71d55-a608-40ad-9151-2eed902c684b',
    },
    {
      name: 'Superbet',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2FSuperbet-red-white-bg-250-x-120-px.png?alt=media&token=1558500c-e0ee-4e76-a9ff-1a6f693e0eed',
    },
    {
      name: 'Arctic',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Farctic.png?alt=media&token=c0f7647b-28ce-4e43-9c63-e2b7d258e26a',
    },
    {
      name: 'Ariston',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fariston.png?alt=media&token=e50d1ac2-4b98-4da1-94d5-233a0446cb2c',
    },
    {
      name: 'Barnangen',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fbarnangen.png?alt=media&token=f13950ed-bd1b-4c0c-a0c0-4df60f839fbc',
    },
    {
      name: 'Bergenbier',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fbergenbier.png?alt=media&token=85bddf48-f008-48bb-a1ed-d4700cacd07e',
    },
    {
      name: 'Bio Oil',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fbioil.jpeg?alt=media&token=13f107fb-0d97-46f2-b91d-2ccae94d1672',
    },
    {
      name: 'Birra Moretti',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fbirra%20moretti.png?alt=media&token=c34ff76c-57d1-42b3-9ad5-e48ee79b1336',
    },
    {
      name: 'Bonduelle',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fbonduelle.png?alt=media&token=0dc02670-55a9-4251-bf79-18013dc0ef7d',
    },
    {
      name: 'Borotalco',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fborotalco.png?alt=media&token=e9d76cd3-cfba-4e9b-b6f2-151ba82a779c',
    },
    {
      name: 'Bosch',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fbosch.png?alt=media&token=916c7807-dc8d-4e29-8e48-741d68554e6a',
    },
    {
      name: 'Canon',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fcanon.png?alt=media&token=51a6db72-766f-47f8-a4ba-631bed2b58d8',
    },
    {
      name: 'Coccolino',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fcoccolino.png?alt=media&token=671dbd67-5350-4ef7-9aa2-e0c2ad02adc5',
    },
    {
      name: 'Cora',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fcora.png?alt=media&token=1f9795f6-bbfa-4ef3-a0ab-9d1e73e450f2',
    },
    {
      name: 'Elefant',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Felefant.png?alt=media&token=05131546-3cf5-4610-b52a-e5a343655b9d',
    },
    {
      name: 'Farmec',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Ffarmec.png?alt=media&token=05bc03f2-8818-4a56-8312-408ccf87ce88',
    },
    {
      name: 'Frosta',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Ffrosta.png?alt=media&token=aeda78a0-241a-4c75-9400-394b0c1f90aa',
    },
    {
      name: 'Glo',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fglo.png?alt=media&token=55cdd627-c49c-473a-b02c-6ac82aa4999c',
    },
    {
      name: 'HBO',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fhbo.png?alt=media&token=549732b2-8dd1-4b5e-a616-78cf9e42ab59',
    },
    {
      name: 'Heineken',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fheineken.png?alt=media&token=dbf76319-c20a-4a91-b2a5-3b6aa6f93341',
    },
    {
      name: 'Humer',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fhumer.png?alt=media&token=2150f79a-2a53-48da-a549-0df87f054a6b',
    },
    {
      name: 'Karcher',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fkarcher%20.jpeg?alt=media&token=df5fe236-5adb-4bac-b3b5-9c4eb5bff9e3',
    },
    {
      name: 'Lays',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Flays.png?alt=media&token=9e0f1899-de69-49a7-a08b-9b0332dbabf6',
    },
    {
      name: 'LG',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Flg-logo-14410.png?alt=media&token=56d7e83f-b6f6-4678-ab8c-6baf559260a3',
    },
    {
      name: 'Lipton',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Flipton.png?alt=media&token=3e31b97d-b344-4386-ac19-db6265c2033b',
    },
    {
      name: 'HA',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Flogo%20ha.png?alt=media&token=ddc58c4a-ca5c-4f72-b710-e7bf3d36c64f',
    },
    {
      name: 'Mac Cosmetics',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fmac-cosmetic-png-logo-6108.png?alt=media&token=ecf23535-a240-4dc6-b0c4-cd23591a8cc3',
    },
    {
      name: 'Magnum',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fmagnum.png?alt=media&token=d34f3891-eb20-49f3-8cf7-d5ec18645b88',
    },
    {
      name: 'Mastercard',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fmastercard.png?alt=media&token=a55209ed-2931-4d04-94f9-4ff826c6bde0',
    },
    {
      name: 'Mirinda',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fmirinda..png?alt=media&token=fbcb7562-87e3-462c-80a1-504edc6eed75',
    },
    {
      name: 'Muller',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fmuller.png?alt=media&token=b5f120e4-a4c4-424e-8ad0-94a043b0ccef',
    },
    {
      name: 'OLX',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Folx-logo-20F1656D13-seeklogo.com.png?alt=media&token=b55937fc-85e0-4515-99d1-d96b77d8081c',
    },
    {
      name: 'Oppo',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Foppo.png?alt=media&token=060e3839-88b6-448a-b952-125dfd2b507d',
    },
    {
      name: 'Oreo',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Foreo.png?alt=media&token=e9779297-c3b4-4ab1-83de-b31da081be01',
    },
    {
      name: 'OTP',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fotp.png?alt=media&token=c8b074fb-19d1-4bcf-acaf-cab4fad19bb4',
    },
    {
      name: 'Pepsi',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fpepsi.png?alt=media&token=bd213639-64fa-4b19-8f0b-3c7e326be268',
    },
    {
      name: 'Poiana',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fpoiana.jpg?alt=media&token=deba0b1c-dbf7-4736-94ac-7c412d0c5187',
    },
    {
      name: 'Pokerstars',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fpokerstars-logo.png?alt=media&token=326e83dd-d4d3-4557-a905-2ccaad350f13',
    },
    {
      name: 'Rockstar',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Frockstar.png?alt=media&token=309b5133-0a90-4d9f-b822-e878652f973d',
    },
    {
      name: 'Samsung',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fsamsung-logo-png-1300.png?alt=media&token=1d145331-c9ef-413a-9458-898ae06505a3',
    },
    {
      name: 'Sanofi',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fsanofi.png?alt=media&token=6dd99aef-219e-4064-bcb3-adf86b04e28e',
    },
    {
      name: 'Savex',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fsavex.jpeg?alt=media&token=3d7fcb95-0910-4f98-8322-c5cae3d9a3ee',
    },
    {
      name: 'Star',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fstar.png?alt=media&token=82c9f643-d2d1-4d53-b03c-e543dd90f02b',
    },
    {
      name: 'Strongbow',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fstrongbow-logo_transperantsmall.png?alt=media&token=e56a5d23-a4dd-4b4d-abf6-933d475f8eb8',
    },
    {
      name: 'Toblerone',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Ftoblerone.png?alt=media&token=8c60da68-ba18-4b8a-8481-21ca328d8d4a',
    },
    {
      name: 'TUC',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Ftuc.png?alt=media&token=a870ac7a-257f-448f-aa7c-7b22a9e66a92',
    },
    {
      name: 'WET',
      logoUrl:
        'https://firebasestorage.googleapis.com/v0/b/viral-nation-67090.appspot.com/o/partners%2Fwet.jpg?alt=media&token=6f53cdd3-7ab8-49c5-b563-a507618c9955',
    },
  ],
};

export const HEADER_CONTENT = SITE_CONTENT.header;
export const HERO_CONTENT = SITE_CONTENT.hero;
export const SERVICES_CONTENT = SITE_CONTENT.services;
export const ABOUT_CONTENT = SITE_CONTENT.about;
export const TALENTS_CONTENT = SITE_CONTENT.talentsSection;
export const PARTNERS_CONTENT = SITE_CONTENT.partnersSection;
export const CONTACT_CONTENT = SITE_CONTENT.contact;
export const FOOTER_CONTENT = SITE_CONTENT.footer;
export const CTA_CONTENT = SITE_CONTENT.cta;
export const TALENTS = SITE_CONTENT.talents;
export const PARTNERS = SITE_CONTENT.partners;