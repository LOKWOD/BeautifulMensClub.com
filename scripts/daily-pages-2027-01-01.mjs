import { dailyBatch as previous } from "./daily-pages-2026-12-31.mjs";

const vest = "mens-sweater-vest-fit-buying-guide.html";
const fade = "how-to-grow-out-a-fade-haircut.html";
const note = "how-to-write-a-condolence-note.html";
const vestLinks = [
  ["Check how your shirt collar and neck opening sit together", "mens-dress-shirt-buying-guide.html"],
  ["Build an outfit around an existing jacket or sport coat", "blazer-sport-coat-suit-jacket-guide.html"],
  ["Compare knitwear materials, care and construction", "mens-sweater-buying-guide.html"]
];
const fadeLinks = [
  ["Pick a destination haircut that works with your natural part", "mens-haircut-guide.html"],
  ["Keep styling product matched to the result you need", "mens-hair-styling-product-guide.html"],
  ["Give the barber a separate brief if your beard needs work", "how-to-ask-for-a-beard-trim.html"]
];
const noteLinks = [
  ["Follow the family’s guidance on the service and giving", "funeral-wake-etiquette-guide.html"],
  ["Make your writing specific and keep it in your own voice", "how-to-write-a-thank-you-note.html"],
  ["Listen without steering the person’s story", "confident-conversation-guide.html"]
];
const reciprocal = (href, title, related) => related.map(([, source]) => ({ source, href, title }));

export const dailyBatch = {
  date: "2027-01-01", displayDate: "January 1, 2027", assetVersion: "20270101",
  libraryId: "field-manuals-2027-01-01", libraryTag: "NEW · JANUARY 1",
  libraryTitle: "Check the fit. Keep the length. Write the note.",
  libraryIntro: "A layered knitwear fitting, a barber brief for growing out a fade, and a condolence note someone can read without having to reply.",
  homeTitle: "Check the fit. Keep the length. Write the note.",
  homeIntro: "Three decisions made clearer: which vest works with the clothes you own, what not to cut, and how to write after a loss.",
  imageQa: { editorialImages: 0, affiliateProductImages: 0, note: "No editorial or affiliate images were added or changed; new articles and cards use text-only layouts." },
  searchConsole: {
    reportGeneratedAt: "2026-12-30", window: "2026-11-30 through 2026-12-27",
    signal: "The homepage had 10 impressions and no clicks at position 5.2, with no query rows. The sitemap snapshot downloaded December 4 recorded 293 submitted and zero indexed, with no reported errors.",
    decision: "No ranking-led topic or title change. Prioritized discovery through department and Library cards, homepage links, nine established-guide links and current sitemap entries. The older sitemap snapshot cannot establish present indexing.",
    ignored: "Single impressions on the suit-alterations, socks and conversation pages were too weak to establish demand or weak CTR."
  },
  monetization: { affiliateLinksAdded: 0, program: "Existing Amazon Associates unchanged", placement: "The vest guide serves a real buying decision without paid links. Maker references explain labeling, not which listing to buy; the other guides do not require a purchase." },
  authority: {
    action: "Created a jacket-on vest fit check, a copyable no-reset barber brief, and original condolence-note examples. Added nine reciprocal links from established guides.",
    cluster: "Layered menswear fit, barber communication, and personal correspondence after a loss.",
    opportunity: "No outreach opportunities logged or contacted."
  },
  diversity: "A Style buying and fitting decision, a Grooming maintenance handoff, and a Life writing guide address different subjects, formats and search intents.",
  surfaces: ["homepage", "Style", "Grooming", "Life", "Library search", "aggregate sitemap", "publication manifest", "content inventory", "nine reciprocal links"],
  reciprocalLinks: [
    ...previous.reciprocalLinks,
    ...reciprocal(vest, "Fit a sweater vest over your shirt and under your jacket", vestLinks),
    ...reciprocal(fade, "Grow out a fade without resetting the sides", fadeLinks),
    ...reciprocal(note, "Write a condolence note that does not ask for a reply", noteLinks)
  ],
  pages: [
    {
      slug: vest, title: "Men’s Sweater Vest Fit: What to Check Before You Buy",
      category: "STYLE", department: "style.html", homeLabel: "THE JACKET-ON FIT CHECK", portfolioLabel: "Authority-expansion",
      searchIntent: "mens sweater vest fit buying guide how should a sweater vest fit over dress shirt under blazer armholes v neck length",
      affiliateLinksExpected: 0,
      description: "Fit a men’s sweater vest over the shirt and under the jacket you actually wear. Check armholes, neck opening, hem, fabric care and return terms.",
      dek: "A sweater vest can fit perfectly on its own and still spoil a jacket. Test it as the middle layer, with the shirt and trousers you actually plan to wear.",
      notice: "Independent fitting and buying guidance. No garments were tested or ranked; manufacturer pages are specification examples.",
      takeaways: [
        "Bring the intended shirt and jacket to the fitting. A vest’s job is different under tailoring than over a casual shirt.",
        "Check the neckline, armholes and hem while moving. Size alone does not fix a shape that pinches or gapes.",
        "Read the actual care label and buy only when you can check the complete outfit within the seller’s return terms."
      ],
      sections: [
        {heading:"Decide what the vest is replacing", paragraphs:[
          "If you want another layer under a sport coat without another set of sleeves, start with a smooth, fine knit and keep the shirt collar visible. If the vest is the top layer over an Oxford or a heavier shirt, a bolder texture and a little more room can work. Those are two different fits. A relaxed knit you love over a heavy shirt may bunch up under the jacket you wear to work. Buy for the more frequent job, not the photograph that caught your eye.",
          "Try the neckline with your real collar. A V-neck leaves space for a tie and usually makes it easier to see where the shirt collar ends. A crew neck shows less shirt and puts more emphasis on the vest itself. If the V drops farther than the opening of your buttoned jacket, it may nearly disappear when the jacket is closed. That is useful if you want an unobtrusive layer, not if you bought the vest for contrast."
        ]},
        {heading:"Make three measurements mean something", paragraphs:[
          "Lay a similar knit that fits flat without stretching it. Record chest width from underarm to underarm, back length from the high shoulder to the hem, and, if comparing two vests, armhole depth measured the same way on both. Use the retailer’s instructions when comparing measurements: a chart giving body chest circumference is not a chart giving flat garment width. If the listing gives only S, M and L and you cannot try it on, ask before ordering rather than converting a guess into two returns."
        ], bullets:[
          "Chest: the front lies flat over the shirt without horizontal pulling, and the sides do not balloon when you sit.",
          "Armholes: reach across your body and forward. The edge should not press into your underarm or lift the shirt sleeve; a large open gap may show a bunch of shirt.",
          "Hem: stand, sit and reach. Look for stable coverage at your actual trouser waistband; a tight rib that hikes up or a long hem that rolls under the jacket are both reasons to try a different cut."
        ]},
        {heading:"Test the outfit in the order you wear it", paragraphs:[
          "Put on the shirt and tuck it if that is how you dress. Check the vest first with the jacket off. Then put the jacket on, button it while standing, sit, stand again and reach for an imaginary door handle. There should be no new pulling at the jacket button and no ridge that remains after you lower your arms. If the front of the shirt is creeping out at the waistband, try the trousers with the intended rise before deciding the vest alone is responsible.",
          "If one size solves the chest but leaves the armhole hanging away, try another cut. Conversely, a fine knit that fits under a jacket may feel visually too close over a thicker casual shirt. That is not a flaw if you are buying it for tailoring. Keep the outfit on long enough to see what the ribbed hem does after you have actually sat down."
        ]},
        {heading:"Choose the upkeep you will really do", paragraphs:[
          "Compare the fiber label and care instructions on the exact item. A cotton model may suit someone who wants a familiar care routine; a washable merino model is another option if its precise directions work with the laundry you do. A manufacturer that describes one merino vest as machine washable is not making that promise about every wool garment. The FTC’s care-label rule is a good reason to use the permanent label instead of relying on a generic listing badge. Follow its wash, dry and iron instructions rather than treating knits alike.",
          "Before checking out, verify whether you can try the vest indoors with tags attached, what fees a return would cost and what the seller calls unworn. Skip a vest that only works with a shirt you would need to buy, a jacket that can no longer close, or a care routine you already avoid. If your existing fine sweater fits under the jacket and the sleeves don’t bother you, there’s no need to add a vest."
        ]}
      ],
      faq: [
        ["Should a sweater vest cover my waistband?", "Check with the trousers you’ll wear. The vest should hold the coverage you want when you sit and stand without rolling or forcing you to retuck repeatedly."],
        ["Should I size up to fit a dress shirt underneath?", "Not automatically. Try the intended shirt and compare garment measurements. Look for room in motion without adding armhole gape or extra bulk."],
        ["Is a V-neck always better under a blazer?", "No. It is a useful starting point with a tie, but compare the vest and jacket openings together. A crew can work when the collars sit cleanly and you don’t want to show much shirt."]
      ],
      related: vestLinks,
      sources: [
        ["FTC: Care Labeling of Textile Wearing Apparel", "https://www.ftc.gov/legal-library/browse/rules/care-labeling-textile-wearing-apparel-certain-piece-goods", "U.S. care-label rule. Check the instructions on the actual garment."],
        ["Brooks Brothers: Cotton sweater vest", "https://www.brooksbrothers.com/supima%C2%AE-cotton-sweater-vest/MS01243.html", "A manufacturer example of a cotton knit and item-specific size and care documentation."],
        ["Brooks Brothers: Washable merino V-neck vest", "https://www.brooksbrothers.com/washable-merino-wool-v-neck-vest/DS00037.html", "An example of washable wording applying to a named merino garment, not a class-wide recommendation."]
      ]
    },
    {
      slug: fade, title: "How to Grow Out a Fade Without Starting Over",
      category: "GROOMING", department: "grooming.html", homeLabel: "THE NO-RESET BARBER BRIEF", portfolioLabel: "Authority-expansion",
      searchIntent: "how to grow out fade haircut skin fade to longer sides ask barber clean neckline ears without cutting sides men",
      affiliateLinksExpected: 0,
      description: "Grow out a fade with a barber brief that protects the shortest areas, limits cleanup and uses a fit check instead of a fixed grow-out timeline.",
      dek: "If the sides are what you need to grow, the usual cleanup can put you back where you started. Decide what can be trimmed before the clippers come out.",
      notice: "Haircut planning, not treatment for thinning, scalp symptoms or hair loss. Speak to a qualified dermatologist if the concern is a sudden change rather than the shape of a haircut.",
      takeaways: [
        "Show a picture of the target from the side as well as the front. Name the short areas that need to catch up.",
        "Give the barber separate permissions for the sides, neck edge, ears and top. “Clean it up” is not a defined amount.",
        "Judge progress by what the hair can do in your usual style, not by a promised number of weeks."
      ],
      sections: [
        {heading:"Choose a result you can point at", paragraphs:[
          "A low fade is still a fade; it is not automatically a step toward fuller sides. Start by deciding whether you want a softer outline around the ears, sides that can follow a part, or enough hair to sweep them back. A front picture usually shows the top. Bring a side view that shows the area above the temple and around the ear. If you like only one part of the reference, say so: “That side, not that top.”",
          "Set a condition rather than a date. For example, your next decision may be when the hair above the ear can lie in the direction you want without being pinned under a hat. Texture, direction and the starting cut affect what you can see and style. The barber can reassess what is possible on the day; neither a photo nor a week count promises the result."
        ]},
        {heading:"Divide the haircut into places with different permissions", paragraphs:[
          "Stand in front of a mirror before the cape goes on. Point to the shortest band you want to preserve, then the area that sticks out more than you like. They may touch, but they do not have to get the same treatment. Ask the barber to show where any cleanup would end. If a softer line requires taking length from the exact band you are trying to grow, decide whether that compromise is worth it, or leave that area alone.",
          "Give the other zones their own instructions. The neck edge can stay natural, or you can ask about a small cleanup that does not get carried up into the sides. At the ears, ask whether the outline can be left alone rather than carved farther back. On top, decide whether length matters to the final shape. Rebalancing the top can help the intermediate cut look intentional, but shortening a top you need for the target creates a new wait."
        ], bullets:[
          "Destination and side-view photo: ______",
          "Leave this growing area alone: ______",
          "Tidy only this edge, if it can be done without bringing the fade back up: ______",
          "Before changing the plan, show me where you would cut: ______"
        ]},
        {heading:"Choose between a trim, a consult, and doing nothing", paragraphs:[
          "If the shape is fine but the edges bother you, a narrow cleanup may make sense. If you can’t tell which section needs length, ask for a consult before any clipping. If the only proposed fix is to make the sides short again, wait or explicitly choose that different goal. For example: the ridge above the temple looks bulky, but the band below it is still visibly short. Tell the barber the ridge bothers you and that preserving the band takes priority; ask whether they would wait before connecting the two. Some days the useful service is an explanation, not a cut.",
          "Style the cut the way you normally wear it before the next appointment. Learn where the sides naturally part rather than using more product to force a shape that doesn’t hold. If you use a dryer, follow the American Academy of Dermatology’s general advice to use lower heat and limit excessive heat styling. This is upkeep for the hair you already have, not a method to speed up growth."
        ]},
        {heading:"Leave yourself a useful record", paragraphs:[
          "After the visit, take a front and side photo at a similar distance to your last set, in ordinary light. Write down what was trimmed and the part you agreed not to touch. This is for remembering the haircut, not for assessing hair loss. Between visits, check whether the sides are beginning to work with your everyday part or direction. If they are, bring that observation to the next consultation instead of asking for a fresh fade out of habit.",
          "If you also need a beard trim, say where the sideburn should connect and where the beard starts as a separate decision. A single word like “blend” can otherwise hand over more territory than you intended. If growing the sides turns out not to suit your routine, going back to a shorter cut is fine. The point is to make that choice deliberately, not to discover it after the cape comes off."
        ]}
      ],
      faq: [
        ["Can the barber clean up around my ears while the sides grow?", "Sometimes, but ask the barber to point out where that cleanup would stop. If it removes what you need for the new shape, skip it."],
        ["How long will a fade take to grow out?", "There’s no useful universal appointment date. Check whether the area you’re growing can lie or move the way the intended cut needs it to."],
        ["Should the top grow too?", "Only if the destination cut needs that length. If you’re unsure, ask for a visual consultation before cutting the top to balance today’s outline."]
      ],
      related: fadeLinks,
      sources: [
        ["American Academy of Dermatology: Tips for healthy hair", "https://www.aad.org/public/everyday-care/hair-scalp-care/hair/healthy-hair-tips", "Dermatologist guidance on heat styling and gentle general hair care. The haircut plan and permissions checklist are BMC editorial advice."]
      ]
    },
    {
      slug: note, title: "How to Write a Condolence Note That Doesn’t Ask for a Reply",
      category: "LIFE", department: "life.html", homeLabel: "THE THREE-LINE NOTE", portfolioLabel: "Exploration",
      searchIntent: "how to write a condolence note what to say in sympathy card to coworker friend after funeral late condolence no need to reply",
      affiliateLinksExpected: 0,
      description: "Write a condolence note for a friend, neighbor or colleague. Use original examples, respect privacy and offer specific help without asking for a reply.",
      dek: "A condolence note can be brief without feeling cold. Say what happened, add one honest detail if you have one, and end without giving the reader a job.",
      notice: "Etiquette and writing guidance. Follow the family’s preferences and do not share private information about a loss.",
      takeaways: [
        "Name the loss plainly if the recipient has shared it with you. Include one true memory or a simple acknowledgment, not a guess about how they feel.",
        "Send the note through a channel the person already uses or has invited. A private, short message is enough.",
        "Offer only help you can deliver, make it simple to accept or decline, and don’t require an acknowledgment."
      ],
      sections: [
        {heading:"Start with three lines you can stand behind", paragraphs:[
          "Line one acknowledges the loss. Line two makes the message yours, with a true detail or, if you didn’t know the person who died, a direct expression of care. Line three closes without a question or an obligation. Use the names and relationship the recipient uses; if you do not know what language they prefer, a simple “I’m so sorry” is better than the wrong label. Do not fill silence with a theory about why this happened or what happens next.",
          "For a friend: “I’m so sorry about Ron. I still remember how he remembered everyone’s coffee order the second time we came over. I’m thinking of you and your family. No reply needed.” Keep only a memory you really have. If the anecdote needs a long setup, contains a private detail, or makes the bereaved person explain something, save it for a conversation they choose to have."
        ]},
        {heading:"Match the message to how well you know them", paragraphs:[
          "For a colleague who told you about a loss: “I’m so sorry to hear about your brother. I’m thinking of you. There’s no need to answer this.” If you genuinely have authority to remove a work obligation, say exactly what you’ve taken off their plate and what they need not do. Don’t promise leave, make team-wide announcements, or name the person who died in a group channel without knowing what your colleague wants shared.",
          "For someone you know well but whose relative you never met: “I’m so sorry about your grandmother. I remember how warmly you spoke about your Sundays together. I’m thinking of you.” If even that detail isn’t yours to use, leave it out. Writing a plain, accurate note beats pretending you understood their relationship. Don’t assume the loss was expected, a relief, or experienced the same way by everyone in the family."
        ]},
        {heading:"Take one job away instead of offering a new one", paragraphs:[
          "“Let me know if you need anything” sounds generous, but it leaves the next step with the recipient. If you’re close, have useful knowledge of their routine and can actually follow through, name one low-pressure offer. “I’m going to the store Thursday. I can pick up groceries on that trip if it would help. No need to reply if not.” Do not turn silence into permission to arrive, leave food outside, invite visitors or take over an errand.",
          "If the note is for an acquaintance, a sincere acknowledgment may be the whole thing. Don’t include a performative offer you’re unlikely to keep. Where a family has asked for contributions or given a specific contact route, use that route rather than making them manage a separate gesture. A practical promise means less if it arrives with instructions for the recipient to reassure you."
        ]},
        {heading:"Send a late note without making it about being late", paragraphs:[
          "You don’t need a long apology for missing the service or learning about it later. Try: “I only just heard about Anna. I’m very sorry. I’ve been thinking about how warmly she welcomed people at the studio. I wanted you to know I remember her.” If you wrote immediately, a quiet later check-in can be appropriate, especially if you already keep in touch. A difficult date is not an appointment to impose; let the relationship guide whether to send something.",
          "Use a handwritten card if it suits the relationship and you have a reliable address. Otherwise a short private text or email is fine. Double-check the name, the recipient and any quoted memory before pressing send. Don’t copy a group thread, paste a sensitive story into a public tribute without permission, or follow up to ask if they got it. If the person never answers, the note has still done its job."
        ]}
      ],
      faq: [
        ["Can I send a condolence text instead of a card?", "Yes, if you already use that channel with the person, or they have welcomed a message there. Use a private channel unless the family requests something public."],
        ["What can I write if I didn’t know the person who died?", "Acknowledge the loss and say that you’re thinking of the recipient. A genuine line is enough; there’s no need for a memory you don’t have."],
        ["Should I say ‘no reply needed’?", "It can help, especially in a text or email. If it doesn’t sound like you, close warmly without a question and don’t chase acknowledgment later."]
      ],
      related: noteLinks,
      sources: [
        ["Cruse Bereavement Support: What to say when someone is grieving", "https://www.cruse.org.uk/understanding-grief/how-to-help-someone-with-grief/what-to-say-when-someone-is-grieving/", "Specialist guidance on personal acknowledgment, avoiding assumptions, and offering specific support."],
        ["Marie Curie: What to say when someone dies", "https://www.mariecurie.org.uk/information/grief/what-to-say-when-someone-dies", "Bereavement-support guidance on reaching out and communicating with care. Sample notes are original editorial examples."]
      ]
    }
  ]
};
