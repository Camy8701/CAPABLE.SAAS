// All copy and destinations live here. Reference figures/reviews are demo content,
// not independently verified business claims. Replace before using for a client.
export const asset = (name) => `${import.meta.env.BASE_URL}assets/${name}`;
export const site = {
  name: 'Capable',
  email: 'hello@capable.com',
  logo: 'DDJmager2Outzy0hv0AVQ5sthg.svg',
  title: 'Empower Your Social Connections with Capable',
  description: 'Join Capable to build authentic connections and share your passions effortlessly.',
  announcement: 'Build your connections now',
  note: 'Figma File Available for this template',
  googlePlay: 'https://play.google.com/store/games?hl=en',
  appStore: 'https://www.apple.com/in/app-store/',
  // Set to your own HTTPS endpoint. It must accept JSON { email } and return 2xx.
  waitlistEndpoint: import.meta.env.VITE_WAITLIST_ENDPOINT || '',
  launchDate: null,
  nav: [
    ['Benefits', 'benefits'],
    ['Pricing', 'pricing'],
    ['Testimonials', 'testimonials'],
  ],
  footerNav: [
    ['Benefits', 'benefits'],
    ['Features', 'feature'],
    ['How To Use', 'how-to-use'],
    ['Pricing', 'pricing'],
    ['Testimonials', 'testimonials'],
  ],
  trust: 'Trusted by 1000+ businesses across the world',
  mission: 'Empowering authentic connections for a vibrant social experience.',
  stats: [
    ['500', 'k+', 'Shared moments and stories every month'],
    ['200', 'k+', 'Communities thriving across diverse interests'],
    ['50', 'k+', 'Countries where Capable is growing big'],
  ],
  benefits: {
    label: 'Our Benefits',
    title: 'Discover Capable Benefits',
    description:
      'Unlock a world of meaningful connections, tailored experiences, and seamless social interaction.',
    items: [
      [
        'Authentic Connections',
        'Build genuine relationships with like-minded individuals.',
        'qxIIFuvBPyYc7YjRFkKAXFK4lJE.svg',
      ],
      [
        'Global Reach',
        'Connect with people across 50+ countries effortlessly.',
        '4chcNg5WcW5QJSDqhpZwVprDjM.svg',
      ],
      [
        'Personalized Experience',
        'Tailored content and recommendations just for you.',
        'PcVaGlLyuH4pZKkGrdKyuFCDs.svg',
      ],
      [
        'Community Support',
        'Join thriving communities around your interests.',
        'ePtQjjZ4P1wK7w7fYSbQFiEWW4.svg',
      ],
      [
        'Seamless Interaction',
        'Smooth and intuitive user experience on all devices.',
        'UwhxuMsAugGXMI2kKoNqMn3r0Q.svg',
      ],
      [
        'Privacy First',
        'Your data is secure and under your control.',
        'tFlHote7Nhwjn9ZPmVLq405l3k.svg',
      ],
    ],
  },
  features: {
    title: "Explore Capable's Key Features",
    items: [
      'Smart matching algorithm for tailored connections.',
      'Customizable profiles for personal expression.',
      'Real-time notifications for instant updates.',
    ],
  },
  advanced: {
    title: "Capable's Advanced Capabilities",
    description:
      'Explore advanced capabilities designed to elevate your social experience and interactions.',
    items: [
      'Seamless cross-platform access on all devices.',
      'Advanced search filters to find connections.',
      'Integrated calendar for event scheduling.',
      'Real-time translation for global communication.',
    ],
  },
  steps: {
    label: 'How to Use',
    title: 'Getting Started with Capable',
    description: 'Follow these simple steps to set up your profile and start connecting today.',
    items: [
      ['Sign up and personalize your profile details.', 'VuKdp20nx0Wg8Wil8qY7FqDqfY.png'],
      ['Explore and send connection requests to users.', 'W4qNIAM1dIRAJTyJjsgM2ttHc.png'],
      ['Start chatting and share your moments.', 'k3RUz7MaYxPsye2T7DqYLoZuac.png'],
    ],
  },
  pricing: {
    label: 'Our Pricing',
    title: 'Flexible Pricing Plans',
    description:
      'Choose a plan that fits your needs, with flexible options and transparent pricing.',
    currency: '$',
    monthly: 10,
    annual: 99,
    features: [
      'Create and customize profile',
      'Connect with other users',
      'Send and receive messages',
      'Access to basic features',
      'View and share content',
      'Receive notifications and updates',
    ],
  },
  testimonials: {
    label: 'Our Testimonials',
    title: 'User Reviews and Feedback',
    description:
      "See how Capable has transformed users' social experiences through their own words.",
    items: [
      [
        'Emma Johnson',
        "Capable has truly transformed my social life. I've connected with amazing people and discovered new interests. Highly recommended!",
        'WWuix6eqiZUPz9MahKFSXCO6bw.png',
      ],
      [
        'Michael Brown',
        "With Capable, I've expanded my network and found genuine connections. The seamless interface makes socializing so much easier.",
        'oCikd0D435iTXsMrhKxheng6KY.png',
      ],
      [
        'Emily Johnson',
        'Capable’s features are fantastic for both meeting new people and staying connected with existing friends. It’s a must-have app.',
        'CJ3oDDuNiywhQQIxUDMXuoB3OE.png',
      ],
      [
        'John Doe',
        "The intuitive design and smart features of Capable made it easy to find meaningful connections. It's become my go-to app.",
        'ncSY0XrjdZNp64EmAQw9HSrk.png',
      ],
      [
        'Laura Martinez',
        'I’m amazed at how Capable’s advanced privacy controls and customizable features have enhanced my online social experience. Truly innovative.',
        'NAHfheoklYlzK5s32SMUdrOJfE.png',
      ],
      [
        'David Wilson',
        'Capable’s features are fantastic for both meeting new people and staying connected with existing friends. It’s a must-have app.',
        'bC6ojUGj5LnolSS1FXzLbM7rpM.png',
      ],
      [
        'Olivia Anderson',
        'Capable has made socializing more enjoyable and efficient. The personalized experience helps me connect with others who share my interests.',
        'Kk5gebSJFGahpmHjtGcecbLBj10.png',
      ],
      [
        'James Taylor',
        'The community support and engaging multimedia sharing on Capable have made it my favorite platform for connecting and sharing.',
        'BNlX2RE6wTLxUwoLsbtP5iJ6qw.png',
      ],
    ],
  },
  faq: { label: 'FAQ’s', title: 'Frequently Asked Questions', items: [] },
  cta: {
    title: 'Download Capable and Connect Today',
    description:
      'Download Capable now to start connecting with like-minded people and enjoy a seamless social experience!',
  },
  waitlist: {
    video: 'waitlist-demo.mp4',
    poster: 'waitlist-poster.png',
    badge: 'Join 3 million other users on waitlist',
    title: 'Get early access',
    description:
      'Be amongst the first to experience Wait and launch a viral waitlist. Sign up to be notified when we launch!',
    note: 'No Spam, Only Genuine Updates',
  },
};
export const artwork = {
  frame: 'xoCgMLQBsDzil9WOdSesidVWGM.svg',
  camera: 'UgKh7iAjAPDZ22Sa1XV6zFDbGeA.svg',
  profile: 'HylM0yq3i344UO1GLSTO44S6pc.png',
  notifications: 'XDI6x2nZds6EwKnTKLP8fTLBUU.png',
  feed: 'ioL8HNDVIUzXUg8ypcs8SQiYgkw.png',
  liked: 'JMz6Dga7LMgPH2p3C22Ycrs6Zw.svg',
  comment: 'umKEFdRZ4WtMMn6rk8C32gLpDzM.svg',
  stats: '8J3TyMlsuoR1AzdpOhx5aHOsc.svg',
  edit: '3y7b6azAR7GCRDFB0fxkJzL5SiQ.svg',
  partners: [
    'jUDZHufBkpEHkIEr2lzddFU3dMk.svg',
    'zGjZPlTgI6tnzNdhMq4U36LgrDg.svg',
    'eoPgT9OnDG3WtFymUCXz9Jc8.svg',
    'C3XBpvIsEbeRly31xOxBqTacXck.svg',
    'mJp5jUJdj2tVuOIw9oS2pZP2Y.svg',
    'MtvqbNzoARS8a7Y2gw6SGur9Ipw.svg',
  ],
  faces: [
    'soEhh3Q492LPteBJO7cmkJsU.png',
    'nVKhOkz9msjDa9ETGetjnEK4tc.png',
    't6g55SRYofcJ2BpxcRB3ykLdGY.png',
    'sIRlnXQfkncPRZhsHMuGwUJXMFQ.png',
    'KLzKOipZGTtGfkcYPJBdpvdDlVs.png',
  ],
};
