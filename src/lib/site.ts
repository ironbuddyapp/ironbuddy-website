const playReferrer = (campaign: string) =>
  encodeURIComponent(`utm_source=ironbuddy.fit&utm_medium=website&utm_campaign=${campaign}`);

const workoutPlayId = "com.ironbuddy.app";
const nutritionPlayId = "com.ironbuddy.nutrition";

export const siteConfig = {
  /** The brand. The two apps are named "IronBuddy: Workout Tracker" and "IronBuddy: Nutrition Tracker". */
  name: "IronBuddy",
  fullName: "IronBuddy",
  tagline: "Offline apps for people who train.",
  title: "IronBuddy: Offline Workout & Nutrition Tracker Apps",
  description:
    "IronBuddy makes offline apps for iPhone and Android for people who train: a workout tracker and a nutrition tracker. No account, no ads. Pay once.",
  /** The brand home page. The apps live on their own subdomains. */
  url: "https://ironbuddy.fit",
  locale: "en_US",
  workoutUrl: "https://workout.ironbuddy.fit",
  nutritionUrl: "https://nutrition.ironbuddy.fit",
  /**
   * `live` is the Google Play listing: the workout tracker is live there, the nutrition tracker not yet: set it to
   * true the day its listing goes public (also in nutrition site's own site.ts), then its card shows the Google
   * Play badge. Both apps are on the App Store (checked 2026-12-25, J-20261225-1): `appStoreUrl` is the canonical
   * address each public App Store page gives.
   */
  workout: {
    name: "IronBuddy: Workout Tracker",
    playStoreId: workoutPlayId,
    playStoreUrl: `https://play.google.com/store/apps/details?id=${workoutPlayId}`,
    playStoreLinkUrl: `https://play.google.com/store/apps/details?id=${workoutPlayId}&referrer=${playReferrer("brand")}`,
    live: true as boolean,
    appStoreUrl: "https://apps.apple.com/us/app/ironbuddy-workout-tracker/id6827257978",
  },
  nutrition: {
    name: "IronBuddy: Nutrition Tracker",
    playStoreId: nutritionPlayId,
    playStoreUrl: `https://play.google.com/store/apps/details?id=${nutritionPlayId}`,
    playStoreLinkUrl: `https://play.google.com/store/apps/details?id=${nutritionPlayId}&referrer=${playReferrer("brand")}`,
    live: false as boolean,
    appStoreUrl: "https://apps.apple.com/us/app/ironbuddy-nutrition-tracker/id6827691306",
  },
  playDeveloperUrl: "https://play.google.com/store/apps/developer?id=IronBuddy",
  githubUrl: "https://github.com/ironbuddyapp",
  instagramUrl: "https://www.instagram.com/ironbuddy_app/",
  tiktokUrl: "https://www.tiktok.com/@ironbuddyapp",
  youtubeUrl: "https://www.youtube.com/@IronBuddyApps",
  contactEmail: "iron.buddy.app@gmail.com",
  ogImage: "/og.jpg",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: "image/jpeg",
  ogImageAlt: "IronBuddy: Two apps. One brand. Built by lifters, for lifters. IronBuddy: Workout Tracker and IronBuddy: Nutrition Tracker for iPhone and Android.",
  freeTrialDays: 7,
} as const;
