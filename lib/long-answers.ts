// Long, helpful answers for our busiest pages. Edit the words here and the page and its page data both update.
export const ANSWERS_UPDATED = "22 December 2026"
export const ANSWERS_UPDATED_ISO = "2026-12-22"

export interface AnswerSet {
  heading: string
  intro: string
  items: { q: string; a: string[] }[]
}

export const granitePrices: AnswerSet = {
  heading: "Granite prices in Johannesburg: your questions answered in full",
  intro: "Straight answers to what people ask before they order granite. Prices are for Gauteng and include supply and installation unless we say otherwise.",
  items: [
    {
      q: "Why is there such a big gap between R2,500 and R8,500 per square metre?",
      a: [
        "The stone is the biggest reason. Granite is priced by colour, pattern and how hard it is to source. Budget stones such as Kashmir White (about R2,800/m²), Tan Brown (R2,900), New Venetian Gold (R3,100) and Steel Grey (R3,200) make up the R2,500 to R3,200 band. Mid-range stones such as Colonial White (R3,600), Absolute Black (R3,800), Ubatuba (R4,200) and Santa Cecilia (R4,500) run from R3,500 to R4,800.",
        "Premium stones cost more because they are rarer or have a bolder pattern. Blue Pearl is about R5,500/m², Emerald Pearl R6,200, Black Cosmic R7,800 and Azul Aran R8,500. All of these prices include supply and professional installation, so there is no separate fitting fee added on top.",
      ],
    },
    {
      q: "How do I work out how many square metres of granite I need?",
      a: [
        "Measure each straight run of worktop along the front edge, then measure its depth from the wall to the front. Standard kitchen units are about 600 mm deep, and worktops are cut slightly deeper so the stone overhangs the cupboard doors. Multiply length by depth (in metres) for each run, add the runs together, and measure an island separately.",
        "For example, a 2.4 m run and a 1.8 m run, both 0.62 m deep, come to about 2.6 m² (1.49 plus 1.12). In Absolute Black at R3,800/m² that is roughly R9,900 for the stone, supply and fitting, before extras such as a sink cutout or a profiled edge. Send us your measurements or photos on WhatsApp and we will confirm the real number.",
      ],
    },
    {
      q: "What extras should I budget for on top of the price per square metre?",
      a: [
        "Extras are priced separately so you can see exactly what you are paying for. Profiled edges such as bullnose or ogee cost about R180 to R450 per metre. An undermount sink cutout is R850 to R1,500, a hob cutout is R950 to R1,800, a backsplash is R650 to R1,200 per metre, and a waterfall edge is R4,500 to R8,500 per side. Sealing is included with most jobs.",
        "If an old worktop has to come out first, removal is R1,500 to R3,500, and disconnecting and reconnecting plumbing is R1,200 to R2,500. Because we also do plumbing, you can ask for that as part of the same quote instead of finding a separate plumber.",
      ],
    },
    {
      q: "My new oven or hob does not fit the cutout in my granite. Can that be fixed?",
      a: [
        "Yes, and it is one of the most common calls we get. Appliance makers publish the exact cutout size their oven or hob needs, and it often differs by a few millimetres from the opening cut for your old appliance. We measure the new appliance against your existing cutout, extend the cutout in the granite or quartz, finish the cut edge so it looks neat, and fit the appliance. Often only about 10 mm has to come out, but it depends on the oven or stove.",
        "Resizing a cutout in a worktop that is already fitted is a different job from cutting a new cutout in a new worktop, so it is priced separately: R1,800 to R3,200, depending on how many cutouts need resizing. If you do not have an electrician for the connection, we can come with one. Send a photo of the cutout and the oven's model number on WhatsApp for your exact price, or see our oven and hob cutout page.",
        "A tip before you buy: check the cutout size in the appliance's installation guide against your worktop. If they already match, you may not need any stone work at all.",
      ],
    },
    {
      q: "Granite or quartz: which should I choose, and how do the prices compare?",
      a: [
        "Quartz is priced in a similar range to granite, roughly R2,800 to R6,500 per m², so price alone rarely decides it. Granite is natural stone, so every slab is different and the pattern you see on the sample is the character of the stone. Quartz is engineered, so the colour and pattern are more even from slab to slab, and it does not need sealing.",
        "Both are tough enough for a busy family kitchen. Granite handles heat better, although you should still use a trivet for hot pots. Quartz contains resin, so it is better to keep very hot pans off it. If you love a particular look, choose that. If you want the lowest maintenance, quartz is the easier option. See our quartz countertops page for more.",
      ],
    },
    {
      q: "How long does it take, from the first measurement to the granite being fitted?",
      a: [
        "There are three stages. First the measurements are taken, so the stone can be cut to fit your cupboards exactly. Then the slab is cut and finished to those measurements, including any cutouts and edge profiles. Last, the finished pieces are brought to your home and fitted. The fitting itself usually takes about 4 to 6 hours for a standard kitchen. Larger kitchens, islands and waterfall edges take longer.",
        "The time before the fitting day depends on the stone you choose and how busy we are, so ask for our current waiting time when you request your quote. Choosing your stone and settling your cutouts early is the best way to avoid delays.",
      ],
    },
    {
      q: "How do I look after granite so it lasts?",
      a: [
        "Wipe spills quickly, especially oil, wine and anything acidic like lemon juice or vinegar, which can dull some stones if left. Clean with warm water and a mild dish soap, and dry with a soft cloth. Avoid harsh cleaners and abrasive pads, because they can strip the sealer and leave the surface looking dull.",
        "Granite is sealed to resist stains, and a good test is to drip a little water on the surface. If it soaks in and darkens the stone, it is time to reseal, which is a quick job. Use a chopping board rather than cutting on the stone, which blunts your knives, and a trivet under very hot pots.",
      ],
    },
    {
      q: "How do payments work, and what do I need to send to get an exact quote?",
      a: [
        "For granite jobs we ask for a 50% deposit to order materials, with the balance due when the work is complete. To give you an exact quote we need three things: measurements of each run of worktop (or clear photos with a tape measure in view), the stone you like, and a list of cutouts such as the sink and hob, including any appliance models.",
        "The quickest way is to tap Get a quote on this site and answer a few questions, or send photos on WhatsApp to 067 601 4490. We confirm the price with you on WhatsApp before any work is booked.",
      ],
    },
  ],
}

export const kitchenCost: AnswerSet = {
  heading: "Kitchen renovation costs: the questions people ask before they start",
  intro: "Plain answers about money, timing and planning, so you can set a budget and compare quotes with confidence.",
  items: [
    {
      q: "How much does a kitchen renovation cost in Johannesburg?",
      a: [
        "Most kitchens fall into one of three bands. A budget-friendly renovation runs from R50,000 to R120,000 and suits cosmetic updates, rental properties and first-time renovators. A mid-range renovation runs from R150,000 to R300,000 and is what most family homes choose, with custom cupboards, premium granite or quartz and soft-close fittings. A luxury renovation runs from R350,000 to R500,000 and above, with high-end materials and custom design.",
        "Where you fall depends mostly on the size of the kitchen, whether the layout changes, and the materials you choose. The price guide above breaks each band down, and the quickest way to a number for your own kitchen is to send us photos and measurements.",
      ],
    },
    {
      q: "Where does most of the money go in a kitchen renovation?",
      a: [
        "Cupboards usually take the biggest share, about 40 to 45% of the budget. Worktops come next at roughly 20 to 25%, then appliances at 15 to 20%, with the rest going on plumbing, electrical work, tiling, lighting and labour.",
        "That split tells you where a decision matters most. Choosing solid cupboard construction and good hinges and runners will do more for how the kitchen feels in ten years than any single finishing touch. Keep appliances you still like, and spend on the parts you touch every day: drawers, handles and the worktop.",
      ],
    },
    {
      q: "How long will the work take, and what happens at each stage?",
      a: [
        "A full kitchen renovation typically takes six to twelve weeks from sign-off to the finished kitchen. The first stage is design and ordering, because cupboards and stone are made to your measurements. After that comes strip-out of the old kitchen, any plumbing and electrical changes, then tiling or wall repairs, fitting of the cupboards, the worktops and finally appliances, lighting and finishing touches.",
        "Smaller jobs, such as new doors on existing units or a new worktop, are much quicker. Agree the stages and the dates in writing with whoever you hire, so you know when the kitchen will be out of action.",
      ],
    },
    {
      q: "Can I renovate my kitchen for under R100,000?",
      a: [
        "Yes, with sensible choices. The biggest savings come from keeping the layout, because moving plumbing and electrical points is expensive. Choose laminate or melamine cupboards instead of solid wood, a standard-priced granite from the budget band, and keep any appliances that still work.",
        "If your existing cupboard boxes are in good shape, replacing only the doors and the worktop gives you a very different kitchen for a fraction of the cost of a full refit. Tell us your budget up front, and we will suggest where to spend and where to save.",
      ],
    },
    {
      q: "Do I need permits, plans or certificates for a kitchen renovation?",
      a: [
        "Replacing cupboards and worktops does not normally need plans. Structural changes, such as removing a wall, usually do, and so do some alterations to drainage. Budget a few thousand rand for approvals if your project needs them, and check with your municipality.",
        "Electrical and plumbing work should always be done by qualified people, and you should ask for a Certificate of Compliance. An electrical certificate is usually requested when you sell the property, so keep it with your records. If you do not have an electrician, we can come with one.",
      ],
    },
    {
      q: "Can I stay in the house while the kitchen is being renovated?",
      a: [
        "Most families do, but plan for it. Set up a small temporary kitchen with a kettle, a microwave and a table in another room, and expect a few days without running water in the kitchen while the sink and plumbing are changed. Dust travels, so seal doorways with plastic sheeting and move food and crockery out of the work area.",
        "If you are doing a full strip-out, living elsewhere for the messiest week can make the whole thing easier. Talk to us about the sequence, because we can often schedule the noisiest and dustiest work first.",
      ],
    },
    {
      q: "When is the best time of year to renovate a kitchen?",
      a: [
        "Late autumn and winter, from about May to July, tend to be quieter for tradespeople and suppliers, which makes booking easier. Avoid starting right before the December holidays, when many factories and suppliers close and deliveries slow down.",
        "If you want the kitchen ready for a specific date, such as a family event or a move, work backwards. Allow for the design and ordering stage and add some buffer, because made-to-measure items cannot be rushed.",
      ],
    },
    {
      q: "How do I compare kitchen quotes fairly?",
      a: [
        "Ask every company to quote the same thing. A fair comparison lists the cupboard material and thickness, the type of hinges and drawer runners, the worktop stone and edge, and exactly which appliances, taps, sinks and splashbacks are included. Check that removal of the old kitchen, plumbing, electrical work, tiling and making good the walls are written down as included or excluded.",
        "Look at the payment schedule and the timeline too. A quote that is much cheaper than the rest has usually left something out. If you want to know exactly what we include, tap Get a quote, answer a few questions and we will talk you through it on WhatsApp.",
      ],
    },
    {
      q: "What do you need from me to give an accurate kitchen quote?",
      a: [
        "Photos of the whole kitchen from a few angles, rough measurements of each wall, a note of the appliances you plan to keep or buy, and an idea of your style and budget. The more detail you send, the closer the first quote will be to the final price.",
        "Send them on WhatsApp to 067 601 4490, or use the Get a quote button, where you can tap through the questions in about a minute.",
      ],
    },
  ],
}

export const kitchenRenovations: AnswerSet = {
  heading: "Planning your kitchen renovation: the questions we hear most",
  intro: "How a renovation runs, how to choose, and how to avoid the common regrets.",
  items: [
    {
      q: "What happens from the first call to the finished kitchen?",
      a: [
        "It starts with a conversation and photos. You tell us what you want, and we ask about your layout, appliances, style and budget. We then give you a price and confirm it with you on WhatsApp. After you approve, the kitchen is measured so cupboards and worktops can be made to fit.",
        "Next comes the work itself: stripping out the old kitchen if needed, any plumbing and electrical changes, fitting the new units, the worktops and the final details. Throughout the job we keep you updated, and at the end you check the finished kitchen and tell us if anything needs adjusting.",
      ],
    },
    {
      q: "Shaker, modern flat or wood-look: how do I choose a style?",
      a: [
        "Shaker doors have a simple framed panel and suit both traditional and modern homes. They look warm in white or soft colours, and we have fitted them with cup handles and navy metro tiles for a classic look. Modern flat doors have clean lines and suit contemporary homes and smaller spaces, where a plain surface makes the room feel calm.",
        "Wood-look finishes bring warmth, and work especially well with timber-slat details, such as a slatted breakfast bar. Look at our portfolio for real examples of each style, then use the quote questions to tell us which you prefer. If you are not sure, choose Not sure yet and we will show you options.",
      ],
    },
    {
      q: "Can you keep my existing layout and only replace doors and worktops?",
      a: [
        "Yes. If your cupboard boxes are sound, replacing the doors, handles and worktop is often the best value. You get a new look without paying for new carcasses or moving plumbing and electrical points.",
        "We will check the units first. Boxes that are swollen from water damage, or that no longer fit your layout, are better replaced. If the layout does not work for you, we can design a new one, and we will explain what that does to the price before you decide.",
      ],
    },
    {
      q: "How do I plan storage so the kitchen works day to day?",
      a: [
        "Start with what you use most and put it within easy reach, between knee and shoulder height. Deep drawers are more practical than low cupboards for pots and pans, because you can see everything at once. Pull-out wire baskets, like the ones we fitted under a slatted breakfast bar, make corner and base cupboards much easier to use.",
        "Add a spot for the bin, space near the hob for oils and spices, and a plan for small appliances so they do not take over the worktop. Tell us how you cook and who uses the kitchen, and we will plan around that.",
      ],
    },
    {
      q: "How do the worktop and splashback change the look and the price?",
      a: [
        "The worktop is one of the most noticeable parts of the kitchen, and the choice between granite, quartz and laminate affects both the budget and the maintenance. Granite and quartz are tough and long-lasting, while laminate is cheaper but less durable. Our granite price guide shows what each stone costs.",
        "The splashback is a quick way to add personality. Tiles, such as navy metro tiles, give a classic look. A coloured glass splashback is easy to wipe clean and gives a sleek finish. Whatever you choose, plan it together with the worktop and cupboards so the colours work as a set.",
      ],
    },
    {
      q: "Do you also handle the plumbing and electrical work?",
      a: [
        "We are carpenters, granite installers and plumbers, so the cupboards, worktops and plumbing connections can come under one team. For electrical work, if you do not have an electrician we can come with one. Either way, ask for a Certificate of Compliance for any electrical or plumbing work, because it is usually needed when you sell the house.",
        "Having one team plan the whole job helps, because the order of work matters. For example, the plumbing points need to be right before the worktop and sink go in.",
      ],
    },
    {
      q: "How much does a kitchen renovation cost, and where can I read more?",
      a: [
        "Kitchens start from about R50,000 for a budget-friendly renovation, with most family kitchens in the R150,000 to R300,000 range and luxury projects from R350,000. Costs depend on size, layout changes and materials.",
        "Our kitchen renovation cost guide breaks each band down in detail, and our granite price page shows what worktops cost per square metre. For a price on your own kitchen, tap Get a quote and answer a few questions.",
      ],
    },
  ],
}

export const emergencyDoor: AnswerSet = {
  heading: "Emergency door problems: what to do and what it involves",
  intro: "A broken door is stressful. Here is what to do first, what can usually be fixed quickly, and how to prevent it happening again.",
  items: [
    {
      q: "My door was kicked in or the lock was forced. What should I do first?",
      a: [
        "Your safety comes first. If someone may still be on the property, leave and call the police or your security company. Once you are safe, do not tidy up before you have photographed the damage to the door, the frame and the lock, because you will need these pictures for an insurance claim.",
        "Then call us on 067 601 4490. We offer same-day service across Gauteng, and the quickest way to get started is to call and then send photos on WhatsApp so we know what to bring. In the meantime, if the door still shuts, wedge or brace it, and move heavy furniture across the opening if you have to stay in the house.",
      ],
    },
    {
      q: "Can a damaged door frame be repaired, or does the whole door need replacing?",
      a: [
        "It depends on which part is damaged. The door itself, the leaf, can often be repaired if the damage is to the edge or the lock area. A frame that has split around the strike plate, where the latch goes into the frame, can usually be repaired and reinforced with new timber. If the leaf is cracked through or the frame is badly bent, replacing it is the safer choice.",
        "Solid timber doors can usually take a repair. Hollow-core doors, the light ones often used inside, are much harder to repair once the surface is broken. Send us photos of the damage and the whole door, and we will tell you honestly whether to repair or replace.",
      ],
    },
    {
      q: "Why does my door suddenly stick or refuse to close in summer?",
      a: [
        "Timber absorbs moisture from the air and swells, and Highveld summer storms and humid weather are the most common reason a door that closed perfectly in winter suddenly sticks. The wood on the edges can swell by enough to rub on the frame or the floor.",
        "Loose hinge screws and a house that has settled slightly can also pull a door out of line. Often the fix is simple: tighten or reposition the hinges, plane a little off the edge, and seal the edges. To prevent it coming back, make sure every surface of the door, including the top and bottom edges, is painted or sealed, because bare timber absorbs moisture.",
      ],
    },
    {
      q: "My door will not lock, or the key will not turn. Is it the lock or the door?",
      a: [
        "Here is a quick test. Open the door and turn the key or the latch while the door is open. If it turns easily, the lock is fine and the problem is alignment: the latch is not meeting the hole in the frame, usually because the door has dropped or swollen. If the key turns stiffly or the latch sticks even with the door open, the lock itself has failed or is full of dirt or wear.",
        "Alignment is often fixed by adjusting the hinges or the strike plate. A worn or damaged lock is quicker and safer to replace than to repair. Do not force a stuck key, because it can snap inside the lock and make the job harder.",
      ],
    },
    {
      q: "What can be fixed the same day, and what takes longer?",
      a: [
        "Most emergencies can be made safe the same day: replacing a lock or handle, securing a door that has been forced, re-hanging a door that has dropped, adjusting hinges, and repairing or reinforcing a split frame. These are jobs we can usually finish in a single visit.",
        "Anything made to order takes longer. A non-standard door size, a custom design, or matching an existing timber finish has to be made, so we secure the opening for you now and fit the final door when it is ready.",
      ],
    },
    {
      q: "What will an emergency door repair cost?",
      a: [
        "It depends on the damage. If a door has to be replaced and hung, our standard hanging prices apply: R650 per standard interior door and R850 per standard exterior door, with a R300 call-out fee when it is a single door. With two or more doors there is no call-out fee. Non-standard doors are priced per door.",
        "Repairs to frames, locks and edges depend on the work needed, so we will give you a price from your photos before we come, and confirm it with you on WhatsApp. See our door hanging prices for the full breakdown.",
      ],
    },
    {
      q: "How can I make my exterior doors harder to force?",
      a: [
        "Start with the door itself: a solid door is much harder to break than a hollow one. Fit a good quality lock, ideally a deadlock, and fit a reinforced strike plate on the frame with long screws that reach through into the wall behind. Most forced entries break the frame rather than the lock, so strengthening the frame matters as much as the lock.",
        "Hinge-side screws should also be long, and the gap between the door and frame should be small and even. A security gate or burglar-bar door adds another layer. We fit security doors and gates, and can advise on the right combination for your home.",
      ],
    },
    {
      q: "Which areas do you cover for emergency door repairs?",
      a: [
        "We cover Johannesburg, Sandton, Randburg, Fourways, Midrand, Roodepoort, Pretoria, Centurion and the rest of Gauteng. If you are not sure whether we reach you, call 067 601 4490 and ask.",
        "For the fastest response, call first, then send photos of the damage on WhatsApp. That lets us bring the right parts the first time.",
      ],
    },
  ],
}

export const doorHanging: AnswerSet = {
  heading: "Door hanging: everything people ask before booking",
  intro: "How door hanging works, what it costs, and how to avoid the common mistakes.",
  items: [
    {
      q: "What does hanging a door actually involve?",
      a: [
        "Hanging a door is more than putting it on hinges. We measure the frame, mark and cut the hinge recesses so the door sits flush, and fit the hinges, usually three on a full-size door. We then trim the door to fit the opening with an even gap around it, check that it swings freely and does not drift open or closed on its own, and fit the latch or lock so it lines up with the frame.",
        "A well-hung door closes with a light push, latches first time, and has an even gap all the way round. If any of those are wrong, the door will wear and start to stick sooner than it should.",
      ],
    },
    {
      q: "What is the difference between a standard and a non-standard door?",
      a: [
        "A standard door is a typical hinged door that fits a normal opening, inside or outside the house. Our prices for those are R650 per interior door and R850 per exterior door.",
        "Non-standard doors take more time, tools or people. That includes unusually large or heavy doors, double doors, and special types such as pivot, barn and stable doors. These are priced per door, so send us a photo and the size, and we will tell you the price.",
      ],
    },
    {
      q: "Why is there a R300 call-out fee for one door, but not for two or more?",
      a: [
        "The R300 covers us coming to you. With a single door, that trip is the only job on the visit. When there are two or more doors, the visit is spread across the work, so we do not charge it separately.",
        "That means that two interior doors cost R1,300 in total, and two exterior doors R1,700, while one interior door costs R950 and one exterior door R1,150 including the call-out. If you have more doors to hang, it is worth doing them in one visit.",
      ],
    },
    {
      q: "Can you hang doors I have already bought, or do you supply them as well?",
      a: [
        "Both. If you already have the doors, we can do install only. If you would like us to get the doors, we can supply and install. Our quote questions ask you which you need, so we know from the start.",
        "If you have bought the doors yourself, check that they fit before we arrive. Measure the frame opening and compare it with the door size, and send us the measurements. Please do not cut a door to size yourself, because once cut it cannot be made bigger.",
      ],
    },
    {
      q: "My door sticks, scrapes the floor or will not latch. Does it need to be re-hung?",
      a: [
        "Not always. Often the hinges have loosened, and tightening or repositioning them brings the door back into line. If the door has swollen with moisture, a small amount planed off the edge, plus sealing the edges, is enough. A door that has dropped because the frame has moved may need to be re-hung.",
        "Send us a photo of the gap along the top and sides, and tell us where it rubs. That usually tells us which fix is needed, and we can tell you before we come out.",
      ],
    },
    {
      q: "Should I choose a hollow-core or a solid door?",
      a: [
        "For interior rooms such as bedrooms and offices, hollow-core doors are light, affordable and perfectly good. For bathrooms, choose a door that can handle humidity. For exterior doors, choose solid timber or another solid door, because exterior doors have to cope with sun, rain and security, and a thin hollow door will warp, swell or be easy to force.",
        "Whatever you choose, seal all six sides, including the top and bottom edges. This is the simplest way to stop a door swelling and sticking in a wet summer.",
      ],
    },
    {
      q: "How should I prepare for the door hanging visit?",
      a: [
        "Clear the space around each door so we can work, and make sure the new doors are on site and unwrapped if you are supplying them. Tell us about any special requirements, such as a lock you want fitted, or a door that must close tightly against the floor.",
        "If you can, send photos and measurements beforehand on WhatsApp. That lets us bring the right hinges, locks and tools, and finish the job in one visit.",
      ],
    },
    {
      q: "Which locks and handles can you fit at the same time?",
      a: [
        "We fit mortice locksets, tubular latches, bathroom privacy sets, deadlocks and standard lever handles. You can see examples of our locks and handles in our portfolio, including black lever sets on white and timber doors.",
        "Tell us what you have, or what you like, and we will fit it. If you are not sure which lock suits which door, send us a photo of the door and we will advise.",
      ],
    },
  ],
}

export const homeAnswers: AnswerSet = {
  heading: "Questions customers ask before they call us",
  intro: "The short version of how it works, what it costs and where we work.",
  items: [
    {
      q: "How do I get a quote?",
      a: [
        "There are three easy ways. Tap Get a quote on this page and answer a few questions, one at a time, mostly by tapping. Or send photos and a short description on WhatsApp to 067 601 4490. Or call us on the same number.",
        "However you start, we confirm the details and the price with you on WhatsApp before any work is booked, and quotes are free.",
      ],
    },
    {
      q: "Do you charge a call-out fee?",
      a: [
        "For door jobs, a R300 call-out fee applies when we come for a single door. If there are two or more doors, there is no call-out fee. Standard doors are R650 each for interior doors and R850 each for exterior doors.",
        "For other work, we normally quote from your photos and measurements, or after an in-home consultation, and we will tell you before we come out whether there is any charge.",
      ],
    },
    {
      q: "Which areas do you work in?",
      a: [
        "We work across Gauteng, including Johannesburg, Sandton, Randburg, Fourways, Midrand, Roodepoort, Bryanston, Pretoria and Centurion, as well as the East Rand and West Rand. Recent projects include kitchens in Sandton and Randburg, a TV wall in Pretoria, a walk-in closet in Roodepoort and wardrobes in Fourways.",
        "If your suburb is not on our areas list, call or WhatsApp us and ask.",
      ],
    },
    {
      q: "Can I send photos instead of waiting for someone to visit?",
      a: [
        "Yes, and it is usually the fastest way. Send a wide photo that shows the whole space, a few close-ups of the area to be worked on, and a rough measurement if you have a tape measure.",
        "For doors, add the number of doors and whether they are inside or outside. For an oven or hob that does not fit, include the model number. We reply with a price on WhatsApp, and only visit if we need to see more.",
      ],
    },
    {
      q: "Do you supply the materials, or must I buy them?",
      a: [
        "Either. For doors you can choose install only if you already have them, or supply and install. For kitchens and cupboards, we supply the units and finishes as part of the job. For granite and quartz, we supply, cut and fit the stone.",
        "Your quote lists exactly what is included, so you can compare it fairly with any other quote.",
      ],
    },
    {
      q: "What if it is an emergency?",
      a: [
        "Call 067 601 4490 first. For broken or forced doors, we offer same-day service, and we also handle urgent plumbing such as burst pipes and leaks. After you call, send photos on WhatsApp so we know what to bring.",
        "If your safety is at risk, contact the police or your security company first, and photograph any damage for your insurer before it is cleaned up.",
      ],
    },
  ],
}
