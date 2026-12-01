# -*- coding: utf-8 -*-
"""Static site generator for Shuchi Ayurveda.  Run:  python build.py
Edit product copy in PRODUCTS below, then re-run to regenerate every page."""
import html, json, os

ROOT = os.path.dirname(os.path.abspath(__file__))
STORE = "https://www.amazon.in/s?i=merchant-items&me=A3LYRKGVTU9C4F&s=popularity-rank&fs=true"
WA = "https://wa.me/919998854848"
e = html.escape

ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M14 6l6 6-6 6"/></svg>'
ARROW_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4M10 6l-6 6 6 6"/></svg>'
WA_IC = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.200 8.200 0 0 1-4.200-1.150l-.3-.18-3 .78.800-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.25-.12-1.460-.72-1.690-.800-.23-.080-.390-.120-.560.120-.160.250-.640.800-.780.970-.140.160-.290.180-.530.060a6.700 6.700 0 0 1-1.980-1.220 7.400 7.400 0 0 1-1.370-1.700c-.140-.250-.020-.380.110-.500.110-.110.250-.290.370-.430.120-.140.160-.250.250-.410.080-.160.040-.310-.020-.430-.060-.120-.560-1.340-.760-1.840-.200-.480-.410-.420-.560-.420h-.480a.920.920 0 0 0-.660.310 2.800 2.800 0 0 0-.870 2.070c0 1.220.890 2.400 1.010 2.560.120.160 1.750 2.670 4.230 3.740.590.260 1.050.410 1.410.520.590.190 1.130.160 1.560.100.480-.070 1.460-.600 1.670-1.170.210-.580.210-1.070.140-1.170-.060-.110-.220-.170-.470-.290Z"/></svg>'
LEAF_DEFS = '''<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".95"/><stop offset="1" stop-color="currentColor" stop-opacity=".45"/></linearGradient>
<symbol id="leaf" viewBox="0 0 100 150"><path fill="url(#lg)" d="M50 3C86 34 96 86 50 147 4 86 14 34 50 3Z"/><path d="M50 14v126M50 52l20-16M50 52 30 36M50 80l24-18M50 80 26 62M50 108l18-14M50 108 32 94" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="1.6" stroke-linecap="round"/></symbol>
<symbol id="sprig" viewBox="0 0 120 150"><path d="M60 148C58 100 62 60 60 6" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="2.4" stroke-linecap="round"/><g fill="url(#lg)"><path d="M60 30C40 22 26 30 20 44c16 6 32 2 40-14Z"/><path d="M60 30c20-8 34 0 40 14-16 6-32 2-40-14Z"/><path d="M60 66C38 58 22 66 14 82c18 6 36 2 46-16Z"/><path d="M60 66c22-8 38 0 46 16-18 6-36 2-46-16Z"/><path d="M60 102C42 96 28 102 22 116c14 5 30 2 38-14Z"/><path d="M60 102c18-6 32 0 38 14-14 5-30 2-38-14Z"/><path d="M60 4c-8 8-8 18 0 26 8-8 8-18 0-26Z"/></g></symbol>
</defs></svg>'''

# ------------------------------------------------------------------ products
PRODUCTS = [
 dict(id="heartiva", file="heartiva-combo", name="Heartiva Combo", word="HEARTIVA", cat="Cardiac Revitalization",
  title="Heartiva™ by Shuchi Ayurveda", short="Cardiac rejuvenation combo",
  tagline="Rhythmic strength. Cardiac clarity. Ayurvedic confidence. A dual-form Rasayana for the heart: tablet + syrup.",
  pack="500 ml syrup + 60 tablets", chips=["Cardiac Health", "GMP", "ISO"], hl=["Supports cardiac rejuvenation", "Enhances circulation & stamina"],
  c1="#b02433", c2="#4d0b14", acc="#ffc9c4", amazon="https://www.amazon.in/dp/B0G3XJ6DVJ",
  ticker=["Heartiva", "Rhythmic Strength", "Cardiac Clarity", "Ayurvedic Confidence"],
  story=dict(eyebrow="A Story of the Heart", h="Where Ayurveda meets <em>rhythm</em>",
   p=["Before ECGs and enzymes, ancient Ayurvedic sages observed the heartbeat as consciousness in motion. The heart, or Hridaya, was not just a muscular organ — it was the home of Prana (life force), Ojas (immunity), and Sattva (mental serenity).",
      "Modern life disrupts this sacred rhythm through toxic lipids and irregular digestion, chronic stress and shallow breath, unprocessed emotion and poor circulation.",
      "Heartiva™ was created not just to restore cardiac strength, but to awaken the rhythm your body remembers — by purifying blood, calming the nervous system, and realigning vascular intelligence."],
   cards=[("Heartiva Tablets · 60", "Deep Rasayana for cardiac tone, lipid modulation, and nervous steadiness."),
          ("Heartiva Syrup · 500 ml", "Fast-acting decoction to clear srotas (channels), cool inflammation, and support breath-energy."),
          ("Charaka Samhita", "Arjuna and Guggul in Hridroga."),
          ("Bhavaprakash Nighantu", "Jyotishmati and Pushkarmool for heart-mind balance.")]),
  ingr_h="Core botanical intelligence", ingr_p="Every herb in Heartiva™ has a specific role — strengthening Hridaya, purifying Rasa-Rakta, or balancing Sadhaka Pitta.",
  ingr=[("Heartiva Tablet · per 600 mg tablet", [("Arjun Chhal", "Terminalia arjuna", "200 mg"), ("Guggul", "Commiphora wightii", "150 mg"), ("Kokam", "Garcinia cambogia", "150 mg"), ("Jyotishmati", "Celastrus paniculatus", "100 mg")]),
        ("Heartiva Syrup · per 10 ml", [("Lahsun", "Allium sativum", "750 mg"), ("Adrak", "Zingiber officinale", "750 mg"), ("Arjun", "Terminalia arjuna", "750 mg"), ("Nimbu", "Citrus limon", "500 mg"), ("Haldi", "Curcuma longa", "100 mg"), ("Alsi", "Linum usitatissimum", "100 mg"), ("Punarnava", "Boerhaavia diffusa", "100 mg"), ("Tagar", "Valeriana wallichii", "100 mg"), ("Ashwagandha", "Withania somnifera", "100 mg"), ("Pushkarmool", "Inula racemosa", "50 mg"), ("Kutki", "Picrorhiza kurroa", "50 mg"), ("Akik Pishti", "Classical mineral", "50 mg"), ("Peepal Leaf", "Ficus religiosa", "50 mg"), ("Til", "Sesamum indicum", "50 mg"), ("Dalchini", "Cinnamomum verum", "25 mg"), ("Honey & Apple Cider Vinegar", "Natural base", "2.5 gm · 0.25 ml")])],
  works=dict(h="The five channels of <em>heart wellness</em>", p="In modern terms: Heartiva helps reduce LDL cholesterol, improves endothelial elasticity, regulates cortisol-linked stress chemistry, and supports emotional homeostasis.",
   steps=[("Rasa & Rakta Dhatu Shuddhi", "Blood purification and lymphatic cleansing."), ("Srotoshodhana", "Microchannel decongestion for circulation."), ("Sadhaka Pitta Alignment", "Mood-cardiac balance and rhythm clarity."), ("Hridaya Balya", "Structural heart tone and pulse nourishment."), ("Ojas Vardhan", "Long-term cardiac immunity and rejuvenation.")]),
  who=dict(h="Ideal for adults seeking <em>cardiac wellness</em>", note="35+ recommended — works best when paired with a mindful lifestyle and movement.",
   items=[("Adults 35+ with lipid imbalance", "Early-stage hypertension or cholesterol concerns."), ("Busy professionals", "Under chronic emotional or physical stress."), ("Post-COVID cardiac support", "Post-infection recovery and heart health maintenance."), ("Women in perimenopause", "Needing emotional-cardiac harmony."), ("Seniors seeking safe Rasayana", "Blood flow, pulse, and breath support.")]),
  use=dict(h="Dosage & Ayurvedic <em>daily protocol</em>",
   rows=[("Tablet", "1 tablet twice daily after meals."), ("Syrup", "15 ml twice daily after meals (shake well)."), ("Morning ritual", "Sheetali + Anulom Vilom breath."), ("Mid-morning", "Heartiva syrup with rose decoction."), ("Evening", "Tablet with a light walk and warm cumin-fennel tea."), ("Include", "Ghee, walnuts, pomegranate, drumstick leaves."), ("Avoid", "Anger, night wakefulness, cold and oily food.")]),
  faq=dict(results="Most users notice improved energy levels and reduced breathlessness within 2-3 weeks. Full cardiovascular benefits, including improved heart function and cholesterol balance, typically manifest after 60-90 days of consistent use.",
   meds="especially heart medications, blood thinners, or cholesterol medications", time="Take 15 ml syrup or 1 tablet twice daily after meals with warm water or milk. This timing aligns with Ayurvedic principles for optimal absorption and cardiovascular support.")),

 dict(id="urotiva", file="urotiva", name="Urotiva Syrup", word="UROTIVA", cat="Kidney & Urinary Balance",
  title="Urotiva™ Syrup", short="Kidney & urinary support",
  tagline="Break down stones, cool the tract, and restore smooth urinary flow with a classical blend trusted by vaidya lineage.",
  pack="300 ml therapeutic syrup", chips=["Kidney Care", "GMP", "ISO"], hl=["Flushes stones naturally", "Soothes burning & discomfort"],
  c1="#2b7fa0", c2="#0b3345", acc="#bfe9f7", amazon="https://www.amazon.in/dp/B0G4MBFR29",
  ticker=["Urotiva", "Kidney & Urinary Balance", "Break Down Stones", "Cool The Tract", "Restore Smooth Flow"],
  story=dict(eyebrow="Essence of Ayurveda", h="Born from the sacred <em>Mutravaha Srotas</em>",
   p=["In Ayurveda, the urinary system — Mutravaha Srotas — is a sacred network responsible for eliminating waste, regulating fluid balance, and anchoring Apana Vata, the force of downward detox. When this stream is blocked by toxins, heat, or stagnation, it gives rise to discomfort across the body.",
      "Urotiva™ Syrup is a 300 ml Ayurvedic proprietary formula crafted for individuals facing urinary discomfort, kidney stones, or toxin buildup. It combines Ashmaribhedaka (stone-dissolving) and Mutravirechaka (urine-clearing) herbs with gentle alkalizing salts to restore urinary flow, detox the kidneys, and cool the internal fire."],
   cards=[("Ethically sourced, honestly made", "Classical stone-dissolving herbs that clear Ashmari, Mutradaha, and Mutrakricchra without synthetic additives."),
          ("Fits your lifestyle", "Pitta-cooling botanicals such as Punarnava, Varuna, and Pashanbhed keep the stream cool, hydrated, and moving."),
          ("Daily cleansing ritual", "10–15 ml twice daily to dissolve stagnation, flush toxins, and protect Apana Vata."),
          ("Quality assurance", "Lab tested for purity and heavy-metal safety, with a stone-recurrence control protocol.")]),
  ingr_h="Key ingredients & their Ayurvedic actions", ingr_p="Every herb is chosen for a precise role — stone dissolution, stream cooling, or mucosal protection.",
  ingr=[("", [("Bhumiamla", "Phyllanthus niruri", "Ashmaribhedana, Pitta pacifier, liver-renal detox."), ("Gokshura", "Tribulus terrestris", "Mutravirechaka; nourishes kidneys and reproductive tissues."), ("Kasni", "Cichorium intybus", "Pitta-shamana; cleanses liver and bladder."), ("Pattharchatta", "Bryophyllum pinnatum", "Loosens stone adhesions, relieves cramps."), ("Pashanbheda", "Bergenia ligulata", "Reduces stone density, protects mucosa."), ("Punarnava", "Boerhavia diffusa", "Diuretic, Shothahara; reduces swelling."), ("Varun", "Crataeva nurvala", "Strengthens bladder wall, prevents recurrence."), ("Balam Kheera", "Kigelia africana", "Soothes urinary lining and improves pranic circulation."), ("Kalmi Shora", "Potassium nitrate", "Cooling salt that relieves burning and balances pH."), ("Nausadar", "Ammonium chloride", "Mild diuretic that helps remove salt retention and heaviness."), ("Citric Acid", "Natural fruit source", "Alkalizes urine, reduces uric acid, prevents crystal clusters."), ("Baking Soda", "Sodium bicarbonate", "Neutralizes acidity and relieves Mutradaha (burning).")])],
  works=dict(h="The Ayurvedic mechanism of <em>cleansing</em>", p="Urotiva™ acts on multiple layers of the urinary system, stacking detox, cooling, and toning actions to keep Mutravaha Srotas open and calm.",
   steps=[("Dissolves stones naturally", "Ashmaribhedaka botanicals disintegrate mineral deposits without harsh synthetic alkalis."), ("Alkalizes & cools", "Citric salts and cooling herbs soothe inflamed tracts and stabilize Pitta heat."), ("Clears Mutravaha Srotas", "Mutravirechaka herbs improve flow, removing stagnation and obstruction."), ("Reduces burning & uric acid", "Alkaline salts and anti-inflammatory botanicals ease Mutradaha, bloating, and acid overload."), ("Renal rejuvenation", "Tonic herbs strengthen the bladder wall and support ongoing kidney resilience.")]),
  who=dict(h="For anyone 12+ facing <em>urinary challenges</em>", note="12+ recommended — ideal for teens to adults who need gentle urinary support.",
   items=[("Kidney stone history", "Ashmari prevention and post-procedure care."), ("Burning or painful urination", "Mutradaha / Mutrakricchra episodes."), ("Water retention", "Incomplete voiding, swelling, heaviness."), ("UTI symptoms", "Bladder irritation, urgency, frequency."), ("Elevated uric acid", "Oxalate sensitivity and metabolic heat."), ("Detox or dehydration", "Post-summer cleanses, sedentary routines.")]),
  use=dict(h="Simple daily dosing to keep the <em>stream flowing</em>",
   rows=[("General wellness", "10 ml twice daily after meals."), ("During active stones", "15 ml twice daily (under Vaidya supervision)."), ("Preventive use", "10 ml daily during heat or seasonal cleanses."), ("Best taken with", "Lukewarm water or coconut water."), ("Avoid", "Cold, spicy foods and holding urine."), ("Morning hydration", "Start with coriander-barley water to gently flush and alkalize."), ("Cooling breath", "Practice Sheetali pranayama to settle Pitta heat in the tract.")]),
  faq=dict(results="Most users notice improved urinary flow and reduced discomfort within 1-2 weeks. For stone dissolution, results typically manifest after 30-60 days of consistent use, depending on stone size and composition.",
   meds="especially diuretics or kidney medications", time="Take your dose twice daily after meals with warm water. This timing aligns with Ayurvedic principles for optimal absorption and urinary tract support.")),

 dict(id="fitova", file="fitova", name="Fitova Syrup", word="FITOVA", cat="Metabolic Reset",
  title="Fitova™ Metabolic Detox Syrup", short="Herbal fat cutter formula",
  tagline="Ignite Agni, clear Ama, and guide sustainable inch-loss with a weight-care protocol rooted in classical Ayurvedic wisdom.",
  pack="500 ml botanical syrup", chips=["Weight Balance", "GMP", "ISO"], hl=["Boosts metabolism gently", "Reduces cravings & bloating"],
  c1="#2c7a45", c2="#0b2c17", acc="#c8efbd", amazon="https://www.amazon.in/dp/B0G3X1D6V4",
  ticker=["Fitova", "Metabolic Detox", "Ama Release", "Inch-Loss Ritual"],
  story=dict(eyebrow="Why Fitova™?", h="Inspired by Agni-deepana, Medohara & <em>Rasayana</em>",
   p=["Weight gain in Ayurveda is rarely “calorie math”. It is a story of sluggish Agni, sticky Ama, and Meda dhatu that no longer follows the body’s intelligence. Fitova™ re-educates this trio through a daily syrup ritual that clears toxins, improves circulation, and restores satiety signaling.",
      "Fitova™ is brewed in three Ayurvedic stages — decoction, paste, and oil — to ensure every herb releases its fat-metabolizing, appetite-balancing, and detox benefits without harsh stimulants."],
   cards=[("Agni awareness", "Trikatu and Pippali ignite digestive fire without overheating sensitive stomachs."), ("Meda modulation", "Guggul, Vrikshamla, and Vidanga nudge stored fat into circulation for fuel."), ("Lymphatic flow", "Punarnava and Musta de-puff tissues, relieve water retention, and contour inches."), ("Mindful cravings", "Cinnamon, Jeera, and fennel stabilize sugar swings to prevent emotional snacking.")]),
  ingr_h="Core botanical intelligence", ingr_p="Every herb in Fitova™ has a specific role — stoking Agni, clearing Ama, moving lymph, or steadying the mind.",
  ingr=[("", [("Guggul", "Commiphora mukul", "Medohara resin that mobilizes stubborn fat deposits."), ("Trikatu", "Pippali · Maricha · Shunthi", "Triple spice blend that awakens Agni and metabolism."), ("Vrikshamla", "Garcinia cambogia", "Reduces cravings and blocks excessive fat synthesis."), ("Vidanga", "Embelia ribes", "Breaks down Ama and stubborn Kapha."), ("Punarnava", "Boerhavia diffusa", "Diuretic herb that releases water retention and puffiness."), ("Musta", "Cyperus rotundus", "Balances blood sugar, calms emotional hunger."), ("Cinnamon Leaf", "Cinnamomum tamala", "Supports insulin sensitivity and satiety cues."), ("Jeera & Fennel", "Cuminum cyminum · Foeniculum vulgare", "Relieve bloating and drive nutrient absorption.")])],
  works=dict(h="Metabolic actions layered for <em>safe inch-loss</em>", p="Fitova™ stacks five complementary actions — detox, thermogenesis, appetite balance, lymph drainage, and nourishment — to create sustainable results without jitters.",
   steps=[("Clears Ama & bloating", "Punarnava, Jeera, and Hing release trapped gases and fluid."), ("Ignites Agni", "Trikatu rekindles digestion so nutrients convert to usable energy."), ("Mobilizes Meda", "Guggul and Vrikshamla escort stored fat into metabolic pathways."), ("Balances cravings", "Musta, cinnamon, and fennel regulate blood sugar and satiety."), ("Rebuilds energy", "Giloy and lemongrass infuse micronutrients for steady vitality.")]),
  who=dict(h="Designed for every season of <em>weight balance</em>", note="Gender neutral — works for adults 18+ when paired with mindful eating and movement.",
   items=[("Desk-bound professionals", "Sedentary schedules, sluggish digestion, mindless snacking."), ("Postpartum reset", "Water retention, slow metabolism, low energy."), ("PCOS & thyroid journeys", "Hormone-related inch gain and cravings."), ("Men with belly fat", "Central obesity, cravings for fried or sugary foods."), ("Traveling professionals", "Jet lag, meal timing chaos, bloating."), ("Detox seekers", "Before or after seasonal cleanses or festive indulgences.")]),
  use=dict(h="Sip, move, breathe: the 30-day <em>Fitova™ ritual</em>",
   rows=[("Morning dose", "15 ml on an empty stomach with lukewarm lemon water."), ("Evening dose", "15 ml 30 minutes before dinner to curb late-night cravings."), ("Active detox window", "Follow with 20 minutes of brisk walking or yoga twists."), ("Weekly reset", "One mono-meal day (kitchari or soups) to accelerate Ama release."), ("Hydration pairing", "Sip cumin-coriander-fennel water through the day."), ("Course duration", "30 days for the intensive phase; continue daily or on alternate days for maintenance.")]),
  faq=dict(results="Most users notice improved digestion and reduced bloating within 1-2 weeks. Visible inch-loss and metabolic improvements typically manifest after 30-60 days of consistent use, especially when combined with mindful eating and movement.",
   meds="especially diabetes or thyroid medications", time="Take 15 ml on an empty stomach in the morning with lukewarm lemon water, and 15 ml 30 minutes before dinner. This timing aligns with Ayurvedic principles for optimal Agni activation and appetite balance.")),

 dict(id="manthrill", file="manthrill-capsules", name="Manthrill Capsules", word="MANTHRILL", cat="Male Vitality",
  title="Manthrill by Shuchi Ayurveda", short="Energy & stamina support",
  tagline="A Rasayana that rebuilds Tejas, Prana, and Ojas to revive your masculine core with grace, strength, and grounded vitality.",
  pack="30 capsules", chips=["Male Vitality", "GMP", "ISO"], hl=["Systemic vitality restoration", "Daily Rasayana ritual"],
  c1="#2a36a0", c2="#0a0e3a", acc="#c6cdff", amazon=STORE,
  ticker=["Manthrill", "Awaken Energy", "Embody Vitality", "Revive Your Masculine Core"],
  story=dict(eyebrow="Essence of Masculinity", h="The lost flame needs a <em>sacred rebirth</em>",
   p=["In Ayurveda, masculinity is an energetic embodiment — the fusion of Tejas (inner fire), Prana (life force), and Ojas (vital essence). When these three dance in harmony, Vīrya arises: a presence that is radiant, grounded, and unwavering.",
      "Burnout culture, digital overstimulation, sedentary living, and repressed emotion are muting that flame. Quick fixes drain long-term vitality.",
      "Manthrill is the antidote. Crafted as a Rasayana for the modern man, it rebuilds essence from Shukra Dhatu to Manovaha Srotas (mind channels), restoring strength, steadiness, and self-trust."],
   cards=[("Reclaims Tejas + Prana", "Adaptogenic botanicals reignite inner fire without overstimulation."), ("Stabilizes Ojas", "Royal nutraceuticals and nerve tonics preserve the subtle essence of vitality."), ("Grounds modern minds", "Neuro-endocrine balancers calm anxiety, focus intent, and deepen purpose."), ("Backed by nature", "Each ingredient is extracted using low-heat technology to preserve its phytonutrient profile.")]),
  ingr_h="The six-pillar formula", ingr_p="Adaptogens, endocrine balancers, and circulatory enhancers that act across the reproductive, nervous, and hormonal ecosystems.",
  ingr=[("", [("Pasak Bumi", "Eurycoma longifolia", "Supports healthy testosterone, lean muscle, and reduced fatigue."), ("Horny Goat Weed", "Epimedium sagittatum", "Improves blood circulation and eases performance anxiety."), ("Red Ginseng", "Panax ginseng", "Adaptogen that supports adrenal function, mental alertness, and emotional endurance."), ("Royal Jelly", "Bee secretion concentrate", "Rejuvenates Shukra Dhatu and tones neuro-endocrine pathways."), ("Kaunch Beej", "Mucuna pruriens", "Supports dopamine, fertility, and motivation."), ("Ginkgo Biloba", "Ginkgo biloba", "Boosts microcirculation and cognitive clarity.")])],
  works=dict(h="Three sacred layers of <em>rejuvenation</em>", p="Shukra Dhatu, Majja Dhatu, and Ojas form the triad of male vitality. By aligning these layers, Manthrill supports men who are grounded, emotionally steady, and purpose-aligned.",
   steps=[("Shukra Dhatu", "Pasak Bumi + Kaunch Beej directly nourish reproductive tissues and vitality."), ("Majja Dhatu", "Red Ginseng + Ginkgo Biloba rebuild nervous tissue, sharpen focus, and stabilize endocrine pathways."), ("Ojas", "Royal Jelly + Horny Goat Weed fortify immune essence, heart energy, and emotional steadiness."), ("Calms nervous agitation", "Red Ginseng + Mucuna help modulate mood, easing anxiety and mood swings."), ("Emotional & hormonal rebalance", "Reduces excessive Vata, harmonizes mind and body, and anchors your natural rhythm.")]),
  who=dict(h="For men 25+ who need <em>grounded stamina</em>", note="25+ recommended — designed for men ready to reclaim vitality after years of burnout or stress.",
   items=[("Low stamina & drive", "Men feeling physically depleted or emotionally numb."), ("Stress-related fatigue", "Performance anxiety and tiredness."), ("Preparing for fatherhood", "Supporting reproductive health and confidence."), ("Long-hour professionals", "Desk-bound minds needing clarity and presence."), ("Athletes & lifters", "Seeking hormonal recovery and tissue repair."), ("Post-illness restoration", "Rebuilding vitality after viral or emotional depletion.")]),
  use=dict(h="A nightly ritual to <em>nourish Ojas</em>",
   rows=[("Recommended dosage", "As directed on the pack or by your Ayurvedic practitioner, after dinner with warm milk or water."), ("Minimum duration", "30 days for baseline replenishment."), ("Ideal course", "60–90 days for full renewal."), ("Morning", "Warm water with soaked black raisins."), ("Sleep", "Lights out by 10:30 PM to nourish Ojas."), ("Avoid", "Excess caffeine, late-night screens, and chronic stress during the course.")]),
  faq=dict(results="Most men notice improved energy and stamina within 2-3 weeks. Full benefits typically manifest after 60-90 days of consistent use.",
   meds="", time="Take it after dinner with warm milk or water, as directed on the pack or by your Ayurvedic practitioner.")),

 dict(id="shenity", file="shenity", name="Shenity Combo", word="SHENITY", cat="Menstrual Harmony",
  title="Shenity™ Combo", short="Menstrual wellness support",
  tagline="Your cycle is sacred. Shenity™ clears, tones, and restores monthly harmony so your inner tides can flow as nature intended.",
  pack="500 ml syrup + 60 tablets", chips=["Menstrual Harmony", "AYUSH Licensed", "Hormone-Free"], hl=["Rebalances hormones gently", "Supports cycle comfort & clarity"],
  c1="#7a52c7", c2="#27134f", acc="#e0d0ff", amazon="https://www.amazon.in/dp/B0G4MBLN98",
  ticker=["Shenity", "Cyclic Intelligence", "Sacred Menstruation", "Hormonal Rebalancing"],
  story=dict(eyebrow="Why Shenity™?", h="The Ayurvedic architecture of <em>cyclic intelligence</em>",
   p=["In classical Ayurveda, a woman embodies Prakriti. Her menstrual rhythm mirrors the moon, tides, and elements. When this sacred flow is blocked it shows up as PCOS, irregular periods, white discharge, mood swings, or fatigue. Shenity™ restores the Ritu Chakra described in Ashtanga Hridayam by guiding every phase back home.",
      "Shenity™ Syrup (500 ml) is a fast-acting detoxifier that cools Pitta, cleanses Rakta Dhatu, and flushes inflammation. Shenity™ Tablets (60) are a Rasayana-based repair system that tones the uterus and supports hormonal balance. Together, they harmonize hormonal, digestive, and emotional systems."],
   cards=[("Rajasraav Kala · Apana Vata", "Detoxifies the downward flow for timely, comfortable menstruation."), ("Rajasraav Ante Kala · Kapha", "Builds tissue post-cycle, calming bloating and water retention."), ("Ritumati Kala · Pitta", "Stabilizes ovulatory fire, cooling acne, cravings, and inflammation."), ("Rituvyateeta Kala · Pitta-Vata", "Soothes PMS emotions, anxiety, and sleep disturbances.")]),
  ingr_h="Core botanical intelligence", ingr_p="Each ingredient carries a precise Ayurvedic action to restore hormonal rhythm, detox the reproductive srotas, and nourish tissue.",
  ingr=[("", [("Ashoka Chhal", "Saraca asoca", "Tones the endometrium and regulates excessive flow."), ("Lodhra", "Symplocos racemosa", "Anti-inflammatory action reduces discharge and swelling."), ("Shatavari", "Asparagus racemosus", "Hormonal Rasayana that supports fertility and ojas."), ("Jatamansi", "Nardostachys jatamansi", "Calms PMS and steadies the mind."), ("Punarnava", "Boerhavia diffusa", "Decongests the pelvis, drains fluid retention."), ("Varun + Kachnar", "Crataeva nurvala + Bauhinia variegata", "Classical synergy that clears stagnation."), ("Triphala", "Haritaki · Bibhitaki · Amla", "Regulates the bowel-liver-uterus axis for clean hormone metabolism.")])],
  works=dict(h="The mechanism of <em>menstrual rebalancing</em>", p="Shenity™ clears accumulated Ama, tones uterine tissue, and harmonizes hormones through five intelligent actions.",
   steps=[("Detoxifies reproductive srotas", "Flushes Ama from the reproductive channels to ease cramps."), ("Balances estrogen metabolism", "Liver-purifying herbs ensure hormones cycle cleanly without residue."), ("Strengthens Apana Vata", "Guides downward flow for timely periods and less pain."), ("Tones uterine tissue", "Tones uterine muscle fibers and clears stagnation."), ("Builds ojas & vitality", "Enhances skin, energy, and mood by nourishing Agni and Rasayana pathways.")]),
  who=dict(h="For women and teens seeking <em>hormone-free regulation</em>", note="Hormone-free — natural Ayurvedic regulation rooted in sacred science. 100% vegetarian.",
   items=[("Teen cycles", "Early irregularities, cramps, mood shifts."), ("PCOS / PCOD", "Hormonal acne, delayed ovulation, belly bloating."), ("White discharge", "Shwetapradar and discomfort."), ("Post-pill recovery", "Restoring rhythm after contraceptives."), ("Conscious conception", "Preparing womb health before pregnancy."), ("Stress & PMS", "Fatigue, PMS instability, emotional swings.")]),
  use=dict(h="The 30-day Shenity™ course for <em>cyclic remembrance</em>",
   rows=[("Syrup", "15 ml twice daily after meals."), ("Tablet", "1 tablet twice daily with warm water or milk."), ("Course duration", "30 days (one combo pack) for full Ritu Chakra support."), ("Morning ritual", "Ghee + warm water + Munakka to open digestion."), ("Evening ritual", "Cumin-fennel tea after your Shenity dose to calm Pitta."), ("Menstrual days", "Rest, avoid stimulants, invite inward attention.")]),
  faq=dict(results="Most women notice improvements in cycle regularity and hormonal balance within 2-3 cycles (60-90 days). Full benefits, including reduced PMS symptoms and improved skin, typically manifest after consistent use for 3-4 months.",
   meds="especially hormonal treatments", time="Take 15 ml syrup or 1 tablet twice daily after meals. For optimal results, follow the morning ritual with ghee and warm water, and the evening ritual with cumin-fennel tea.")),

 dict(id="hairnova", file="hairnova", name="Hairnova Oil", word="HAIRNOVA", cat="Ayurvedic Hair Vitality",
  title="Hairnova™ Root Revival Oil", short="Ayurvedic hair revitalizer",
  tagline="Feed the follicles, cool the scalp, and bring back glossy strands with a bhringraj-brahmi complex designed for modern rituals.",
  pack="100 ml therapeutic oil", chips=["Hair Repair", "GMP", "ISO"], hl=["Awakens dormant follicles", "Calms heat & dandruff"],
  c1="#8a5536", c2="#2c170d", acc="#f3d3b3", amazon="https://www.amazon.in/dp/B0G3XHKW9G",
  ticker=["Hairnova", "Root Revival", "Ayurvedic Hair Intelligence"],
  story=dict(eyebrow="Why Hairnova™?", h="Born from <em>Keshya Rasayana</em> wisdom",
   p=["In Ayurveda, hair (Kesha) is an extension of Asthi and Majja dhatus — meaning strong bones, nervous system balance, and clean blood are mirrored in every strand. Modern life heats the scalp, dries follicles, and pushes stress into the nervous system.",
      "Hairnova™ is cooked in the classical Sneha Paka process, where cold-pressed sesame, coconut, and castor oils are infused with decoctions, pastes, and volatile botanicals at precise temperatures — a meditative oil ritual that feeds roots, cools Pitta, and anchors the mind."],
   cards=[("Follicle feeding", "Bhringraj, Amla, and cold-pressed sesame nourish the papilla for thicker regrowth."), ("Scalp cooling", "Brahmi and Nili ease excess heat, dandruff, and itch."), ("Nervous system grounding", "Jatamansi and Vetiver calm the stress that accelerates shedding."), ("Shine ritual", "Superfine coconut and castor lock in luster without heaviness.")]),
  ingr_h="Core botanical intelligence", ingr_p="Each plant is chosen for a precise role — stimulating follicles, cooling inflammation, sealing moisture, or calming the mind.",
  ingr=[("", [("Bhringraj", "Eclipta alba", "Keshya Rasayana famed for thickening and pigment support."), ("Brahmi", "Bacopa monnieri", "Cools the scalp, relieves itch, and steadies the nervous system."), ("Amla", "Emblica officinalis", "Vitamin-C rich antioxidant that brings mirror-like sheen."), ("Jatamansi", "Nardostachys jatamansi", "Anti-stress adaptogen reducing stress-driven shedding."), ("Nili (Indigo)", "Indigofera tinctoria", "Balances excess heat, supports natural pigment, tames frizz."), ("Bringamalakadi", "Classical ensemble", "Blend of hibiscus, curry leaves, and methi to seal cuticles."), ("Tila Taila", "Sesamum indicum", "Penetrative base that carries herbs deep into the scalp."), ("Lavender & Vetiver", "Aroma therapy", "Encourages deep breathing and rest while oiling.")])],
  works=dict(h="The mechanism of <em>root revival</em>", p="Hairnova™ acts on scalp layers, follicle stems, and the nervous system to reverse daily stressors that accelerate hair fall.",
   steps=[("Opens scalp channels", "Warm oil massage dislodges buildup, allowing herbs to penetrate."), ("Feeds follicles", "Bhringraj and methi deliver minerals, amino acids, and fatty acids."), ("Balances heat & microbes", "Cooling botanicals reduce dandruff, flare-ups, and itchy scalp."), ("Seals cuticle & shine", "Coconut and castor oils smooth frizz and protect against pollutants."), ("Calms the mind", "Jatamansi and Vetiver lower the stress signals that affect follicles.")]),
  who=dict(h="Rooted support for every <em>hair journey</em>", note="All hair types — a lightweight oil that rinses clean and layers with existing routines.",
   items=[("Stress & burnout", "Job-related shedding, insomnia, nervous tension."), ("Postpartum & peri-menopause", "Hormonal shifts, scalp dryness, sparse baby hair."), ("PCOS or thyroid", "Diffuse thinning, oily scalp, stubborn dandruff."), ("Men & teens", "Early receding hairline, crown thinning."), ("Heat styling lovers", "Frizz, split ends, lack of shine."), ("Protective styles", "Braids, buns, or extensions needing scalp relief.")]),
  use=dict(h="A weekly ritual for <em>shine and resilience</em>",
   rows=[("Night massage", "Warm 5-7 ml, section hair, and massage in circular strokes for 5 minutes."), ("Steam boost", "Wrap with a warm towel for 10 minutes to enhance penetration."), ("Wash", "Use a gentle, sulfate-free shampoo the next morning."), ("Frequency", "2-3 times weekly for recovery; weekly for maintenance."), ("Spot application", "A few drops daily on the hairline or beard."), ("Pair with", "Scalp brushing, pranayama, nutrient-dense meals.")]),
  faq=dict(results="Most users notice improved scalp health and reduced hair fall within 3-4 weeks. Visible regrowth and increased thickness typically manifest after 60-90 days of consistent use, especially when combined with proper scalp care and nutrition.",
   meds="", time="Warm 5-7 ml of oil, section your hair, and massage in circular strokes for 5 minutes. Wrap with a warm towel for 10 minutes, then wash with a sulfate-free shampoo the next morning.")),
]

PAGES = [("Home", "index.html"), ("Products", "products.html"), ("About", "about.html"), ("Contact", "contact.html")]
SOCIAL = [
 ("Facebook", "https://www.facebook.com/ShuchiAyurveda.Official", '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.500 21v-7.500h2.500l.400-3h-2.900V8.600c0-.900.300-1.500 1.500-1.500h1.500V4.400c-.300 0-1.200-.100-2.200-.100-2.200 0-3.700 1.300-3.700 3.800v2.400H8v3h2.600V21h2.900Z"/></svg>'),
 ("Instagram", "https://www.instagram.com/shuchiayurveda.official/", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.300" cy="6.700" r="1" fill="currentColor" stroke="none"/></svg>'),
 ("LinkedIn", "https://www.linkedin.com/company/shuchi-ayurveda/", '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.500 9H3.800v11h2.700V9ZM5.100 4a1.600 1.600 0 1 0 0 3.200 1.600 1.600 0 0 0 0-3.200ZM20.200 13.700c0-3-1.600-4.900-4.200-4.900-1.300 0-2.200.600-2.700 1.400V9h-2.700v11h2.700v-5.900c0-1.500.700-2.500 2-2.500 1.200 0 1.900.900 1.900 2.500V20h2.900l.100-6.300Z"/></svg>'),
 ("YouTube", "https://www.youtube.com/@ShuchiAyurveda.Official", '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.400A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.400 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.400a2.500 2.500 0 0 0 1.800-1.800c.400-1.600.400-4.800.400-4.800s0-3.200-.400-4.800ZM10 15V9l5.200 3-5.200 3Z"/></svg>'),
]

CONCERN = {"heartiva": "Heart Care", "urotiva": "Kidney & Urinary Care", "fitova": "Weight Balance", "manthrill": "Men's Vitality", "shenity": "Women's Wellness", "hairnova": "Hair Vitality"}
HERBS = [("Arjuna", "Terminalia arjuna", "The classical Hridya herb, used for heart tone and strength.", "heartiva"),
 ("Gokshura", "Tribulus terrestris", "Mutravirechaka; nourishes kidneys and reproductive tissues.", "urotiva"),
 ("Guggul", "Commiphora mukul", "Medohara resin that mobilizes stubborn fat deposits.", "fitova"),
 ("Kaunch Beej", "Mucuna pruriens", "Supports dopamine, fertility, and motivation.", "manthrill"),
 ("Shatavari", "Asparagus racemosus", "Hormonal Rasayana that supports fertility and ojas.", "shenity"),
 ("Bhringraj", "Eclipta alba", "Keshya Rasayana famed for thickening and pigment support.", "hairnova"),
 ("Punarnava", "Boerhavia diffusa", "Diuretic herb that releases water retention and puffiness.", "urotiva"),
 ("Brahmi", "Bacopa monnieri", "Cools the scalp, relieves itch, and steadies the nervous system.", "hairnova")]
PROCESS = [
 ("Sourced from trusted growers", "Premium-quality herbs and the finest natural ingredients, sourced from trusted growers and suppliers across India.", "Botanical Origin", "Pan-India sourcing", '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 38C10 21 21 10 38 10c0 17-11 28-28 28Z"/><path d="M10 38 30 18"/><path d="M21 27h9M17 31v-9"/></svg>'),
 ("Formulated from classical texts", "Formulations rooted in Charaka, Sushruta, and Ashtanga Hridayam, blended with modern wellness protocols.", "Classical Samhita", "Charaka & Sushruta", '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 12h12a4 4 0 0 1 4 4v22a3 3 0 0 0-3-3H8V12Z"/><path d="M40 12H28a4 4 0 0 0-4 4v22a3 3 0 0 1 3-3h13V12Z"/><path d="M13 19h5M13 25h5M30 19h5M30 25h5"/></svg>'),
 ("Crafted in certified facilities", "Manufactured in GMP and ISO certified facilities, free from artificial preservatives, parabens, and harmful chemicals.", "Certified Craft", "GMP & ISO facilities", '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22h24a12 12 0 0 1-24 0Z"/><path d="M16 36h16"/><path d="m28 22 7-12"/><path d="M19 16c0-3 2-4 2-7M25 16c0-2 1.5-3 1.5-5.5"/></svg>'),
 ("Rigorous quality checks", "Every product undergoes rigorous quality checks, ensuring safety, efficacy, and authenticity in every bottle.", "Purity Assay", "Safety & authenticity", '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M24 8 37 13v11c0 8.5-5.5 14-13 17-7.5-3-13-8.5-13-17V13l13-5Z"/><path d="m18 24 4.2 4.2L30 20"/></svg>'),
 ("Delivered with guidance", "Delivered through our Amazon store, with our wellness team on WhatsApp for personalised guidance on usage.", "Guided Care", "Amazon & WhatsApp", '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 9h10v5l4 4v20a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3V18l4-4V9Z"/><path d="M19 14h10M15 24h18"/><path d="M24 28v5M21.5 30.5h5"/></svg>'),
]
CERTS = [("GMP", "GMP Certified", "Good manufacturing practice"), ("ISO", "ISO Certified", "Certified facilities"), ("AYUSH", "AYUSH Licensed", "Select formulations"),
 ("LAB", "Lab Tested", "Purity & heavy-metal safety"), ("VEG", "100% Vegetarian", "Select formulations"), ("PURE", "100% Natural", "No artificial preservatives")]
SPRIG = '<svg class="sp" viewBox="0 0 120 150" aria-hidden="true"><use href="#sprig"/></svg>'

FORM_MAP = {
    "heartiva": ("combo", "Dual Combos", "Syrup + Tablets Combo"),
    "urotiva": ("syrup", "Herbal Syrups", "Therapeutic Syrup"),
    "fitova": ("syrup", "Herbal Syrups", "Botanical Syrup"),
    "manthrill": ("single", "Capsules & Oils", "Herbal Capsules"),
    "shenity": ("combo", "Dual Combos", "Syrup + Tablets Combo"),
    "hairnova": ("single", "Capsules & Oils", "Therapeutic Hair Oil"),
}
RELATED_MAP = {
    "heartiva": [("fitova", "Metabolic & Lipid Support"), ("manthrill", "Daily Vitality Rasayana"), ("shenity", "Dual Combo Ritual")],
    "urotiva": [("fitova", "Agni & Detox Syrup"), ("heartiva", "Circulatory Support"), ("hairnova", "Pitta Cooling Care")],
    "fitova": [("heartiva", "Heart & Lipid Balance"), ("urotiva", "Fluid & Detox Flow"), ("shenity", "Hormonal Metabolism")],
    "manthrill": [("heartiva", "Stamina & Circulation"), ("fitova", "Energy & Metabolism"), ("hairnova", "Stress & Root Care")],
    "shenity": [("hairnova", "Hormone-Linked Hair Care"), ("fitova", "PCOS & Metabolic Balance"), ("heartiva", "Emotional & Cardiac Calm")],
    "hairnova": [("shenity", "Internal Hormonal Harmony"), ("fitova", "Agni & Nutrient Absorption"), ("manthrill", "Stress & Vitality Support")],
}

def catalog_js():
    prods = []
    for p in PRODUCTS:
        fslug, flabel, ftype = FORM_MAP[p["id"]]
        ings = []
        for gh, rows in p["ingr"]:
            for nm, bot, desc in rows:
                ings.append({"name": nm, "botanical": bot, "desc": desc, "group": gh})
        prods.append({
            "id": p["id"],
            "file": p["file"] + ".html",
            "name": p["name"],
            "word": p["word"],
            "cat": p["cat"],
            "concern": CONCERN[p["id"]],
            "short": p["short"],
            "tagline": p["tagline"],
            "pack": p["pack"],
            "form": fslug,
            "formLabel": flabel,
            "formType": ftype,
            "chips": p["chips"],
            "hl": p["hl"],
            "c1": p["c1"],
            "c2": p["c2"],
            "acc": p["acc"],
            "amazon": p["amazon"],
            "ingr": ings,
            "who": [a for a, _ in p["who"]["items"][:4]],
            "dosage": p["use"]["rows"][0][1] if p["use"]["rows"] else "",
            "story": p["story"]["p"][0],
            "related": [rid for rid, _ in RELATED_MAP[p["id"]]],
        })
    herbs = []
    for i, (n, b, d, pid) in enumerate(HERBS):
        key = n.lower().split()[0]
        if key == "arjuna":
            key = "arjun"
        matches = []
        for p in PRODUCTS:
            hit = p["id"] == pid or any(key in nm.lower() for _, rows in p["ingr"] for nm, _, _ in rows)
            if hit:
                matches.append(p["id"])
        herbs.append({"index": i, "name": n, "botanical": b, "desc": d, "primary": pid, "products": matches})
    return "window.SA_CATALOG = " + json.dumps({"products": prods, "herbs": herbs, "wa": WA}, ensure_ascii=False) + ";\n"

def by_id(i):
    return next(p for p in PRODUCTS if p["id"] == i)

# ------------------------------------------------------------------ shell
def style(p):
    return f'--c1:{p["c1"]};--c2:{p["c2"]};--acc:{p["acc"]}'

def head(title, desc, pre=False):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<meta name="theme-color" content="#123325">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:image" content="assets/img/lineup.webp">
<link rel="icon" href="assets/img/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,500;1,500;1,600&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css?v=9">
<link rel="stylesheet" href="assets/css/fx.css?v=17">
<script>(function(d){{d.classList.add('js');try{{if(sessionStorage.getItem('sa-pt')){{sessionStorage.removeItem('sa-pt');d.classList.add('arriving')}}}}catch(e){{}}}})(document.documentElement)</script>
</head>
<body{' class="pre"' if pre else ''}>
<div class="pt" aria-hidden="true"><img src="assets/img/logo-mark.png" alt=""></div>
<div class="progress" aria-hidden="true"></div>
{LEAF_DEFS}
'''

def nav(active):
    links = "".join(f'<a href="{f}"{" aria-current=page" if n == active else ""}>{n}</a>' for n, f in PAGES)
    mlinks = "".join(f'<a href="{f}">{n}</a>' for n, f in PAGES)
    return f'''<header class="nav">
  <div class="wrap">
    <a class="brand" href="index.html" aria-label="Shuchi Ayurveda home"><img src="assets/img/logo.png" alt="Shuchi Ayurveda"></a>
    <nav class="links" aria-label="Primary">{links}</nav>
    <a class="btn" href="{STORE}" target="_blank" rel="noopener">Shop on Amazon {ARROW}</a>
    <button class="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i></button>
  </div>
</header>
<div class="mmenu">{mlinks}<a class="sm" href="{STORE}" target="_blank" rel="noopener">Shop on Amazon →</a><a class="sm" href="{WA}" target="_blank" rel="noopener">WhatsApp us →</a></div>
'''

def footer():
    pl = "".join(f'<li><a href="{p["file"]}.html">{p["name"]}</a></li>' for p in PRODUCTS)
    so = "".join(f'<a href="{u}" target="_blank" rel="noopener" aria-label="{n}">{i}</a>' for n, u, i in SOCIAL)
    return f'''<footer class="footer">
  <div class="wrap">
    <div class="fgrid">
      <div><a class="brand" href="index.html" aria-label="Shuchi Ayurveda home"><img src="assets/img/logo.png" alt="Shuchi Ayurveda"></a>
        <p>A remarkable legacy, long associated with Ayurveda and credibility.</p><div class="social">{so}</div></div>
      <div><h4>Products</h4><ul>{pl}</ul></div>
      <div><h4>Company</h4><ul><li><a href="about.html">About Us</a></li><li><a href="products.html">Our Products</a></li><li><a href="contact.html">Contact</a></li><li><a href="terms-and-conditions.html">Terms &amp; Conditions</a></li><li><a href="privacy-policy.html">Privacy Policy</a></li></ul></div>
      <div><h4>Reach Us</h4><ul><li>Titanium City Center Mall, Jodhpur Village, Ahmedabad, Gujarat 380058</li><li><a href="tel:+919998854848">+91 99988 54848</a></li><li><a href="mailto:info@shuchiayurveda.com">info@shuchiayurveda.com</a></li></ul></div>
    </div>
    <div class="fbot"><span>© 2026 Shuchi Ayurveda. All Rights Reserved.</span><span>GMP · ISO certified · 100% natural</span></div>
  </div>
  <div class="fword" aria-hidden="true"><span data-fit=".96" data-maxh=".4">SHUCHI AYURVEDA</span></div>
</footer>
<a class="wa" href="{WA}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">{WA_IC}</a>
<div class="sa-modal" id="sa-modal" hidden role="dialog" aria-modal="true" aria-labelledby="sa-modal-title">
  <div class="sa-modal-bg" data-modal-close></div>
  <div class="sa-modal-box"><button class="sa-modal-x" type="button" data-modal-close aria-label="Close">×</button><div class="sa-modal-body" id="sa-modal-body"></div></div>
</div>
<script src="assets/js/main.js?v=7" defer></script>
<script src="assets/js/fx.js?v=7" defer></script>
<script src="assets/js/catalog.js?v=5" defer></script>
<script src="assets/js/showcase.js?v=10" defer></script>
</body>
</html>
'''

def marquee(words, cls=""):
    one = "".join(f"<span>{e(w)}</span>" for w in words)
    return f'<div class="strip {cls}" aria-hidden="true"><div class="track">{one * 4}</div></div>'

def faq_html(items):
    return "".join(f"<details{' open' if i == 0 else ''}><summary>{e(q)}</summary><p>{e(a)}</p></details>" for i, (q, a) in enumerate(items))

def leaf(kind, x, y, s, r, i):
    t = 3.2 + (i * 37 % 18) / 10
    return f'<span class="leaf" style="--x:{x};--y:{y};--s:{s};--r:{r}deg;--t:{t}s;--dl:-{(i * 13 % 40) / 10}s"><svg viewBox="0 0 100 150"><use href="#{kind}"/></svg></span>'

def pcard(p, badge=None, compare=False):
    fslug, _, _ = FORM_MAP[p["id"]]
    tag = f'<span class="pcard-tag">{e(badge)}</span>' if badge else ""
    cmp_btn = f'<button class="pcard-btn cmp-btn" type="button" data-cmp="{p["id"]}" aria-pressed="false">+ Compare</button>' if compare else ""
    return f'''<article class="pcard" style="{style(p)}" data-pid="{p["id"]}" data-form="{fslug}" data-r>
  {tag}<a class="pcard-hit" href="{p["file"]}.html" aria-label="Explore {e(p["name"])}"></a>
  <span class="bw">{p["word"]}</span><img src="assets/img/p-{p["id"]}.webp" alt="{e(p["name"])}" loading="lazy">
  <small>{e(p["short"])}</small><h3>{e(p["name"])}</h3>
  <div class="pcard-acts"><button class="pcard-btn" type="button" data-qv="{p["id"]}">Quick View</button>{cmp_btn}<a class="go" href="{p["file"]}.html" aria-label="View {e(p["name"])}">{ARROW}</a></div>
</article>'''

def cta():
    return f'''<section class="section cta">
  <canvas class="gl" aria-hidden="true"></canvas>
  <div class="wrap center">
    <span class="eyebrow" data-r>Begin your ritual</span>
    <h2 class="display" data-r>Restore your body’s <em>natural intelligence</em></h2>
    <p class="lead" data-r>Authentic formulations, transparent sourcing, and uncompromised purity — delivered to your door through our Amazon store, with guidance on WhatsApp whenever you need it.</p>
    <div class="btns" data-r><a class="btn" href="{STORE}" target="_blank" rel="noopener">Shop on Amazon {ARROW}</a><a class="btn ghost" href="{WA}" target="_blank" rel="noopener">Talk to our wellness desk</a></div>
  </div>
</section>'''

# ------------------------------------------------------------------ home
def home():
    slides = ""
    for i, p in enumerate(PRODUCTS):
        k = "leaf" if i % 2 == 0 else "sprig"
        k2 = "sprig" if i % 2 == 0 else "leaf"
        o = i * 23
        leaves = (leaf(k, "24%", "20%", "clamp(34px,4.4vw,66px)", -28 + o, i) + leaf(k2, "71%", "24%", "clamp(40px,5.2vw,80px)", 32 - o, i + 1) +
                  leaf(k, "12%", "38%", "clamp(44px,5.6vw,88px)", -64 + o, i + 2) + leaf(k2, "83%", "46%", "clamp(38px,4.8vw,74px)", 48 + o, i + 3) +
                  leaf(k, "65%", "70%", "clamp(30px,3.8vw,58px)", 118 - o, i + 4))
        corner = leaf(k2, "-4%", "56%", "clamp(140px,17vw,270px)", 24 + o, i + 5) + leaf(k, "87%", "-6%", "clamp(120px,14vw,220px)", 200 - o, i + 6)
        slides += f'''
  <section class="slide{" cur" if i == 0 else ""}" style="{style(p)}" aria-label="{e(p["name"])}">
    <div class="layer l-word"><span class="word" data-fit=".94" data-maxh=".34">{p["word"]}</span></div>
    <div class="layer l-shadow"><i class="floor"></i></div>
    <div class="layer l-corner">{corner}</div>
    <div class="layer l-prod"><img src="assets/img/p-{p["id"]}.webp" alt="{e(p["name"])} — {e(p["pack"])}"{"" if i == 0 else ' loading="lazy"'}></div>
    <div class="layer l-leaf">{leaves}</div>
    <div class="layer l-info">
      <div class="info"><span class="cat">{e(p["cat"])}</span><h2>{e(p["name"])}</h2><p>{e(p["tagline"])}</p>
        <div class="btns"><a class="btn" href="{p["file"]}.html">Discover {ARROW}</a><a class="btn ghost" href="{p["amazon"]}" target="_blank" rel="noopener">Buy on Amazon</a></div></div>
      <div class="spec"><div class="num">0{i + 1}<small>/ 0{len(PRODUCTS)}</small></div><ul><li>{e(p["pack"])}</li><li>{e(p["hl"][0])}</li><li>{e(p["hl"][1])}</li></ul></div>
    </div>
  </section>'''
    tabs = "".join(f'<button aria-label="{e(p["name"])}">{p["word"].title()}</button>' for p in PRODUCTS)
    items = "".join(f'<button class="w-item" style="--a:{i * 60}deg;{style(p)}" data-c="{p["c1"]}" aria-label="{e(p["name"])}"><span><img src="assets/img/p-{p["id"]}.webp" alt="" loading="lazy"></span></button>' for i, p in enumerate(PRODUCTS))
    centers = "".join(f'<img src="assets/img/p-{p["id"]}.webp" alt="{e(p["name"])}" loading="lazy">' for p in PRODUCTS)
    panels = "".join(f'''<div class="w-panel"><span class="cat">{e(p["cat"])}</span><h3>{e(p["name"])}</h3><p>{e(p["tagline"])}</p>
      <ul class="chips"><li>{e(p["pack"])}</li><li>{e(p["hl"][0])}</li></ul>
      <div class="btns"><a class="btn" href="{p["file"]}.html">View formulation {ARROW}</a><button class="btn ghost" type="button" data-qv="{p["id"]}">Quick view</button></div></div>''' for p in PRODUCTS)
    quotes = [("Urotiva Syrup has been excellent for my urinary health. The customer support team was very helpful in guiding me through the usage. Authentic Ayurvedic care at its best!", "Vikram Mehta", "Pune, India", "urotiva"),
              ("I've been using Heartiva Combo for 3 months now, and the results are incredible! My energy levels have improved significantly, and I feel more balanced. Truly authentic Ayurvedic formulation!", "Rajesh Kumar", "Delhi, India", "heartiva"),
              ("Fitova Syrup has been a game-changer for my weight management journey. The natural ingredients work so well, and I love that it's GMP certified. Highly recommend!", "Priya Mehta", "Mumbai, India", "fitova"),
              ("Shenity Combo has helped me so much with my menstrual wellness. The traditional Ayurvedic approach combined with modern quality standards makes it trustworthy. Thank you Shuchi Ayurveda!", "Anita Sharma", "Bangalore, India", "shenity")]
    qh = "".join(f'''<blockquote class="rev-item{" on" if i == 0 else ""}" data-ri="{i}">
      <p class="rev-text">“{e(q)}”</p>
      <footer class="rev-meta">
        <div><b>{e(n)}</b><span>{e(c)}</span></div>
        <a class="rev-link" href="{by_id(pid)["file"]}.html">Used {e(by_id(pid)["name"])} {ARROW}</a>
      </footer>
    </blockquote>''' for i, (q, n, c, pid) in enumerate(quotes))
    rev_tabs = "".join(f'''<button class="rev-row{" on" if i == 0 else ""}" type="button" data-ri-btn="{i}" aria-pressed="{"true" if i == 0 else "false"}">
      <span class="rev-row-n">0{i + 1}</span>
      <span class="rev-row-who"><b>{e(n)}</b><small>{e(c)} · {e(by_id(pid)["name"])}</small></span>
      <span class="rev-row-stars" aria-hidden="true">★★★★★</span>
    </button>''' for i, (_, n, c, pid) in enumerate(quotes))
    faqs = [("Are your products 100% natural and safe?", "Yes, all our products are 100% natural and made from authentic Ayurvedic herbs. We follow GMP and ISO certified manufacturing processes to ensure the highest quality and safety standards. Our formulations are free from artificial preservatives, parabens, and harmful chemicals."),
            ("How long does it take to see results?", "Results vary based on individual body constitution and the product used. Generally, you may start noticing improvements within 2-4 weeks of consistent use. For best results, we recommend following the prescribed dosage for at least 60-90 days, as Ayurvedic treatments work on restoring natural balance over time."),
            ("Can I use your products with other medications?", "We recommend consulting with your Ayurvedic practitioner or healthcare provider before combining our products with prescription medications. Our team is available via WhatsApp for personalized guidance on product compatibility and dosage."),
            ("Do you ship internationally?", "Currently, we primarily serve customers within India through our Amazon store and direct orders. For international shipping inquiries, please contact us directly through our contact page or WhatsApp, and we'll assist you with available options."),
            ("What makes Shuchi Ayurveda products different?", "Our products are rooted in classical Ayurvedic texts like Charaka, Sushruta, and Ashtanga Hridayam. We blend ancient Rasayana principles with modern GMP-certified manufacturing. Every formulation is crafted with authentic herbs, transparent sourcing, and uncompromised purity to restore your body's natural intelligence."),
            ("How should I store your products?", "Store our products in a cool, dry place away from direct sunlight. Keep them in their original containers with the lid tightly closed. Avoid storing near strong odors or in high humidity areas. Check the expiration date and use within the recommended timeframe.")]
    concerns = "".join(f'''<a class="concern" href="{p["file"]}.html" style="{style(p)}" data-r><span class="n">0{i + 1}</span><h3>{e(CONCERN[p["id"]])}</h3>
      <span class="pn">Formulation<b>{e(p["name"])}</b></span><span class="go">{ARROW}</span><img src="assets/img/p-{p["id"]}.webp" alt="" loading="lazy"></a>''' for i, p in enumerate(PRODUCTS))
    process = "".join(
        f'''<article class="proc-blade{" is-active" if i == 0 else ""}" data-proc-blade="{i}">
      <button type="button" class="pb-trigger" aria-expanded="{"true" if i == 0 else "false"}" aria-controls="proc-panel-{i + 1}">
        <span class="pb-num">0{i + 1}</span>
        <span class="pb-dot" aria-hidden="true"></span>
        <span class="pb-spine">{e(title)}</span>
      </button>
      <div class="pb-panel" id="proc-panel-{i + 1}">
        <div class="pb-panel-inner">
          <div class="pb-top">
            <span class="pb-meta">Stage 0{i + 1} — {e(kicker)}</span>
            <span class="pb-tag">{e(tag)}</span>
          </div>
          <div class="pb-body">
            <div class="pb-glyph">
              <span class="pb-big" aria-hidden="true">0{i + 1}</span>
              <div class="pb-ic">{icon}</div>
            </div>
            <h3>{e(title)}</h3>
            <p>{e(desc)}</p>
          </div>
          <div class="pb-foot">
            <div class="pb-trace" aria-hidden="true">{"".join(f'<i class="{"on" if j == i else ""}"></i>' for j in range(len(PROCESS)))}</div>
            {f'<button type="button" class="pb-next" data-proc-next>Next: Stage 0{i + 2} {ARROW}</button>' if i < len(PROCESS) - 1 else f'<a class="pb-next" href="products.html">Explore formulations {ARROW}</a>'}
          </div>
        </div>
      </div>
    </article>'''
        for i, (title, desc, kicker, tag, icon) in enumerate(PROCESS)
    )
    herbs = "".join(f'''<button class="herb-tab{" on" if i == 0 else ""}" type="button" data-herb-tab="{i}" style="--hc1:{by_id(pid)["c1"]};--hc2:{by_id(pid)["c2"]}" role="tab" aria-selected="{"true" if i == 0 else "false"}">
      <span class="ht-num">0{i + 1}</span>
      <span class="ht-info"><b>{e(n)}</b><small>{e(b)}</small></span>
      <span class="ht-dot" aria-hidden="true"></span>
    </button>''' for i, (n, b, _, pid) in enumerate(HERBS))
    certs = "".join(f'<div class="trust-item" data-r style="--d:{i * .05:.2f}s"><span class="trust-mark">{a}</span><div><b>{e(b)}</b><small>{e(c)}</small></div></div>' for i, (a, b, c) in enumerate(CERTS))
    return head("Shuchi Ayurveda | Authentic Ayurvedic Wellness", "Authentic wellness with deep-rooted Ayurvedic wisdom and unwavering credibility. GMP & ISO certified herbal formulations for heart, kidney, metabolism, vitality, women's wellness and hair.", pre=True) + f'''
<div class="intro" role="status" aria-label="Shuchi Ayurveda intro">
  <video src="assets/video/intro.mp4?v=3" autoplay muted loop playsinline preload="auto"></video>
  <div class="intro-vig" aria-hidden="true"></div>
  <div class="intro-core">
    <div class="intro-logo"><img src="assets/img/logo.png" alt="Shuchi Ayurveda"></div>
    <div class="intro-tag"><i></i><span>Pure herbs · Timeless wisdom</span><i></i></div>
    <div class="intro-bar"><b><u></u></b></div>
    <div class="intro-pct">0%</div>
    <div class="intro-stat">Awakening classical wisdom</div>
  </div>
  <button class="skip" type="button">Skip intro</button>
</div>
{nav("Home")}
<main>
<div class="hero" aria-roledescription="carousel" aria-label="Our Ayurvedic products">{slides}
  <div class="hero-ui">
    <div class="tabs">{tabs}<i class="ul"></i></div>
    <button class="arrow prev" aria-label="Previous product">{ARROW_L}</button>
    <button class="arrow next" aria-label="Next product">{ARROW}</button>
  </div>
</div>
{marquee(["GMP Certified", "ISO Certified", "100% Natural", "Classical Ayurvedic Texts", "Authentic Herbs", "Uncompromised Purity", "15K+ Happy Customers"])}

<section class="section manifesto" id="manifesto">
  <span class="deco" data-float="-.18" data-rot="-24" style="left:4%;top:16%;width:clamp(70px,9vw,150px)"><svg viewBox="0 0 120 150"><use href="#sprig"/></svg></span>
  <span class="deco" data-float=".22" data-rot="38" style="right:6%;top:52%;width:clamp(60px,8vw,130px)"><svg viewBox="0 0 100 150"><use href="#leaf"/></svg></span>
  <span class="deco" data-float="-.1" data-rot="140" style="right:22%;top:8%;width:clamp(36px,4vw,70px)"><svg viewBox="0 0 100 150"><use href="#leaf"/></svg></span>
  <div class="wrap">
    <span class="eyebrow" data-r>Our Philosophy</span>
    <p class="big" data-scrub>Rooted in the classical texts of Charaka, Sushruta, and Ashtanga Hridayam. Crafted with authentic herbs, transparent sourcing, and uncompromised purity — to <em>restore your body’s natural intelligence.</em></p>
    <div class="sign" data-r>Shuchi Ayurveda · Ahmedabad, India</div>
  </div>
</section>

<section class="section light" id="about">
  <div class="wrap">
    <div class="about-top">
      <div class="about-lead">
        <span class="eyebrow" data-r>Shuchi Ayurveda</span>
        <h2 class="display" data-r>Authentic wellness with deep-rooted <em>Ayurvedic wisdom</em></h2>
        <p class="lead" data-r>A remarkable legacy, long associated with Ayurveda and unwavering credibility — crafting pure herbal and nutraceutical formulations for all ages.</p>
        <div class="about-actions" data-r>
          <div class="btns"><a class="btn dark" href="about.html">Our story {ARROW}</a><a class="btn ghost" href="products.html">Explore collection</a></div>
          <svg class="about-seal" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="aseal" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"/></defs><text><textPath href="#aseal">SHUCHI AYURVEDA ✦ PURE RASAYANA ✦ </textPath></text><circle cx="60" cy="60" r="22" fill="none" stroke="rgba(154,118,48,.45)" stroke-width="1"/><text x="60" y="65" text-anchor="middle" class="aseal-n">10+</text></svg>
        </div>
      </div>
      <div class="about-dossier" id="about-dossier" data-r>
        <button class="dos-row on" type="button" data-dos="0" aria-expanded="true">
          <div class="dos-head"><span class="dos-n">01</span><h3>Classical Lineage</h3><span class="dos-plus" aria-hidden="true"></span></div>
          <div class="dos-body"><p>Deep roots in classical Ayurvedic tradition and medicinal science — guided by Charaka, Sushruta, and Ashtanga Hridayam.</p></div>
        </button>
        <button class="dos-row" type="button" data-dos="1" aria-expanded="false">
          <div class="dos-head"><span class="dos-n">02</span><h3>Uncompromised Purity</h3><span class="dos-plus" aria-hidden="true"></span></div>
          <div class="dos-body"><p>Formulated with the restorative power of authentic Ayurvedic herbs, prioritizing safety and effectiveness in every bottle.</p></div>
        </button>
        <button class="dos-row" type="button" data-dos="2" aria-expanded="false">
          <div class="dos-head"><span class="dos-n">03</span><h3>GMP &amp; ISO Certified</h3><span class="dos-plus" aria-hidden="true"></span></div>
          <div class="dos-body"><p>Manufactured under certified GMP and ISO quality standards, free from artificial preservatives, parabens, and harmful chemicals.</p></div>
        </button>
        <button class="dos-row" type="button" data-dos="3" aria-expanded="false">
          <div class="dos-head"><span class="dos-n">04</span><h3>Holistic All-Age Care</h3><span class="dos-plus" aria-hidden="true"></span></div>
          <div class="dos-body"><p>Preferred herbal and nutraceutical wellness solutions crafted for everyday balance across generations.</p></div>
        </button>
      </div>
    </div>
    <figure class="lineup-stage" data-r>
      <div class="lineup-frame"><img src="assets/img/lineup.webp" alt="The complete Shuchi Ayurveda range — Heartiva, Fitova, Hairnova, Urotiva, Shenity and Manthrill" loading="lazy"></div>
      <figcaption class="lineup-bar"><span><b>10+ Years</b> of Ayurvedic Excellence</span><span><b>6 Formulations</b> · Heart to Hair</span><span><b>GMP &amp; ISO</b> Certified Craft</span></figcaption>
    </figure>
    <div class="stats">
      <div data-r><b data-count="10" data-suf="+">10+</b><span>Years Experience</span></div>
      <div data-r style="--d:.08s"><b data-count="15" data-suf="K+">15K+</b><span>Happy Customers</span></div>
      <div data-r style="--d:.16s"><b data-count="100" data-suf="%">100%</b><span>Natural Products</span></div>
      <div data-r style="--d:.24s"><b>GMP</b><span>Certified Quality</span></div>
    </div>
  </div>
</section>

<section class="section" id="concerns">
  <div class="wrap">
    <span class="eyebrow" data-r>Shop by concern</span>
    <h2 class="display" data-r>Find the formulation <em>made for you</em></h2>
    <p class="lead" data-r>From cardiac health to urinary wellness, weight management, and vitality — complete holistic solutions for your wellness journey.</p>
    <div class="concerns">{concerns}</div>
  </div>
</section>

<section class="section light finder-sec" id="finder">
  <div class="wrap">
    <div class="finder-head">
      <div><span class="eyebrow" data-r>Guided Discovery</span><h2 class="display" data-r>Find your <em>Ayurvedic match</em></h2></div>
      <p class="lead" data-r>Answer three quick preferences to discover the Shuchi Ayurveda formulation aligned with your daily wellness routine.</p>
    </div>
    <div class="finder-box" id="sa-finder" data-r></div>
    <p class="fine" style="text-align:left;margin-top:16px">Wellness guidance only — not a medical diagnosis. Please consult an Ayurvedic practitioner for personalized advice.</p>
  </div>
</section>

<section class="section wheel-sec" id="range">
  <div class="glow"></div>
  <div class="wrap wheel-grid">
    <div>
      <span class="eyebrow" data-r>Our Ayurvedic Products</span>
      <h2 class="display" data-r>Six formulations. One <em>circle of care.</em></h2>
      <div class="w-copy" data-r>{panels}</div>
      <div class="w-ctrl" data-r><button class="arrow w-prev" aria-label="Previous product">{ARROW_L}</button><button class="arrow w-next" aria-label="Next product">{ARROW}</button><span class="count"><b>01</b> / 0{len(PRODUCTS)}</span></div>
    </div>
    <div class="wheel" data-r>
      <div class="orbit"></div>
      <div class="w-center">{centers}</div>
      <div class="ring">{items}</div>
    </div>
  </div>
</section>

<section class="section light proc-sec" id="process">
  <div class="wrap">
    <div class="proc-head">
      <div>
        <span class="eyebrow" data-r>From herb to bottle</span>
        <h2 class="display" data-r>Purity, at <em>every step</em></h2>
      </div>
      <div class="proc-intro" data-r>
        <p class="lead">How every Shuchi Ayurveda formulation travels from the field to your daily ritual.</p>
        <div class="proc-pager">
          <span class="proc-count"><b>01</b> / 0{len(PROCESS)}</span>
          <div class="proc-arrows">
            <button type="button" data-proc-dir="-1" aria-label="Previous stage"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M19 12H5m6-6-6 6 6 6"/></svg></button>
            <button type="button" data-proc-dir="1" aria-label="Next stage"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></button>
          </div>
        </div>
      </div>
    </div>
    <div class="proc-folio" role="region" aria-label="Formulation journey stages">{process}</div>
  </div>
</section>

<section class="section film" id="film">
  <div class="wrap film-grid">
    <div>
      <span class="eyebrow" data-r>The Shuchi film</span>
      <h2 class="display" data-r>Six formulations, <em>in motion</em></h2>
      <p class="lead" data-r>Introducing the Shuchi Ayurveda range — Hairnova, Urotiva, Fitova, Shenity, Heartiva and more. Watch the story behind every bottle.</p>
      <div class="btns" data-r><a class="btn" href="products.html">Explore the range {ARROW}</a><a class="btn ghost" href="https://www.youtube.com/@ShuchiAyurveda.Official" target="_blank" rel="noopener">More on YouTube</a></div>
    </div>
    <div class="film-frame" data-r>
      <svg class="rot" viewBox="0 0 132 132" aria-hidden="true"><defs><path id="circ" d="M66 66m-52 0a52 52 0 1 1 104 0a52 52 0 1 1-104 0"/></defs><text><textPath href="#circ">SHUCHI AYURVEDA ✦ WATCH THE FILM ✦ </textPath></text></svg>
      <div class="v"><video src="assets/video/film.mp4" poster="assets/video/film-poster.jpg" muted loop playsinline preload="none"></video>
        <button class="snd" type="button"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9H4Zm12.500 3a4 4 0 0 0-2.500-3.700v7.400a4 4 0 0 0 2.500-3.700Z"/></svg><span>Play with sound</span></button></div>
    </div>
  </div>
</section>

<section class="section light herbs" id="herbs">
  <div class="wrap">
    <div class="herb-head">
      <div><span class="eyebrow" data-r>The herbs behind the formulas</span>
      <h2 class="display" data-r>Authentic botanicals, <em>precise roles</em></h2></div>
      <p class="lead" data-r>Every herb is chosen for a specific Ayurvedic action — select a botanical specimen to inspect its role and the formulations it powers.</p>
    </div>
    <div class="herbarium" id="herbarium" data-r>
      <div class="herb-plate" id="herb-plate" style="--c1:{by_id(HERBS[0][3])["c1"]};--c2:{by_id(HERBS[0][3])["c2"]};--acc:{by_id(HERBS[0][3])["acc"]}">
        <div class="hp-art" aria-hidden="true">{SPRIG}<svg class="hp-leaf" viewBox="0 0 100 150"><use href="#leaf"/></svg></div>
        <div class="hp-top"><span class="hp-idx" id="hp-idx">Specimen 01 / 0{len(HERBS)}</span><span class="hp-bot" id="hp-bot">{e(HERBS[0][1])}</span></div>
        <h3 id="hp-name">{e(HERBS[0][0])}</h3>
        <p class="hp-desc" id="hp-desc">{e(HERBS[0][2])}</p>
        <div class="hp-shelf">
          <small>Found in Shuchi formulations</small>
          <div class="hp-prods" id="hp-prods"></div>
        </div>
        <div class="hp-foot">
          <button class="hp-more" type="button" id="hp-more" data-herb="0">Full botanical dossier {ARROW}</button>
          <div class="hp-nav"><button class="arrow" type="button" id="hp-prev" aria-label="Previous herb">{ARROW_L}</button><button class="arrow" type="button" id="hp-next" aria-label="Next herb">{ARROW}</button></div>
        </div>
      </div>
      <div class="herb-index" role="tablist" aria-label="Ayurvedic botanicals">{herbs}</div>
    </div>
  </div>
</section>

<section class="section why-sec" id="why">
  <div class="wrap">
    <div class="why-head">
      <div><span class="eyebrow" data-r>Why Choose Shuchi Ayurveda</span>
      <h2 class="display" data-r>Ancient Ayurvedic wisdom, <em>modern wellness</em></h2></div>
      <div data-r><p class="lead">Experience the perfect blend of ancient Ayurvedic wisdom and modern wellness.</p>
      <a class="why-story" href="about.html">Read our story {ARROW}</a></div>
    </div>
    <div class="why-cols">
      <article class="why-col" data-r>
        <div class="wc-top"><span class="wc-num">01</span><svg class="wc-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21c-5-3-8-7-8-12 4 0 6 1 8 4 2-3 4-4 8-4 0 5-3 9-8 12Z"/><path d="M12 13V4"/></svg></div>
        <small>Pure Ayurveda</small>
        <h3>Herbal Medicine</h3>
        <p>Rooted in classical texts like Charaka and Sushruta, our formulations blend ancient Ayurvedic wisdom with modern wellness protocols.</p>
      </article>
      <article class="why-col" data-r style="--d:.08s">
        <div class="wc-top"><span class="wc-num">02</span><svg class="wc-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg></div>
        <small>100% Natural</small>
        <h3>Fresh Products</h3>
        <p>Premium-quality herbs sourced from trusted growers. GMP-certified processes ensure 100% natural ingredients, free from preservatives.</p>
      </article>
      <article class="why-col" data-r style="--d:.16s">
        <div class="wc-top"><span class="wc-num">03</span><svg class="wc-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18M12 3a4.5 4.5 0 0 0 0 9 4.5 4.5 0 0 1 0 9"/></svg></div>
        <small>Holistic Wellness</small>
        <h3>Total Care</h3>
        <p>From cardiac health to urinary wellness, weight management, and vitality — complete holistic solutions for your wellness journey.</p>
      </article>
    </div>
    <div class="trust-row">{certs}</div>
    <p class="fine" data-r>AYUSH licence and vegetarian certification apply to select formulations — see each product page for details.</p>
  </div>
</section>

<section class="section light" id="testimonials">
  <div class="wrap">
    <div class="rev-head">
      <div><span class="eyebrow" data-r>Testimonials</span><h2 class="display" data-r>Trusted by <em>15,000+</em> wellness seekers</h2></div>
      <div class="rev-rating" data-r><span>★★★★★</span><b>4.9 / 5</b><small>Verified customer stories</small></div>
    </div>
    <div class="rev-stage" id="rev-stage" data-r>
      <div class="rev-feature">
        <div class="rev-mark" aria-hidden="true">“</div>
        <div class="rev-slides">{qh}</div>
        <div class="rev-ctrl">
          <button class="arrow" type="button" id="rev-prev" aria-label="Previous review">{ARROW_L}</button>
          <button class="arrow" type="button" id="rev-next" aria-label="Next review">{ARROW}</button>
          <span class="rev-cnt"><b id="rev-idx">01</b> / 04</span>
        </div>
      </div>
      <div class="rev-list" role="tablist" aria-label="Customer stories">{rev_tabs}</div>
    </div>
  </div>
</section>

<section class="section" id="buy">
  <div class="wrap buy">
    <div><span class="eyebrow" data-r>Where to buy</span><h2 class="display" data-r style="font-size:clamp(26px,3vw,40px)">Just a click away <em>on Amazon</em></h2></div>
    <a class="shop" href="{STORE}" target="_blank" rel="noopener" data-r><small>Available now</small><b>Amazon</b><span>Shop now {ARROW}</span></a>
    <div class="shop" data-r style="--d:.08s"><small>Coming soon</small><b>Flipkart</b><span>Launching soon</span></div>
    <div class="shop" data-r style="--d:.16s"><small>Coming soon</small><b>JioMart</b><span>Launching soon</span></div>
  </div>
</section>

<section class="section light" id="faq">
  <div class="wrap faq-grid">
    <div><span class="eyebrow" data-r>FAQ</span><h2 class="display" data-r>Frequently asked <em>questions</em></h2>
      <p class="lead" data-r>Have a question that's not answered here? Reach out to us via WhatsApp or email — we're always happy to assist you.</p>
      <div class="btns" data-r><a class="btn ghost" href="contact.html">Contact us</a></div></div>
    <div data-r>{faq_html(faqs)}</div>
  </div>
</section>
{cta()}
</main>
''' + footer()

# ------------------------------------------------------------------ product page
def product(p):
    others = [(by_id(rid), reason) for rid, reason in RELATED_MAP[p["id"]]]
    i = PRODUCTS.index(p)
    prev, nxt = PRODUCTS[i - 1], PRODUCTS[(i + 1) % len(PRODUCTS)]
    s = p["story"]
    ingr = ""
    n = 0
    for gh, rows in p["ingr"]:
        if gh:
            ingr += f'<h3 class="ingr-h" data-r>{e(gh)}</h3>'
        ingr += '<div class="ingr" data-r>'
        for a, b, c in rows:
            n += 1
            ingr += f'<article><i>{n:02d}</i><h4>{e(a)}</h4><em>{e(b)}</em><p>{e(c)}</p></article>'
        ingr += "</div>"
    nm = p["word"].title() + ("™" if p["id"] != "manthrill" else "")
    f = p["faq"]
    faqs = [(f"How long does it take to see results with {nm}?", f["results"]),
            (f"Is {nm} safe for long-term use?", f"Yes, {nm} is 100% herbal and follows classical Ayurvedic principles. It's designed for long-term use and is safe when used as directed. However, we recommend consulting with an Ayurvedic practitioner for personalized guidance."),
            (f"Can I use {nm} with other medications?", f"Please consult with your healthcare provider or Ayurvedic practitioner before combining {nm} with prescription medications{', ' + f['meds'] if f['meds'] else ''}. Our team is available via WhatsApp for personalized guidance."),
            (f"What's the best way to use {nm}?", f["time"]),
            (f"Does {nm} have any side effects?", f"{nm} is formulated with gentle, time-tested herbs. Some individuals may experience mild adjustments initially, which typically resolve as the body adapts. If you experience any concerns, please consult with our wellness team.")]
    buy_label = "Buy on Amazon" if "dp/" in p["amazon"] else "Visit our Amazon store"
    return head(f'{p["name"]} | {p["cat"]} | Shuchi Ayurveda', p["tagline"]) + nav("Products") + f'''
<main style="{style(p)}">
<section class="phero">
  <div class="bgword"><span class="word" data-fit=".96" data-maxh=".3">{p["word"]}</span></div>
  <div class="wrap">
    <div>
      <div class="crumbs" data-r><a href="index.html">Home</a> / <a href="products.html">Products</a> / {e(p["name"])}</div>
      <span class="eyebrow" data-r>{e(p["cat"])}</span>
      <h1 data-r>{e(p["title"])}</h1>
      <p class="lead" data-r>{e(p["tagline"])}</p>
      <ul class="chips" data-r><li>{e(p["pack"])}</li>{"".join(f"<li>{e(c)}</li>" for c in p["chips"])}</ul>
      <div class="btns" data-r><a class="btn" href="{p["amazon"]}" target="_blank" rel="noopener">{buy_label} {ARROW}</a><a class="btn ghost" href="{WA}" target="_blank" rel="noopener">Ask on WhatsApp</a></div>
    </div>
    <div class="pshot" data-r>
      <div class="pshot-stage" data-3d>{leaf("sprig", "2%", "6%", "clamp(50px,7vw,96px)", -30, 1)}{leaf("leaf", "84%", "60%", "clamp(44px,6vw,84px)", 40, 3)}<img src="assets/img/p-{p["id"]}.webp" alt="{e(p["name"])} — {e(p["pack"])}"><span class="pshot-shine" aria-hidden="true"></span></div>
      <div class="pshot-ui"><button type="button" data-3d-spin aria-pressed="false">3D Sway</button><button type="button" data-3d-zoom aria-pressed="false">Zoom</button><button type="button" data-3d-reset>Reset</button><span>Move or drag to inspect</span></div>
    </div>
  </div>
</section>
{marquee(p["ticker"], "tint")}

<section class="section light">
  <div class="wrap split">
    <div class="sticky"><span class="eyebrow" data-r>{e(s["eyebrow"])}</span><h2 class="display" data-r>{s["h"]}</h2>
      {"".join(f"<p class='lead' data-r>{e(t)}</p>" if k == 0 else f"<p data-r>{e(t)}</p>" for k, t in enumerate(s["p"]))}</div>
    <div class="cards">{"".join(f'<article class="card" data-r style="--d:{k * .07:.2f}s"><h4>{e(a)}</h4><p>{e(b)}</p></article>' for k, (a, b) in enumerate(s["cards"]))}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <span class="eyebrow" data-r>Ingredients</span><h2 class="display" data-r>{e(p["ingr_h"])}</h2><p class="lead" data-r>{e(p["ingr_p"])}</p>
    {ingr}
  </div>
</section>

<section class="section light">
  <div class="wrap split">
    <div class="sticky"><span class="eyebrow" data-r>How it works</span><h2 class="display" data-r>{p["works"]["h"]}</h2><p class="lead" data-r>{e(p["works"]["p"])}</p></div>
    <div class="steps">{"".join(f'<div class="step" data-r><b>{k + 1:02d}</b><div><h4>{e(a)}</h4><p>{e(b)}</p></div></div>' for k, (a, b) in enumerate(p["works"]["steps"]))}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <span class="eyebrow" data-r>Who can use this</span><h2 class="display" data-r>{p["who"]["h"]}</h2>
    <div class="who">{"".join(f'<article data-r style="--d:{(k % 3) * .08:.2f}s"><h4>{e(a)}</h4><p>{e(b)}</p></article>' for k, (a, b) in enumerate(p["who"]["items"]))}</div>
    <p class="note" data-r>{e(p["who"]["note"])}</p>
  </div>
</section>

<section class="section light">
  <div class="wrap split">
    <div class="sticky"><span class="eyebrow" data-r>How to use</span><h2 class="display" data-r>{p["use"]["h"]}</h2>
      <p class="disc" data-r>Results vary with individual constitution. Please consult your Ayurvedic practitioner or healthcare provider before starting any new regimen.</p></div>
    <div class="rows">{"".join(f'<div class="row" data-r><b>{e(a)}</b><span>{e(b)}</span></div>' for a, b in p["use"]["rows"])}</div>
  </div>
</section>

<section class="buybar">
  <div class="wrap"><div><h3>{e(p["name"])}</h3><p>{e(p["pack"])} · {e(" · ".join(p["chips"]))}</p></div>
  <div class="btns"><a class="btn" href="{p["amazon"]}" target="_blank" rel="noopener">{buy_label} {ARROW}</a><a class="btn ghost" href="contact.html">Contact us</a></div></div>
</section>

<section class="section light">
  <div class="wrap faq-grid">
    <div><span class="eyebrow" data-r>FAQ</span><h2 class="display" data-r>Questions about <em>{nm}</em></h2><p class="lead" data-r>Have a question that's not answered here? Reach out to us via WhatsApp or email — we're always happy to assist you.</p></div>
    <div data-r>{faq_html(faqs)}</div>
  </div>
</section>

<nav class="pnav" aria-label="More products">
  <a href="{prev["file"]}.html" style="{style(prev)}"><small>← Previous</small><b>{e(prev["name"])}</b></a>
  <a href="{nxt["file"]}.html" style="{style(nxt)}"><small>Next →</small><b>{e(nxt["name"])}</b></a>
</nav>
<div class="sbar"><img src="assets/img/p-{p["id"]}.webp" alt=""><span><b>{e(p["name"])}</b><small>{e(p["pack"])}</small></span><a class="btn" href="{p["amazon"]}" target="_blank" rel="noopener">{"Buy now" if "dp/" in p["amazon"] else "Amazon store"}</a></div>

<section class="section light" style="padding-top:clamp(60px,7vw,100px)">
  <div class="wrap"><span class="eyebrow" data-r>Recommended Pairings</span><h2 class="display" data-r>Complementary <em>formulations</em></h2>
  <div class="pgrid">{"".join(pcard(o, badge=reason) for o, reason in others)}</div></div>
</section>
</main>
''' + footer()

# ------------------------------------------------------------------ other pages
def products_page():
    return head("Our Products | Shuchi Ayurveda", "Explore doctor-crafted rasayana lines for heart, kidney, women's health, metabolic balance, hair vitality, and more.") + nav("Products") + f'''
<main>
<section class="phero simple">
  <div class="wrap"><span class="eyebrow" data-r>Our Products</span><h1 data-r>Our Formulation Studio</h1>
  <p class="lead" data-r>Explore doctor-crafted rasayana lines for heart, kidney, women's health, metabolic balance, hair vitality, and more. Filter by format, inspect any bottle in Quick View, or compare up to three formulations side-by-side.</p>
  <ul class="chips" data-r style="justify-content:center"><li>Clinical-grade herbs</li><li>Transparent sourcing</li><li>GMP · ISO certified</li></ul>
  <div class="btns" data-r><a class="btn ghost" href="index.html#finder">Not sure? Try Formulation Finder {ARROW}</a></div></div>
</section>
<section class="section light" style="padding-top:clamp(40px,5vw,70px)">
  <div class="wrap">
    <div class="phead">
      <div><span class="eyebrow" data-r>The Collection</span><h2 class="display" data-r>Authentic Ayurvedic <em>formulations</em></h2></div>
      <div class="pbar" data-r>
        <div class="pfilters" role="group" aria-label="Filter formulations by format">
          <button type="button" data-filter="all" aria-pressed="true">All <span>(6)</span></button>
          <button type="button" data-filter="combo" aria-pressed="false">Daily Combos <span>(2)</span></button>
          <button type="button" data-filter="syrup" aria-pressed="false">Herbal Syrups <span>(2)</span></button>
          <button type="button" data-filter="single" aria-pressed="false">Capsules &amp; Oils <span>(2)</span></button>
        </div>
        <button class="cmp-open" type="button" id="cmp-open-top" disabled>Compare (<b id="cmp-count">0</b>/3)</button>
      </div>
    </div>
    <div class="pgrid" id="pgrid">{"".join(pcard(p, compare=True) for p in PRODUCTS)}</div>
  </div>
</section>
<div class="cmp-tray" id="cmp-tray" hidden>
  <div class="cmp-tray-in">
    <span class="cmp-tray-txt" id="cmp-tray-txt">Select 2–3 formulations to compare</span>
    <div class="cmp-tray-btns"><button class="btn" type="button" id="cmp-go" disabled>Compare now</button><button class="btn ghost" type="button" id="cmp-clear">Clear</button></div>
  </div>
</div>
{cta()}
</main>
''' + footer()

def about_page():
    return head("About Us | Shuchi Ayurveda", "Shuchi Ayurveda is a trusted Ayurvedic wellness brand that seamlessly blends ancient Ayurvedic wisdom with modern science.") + nav("About") + f'''
<main>
<section class="phero simple">
  <div class="wrap"><span class="eyebrow" data-r>Our Story</span><h1 data-r>Welcome to Shuchi Ayurveda</h1>
  <p class="lead" data-r>Shuchi Ayurveda is a trusted Ayurvedic wellness brand that seamlessly blends ancient Ayurvedic wisdom with modern science. We focus on purity, natural ingredients, and holistic healing to provide authentic wellness solutions.</p>
  <div class="btns" data-r><a class="btn" href="products.html">Explore products {ARROW}</a><a class="btn ghost" href="contact.html">Contact us</a></div></div>
</section>
{marquee(["100% Pure & Safe", "GMP · ISO Certified", "Authentic Ayurvedic Formulations", "Holistic Wellness Approach"])}
<section class="section light">
  <div class="wrap">
    <div class="about-top">
      <div><span class="eyebrow" data-r>Our Commitment</span><h2 class="display" data-r>Purity in every bottle, <em>wisdom in every herb</em></h2>
        <p class="lead" data-r>Our products are crafted with the finest natural ingredients, ensuring that every formulation maintains the highest standards of purity while delivering effective results for your overall well-being.</p></div>
      <div class="heritage-copy" data-r>
        <p>We believe in the power of nature and the wisdom of ancient Ayurvedic practices, combined with modern scientific validation. Every product undergoes rigorous quality checks and is manufactured in GMP and ISO certified facilities, ensuring safety, efficacy, and authenticity in every bottle.</p>
        <p style="margin-top:16px">At Shuchi Ayurveda, we are committed to restoring the body's natural intelligence through Rasayana principles, holistic product design, and transparent education. Our vision is to make authentic Ayurveda accessible without compromising purity.</p>
      </div>
    </div>
    <figure class="lineup-stage" data-r>
      <div class="lineup-frame"><img src="assets/img/lineup.webp" alt="The Shuchi Ayurveda product range" loading="lazy"></div>
      <figcaption class="lineup-bar"><span><b>GMP &amp; ISO</b> Certified Facilities</span><span><b>100% Natural</b> Classical Herbs</span><span><b>15K+</b> Happy Customers</span></figcaption>
    </figure>
    <div class="stats">
      <div data-r><b data-count="10" data-suf="+">10+</b><span>Years Experience</span></div>
      <div data-r style="--d:.08s"><b data-count="15" data-suf="K+">15K+</b><span>Happy Customers</span></div>
      <div data-r style="--d:.16s"><b data-count="100" data-suf="%">100%</b><span>Natural Products</span></div>
      <div data-r style="--d:.24s"><b>GMP</b><span>Certified Quality</span></div>
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="center"><span class="eyebrow" data-r>Our Purpose</span><h2 class="display" data-r>Vision &amp; <em>Mission</em></h2><p class="lead" data-r>Guided by classical Ayurvedic wisdom and modern wellness principles, we strive to bring authentic healing to every household.</p></div>
    <div class="pillars" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
      <article class="pillar" data-r><span class="n">Vision</span><h3 style="margin-top:20px">Our Vision</h3><p>To bring Ayurveda in a modern, accessible form for every household, helping people achieve wellness naturally. We envision a world where traditional wisdom and modern science work together to create holistic health solutions.</p></article>
      <article class="pillar" data-r style="--d:.1s"><span class="n">Mission</span><h3 style="margin-top:20px">Our Mission</h3><p>To create safe, effective, and research-based Ayurvedic products that solve real lifestyle health challenges. We are committed to maintaining the highest standards of quality, purity, and authenticity in everything we do.</p></article>
    </div>
  </div>
</section>
<section class="section light">
  <div class="wrap">
    <div class="center"><span class="eyebrow" data-r>Why Choose Us</span><h2 class="display" data-r>What makes us <em>different</em></h2><p class="lead" data-r>We combine ancient wisdom with modern science to deliver authentic Ayurvedic wellness solutions.</p></div>
    <div class="pillars">
      <article class="pillar" data-r><span class="n">01</span><h3 style="margin-top:20px">100% Pure &amp; Safe</h3><p>100% Ayurvedic and safe ingredients with a holistic healing approach that ensures your wellness journey is natural and effective.</p></article>
      <article class="pillar" data-r style="--d:.1s"><span class="n">02</span><h3 style="margin-top:20px">Tradition Meets Modern Science</h3><p>Blending ancient Ayurvedic wisdom with modern research for effective results that work in today's lifestyle.</p></article>
      <article class="pillar" data-r style="--d:.2s"><span class="n">03</span><h3 style="margin-top:20px">Complete Lifestyle Balance</h3><p>Herbal supplements that address mind, body, and lifestyle balance for comprehensive wellness and vitality.</p></article>
    </div>
    <div class="pillars" style="margin-top:20px">
      <article class="pillar" data-r><small>Pure Ingredients</small><p>Only the finest natural ingredients sourced from trusted suppliers across India.</p></article>
      <article class="pillar" data-r style="--d:.1s"><small>Quality Certified</small><p>GMP and ISO certified manufacturing facilities ensuring the highest standards.</p></article>
      <article class="pillar" data-r style="--d:.2s"><small>Holistic Approach</small><p>Comprehensive wellness solutions for mind, body, and lifestyle balance.</p></article>
    </div>
  </div>
</section>
{cta()}
</main>
''' + footer()

def contact_page():
    ic = lambda d: f'<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">{d}</svg></span>'
    return head("Contact | Shuchi Ayurveda", "Reach out for product queries, partnerships, or general guidance. We respond within one business day.") + nav("Contact") + f'''
<main>
<section class="phero simple">
  <div class="wrap"><span class="eyebrow" data-r>Contact us</span><h1 data-r>We’d love to hear from you</h1>
  <p class="lead" data-r>Reach out for appointments, product queries, partnerships, or general guidance. We respond within one business day.</p></div>
</section>
<section class="section light">
  <div class="wrap cgrid">
    <div class="cinfo">
      <div class="ci" data-r>{ic('<path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/>')}<span><small>Visit</small><b>Titanium City Center Mall, Jodhpur Village, Ahmedabad, Gujarat 380058</b></span></div>
      <a href="tel:+919998854848" data-r>{ic('<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>')}<span><small>Call</small><b>+91 99988 54848</b></span></a>
      <a href="{WA}" target="_blank" rel="noopener" data-r>{ic('<path d="M4 20l1.300-4A8 8 0 1 1 8 18.700L4 20Z"/>')}<span><small>WhatsApp</small><b>Message our desk</b></span></a>
      <a href="mailto:info@shuchiayurveda.com" data-r>{ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>')}<span><small>Email</small><b>info@shuchiayurveda.com</b></span></a>
    </div>
    <form class="form" id="contact-form" data-r>
      <h3>Send us a message</h3><p>Share a few details so our counsellors can guide you better.</p>
      <div class="fg">
        <label>Full name<input name="name" required autocomplete="name"></label>
        <label>Email<input name="email" type="email" required autocomplete="email"></label>
        <label>Contact number<input name="phone" type="tel" autocomplete="tel"></label>
        <label>Subject<input name="subject"></label>
        <label class="full">Message<textarea name="message" required></textarea></label>
      </div>
      <div class="btns"><button class="btn" type="submit">Send via WhatsApp {ARROW}</button></div>
      <small class="hint">Submitting opens WhatsApp with your message ready to send to our wellness desk. By submitting, you agree to our <a href="privacy-policy.html" style="text-decoration:underline">Privacy Policy</a> and <a href="terms-and-conditions.html" style="text-decoration:underline">Terms &amp; Conditions</a>.</small>
    </form>
  </div>
</section>
</main>
''' + footer()

def legal_page(title, body):
    return head(f"{title} | Shuchi Ayurveda", f"{title} for Shuchi Ayurveda.") + nav("") + f'''
<main>
<section class="phero simple" style="min-height:44svh"><div class="wrap"><span class="eyebrow" data-r>Legal</span><h1 data-r>{e(title)}</h1></div></section>
<section class="section light"><div class="wrap legal">{body}</div></section>
</main>
''' + footer()

def not_found_page():
    page = head("Page Not Found | Shuchi Ayurveda", "The page you are looking for could not be found.") + nav("") + f'''
<main>
<section class="phero simple" style="min-height:76svh">
  <div class="wrap">
    <span class="eyebrow" data-r>404 · Page Not Found</span>
    <h1 data-r>Return to balance</h1>
    <p class="lead" data-r>The page you requested could not be found. Explore our classical Ayurvedic formulations or return to the homepage.</p>
    <div class="btns" data-r><a class="btn" href="index.html">Back to home {ARROW}</a><a class="btn ghost" href="products.html">Explore products</a></div>
  </div>
</section>
</main>
''' + footer()
    return page.replace("<head>\n", '<head>\n<base href="/">\n', 1)

def sitemap_xml(paths):
    base = "https://shuchiayurveda.com"
    urls = "\n".join(f"  <url><loc>{base}{p}</loc></url>" for p in paths)
    return f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{urls}\n</urlset>\n'

def robots_txt():
    return "User-agent: *\nAllow: /\n\nSitemap: https://shuchiayurveda.com/sitemap.xml\n"

def write(name, content):
    with open(os.path.join(ROOT, name), "w", encoding="utf-8", newline="\n") as fh:
        fh.write(content)
    print("wrote", name)

if __name__ == "__main__":
    write(os.path.join("assets", "js", "catalog.js"), catalog_js())
    write("index.html", home())
    write("products.html", products_page())
    write("about.html", about_page())
    write("contact.html", contact_page())
    write("404.html", not_found_page())
    paths = ["/", "/products", "/about", "/contact"]
    for p in PRODUCTS:
        write(p["file"] + ".html", product(p))
        paths.append("/" + p["file"])
    for slug, title in (("privacy-policy", "Privacy Policy"), ("terms-and-conditions", "Terms & Conditions")):
        src = os.path.join(ROOT, "content", slug + ".html")
        if os.path.exists(src):
            write(slug + ".html", legal_page(title, open(src, encoding="utf-8").read()))
            paths.append("/" + slug)
    write("sitemap.xml", sitemap_xml(paths))
    write("robots.txt", robots_txt())
