import type { ProductReview, StarCount } from "@/types";

/*
 * Demo reviews: fictional people and sample text, labelled as demo content
 * wherever they appear. Phase 2 replaces these with reviews from real orders.
 */

type Row = [author: string, location: string, rating: StarCount, title: string, body: string, date: string, helpful: number, variant?: string];

const rows: Record<string, Row[]> = {
  prd_pulse_7: [
    ["Priya S.", "Chicago, IL", 5, "Night photos without a tripod", "The main camera holds detail in a dim restaurant that my old phone turned to mush. The display is bright enough to read at noon.", "2026-11-28", 42, "256 GB"],
    ["Tom W.", "Denver, CO", 5, "Battery outlasts my day", "I finish most days with about a third left, and 45 W charging tops it up while I shower.", "2026-11-12", 18, "128 GB"],
    ["Lena F.", "Portland, OR", 4, "Excellent, but a little slippery", "Fast, clean software and a great screen. The glass back is slick, so I added a case on day one.", "2026-10-30", 9, "128 GB"],
  ],
  prd_pulse_7_lite: [
    ["Marco D.", "Miami, FL", 5, "Most of the flagship for less", "Same smooth 120 Hz screen as my partner's Pulse 7. I don't miss the third camera.", "2026-11-02", 31, "Sage"],
    ["Hana K.", "San Jose, CA", 4, "Matte back is great", "No fingerprints at all on the porcelain finish. Low light photos are fine, not amazing.", "2026-09-19", 14, "Porcelain"],
    ["Owen B.", "Boston, MA", 5, "Light and well made", "Feels much more expensive than it is. Five years of updates sealed it.", "2026-08-07", 11, "Sage"],
  ],
  prd_pulse_6a: [
    ["Grace L.", "Columbus, OH", 5, "Two days on a charge", "Bought it for my dad and he charges it every other night. Big clear text, simple setup.", "2026-11-20", 27, "Ion blue"],
    ["Sam P.", "Phoenix, AZ", 4, "Great value", "Smooth enough for everything I do. The camera is good outdoors and average indoors.", "2026-10-04", 8, "Graphite"],
    ["Ivy M.", "Raleigh, NC", 4, "Love the blue", "The ion blue looks even better in person. Wish it charged a little faster.", "2026-07-15", 6, "Ion blue"],
  ],
  prd_vector_14: [
    ["Daniel K.", "Austin, TX", 5, "Completely silent", "No fan means no noise, even exporting a few hundred photos. The screen matches my calibrated monitor closely.", "2026-11-25", 36, "16 GB / 512 GB"],
    ["Ruth A.", "Minneapolis, MN", 5, "A real all-day laptop", "Nine hours of meetings, docs and video calls and it still had battery left on the train home.", "2026-10-18", 19, "32 GB / 1 TB"],
    ["Felix N.", "Atlanta, GA", 4, "Wonderful, few ports", "Two USB-C ports is tight for my desk setup. Everything else about it is lovely.", "2026-09-02", 12, "16 GB / 512 GB"],
  ],
  prd_vector_16_pro: [
    ["Ana G.", "Los Angeles, CA", 5, "Handles 8K timelines", "Scrubbing a multicam edit is smooth and the fans stay calm unless I export.", "2026-11-30", 22],
    ["Chris T.", "Seattle, WA", 5, "That display", "Mini LED with real blacks. HDR grading on the go is now possible for me.", "2026-11-08", 15],
    ["Jonah E.", "Nashville, TN", 4, "Heavy but worth it", "At just under 2 kg it is not a couch laptop. As a portable workstation it is excellent.", "2026-10-21", 7],
  ],
  prd_vector_air_13: [
    ["Mia C.", "San Diego, CA", 5, "Lives in my tote bag", "So light I forget it is there. The champagne colour is subtle and pretty.", "2026-11-14", 24, "Champagne"],
    ["Leo R.", "Philadelphia, PA", 4, "Perfect for school", "Fast for notes, browsing and light photo edits. The speakers could be louder.", "2026-09-27", 10, "Silver"],
    ["Zoe H.", "Salt Lake City, UT", 5, "Keyboard is a joy", "Quiet, springy keys. I write a lot and this is the nicest laptop keyboard I have used.", "2026-08-30", 13, "Champagne"],
  ],
  prd_aura_pro: [
    ["Maya R.", "Seattle, WA", 5, "Flights are quiet now", "The noise cancelling adapts without that pressure feeling. I wear them for full long-haul flights.", "2026-11-22", 51, "Graphite"],
    ["Ben O.", "Chicago, IL", 5, "Comfortable for hours", "Light on the head and the cushions don't get hot. Calls sound clear on the other end.", "2026-10-29", 20, "Porcelain"],
    ["Ella J.", "Brooklyn, NY", 4, "Superb sound, chunky case", "Detailed, warm sound with deep bass. The case is bulky in a small bag.", "2026-10-03", 9, "Graphite"],
  ],
  prd_aura_studio: [
    ["Noah V.", "Burbank, CA", 5, "Honest studio sound", "Flat enough to mix on and still enjoyable for music. Detachable cable is a big plus.", "2026-11-06", 17],
    ["Ava Q.", "Detroit, MI", 4, "Beautiful finish", "The porcelain and brass look stunning. A little tight for the first week.", "2026-09-14", 6],
    ["Kai L.", "Honolulu, HI", 5, "Wide, open soundstage", "Instruments have room. My favourite headphones for slow listening at home.", "2026-08-21", 8],
  ],
  prd_drift_buds: [
    ["Rosa M.", "Houston, TX", 5, "Disappear in my ears", "Small, secure fit for runs and the case fits a coin pocket.", "2026-12-01", 29, "Carbon"],
    ["Eli S.", "Pittsburgh, PA", 4, "Great for the price", "Noise cancelling is solid on the bus. Battery is around six hours for me.", "2026-11-03", 12, "Porcelain"],
    ["June P.", "Oakland, CA", 4, "Clear calls", "People say I sound clear even on windy streets. Touch controls take practice.", "2026-09-29", 5, "Porcelain"],
  ],
  prd_orbit_watch: [
    ["Victor A.", "Dallas, TX", 5, "Titanium and light", "I forget I am wearing it while sleeping. Sleep tracking matches how I feel.", "2026-11-18", 21],
    ["Nora B.", "Charlotte, NC", 5, "Ten days of battery", "I charge it every other weekend. The sapphire display still looks new after months.", "2026-10-25", 16],
    ["Isaac W.", "Kansas City, MO", 4, "Excellent watch, few apps", "Hardware is lovely. I would like a few more third-party apps.", "2026-09-08", 4],
  ],
  prd_orbit_active: [
    ["Tara D.", "Boulder, CO", 5, "Directions on the trail", "Turn-by-turn directions on my wrist kept me on the right trail, and at 32 g I forget it is there.", "2026-11-27", 26, "Mint"],
    ["Luis F.", "San Antonio, TX", 5, "Swims and runs", "Pool lap counting is spot on and the sport band dries fast.", "2026-10-12", 11, "Ion blue"],
    ["Amy R.", "Madison, WI", 4, "Comfortable band", "Bright colour, comfortable fit. Heart rate during intervals lags a few seconds.", "2026-09-01", 6, "Ion blue"],
  ],
  prd_vista_oled_65: [
    ["Paul H.", "Scottsdale, AZ", 5, "Movie nights changed", "Perfect blacks in a dark room and motion is smooth for sport. The pedestal looks great.", "2026-12-02", 33],
    ["Mina Y.", "Irvine, CA", 5, "Gaming at 144 Hz", "Low input lag and VRR worked straight away with my console.", "2026-11-09", 18],
    ["Greg C.", "Tampa, FL", 4, "Gorgeous, watch the glare", "In a very bright room the reflections show. In the evening it is stunning.", "2026-10-15", 9],
  ],
  prd_vista_qled_55: [
    ["Sofia T.", "Sacramento, CA", 5, "Bright room hero", "Our living room gets full sun and the picture stays punchy all afternoon.", "2026-11-16", 20],
    ["Ray K.", "Louisville, KY", 4, "Simple setup", "Up and running in ten minutes. The built-in speakers are thin, so I added a soundbar.", "2026-10-01", 8],
    ["Elena V.", "Albany, NY", 4, "Great value", "Colours are vivid without looking fake. The remote is small but tidy.", "2026-08-26", 4],
  ],
  prd_halo_speaker: [
    ["Adam J.", "Richmond, VA", 5, "Fills the room", "Room tuning made a real difference in our open-plan kitchen. Clean, full sound.", "2026-11-21", 14, "Charcoal"],
    ["Lucy N.", "Providence, RI", 4, "Lovely fabric", "The chalk finish blends into the shelf. Voice pickup across the room is good.", "2026-10-07", 7, "Chalk"],
    ["Mark G.", "Omaha, NE", 4, "Good sound, setup quirks", "Pairing a second speaker took two tries. Since then it has been flawless.", "2026-09-11", 5, "Charcoal"],
  ],
  prd_halo_mini: [
    ["Iris P.", "Savannah, GA", 5, "Perfect bedside speaker", "Small, warm sound and the light ring dims at night.", "2026-11-11", 12, "Sand"],
    ["Dev S.", "Columbus, OH", 4, "Better than expected", "Surprising bass for the size. Two of them make a nice stereo pair.", "2026-10-02", 6, "Charcoal"],
    ["Clara W.", "Spokane, WA", 5, "Great gift", "Bought three for family. Setup through the app was easy for everyone.", "2026-08-19", 3, "Sand"],
  ],
  prd_stage_soundbar: [
    ["Hugo L.", "New Orleans, LA", 5, "Dialogue is finally clear", "The voice mode lifts speech without making music thin. No more subtitles.", "2026-11-26", 19],
    ["Beth A.", "Indianapolis, IN", 4, "Big sound, slim bar", "Fits under the TV perfectly. Height effects are subtle in a big room.", "2026-10-20", 7],
    ["Omar Z.", "Jersey City, NJ", 5, "One cable setup", "HDMI eARC worked first time and the TV remote controls the volume.", "2026-09-23", 6],
  ],
  prd_vanta_controller: [
    ["Jay M.", "Las Vegas, NV", 5, "No stick drift", "The Hall-effect sticks feel precise and still centre perfectly after months.", "2026-12-03", 28, "Carbon"],
    ["Kim H.", "Fremont, CA", 5, "Comfortable grip", "Long sessions without hand cramps. The porcelain version looks fantastic.", "2026-11-04", 10, "Porcelain"],
    ["Ryan F.", "Tucson, AZ", 4, "Great wireless range", "Works from across the room without lag. Triggers are a little light for me.", "2026-09-17", 5, "Carbon"],
  ],
  prd_vanta_headset: [
    ["Nate C.", "Orlando, FL", 5, "Footsteps are obvious", "Positional audio makes competitive games much easier. The mic sounds natural.", "2026-11-19", 16],
    ["Lily O.", "Baltimore, MD", 4, "Comfortable, a bit warm", "Great for long sessions, though the cushions get warm in summer.", "2026-10-09", 6],
    ["Matt E.", "Cleveland, OH", 4, "Clean mic", "Friends say I sound clearer than on my old headset. Software is basic.", "2026-08-28", 3],
  ],
  prd_vanta_mouse: [
    ["Sara B.", "Durham, NC", 5, "Feather light", "At 54 g flicks are effortless. Battery lasts weeks.", "2026-11-23", 15],
    ["Alex P.", "St. Louis, MO", 4, "Great sensor", "Tracks perfectly on every surface I tried. Side buttons could be firmer.", "2026-10-13", 4],
    ["Yuki T.", "San Francisco, CA", 5, "Fits my hand", "Medium hands, claw grip, perfect fit. The purple accent is a nice touch.", "2026-09-05", 2],
  ],
  prd_halo_hub: [
    ["Dana R.", "Milwaukee, WI", 5, "Kitchen command centre", "Timers, weather and our door cameras in one place. The 10-inch screen is easy to read.", "2026-11-15", 13],
    ["Pete L.", "Boise, ID", 4, "Helpful daily", "Morning routine with weather and calendar is great. Speaker is fine, not hi-fi.", "2026-10-06", 5],
    ["Gina S.", "Hartford, CT", 4, "No camera, no worries", "I wanted a display without a camera for the bedroom. It controls every Matter light we own.", "2026-08-24", 4],
  ],
  prd_sentry_cam: [
    ["Will T.", "Reno, NV", 5, "Clear night video", "Night footage is sharp enough to read a plate on our driveway.", "2026-11-29", 17],
    ["Olga K.", "Anchorage, AK", 4, "Easy install", "Placed it in ten minutes. Person alerts are accurate after a day of learning.", "2026-10-17", 6],
    ["Ben R.", "Fargo, ND", 4, "Local storage option", "Glad it records locally without a subscription. The app could be faster.", "2026-09-09", 3],
  ],
};

export const reviews: ProductReview[] = Object.entries(rows).flatMap(([productId, list]) =>
  list.map(([author, location, rating, title, body, date, helpfulCount, variantName], i) => ({
    id: `${productId}_r${i + 1}`,
    productId,
    author,
    location,
    rating,
    title,
    body,
    createdAt: `${date}T10:00:00.000Z`,
    variantName,
    helpfulCount,
    source: "demo" as const,
  })),
);
