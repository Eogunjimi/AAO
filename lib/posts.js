export const posts = [
  {
    "slug": "how-many-solar-panels-do-i-need",
    "tag": "SYSTEM SIZING",
    "title": "How Many Solar Panels Do I Need to Power My Home in Nigeria?",
    "excerpt": "A practical, no-jargon walkthrough of how we size a solar array — from your appliance list to the number of panels on your roof.",
    "date": "OCT 2026",
    "read": "6 MIN READ",
    "image": "/img/blog/panel-sizing.jpg"
  },
  {
    "slug": "hybrid-vs-pure-sine-wave-inverter",
    "tag": "INVERTERS",
    "title": "Hybrid Inverter vs Pure Sine Wave Inverter: What's the Difference?",
    "excerpt": "Not all inverters do the same job. Here's how to tell them apart and which one actually belongs in your home.",
    "date": "OCT 2026",
    "read": "5 MIN READ",
    "image": "/img/blog/inverter-types.jpg"
  },
  {
    "slug": "lithium-vs-lead-acid-batteries",
    "tag": "BATTERY STORAGE",
    "title": "Lithium (LFP) vs Lead-Acid Batteries: Which Should You Choose?",
    "excerpt": "Upfront cost isn't the only number that matters. We break down lifespan, depth of discharge and total cost of ownership.",
    "date": "SEP 2026",
    "read": "7 MIN READ",
    "image": "/img/blog/battery-comparison.jpg"
  },
  {
    "slug": "signs-your-inverter-needs-an-upgrade",
    "tag": "MAINTENANCE",
    "title": "5 Signs Your Current Inverter System Needs an Upgrade",
    "excerpt": "If your inverter is doing any of these five things, it's telling you something. Here's what to listen for.",
    "date": "SEP 2026",
    "read": "5 MIN READ",
    "image": "/img/blog/inverter-upgrade.jpg"
  },
  {
    "slug": "solar-installation-cost-lagos-2026",
    "tag": "COSTS",
    "title": "How Much Does Solar Installation Cost in Lagos in 2026?",
    "excerpt": "A realistic look at what homeowners and businesses are actually paying for solar, inverter and battery systems this year.",
    "date": "OCT 2026",
    "read": "6 MIN READ",
    "image": "/img/blog/cost-guide.jpg"
  },
  {
    "slug": "solar-maintenance-checklist",
    "tag": "MAINTENANCE",
    "title": "Solar Maintenance Checklist: Keeping Your System Running at Its Best",
    "excerpt": "A simple, seasonal checklist that keeps your panels, inverter and batteries performing the way they should.",
    "date": "AUG 2026",
    "read": "5 MIN READ",
    "image": "/img/blog/maintenance.jpg"
  }
];

export function getPost(slug) {
  return posts.find((p) => p.slug === slug);
}
