"""Batch 6: 9 replacement shops (Jan 2027). Each was checked first: no way to buy or reserve online."""
from gen import build
from gen5 import FONTS, PAL, PROPS, CHAP, SHOP, HEROTAIL, CTA, products

FIT = ["Ordering", "Online, supply only or fitted"]
DEP = ["Ordering", "Reserve online with a deposit"]
OWN = ["Prices", "Your own prices would go here"]
L = [
 ("benwheelerpianos", "Ben Wheeler Pianos", "BEN WHEELER", "Hampshire", "piano", "Pianos in Hampshire.", "Priced online. Reserve one here.", "Ben Wheeler Pianos already shows its pianos online with prices. This preview adds the next step: reserve one with a deposit, then come and play it.", [["Where", "Hampshire"], DEP, OWN]),
 ("clementpianos", "Clement Pianos", "CLEMENT", "Nottingham", "piano", "New and used pianos in Nottingham.", "Priced online. Reserve one here.", "Clement Pianos sells new and used pianos from Lenton Boulevard, with prices on its site. This preview lets a customer reserve a piano before they visit.", [["Where", "Lenton Boulevard, Nottingham"], ["Viewing", "By appointment"], DEP]),
 ("hearthandhome", "Hearth and Home", "HEARTH & HOME", "Penrith", "stove", "Stoves in Penrith.", "More than 30 on display.", "Hearth and Home has more than 30 stoves on display in Penrith. This preview brings that choice online with prices.", [["Where", "Brunswick Road, Penrith"], ["On display", "30+ stoves"], FIT]),
 ("cornwallwoodburners", "Cornwall Woodburners", "CORNWALL", "Truro", "stove", "Woodburners in Cornwall.", "See the range and the prices.", "Cornwall Woodburners supplies and fits stoves from Truro. This preview shows each stove with a price and a way to order.", [["Where", "Truro, Cornwall"], FIT, OWN]),
 ("kernowfires", "Kernow Fires", "KERNOW FIRES", "Wadebridge and Redruth", "stove", "Stoves and fires in Cornwall.", "Wadebridge and Redruth.", "Kernow Fires has showrooms in Wadebridge and Redruth. This preview shows stoves with prices, and a way to order.", [["Showrooms", "Wadebridge and Redruth"], FIT, OWN]),
 ("chichesterstovecentre", "Chichester Stove Centre", "CHICHESTER", "Chichester", "stove", "Over 70 stoves in Chichester.", "Choose at home. See it in the showroom.", "Chichester Stove Centre has over 70 models on display. This preview shows guide prices first, so customers arrive at the showroom with a shortlist.", [["Where", "St Pancras, Chichester"], ["On display", "Over 70 models"], FIT]),
 ("stovecentre", "Stove Centre", "STOVE CENTRE", "South Molton", "stove", "Stoves and range cookers.", "South Molton, Devon.", "Stove Centre sells stoves and range cookers in South Molton. This preview shows the range with prices, and ex-showroom pieces ready to reserve.", [["Where", "South Molton, Devon"], ["Range", "Stoves and range cookers"], ["Ordering", "Buy or reserve online"]]),
 ("orionheating", "Orion Heating", "ORION", "Takeley", "stove", "Stoves in Takeley since 1977.", "The sale, ready to reserve.", "Orion Heating is a family business that has supplied stoves, fires and cookers since 1977. This preview lets customers reserve a sale stove online.", [["Where", "Takeley, Essex"], ["Since", "1977"], FIT]),
 ("wharfevalleystoves", "Wharfe Valley Stoves", "WHARFE VALLEY", "Collingham", "stove", "Stoves near Wetherby.", "From the Collingham showroom.", "Wharfe Valley Stoves has its showroom in Collingham, near Wetherby. This preview shows the range with prices and a way to order.", [["Where", "Collingham, near Wetherby"], FIT, OWN]),
]

S = []
ci = {}
for i, (slug, name, word, where, cat, l1, l2, story, facts) in enumerate(L):
    k = ci.get(cat, 0); ci[cat] = k + 1
    v = PAL[cat][k % len(PAL[cat])]
    fd, fw, fl, body = FONTS[(i * 3 + 1) % len(FONTS)]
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
    assert len({s["slug"] for s in S}) == 9
    for s in S:
        print(build(s))
