"""Batch 5: 50 UK Ltd shops (stoves, pianos, clocks, antiques, furniture). Built from a category factory."""
from gen import P, CH, build

FONTS = [
    ("Fraunces", 700, "family=Fraunces:wght@600;700&family=Inter:wght@400;600", "'Inter'"),
    ("DM Serif Display", 400, "family=DM+Serif+Display&family=DM+Sans:wght@400;600", "'DM Sans'"),
    ("Playfair Display", 700, "family=Playfair+Display:wght@700&family=Work+Sans:wght@400;600", "'Work Sans'"),
    ("Alfa Slab One", 400, "family=Alfa+Slab+One&family=Lato:wght@400;700", "'Lato'"),
    ("Bricolage Grotesque", 700, "family=Bricolage+Grotesque:wght@500;700&family=Nunito+Sans:wght@400;600;700", "'Nunito Sans'"),
    ("Cormorant Garamond", 700, "family=Cormorant+Garamond:wght@600;700&family=Karla:wght@400;600", "'Karla'"),
    ("Archivo Black", 400, "family=Archivo+Black&family=Archivo:wght@400;600", "'Archivo'"),
    ("Libre Baskerville", 700, "family=Libre+Baskerville:wght@700&family=Source+Sans+3:wght@400;600", "'Source Sans 3'"),
]

# (bg, ink, acc, acc2, card2, sky0, sky1, sky2, glow, far, near)
PAL = {
 "stove": [
  ("#f5efe8", "#1f1a17", "#7a2e1c", "#e59a3c", "#e8ddd0", "#140d0a", "#5a2414", "#e08a3c", "#ffd9a0", "#3a2218", "#120b08"),
  ("#f2f0ec", "#1c1e20", "#2f3a40", "#e0683a", "#e1e0dc", "#0f1316", "#33414a", "#e0683a", "#ffcf9a", "#263038", "#0d1114"),
  ("#f4f1ea", "#20201c", "#3b4a2c", "#d9873a", "#e4e2d4", "#121810", "#3b4a2c", "#d9a05a", "#ffe0a8", "#2a3420", "#0f140c"),
  ("#f7f1e6", "#241a12", "#5a3a22", "#f0a03a", "#ebdfcc", "#1a110a", "#6a3a1a", "#f0b05a", "#fff0c0", "#40281a", "#150e08"),
  ("#f1f2f4", "#181c24", "#1f2f4a", "#e8793a", "#dfe3ea", "#0c111c", "#1f2f4a", "#e8793a", "#ffd4a8", "#1a2436", "#0a0e16"),
 ],
 "piano": [
  ("#f4f2ee", "#151515", "#111111", "#c9a45a", "#e6e2da", "#0a0a0a", "#2a2622", "#c9a45a", "#fff2cc", "#201c18", "#080808"),
  ("#f3eee6", "#1d1712", "#4a2a18", "#d4b06a", "#e6dccd", "#120c08", "#4a2a18", "#d4b06a", "#fff0c8", "#2e1c12", "#0c0806"),
  ("#eef0f3", "#14181e", "#1a2a44", "#c8a25a", "#dde2ea", "#0a0f18", "#1a2a44", "#8a9ac0", "#fff4d6", "#152036", "#080c14"),
 ],
 "clock": [
  ("#f4efe6", "#1e1812", "#3e2a18", "#b8863a", "#e6dccb", "#120c06", "#3e2a18", "#c8a060", "#ffe8b8", "#2a1c10", "#0e0904"),
  ("#f0f0ea", "#1a1c18", "#2a3a30", "#b89a4a", "#e0e2d8", "#0e1410", "#2a3a30", "#b89a4a", "#fff0c0", "#1e2a22", "#0a0e0b"),
 ],
 "antique": [
  ("#f5f0e6", "#211b14", "#5a3a28", "#a8884a", "#e8dfcf", "#1a120c", "#5a3a28", "#c8a878", "#fff0d0", "#3a281c", "#140e09"),
  ("#f1efe8", "#1c1d1a", "#3a4a44", "#b0783a", "#e2e1d8", "#121614", "#3a4a44", "#c8a070", "#ffe8c0", "#26302c", "#0c100e"),
  ("#f6f1ea", "#221a1a", "#6a2a2e", "#c0924a", "#eadfd6", "#160c0d", "#6a2a2e", "#d0a070", "#ffe8c8", "#401c1e", "#100809"),
 ],
 "furn": [
  ("#f4f1ec", "#1e1d1b", "#2f4a44", "#c98a5a", "#e6e0d6", "#162320", "#2f4a44", "#d8b090", "#fff0d8", "#22332f", "#101a17"),
  ("#f3f4f7", "#1b2030", "#2b3a67", "#e8b04a", "#e3e7f0", "#141a33", "#2b3a67", "#8a9ac8", "#fff2cc", "#2a3558", "#141a2c"),
  ("#f6f2ec", "#22201c", "#6a4a2e", "#7a9a7a", "#e9e1d4", "#1a140e", "#6a4a2e", "#c8a880", "#fff0d4", "#3e2c1c", "#140f0a"),
 ],
}

PROPS = {
 "stove": [["stove", 260, 700, 1.5], ["flame", 470, 700, 1.0], ["fireplace", 1250, 700, 1.4], ["tree", 1450, 700, 1.3, "#3a4a30", "#4a3020"]],
 "piano": [["piano", 280, 700, 1.7], ["lamp", 500, 700, 1.1], ["chair", 1260, 700, 1.1], ["piano", 1440, 700, 1.2]],
 "clock": [["clock", 270, 700, 1.7], ["vase", 470, 700, 1.0], ["clock", 1250, 700, 1.3], ["lamp", 1440, 700, 1.1]],
 "antique": [["vase", 260, 700, 1.3], ["clock", 450, 700, 1.4], ["chair", 1250, 700, 1.3], ["lamp", 1440, 700, 1.1]],
 "furn": [["sofa", 270, 700, 1.6], ["lamp", 480, 700, 1.1], ["bed", 1250, 700, 1.4], ["chair", 1440, 700, 1.1]],
}


def products(cat, v, extra=None):
    acc, acc2, card2 = v[2], v[3], v[4]
    if cat == "stove":
        L = [P("s1", "5kW wood-burning stove", "Example listing. Supply only.", 1195, "stoves", "stove", card2, acc, acc2, "Popular"),
             P("s2", "8kW multi-fuel stove", "Example listing. Supply only.", 1595, "stoves", "stove", "#efe9e0", "#2a2a2a", acc2),
             P("s3", "Stove fitted, with survey", "Example package. Final price after survey.", 2995, "fitted", "flame", card2, acc2, acc, frm=True),
             P("f1", "Stone fireplace surround", "Example listing.", 895, "fire", "fireplace", "#efe9e0", "#cfc4b4", acc2),
             P("f2", "Inset gas fire", "Example listing. Fitted by a Gas Safe engineer.", 1295, "fire", "fireplace", card2, acc, acc2, frm=True),
             P("a1", "Log basket and tool set", "Example listing.", 129, "acc", "box", "#efe9e0", acc, acc2)]
        cats = [["stoves", "Stoves"], ["fitted", "Fitted packages"], ["fire", "Fires and fireplaces"], ["acc", "Accessories"]]
        modes = [["supply", "Supply only, collect from showroom", 0], ["fit", "Supply and fit (home survey first)", 0]]
    elif cat == "piano":
        L = [P("p1", "Upright piano, reconditioned", "Example listing. Tuned before delivery.", 2450, "upright", "piano", card2, "#1a1a1a", acc2, "Reconditioned"),
             P("p2", "Yamaha upright, pre-owned", "Example listing.", 4950, "upright", "piano", "#efeae2", "#111", acc2),
             P("p3", "Baby grand piano", "Example listing.", 6995, "grand", "piano", card2, "#2a1a10", acc2, frm=True),
             P("p4", "Digital piano", "Example listing.", 895, "digital", "piano", "#eef0f3", "#2a2f3a", acc2),
             P("t1", "Piano tuning visit", "Example listing. Book a date at checkout.", 85, "service", "gear", "#efeae2", acc2, acc),
             P("a1", "Adjustable piano stool", "Example listing.", 149, "service", "chair", card2, "#2a2a2a", acc2)]
        cats = [["upright", "Upright pianos"], ["grand", "Grand pianos"], ["digital", "Digital"], ["service", "Tuning and stools"]]
        modes = [["reserve", "Reserve with a deposit, then come and play it", 0], ["deliver", "Buy now, delivery arranged", 0]]
    elif cat == "clock":
        L = [P("c1", "Georgian longcase clock", "Example listing. Serviced and guaranteed.", 6500, "long", "clock", card2, "#4a2e18", acc2, "Serviced"),
             P("c2", "Victorian longcase clock", "Example listing.", 3950, "long", "clock", "#efe8dc", "#6a4628", acc2),
             P("c3", "Regency bracket clock", "Example listing.", 2850, "bracket", "clock", card2, "#2a1c10", acc2),
             P("c4", "French mantel clock", "Example listing.", 1250, "mantel", "clock", "#efe8dc", acc2, acc),
             P("c5", "Wall regulator", "Example listing.", 1850, "wall", "clock", card2, "#3e2a18", acc2, frm=True),
             P("r1", "Clock service", "Example listing. Quote after inspection.", 180, "wall", "gear", "#efe8dc", acc, acc2, frm=True)]
        cats = [["long", "Longcase"], ["bracket", "Bracket"], ["mantel", "Mantel"], ["wall", "Wall and servicing"]]
        modes = [["reserve", "Reserve and view in the showroom", 0], ["deliver", "Delivered and set up", 0]]
    elif cat == "antique":
        L = [P("a1", "Georgian mahogany chest", "Example listing. Dealer stand 12.", 1450, "furn", "chair", card2, "#5a3420", acc2, "New in"),
             P("a2", "Pair of Victorian vases", "Example listing.", 285, "deco", "vase", "#efe8dc", acc, acc2),
             P("a3", "Silver-plated tea set", "Example listing.", 195, "silver", "jar", card2, "#c8c8c8", acc),
             P("a4", "Mantel clock", "Example listing.", 420, "deco", "clock", "#efe8dc", "#4a2e18", acc2),
             P("a5", "Brass table lamp", "Example listing.", 165, "light", "lamp", card2, acc2, acc),
             P("a6", "Oak carver chair", "Example listing.", 325, "furn", "chair", "#efe8dc", "#6a4628", acc2)]
        cats = [["furn", "Furniture"], ["deco", "Decorative"], ["silver", "Silver and glass"], ["light", "Lighting"]]
        modes = [["collect", "Reserve and collect", 0], ["deliver", "UK delivery", 0]]
    else:  # furn
        L = [P("s1", "Three-seater sofa", "Example listing. Choose fabric in store.", 1495, "sofa", "sofa", card2, acc, acc2, "Popular"),
             P("s2", "Recliner chair", "Example listing.", 895, "sofa", "chair", "#efeae2", acc2, acc, frm=True),
             P("b1", "Pocket sprung mattress, king", "Example listing.", 899, "beds", "bed", card2, acc, acc2),
             P("b2", "Storage divan set, double", "Example listing.", 1195, "beds", "bed", "#efeae2", "#8a9ac8", acc, frm=True),
             P("d1", "Oak dining table", "Example listing.", 1250, "dine", "chair", card2, "#a4763a", acc),
             P("l1", "Table lamp", "Example listing.", 95, "home", "lamp", "#efeae2", acc2, acc)]
        cats = [["sofa", "Sofas and chairs"], ["beds", "Beds"], ["dine", "Dining"], ["home", "Home"]]
        modes = [["deliver", "Delivery", 0], ["collect", "Reserve and see it in store", 0]]
    if extra:
        L = extra(L)
    return L, cats, modes


CHAP = {
 "stove": lambda v: [CH("Wood burners", "Stoves to suit every room and every flue.", v[4], v[2], v[1], v[2], v[3], ["stove", "stove", "flame", "tree"]),
                    CH("Fires and fireplaces", "Gas, electric and stone surrounds.", v[2], v[3], "#fff", v[3], "#fff", ["fireplace", "flame", "fireplace", "box"]),
                    CH("Fitted for you", "Survey, supply and installation.", "#f1e6d4", "#8a5a2a", v[1], "#8a5a2a", v[2], ["gear", "stove", "handle", "flame"]),
                    CH("See them burning", "Come and see them lit in the showroom.", v[1], v[3], "#f5efe8", v[3], "#f5efe8", ["store", "flame", "stove", "fireplace"])],
 "piano": lambda v: [CH("Upright pianos", "Reconditioned, tuned and ready.", v[4], v[2], v[1], "#1a1a1a", v[3], ["piano", "piano", "chair", "lamp"]),
                    CH("Grand pianos", "For the room that deserves one.", v[2], v[3], "#fff", v[3], "#fff", ["piano", "lamp", "piano", "vase"]),
                    CH("Digital", "Quiet practice, headphones on.", "#eef0f3", "#2a3a5a", v[1], "#2a3a5a", v[3], ["piano", "gear", "chair", "box"]),
                    CH("Tuning and care", "Keep it sounding right.", v[1], v[3], "#f4f2ee", v[3], "#f4f2ee", ["gear", "piano", "handle", "store"])],
 "clock": lambda v: [CH("Longcase clocks", "Serviced and set up in your home.", v[4], v[2], v[1], "#4a2e18", v[3], ["clock", "clock", "clock", "lamp"]),
                    CH("Bracket and mantel", "Smaller clocks with big histories.", v[2], v[3], "#fff", v[3], "#fff", ["clock", "vase", "clock", "box"]),
                    CH("Wall clocks", "Regulators and dials.", "#efe6d6", "#6a4628", v[1], "#6a4628", v[2], ["clock", "gear", "clock", "handle"]),
                    CH("Servicing", "Cleaned, repaired and guaranteed.", v[1], v[3], "#f4efe6", v[3], "#f4efe6", ["gear", "clock", "store", "handle"])],
 "antique": lambda v: [CH("Furniture", "Georgian to mid-century.", v[4], v[2], v[1], "#5a3420", v[3], ["chair", "chair", "lamp", "vase"]),
                      CH("Decorative", "Ceramics, glass, pictures and curios.", v[2], v[3], "#fff", v[3], "#fff", ["vase", "jar", "vase", "clock"]),
                      CH("Silver and jewellery", "Small things with stories.", "#efe6d6", "#8a6a3a", v[1], "#8a6a3a", v[2], ["jar", "ring", "gem", "box"]),
                      CH("Many dealers", "A different find on every stand.", v[1], v[3], "#f5f0e6", v[3], "#f5f0e6", ["store", "chair", "vase", "clock"])],
 "furn": lambda v: [CH("Sofas and chairs", "Sit in them first, or choose online.", v[4], v[2], v[1], v[2], v[3], ["sofa", "chair", "sofa", "lamp"]),
                   CH("Beds and mattresses", "Every size and every comfort.", v[2], v[3], "#fff", v[3], "#fff", ["bed", "bed", "lamp", "box"]),
                   CH("Dining", "Tables and chairs for every day.", "#f1e6d4", "#8a5a2a", v[1], "#8a5a2a", v[2], ["chair", "chair", "lamp", "vase"]),
                   CH("Delivered", "Brought in and set up by the team.", v[1], v[3], "#f4f1ec", v[3], "#f4f1ec", ["store", "box", "sofa", "bed"])],
}

SHOP = {
 "stove": ("Shop online", "The showroom, open after hours", "Customers see real prices, buy supply-only or book a fitted install with a survey first."),
 "piano": ("Reserve online", "Choose it tonight, play it tomorrow", "Customers reserve a piano with a deposit, then come and play it before paying the rest."),
 "clock": ("Shop online", "The showroom, open to the world", "Collectors browse, see prices and reserve a clock without waiting for a reply."),
 "antique": ("Shop online", "Every stand, online", "Each dealer's pieces can be listed with a price, reserved and paid for online."),
 "furn": ("Shop online", "The showroom, open after hours", "Customers compare prices, order for delivery or reserve a piece to see in store."),
}

HEROTAIL = {
 "stove": "Let people pick a stove and see a price tonight.",
 "piano": "Let people reserve a piano before someone else does.",
 "clock": "Let collectors see a price and reserve one online.",
 "antique": "Let visitors browse and buy before they visit.",
 "furn": "Let people see prices and order from home.",
}

CTA = {"stove": "Browse stoves and fires", "piano": "Browse pianos", "clock": "Browse clocks", "antique": "Browse the stands", "furn": "Browse the showroom"}

# slug, name, heroWord, where, cat, line1, line2, story, facts, weakness sentence for shoplead
L = [
 ("knightstoves", "R.W. Knight & Son", "KNIGHT", "Marshfield", "stove", "Stoves in Marshfield since 1974.", "Family run, start to finish.", "R.W. Knight & Son has supplied and fitted stoves from Marshfield since 1974. This preview shows the range with prices and a way to buy or book a survey online.", [["Where", "Marshfield, near Chippenham"], ["Since", "1974"], ["Ordering", "Online, supply only or fitted"]]),
 ("besbrodepianos", "Besbrode Pianos", "BESBRODE", "Leeds", "piano", "Hundreds of pianos in Leeds.", "Already priced on your site.", "Besbrode Pianos lists more than 250 pianos with prices. This preview adds the missing step: reserve one online with a deposit, then come and play it.", [["Where", "Leeds"], ["Stock", "250+ pianos"], ["Ordering", "Reserve online with a deposit"]]),
 ("chiversstoves", "Chivers Stove Centre", "CHIVERS", "Devizes", "stove", "Stoves and fires in Devizes.", "See the range and the prices.", "Chivers Stove Centre sells and fits stoves from its Devizes showroom. This preview shows the range with prices and online ordering.", [["Where", "Devizes"], ["Since", "2011"], ["Ordering", "Online, supply only or fitted"]]),
 ("tynesidestoves", "Tyneside Stoves", "TYNESIDE", "Ashington", "stove", "Stoves for the North East.", "From the Ashington showroom.", "Tyneside Stoves supplies and fits stoves from Ashington. This preview shows the range online with prices and a way to buy.", [["Where", "Ashington, Northumberland"], ["Ordering", "Online, supply only or fitted"], ["Prices", "Your own prices would go here"]]),
 ("flamesofyork", "Flames of York", "FLAMES", "York", "stove", "Stoves and fires in York.", "More than 30 years of fitting.", "Flames of York has supplied and fitted stoves and fires for more than 30 years. This preview puts the whole range online with prices.", [["Where", "York"], ["Experience", "30+ years"], ["Ordering", "Online, supply only or fitted"]]),
 ("hannapianos", "A. Hanna & Sons Pianos", "HANNA", "Wimbledon", "piano", "Pianos in Wimbledon since 1960.", "Priced online. Not yet buyable.", "A. Hanna & Sons has sold pianos in Wimbledon since 1960. Today only tuning can be booked online. This preview lets customers reserve a piano too.", [["Where", "Wimbledon, London"], ["Since", "1960"], ["Ordering", "Reserve online with a deposit"]]),
 ("ironandwood", "Iron and Wood", "IRON & WOOD", "Banbury and Kidlington", "stove", "Two stove showrooms.", "Banbury and Kidlington.", "Iron and Wood runs stove showrooms in Banbury and Kidlington. This preview shows the range with prices and online ordering from either.", [["Showrooms", "Banbury and Kidlington"], ["Ordering", "Online, supply only or fitted"], ["Prices", "Your own prices would go here"]]),
 ("wickantiques", "Wick Antiques", "WICK", "Lymington", "antique", "Fine antiques in Lymington.", "The prices are there. The checkout is not.", "Wick Antiques has dealt in fine antiques for more than 40 years. The site shows prices, but the basket goes nowhere. This preview lets customers buy direct.", [["Where", "Lymington, Hampshire"], ["Experience", "40+ years"], ["Ordering", "Buy direct online"]]),
 ("dandabinder", "D & A Binder", "BINDER", "Holloway Road, London", "antique", "Antique shop fittings and cabinets.", "On Holloway Road, London.", "D & A Binder sells antique shop fittings, cabinets and display pieces. The site has a cart, but nothing shows a price. This preview adds prices and checkout.", [["Where", "Holloway Road, London N7"], ["Speciality", "Antique shop fittings"], ["Ordering", "Buy or reserve online"]]),
 ("waveneystoves", "Waveney Stoves & Fireplaces", "WAVENEY", "Bungay", "stove", "Stoves and fireplaces near Bungay.", "The basket is there. The prices are not.", "Waveney Stoves & Fireplaces already has a basket on its site, but no product has a price. This preview shows what a working shop looks like.", [["Where", "Ellingham, near Bungay"], ["Ordering", "Online, supply only or fitted"], ["Prices", "Your own prices would go here"]]),
 ("markgoodwinpianos", "Mark Goodwin Pianos", "GOODWIN", "Oldham", "piano", "Pianos in Royton, Oldham.", "Buy online with confidence.", "Mark Goodwin Pianos lists priced pianos and invites customers to buy online. This preview adds the basket and deposit step that makes that possible.", [["Where", "Royton, Oldham"], ["Ordering", "Reserve or buy online"], ["Prices", "Your own prices would go here"]]),
 ("sussexpianos", "Sussex Pianos", "SUSSEX PIANOS", "Hellingly", "piano", "Pianos in East Sussex since 1995.", "See them, price them, reserve one.", "Sussex Pianos has sold pianos from Hellingly since 1995. This preview gives the Shop link something to show: prices and online reservations.", [["Where", "Hellingly, East Sussex"], ["Since", "1995"], ["Ordering", "Reserve online with a deposit"]]),
 ("howardwalwyn", "Howard Walwyn", "WALWYN", "Kensington", "clock", "Fine antique clocks.", "Kensington Church Street.", "Howard Walwyn deals in fine antique longcase and bracket clocks on Kensington Church Street. This preview shows the clocks with prices and a reserve button.", [["Where", "Kensington Church Street, London W8"], ["Speciality", "Longcase and bracket clocks"], ["Ordering", "Reserve online"]]),
 ("stamfordstoves", "Stamford Stoves", "STAMFORD", "Stamford", "stove", "Stoves in Stamford.", "Including the sale and ex-display.", "Stamford Stoves has a sale and ex-display section, but no prices to go with it. This preview shows those bargains priced and ready to buy.", [["Where", "North Street, Stamford"], ["Ordering", "Online, supply only or fitted"], ["Sale", "Ex-display stoves, priced online"]]),
 ("stovebarn", "The Stove Barn", "STOVE BARN", "Staffordshire", "stove", "Stoves and range cookers.", "In the Staffordshire countryside.", "The Stove Barn sells stoves and range cookers in Staffordshire. This preview shows them with prices and a real basket, not just a saved list.", [["Where", "Staffordshire"], ["Range", "Stoves and range cookers"], ["Ordering", "Online, supply only or fitted"]]),
 ("nottsfireplacecentre", "The Fireplace Centre", "FIREPLACE CENTRE", "West Bridgford", "stove", "Fireplaces in West Bridgford.", "Since 1998.", "The Fireplace Centre has served Nottingham from West Bridgford since 1998. This preview shows fires and stoves with guide prices before the home survey.", [["Where", "West Bridgford, Nottingham"], ["Since", "1998"], ["Ordering", "Online, supply only or fitted"]]),
 ("coppeliaantiques", "Coppelia Antiques", "COPPELIA", "Plumley, Cheshire", "clock", "Antique clocks in Cheshire.", "Since 1993.", "Coppelia Antiques has sold antique clocks from Plumley since 1993. This preview brings the clocks, the prices and one clear name together in one place.", [["Where", "Plumley, Cheshire"], ["Since", "1993"], ["Ordering", "Reserve online"]]),
 ("heatstore", "The Heat Store", "HEAT STORE", "Studley and Charlbury", "stove", "Stoves and range cookers.", "Two showrooms, one shop online.", "The Heat Store sells stoves and range cookers from Studley and Charlbury. This preview puts both showrooms online with prices.", [["Showrooms", "Studley and Charlbury"], ["Range", "Stoves and range cookers"], ["Ordering", "Online, supply only or fitted"]]),
 ("handelpianos", "Handel Pianos", "HANDEL", "Sunningdale", "piano", "Pianos in Sunningdale.", "Priced online. Reserve one here.", "Handel Pianos already shows prices for its pianos. This preview adds the reserve-with-deposit button, so a buyer can secure one straight away.", [["Where", "Sunningdale, Berkshire"], ["Ordering", "Reserve online with a deposit"], ["Prices", "Your own prices would go here"]]),
 ("morleypianos", "Robert Morley & Co", "MORLEY", "Lewisham", "piano", "Pianos in Lewisham since 1881.", "A family firm.", "Robert Morley & Co has been a family piano firm since 1881. The site has a cart, but nothing carries a price. This preview shows a working version.", [["Where", "Lewisham, London"], ["Since", "1881"], ["Ordering", "Reserve or buy online"]]),
 ("adriansteelepianos", "Adrian Steele Pianos", "STEELE", "Maidstone", "piano", "Pianos in Maidstone.", "See them and price them online.", "Adrian Steele Pianos sells pianos from Maidstone. This preview shows the range with prices and a way to reserve one online.", [["Where", "Maidstone, Kent"], ["Ordering", "Reserve online with a deposit"], ["Prices", "Your own prices would go here"]]),
 ("sandpits", "Sandpits Heating Centre", "SANDPITS", "Curry Rivel", "stove", "200+ appliances on display.", "Plus interiors and a teashop.", "Sandpits Heating Centre has more than 200 appliances on display in Somerset. This preview brings that choice online with prices.", [["Where", "Curry Rivel, Somerset"], ["On display", "200+ appliances"], ["Ordering", "Online, supply only or fitted"]]),
 ("nottinghampianos", "Nottingham Pianos", "NOTTINGHAM PIANOS", "Nottingham", "piano", "Pianos for the East Midlands.", "Viewing by appointment.", "Nottingham Pianos shows pianos by appointment. This preview lets customers pick and reserve one online first, so the visit is about playing it.", [["Area", "Nottingham"], ["Viewing", "By appointment"], ["Ordering", "Reserve online with a deposit"]]),
 ("dialsclocks", "Dials Antique Clocks", "DIALS", "Lymington", "clock", "Antique clocks on Quay Hill.", "Lymington.", "Dials Antique Clocks sells antique clocks from Quay Hill in Lymington. This preview shows them with prices and a reserve button.", [["Where", "Quay Hill, Lymington"], ["Open", "Wednesday to Saturday"], ["Ordering", "Reserve online"]]),
 ("leedsstovecentre", "Leeds Fireplaces and Stoves", "LEEDS STOVES", "Leeds", "stove", "Stoves and fires in Leeds.", "25 years of fitting.", "Leeds Fireplaces and Stoves has fitted stoves for 25 years. This preview turns the package builder into a real shop with prices.", [["Where", "Stanningley, Leeds"], ["Experience", "25 years"], ["Ordering", "Online, supply only or fitted"]]),
 ("livingfirecentre", "Living Fire Centre", "LIVING FIRE", "Northallerton", "stove", "The home of wood burning in Northallerton.", "Won't be beaten on price.", "Living Fire Centre promises it won't be beaten on price. This preview shows those prices online, so customers can see it for themselves.", [["Where", "High Street, Northallerton"], ["Experience", "30 years"], ["Ordering", "Online, supply only or fitted"]]),
 ("durhamstoves", "Durham Stoves and Fireplaces", "DURHAM", "Durham", "stove", "Stoves and fireplaces in Durham.", "From the Belmont showroom.", "Durham Stoves and Fireplaces runs a showroom in Belmont. This preview shows the range with prices and one clear way to order.", [["Where", "Belmont, Durham"], ["Ordering", "Online, supply only or fitted"], ["Prices", "Your own prices would go here"]]),
 ("weymouthpianos", "Weymouth Pianos", "WEYMOUTH", "Weymouth", "piano", "Pianos in Weymouth since 1980.", "Priced online. Reserve one here.", "Weymouth Pianos already lists prices, such as Yamaha uprights. This preview adds reserve-with-deposit in place of call-us-or-email-us.", [["Where", "Weymouth, Dorset"], ["Since", "1980"], ["Ordering", "Reserve online with a deposit"]]),
 ("celebrationsturriff", "Celebrations of Turriff", "CELEBRATIONS", "Turriff", "furn", "Furniture, beds and gifts.", "On Main Street, Turriff.", "Celebrations of Turriff sells furniture, beds and gifts. Its online shop sells vouchers only. This preview adds the furniture and beds.", [["Where", "Main Street, Turriff"], ["Range", "Furniture, beds and gifts"], ["Ordering", "Online, delivery or reserve"]]),
 ("cobhamfurniture", "The Cobham Furniture Centre", "COBHAM", "Cobham", "furn", "Surrey's independent furniture retailer.", "Since 1979.", "The Cobham Furniture Centre has sold furniture on Cobham High Street since 1979. This preview shows the range with prices and online ordering.", [["Where", "High Street, Cobham"], ["Since", "1979"], ["Ordering", "Online, delivery or reserve"]]),
 ("greensofthame", "Greens of Thame", "GREENS", "Thame", "furn", "Furniture and beds in Thame.", "On the Upper High Street.", "Greens of Thame sells furniture and beds on Upper High Street. This preview shows the range with prices, not just a consultation form.", [["Where", "Upper High Street, Thame"], ["Range", "Furniture and beds"], ["Ordering", "Online, delivery or reserve"]]),
 ("webbhouse", "Webb House Furnishers", "WEBB HOUSE", "Nantwich", "furn", "Family run since 1974.", "Two showrooms in Nantwich.", "Webb House Furnishers has a basket on its site, but no product has a price. This preview shows the two showrooms' range priced and ready.", [["Where", "Mill Street, Nantwich"], ["Since", "1974"], ["Ordering", "Online, delivery or reserve"]]),
 ("colwynfireplace", "Colwyn Fireplace Centre", "COLWYN", "Colwyn Bay", "stove", "Fireplaces in Colwyn Bay.", "Family run for 30+ years.", "Colwyn Fireplace Centre offers supply-only and collection discounts. This preview shows those prices online so customers can use them.", [["Where", "Mochdre, Colwyn Bay"], ["Experience", "30+ years"], ["Ordering", "Online, supply only or fitted"]]),
 ("davidsalmon", "David Salmon Furnishers", "DAVID SALMON", "Eastbourne", "furn", "Furniture in Eastbourne since 1978.", "The sale, priced online.", "David Salmon Furnishers is running a winter sale. This preview shows sale pieces with their prices, so the offer can be seen from home.", [["Where", "South Street, Eastbourne"], ["Since", "1978"], ["Ordering", "Online, delivery or reserve"]]),
 ("killips", "Killips", "KILLIPS", "Shipley", "furn", "Carpets, beds and furniture.", "40+ years in Shipley.", "Killips says it has excellent prices, but none are on the site. This preview shows them, with a way to order or reserve.", [["Where", "Shipley, West Yorkshire"], ["Experience", "40+ years"], ["Ordering", "Online, delivery or reserve"]]),
 ("jdlister", "J.D. Lister", "J.D. LISTER", "West Cumbria", "furn", "Four stores in West Cumbria.", "One shop online.", "J.D. Lister already shows a cart and card logos, but no product has a price. This preview shows the four stores' range priced and ready.", [["Stores", "Four, in West Cumbria"], ["Ordering", "Online, delivery or reserve"], ["Prices", "Your own prices would go here"]]),
 ("molloys", "Molloys Furnishers", "MOLLOYS", "Southport and Lytham", "furn", "Family run since 1932.", "Southport and Lytham.", "Molloys Furnishers has served Southport and Lytham since 1932. This preview gives the Shop Now button prices and a basket to go with it.", [["Showrooms", "Southport and Lytham"], ["Since", "1932"], ["Ordering", "Online, delivery or reserve"]]),
 ("gloucesterantiques", "Gloucester Antiques Centre", "GLOUCESTER", "Gloucester", "antique", "Dealers under one old roof.", "On Westgate Street.", "Gloucester Antiques Centre houses many dealers on Westgate Street. This preview puts their pieces online, priced and ready to reserve.", [["Where", "26 Westgate Street, Gloucester"], ["Dealers", "Many, under one roof"], ["Ordering", "Reserve or buy online"]]),
 ("elsecarantiques", "Elsecar Antiques Centre", "ELSECAR", "Barnsley", "antique", "At Elsecar Heritage Centre.", "The whole centre, online.", "Elsecar Antiques Centre's online shop shows only a handful of items today. This preview shows what the whole centre could look like online.", [["Where", "Elsecar Heritage Centre, Barnsley"], ["Ordering", "Buy or reserve online"], ["Prices", "Your own prices would go here"]]),
 ("abbottstoves", "Abbott Stoves & Cookers", "ABBOTT", "Stanstead Abbotts", "stove", "Stoves and range cookers.", "Stanstead Abbotts, since 1997.", "Abbott Stoves & Cookers has sold stoves and range cookers since 1997. This preview shows them with prices, before the showroom visit.", [["Where", "High Street, Stanstead Abbotts"], ["Since", "1997"], ["Ordering", "Online, supply only or fitted"]]),
 ("cannockfireplaces", "Cannock Fireplaces and Stoves", "CANNOCK", "Cannock", "stove", "Fireplaces and stoves in Cannock.", "Family run, 35+ years.", "Cannock Fireplaces and Stoves has 35 years of experience. This preview shows the range with prices and a contact button that works.", [["Where", "Peter Rosa Retail Centre, Cannock"], ["Experience", "35+ years"], ["Ordering", "Online, supply only or fitted"]]),
 ("firegroup", "Firegroup", "FIREGROUP", "Edinburgh", "stove", "Fireplaces made in Edinburgh.", "For more than 30 years.", "Firegroup has made fireplaces in Edinburgh for more than 30 years. This preview shows them with guide prices and online ordering.", [["Where", "Stenhouse Mill Wynd, Edinburgh"], ["Experience", "30+ years"], ["Ordering", "Online, supply only or fitted"]]),
 ("staffordfireplaces", "Stafford Fireplaces and Stoves", "STAFFORD", "Stafford", "stove", "Fireplaces and stoves in Stafford.", "Family run, 35+ years.", "Stafford Fireplaces and Stoves has 35 years of experience. This preview shows the range with prices and a way to buy, not just a phone number.", [["Where", "Gaol Road, Stafford"], ["Experience", "35+ years"], ["Ordering", "Online, supply only or fitted"]]),
 ("yorkshirestoves", "Yorkshire Stoves and Fireplaces", "YORKSHIRE", "Huddersfield", "stove", "Stoves and fires in Huddersfield.", "The sale, priced online.", "Yorkshire Stoves and Fireplaces is running a winter sale. This preview shows the sale stoves with their prices and a basket.", [["Where", "Leeds Road, Huddersfield"], ["Since", "2010"], ["Ordering", "Online, supply only or fitted"]]),
 ("canterburyfireplaces", "Canterbury Fireplaces", "CANTERBURY", "Blackburn", "stove", "Fireplaces made in Blackburn.", "Since 1988.", "Canterbury Fireplaces has made fireplaces at Canterbury Street Mill since 1988. This preview shows them with prices and online ordering.", [["Where", "Canterbury Street Mill, Blackburn"], ["Since", "1988"], ["Ordering", "Online, supply only or fitted"]]),
 ("lichfieldantiques", "Lichfield Antiques Centre", "LICHFIELD", "Lichfield", "antique", "60+ dealers in an old school.", "Lichfield.", "Lichfield Antiques Centre has more than 60 dealers in a restored Victorian school. This preview puts their pieces online to browse and reserve.", [["Where", "St Mary's Old School, Lichfield"], ["Dealers", "60+"], ["Ordering", "Reserve or buy online"]]),
 ("snapeantiques", "Snape Antiques Centre", "SNAPE", "Snape Maltings", "antique", "Antiques at Snape Maltings.", "Open seven days.", "Snape Antiques Centre is at Snape Maltings, open seven days a week. This preview lets visitors browse and buy after they go home.", [["Where", "Snape Maltings, Suffolk"], ["Open", "Seven days a week"], ["Ordering", "Reserve or buy online"]]),
 ("coriniumstoves", "Corinium Stoves", "CORINIUM", "Cirencester", "stove", "Stoves in the Cotswolds.", "Since 1986.", "Corinium Stoves has served the Cotswolds since 1986. This preview turns the online range into a shop, with prices and a basket.", [["Where", "South Cerney, Cirencester"], ["Since", "1986"], ["Ordering", "Online, supply only or fitted"]]),
 ("interiors4living", "Interiors 4 Living", "INTERIORS 4 LIVING", "Leeds, Bradford and York", "stove", "Fires, stoves and kitchens.", "Three showrooms.", "Interiors 4 Living has showrooms in Leeds, Bradford and York. This preview shows fires and stoves with prices, not just brochure requests.", [["Showrooms", "Leeds, Bradford and York"], ["Range", "Fires, stoves and kitchens"], ["Ordering", "Online, supply only or fitted"]]),
 ("pipinghotstoves", "Piping Hot Stoves & Fires", "PIPING HOT", "Stockton-on-Tees", "stove", "Stoves and fires in Stockton.", "Family run.", "Piping Hot Stoves & Fires has a quote basket but no prices. This preview shows the supply-only sale stoves priced and ready to buy.", [["Where", "Mandale Retail Park, Stockton-on-Tees"], ["Ordering", "Online, supply only or fitted"], ["Prices", "Your own prices would go here"]]),
]

S = []
ci = {}
for i, (slug, name, word, where, cat, l1, l2, story, facts) in enumerate(L):
    k = ci.get(cat, 0); ci[cat] = k + 1
    v = PAL[cat][k % len(PAL[cat])]
    fd, fw, fl, body = FONTS[(i * 3) % len(FONTS)]
    bg, ink, acc, acc2, card2, s0, s1, s2, glow, far, near = v
    prods, cats, modes = products(cat, v)
    kick, title, lead = SHOP[cat]
    S.append(dict(slug=slug, name=name, where=where, fonts=fl,
        vars=dict(bg=bg, ink=ink, acc=acc, acc2=acc2, onacc="#fff", card="#fff", card2=card2, disp=f"'{fd}'", body=body, dw=str(fw), r=["6px", "10px", "14px", "4px"][i % 4]),
        dispFont=fd, dw=fw, heroWord=word,
        hero=dict(sky=[s0, s1, s2], glow=glow, far=far, near=near, word=bg, sunX=[1180, 420, 1250, 380][i % 4], pa=acc2, pb=bg, props=PROPS[cat]),
        lines=[l1, l2, HEROTAIL[cat]], cta=CTA[cat], chapters=CHAP[cat](v),
        shopkick=kick, shoptitle=title, shoplead=lead + " On the real site, your own stock and prices would be here.",
        cats=cats, products=prods, modes=modes, freeOver=None,
        storytitle="About " + name, story=story, visittitle="Visit", facts=facts))

if __name__ == "__main__":
    assert len(S) == 50, len(S)
    assert len({s["slug"] for s in S}) == 50
    for s in S:
        print(build(s))
