import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { relative, resolve } from "node:path";

const root = resolve(process.argv[2] || ".");
const tag = "beautifulmensclub-20";
const markerStart = "<!-- BMC AFFILIATE COMMERCE -->";
const markerEnd = "<!-- END BMC AFFILIATE COMMERCE -->";
const skipDirectories = new Set([".git", "node_modules", ".wrangler"]);

const catalog = {
  watchTravelCases: [
    ["single watch travel case removable cushion small wrist", "Single-watch travel cases with removable supports", "Confirm interior width, length and height including crown and clasp, cushion circumference and firmness, closure clearance, and return conditions. Skip results lacking usable internal dimensions."],
    ["two watch travel roll separate removable cushions dividers", "Divided two-watch travel rolls and cases", "Verify each watch fits its own support without force, rigid parts cannot touch across the partition, and the closed case fits the actual luggage. Buy only if you genuinely need to carry a second watch."]
  ],
  familyPhotoBackup: [
    ["external USB hard drive for local computer backup", "External USB hard drives for an independent copy", "Compare usable capacity, connector and power needs, file-system support on the recovery computer, and seller return terms. An external drive is one copy, not a complete backup plan."]
  ],
  baseballCapFit: [
    ["adult fitted baseball cap closed back sized", "Closed-back fitted baseball caps", "Check the exact model’s size chart, crown depth, band shape, and return conditions. Skip results that don’t specify the fitted size series."],
    ["adult low profile adjustable baseball cap strapback", "Low-profile adjustable strapback caps", "Confirm the circumference range, rear closure, stated crown profile and brim clearance with glasses before ordering."]
  ],
  cordlessCurtainFit: [
    ["hand drawn rod pocket curtain panels no operating cord", "Hand-drawn rod-pocket curtain panels", "Compare finished width per panel, number of panels, drop measured from the actual hanging point, pocket opening and care. Skip cord-operated results and do not assume a panel will block light at the edges."],
    ["fixed wall mount curtain rod rod pocket curtains brackets", "Fixed wall-mounted curtain rods", "Check usable span without finials, diameter against the selected pocket, projection, support positions, substrate and documented load limits before choosing. A center bracket can change where the panels meet."]
  ],
  bodyWeightScales: [
    ["digital body weight scale basic large display", "Basic digital body-weight scales", "Compare exact capacity, displayed increment, platform size, hard-floor requirements, power and battery access, unit control, readability, seller and written return terms. A finer display is not proof of better accuracy."],
    ["high capacity body weight scale wide platform", "Wide-platform and higher-capacity scales", "Verify the stated capacity, platform dimensions, low-step geometry, edge stability, display position, floor requirements, battery access, seller and return-window repeatability check for the intended user."],
    ["bluetooth smart body weight scale weight only", "Connected body-weight scales", "Decide whether automatic logging is worth account, app, wireless, privacy and support dependencies; verify weight-only mode, user assignment, export or deletion route, power, seller and written return terms."],
  ],
  stainlessSteelSkillets: [
    ["10 inch stainless steel skillet induction", "10-inch stainless-steel skillets", "Compare the exact rim diameter, flat cooking surface, total and helper-handle geometry, construction disclosure, lid inclusion, oven and dishwasher limits, cooktop compatibility, seller and written return terms."],
    ["12 inch stainless steel frying pan induction helper handle", "12-inch stainless-steel skillets", "Verify the measured cooking surface and base fit the burner and storage, then compare loaded handling, helper handle, layer construction, lid fit, heat limits, care, seller and return-window inspection."],
    ["stainless steel skillet with lid induction", "Stainless-steel skillets with lids", "Confirm the exact pan-and-lid combination, vent and knob construction, oven limits for every component, induction statement, flat base, handle attachment, replacement support, seller and return terms."],
  ],
  turtlenecks: [
    ["mens cotton turtleneck long sleeve", "Cotton and cotton-blend turtlenecks", "Compare exact finished neck, shoulder, chest, sleeve and body measurements, full fiber percentages, knit and opacity, sewn-in care, seller and written return terms against the intended base or jacket layer."],
    ["mens merino wool turtleneck sweater", "Wool and merino-wool turtlenecks", "Verify the exact wool percentage and complete blend, collar geometry, garment measurements, knit weight when stated, skin response, care label, seller and clean indoor return-window trial; a fiber name does not prove comfort or warmth."],
    ["mens mock neck sweater long sleeve", "Mock-neck and funnel-neck knits", "Measure actual collar height and opening rather than relying on the category name, then compare torso and sleeve fit, full fiber disclosure, construction, care, seller and return terms with the complete outfit."],
  ],
  weightPlates: [
    ["olympic bumper plates pair 45 lb", "Full-diameter bumper-plate categories", "Verify exact center-hole diameter, outside diameter, thickness, weight tolerance, insert construction, drop permissions, platform requirements, seller, freight and return terms against the bar and room."],
    ["olympic cast iron weight plates pair", "Cast-iron and coated iron plate categories", "Compare bore, outside diameter, thickness, grip geometry, coating, corrosion care, sleeve and collar fit, seller, shipping condition and written return terms; iron construction does not establish calibration."],
    ["olympic change plates fractional weight plates", "Change and fractional plate categories", "Choose the smallest useful matched increment, then verify the exact bore, diameter, thickness, stated tolerance, markings, bar and collar compatibility, storage, seller and return-window inspection."],
  ],
  necklaces: [
    ["mens sterling silver chain necklace lobster clasp", "Sterling-silver chain necklaces", "Compare the exact length, width, link and clasp, then preserve the sterling representation, responsible-party mark, seller identity, care, repair route and written return terms; color and a marketplace title are not independent metal verification."],
    ["mens gold chain necklace solid plated filled", "Gold, filled and plated chain categories", "Read the complete construction before comparing: solid alloy, gold-filled, overlay and plated claims carry different metal, coating and care meanings. Match length, link, clasp, marks, seller proof and verification route to the real purchase risk."],
    ["mens stainless steel chain necklace", "Stainless-steel chain necklaces", "Verify the exact material disclosure, length, width, link, clasp, finish, skin-contact boundary, seller and return-window inspection; steel language does not establish grade, coating, hypoallergenic performance or repairability."],
  ],
  shoehorns: [
    ["long handle shoe horn men smooth edge", "Long-handled shoehorns", "Choose length from the user's real reach and dressing position, then compare blade width, curve, edge finish, handle control, storage, seller and written return terms against the actual shoes."],
    ["small travel shoe horn metal wood", "Compact travel shoehorns", "Match the blade width and curve to the narrowest shoe opening, then inspect every edge, seam and finish; compact size is useful only when the user can reach and control it without force."],
    ["mid length shoe horn handle", "Mid-length everyday shoehorns", "Use a mid-length format when seated reach needs help but a full standing handle is unnecessary; verify measured length, stiffness, grip, hanging storage, exact seller and clean return-window test."],
  ],
  watchStraps: [
    ["mens leather watch band quick release", "Leather watch straps", "Match the exact watch interface and measured lug width first, then compare strap length, taper, thickness, spring-bar diameter, buckle finish, lining, care, seller and written return terms; leather is not the default choice for repeated soaking or heavy sweat."],
    ["mens nylon watch strap watch band", "Nylon and textile watch straps", "Verify the exact pass-through or two-piece construction, measured width and length, keeper and buckle geometry, edge finish, hardware, wash instructions, watch-clearance effect, seller and return-window fit test."],
    ["mens silicone rubber watch band quick release", "Silicone and rubber watch straps", "Confirm the exact connector, lug width, strap length, hole range, thickness, keeper retention, buckle material, cleaning guidance and activity limits; a water-ready material does not change the watch case's own rating."],
  ],
  collarStays: [
    ["mens plastic collar stays replacement assorted sizes", "Plastic replacement collar stays", "Measure the shirt pocket and original first, then compare exact length, width, point shape, flex, edge finish, pair count, seller and return terms; an assortment is not proof that any piece fits."],
    ["mens stainless steel collar stays smooth edges", "Metal collar stays", "Match the documented pocket dimensions and desired stiffness, then inspect every edge and finish; reject a stay that bows, prints through, stresses stitching or needs modification."],
    ["collar stay organizer case mens dress shirt", "Collar-stay storage cases", "Choose compartments that keep matched sizes flat and labeled, protect edges and make a missing stay obvious before laundering; storage does not correct an incompatible part."],
  ],
  fabricShavers: [
    ["fabric shaver adjustable guard sweater", "Fabric shavers with adjustable guards", "Compare guard height, protective mesh, head diameter, exact material permissions, lint-chamber access, replacement parts, power, recall status, seller and written return terms; no setting guarantees compatibility with a garment."],
    ["rechargeable fabric shaver lint remover", "Rechargeable fabric shavers", "Verify the charging input, supplied cable, runtime conditions when stated, head and guard inspection, cleaning, battery end-of-life route, recall status, support and return-window hidden-patch trial."],
    ["manual sweater comb cashmere comb", "Manual sweater combs and depilling tools", "Match the tool to the exact fiber and knit, inspect every edge, test a concealed supported area and use light controlled strokes; a manual tool can still snag, thin or distort fabric."],
  ],
  wristWraps: [
    ["weightlifting wrist wraps elastic pair", "Elastic lifting wrist wraps", "Compare measured length and width, stiffness, stretch direction, left/right markings, thumb-loop instructions, closure overlap, wash care, competition rule fit, recall status, seller and written return terms."],
    ["short flexible weightlifting wrist wraps", "Shorter flexible wrist wraps", "Choose a shorter or more flexible wrap only after defining the lift and desired motion; verify exact dimensions, construction, closure, instructions and a low-load return-window rehearsal without unsupported injury-prevention claims."],
    ["stiff powerlifting wrist wraps pair", "Stiffer pressing wrist wraps", "Check current federation and event rules, measured dimensions, material, closure, inspection and replacement guidance; use the least tension that preserves normal color, warmth, sensation and control."],
  ],
  waterLeakDetectors: [
    ["water leak detector alarm wifi sensors", "Point water-leak sensors", "Map where water will actually reach the sensing surface, then compare local sound, remote alerts, battery, hub and Wi-Fi dependence, offline behavior, temperature limits, test method, support, recall status and seller terms."],
    ["whole home water flow monitor leak detector", "Whole-home flow monitors", "Verify pipe, meter, pressure, flow range, irrigation and fire-sprinkler boundaries, power and network needs, subscription, privacy, learning period, professional installation, manual, support and return terms."],
    ["automatic water shutoff valve leak detector", "Leak detectors with automatic shutoff", "Confirm exact pipe and valve compatibility, permitted installation, manual override, outage behavior and fire-sprinkler separation with a qualified professional before ordering; a smart label is not a commissioning record."],
  ],
  aftershave: [
    ["mens fragrance free aftershave balm", "Fragrance-free aftershave balms", "Compare the exact ingredient list, directions, warnings, package size and dispenser, responsible company, seller and hygiene-related return terms; fragrance-free is a label claim to verify, not a guarantee against irritation."],
    ["mens alcohol free aftershave balm", "Alcohol-free aftershave balms and lotions", "Verify the exact formula rather than assuming alcohol-free means fragrance-free, non-irritating or medically suitable; compare texture, directions, warnings, seller and return restrictions and stop if the product worsens the skin."],
    ["mens aftershave lotion unscented", "Unscented post-shave lotions", "Read the complete ingredient declaration because unscented may still include masking fragrance; compare the named routine job, directions, package identity, seller and permitted trial without treating sting or cooling as performance."],
  ],
  barbells: [
    ["olympic barbell 20kg 7 foot center knurl", "Full-size Olympic-format barbells", "Compare the exact shaft diameter, grip marks, center-knurl choice, sleeve diameter and usable length, stated bar mass and tolerance, tested load method, finish, bearing or bushing construction, warranty, recall status, seller and written return terms against the rack, plates and training plan."],
    ["olympic barbell 15kg weightlifting bar", "Shorter and lighter Olympic-format barbells", "Verify the complete outside length, shaft and sleeve geometry, stated mass, grip marks, tensile or load claim and test method, rack and plate compatibility, warranty, recall status and seller; do not infer competition approval from color or a category name."],
    ["olympic barbell collars pair", "Barbell collars for compatible sleeves", "Match the collar to the exact sleeve diameter and surface, planned lifts and maker instructions; inspect locking action, contact surfaces and wear before every session, and never treat a collar as a substitute for controlled loading and safeties."],
  ],
  barbellCollars: [
    ["olympic barbell clamp collars pair 50mm", "Lever-clamp collars for compatible Olympic-format sleeves", "Verify the exact sleeve diameter, surface and maker compatibility before ordering. Compare closure access, contact pads, pair identity, care, seller and written return terms; a strong-looking lever is not a published load rating."],
    ["olympic spring collars pair 2 inch barbell", "Spring collars for compatible Olympic-format sleeves", "Match the maker's stated sleeve size and surface, then compare handle geometry, wire condition, installation directions, seller and return terms. Retire a collar that is bent, cracked, corroded or no longer retains as documented."],
    ["iwf competition barbell collars 2.5 kg pair", "Competition-format collars when the rules and platform require them", "Confirm the current federation rules, exact collar mass, sleeve interface, approval status if claimed, pair contents, seller and documentation. Do not buy competition hardware merely for its label when a simpler training collar fits the actual job."],
  ],
  razorReplacement: [
    ["double edge safety razor blade sampler", "Double-edge razor blade samplers", "Buy only blades the razor maker identifies as compatible, keep every blade wrapped until use, load by the dull short edges as directed, record comfort without forcing extra shaves, and plan a rigid local-rule disposal container before opening the pack."],
    ["mens razor cartridge refills exact handle", "Exact-system cartridge refills", "Match the complete handle family and current maker compatibility chart, then verify sealed packaging, seller, count and return restrictions; a similar connector or shared brand name is not proof that a cartridge fits."],
    ["electric shaver replacement head foil cutter exact model", "Exact-model electric-shaver heads", "Match the complete shaver model and replacement-head identifier in the maker documentation, then verify whether the foil, cutter or rotary heads are a matched set, replacement procedure, cleaning limits, seller and support route."],
  ],
  travelToiletryKits: [
    ["mens toiletry bag dopp kit compact travel", "Compact men's toiletry bags", "Compare the exact packed exterior, opening, lining, seam and zipper construction, wet-item separation, cleaning, seller and written return terms with the real travel routine before ordering."],
    ["mens hanging toiletry bag travel", "Hanging toiletry organizers", "Verify the loaded hook and attachment, closed dimensions, pocket depth, counter and door clearance, removable clear-liquids pouch, cleaning access, seller and return-window rehearsal."],
    ["travel bottles leakproof toiletry set labeled", "Refillable travel-container sets", "Match each container material and closure to the exact product, preserve identity and warnings, check capacity against current route rules, and run an upright and sideways leak test before travel."],
  ],
  kitchenScales: [
    ["digital kitchen scale 1 gram 5 kg tare", "General-purpose digital kitchen scales", "Compare stated capacity, displayed increment, platform and bowl clearance, maker accuracy conditions, tare behavior, power, cleaning, seller and a documented return-window confidence check."],
    ["compact kitchen scale 0.1 gram food coffee", "Lower-capacity fine-resolution kitchen scales", "Use only for loads inside the exact documented range; verify that the smaller displayed increment is supported by a stated accuracy specification, stable platform, repeatability, tare, seller and return terms."],
    ["kitchen scale calibration weight test weight grams", "Identified scale-check weights", "Choose an identified documented mass appropriate to the scale and handle and store it as directed; a home comparison can reveal problems but is not accredited calibration or legal-for-trade certification."],
  ],
  homeGymFlooring: [
    ["rolled rubber home gym flooring", "Rolled rubber gym flooring", "Compare exact material, thickness, roll dimensions, weight, intended subfloors, installation method, edge treatment, cleaning, sample policy, freight, seller and written return terms before ordering a room-sized quantity."],
    ["interlocking rubber home gym floor tiles", "Interlocking rubber gym tiles", "Match exact tile dimensions and construction to the room layout, equipment feet and transitions; verify seam behavior, edge pieces, subfloor compatibility, cleaning, lot consistency, seller and return conditions."],
    ["exercise equipment floor mat treadmill bike", "Equipment-specific protective mats", "Measure the exact machine footprint and movement envelope, then verify mat dimensions, material, thickness, equipment and subfloor permissions, edge stability, cleaning, seller and return-window sample test."],
  ],
  massageGuns: [
    ["massage gun percussion massager rechargeable", "Percussion massage guns", "Compare the exact device weight, grip, speed and amplitude disclosures, controls, noise information when supplied, battery and charger identity, attachment instructions, warranty, recall status, seller and written return terms; skip unsupported treatment or recovery promises."],
    ["massage gun compact percussion massager", "Compact percussion massage guns", "Check whether the smaller housing still fits the intended hand, reach and session, then verify charge system, heat and stop instructions, supplied attachments, service route, recall status and return-window control test."],
    ["massage gun storage case replacement attachments", "Cases and exact-model attachments", "Buy only accessories the device maker identifies as compatible. Match the exact model, shaft or mount, materials, cleaning directions, storage ventilation, seller and return terms rather than assuming a similar-looking head is safe."],
  ],
  snowShovels: [
    ["wide snow pusher shovel", "Wide snow pushers", "Match the blade width and edge to the measured open route, pavement joints and usual snow, then verify handle length, gloved grip, replaceable wear parts, storage, seller and written return terms."],
    ["combination snow shovel ergonomic handle", "Combination snow shovels", "Compare usable scoop depth, blade material, handle geometry, loaded balance, surface limits, hardware, care, recall status, seller and clean return-window control test; an ergonomic label does not make an oversized load safe."],
    ["compact car emergency snow shovel", "Compact vehicle snow shovels", "Check deployed length, locking joints, glove clearance, blade control, cold-storage limits, secured vehicle storage and roadside-use boundaries before treating compact size as emergency readiness."],
  ],
  winterGloves: [
    ["mens insulated winter gloves", "Insulated everyday winter gloves", "Match the exact hand chart, insulation and shell disclosures, cuff, palm, dexterity, touchscreen claim, supplied care, seller, recall status and clean return-window task test."],
    ["mens waterproof winter gloves", "Waterproof and wet-snow gloves", "Verify the exact waterproof and wind claims, seam and insert construction, cuff interface, palm grip, drying instructions, battery-free design when intended, seller and return terms."],
    ["mens insulated winter mittens", "Insulated winter mittens", "Choose mittens when finger sharing matters more than fine control, then verify hand measurements, insulation, shell, cuff, grip surface, care, recall status and seller terms."],
  ],
  henleys: [
    ["mens short sleeve henley shirt", "Short-sleeve henleys", "Compare the exact garment measurements, neckline and placket shape, fiber percentages, knit construction, opacity, care label, seller and written return terms; a category name does not establish fit or fabric quality."],
    ["mens long sleeve henley shirt", "Long-sleeve henleys", "Match the exact sleeve, cuff, shoulder, chest and body measurements to the intended base or outer layer, then verify fiber, care, seller and clean return-window movement test."],
    ["mens waffle thermal henley shirt", "Waffle and thermal henleys", "Verify the exact knit, fiber blend, documented weight when supplied, seam and cuff construction, layering room, heat and care requirements; thermal language is not a standardized warmth rating."],
  ],
  vacuums: [
    ["upright vacuum cleaner bagged HEPA", "Upright vacuum cleaners", "Match the exact machine to carpet depth, hard-floor controls, hose reach, bag or bin access, replacement filters and parts, storage, seller and written return terms; a HEPA label alone does not describe the whole machine's leakage control."],
    ["canister vacuum cleaner hard floor carpet", "Canister vacuum cleaners", "Compare the exact floor heads, powered-brush requirements, hose and cord reach, canister clearance, bag or bin system, filter and wear-part supply, storage footprint, seller and return-window test."],
    ["cordless stick vacuum replaceable battery", "Cordless stick vacuum cleaners", "Verify the exact battery is replaceable, what runtime condition the maker states, charger and storage requirements, floor-head compatibility, filter and wear-part supply, battery recycling route, seller and return terms."],
  ],
  mattresses: [
    ["innerspring mattress adult", "Innerspring mattresses", "Verify the exact finished dimensions, layer and coil construction, permanent label, foundation compatibility, trial, delivery, old-item removal, seller and written return terms; a construction category is not a comfort or durability rating."],
    ["foam mattress adult", "Foam mattresses", "Compare the exact layer and material disclosures, finished height, base and ventilation requirements, opening and expansion instructions, trial, warranty, delivery, seller and return route; skip unsupported health claims."],
    ["hybrid mattress adult", "Hybrid mattresses", "Confirm what the exact maker means by hybrid, then verify dimensions, layers, edge and foundation requirements, permanent label, trial, warranty, delivery, seller and full exit cost before ordering."],
  ],
  cuttingBoards: [
    ["plastic cutting board nonporous dishwasher safe", "Nonporous cutting boards", "Verify the exact material, usable dimensions, heat and dishwasher limits, stability, food-contact directions, groove inspection, seller and return terms; a plastic category label is not a care instruction."],
    ["hardwood cutting board reversible", "Hardwood cutting boards", "Confirm the exact wood construction, usable area, weight, hand-wash and drying instructions, maker-approved conditioning, seam condition, seller and return terms before ordering."],
    ["large cutting board nonslip", "Stable large-format cutting boards", "Measure the counter, sink, dishwasher and storage route first, then verify flat usable area, weight, feet or permitted nonslip method, juice control, cleaning, seller and return window."],
  ],
  homeSafes: [
    ["UL listed fire resistant document safe", "Fire-resistant document safes", "Verify the exact model's current certification mark, paper-content class, tested duration, usable interior, water claim, weight, anchor instructions, seller and return terms; a marketplace title is not a rating."],
    ["UL burglary resistant home safe", "Burglary-resistant home safes", "Confirm the whole container's exact burglary certification rather than a lock-only claim, then compare usable volume, weight, anchor method, service route, insurance requirements, seller and delivery terms."],
    ["compact home safe bolt down", "Compact safes with documented anchoring", "Read the exact manual before ordering and verify factory anchor points, permitted substrate and hardware, door swing, total installed weight, qualified-installation needs, lock recovery, seller and return costs."],
  ],
  sunglasses: [
    ["mens sunglasses UV400 polarized", "UV-labeled men's sunglasses", "Verify the exact pair says UV400 or 100% UV protection, then compare coverage, bridge and temple fit, tint, polarization, screen compatibility, seller, warranty and return terms."],
    ["mens sunglasses non polarized UV400", "Non-polarized UV-labeled sunglasses", "Choose this category when polarization would interfere with required displays; still verify the exact UV label, visible-light job, frame fit, optical comfort, seller and return window."],
    ["mens prescription sunglasses frames", "Prescription-ready sunglass frames", "Confirm the exact frame supports the prescribed lens design, wrap, measurements and finished weight with the dispenser, then compare adjustment, remake, warranty and return routes."],
  ],
  dentalFloss: [
    ["dental floss waxed string ADA accepted", "String dental floss and tape", "Compare the exact strand, coating, package length, directions, seller and any ADA Seal claim; choose the format that passes contacts with control and does not repeatedly shred."],
    ["dental floss picks holders ADA accepted", "Floss holders and pre-threaded picks", "Use a holder when finger control is the constraint, then compare handle reach, strand tension, package count, directions, seller and the ability to contact both sides of each space gently."],
    ["interdental brushes assorted sizes", "Interdental brushes", "Choose a size only for spaces a dental professional identifies; verify wire, handle, size system, directions, replacement supply and seller, and never force a brush into a tight contact."],
  ],
  documentScanners: [
    ["duplex document scanner automatic feeder", "Duplex document scanners with automatic feeders", "Compare the exact paper-size and weight range, feeder capacity, duplex path, supported operating systems, local or cloud workflow, roller maintenance, warranty, seller and return-window acceptance test."],
    ["flatbed document scanner photo records", "Flatbed document scanners", "Match the bed dimensions, optical and output settings, supported originals, current drivers, included software, privacy path, maintenance, exact seller and return terms to the fragile, bound or photo material you actually own."],
    ["portable document scanner usb", "Portable document scanners", "Verify the complete paper path, power and data connection, supported devices, duplex behavior, included case or guides, driver support, local export, seller and controlled return test before treating portability as the only requirement."],
  ],
  pocketSquares: [
    ["white linen pocket square men", "White linen pocket squares", "Verify exact dimensions, fiber content, fabric weight, edge construction, care, seller and return terms against the actual jacket pocket and intended straight or peak fold."],
    ["mens silk pocket square", "Silk pocket squares", "Compare exact fiber disclosure, size, weave, opacity, edge, color, care and return terms; use the actual jacket to test soft volume, slipping and folded bulk."],
    ["mens cotton pocket square", "Cotton pocket squares", "Check exact dimensions, fabric weight, weave, print scale, edge construction, care, seller and return terms before assuming cotton will hold the intended fold."],
  ],
  tieBars: [
    ["mens tie bar tie clip", "Classic tie bars and tie clips", "Compare exact usable length, slide or spring construction, jaw clearance, inside edge finish, weight, base metal, plating, seller and return terms against one actual tie and shirt."],
    ["short tie bar narrow tie", "Short tie bars for narrow ties", "Measure the tie at the intended height and choose a bar that remains visibly shorter; verify total face length, mechanism, finish, seller and a careful fabric return test."],
    ["mens sterling silver tie bar", "Tie bars with specific metal claims", "Verify the exact metal or plating disclosure and quality mark, responsible maker, mechanism, dimensions, care, seller and return terms rather than buying from a color word or photograph."],
  ],
  shoeTrees: [
    ["mens cedar shoe trees adjustable pair", "Adjustable cedar shoe trees", "Match the exact model-specific size chart to one shoe, then compare toe and heel geometry, spring travel, surface finish, seller, warranty and return terms."],
    ["mens full toe shoe trees dress shoes", "Full-toe shoe trees", "Compare the toe block with the actual last, width and vamp volume; reject any model that distorts the upper, presses the welt or requires force to remove."],
    ["mens travel shoe trees lightweight", "Lightweight travel shoe trees", "Check exact size range, packed weight, contact surfaces, mechanism, shoe compatibility and return-window fit before treating low weight as the only criterion."],
  ],
  humidifiers: [
    ["home evaporative humidifier humidistat", "Evaporative room humidifiers", "Compare documented room and output assumptions, humidistat behavior, tank handling, wick part number and cost, cleaning access, noise, recall status, exact seller and return terms."],
    ["home ultrasonic humidifier humidistat", "Ultrasonic room humidifiers", "Verify output and control range, tank and base cleaning access, low-mineral-water plan, white-dust response, electrical label, recall status and return-window test."],
    ["digital hygrometer indoor humidity meter", "Separate room hygrometers", "Use a separate meter to check the occupied zone rather than trusting a sensor in the moist outlet stream; compare range, resolution, placement, battery and return terms without treating it as a medical instrument."],
  ],
  clothingHangers: [
    ["mens suit hangers wide shoulder trouser bar", "Wide-shoulder suit hangers", "Compare measured shoulder span, end contour, trouser-bar surface, hook construction, closet clearance, exact materials, seller and return terms against one actual suit."],
    ["mens shirt hangers slim nonslip", "Low-profile shirt hangers", "Check usable width, neck shape, edge finish, coating or grip transfer, rail spacing and the controlled one-garment return-window test before buying a bulk set."],
    ["pants hangers padded clips wood", "Trouser bars and padded-clip hangers", "Match bar width or clip span and pressure to the exact waistband or fold; inspect pads, springs, edges, hook alignment, seller and return conditions."],
  ],
  cufflinks: [
    ["mens cufflinks french cuff dress shirt", "Cufflinks for French and convertible cuffs", "Compare usable post length, closure width, face dimensions, weight and the exact shirt buttonholes before judging finish or design."],
    ["mens fixed back cufflinks", "Fixed-back and stud-style cufflinks", "Check that the fixed back passes the actual buttonholes, spans the cuff stack and remains comfortable under the jacket sleeve; verify materials, seller and returns."],
    ["mens chain link cufflinks", "Chain-link and double-sided cufflinks", "Compare both faces, chain length, closed-cuff movement, solder or link condition, exact metal disclosure, storage, seller and return terms."],
  ],
  eyebrowTools: [
    ["mens eyebrow trimmer guard", "Guarded eyebrow trimmers", "Confirm the exact model is intended for eyebrows, then compare guard lengths, head visibility, hand control, cleaning instructions, power system, recalls and return terms."],
    ["eyebrow scissors rounded tip spoolie", "Eyebrow scissors and spoolie sets", "Choose controllable rounded-tip scissors with aligned blades and a clean brush; inspect every edge and skip kits padded with unfamiliar sharp tools."],
    ["slant tip eyebrow tweezers case", "Slant-tip eyebrow tweezers", "Compare aligned tips, edge finish, grip and protective storage; use only on isolated visible hairs and keep the tool away from the eye itself."],
  ],
  weekenderBags: [
    ["mens weekender duffel bag travel", "Men’s weekender and duffel bags", "Compare the fully loaded exterior, empty weight, opening, handle and shoulder-strap geometry, exact shell and lining materials, hardware, cleaning, seller and return terms."],
    ["mens canvas weekender bag travel", "Canvas and textile weekenders", "Verify exact fiber and coating disclosures, loaded dimensions, base and corner reinforcement, zipper and strap anchors, care instructions, weather limits, seller and return window."],
    ["mens leather weekender bag travel", "Leather and leather-trim weekenders", "Compare the exact shell and trim materials, empty weight, loaded carry comfort, finish and weather limits, hardware, maker care, repair path, seller and indoor return conditions."],
  ],
  homeToolKits: [
    ["home hand tool kit basic", "Basic household hand-tool kits", "Compare named full-size tools and exact sizes rather than piece count, then verify handle and mechanism condition, manuals, recall status, storage, warranty, seller and return terms."],
    ["home screwdriver pliers wrench set", "Build-your-own hand-tool sets", "Choose only the drivers, pliers and wrenches that match recurring permitted tasks and existing fasteners; verify fit, construction, replacement support, exact seller and return window."],
    ["home tool box organizer empty", "Tool boxes and organizers", "Size storage to the owned tools, then check weight control, blade and bit separation, latch and handle construction, dry secure placement, seller and return terms."],
  ],
  medicineBalls: [
    ["medicine ball rubber weighted exercise", "Traditional medicine balls", "Match the exact weight, diameter, shell, rebound, grip and maker-authorized movements to the planned drill; verify floor, wall, cleaning, recall and return requirements."],
    ["slam ball no bounce exercise", "Low-rebound slam balls", "Confirm the exact model permits repeated slams on the intended floor, then check weight, diameter, shell, seam or valve condition, rebound behavior, warranty and return terms."],
    ["soft wall ball exercise", "Soft-shell wall balls", "Compare diameter, weight, panel and seam construction, fill stability, target and wall permissions, catching control, cleaning, seller and return window."],
  ],
  suspenders: [
    ["mens button suspenders dress trousers", "Button-end dress suspenders", "Verify the actual front-to-back adjustment range, tab material, buttonhole size, strap width, back construction and compatibility with the exact trouser-button layout."],
    ["mens clip on suspenders", "Clip-on men’s suspenders", "Compare jaw count, edge finish, spring security, strap range and waistband compatibility; clips can mark or damage delicate fabrics, so confirm seller and return terms."],
    ["mens wide work suspenders heavy duty", "Wide and workwear suspenders", "Match strap width, load, attachment, adjusters and movement to the actual work trousers and task; verify materials, hardware, care, exact seller and return window."],
  ],
  hoodies: [
    ["mens pullover hoodie cotton blend", "Men’s pullover hoodies", "Compare finished chest, body and sleeve measurements, exact shell and rib fiber percentages, hood construction, interior finish, pocket reinforcement, care label, seller and return terms."],
    ["mens full zip hoodie cotton blend", "Men’s full-zip hoodies", "Check layered fit, zipper pin, box, slider and stops, front alignment, hood and chin geometry, full textile disclosure, care, recall status and return window."],
    ["mens heavyweight hoodie fleece", "Men’s heavyweight and fleece hoodies", "Treat heavyweight as a claim until fabric weight and construction are documented; verify finished measurements, interior finish, drying burden, exact seller and permitted return trial."],
  ],
  hikingPants: [
    ["mens hiking pants quick dry", "Men’s all-purpose hiking pants", "Compare finished waist, rise, thigh, knee, inseam and hem measurements, exact fiber label, weather limits, pocket retention, care, seller and return terms."],
    ["mens convertible hiking pants", "Men’s convertible hiking pants", "Check the leg-zipper position, side identification, stored-leg bulk, bare-leg exposure, full garment measurements, fiber content, care label and exact return window."],
    ["mens rain hiking pants", "Men’s hiking rain pants", "Treat rain pants as a separate weather layer: verify the exact waterproof and breathability claim, full-zip or pull-on fit over layers, seam construction, care and current seller."],
  ],
  foamRollers: [
    ["smooth foam roller low density exercise", "Smooth lower-density foam rollers", "Compare exact diameter, length, surface material, core, maker firmness description, cleaning method, warranty, recall status and return terms; more pressure is not automatically better."],
    ["smooth high density foam roller exercise", "Smooth firmer foam rollers", "Choose only when you can control the added pressure, then verify dimensions, seam and core condition, floor interaction, cleaning instructions, seller and return window."],
    ["compact travel foam roller", "Compact and travel foam rollers", "Check usable length, diameter, packed size, stability, body-area fit, surface, cleaning, storage and the full floor footprint required for a controlled session."],
  ],
  exerciseMats: [
    ["wide exercise mat nonslip home workout", "Wide exercise mats", "Compare finished length and width, exact materials, stated footwear and floor permissions, thickness, edge behavior, cleaning, storage, recall status, seller and return terms."],
    ["folding exercise mat home workout", "Folding exercise mats", "Check panel dimensions, hinge gaps, folded size, cover and foam materials, floor interaction, cleaning instructions, carrying hardware, recall status and return window."],
    ["yoga mat nonslip exercise", "Yoga and linear exercise mats", "Verify body and movement fit, exact materials, top and bottom texture, thickness, approved cleaning, drying, storage, seller and return conditions."],
  ],
  exerciseBalls: [
    ["exercise stability ball with pump", "General exercise and stability balls", "Compare the exact nominal and maximum diameter, maker sizing and inflation method, permitted activities, load conditions, shell and plug, pump, recall status, manual, seller and return terms."],
    ["exercise ball anti burst with pump", "Exercise balls with documented slow-deflation claims", "Read what the exact maker means by anti-burst or slow deflation, then verify load and activity conditions, inflation limits, shell inspection, recall status, warranty and return window."],
    ["small exercise ball pilates", "Small exercise and Pilates balls", "Match the exact diameter and pressure range to the planned supported movement, then check material, plug, pump, cleaning, storage, model identity, instructions and seller terms."],
  ],
  kettlebells: [
    ["cast iron kettlebell fixed weight", "Fixed cast-iron kettlebells", "Match the exact weight and handle window to the planned movements, then verify casting and seam finish, base stability, coating, dimensions, recall status, seller and return terms."],
    ["competition kettlebell fixed size", "Competition-style kettlebells", "Compare handle diameter and window, body dimensions, exact mass, finish, base, rack comfort and seller terms; a common shape does not guarantee identical geometry or quality."],
    ["adjustable kettlebell weight plates", "Adjustable kettlebells", "Verify the exact range and increments, locking sequence, exposed hardware, movement and impact limits, included tools, manual, replacement support, recall status and return window."],
  ],
  bathrobes: [
    ["mens cotton terry bathrobe", "Men’s cotton-terry bathrobes", "Compare finished garment measurements, exact fiber percentages, loop construction, weight, belt and pocket reinforcement, drying routine, care label, seller and return terms."],
    ["mens waffle weave bathrobe", "Men’s waffle-weave bathrobes", "Check the exact fiber disclosure, weave density, opacity, finished length and sleeve measurements, shrinkage and care instructions, seller and indoor return window."],
    ["mens fleece bathrobe", "Men’s fleece and warm house robes", "Match warmth and bulk to the actual room, then verify fiber content, loose-sleeve control, belt construction, care label, exact product, recall status and return terms."],
  ],
  bathTowels: [
    ["cotton bath towels set", "Cotton bath towels", "Compare the exact finished dimensions, fiber percentages, loop and border construction, published weight when supplied, care information, seller and written return terms; a cotton name or luxury adjective is not an absorbency or durability test."],
    ["lightweight quick dry bath towels cotton", "Lighter quick-drying bath towels", "Verify the exact fiber disclosure, dimensions, construction and care, then judge the quick-dry claim in the actual hanging space during a permitted clean return-window test rather than treating category language as proof."],
    ["cotton bath sheets large", "Large bath sheets", "Measure body coverage, towel bar, storage and normal laundry load before sizing up, then compare exact dimensions, fiber, construction, care, seller and return terms; more area also means more wet bulk."],
  ],
  beanies: [
    ["mens wool beanie winter hat", "Men’s wool and wool-blend beanies", "Verify the exact wool or recycled-wool percentage, head measurements, knit and lining construction, coverage, supplied care instructions, seller and return terms."],
    ["mens rib knit beanie winter hat", "Men’s rib-knit winter hats", "Compare opening range, crown depth, cuff adjustment, complete fiber disclosure, recovery, seam comfort, outerwear compatibility and the exact return window."],
    ["mens windproof fleece lined beanie", "Lined and wind-resistant beanies", "Match the exact wind or weather claim to the job, then check lining material, bulk, glasses and hood fit, cleaning guidance, recall status and seller terms."],
  ],
  snowBlowers: [
    ["single stage snow blower", "Single-stage snow blowers", "Match the exact model to the surface, typical accumulation, clearing area and storage path; verify the current manual, full power configuration, recall status, controls, parts, service and return terms."],
    ["two stage snow blower", "Two-stage snow blowers", "Compare clearing width only after surface, grade, turning room, weight, drive and auger controls, skid or scraper adjustment, engine or battery system, exact manual, service and recall record."],
    ["battery snow blower", "Battery snow blowers", "Verify the exact included battery count and capacity, compatible platform, charger, cold-use and storage instructions, clearing assumptions, model identity, recall status, seller and return terms."],
  ],
  leatherJackets: [
    ["mens leather bomber jacket", "Men’s leather bomber jackets", "Compare the exact shell, lining and trim disclosure, closed layered fit, hardware, care label, repair path, seller and indoor return terms."],
    ["mens leather cafe racer jacket", "Men’s leather café-racer jackets", "Check shoulder and armhole geometry, zipped seated reach, shell and lining materials, zipper serviceability, maker care, seller and return window."],
    ["mens leather motorcycle style jacket", "Men’s motorcycle-style leather jackets", "Treat styling as fashion unless protective certification is independently verified; compare materials, fit, hardware, care, exact seller and returns."],
  ],
  loafers: [
    ["mens leather penny loafers", "Men’s penny loafers", "Compare the exact last, width options, upper and lining materials, outsole, construction, maker care, seller and indoor return terms."],
    ["mens leather tassel loafers", "Men’s tassel loafers", "Check instep and heel hold, tassel and apron construction, toe shape, full material disclosure, sole, repair path, exact seller and return window."],
    ["mens leather bit loafers", "Men’s bit loafers", "Match the hardware scale and finish to the wardrobe, then verify both-foot fit, upper and lining, outsole, maker care, seller and return conditions."],
  ],
  dressBoots: [
    ["mens leather chelsea dress boots", "Men’s Chelsea dress boots", "Compare the exact last and width options, elastic-gore recovery, heel and shaft opening, upper and lining disclosure, outsole, care, repair path, seller and indoor return terms."],
    ["mens leather chukka dress boots", "Men’s chukka dress boots", "Check eyelet count, ankle and instep volume, last shape, full material disclosure, sole, construction, maker care, exact seller and return window."],
    ["mens leather lace up dress boots", "Men’s lace-up dress boots", "Match the toe, shaft and sole to the actual dress code and weather, then verify both-foot fit, last and width, upper and lining, construction, care and returns."],
  ],
  dressShoelaces: [
    ["mens waxed round dress shoe laces replacement", "Waxed round dress-shoe laces", "Measure the current lace tip to tip and verify the exact offered length, diameter, fiber and finish, aglet size, pair count, seller and written return terms against the actual eyelets and desired bow."],
    ["mens waxed flat dress shoe laces replacement", "Waxed flat dress-shoe laces", "Compare the exact width, thickness, length, material, finish and aglets with the original lace and eyelet openings; a flat profile or dress label does not prove compatibility with every Oxford or Derby."],
    ["thin round dress shoe laces assorted lengths", "Thin dress-lace size options", "Use the measured shoe record to choose one exact length and profile, then preserve clean return rights while testing both shoes indoors; an assortment is useful only when every included specification is disclosed."],
  ],
  carryOnLuggage: [
    ["two wheel carry on luggage softside", "Two-wheel carry-on luggage", "Compare the exact overall dimensions including wheels and handles, empty weight, loaded balance, wheel and handle construction, materials, parts support, warranty, seller and return terms."],
    ["carry on spinner luggage four wheel", "Four-wheel spinner carry-ons", "Verify the complete exterior measurement, caster protection and replacement path, empty weight, handle stops, shell or textile care, exact seller and return window."],
    ["carry on travel backpack clamshell", "Clamshell carry-on travel backpacks", "Match the overall packed dimensions and empty weight to the route, then check torso and strap fit, structure, access, stowable hardware, materials, warranty and seller."],
  ],
  garmentBags: [
    ["mens suit garment bag travel", "Suit and tailored-jacket garment bags", "Compare usable interior hanging length, shoulder and hanger width, full-length gusset, fold geometry, closures, materials, packed exterior, seller and return terms."],
    ["foldable garment bag carry on", "Foldable travel garment bags", "Measure the fully packed exterior and confirm the current airline rule; then check hanger retention, fold pressure, strap anchors, zipper path, empty weight and gate-check plan."],
    ["garment duffel bag suit travel", "Garment-duffel travel bags", "Verify the actual tailoring load, central cargo volume, shoe separation, carry balance, packed dimensions, cleaning method, hardware support and return-window rehearsal."],
  ],
  foodThermometers: [
    ["instant read digital food thermometer", "Instant-read food thermometers", "Compare the exact sensor location, insertion depth, stated accuracy and response time, calibration method, heat and water limits, battery, manual, seller and return terms."],
    ["leave in oven probe food thermometer", "Leave-in probe food thermometers", "Verify the exact probe and cable temperature limits, alarm behavior, oven-door routing, cleaning method, replacement support, seller and warranty before ordering."],
    ["oven safe dial food thermometer", "Oven-safe dial food thermometers", "Match the full sensing area and stem depth to thick foods, then check calibration instructions, readable range, oven limits, construction and current seller terms."],
  ],
  chefsKnives: [
    ["8 inch chefs knife", "Eight-inch chef’s knives", "Compare blade profile, exact length and weight, handle and pinch-grip fit, material disclosure, maker sharpening guidance, warranty, seller and return terms."],
    ["7 inch chefs knife", "Seven-inch chef’s knives", "Consider the shorter format when hand control, board size or counter depth matters; verify knuckle clearance, edge profile, care and the exact selected model."],
    ["6 inch chefs knife", "Six-inch chef’s knives", "Use the compact category for small stations or users who prefer a shorter blade, then check handle security, board contact, material, maintenance and safe storage."],
  ],
  tailoredJackets: [
    ["mens navy blazer", "Men's navy blazers", "Compare shoulder, collar, chest, length and sleeve measurements, exact shell and lining fibers, construction, care label, seller and return terms."],
    ["mens wool sport coat", "Men's wool and wool-blend sport coats", "Verify the exact fiber percentages, texture, pattern scale, garment measurements, structure, lining, care instructions and current seller."],
    ["mens unstructured blazer", "Men's unstructured blazers", "Check what structure is actually removed, then compare cloth, lining, pockets, layer room, wrinkle behavior, care and return restrictions."],
  ],
  runningShoes: [
    ["mens road running shoes", "Men's road running shoes", "Compare both-foot fit, exact size and width options, intended surface, platform geometry, outsole coverage, model version, seller and indoor or permitted trial terms."],
    ["mens trail running shoes", "Men's trail running shoes", "Match lug pattern, underfoot protection, upper security and drainage to the actual terrain, then verify fit with the planned socks and inserts."],
    ["mens running shoes wide sizes", "Men's running shoes with width options", "Use the maker's current chart as a starting point, then confirm forefoot width, toe room, instep volume, heel hold, exact model, seller and return conditions."],
  ],
  pajamas: [
    ["mens cotton pajama set", "Men’s cotton pajama sets", "Compare finished garment measurements, exact fiber percentages, knit or weave, waistband construction, care label, seller and return terms."],
    ["mens flannel pajama set", "Men’s flannel pajama sets", "Check fabric weight, complete fiber disclosure, garment measurements, button and seam construction, care instructions and whether the warmth fits the actual room and bedding."],
    ["mens pajama shorts set", "Men’s short pajama sets", "Compare rise, thigh opening, top length, exact textile label, laundering instructions, package contents, seller and hygiene-related return restrictions."],
  ],
  hairStylingProducts: [
    ["mens matte hair clay", "Matte hair clays", "Compare the desired finish and hold with the exact ingredient declaration, directions, net contents, seller, sealed condition and return restrictions; a category name is not a standardized performance grade."],
    ["mens hair styling paste cream", "Hair styling pastes and creams", "Match the exact formula to hair length, density, texture and the intended amount of movement, then verify directions, warnings, fragrance, package size, seller and returns."],
    ["mens water based pomade", "Water-based hair pomades", "Check the maker's stated finish, hold and washout directions on the exact container, then compare ingredient label, net contents, seller and return terms without treating 'water-based' as a complete formula description."],
  ],
  undershirts: [
    ["mens v neck undershirt", "Men’s V-neck undershirts", "Compare neckline depth and width, shoulder and sleeve measurements, body length, exact fiber percentages, care instructions, pack count, seller and return terms."],
    ["mens crew neck undershirt", "Men’s crew-neck undershirts", "Check that the collar is meant to be visible or fully covered, then verify garment measurements, seam profile, color, fiber label, care and exact package."],
    ["mens moisture wicking undershirt", "Performance-fabric undershirts", "Verify the exact fiber composition and maker claims, then compare fit, opacity, seams, care, package variation and return restrictions without assuming one fabric suits every climate."],
  ],
  waterFlossers: [
    ["countertop water flosser adjustable pressure", "Countertop water flossers", "Compare the lowest controllable pressure, reservoir and hose handling, exact included tips, model-specific cleaning instructions, electrical label, seller and return terms."],
    ["cordless water flosser adjustable pressure", "Cordless water flossers", "Check filled weight, grip, refill access, pressure controls, charge and voltage label, water-resistance limits, exact-model manual and replacement-tip support."],
    ["water flosser replacement tips compatible model", "Model-specific replacement tips", "Match the complete handle model to the maker’s compatibility chart, then verify the tip identifier, intended use, pack contents, seller and replacement guidance."],
  ],
  polos: [
    ["mens pique polo shirt", "Men’s piqué polo shirts", "Compare finished garment measurements, exact fiber percentages, knit weight, collar and placket construction, care label, seller and return terms."],
    ["mens cotton jersey polo shirt", "Men’s jersey polo shirts", "Check shoulder, chest, sleeve, hem and length measurements, full fiber disclosure, opacity, recovery, sewn-in care and the exact selected variation."],
    ["mens long sleeve polo shirt", "Men’s long-sleeve polo shirts", "Match sleeve and cuff dimensions to the intended layer, then verify the knit, collar behavior, garment length, care instructions, seller and returns."],
  ],
  slippers: [
    ["mens closed back slippers rubber sole", "Closed-back men’s slippers", "Compare the exact size chart, heel retention, interior measurements, upper and lining disclosure, sole construction, care instructions, intended surfaces, seller and return terms."],
    ["mens backless house slippers indoor", "Backless men’s house slippers", "Match quick entry to the actual floor and route, then verify toe room, instep fit, sole flex, upper and lining materials, cleaning method and return restrictions."],
    ["mens indoor outdoor slippers", "Indoor-outdoor men’s slippers", "Confirm the exact model permits the planned outdoor use, then check tread, edge coverage, water limits, cleaning, sock-and-insert fit, seller and return window."],
  ],
  noseEarTrimmers: [
    ["mens nose ear hair trimmer washable head", "Nose and ear trimmers with guarded washable heads", "Verify the exact permitted zones, cutter housing, rinse limits, drying steps, power source, replacement-head support, warranty and seller terms."],
    ["mens nose trimmer eyebrow attachment guards", "Detail trimmers with documented eyebrow guards", "Confirm that the exact model includes the shown brow combs and states their usable lengths, permitted areas, cleaning method and replacement identifiers."],
    ["mens nose ear trimmer replaceable head travel lock", "Travel-ready nose and ear trimmers", "Check the protective cap, travel lock, battery chemistry, current travel rules, replacement-head availability, exact manual and return policy."],
  ],
  scarves: [
    ["mens wool scarf winter", "Men’s wool and wool-blend scarves", "Compare finished dimensions, exact fiber percentages, weave, edge construction, sewn-in care instructions, seller and return terms."],
    ["mens cashmere scarf", "Men’s cashmere and specialty-wool scarves", "Verify the exact specialty-fiber percentage, country of origin, dimensions, construction, care requirements and seller rather than trusting a luxury-style product title."],
    ["mens cotton scarf lightweight", "Lightweight cotton and cotton-blend scarves", "Check the complete fiber label, length, width, weave density, intended season, colorfastness instructions, care label and return window."],
  ],
  bodyGroomers: [
    ["mens body groomer adjustable guards wet dry", "Body groomers with adjustable guards", "Verify the exact permitted body zones, guard range, wet-or-dry instructions, cleaning method, replacement heads, warranty and seller terms."],
    ["mens body trimmer sensitive areas guards", "Body trimmers with zone-specific guards", "Check that the exact model and attachment expressly authorize the planned area, then compare guard retention, handling, cleaning and parts support."],
    ["mens body groomer replacement blade available", "Body groomers with replaceable cutting heads", "Confirm the exact replacement-head identifier and current support before buying; a similar-looking foil or cutter is not proof of compatibility."],
  ],
  casualJackets: [
    ["mens field jacket casual", "Men’s field jackets", "Compare finished measurements, layer room, pocket layout, shell and lining materials, weather limits, exact care guidance, seller and return terms."],
    ["mens harrington jacket", "Men’s Harrington-style jackets", "Check collar and hem construction, garment measurements, lining, closure quality, intended conditions, care instructions and the exact seller."],
    ["mens chore jacket", "Men’s chore jackets", "Compare shoulder and chest movement, straight-hem length, pocket depth, complete fiber disclosure, seam construction, cleaning and returns."],
  ],
  ties: [
    ["mens silk necktie solid", "Solid silk neckties", "Compare maximum width, total length, exact fiber disclosure, weave, construction, color accuracy, maker care guidance, seller and return terms."],
    ["mens grenadine silk tie", "Textured grenadine-style ties", "Verify the exact weave and fiber content rather than relying on the style name, then check dimensions, snag risk, construction and returns."],
    ["mens wool knit tie", "Textured wool and knit ties", "Match the fiber, texture, width, end shape and knot bulk to the season, collar, lapels and care routine you actually use."],
  ],
  workBags: [
    ["mens laptop briefcase work bag", "Men’s laptop briefcases", "Compare documented internal laptop-sleeve dimensions, loaded carry comfort, handle and strap attachment, closures, materials, care and return terms."],
    ["mens work backpack laptop professional", "Professional work backpacks", "Match the exact laptop and commute, then verify strap range, back structure, device protection, weather limits, hardware and warranty support."],
    ["mens messenger bag laptop work", "Men’s messenger work bags", "Check usable device dimensions, shoulder-strap geometry, closure control, access, lining, stress-point reinforcement and the seller’s exact return policy."],
  ],
  eyeglasses: [
    ["hard eyeglass case protective", "Protective hard eyeglass cases", "Match the interior dimensions and closure to the exact frame; a case should protect the lenses without squeezing the bridge or temples."],
    ["microfiber eyeglass lens cleaning cloth", "Microfiber lens-cleaning cloths", "Choose washable cloths intended for optical lenses, keep them free of grit and follow the lens maker's cleaning directions."],
    ["eyeglass repair kit precision screws nose pads", "Basic eyeglass repair kits", "Use only compatible screws or pads for minor maker-approved service; alignment, cracked frames and loose lenses belong with a qualified optician."],
  ],
  hairClippers: [
    ["mens hair clippers adjustable taper lever guards", "Hair clippers with a documented guard system", "Compare the exact blade range, taper control, guard measurements, hand fit, cleaning instructions, replacement parts, warranty and seller terms."],
    ["cordless hair clippers mens haircut kit", "Cordless hair-clipper kits", "Verify runtime, charge behavior, included guard sizes, charger label, blade maintenance, battery-service route and the exact model manual."],
    ["corded hair clippers mens haircut", "Corded hair clippers", "Compare blade and guard compatibility, cord length and strain relief, grip, lubrication instructions, replacement support and return terms."],
  ],
  beardTrimmers: [
    ["mens beard trimmer adjustable guards", "Beard trimmers with measured guard systems", "Compare the exact guard ladder, minimum and maximum cutting length, blade width, authorized facial zones, cleaning and oiling instructions, replacement support, warranty, seller and hygiene-return terms."],
    ["cordless beard trimmer replacement blade", "Cordless beard trimmers with supported replacement parts", "Verify runtime and charge behavior in the exact manual, then confirm the maker's blade, guard and charger identifiers, battery-service route, wet-use limits and current replacement availability."],
    ["corded beard trimmer adjustable guards", "Corded beard trimmers", "Compare the measured guard range, blade and sightline, cord length and strain relief, maker maintenance instructions, exact electrical label, replacement parts and controlled return-window test."],
  ],
  groomingMirrors: [
    ["lighted grooming mirror men magnifying", "Lighted tabletop grooming mirrors", "Compare the usable reflective area, 1x and magnified views, working distance, base footprint, hinge, light controls, exact power system, manual, recall status, seller and return terms."],
    ["wall mounted lighted magnifying mirror", "Wall-mounted magnifying grooming mirrors", "Measure eye line, arm reach, folded clearance and mounting surface, then verify the exact fasteners, wiring or plug requirements, water limits, installer boundary, warranty and return terms."],
    ["rechargeable travel lighted magnifying mirror", "Rechargeable and travel grooming mirrors", "Check usable mirror size, focal distance, packed protection, battery and charger instructions, travel lock, cleaning, replacement support, exact seller and controlled return-window test."],
  ],
  watches: [
    ["mens quartz watch", "Men's quartz watches", "Compare case width, lug-to-lug length, thickness, strap range, exact movement instructions, warranty and seller terms."],
    ["mens solar watch", "Men's solar-powered watches", "Verify the exact charging guidance, case dimensions, water-resistance instructions, service support and authorized seller."],
    ["mens automatic watch", "Men's mechanical watches", "Compare fit, caliber, stated accuracy range, power reserve, service route, water-resistance instructions and return terms."],
  ],
  umbrellas: [
    ["compact travel umbrella automatic", "Compact commuter umbrellas", "Compare closed length, weight, opening sequence, handle control and exact wind-test evidence."],
    ["mens stick umbrella automatic", "Full-length walking umbrellas", "Compare canopy measurement, shaft length, grip, tips, frame joints and repair support."],
    ["vented golf umbrella", "Wide vented umbrellas", "Compare real open size, carry burden, crowd clearance, vent construction and return terms."],
  ],
  wallets: [
    ["mens slim bifold wallet leather", "Slim bifold wallets", "Compare the exact filled dimensions, card and bill layout, leather disclosure, edge construction, seller and return terms."],
    ["mens slim card holder wallet", "Slim card-holder wallets", "Match the stated slot capacity to your edited daily load, then check access, retention, material disclosure and filled pocket fit."],
    ["mens zip wallet card cash", "Zipped card-and-cash wallets", "Verify the closed dimensions, zipper path, interior layout, materials, hardware, currency fit and exact seller details."],
  ],
  dressSocks: [
    ["mens over the calf dress socks", "Over-the-calf dress socks", "Compare the maker's size chart, height, full fiber percentages, toe construction, care label and exact seller terms."],
    ["mens crew socks lightweight", "Lightweight everyday crew socks", "Match thickness to the shoe volume, then check heel placement, cuff comfort, seam construction, laundering and return restrictions."],
    ["mens wool boot socks lightweight", "Lightweight wool-blend boot socks", "Verify the exact fiber blend, cushion zones, height, shoe fit, care directions and the conditions the manufacturer actually claims."],
  ],
  layering: [
    ["mens merino wool base layer long sleeve", "Merino-wool base layers", "Compare exact fiber percentages, garment measurements, care instructions and the weight that fits your actual activity level."],
    ["mens lightweight fleece jacket midlayer", "Lightweight fleece midlayers", "Choose enough warmth for the job without crowding the shoulders and sleeves of the outer layer."],
    ["mens waterproof breathable rain shell jacket", "Waterproof rain shells", "Verify the exact model's weather claim, seam construction, hood controls, layer room, care instructions and return terms."],
  ],
  baseLayers: [
    ["mens merino wool base layer long sleeve", "Men’s merino-wool base layers", "Compare the exact fiber percentages, fabric or garment weight, next-to-skin fit, seam placement, care label, selected size, seller and return terms."],
    ["mens synthetic base layer long sleeve", "Men’s synthetic base layers", "Match the exact polyester, nylon and elastane blend to the activity, then check fit, mapped panels, treatment claims, care, drying routine and returns."],
    ["mens wool blend base layer set", "Men’s wool-blend base-layer sets", "Verify the fiber percentage of both pieces, separate size and fit needs, waistband and cuff comfort, package contents, care instructions and exact seller."],
  ],
  safetyRazor: [
    ["double edge safety razor men closed comb", "Double-edge safety razors", "Compare head geometry, blade alignment, handle grip, loading instructions, materials and replacement-blade compatibility."],
    ["double edge razor blade sampler pack", "Double-edge blade samplers", "Use a small sampler to compare compatible blades without committing to a bulk pack before you know what suits the razor and your skin."],
    ["sensitive skin shaving cream fragrance free", "Shaving creams for a lubricated shave", "Choose a formula your skin tolerates and use enough water and lubrication to reduce needless scraping and repeated passes."],
  ],
  clothingRepair: [
    ["hand sewing kit clothing repair needles thread", "Hand-sewing clothing-repair kits", "Compare identified needle sizes and points, disclosed thread fiber and length, usable colors, sharp-tool storage, replacement supply, seller and return terms against the garments and repairs you actually own."],
    ["fabric scissors thread snips seam ripper set", "Fabric-cutting and seam-opening tools", "Choose dedicated fabric scissors, controllable thread snips and a capped seam ripper by blade finish, hand fit, storage and scrap-cloth performance; keep them away from paper, children and loose luggage."],
    ["clothing repair buttons thread patches kit", "Buttons, thread and garment-repair supplies", "Match every button, thread or patch to the exact garment fiber, construction, dimensions, stretch, care label and permitted heat; use a tailor or manufacturer repair route when structure or technical fabric raises the stakes."],
  ],
  laundryDetergent: [
    ["HE liquid laundry detergent fragrance free", "HE liquid laundry detergents", "Verify the exact HE mark, current dose chart, fragrance claim, ingredient disclosure, package control, washer-manual compatibility, seller and return terms; measure for the real load rather than filling the cap by habit."],
    ["HE powder laundry detergent fragrance free", "HE powder laundry detergents", "Compare the exact HE and temperature directions, dose measure, fragrance and ingredient disclosure, storage against humidity, package security, seller and return terms before assuming powder fits the machine and routine."],
    ["EPA Safer Choice laundry detergent fragrance free", "Safer Choice laundry detergents", "Confirm the exact product in EPA's current Safer Choice directory and check whether the separate fragrance-free designation applies; certification does not replace the garment label, washer manual or controlled wash test."],
  ],
  winterBoots: [
    ["mens waterproof leather winter boots", "Men's waterproof leather winter boots", "Verify exact-model fit, membrane or seam construction, insulation placement, outsole claims, care directions, seller and return terms."],
    ["mens insulated snow boots", "Men's insulated snow boots", "Compare sock-and-footbed fit, shaft height, liner design, weight, drying instructions and the limits of any temperature claim."],
    ["mens waterproof winter hiking boots", "Men's waterproof winter hiking boots", "Check last shape, heel control, usable tread, water-resistance disclosure, intended terrain, current seller and return window."],
  ],
  gloves: [
    ["mens leather gloves touchscreen insulated", "Men’s leather commuter gloves", "Check the maker’s hand measurements, lining and shell disclosure, cuff dimensions, exact weather claim, touchscreen construction, care instructions and return terms."],
    ["mens waterproof insulated gloves touchscreen", "Weather-protective insulated gloves", "Compare complete-glove weather claims, insulation and bulk, grip, cuff closure, touchscreen fit, exact use limits and current seller terms."],
    ["mens wool gloves touchscreen", "Men’s wool and wool-blend gloves", "Verify fiber percentages, lining, hand measurements, fingertip construction, care label, device compatibility and the seller’s return policy."],
  ],
  chinos: [
    ["mens straight fit chino pants", "Men's straight-fit chinos", "Compare the exact waist, rise, seat, thigh, knee, hem, inseam, fiber percentages, care label, seller and return terms."],
    ["mens athletic fit chino pants", "Men's athletic-fit chinos", "Verify where the extra room is placed, then compare the actual taper, rise, stretch content, care directions and finished measurements."],
    ["mens tapered chino pants", "Men's tapered chinos", "Check the upper-block measurements before judging the taper, and match the hem opening to the shoes and dress level you intend to wear."],
  ],
  casualShorts: [
    ["mens chino shorts 7 inch inseam", "Men's 7-inch chino shorts", "Compare the exact rise, finished waist, seat, thigh, opening and measured inseam, then verify fiber content, pocket retention, care, seller and return terms."],
    ["mens casual shorts 9 inch inseam", "Men's 9-inch casual shorts", "Check where the documented inseam lands on your body, then compare rise, thigh room, hem opening, materials, care burden and the current return window."],
    ["mens drawstring shorts casual", "Men's drawstring casual shorts", "Verify whether the waist is elastic, drawcord-adjusted or both, and compare finished measurements, cord security, pocket design, exact fabric, care and seller details."],
  ],
  tShirts: [
    ["mens heavyweight t shirt crew neck", "Men's heavyweight crew-neck T-shirts", "Treat heavyweight as a claim until fabric weight and construction are documented; compare finished measurements, exact fiber percentages, knit, collar, opacity, care, seller and return terms."],
    ["mens midweight cotton t shirt crew neck", "Men's midweight everyday T-shirts", "Verify the exact selected variant, finished shoulder, chest, sleeve and length measurements, full fiber disclosure, knit, care label, seller and indoor return window."],
    ["mens performance t shirt moisture wicking", "Men's performance T-shirts", "Match the exact shirt to the activity, then verify fiber percentages, documented performance claim and method, seam and collar construction, care, seller and return terms without assuming a category label proves results."],
  ],
  nailCare: [
    ["stainless steel fingernail clipper sharp curved", "Fingernail clippers", "Compare jaw size, edge alignment, lever grip, protective storage, cleaning directions, exact seller and return terms."],
    ["washable glass nail file fingernails case", "Washable fingernail files", "Check usable size, surface condition, edge finish, cleaning instructions and whether the protective case actually fits."],
    ["soft bristle nail brush hand cleaning", "Soft nail brushes", "Choose a controllable brush that can dry fully; use it for ordinary surface cleaning rather than digging beneath painful or lifted nails."],
  ],
  dressShirts: [
    ["mens white dress shirt long sleeve", "Men's white dress shirts", "Compare the exact garment measurements, collar structure, opacity, fiber percentages, care instructions, seller and return terms."],
    ["mens oxford cloth button down shirt", "Men's Oxford-cloth button-down shirts", "Check collar roll, fabric weight, garment measurements, intended tuck length, sewn-in care label and current seller details."],
    ["mens non iron dress shirt", "Men's easy-care dress shirts", "Verify what the maker means by non-iron, then compare fiber content, finish disclosure, fit, care directions and return restrictions."],
  ],
  hairDryers: [
    ["hair dryer adjustable heat speed cool shot concentrator", "Hair dryers with separate heat and speed controls", "Compare the electrical label, integral protective plug, airflow and heat controls, included concentrator, intake access, exact manual and return terms."],
    ["compact hair dryer diffuser concentrator attachments", "Compact dryers with useful attachments", "Verify the exact-model diffuser and concentrator fit, weight, storage dimensions, voltage, cord, protective device and cleaning instructions."],
    ["dual voltage travel hair dryer folding", "Dual-voltage travel hair dryers", "Confirm the voltage range on the exact electrical label and manual; a plug adapter alone does not convert voltage or make bathroom use safe."],
  ],
  underwear: [
    ["mens cotton boxer briefs", "Men's cotton boxer briefs", "Compare rise, inseam, pouch and seam layout, exact fiber percentages, waistband construction, care instructions and return restrictions."],
    ["mens cotton briefs", "Men's cotton briefs", "Check the rise, seat coverage, leg opening, fly design, fiber label, care requirements and exact seller terms."],
    ["mens woven boxers", "Men's woven boxers", "Compare rise, seat volume, side seams, fly construction, fabric label and the room available beneath your intended trousers."],
  ],
  jeans: [
    ["mens straight fit jeans", "Men's straight-fit jeans", "Compare rise, seat, thigh, knee, hem opening, fiber percentages, care instructions and exact-garment measurements."],
    ["mens athletic fit jeans", "Men's athletic-fit jeans", "Look for documented room through the seat and thigh, then verify the actual taper, rise, stretch content and return terms."],
    ["mens relaxed fit jeans", "Men's relaxed-fit jeans", "Check where the extra ease is placed, how the leg falls over your footwear and whether the finished dimensions match a pair you own."],
  ],
  belts: [
    ["mens leather dress belt", "Men's leather dress belts", "Verify the exact strap width, maker's sizing method, material disclosure, buckle construction and return terms."],
    ["mens casual leather belt", "Men's casual leather belts", "Compare loop fit, strap composition, edge treatment, hole spacing, hardware attachment and current seller details."],
    ["mens braided belt", "Men's braided belts", "Check the weave material, stretch, usable adjustment points, buckle width and compatibility with the trousers you actually wear."],
  ],
  electricToothbrushes: [
    ["electric toothbrush soft bristles pressure sensor timer", "Electric toothbrushes with pressure feedback", "Compare soft-bristled head options, the pressure signal, timer behavior, charging setup, exact-model instructions and return terms."],
    ["electric toothbrush replacement heads soft bristle", "Soft replacement brush heads", "Verify the exact handle-and-head compatibility chart, seller, bristle type, pack count and recurring cost before ordering."],
    ["ventilated electric toothbrush travel case", "Ventilated toothbrush travel cases", "Match the case to the exact handle and head, and let the brush dry before enclosing it for travel."],
  ],
  toothbrushReplacementHeads: [
    ["Philips Sonicare genuine replacement brush heads click on", "Philips Sonicare click-on replacement-head categories", "Start with the complete handle model and Philips compatibility table, then verify the exact head identifier, connector family, soft-bristle option, sealed package, seller and return restrictions; Philips One and older screw-on models are separate families."],
    ["Oral-B iO genuine replacement brush heads soft", "Oral-B iO replacement-head categories", "Use only for a documented Oral-B iO handle. Verify the exact head identifier, soft-bristle choice, sealed package, responsible company, seller and hygiene-return terms; iO heads are not the broader Oral-B connector family."],
    ["Oral-B replacement brush heads soft non iO", "Compatible non-iO Oral-B replacement-head categories", "Match the complete handle to Oral-B's current chart and exclude iO and Pulsonic when the listing is for the broader family. Verify package identity, seller, soft bristles and return limits before opening."],
  ],
  overcoats: [
    ["mens wool overcoat knee length", "Men's knee-length wool overcoats", "Verify fiber percentages, garment measurements over your real layers, construction, care instructions and return terms."],
    ["mens single breasted wool overcoat", "Men's single-breasted overcoats", "Compare closed-front fit, coat length, lining, pocket construction and the exact weather claims for each garment."],
    ["mens double breasted wool overcoat", "Men's double-breasted overcoats", "Check chest overlap, button position, seated comfort, layer room and alteration limits before buying."],
  ],
  sweaters: [
    ["mens merino wool crewneck sweater", "Men's merino-wool sweaters", "Verify the exact fiber percentages, garment measurements, knit weight, sewn-in care instructions and return terms."],
    ["mens lambswool crewneck sweater", "Men's lambswool sweaters", "Compare fiber labels, texture, layer fit, rib recovery, care demands and the seller's exact-item photographs."],
    ["mens cotton crewneck sweater", "Men's cotton sweaters", "Check the fiber label, garment measurements, knit density, laundering instructions and expected use in your climate."],
  ],
  dressTrousers: [
    ["mens wool dress pants trousers", "Men's wool and wool-blend dress trousers", "Compare finished waist, rise, seat, thigh, knee, opening and inseam measurements, then verify exact fiber percentages, lining, care label, seller and return terms."],
    ["mens washable dress pants", "Washable men's dress trousers", "Confirm what the exact care label permits, then compare upper-block measurements, complete fiber disclosure, finish claims, laundering limits and current return conditions."],
    ["mens pleated dress pants trousers", "Pleated men's dress trousers", "Check rise, waistband, seat and thigh room so the pleats stay closed at rest, then verify taper, opening, hem allowance, materials, care and seller."],
  ],
  swimTrunks: [
    ["mens swim trunks 5 inch inseam liner", "Shorter men’s swim trunks", "Compare the exact finished waist, rise, outseam, leg opening, liner construction, pocket retention, full fiber disclosure, care label, seller and return terms; an advertised inseam alone does not establish fit."],
    ["mens swim trunks 7 inch inseam liner", "Mid-length men’s swim trunks", "Check seated and swimming range, waistband security, drawcord routing, liner comfort, drainage, pocket closure, exact materials, care instructions and the permitted return-window fit test."],
    ["mens board shorts fixed waist drawcord", "Board shorts and fixed-waist swim shorts", "Match the closed waistband and rise to the actual body, then verify closure security, stretch, seam placement, pocket behavior, full textile label, care and current seller terms."],
  ],
  squatRacks: [
    ["home gym power rack squat rack", "Full power racks", "Compare the exact assembled height, width and depth, internal lifting space, anchoring requirement, compatible safeties, upright and hole system, bar and bench clearance, freight, manual, warranty, seller and return terms."],
    ["home gym half rack squat stand", "Half racks and squat stands", "Match the exact base and stabilizer footprint, spotter-arm compatibility, pull-up and storage configuration, anchoring instructions, operating envelope, parts support, seller and controlled acceptance test to the real room and lifts."],
    ["squat rack safety straps spotter arms", "Rack safety systems", "Buy safeties only after the exact rack maker documents series, upright, hole, depth and load compatibility; then compare usable catch length, adjustment, inspection, replacement support, seller and return terms."],
  ],
  walkingPads: [
    ["under desk walking pad treadmill", "Under-desk walking pads", "Compare usable belt dimensions, user limit, intended speed range, controls, electrical requirements and the exact model manual."],
    ["folding walking pad treadmill handrail", "Folding walking pads with handrails", "Verify deployed footprint, rail locking, safety key, walking-versus-running modes and manufacturer-approved storage orientation."],
    ["treadmill equipment mat walking pad", "Walking-pad equipment mats", "Match the mat to the machine footprint and floor type; a mat may protect a surface but cannot guarantee quiet operation."],
  ],
  electricShavers: [
    ["mens foil electric shaver", "Foil electric shavers", "Compare head width, pivot control, dry-or-wet permissions, cleaning method and replacement-foil support for the exact model."],
    ["mens rotary electric shaver", "Rotary electric shavers", "Compare head movement, grip, washable-parts instructions, travel lock and model-specific replacement-head availability."],
    ["mens beard trimmer adjustable guards", "Adjustable beard trimmers", "Choose a trimmer when controlled stubble or beard length matters more than a close shave; verify the usable guard range and cleaning instructions."],
  ],
  adjustableDumbbells: [
    ["dial adjustable dumbbells pair home gym", "Dial adjustable dumbbells", "Compare the full load sequence, dimensions, cradle access, current manual and recall status for the exact model."],
    ["selector pin block adjustable dumbbells pair", "Selectorized block dumbbells", "Confirm handle geometry, model-specific expansion compatibility, selector engagement and manufacturer handling rules."],
    ["plate loaded adjustable dumbbell handles collars", "Plate-loaded dumbbell handles", "Verify plate-hole diameter, sleeve length, collar system and clearance for your planned movements."],
  ],
  raincoat: [
    ["mens waterproof trench coat rain", "Men’s waterproof trench coats", "Verify the exact garment’s weather claim, seam construction, layer fit, length and care label."],
    ["mens waterproof mac raincoat", "Men’s waterproof macs", "Look for a clean silhouette with documented protection, secure closures and room for real weekday layers."],
    ["mens waterproof technical shell jacket", "Men’s technical rain shells", "Compare intended use, hood control, ventilation, seam construction, dimensions and model-specific care."],
  ],
  steamer: [
    ["handheld garment steamer removable tank", "Handheld garment steamers", "Compare filled weight, tank access, steam controls, storage and the exact model manual."],
    ["dual voltage travel garment steamer", "Travel garment steamers", "Verify dual voltage on the exact model; a plug adapter alone does not convert voltage."],
    ["standing garment steamer clothes", "Standing garment steamers", "Compare base stability, hose reach, tank handling, parts support and the space it occupies."],
  ],
  travelPower: [
    ["international travel plug adapter grounded type c g i", "Destination-matched travel plug adapters", "Verify the exact destination plug and socket, current and input limits, grounding path, retention, label, instructions, certification evidence, seller and written return terms. An adapter changes the plug interface; it does not convert voltage or frequency."],
    ["usb c travel charger 100 240v multiple port", "International-input USB-C chargers", "Confirm the exact 100-240 V input label, per-port and shared output, cable requirements, grounded or polarized needs, certification evidence, recall status, seller and return terms. A multiport total is not the output available to every port at once."],
    ["travel voltage converter transformer high wattage", "Voltage converters and transformers", "Consider this category only when an exact appliance and destination require conversion. Verify continuous and startup load, waveform, frequency and grounding limits, ventilation, instructions, seller and returns; do not infer compatibility from a wattage headline."],
  ],
  style: [
    ["mens wooden suit hangers wide shoulder", "Wooden hangers", "Use fewer, sturdier hangers that support jackets and keep shirts from collapsing."],
    ["garment steamer travel handheld", "Handheld garment steamer", "A fast answer for wrinkles when the ironing board is not coming out."],
    ["cedar shoe trees men", "Cedar shoe trees", "They help footwear dry, hold shape and make a smaller shoe rotation last longer."],
    ["shoe care kit leather men", "Leather shoe-care kit", "A brush, neutral conditioner and appropriate polish cover most basic maintenance."],
    ["reusable lint roller clothes", "Reusable lint brush", "Keep one by the door for the final thirty-second check."],
  ],
  grooming: [
    ["mens beard trimmer adjustable waterproof", "Adjustable beard trimmer", "Look for useful guard lengths, easy cleaning and a battery indicator you can trust."],
    ["safety razor shaving kit men", "Simple shaving setup", "Choose the system that makes a clean, repeatable shave easiest for your skin."],
    ["gentle facial cleanser men fragrance free", "Gentle facial cleanser", "A basic cleanser should leave skin clean without turning the routine into a chemistry set."],
    ["mens face moisturizer spf 30", "Daily moisturizer with SPF", "One dependable morning step is easier to repeat than a crowded shelf."],
    ["matte hair clay men", "Matte hair product", "Start with a small amount and add only where shape or control is needed."],
    ["mens manicure nail grooming kit", "Compact nail kit", "The unglamorous maintenance kit that quietly does real work."],
  ],
  fitness: [
    ["resistance bands set handles workout", "Resistance-band set", "Useful for warmups, travel and progressive work without filling a room."],
    ["adjustable dumbbells pair home gym", "Adjustable dumbbells", "Compare adjustment speed, usable range, footprint and warranty before buying."],
    ["exercise mat thick nonslip", "Non-slip training mat", "Enough grip and space for floor work beats elaborate branding."],
    ["pull up bar doorway no screws", "Doorway pull-up bar", "Confirm door-frame compatibility and installation requirements first."],
    ["insulated shaker bottle stainless", "Training bottle", "A bottle that cleans easily and does not leak is the one that gets used."],
  ],
  life: [
    ["mens toiletry bag dopp kit water resistant", "Travel dopp kit", "A compact layout makes the everyday routine portable without packing the bathroom."],
    ["hardcover notebook professional men", "Everyday notebook", "Use it for commitments, decisions and the thoughts that should not stay in your head."],
    ["watch box organizer men", "Watch and essentials organizer", "Give everyday carry a fixed landing place instead of losing it around the house."],
    ["travel cable organizer electronics", "Cable organizer", "Keep chargers and adapters together so travel friction does not begin at the outlet."],
  ],
  skin: [
    ["gentle facial cleanser men fragrance free", "Gentle facial cleanser", "A basic cleanser should leave skin clean without turning the routine into a chemistry set."],
    ["mens face moisturizer spf 30", "Daily moisturizer with SPF", "One dependable morning step is easier to repeat than a crowded shelf."],
    ["fragrance free face moisturizer men", "Simple nighttime moisturizer", "Choose a formula your skin tolerates well enough to use consistently."],
  ],
  sunscreen: [
    ["broad spectrum sunscreen spf 30 face fragrance free", "Broad-spectrum face sunscreens", "Compare the exact Drug Facts label, SPF, broad-spectrum status, active ingredients, directions, expiration, seller and return terms."],
    ["broad spectrum water resistant sunscreen spf 30 body", "Water-resistant body sunscreens", "Verify the exact 40- or 80-minute water-resistance statement, application directions, package size, warnings and seller."],
    ["broad spectrum sunscreen stick spf 30", "Broad-spectrum sunscreen sticks", "Check SPF, broad-spectrum and water-resistance labeling; a convenient format still requires complete, even application as directed."],
  ],
  fragrance: [
    ["mens cologne discovery sample set", "Fragrance discovery set", "Wear one sample at a time and judge the dry-down before buying a full bottle."],
    ["refillable travel perfume atomizer", "Travel atomizer", "Carry a small amount without dragging the full bottle through every trip."],
    ["unscented deodorant men", "Unscented deodorant", "Keeps the base routine from fighting with the fragrance you chose."],
  ],
  shoes: [
    ["cedar shoe trees men", "Cedar shoe trees", "They help footwear dry, hold shape and make a smaller shoe rotation last longer."],
    ["shoe care kit leather men", "Leather shoe-care kit", "A brush, neutral conditioner and appropriate polish cover most basic maintenance."],
    ["long handle shoe horn men", "Long shoe horn", "Protects heel counters and makes maintained shoes easier to put on."],
  ],
  clothesIrons: [
    ["full size steam iron auto shutoff", "Full-size steam irons", "Compare the exact temperature controls, steam-off mode, water instructions, soleplate, cord, auto-shutoff behavior and return terms."],
    ["dry iron garment temperature control", "Dry clothes irons", "A dry iron can suit wardrobes that need controlled contact heat without a built-in water tank; verify the garment labels and exact manual."],
    ["ironing board stable heat resistant cover", "Stable ironing boards", "Match board height, surface area, heat-resistant cover, rest, feet, storage and household safety to the room where pressing happens."],
  ],
  mobility: [
    ["resistance bands set mobility stretching", "Mobility bands", "A few useful resistance levels cover warmups and controlled range work."],
    ["high density foam roller", "Foam roller", "Choose a manageable density and use it as a tool, not a punishment."],
    ["exercise mat thick nonslip", "Non-slip training mat", "Enough grip and space for floor work beats elaborate branding."],
  ],
  sleep: [
    ["contoured sleep mask blackout", "Blackout sleep mask", "A comfortable light seal is more useful than decorative padding."],
    ["white noise machine bedroom", "White-noise machine", "Consistent sound can make a noisy room easier to manage."],
    ["sunrise alarm clock dimmable", "Sunrise alarm clock", "Compare light controls and a fully dimmable display before buying."],
  ],
};

function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function amazonUrl(query) {
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${tag}`;
}

function chooseCatalog(path, text) {
  const title = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(text)?.[1] || "";
  const haystack = `${path} ${title}`.toLowerCase();
  if (/shoe|loafer|boot|sneaker/.test(haystack)) return catalog.shoes;
  if (/skin|face routine|sunscreen/.test(haystack)) return catalog.skin;
  if (/fragrance|smell|scent|cologne/.test(haystack)) return catalog.fragrance;
  if (/mobility|flexibility/.test(haystack)) return catalog.mobility;
  if (/sleep|recovery/.test(haystack)) return catalog.sleep;
  if (/groom|shav|beard|skin|hair|fragrance|razor|smell|scent|cologne/.test(haystack)) return catalog.grooming.slice(0, 3);
  if (/fitness|workout|strength|training|gym|posture|conditioning|mobility|recovery|sleep/.test(haystack)) return catalog.fitness.slice(0, 3);
  if (/style|wardrobe|shirt|trouser|suit|shoe|jacket|clothing|tailor/.test(haystack)) return catalog.style.slice(0, 3);
  return catalog.life.slice(0, 3);
}

function productsFor(path, text) {
  const normalized = path.replaceAll("\\", "/").toLowerCase();
  if (normalized === "watch-travel-case-buying-fit-guide.html") return catalog.watchTravelCases;
  if (["adult-swimming-goggles-fit-care-guide.html", "theater-seating-chart-ticket-selection-guide.html"].includes(normalized)) return null;
  // Workplace protection, a demo-first racket comparison and a tool loan
  // should not receive generic shopping recommendations from the fallback.
  if (["facial-hair-respirator-fit-test-guide.html", "first-squash-racket-buying-guide.html", "how-to-borrow-and-return-a-tool.html"].includes(normalized)) return null;
  if (["dress-shoe-overshoes-rain-fit-buying-guide.html", "first-salon-manicure-plain-nails-hygiene-guide.html", "how-to-host-an-album-listening-night.html"].includes(normalized)) return null;
  if (["bench-press-spotter-handoff-guide.html", "power-outage-headlamp-lantern-buying-guide.html", "first-clothing-swap-fit-condition-guide.html"].includes(normalized)) return null;
  // January 1: avoid fallback shopping modules on the fitting, barber and condolence pages.
  if (["mens-sweater-vest-fit-buying-guide.html", "how-to-grow-out-a-fade-haircut.html", "how-to-write-a-condolence-note.html"].includes(normalized)) return null;
  // Exact-fit appointments, florist-selected attachments and callback scripts
  // should not acquire unrelated category links from the keyword fallback.
  if (["adult-hockey-skate-fit-buying-guide.html", "how-to-wear-a-boutonniere.html", "how-to-leave-a-useful-voicemail.html"].includes(normalized)) return null;
  if (normalized === "family-photo-archive-backup-restore-guide.html") return catalog.familyPhotoBackup;
  if (["adult-bike-helmet-buying-fit-guide.html", "what-to-wear-for-a-video-interview.html"].includes(normalized)) return null;
  if (normalized === "mens-baseball-cap-fitting-buying-guide.html") return catalog.baseballCapFit;
  if (["fragrance-free-vs-unscented-grooming-labels.html", "how-to-host-a-first-book-club-meeting.html"].includes(normalized)) return null;
  if (normalized === "how-to-measure-for-curtains.html") return catalog.cordlessCurtainFit;
  if (["adult-beginner-swim-lessons-guide.html", "how-to-ask-for-a-beard-trim.html"].includes(normalized)) return null;
  // No category fallback for exact-part triage or non-shopping editorial.
  if (["jacket-zipper-slider-replacement-guide.html", "gym-work-in-equipment-sharing-guide.html", "how-to-ask-for-a-professional-reference.html"].includes(normalized)) return null;
  if (normalized === "travel-plug-adapter-voltage-compatibility-guide.html") return catalog.travelPower;
  if (["guest-wifi-access-home-network-handoff-plan.html", "mens-trouser-hem-break-tailor-brief-guide.html"].includes(normalized)) return null;
  if (normalized === "body-weight-scale-buying-measurement-guide.html") return catalog.bodyWeightScales;
  if (["mens-tie-knot-selection-fit-guide.html", "household-chore-ownership-handoff-system.html"].includes(normalized)) return null;
  if (normalized === "stainless-steel-skillet-buying-use-guide.html") return catalog.stainlessSteelSkillets;
  if (normalized === "home-gym-measurement-clearance-planner.html" || normalized === "gift-wrapping-present-handoff-guide.html") return null;
  if (normalized === "mens-turtleneck-buying-fit-guide.html") return catalog.turtlenecks;
  if (["house-sitter-handoff-checklist.html", "how-to-end-a-conversation-gracefully.html"].includes(normalized)) return null;
  if (normalized === "weight-plate-buying-compatibility-storage-guide.html") return catalog.weightPlates;
  if (["mens-knitwear-storage-clothes-moth-prevention-guide.html", "household-lithium-ion-battery-charging-storage-plan.html"].includes(normalized)) return null;
  if (normalized === "mens-chain-necklace-buying-guide.html") return catalog.necklaces;
  if (["credit-card-autopay-control-file.html", "tea-service-for-guests-plan.html"].includes(normalized)) return null;
  if (["ankle-weights-buying-use-guide.html", "cooking-oil-grease-fire-prevention-response-plan.html"].includes(normalized)) return null;
  if (normalized === "mens-shoehorn-buying-use-guide.html") return catalog.shoehorns;
  if (["lifting-straps-buying-use-guide.html", "brunch-hosting-timing-food-safety-plan.html"].includes(normalized)) return null;
  if (normalized === "mens-bath-towel-buying-care-guide.html") return catalog.bathTowels;
  if (["pantry-inventory-rotation-system.html", "classical-concert-etiquette-first-visit-guide.html"].includes(normalized)) return null;
  if (normalized === "mens-watch-strap-buying-replacement-guide.html") return catalog.watchStraps;
  if (["balance-training-practice-progression-guide.html", "family-emergency-communication-plan.html"].includes(normalized)) return null;
  if (normalized === "clothes-iron-buying-use-guide.html") return catalog.clothesIrons;
  if (["earwax-ear-cleaning-decision-guide.html", "paper-shredder-document-disposal-workflow.html"].includes(normalized)) return null;
  if (normalized === "mens-collar-stay-buying-use-guide.html") return catalog.collarStays;
  if (["mens-at-home-teeth-whitening-buying-use-guide.html", "wood-burning-fireplace-chimney-annual-safety-plan.html"].includes(normalized)) return null;
  if (normalized === "fabric-shaver-knitwear-depilling-guide.html") return catalog.fabricShavers;
  if (normalized === "wrist-wrap-buying-use-guide.html") return catalog.wristWraps;
  if (normalized === "home-water-leak-detector-buying-response-plan.html") return catalog.waterLeakDetectors;
  if (normalized === "mens-aftershave-buying-guide.html") return catalog.aftershave;
  if (normalized === "winter-tire-buying-changeover-record.html" || normalized === "mens-dress-shoe-repair-resole-guide.html") return null;
  if (normalized === "olympic-barbell-buying-rack-fit-guide.html") return catalog.barbells;
  if (normalized === "barbell-collar-buying-compatibility-guide.html") return catalog.barbellCollars;
  if (["home-garage-door-safety-manual-release-plan.html", "home-espresso-machine-buying-setup-guide.html"].includes(normalized)) return null;
  if (normalized === "electric-toothbrush-replacement-head-guide.html") return catalog.toothbrushReplacementHeads;
  if (["holiday-leftovers-cooling-freezing-reheating-file.html", "winter-guest-arrival-coat-boot-exit-plan.html"].includes(normalized)) return null;
  if (normalized === "razor-blade-shaver-head-replacement-disposal-guide.html") return catalog.razorReplacement;
  if (normalized === "sidewalk-ice-control-deicer-plan.html") return null;
  if (normalized === "mens-travel-toiletry-bag-packing-guide.html") return catalog.travelToiletryKits;
  if (normalized === "kitchen-scale-buying-verification-guide.html") return catalog.kitchenScales;
  if (normalized === "guest-bathroom-readiness-reset-checklist.html") return null;
  if (normalized === "home-gym-flooring-buying-installation-guide.html") return catalog.homeGymFlooring;
  if (normalized === "homeowners-insurance-renewal-comparison-file.html" || normalized === "mens-shaving-cream-soap-buying-guide.html") return null;
  if (["mens-wardrobe-condition-repair-replace-audit.html", "home-hvac-filter-buying-replacement-log.html", "mens-skin-change-photo-dermatology-visit-guide.html"].includes(normalized)) return null;
  if (normalized === "massage-gun-buying-use-guide.html") return catalog.massageGuns;
  if (normalized === "mens-home-hair-color-gray-blending-guide.html" || normalized === "year-end-service-thank-you-holiday-tipping-plan.html") return null;
  if (normalized === "snow-shovel-buying-use-guide.html") return catalog.snowShovels;
  if (normalized === "home-aed-readiness-guide.html" || normalized === "mens-office-holiday-party-style-guide.html") return null;
  if (normalized === "mens-winter-gloves-buying-guide.html") return catalog.winterGloves;
  if (normalized === "grip-strength-dynamometer-buying-measurement-guide.html" || normalized === "after-dinner-coffee-service-plan.html") return null;
  if (normalized === "mens-henley-buying-guide.html") return catalog.henleys;
  if (normalized === "strength-training-deload-guide.html" || normalized === "restaurant-reservation-etiquette-guide.html") return null;
  if (normalized === "vacuum-cleaner-buying-maintenance-guide.html") return catalog.vacuums;
  if (normalized === "dry-mouth-symptom-medicine-oral-care-guide.html" || normalized === "how-to-be-a-good-plus-one-guide.html") return null;
  if (normalized === "mattress-buying-delivery-return-guide.html") return catalog.mattresses;
  if (normalized === "exercise-heart-rate-measurement-interpretation-guide.html" || normalized === "museum-gallery-visit-etiquette-guide.html") return null;
  if (normalized === "cutting-board-buying-food-safety-guide.html") return catalog.cuttingBoards;
  if (normalized === "clothing-stain-removal-field-guide.html" || normalized === "gym-bag-packing-hygiene-system.html") return null;
  if (normalized === "home-safe-buying-installation-guide.html") return catalog.homeSafes;
  if (normalized === "tongue-cleaner-buying-use-guide.html" || normalized === "suspension-trainer-buying-anchor-guide.html") return null;
  if (normalized === "home-squat-rack-buying-setup-guide.html") return catalog.squatRacks;
  if (normalized === "mens-otc-acne-routine-guide.html" || normalized === "travel-insurance-comparison-claim-file.html") return null;
  if (normalized === "personal-trainer-consultation-contract-checklist.html" || normalized === "home-lighting-specification-buying-guide.html") return null;
  if (normalized === "mens-laundry-detergent-buying-dosing-guide.html") return catalog.laundryDetergent;
  if (normalized === "gift-receipt-return-refund-file.html" || normalized === "home-gym-equipment-inspection-maintenance-log.html") return null;
  if (normalized === "mens-clothing-repair-kit-buying-guide.html") return catalog.clothingRepair;
  if (normalized === "mens-shaving-irritation-razor-bump-plan.html" || normalized === "dinner-party-dietary-allergen-handoff-plan.html") return null;
  if (normalized === "mens-sunglasses-buying-guide.html") return catalog.sunglasses;
  if (normalized === "cold-weather-walking-plan.html" || normalized === "household-key-access-control-system.html") return null;
  if (normalized === "dental-floss-interdental-cleaner-buying-guide.html") return catalog.dentalFloss;
  if (normalized === "mens-suit-fabric-buying-guide.html" || normalized === "home-appliance-service-visit-checklist.html") return null;
  if (normalized === "home-document-scanner-buying-workflow-guide.html") return catalog.documentScanners;
  if (normalized === "strength-exercise-substitution-record.html" || normalized === "dinner-party-seating-service-plan.html") return null;
  if (normalized === "mens-face-moisturizer-buying-guide.html" || normalized === "personal-net-worth-statement-annual-review.html") return null;
  if (normalized === "mens-t-shirt-buying-guide.html") return catalog.tShirts;
  if (normalized === "repair-or-replace-major-appliance-decision-file.html" || normalized === "home-entryway-reset-system.html") return null;
  if (normalized === "mens-casual-shorts-buying-guide.html") return catalog.casualShorts;
  if (normalized === "recurring-subscription-audit-cancellation-file.html" || normalized === "mens-garment-measurement-size-comparison-guide.html") return null;
  if (normalized === "mens-lighted-grooming-mirror-buying-guide.html") return catalog.groomingMirrors;
  if (normalized === "strength-training-program-progression-record.html" || normalized === "cheese-board-hosting-food-safety-plan.html") return null;
  if (normalized === "mens-beard-trimmer-buying-guide.html") return catalog.beardTrimmers;
  if (normalized === "home-electrical-panel-circuit-directory-shutoff-file.html" || normalized === "sandbag-training-bag-buying-setup-guide.html") return null;
  if (normalized === "mens-pocket-square-buying-folding-guide.html") return catalog.pocketSquares;
  if (normalized === "mortgage-loan-estimate-closing-disclosure-review-file.html" || normalized === "mens-shaving-brush-buying-care-guide.html") return null;
  if (normalized === "mens-tie-bar-buying-guide.html") return catalog.tieBars;
  if (normalized === "medical-bill-eob-review-appeal-file.html" || normalized === "dip-station-buying-setup-guide.html") return null;
  if (normalized === "mens-shoe-tree-buying-guide.html") return catalog.shoeTrees;
  if (normalized === "annual-credit-report-review-dispute-file.html" || normalized === "mens-body-wash-buying-guide.html") return null;
  if (normalized === "home-humidifier-buying-cleaning-guide.html") return catalog.humidifiers;
  if (normalized === "household-food-recall-response-file.html" || normalized === "return-to-strength-training-after-break.html") return null;
  if (normalized === "mens-clothing-hanger-buying-guide.html") return catalog.clothingHangers;
  if (normalized === "passport-renewal-travel-document-file.html") return null;
  if (normalized === "mens-cufflinks-buying-guide.html") return catalog.cufflinks;
  if (normalized === "mens-eyebrow-grooming-trimmer-guide.html") return catalog.eyebrowTools;
  if (normalized === "credit-card-billing-error-dispute-file.html") return null;
  if (normalized === "mens-weekender-bag-buying-guide.html") return catalog.weekenderBags;
  if (normalized === "home-tool-kit-buying-setup-guide.html") return catalog.homeToolKits;
  if (normalized === "exercise-ball-buying-use-guide.html") return catalog.exerciseBalls;
  if (normalized === "beneficiary-designation-review-checklist.html" || normalized === "mens-shampoo-buying-guide.html") return null;
  if (normalized === "mens-garment-bag-buying-guide.html") return catalog.garmentBags;
  if (normalized === "pay-stub-wage-error-documentation-checklist.html" || normalized === "jump-rope-buying-use-guide.html") return null;
  if (normalized === "medicine-ball-buying-use-guide.html") return catalog.medicineBalls;
  if (normalized === "car-crash-documentation-insurance-claim-file.html" || normalized === "coffee-grinder-buying-guide.html") return null;
  if (normalized === "mens-suspenders-buying-guide.html") return catalog.suspenders;
  if (normalized === "thanksgiving-dinner-hosting-food-safety-plan.html" || normalized === "weighted-vest-buying-use-guide.html") return null;
  if (normalized === "mens-hoodie-buying-guide.html") return catalog.hoodies;
  if (normalized === "missing-package-delivery-claim-file.html" || normalized === "weightlifting-belt-buying-use-guide.html") return null;
  if (normalized === "mens-hiking-pants-buying-guide.html") return catalog.hikingPants;
  if (normalized === "apartment-move-in-inspection-handoff-checklist.html" || normalized === "mens-facial-cleanser-buying-guide.html") return null;
  if (normalized === "exercise-mat-buying-guide.html") return catalog.exerciseMats;
  if (normalized === "household-records-retention-shredding-system.html" || normalized === "mens-comb-hairbrush-buying-guide.html") return null;
  if (normalized === "foam-roller-buying-use-guide.html") return catalog.foamRollers;
  if (normalized === "lost-wallet-id-recovery-plan.html" || normalized === "mens-flannel-shirt-buying-guide.html") return null;
  if (normalized === "kettlebell-buying-safety-guide.html") return catalog.kettlebells;
  if (normalized === "public-wifi-travel-device-security-checklist.html" || normalized === "mens-wedding-band-buying-guide.html") return null;
  if (normalized === "mens-bathrobe-buying-guide.html") return catalog.bathrobes;
  if (normalized === "doctor-visit-preparation-follow-up-checklist.html" || normalized === "moving-day-first-night-plan.html") return null;
  if (normalized === "mens-beanie-winter-hat-buying-guide.html") return catalog.beanies;
  if (normalized === "gym-membership-contract-cancellation-checklist.html" || normalized === "mens-lip-balm-buying-guide.html") return null;
  if (normalized === "snow-blower-buying-safety-guide.html") return catalog.snowBlowers;
  if (normalized === "mens-dress-boots-buying-guide.html") return catalog.dressBoots;
  if (normalized === "mens-dress-shoelace-buying-lacing-guide.html") return catalog.dressShoelaces;
  if (["athletic-mouthguard-buying-fit-care-guide.html", "qr-code-payment-link-verification-recovery-guide.html"].includes(normalized)) return null;
  if (normalized === "household-warranty-product-registration-system.html" || normalized === "mouthwash-buying-guide.html") return null;
  if (normalized === "strength-training-rpe-reps-in-reserve-log.html" || normalized === "clothing-care-label-guide.html") return null;
  if (normalized === "mens-leather-jacket-buying-guide.html") return catalog.leatherJackets;
  if (normalized === "home-improvement-change-order-payment-control.html" || normalized === "jet-lag-adjustment-arrival-plan.html") return null;
  if (normalized === "paycheck-withholding-checkup-guide.html" || normalized === "mens-heated-jacket-vest-buying-guide.html") return null;
  if (normalized === "pull-up-bar-buying-installation-guide.html") return [catalog.fitness[3], catalog.fitness[0], catalog.fitness[2]];
  if (normalized === "carry-on-luggage-buying-guide.html") return catalog.carryOnLuggage;
  if (normalized === "contact-lens-care-hygiene-guide.html" || normalized === "frozen-pipe-prevention-thawing-guide.html") return null;
  if (normalized === "food-thermometer-buying-calibration-guide.html") return catalog.foodThermometers;
  if (normalized === "mens-suit-alterations-guide.html" || normalized === "retirement-account-rollover-checklist.html") return null;
  if (normalized === "home-air-purifier-buying-guide.html" || normalized === "fitness-tracker-buying-guide.html" || normalized === "auto-repair-estimate-invoice-checklist.html") return null;
  if (normalized === "mens-hair-loss-evidence-doctor-visit-guide.html" || normalized === "tuxedo-rental-vs-buying-guide.html" || normalized === "charity-donation-verification-checklist.html") return null;
  if (normalized === "chefs-knife-buying-guide.html") return catalog.chefsKnives;
  if (normalized === "health-insurance-plan-comparison-checklist.html" || normalized === "adjustable-weight-bench-buying-guide.html") return null;
  if (normalized === "blazer-sport-coat-suit-jacket-guide.html") return catalog.tailoredJackets;
  if (normalized === "home-drinking-water-filter-decision-guide.html" || normalized === "rental-car-pickup-return-checklist.html") return null;
  if (normalized === "mens-running-shoe-buying-guide.html") return catalog.runningShoes;
  if (normalized === "home-energy-bill-audit-upgrade-plan.html" || normalized === "job-offer-comparison-checklist.html") return null;
  if (normalized === "mens-pajamas-buying-guide.html") return catalog.pajamas;
  if (normalized === "protein-powder-label-certification-guide.html" || normalized === "zero-proof-hosting-guide.html") return null;
  if (normalized === "mens-hair-styling-product-guide.html") return catalog.hairStylingProducts;
  if (normalized === "auto-insurance-renewal-review-checklist.html" || normalized === "wall-art-hanging-plan.html") return null;
  if (normalized === "mens-undershirt-buying-guide.html") return catalog.undershirts;
  if (normalized === "stationary-exercise-bike-buying-setup-guide.html" || normalized === "checking-account-fee-overdraft-review-checklist.html") return null;
  if (normalized === "mens-water-flosser-buying-guide.html") return catalog.waterFlossers;
  if (normalized === "portable-space-heater-buying-safety-plan.html" || normalized === "flight-delay-cancellation-checklist.html") return null;
  if (normalized === "mens-polo-shirt-buying-guide.html") return catalog.polos;
  if (normalized === "medicine-cabinet-inventory-storage-disposal-plan.html" || normalized === "calendar-invite-etiquette-guide.html") return null;
  if (normalized === "mens-slipper-buying-guide.html") return catalog.slippers;
  if (normalized === "cardio-intensity-talk-test-guide.html" || normalized === "roadside-emergency-kit-breakdown-plan.html") return null;
  if (normalized === "mens-nose-ear-hair-trimmer-buying-guide.html") return catalog.noseEarTrimmers;
  if (normalized === "home-dehumidifier-buying-moisture-plan.html" || normalized === "contractor-estimate-comparison-checklist.html") return null;
  if (normalized === "mens-scarf-buying-guide.html") return catalog.scarves;
  if (normalized === "clothes-dryer-vent-safety-plan.html" || normalized === "hospital-visit-etiquette-guide.html") return null;
  if (normalized === "mens-body-groomer-buying-guide.html") return catalog.bodyGroomers;
  if (normalized === "refrigerator-freezer-food-safety-plan.html" || normalized === "coffee-brewing-ratio-guide.html") return null;
  if (normalized === "mens-casual-jacket-buying-guide.html") return catalog.casualJackets;
  if (normalized === "power-strip-extension-cord-safety-guide.html" || normalized === "how-to-give-constructive-feedback.html") return null;
  if (normalized === "mens-tie-buying-guide.html") return catalog.ties;
  if (normalized === "strength-training-rest-period-guide.html" || normalized === "debt-collection-contact-checklist.html") return null;
  if (normalized === "mens-fragrance-buying-guide.html") return catalog.fragrance;
  if (normalized === "portable-generator-safety-plan.html" || normalized === "how-to-write-a-thank-you-note.html") return null;
  if (normalized === "mens-gloves-buying-guide.html") return catalog.gloves;
  if (normalized === "home-flood-cleanup-first-48-hours.html" || normalized === "how-to-resign-professionally.html") return null;
  if (normalized === "mens-sunscreen-buying-guide.html") return catalog.sunscreen;
  if (normalized === "post-workout-soreness-recovery-guide.html" || normalized === "how-to-host-a-game-night.html") return null;
  if (normalized === "mens-work-bag-buying-guide.html") return catalog.workBags;
  if (normalized === "home-first-aid-kit-inventory-plan.html" || normalized === "how-to-split-a-restaurant-bill.html") return null;
  if (normalized === "mens-eyeglasses-buying-guide.html") return catalog.eyeglasses;
  if (normalized === "home-smoke-alarm-plan.html" || normalized === "digital-account-recovery-plan.html") return null;
  if (normalized === "mens-hair-clipper-buying-guide.html") return catalog.hairClippers;
  if (normalized === "workout-hydration-heat-plan.html" || normalized === "consumer-complaint-resolution-playbook.html") return null;
  if (normalized === "mens-watch-buying-guide.html") return catalog.watches;
  if (normalized === "home-ladder-buying-safety-guide.html" || normalized === "how-to-ask-for-a-raise.html") return null;
  if (normalized === "mens-umbrella-buying-guide.html") return catalog.umbrellas;
  if (normalized === "hearing-protection-earplugs-earmuffs-guide.html" || normalized === "how-to-decline-an-invitation.html") return null;
  if (normalized === "mens-wallet-buying-guide.html") return catalog.wallets;
  if (normalized === "home-water-shutoff-leak-plan.html" || normalized === "how-to-apologize-and-repair.html") return null;
  if (normalized === "mens-socks-buying-guide.html") return catalog.dressSocks;
  if (normalized === "home-radon-test-guide.html" || normalized === "funeral-wake-etiquette-guide.html") return null;
  if (normalized === "mens-fall-layering-guide.html") return catalog.layering;
  if (normalized === "mens-base-layer-buying-guide.html") return catalog.baseLayers;
  if (normalized === "used-car-test-drive-purchase-checklist.html" || normalized === "housewarming-party-hosting-plan.html") return null;
  if (normalized === "safety-razor-buying-guide.html") return catalog.safetyRazor;
  if (normalized === "home-emergency-kit-rotation-checklist.html") return null;
  if (normalized === "mens-winter-boot-buying-guide.html") return catalog.winterBoots;
  if (normalized === "home-fire-escape-plan.html" || normalized === "good-houseguest-checklist.html") return null;
  if (normalized === "mens-chino-buying-guide.html") return catalog.chinos;
  if (normalized === "mens-dress-trousers-fit-buying-guide.html") return catalog.dressTrousers;
  if (normalized === "mens-swim-trunks-buying-guide.html") return catalog.swimTrunks;
  if (normalized === "mens-loafer-buying-guide.html") return catalog.loafers;
  if (normalized === "toothpaste-buying-guide.html" || normalized === "major-appliance-delivery-installation-checklist.html") return null;
  if (normalized === "identity-theft-recovery-case-file.html" || normalized === "home-treadmill-buying-setup-guide.html") return null;
  if (normalized === "resistance-band-buying-safety-guide.html" || normalized === "home-wifi-security-checklist.html") return null;
  if (normalized === "mens-fingernail-care-guide.html" || normalized === "mens-fingernail-clipper-buying-hygiene-guide.html") return catalog.nailCare;
  if (normalized === "home-blood-pressure-monitor-guide.html" || normalized === "carbon-monoxide-alarm-plan.html") return null;
  if (normalized === "mens-dress-shirt-buying-guide.html") return catalog.dressShirts;
  if (normalized === "credit-freeze-guide.html" || normalized === "how-to-introduce-people.html") return null;
  if (normalized === "mens-hair-dryer-buying-guide.html") return catalog.hairDryers;
  if (normalized === "home-inventory-insurance-system.html" || normalized === "indoor-rowing-machine-setup-technique-guide.html") return null;
  if (normalized === "mens-underwear-buying-guide.html") return catalog.underwear;
  if (normalized === "mens-foot-care-routine.html" || normalized === "how-to-give-a-toast.html") return null;
  if (normalized === "mens-jeans-fit-buying-guide.html") return catalog.jeans;
  if (normalized === "emergency-fund-system.html" || normalized === "office-chair-setup-guide.html") return null;
  if (normalized === "mens-belt-buying-guide.html") return catalog.belts;
  if (normalized === "deodorant-vs-antiperspirant-for-men.html" || normalized === "hotel-room-arrival-check.html") return null;
  if (normalized === "electric-toothbrush-buying-guide.html") return catalog.electricToothbrushes;
  if (normalized === "strength-training-warm-up-guide.html" || normalized === "weeknight-kitchen-closing-shift.html") return null;
  if (normalized === "mens-overcoat-buying-guide.html") return catalog.overcoats;
  if (normalized === "day-hike-planning-guide.html" || normalized === "home-power-outage-plan.html") return null;
  if (normalized === "mens-sweater-buying-guide.html") return catalog.sweaters;
  if (normalized === "mens-dry-hands-care-guide.html" || normalized === "overnight-guest-room-checklist.html") return null;
  if (normalized === "walking-pad-buying-guide.html") return catalog.walkingPads;
  if (normalized === "home-fire-extinguisher-guide.html" || normalized === "how-to-order-wine-at-a-restaurant.html") return null;
  if (normalized === "electric-shaver-buying-guide.html") return catalog.electricShavers;
  if (normalized === "two-account-bill-system.html" || normalized === "mens-dress-shoe-fit-guide.html") return null;
  if (normalized === "adjustable-dumbbells-buying-guide.html") return catalog.adjustableDumbbells;
  if (normalized === "mens-raincoat-buying-guide.html") return catalog.raincoat;
  if (normalized === "dinner-party-timing-plan.html") return null;
  if (normalized === "garment-steamer-buying-guide.html") return catalog.steamer;
  if (normalized === "dandruff-vs-dry-scalp-guide.html" || normalized === "home-emergency-document-file.html") return null;
  if (normalized === "style.html") return catalog.style;
  if (normalized === "grooming.html") return catalog.grooming;
  if (normalized === "fitness.html") return catalog.fitness;
  if (normalized === "life.html") return catalog.life;
  if (normalized === "index.html") return [catalog.style[1], catalog.grooming[0], catalog.fitness[0], catalog.life[1]];
  if (normalized.startsWith("guides/")) return chooseCatalog(normalized, text);
  const nonRevenue = new Set(["404.html", "about.html", "authority-opportunities.html", "join.html", "library.html", "privacy.html", "standards.html"]);
  if (normalized.endsWith(".html") && !nonRevenue.has(normalized)) return chooseCatalog(normalized, text);
  return null;
}

function moduleHtml(products) {
  const cards = products.map(([query, title, note]) => `
      <a class="commerce-card" href="${escapeHtml(amazonUrl(query))}" target="_blank" rel="sponsored nofollow noopener noreferrer" data-commercial-link="true" data-affiliate-active="true" data-affiliate-network="amazon" data-affiliate-tag="${tag}">
        <span>COMPARE ON AMAZON</span><h3>${escapeHtml(title)}</h3><p>${escapeHtml(note)}</p><b>See current options →</b>
      </a>`).join("");
  return `${markerStart}
  <section class="commerce-module section" aria-labelledby="bmc-commerce-heading">
    <p class="section-tag">THE EDITED KIT</p>
    <h2 id="bmc-commerce-heading">Useful things. Better reasons.</h2>
    <p class="commerce-intro">Product categories chosen to solve a defined problem. Compare specifications, fit and current reviews before spending.</p>
    <p class="affiliate-disclosure"><strong>Paid links:</strong> As an Amazon Associate I earn from qualifying purchases. You pay no additional cost.</p>
    <div class="commerce-grid">${cards}
    </div>
  </section>
  ${markerEnd}`;
}

function htmlFiles(directory) {
  const files = [];
  for (const entry of readdirSync(directory)) {
    if (skipDirectories.has(entry)) continue;
    const path = resolve(directory, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) files.push(...htmlFiles(path));
    else if (entry.toLowerCase().endsWith(".html")) files.push(path);
  }
  return files;
}

let pages = 0;
let links = 0;
for (const file of htmlFiles(root)) {
  const path = relative(root, file).replaceAll("\\", "/");
  const original = readFileSync(file, "utf8");
  const cleaned = original.replace(new RegExp(`${markerStart}[\\s\\S]*?${markerEnd}\\s*`, "g"), "");
  const products = productsFor(path, cleaned);
  if (!products) {
    if (cleaned !== original) writeFileSync(file, cleaned);
    continue;
  }
  if (!/<\/main>/i.test(cleaned)) throw new Error(`Missing </main> in ${path}`);
  const depth = path.split("/").length - 1;
  const stylesheet = `<link rel="stylesheet" href="${"../".repeat(depth)}affiliate-commerce.css">`;
  const withStyles = cleaned.includes("affiliate-commerce.css") ? cleaned : cleaned.replace(/<\/head>/i, `${stylesheet}</head>`);
  const next = withStyles.replace(/<\/main>/i, `${moduleHtml(products)}\n</main>`);
  writeFileSync(file, next);
  pages += 1;
  links += products.length;
}

console.log(`Beautiful Men's Club affiliate commerce: ${pages} revenue page(s), ${links} tagged link(s), tag=${tag}`);

// Capture the final rendered commerce state, not the pre-injection source state.
await import("./generate-content-inventory.mjs");
