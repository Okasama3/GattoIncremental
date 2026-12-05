export const skinIds=['original','biscuit','cheddar','marmalade','mochi','pumpkin','winston','prestige-maine-coon'] as const;
export type SkinId=typeof skinIds[number];
export type RewardSkin=Exclude<SkinId,'original'>;
export const achievementCategories=[
  {
    "id": "petting",
    "label": "Manual petting"
  },
  {
    "id": "lifetime",
    "label": "Lifetime Purrs"
  },
  {
    "id": "production",
    "label": "Passive production"
  },
  {
    "id": "toys",
    "label": "Toy collection"
  },
  {
    "id": "mastery",
    "label": "Upgrade mastery"
  },
  {
    "id": "playtime",
    "label": "Playtime"
  }
] as const;
export type Metric='petting'|'lifetime'|'production'|'toys'|'max-upgrade'|'max-toy'|'min-toy'|'playtime';
export interface Achievement {id:string;name:string;category:string;icon:string;metric:Metric;target:number;description:string;skin?:RewardSkin}
export const achievements:readonly Achievement[]=[
  {
    "id": "first-contact",
    "name": "First Contact",
    "category": "petting",
    "icon": "🐾",
    "metric": "petting",
    "target": 1,
    "description": "Pet your cat 1 times."
  },
  {
    "id": "personal-assistant",
    "name": "Personal Assistant",
    "category": "petting",
    "icon": "🐾",
    "metric": "petting",
    "target": 100,
    "description": "Pet your cat 100 times."
  },
  {
    "id": "certified-cat-person",
    "name": "Certified Cat Person",
    "category": "petting",
    "icon": "🐾",
    "metric": "petting",
    "target": 1000,
    "description": "Pet your cat 1,000 times.",
    "skin": "biscuit"
  },
  {
    "id": "professional-petter",
    "name": "Professional Petter",
    "category": "petting",
    "icon": "🐾",
    "metric": "petting",
    "target": 10000,
    "description": "Pet your cat 10,000 times."
  },
  {
    "id": "carpal-paw-syndrome",
    "name": "Carpal Paw Syndrome",
    "category": "petting",
    "icon": "🐾",
    "metric": "petting",
    "target": 50000,
    "description": "Pet your cat 50,000 times."
  },
  {
    "id": "chosen-human",
    "name": "The Chosen Human",
    "category": "petting",
    "icon": "🐾",
    "metric": "petting",
    "target": 100000,
    "description": "Pet your cat 100,000 times."
  },
  {
    "id": "pocket-purrs",
    "name": "Pocket Purrs",
    "category": "lifetime",
    "icon": "🪙",
    "metric": "lifetime",
    "target": 100,
    "description": "Generate 100 lifetime Purrs."
  },
  {
    "id": "purrfect-savings",
    "name": "Purrfect Savings",
    "category": "lifetime",
    "icon": "🪙",
    "metric": "lifetime",
    "target": 1000,
    "description": "Generate 1,000 lifetime Purrs."
  },
  {
    "id": "purrgeoisie",
    "name": "The Purrgeoisie",
    "category": "lifetime",
    "icon": "🪙",
    "metric": "lifetime",
    "target": 10000,
    "description": "Generate 10,000 lifetime Purrs."
  },
  {
    "id": "financially-feline",
    "name": "Financially Feline",
    "category": "lifetime",
    "icon": "🪙",
    "metric": "lifetime",
    "target": 100000,
    "description": "Generate 100,000 lifetime Purrs.",
    "skin": "cheddar"
  },
  {
    "id": "millionaire-meow",
    "name": "Millionaire Meow",
    "category": "lifetime",
    "icon": "🪙",
    "metric": "lifetime",
    "target": 1000000,
    "description": "Generate 1,000,000 lifetime Purrs."
  },
  {
    "id": "purr-baron",
    "name": "Purr Baron",
    "category": "lifetime",
    "icon": "🪙",
    "metric": "lifetime",
    "target": 1000000000,
    "description": "Generate 1,000,000,000 lifetime Purrs."
  },
  {
    "id": "great-gattsby",
    "name": "The Great Gattsby",
    "category": "lifetime",
    "icon": "🪙",
    "metric": "lifetime",
    "target": 1000000000000,
    "description": "Generate 1,000,000,000,000 lifetime Purrs."
  },
  {
    "id": "too-big-to-fur",
    "name": "Too Big to Fur",
    "category": "lifetime",
    "icon": "🪙",
    "metric": "lifetime",
    "target": 1000000000000000,
    "description": "Generate 1,000,000,000,000,000 lifetime Purrs."
  },
  {
    "id": "self-petting",
    "name": "Self-Petting Technology",
    "category": "production",
    "icon": "⚡",
    "metric": "production",
    "target": 1,
    "description": "Reach 1 Purrs per second."
  },
  {
    "id": "purrpetual-machine",
    "name": "A Purrpetual Machine",
    "category": "production",
    "icon": "⚡",
    "metric": "production",
    "target": 10,
    "description": "Reach 10 Purrs per second."
  },
  {
    "id": "industrial-meowvolution",
    "name": "Industrial Meowvolution",
    "category": "production",
    "icon": "⚡",
    "metric": "production",
    "target": 100,
    "description": "Reach 100 Purrs per second."
  },
  {
    "id": "purr-power-plant",
    "name": "Purr Power Plant",
    "category": "production",
    "icon": "⚡",
    "metric": "production",
    "target": 1000,
    "description": "Reach 1,000 Purrs per second.",
    "skin": "marmalade"
  },
  {
    "id": "feline-industrial-complex",
    "name": "Feline Industrial Complex",
    "category": "production",
    "icon": "⚡",
    "metric": "production",
    "target": 10000,
    "description": "Reach 10,000 Purrs per second."
  },
  {
    "id": "purrpetual-motion",
    "name": "Purrpetual Motion",
    "category": "production",
    "icon": "⚡",
    "metric": "production",
    "target": 100000,
    "description": "Reach 100,000 Purrs per second."
  },
  {
    "id": "unlimited-purrs",
    "name": "Unlimited Purrs",
    "category": "production",
    "icon": "⚡",
    "metric": "production",
    "target": 1000000,
    "description": "Reach 1,000,000 Purrs per second."
  },
  {
    "id": "tangled-beginning",
    "name": "A Tangled Beginning",
    "category": "toys",
    "icon": "🧶",
    "metric": "toys",
    "target": 1,
    "description": "Unlock Yarn Ball."
  },
  {
    "id": "feather-weather",
    "name": "Feather Weather",
    "category": "toys",
    "icon": "🧶",
    "metric": "toys",
    "target": 2,
    "description": "Unlock Feather Wand."
  },
  {
    "id": "questionable-substances",
    "name": "Questionable Substances",
    "category": "toys",
    "icon": "🧶",
    "metric": "toys",
    "target": 3,
    "description": "Unlock Catnip Mouse."
  },
  {
    "id": "uncatchable-enemy",
    "name": "Uncatchable Enemy",
    "category": "toys",
    "icon": "🧶",
    "metric": "toys",
    "target": 4,
    "description": "Unlock Laser Pointer.",
    "skin": "mochi"
  },
  {
    "id": "ball-tolls",
    "name": "For Whom the Ball Tolls",
    "category": "toys",
    "icon": "🧶",
    "metric": "toys",
    "target": 5,
    "description": "Unlock Jingle Ball."
  },
  {
    "id": "fishy-business",
    "name": "Fishy Business",
    "category": "toys",
    "icon": "🧶",
    "metric": "toys",
    "target": 6,
    "description": "Unlock Stuffed Fish."
  },
  {
    "id": "spoiled-cat",
    "name": "The Spoiled Cat",
    "category": "toys",
    "icon": "🧶",
    "metric": "toys",
    "target": 6,
    "description": "Unlock 6 toys."
  },
  {
    "id": "cats-kingdom",
    "name": "The Cat's Kingdom",
    "category": "toys",
    "icon": "🧶",
    "metric": "toys",
    "target": 12,
    "description": "Unlock 12 toys."
  },
  {
    "id": "getting-serious",
    "name": "Getting Serious",
    "category": "mastery",
    "icon": "⭐",
    "metric": "max-upgrade",
    "target": 10,
    "description": "Reach level 10 on any upgrade."
  },
  {
    "id": "favourite-toy",
    "name": "Favourite Toy",
    "category": "mastery",
    "icon": "⭐",
    "metric": "max-toy",
    "target": 25,
    "description": "Reach level 25 on any toy."
  },
  {
    "id": "excessive-pampering",
    "name": "Excessive Pampering",
    "category": "mastery",
    "icon": "⭐",
    "metric": "max-toy",
    "target": 50,
    "description": "Reach level 50 on any toy.",
    "skin": "pumpkin"
  },
  {
    "id": "absolutely-necessary",
    "name": "Absolutely Necessary",
    "category": "mastery",
    "icon": "⭐",
    "metric": "max-toy",
    "target": 100,
    "description": "Reach level 100 on any toy."
  },
  {
    "id": "no-toy-left-behind",
    "name": "No Toy Left Behind",
    "category": "mastery",
    "icon": "⭐",
    "metric": "min-toy",
    "target": 10,
    "description": "Reach level 10 on every toy."
  },
  {
    "id": "ultimate-cat-parent",
    "name": "The Ultimate Cat Parent",
    "category": "mastery",
    "icon": "⭐",
    "metric": "min-toy",
    "target": 100,
    "description": "Reach level 100 on every toy."
  },
  {
    "id": "five-more-minutes",
    "name": "Just Five More Minutes",
    "category": "playtime",
    "icon": "🕒",
    "metric": "playtime",
    "target": 300000,
    "description": "Play for 5 minutes."
  },
  {
    "id": "time-well-spent",
    "name": "Time Well Spent",
    "category": "playtime",
    "icon": "🕒",
    "metric": "playtime",
    "target": 3600000,
    "description": "Play for 1 hours."
  },
  {
    "id": "live-here-now",
    "name": "I Live Here Now",
    "category": "playtime",
    "icon": "🕒",
    "metric": "playtime",
    "target": 36000000,
    "description": "Play for 10 hours.",
    "skin": "winston"
  },
  {
    "id": "one-day-one-cat",
    "name": "One Day, One Cat",
    "category": "playtime",
    "icon": "🕒",
    "metric": "playtime",
    "target": 86400000,
    "description": "Play for 24 hours."
  },
  {
    "id": "cat-owns-you",
    "name": "The Cat Owns You",
    "category": "playtime",
    "icon": "🕒",
    "metric": "playtime",
    "target": 360000000,
    "description": "Play for 100 hours."
  }
];
export const bonusPerAchievement=0.005;
export const skins=skinIds.map(id=>({id,name:id==='prestige-maine-coon'?'Prestige Maine Coon':id.charAt(0).toUpperCase()+id.slice(1),achievement:achievements.find(a=>a.skin===id)}));

// Frozen GI-013 completion contract. Future achievements do not revoke this reward.
export const prestigeSkin='prestige-maine-coon' as const;
export const prestigeAchievementIds=["first-contact","personal-assistant","certified-cat-person","professional-petter","carpal-paw-syndrome","chosen-human","pocket-purrs","purrfect-savings","purrgeoisie","financially-feline","millionaire-meow","purr-baron","great-gattsby","too-big-to-fur","self-petting","purrpetual-machine","industrial-meowvolution","purr-power-plant","feline-industrial-complex","purrpetual-motion","unlimited-purrs","tangled-beginning","feather-weather","questionable-substances","uncatchable-enemy","ball-tolls","fishy-business","spoiled-cat","cats-kingdom","getting-serious","favourite-toy","excessive-pampering","absolutely-necessary","no-toy-left-behind","ultimate-cat-parent","five-more-minutes","time-well-spent","live-here-now","one-day-one-cat","cat-owns-you"] as const;
