export const site = {
  name: "Sunshine Coast Financial Advisers",
  tagline: "Financial Advice For Everyone",
  license: "Licensed under Infocus Securities Pty Ltd (AFSL 236523)",
  since: "Supporting Sunshine Coast clients since 2018",
  phone: "07 5479 5908",
  mobile: "0499 73 8473",
  email: "admin@suncfa.com.au",
  address: "Unit 14/ 64 Sugar Rd, Maroochydore QLD 4558",
  abn: "29 626 340 949",
  mapsUrl: "https://maps.app.goo.gl/c3X6FXHwoz3sSG8r6",
  facebook: "https://www.facebook.com/rimaroochydore",
  hours: "Mon – Fri: 7:00 am – 5:00 pm",
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Life Stages", href: "#life-stages" },
  { label: "Services", href: "#services" },
  { label: "Team", href: "#team" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
] as const;

export const features = [
  "Tailored Investment Strategies",
  "Transparent Fee Structure",
  "Licensed Local Advisors",
  "Long-Term Financial Partnerships",
] as const;

export const heroSlides = [
  {
    image: "/images/hero/slide-1.jpg",
    alt: "Sunshine Coast lifestyle and financial planning",
    caption: "Your wealth, your coast, your future",
  },
  {
    image: "/images/hero/slide-2.jpg",
    alt: "Building financial habits from a young age",
    caption: "Smart strategies for every life stage",
  },
  {
    image: "/images/hero/slide-3.jpg",
    alt: "Personal financial advice consultation",
    caption: "Tailored advice, face to face",
  },
  {
    image: "/images/hero/slide-4.jpg",
    alt: "Collaborative financial planning session",
    caption: "Partnerships built on trust",
  },
  {
    image: "/images/hero/slide-5.jpg",
    alt: "Professional investment and wealth advice",
    caption: "Grow, protect and enjoy your wealth",
  },
] as const;

export const services = [
  {
    title: "Superannuation / Retirement Planning",
    description:
      "Professional advice on how to make the most of your superannuation, as well as tailored solutions to your retirement planning.",
    icon: "piggy-bank" as const,
  },
  {
    title: "Wealth Creation",
    description:
      "Find the right types of investments for your goals with our knowledgeable team of financial advisers on the Sunshine Coast.",
    icon: "trending-up" as const,
  },
  {
    title: "Cash Flow Management",
    description:
      "Better handling of daily expenditures, budgeting tips, and strategies to manage your cash flow effectively.",
    icon: "wallet" as const,
  },
  {
    title: "Investment Advice",
    description:
      "Customised strategies that aim to keep your assets and investments growing and help maximise wealth.",
    icon: "line-chart" as const,
  },
  {
    title: "Debt Reduction",
    description:
      "Strategies to reduce debt while advancing your financial goals and growing your wealth.",
    icon: "credit-card" as const,
  },
  {
    title: "Personal Insurance",
    description:
      "Guidance through the jargon to find an insurance type that safeguards you and your family.",
    icon: "shield" as const,
  },
  {
    title: "Planning Your Estate",
    description:
      "Tax-effective methods of managing and distributing your assets, today and into the future.",
    icon: "file-text" as const,
  },
  {
    title: "Retirement Living",
    description:
      "Budget, project your expenses and match your needs to your plan for retirement on the Sunshine Coast.",
    icon: "sun" as const,
  },
  {
    title: "Social Security",
    description:
      "Assistance with social security, Centrelink, aged pensions and related matters.",
    icon: "users" as const,
  },
] as const;

export const team = [
  {
    name: "Nathan Welling",
    role: "Senior Financial Adviser / Proprietor",
    credentials: "Grad Dip Fin Planning; FPA",
    image: "/images/nathan-welling.png",
    bio: "Holding a Graduate Diploma in Financial Planning, Nathan began his career in the financial services sector in 2006 with one of Australia's largest financial services providers. Nathan is passionate about getting to know his clients and their individual financial needs, developing long-term relationships to ensure financial goals align with evolving life stages.",
  },
  {
    name: "Tracey Darlington",
    role: "Client Services Manager",
    credentials: "",
    image: "/images/tracey-darlington.jpg",
    bio: "Tracey Darlington is our wonderful Client Services Manager. With over a decade of experience in the Financial Services industry, Tracey is key to our business running efficiently and supports our Financial Advisers in servicing clients' needs.",
  },
  {
    name: "Michael Buck",
    role: "Director and Financial Adviser",
    credentials: "BCom, Grad Dip Financial Services",
    image: "/images/michael-buck.webp",
    bio: "Michael brings over 25 years of experience in the financial services industry. He holds a Bachelor of Commerce from Wollongong University and has completed his Graduate Diploma in Financial Services. Michael is dedicated to building long-term relationships and ensuring clients are actively involved in achieving their goals.",
  },
] as const;

export const processSteps = [
  {
    step: 1,
    title: "Complimentary Chat",
    description:
      "Let's schedule a complimentary phone or video chat to start getting to know each other and uncover how we can help with your financial goals.",
  },
  {
    step: 2,
    title: "Initial Consultation",
    description:
      "We begin the advice journey with an Initial Consultation to thoroughly discuss what's important to you and start building your knowledge on topics relevant to you.",
  },
  {
    step: 3,
    title: "Advice Preparation",
    description:
      "We give you peace-of-mind by doing the number-crunching and analysis for you, developing a strategy and preparing your written Statement of Advice.",
  },
  {
    step: 4,
    title: "Delivering & Implementing Your Advice",
    description:
      "We'll present your advice and discuss the recommendations in detail together — and when you feel comfortable, we'll implement the advice on your behalf.",
  },
  {
    step: 5,
    title: "Staying on Track with Regular Reviews",
    description:
      "Life is continuously changing, so an ongoing relationship gives you comfort that we'll review your situation and advice to ensure your goals remain relevant and achievable.",
  },
] as const;

export const serviceAreas = [
  "Caloundra",
  "Caboolture",
  "Noosa",
  "Maroochydore",
  "Mooloolaba",
] as const;

export const contactServices = [
  "Superannuation/retirement planning",
  "Investment advice",
  "Wealth creation",
  "Cashflow management",
  "Debt reduction",
  "Personal insurance",
  "Planning your estate",
  "Retirement living",
  "Social security",
] as const;

export interface LifeStageSection {
  title: string;
  items: string[];
}

export interface LifeStage {
  id: string;
  label: string;
  title: string;
  intro: string[];
  image: string;
  sections: LifeStageSection[];
}

export const lifeStages: LifeStage[] = [
  {
    id: "getting-started",
    label: "Getting Started",
    title: "1. Starting Out",
    intro: [
      "You have your whole life ahead of you and the world at your feet. Anything seems possible and you feel immortal. This is the time to dream big and live large.",
      "Now is a great time to set yourself some financial goals and start implementing a strategy to help get you there. Boring? Maybe. Effective? Definitely.",
    ],
    image: "/images/life-getting-started.jpg",
    sections: [
      {
        title: "Building Your Wealth",
        items: [
          "Negotiating employment terms / pay rise terms.",
          "Repaying any education loans – so you can accelerate your wealth.",
          "Choosing a super fund (your employer's default fund is not necessarily your best choice).",
          "Selecting the right investment options within your super fund.",
          "Saving for a home deposit.",
          "Your first investments outside of super.",
          "Forming good financial habits that will last a lifetime.",
          "Structuring your cards & savings accounts to make it easy to manage your budget & avoid debt traps.",
          "Long term goal setting: identify clear, achievable goals & formulate a comprehensive strategy.",
        ],
      },
      {
        title: "Safeguarding Your Wealth",
        items: [
          "Income protection insurance — getting it right is more complicated than most people think.",
          "Optimising life insurance you get with your super – e.g. making sure you're not over-insured.",
        ],
      },
      {
        title: "Enjoying it",
        items: [
          "Your first nice car – the best way to finance it – buy, lease, hire-purchase, vendor finance or personal loan?",
          "Your big trip overseas or around Australia – the best way to pay for it?",
        ],
      },
    ],
  },
  {
    id: "getting-established",
    label: "Getting Established",
    title: "2. Getting Established",
    intro: [
      "You're ready now to start setting yourself up for the rest of your life. It might involve getting married and starting a family, a promotion, further education, starting your own business, or all of the above.",
      "It's a wonderful stage of life – when you have all the energy and optimism of youth, a good dose of wisdom that comes only with experience, and time on your side.",
    ],
    image: "/images/life-established.jpg",
    sections: [
      {
        title: "Growing your wealth",
        items: [
          "Starting your own business – establishing tax-efficient structures.",
          "Optimising your super to suit your life stage.",
          "Self-managed super funds – evaluation, setup, management & administration.",
          "Structuring & building your investment portfolio outside of super.",
          "Formulating & implementing a robust financial strategy.",
        ],
      },
      {
        title: "Protecting it",
        items: [
          "Life risk management: implement a comprehensive, tailored risk strategy while you're still young and healthy.",
          "Specialist expertise in business insurance & business succession planning.",
        ],
      },
      {
        title: "Enjoying it",
        items: [
          "We do more than advise on accumulating wealth – we manage the leg work, giving you more time to pursue what you enjoy.",
        ],
      },
    ],
  },
  {
    id: "family-life",
    label: "Family Life",
    title: "3. Family Life",
    intro: [
      "Once you've started a family, life tends to develop a momentum of its own. You have no time to spare, growing responsibilities and lots of expenses.",
      "That's why it pays to have a solid financial strategy in place and a team of professionals to lighten the load and help keep you on track.",
    ],
    image: "/images/life-family.jpg",
    sections: [
      {
        title: "Growing your wealth",
        items: [
          "Managing your own business – tax-efficient structures, family trusts, partnerships & corporations.",
          "Optimising your super and self-managed super funds.",
          "Reviewing and building investment portfolios outside of super.",
          "Funding education for your kids or further education for yourself.",
          "Coping financially with divorce & re-marriage.",
          "Inheritance – how best to deal with the money & family issues.",
        ],
      },
      {
        title: "Protecting it",
        items: [
          "Life risk management – ensuring those who depend on you are properly protected.",
          "Directing you to insurers with a track record for paying claims promptly.",
          "Business insurance & business succession planning.",
        ],
      },
    ],
  },
  {
    id: "retirement-in-sight",
    label: "Retirement in Sight",
    title: "4. Retirement in Sight",
    intro: [
      "It wasn't that long ago that retirement seemed a lifetime away. Now it's well and truly on the horizon – and the time you have left to gear up for a long and comfortable retirement is rapidly diminishing.",
      "Let's crunch some numbers… Often at this stage the kids are through school and becoming less dependent, meaning less financial pressure and an opportunity to boost retirement savings.",
    ],
    image: "/images/life-retirement-sight.jpg",
    sections: [
      {
        title: "Maximising your wealth",
        items: [
          "Transition to retirement strategies.",
          "Superannuation optimisation and contribution strategies.",
          "Investment portfolio review and rebalancing.",
          "Debt reduction before retirement.",
        ],
      },
      {
        title: "Protecting it",
        items: [
          "Reviewing insurance needs as you approach retirement.",
          "Estate planning and succession strategies.",
        ],
      },
    ],
  },
  {
    id: "retirement",
    label: "Retirement",
    title: "5. Retirement",
    intro: [
      "You've worked hard and now it's time to enjoy the fruits of your labour. Retirement should be a time of freedom, choice and fulfilment.",
      "We help you navigate the transition from accumulation to drawing down your wealth sustainably.",
    ],
    image: "/images/life-protecting.jpg",
    sections: [
      {
        title: "Living well in retirement",
        items: [
          "Retirement income planning and pension strategies.",
          "Centrelink and aged pension optimisation.",
          "Budgeting and expense projection for retirement living.",
          "Managing investments for income and capital preservation.",
        ],
      },
    ],
  },
  {
    id: "later-in-life",
    label: "Later in Life",
    title: "6. Later in Life",
    intro: [
      "We're living much longer these days, but it's increasingly common for the body to outlive the mind, which presents a whole range of issues for ourselves and those we love.",
      "We want to live out the final chapters of our lives in comfort and dignity – and without being too much of a burden to our children and grandchildren.",
    ],
    image: "/images/life-later.jpg",
    sections: [
      {
        title: "Planning with care",
        items: [
          "Estate planning and wealth transfer strategies.",
          "Aged care financial planning.",
          "Power of attorney and guardianship considerations.",
          "Legacy planning for future generations.",
        ],
      },
    ],
  },
];
