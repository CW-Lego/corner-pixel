import json, os, html

T = open(os.path.join(os.path.dirname(__file__), "template.html")).read()
OUT = "/home/claude/corner-pixel/previews"

def P(id, name, desc, price, cat, icon, tint, a, b, tag="", frm=False, sold=False):
    return dict(id=id, name=name, desc=desc, price=price, cat=cat, icon=icon, tint=tint, a=a, b=b, tag=tag, **({"from": True} if frm else {}), **({"sold": True} if sold else {}))

def CH(title, text, bg, fg, ink, a, b, icons):
    return dict(title=title, text=text, bg=bg, fg=fg, ink=ink, a=a, b=b, icons=icons)

SHOPS = []

# 1 Croft Pet Foods
SHOPS.append(dict(
 slug="croftpetfoods", name="Croft Pet Foods", where="Banbury", fonts="family=Bricolage+Grotesque:wght@500;700&family=Nunito+Sans:wght@400;600;700",
 vars=dict(bg="#fbf5ec", ink="#24302f", acc="#e0732f", acc2="#ffb47a", onacc="#fff", card="#fff", card2="#f2e6d4", disp="'Bricolage Grotesque'", body="'Nunito Sans'", dw="700", r="22px"),
 dispFont="Bricolage Grotesque", dw=700, heroWord="CROFT",
 hero=dict(sky=["#20403f","#e6915a","#f7d7a8"], glow="#ffe3b0", far="#3e5f4c", near="#26392f", word="#fff3e2", sunX=1150, pa="#e0732f", pb="#fff3e2",
   props=[["bag",260,700,1.6],["bowl",470,690,1.1],["paw",1320,700,1.2,"#fff3e2","#e0732f"],["bone",1480,690,.9,"#fff3e2","#e0732f"]]),
 lines=["Fifty years of feeding Banbury's pets.","Same family. Same counter.","Now open whenever you are."], cta="Shop pet food",
 chapters=[CH("Dogs","Dry food, raw, treats and chews, all from brands we trust.","#f2e6d4","#e0732f","#24302f","#e0732f","#24302f",["bag","bone","paw","bowl"]),
           CH("Cats","From fussy kittens to old-timers who know what they like.","#24302f","#ffb47a","#fbf5ec","#ffb47a","#fbf5ec",["fish","bowl","paw","fish"]),
           CH("Small pets and birds","Hay, seed, bedding and everything in between.","#e7efe0","#5c7d45","#24302f","#5c7d45","#e0732f",["bird","grain","seed","egg"]),
           CH("Order, then collect","Pick it online tonight, collect it from Broad Street tomorrow.","#e0732f","#fff","#fff","#fff","#24302f",["store","bag","box","paw"])],
 shopkick="Shop online", shoptitle="Everything for your pets, ready when you are", shoplead="Add what you need to the basket and choose collection from the shop or local delivery. On the real site, your own stock and prices would be here.",
 cats=[["dog","Dogs"],["cat","Cats"],["small","Small pets"],["bird","Birds"]],
 products=[P("d1","Adult dog food, 15kg","Complete dry food for everyday feeding.",42.99,"dog","bag","#f6e3cf","#e0732f","#fff3e2","Best seller"),
   P("d2","Natural chews, pack of 6","Long-lasting chews for keen chewers.",8.50,"dog","bone","#efe7da","#c79a62","#fff"),
   P("d3","Raw mince, 1kg","Frozen, ready to portion.",4.25,"dog","steak","#f3dcd5","#c4574a","#fff"),
   P("c1","Cat biscuits, 4kg","Complete food for adult cats.",21.99,"cat","bag","#e2ebe9","#2f6f6a","#fff3e2"),
   P("c2","Wet cat food, 12 pouches","Mixed flavours in jelly.",9.75,"cat","fish","#e8e2f1","#7a64a8","#fff"),
   P("s1","Meadow hay, large bale","Soft, dust-extracted hay for rabbits and guinea pigs.",7.50,"small","grain","#eef0d9","#9a9a3a","#fff"),
   P("b1","Wild bird seed, 12.75kg","High-energy mix for garden birds.",18.99,"bird","seed","#e6efe0","#5c7d45","#e9d5a8"),
   P("b2","Fat balls, tub of 50","Good winter food for garden birds.",11.50,"bird","bird","#f2ead8","#8a6a3a","#24302f")],
 modes=[["collect","Collect from Broad Street",0],["deliver","Local delivery",3.5]], freeOver=40,
 storytitle="A Banbury family business", story="Croft Pet Foods has been part of Banbury for around fifty years. This preview shows how regular customers could reorder their usual food online and pick it up on their way past, without waiting for the phone.",
 visittitle="Find us on Broad Street", facts=[["Address","21–27 Broad Street, Banbury"],["Ordering","Online, any time. Collect in store or choose local delivery."],["Opening hours","Your hours would go here."]]))

# 2 69A Liverpool
SHOPS.append(dict(
 slug="69aliverpool", name="69A", where="Liverpool", fonts="family=DM+Serif+Display&family=Work+Sans:wght@400;500;600",
 vars=dict(bg="#f4ede3", ink="#2a1d18", acc="#7a2e2a", acc2="#d9b26a", onacc="#fff", card="#fffaf3", card2="#eadfce", disp="'DM Serif Display'", body="'Work Sans'", dw="400", r="6px"),
 dispFont="DM Serif Display", dw=400, heroWord="69A",
 hero=dict(sky=["#1d1412","#5a2a24","#c08a52"], glow="#f2c98a", far="#3a2420", near="#1d1412", word="#f4e3c6", sunX=400, pa="#c08a52", pb="#f4e3c6",
   props=[["chair",240,710,1.7],["lamp",470,690,1.4],["clock",1200,700,1.6],["vase",1400,700,1.2],["record",1520,690,.9]]),
 lines=["Every piece here is the only one.","Found, cleaned and priced by hand.","Now you don't have to be on Renshaw Street to buy it."], cta="Browse the shop",
 chapters=[CH("Furniture","Chairs, cabinets and tables with decades already behind them.","#eadfce","#7a2e2a","#2a1d18","#7a2e2a","#d9b26a",["chair","lamp","vase","clock"]),
           CH("Lighting","Lamps that still glow the way they did.","#2a1d18","#d9b26a","#f4ede3","#d9b26a","#f4ede3",["lamp","lamp","vase","clock"]),
           CH("Curios","Clocks, glass and the odd thing you didn't know you needed.","#e3e7df","#4d6a5a","#2a1d18","#4d6a5a","#7a2e2a",["clock","vase","record","gift"]),
           CH("Buy or reserve","Pay online, or put down a deposit and collect it in person.","#7a2e2a","#fff","#fff","#d9b26a","#fff",["store","chair","gift","clock"])],
 shopkick="One-off pieces", shoptitle="This week's finds", shoplead="Each item is one of a kind. Buy it outright or reserve it with a deposit, and it's marked sold the moment it's gone.",
 cats=[["furniture","Furniture"],["lighting","Lighting"],["curios","Curios"]],
 products=[P("f1","Oak armchair","Re-upholstered seat, solid frame.",185,"furniture","chair","#eadfce","#7a2e2a","#d9b26a","Just in"),
   P("f2","Mahogany side cabinet","Two doors, original handles.",240,"furniture","chair","#e5d6c2","#5a3524","#c08a52"),
   P("l1","Brass table lamp","Rewired and tested.",95,"lighting","lamp","#f1e5cc","#b0873a","#2a1d18"),
   P("l2","Opaline glass shade lamp","Soft milky glow.",120,"lighting","lamp","#e6ece6","#7a9a8a","#2a1d18"),
   P("c1","Mantel clock","Wind-up, keeps good time.",145,"curios","clock","#efe2d0","#5a3524","#f4e3c6"),
   P("c2","Studio pottery vase","Glazed in deep green.",48,"curios","vase","#e3e7df","#4d6a5a","#d9b26a"),
   P("c3","1970s vinyl bundle","Ten LPs, mixed genres.",35,"curios","record","#e9e2ea","#2a1d18","#c08a52"),
   P("c4","Victorian writing slope","Brass corners.",0.0,"curios","gift","#eee5d8","#7a2e2a","#d9b26a","Sold",sold=True)],
 modes=[["collect","Collect from the shop",0],["deliver","Arrange delivery",25]],
 storytitle="Liverpool's corner of the past", story="69A on Renshaw Street sells antiques, vintage and curios that you won't find twice. This preview shows how collectors who can't get to Liverpool could still buy or reserve the piece they want.",
 visittitle="Come and have a look", facts=[["Address","75 Renshaw Street, Liverpool"],["Reserving","Reserve any piece online with a deposit."],["Sold items","Clearly marked as sold, never £0.00."]]))
# fix sold price display
SHOPS[-1]["products"][-1]["price"] = 65

# 3 N K Racing
SHOPS.append(dict(
 slug="nkracing", name="N K Racing", where="Leicestershire", fonts="family=Anton&family=Barlow:wght@400;500;600;700",
 vars=dict(bg="#111214", ink="#f1f1ef", acc="#e2261c", acc2="#ff6a5f", onacc="#fff", card="#1c1d21", card2="#18191c", disp="'Anton'", body="'Barlow'", dw="400", r="4px"),
 dispFont="Anton", dw=400, heroWord="NK RACING",
 hero=dict(sky=["#050506","#2a0d0c","#7a1b14"], glow="#ff7a3c", far="#1a1b1f", near="#09090a", word="#f1f1ef", sunX=800, pa="#e2261c", pb="#f1f1ef",
   props=[["wheel",230,700,1.8,"#f1f1ef","#e2261c"],["piston",1250,700,1.4],["pipe",1450,700,1.3],["gear",420,700,1.0,"#3a3b40","#e2261c"]]),
 lines=["Two strokes. One obsession.","Parts for the bikes nobody makes parts for.","Made to order. Now ordered online."], cta="Find your part",
 chapters=[CH("Exhausts","Expansion chambers made for your bike, not a catalogue.","#18191c","#e2261c","#f1f1ef","#e2261c","#f1f1ef",["pipe","pipe","gear","wheel"]),
           CH("Engine parts","Pistons, rebuild kits and the bits that make it sing.","#e2261c","#111214","#fff","#111214","#fff",["piston","gear","spanner","gear"]),
           CH("Made to order","Tell us the bike. We confirm the job before we make it.","#f1f1ef","#e2261c","#111214","#111214","#e2261c",["spanner","gear","piston","wheel"]),
           CH("Order request","Send the details and an optional deposit, any time of day.","#111214","#e2261c","#f1f1ef","#e2261c","#f1f1ef",["box","wheel","pipe","gear"])],
 shopkick="Parts", shoptitle="Pick your bike. Pick your part.", shoplead="Add parts to an order request. Every made-to-order part is confirmed by Nigel before it goes into the workshop.",
 cats=[["exhaust","Exhausts"],["engine","Engine"],["service","Workshop"]],
 products=[P("e1","Expansion chamber, RGV250","Made to order for your bike.",420,"exhaust","pipe","#2a1b1b","#e2261c","#f1f1ef","Made to order",frm=True),
   P("e2","Expansion chamber, TZR250","Made to order for your bike.",420,"exhaust","pipe","#22222a","#c9c9c9","#e2261c",frm=True),
   P("e3","Silencer repack kit","Wadding and fixings.",28,"exhaust","spanner","#26262a","#e2261c","#f1f1ef"),
   P("p1","Piston kit","Matched rings and pin.",115,"engine","piston","#2a2424","#d6d6d6","#e2261c",frm=True),
   P("p2","Crank rebuild","Workshop service.",260,"service","gear","#202024","#e2261c","#111214",frm=True),
   P("p3","Gasket set","Full top-end set.",34,"engine","gear","#26262a","#9a9a9a","#e2261c"),
   P("w1","Order deposit","Secures your place in the queue.",50,"service","box","#2a1b1b","#e2261c","#f1f1ef")],
 modes=[["post","UK post",12],["collect","Collect from workshop",0]],
 storytitle="Built in a Leicestershire workshop", story="N K Racing makes parts for Japanese two-stroke motorcycles. This preview keeps the made-to-order way of working, but lets riders send the exact bike, part and deposit in one go.",
 visittitle="The workshop", facts=[["Where","Stoney Stanton, Leicestershire"],["How ordering works","Send a request. You confirm before anything is made."],["Abroad?","Riders anywhere can send an order request."]]))

# 4 Botany Bay Nurseries
SHOPS.append(dict(
 slug="botanybay", name="Botany Bay Nurseries", where="Astwood Bank", fonts="family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Manrope:wght@400;600;700",
 vars=dict(bg="#f3f5ec", ink="#1f3326", acc="#2f6b3f", acc2="#c6e39a", onacc="#fff", card="#ffffff", card2="#e4ecd8", disp="'Fraunces'", body="'Manrope'", dw="600", r="20px"),
 dispFont="Fraunces", dw=600, heroWord="BOTANY BAY",
 hero=dict(sky=["#9fd0e6","#e9f1d2","#f9f2d6"], glow="#fff4c2", far="#7da463", near="#2f5a35", word="#1f3326", lightSky=True, sunX=1250, pa="#2f6b3f", pb="#e9c46a",
   props=[["flower",230,710,1.4,"#e86a8a","#f5d36a"],["plant",420,700,1.2,"#4e8a45","#b5693a"],["tree",1240,700,1.9,"#3f7a3c","#6b4a2a"],["flower",1420,710,1.1,"#f0b83c","#7a3e8a"],["can",1540,700,.8,"#3b6fa0","#f0b83c"]]),
 lines=["Spring starts here.","Grown in Astwood Bank.","Now in your basket, ready to collect."], cta="Shop the nursery",
 chapters=[CH("Bedding","Trays of colour for borders, pots and baskets.","#fbe6ea","#e86a8a","#1f3326","#e86a8a","#f5d36a",["flower","flower","seed","plant"]),
           CH("Shrubs and trees","Something to plant now and enjoy for years.","#2f5a35","#c6e39a","#f3f5ec","#c6e39a","#6b4a2a",["tree","tree","leaf","plant"]),
           CH("Grow your own","Veg plants, seeds and everything to get started.","#f4ecd2","#9a7a2a","#1f3326","#5c7d45","#e9c46a",["seed","grain","can","leaf"]),
           CH("Click and collect","Choose online, pick up from the nursery.","#2f6b3f","#fff","#fff","#e9c46a","#fff",["store","box","plant","can"])],
 shopkick="Shop online", shoptitle="Pick your plants, collect from the nursery", shoplead="Browse by season, add to your basket and choose a collection day. On the real site, your own stock and prices would be here.",
 cats=[["bedding","Bedding"],["shrubs","Shrubs and trees"],["veg","Grow your own"],["gifts","Gifts"]],
 products=[P("b1","Bedding mix, tray of 24","Colourful mix for borders.",12.99,"bedding","flower","#fbe6ea","#e86a8a","#f5d36a","Spring"),
   P("b2","Geraniums, 1L pots","Long-flowering, easy care.",4.50,"bedding","flower","#fde8e2","#d8443c","#f5d36a"),
   P("s1","Japanese maple","Beautiful autumn colour.",34.99,"shrubs","tree","#f6e3d6","#b8462e","#6b4a2a"),
   P("s2","Hydrangea, 3L","Big blooms all summer.",16.99,"shrubs","flower","#e4e8f6","#6a7fd0","#f3f5ec"),
   P("v1","Tomato plants, pack of 6","Ready to pot on.",6.99,"veg","plant","#eef4e0","#4e8a45","#b5693a"),
   P("v2","Seed potatoes, 2kg","Early variety.",5.49,"veg","seed","#f4ecd2","#9a7a2a","#e4d4a8"),
   P("g1","Watering can, 9L","Galvanised steel.",22.00,"gifts","can","#e6eef4","#3b6fa0","#f0b83c"),
   P("g2","Gift voucher","Spend in the nursery.",25,"gifts","gift","#eaf1e2","#2f6b3f","#e9c46a",frm=True)],
 modes=[["collect","Click and collect",0],["deliver","Local delivery",6]], freeOver=50,
 storytitle="A nursery in Astwood Bank", story="Botany Bay Nurseries grows and sells plants near Redditch. This preview shows the online shop open again in time for spring, with click and collect so plants stay fresh.",
 visittitle="Visit the nursery", facts=[["Where","Astwood Bank, Redditch"],["Online shop","Open again, with click and collect."],["Opening hours","Your hours would go here."]]))

# 5 Raemoir
SHOPS.append(dict(
 slug="raemoir", name="Raemoir Garden Centre", where="Banchory", fonts="family=Cormorant+Garamond:wght@500;700&family=Lato:wght@400;700",
 vars=dict(bg="#f6f3ee", ink="#2b2433", acc="#5b3f6e", acc2="#c9a3d8", onacc="#fff", card="#fff", card2="#ebe4ee", disp="'Cormorant Garamond'", body="'Lato'", dw="700", r="14px"),
 dispFont="Cormorant Garamond", dw=700, heroWord="RAEMOIR",
 hero=dict(sky=["#3b3550","#9c7ea8","#f1d9c4"], glow="#ffe8cf", far="#6b5a7a", near="#2c3a2e", word="#fbf3ea", sunX=420, pa="#7a5a8e", pb="#e9c46a",
   props=[["tree",200,700,2.0,"#2f4a33","#4a3a2a"],["tree",330,705,1.5,"#3a5a3c","#4a3a2a"],["flower",1250,710,1.3,"#b07ad0","#f5d36a"],["can",1400,700,1.0,"#5b3f6e","#e9c46a"],["tree",1520,700,1.7,"#2f4a33","#4a3a2a"]]),
 lines=["Deeside's garden centre.","Plants, foodhall, gifts and a good lunch.","Now open online too."], cta="Shop online",
 chapters=[CH("Plants and garden","Hardy plants for a Deeside garden.","#e5ecdf","#3a5a3c","#2b2433","#3a5a3c","#b07ad0",["tree","flower","plant","can"]),
           CH("Foodhall","Scottish larder favourites to take home.","#f3e6d4","#a4663a","#2b2433","#a4663a","#f6f3ee",["jar","cake","egg","bottle"]),
           CH("Gifts and home","Something for the house, or for someone else's.","#5b3f6e","#c9a3d8","#fbf3ea","#c9a3d8","#fbf3ea",["gift","vase","lamp","gift"]),
           CH("Pets and birds","Food and care for the animals in your life, and in your garden.","#ebe4ee","#5b3f6e","#2b2433","#5b3f6e","#e9c46a",["bird","paw","seed","bowl"])],
 shopkick="Online store", shoptitle="The garden centre, delivered", shoplead="Add to your basket and choose collection or home delivery. On the real site, the basket and checkout would actually work.",
 cats=[["plants","Plants"],["food","Foodhall"],["gifts","Gifts"],["pets","Pets and birds"]],
 products=[P("p1","Rhododendron, 5L","Spring colour for acid soil.",24.99,"plants","flower","#f3e4ef","#b04a8a","#f5d36a"),
   P("p2","Scots pine, 3L","A native evergreen.",19.99,"plants","tree","#e5ecdf","#2f4a33","#4a3a2a"),
   P("f1","Shortbread tin","Butter shortbread, all-butter recipe.",8.50,"food","cake","#f3e6d4","#a4663a","#fbf3ea","Gift idea"),
   P("f2","Heather honey","Scottish heather honey.",7.95,"food","jar","#f6ead0","#c2862a","#fbf3ea"),
   P("g1","Candle lantern","For the table or the porch.",29.00,"gifts","lamp","#ebe4ee","#5b3f6e","#e9c46a"),
   P("g2","Gift card","Spend in the centre or online.",20,"gifts","gift","#efe7f2","#5b3f6e","#c9a3d8",frm=True),
   P("w1","Wild bird seed, 12.75kg","Feed the garden birds.",17.99,"pets","seed","#e6efe0","#5c7d45","#e9d5a8"),
   P("w2","Dog treats, large jar","Baked, wheat-free.",6.50,"pets","bone","#f2ead8","#8a6a3a","#fff")],
 modes=[["collect","Carry to car collection",0],["deliver","Home delivery",7.95]], freeOver=500,
 storytitle="Local, independent, family run", story="Raemoir Garden Centre near Banchory has plants, a foodhall, gifts, pet care and a garden restaurant. This preview shows an online store where the basket and checkout work, so the link on the homepage leads somewhere.",
 visittitle="Visit Raemoir", facts=[["Address","Banchory, Aberdeenshire AB31 4EJ"],["Opening hours","10am to 5pm, Monday to Sunday"],["Café","The Garden Restaurant and Café, 10am to 4pm"]]))

# 6 S&S Argento
SHOPS.append(dict(
 slug="ssargento", name="S&S Argento", where="Glasgow", fonts="family=Bodoni+Moda:opsz,wght@6..96,500;6..96,700&family=Jost:wght@400;500;600",
 vars=dict(bg="#0f0f12", ink="#ecebef", acc="#d9a39a", acc2="#f3d1ca", onacc="#1a1214", card="#18181d", card2="#141418", disp="'Bodoni Moda'", body="'Jost'", dw="500", r="2px"),
 dispFont="Bodoni Moda", dw=500, heroWord="ARGENTO",
 hero=dict(sky=["#07070a","#1e1a22","#4a3a40"], glow="#f3d1ca", far="#141418", near="#0a0a0d", word="#ecebef", sunX=800, pa="#c9c9d2", pb="#d9a39a",
   props=[["ring",300,690,1.4],["charm",1290,690,1.6],["earring",500,690,1.0],["gem",1480,690,1.0,"#d9a39a","#fff"]]),
 lines=["Silver that catches the light.","Nomination, Pilgrim, Sno of Sweden and more.","Three Glasgow stores. Now one online shop."], cta="Shop jewellery",
 chapters=[CH("Charms","Build a bracelet one memory at a time.","#141418","#d9a39a","#ecebef","#d9a39a","#ecebef",["charm","gem","ring","earring"]),
           CH("Rose gold","Warm tones for every day.","#d9a39a","#0f0f12","#1a1214","#1a1214","#fff",["ring","earring","gem","charm"]),
           CH("Gifts","Wrapped and ready, from Valentine's to birthdays.","#ecebef","#d9a39a","#0f0f12","#0f0f12","#d9a39a",["gift","charm","ring","gem"]),
           CH("Delivered or collected","Order online, or collect from your nearest store.","#0f0f12","#d9a39a","#ecebef","#d9a39a","#ecebef",["store","gift","earring","ring"])],
 shopkick="Shop by brand", shoptitle="New in, ready to wear", shoplead="Add pieces to your basket and choose UK delivery or collection from Livingston, Glasgow Fort or East Kilbride.",
 cats=[["charms","Charms"],["rings","Rings"],["earrings","Earrings"],["gifts","Gifts"]],
 products=[P("c1","Composable charm, heart","Stainless steel and enamel.",19.00,"charms","charm","#22222a","#c9c9d2","#d9a39a","Popular"),
   P("c2","Starter bracelet","Ready for your first charms.",29.00,"charms","charm","#26222a","#d9a39a","#ecebef"),
   P("r1","Rose gold stacking ring","Slim band, polished finish.",35.00,"rings","ring","#2a2224","#d9a39a","#ecebef"),
   P("r2","Silver crystal ring","Sterling silver.",42.00,"rings","ring","#22222a","#c9c9d2","#9fc3e8"),
   P("e1","Drop earrings","Rose gold plated.",32.00,"earrings","earring","#2a2224","#d9a39a","#f3d1ca"),
   P("e2","Crystal studs","Everyday sparkle.",22.00,"earrings","gem","#22222a","#b8d4f0","#fff"),
   P("g1","Gift box set","Bracelet and two charms.",59.00,"gifts","gift","#26222a","#d9a39a","#ecebef","Gift idea"),
   P("g2","Gift card","Spend online or in store.",25,"gifts","gift","#22222a","#c9c9d2","#d9a39a",frm=True)],
 modes=[["deliver","UK delivery",3.95],["collect","Collect in store",0]], freeOver=40,
 storytitle="Glasgow's jewellery stockists", story="S&S Argento sells designer and fashion jewellery from stores in Livingston, Glasgow Fort and East Kilbride. This preview shows the online shop open again, so customers outside those towns can buy too.",
 visittitle="Visit us in store", facts=[["Livingston","Mon–Sat 9am–6pm, Sun 10am–5pm"],["Glasgow Fort","Mon–Fri 10am–9pm, Sat 10am–7pm, Sun 10am–6pm"],["East Kilbride","Mon–Sat 9am–5:30pm, Sun 10am–5pm"]]))

# 7 Michael Courtney
SHOPS.append(dict(
 slug="michaelcourtney", name="Michael Courtney Butchers", where="Midhurst", fonts="family=Zilla+Slab:wght@500;700&family=Source+Sans+3:wght@400;600;700",
 vars=dict(bg="#f7f1e6", ink="#2a1a17", acc="#9e2a22", acc2="#e8b9a0", onacc="#fff", card="#fffaf2", card2="#efe3cf", disp="'Zilla Slab'", body="'Source Sans 3'", dw="700", r="8px"),
 dispFont="Zilla Slab", dw=700, heroWord="COURTNEY",
 hero=dict(sky=["#2a1a17","#7a3a2a","#e4b98a"], glow="#ffe0b0", far="#5a6a3a", near="#2f3a22", word="#f7f1e6", sunX=1200, pa="#9e2a22", pb="#f7f1e6",
   props=[["store",300,700,1.8,"#9e2a22","#f7f1e6"],["steak",1250,690,1.3],["sausage",1450,690,1.1],["box",520,700,1.0,"#c99a62","#2a1a17"]]),
 lines=["Butchers in Midhurst since 1977.","Local farms. Proper butchery.","The online shop isn't coming soon. It's here."], cta="Order meat online",
 chapters=[CH("From local farms","Meat we know the story of, from farmers we know by name.","#e9eedf","#5a6a3a","#2a1a17","#5a6a3a","#9e2a22",["tree","grain","egg","leaf"]),
           CH("Cut to order","Tell us how thick, how many, and what it's for.","#9e2a22","#fff","#fff","#fff","#2a1a17",["steak","sausage","steak","box"]),
           CH("Meat boxes","Build a box for the week, or for the freezer.","#efe3cf","#9e2a22","#2a1a17","#c99a62","#2a1a17",["box","steak","sausage","egg"]),
           CH("Collect or delivered","Order online, collect on North Street, or have it brought to you.","#2a1a17","#e8b9a0","#f7f1e6","#e8b9a0","#f7f1e6",["store","box","steak","sausage"])],
 shopkick="Online shop", shoptitle="Order from the counter, from home", shoplead="Add cuts, sausages and meat boxes to your basket. Choose collection from the shop or local delivery.",
 cats=[["beef","Beef"],["pork","Pork"],["boxes","Meat boxes"],["deli","Deli"]],
 products=[P("b1","Sirloin steaks, 2 x 250g","Dry-aged, cut to order.",18.50,"beef","steak","#f3dcd5","#9e2a22","#f7f1e6","Butcher's pick"),
   P("b2","Beef mince, 500g","Lean, minced daily.",5.20,"beef","steak","#f1d8d0","#b8463a","#fff"),
   P("p1","Pork sausages, 6","Made in our shop.",4.80,"pork","sausage","#f4e2d6","#c47a5a","#fff"),
   P("p2","Pork belly, 1kg","For slow roasting.",9.90,"pork","steak","#f6e6dc","#d89a82","#fff"),
   P("x1","Family meat box","A week of meals for four.",55,"boxes","box","#efe3cf","#c99a62","#2a1a17","Popular"),
   P("x2","BBQ box","Burgers, sausages, steaks and ribs.",65,"boxes","box","#f1e1cc","#9e2a22","#f7f1e6"),
   P("d1","Free-range eggs, dozen","From a local farm.",4.20,"deli","egg","#f6efdc","#e9d5a8","#c99a62"),
   P("d2","Pork pie","Hand-raised.",6.50,"deli","cake","#f3e6d4","#b8843a","#f7f1e6")],
 modes=[["collect","Collect from North Street",0],["deliver","Local delivery",5]], freeOver=60,
 storytitle="Nearly fifty years of butchery", story="Michael Courtney Butchers has been in Midhurst since 1977, working with local farmers and suppliers. This preview shows the online shop the website promises, with meat boxes, ordering and delivery all working.",
 visittitle="Find us in Midhurst", facts=[["Address","North Street, Midhurst GU29 9DH"],["Phone","01730 813146"],["Ordering","Online any time, collect in store or local delivery"]]))

# 8 Chessington Garden Centre
SHOPS.append(dict(
 slug="chessingtongc", name="Chessington Garden Centre", where="Surrey", fonts="family=Gloock&family=Outfit:wght@400;500;600",
 vars=dict(bg="#f8f6ef", ink="#1d2b24", acc="#1f6b4e", acc2="#f2c14e", onacc="#fff", card="#fff", card2="#e8efe6", disp="'Gloock'", body="'Outfit'", dw="400", r="16px"),
 dispFont="Gloock", dw=400, heroWord="CHESSINGTON",
 hero=dict(sky=["#7ec4e0","#d8efe6","#fff6d6"], glow="#fff3b8", far="#87b46c", near="#24553e", word="#16392b", lightSky=True, sunX=380, pa="#1f6b4e", pb="#f2c14e",
   props=[["tree",220,700,1.8,"#2f6a3e","#6b4a2a"],["flower",420,710,1.2,"#f2c14e","#d8443c"],["store",1260,700,1.6,"#f8f6ef","#1f6b4e"],["plant",1460,700,1.2,"#3f8a4c","#c47a3a"]]),
 lines=["Back online.","Plants, garden and home, near you in Surrey.","Choose it tonight. Collect it tomorrow."], cta="Shop the garden centre",
 chapters=[CH("Plants","Seasonal colour, shrubs, trees and houseplants.","#e8efe6","#1f6b4e","#1d2b24","#3f8a4c","#f2c14e",["plant","flower","tree","leaf"]),
           CH("Garden essentials","Compost, tools and everything to get the job done.","#f4ecd8","#a4663a","#1d2b24","#a4663a","#1f6b4e",["can","seed","spanner","box"]),
           CH("Home and gifts","Something for the house, or the person who has everything.","#1f6b4e","#f2c14e","#fff","#f2c14e","#fff",["gift","vase","lamp","gift"]),
           CH("Click and collect","Order online and we'll have it ready.","#f2c14e","#1f6b4e","#1d2b24","#1f6b4e","#fff",["store","box","plant","can"])],
 shopkick="Shop online", shoptitle="The garden centre, open every hour", shoplead="Browse what's in season, add it to your basket and choose click and collect. On the real site, your own stock and prices would be here.",
 cats=[["plants","Plants"],["garden","Garden"],["home","Home and gifts"]],
 products=[P("p1","Houseplant, monstera","Easy-going and leafy.",18.99,"plants","plant","#e4efe6","#2f7a4a","#c47a3a","Popular"),
   P("p2","Spring bulbs, 50","Mixed daffodils and tulips.",9.99,"plants","flower","#fbf1d6","#f2c14e","#d8443c"),
   P("p3","Olive tree, 10L","A Mediterranean feel.",49.99,"plants","tree","#eef0e2","#6a7a3a","#6b4a2a"),
   P("g1","Multi-purpose compost, 50L","Peat-free.",7.99,"garden","seed","#f1e7d6","#7a5a3a","#e4d4a8"),
   P("g2","Watering can, 10L","Classic green.",14.99,"garden","can","#e4efe6","#1f6b4e","#f2c14e"),
   P("h1","Ceramic vase","Glazed stoneware.",24.00,"home","vase","#eef2f2","#4a7a8a","#f8f6ef"),
   P("h2","Gift card","Spend in store.",20,"home","gift","#eaf1e8","#1f6b4e","#f2c14e",frm=True)],
 modes=[["collect","Click and collect",0],["deliver","Local delivery",7.5]], freeOver=75,
 storytitle="Your local garden centre", story="Chessington Garden Centre serves gardeners in Surrey. This preview shows a working website with an online shop, in place of the maintenance page people see today.",
 visittitle="Visit the garden centre", facts=[["Where","Chessington, Surrey"],["Online","Click and collect, ready when you arrive."],["Opening hours","Your hours would go here."]]))

# 9 Cambrian Butchers
SHOPS.append(dict(
 slug="cambrianbutchers", name="Cambrian Butchers & Farm Shop", where="Mid Wales", fonts="family=Bitter:wght@500;700&family=Mulish:wght@400;600;700",
 vars=dict(bg="#f4f2ee", ink="#1f2628", acc="#b8302a", acc2="#9fc29a", onacc="#fff", card="#fff", card2="#e4e8e6", disp="'Bitter'", body="'Mulish'", dw="700", r="10px"),
 dispFont="Bitter", dw=700, heroWord="CAMBRIAN",
 hero=dict(sky=["#3e4f5a","#8fa6a8","#e7dcc2"], glow="#fff2cf", far="#4f6a52", near="#2a3a2c", word="#f4f2ee", sunX=1250, pa="#b8302a", pb="#f4f2ee",
   props=[["tree",200,700,1.6,"#2f4a33","#4a3a2a"],["store",420,700,1.3,"#f4f2ee","#b8302a"],["steak",1240,690,1.2],["store",1430,700,1.4,"#e4e8e6","#1f2628"]]),
 lines=["Welsh meat. Welsh farms.","Newtown and Machynlleth.","Order online, collect from either shop."], cta="Shop the counter",
 chapters=[CH("Welsh lamb and beef","Reared by farmers we know, a short drive away.","#e4ebe2","#4f6a52","#1f2628","#4f6a52","#b8302a",["tree","leaf","grain","egg"]),
           CH("Traditional butchery","Cut the way you want it.","#b8302a","#fff","#fff","#fff","#1f2628",["steak","sausage","steak","box"]),
           CH("Farm shop","Cheese, eggs, bakes and local larder favourites.","#f3e8d4","#a4663a","#1f2628","#a4663a","#f4f2ee",["egg","cake","jar","bottle"]),
           CH("Two shops","Pick Newtown or Machynlleth when you order.","#1f2628","#9fc29a","#f4f2ee","#9fc29a","#f4f2ee",["store","store","box","steak"])],
 shopkick="Order online", shoptitle="From our counter to your kitchen", shoplead="Choose which shop to collect from, add items to your basket and pay online.",
 cats=[["lamb","Lamb"],["beef","Beef"],["pork","Pork"],["farm","Farm shop"]],
 products=[P("l1","Welsh lamb leg","Whole or half.",24.00,"lamb","steak","#f3e0d8","#c4574a","#fff","Welsh",frm=True),
   P("l2","Lamb chops, 4","From local farms.",9.50,"lamb","steak","#f6e4dc","#b8463a","#fff"),
   P("b1","Welsh Black ribeye","Well marbled.",12.50,"beef","steak","#f1d8d0","#9e2a22","#f4f2ee"),
   P("b2","Steak mince, 500g","Lean steak mince.",5.50,"beef","steak","#f3dcd5","#b8302a","#fff"),
   P("p1","Pork and leek sausages, 6","Made in house.",4.90,"pork","sausage","#f4e2d6","#c47a5a","#fff"),
   P("f1","Welsh cheddar, 250g","Mature and crumbly.",4.75,"farm","cake","#f6ecd0","#d8b04a","#fff"),
   P("f2","Free-range eggs, 12","From a local farm.",4.10,"farm","egg","#f6efdc","#e9d5a8","#c99a62"),
   P("f3","Bara brith","Traditional fruit loaf.",5.50,"farm","cake","#efe0cf","#8a5a3a","#f4f2ee")],
 modes=[["newtown","Collect from Newtown",0],["mach","Collect from Machynlleth",0]],
 storytitle="Proud of Welsh produce", story="Cambrian Butchers and Farm Shop has shops in Newtown and Machynlleth, built around local farmers and traditional butchery. This preview shows customers ordering online and choosing which shop to collect from.",
 visittitle="Two shops in Mid Wales", facts=[["Newtown","Merchants House, High Street, Newtown SY16 2NR"],["Machynlleth","Heol Maengwyn, Machynlleth"],["Ordering","Online, any time"]]))

# 10 Wild Oats
SHOPS.append(dict(
 slug="wildoats", name="Wild Oats", where="Bristol", fonts="family=Gelasio:wght@500;700&family=Rubik:wght@400;500;600",
 vars=dict(bg="#f5f1e6", ink="#26301f", acc="#5f7a34", acc2="#d8c27a", onacc="#fff", card="#fffdf6", card2="#ebe5d2", disp="'Gelasio'", body="'Rubik'", dw="700", r="18px"),
 dispFont="Gelasio", dw=700, heroWord="WILD OATS",
 hero=dict(sky=["#c9dcc2","#f1ead2","#f8f1de"], glow="#fff6cf", far="#b9c98e", near="#5f7a34", word="#3b4a26", lightSky=True, sunX=1180, pa="#5f7a34", pb="#d8c27a",
   props=[["grain",220,710,1.8,"#c9a64a","#5f7a34"],["grain",330,712,1.4,"#d8b85a","#5f7a34"],["leaf",470,700,1.0,"#7a9a44","#f5f1e6"],["jar",1260,700,1.3,"#d8c27a","#fff"],["bottle",1430,700,1.4,"#3f6a4a","#f5f1e6"]]),
 lines=["Bristol's independent health store.","Natural food, supplements and beauty.","Back online, delivered across Bristol."], cta="Shop Wild Oats",
 chapters=[CH("Supplements","Vitamins, minerals and herbs, with advice in store.","#ebe5d2","#5f7a34","#26301f","#3f6a4a","#d8c27a",["bottle","jar","leaf","bottle"]),
           CH("Natural beauty","Gentle skincare and refills.","#f1e2dc","#b8705a","#26301f","#b8705a","#fff",["bottle","leaf","jar","flower"]),
           CH("Pantry","Gluten-free, vegan and wholefood staples.","#5f7a34","#d8c27a","#fff","#d8c27a","#fff",["grain","jar","egg","seed"]),
           CH("Collect or delivered","Order online, collect in Redland, or have it delivered in Bristol.","#d8c27a","#5f7a34","#26301f","#26301f","#fff",["store","box","bottle","leaf"])],
 shopkick="Shop online", shoptitle="Everyday wellbeing, in your basket", shoplead="Add products to your basket and choose collection from Lower Redland Road or local delivery.",
 cats=[["supps","Supplements"],["beauty","Natural beauty"],["pantry","Pantry"]],
 products=[P("s1","Vitamin D3, 90 tablets","For the darker months.",8.99,"supps","bottle","#ebe5d2","#3f6a4a","#d8c27a","Winter"),
   P("s2","Magnesium, 60 capsules","A popular everyday supplement.",12.49,"supps","bottle","#e6ece2","#5f7a34","#fff"),
   P("s3","Herbal tea, 20 bags","Calming blend.",3.79,"supps","leaf","#eef0dc","#7a9a44","#f5f1e6"),
   P("b1","Natural face cream, 50ml","Fragrance-free.",14.95,"beauty","jar","#f1e2dc","#b8705a","#fff"),
   P("b2","Refill shampoo, 500ml","Bring your own bottle.",6.50,"beauty","bottle","#e6eef0","#4a7a8a","#fff"),
   P("p1","Organic oats, 1kg","Jumbo rolled oats.",3.25,"pantry","grain","#f3ead0","#c9a64a","#5f7a34"),
   P("p2","Almond butter, 340g","Smooth, no added sugar.",6.99,"pantry","jar","#efe3cf","#a4663a","#f5f1e6"),
   P("p3","Gluten-free pasta, 500g","Brown rice pasta.",2.49,"pantry","seed","#f4ecd8","#d8b04a","#fff")],
 modes=[["collect","Collect in Redland",0],["deliver","Bristol delivery",3.95]], freeOver=35,
 storytitle="Proudly independent in Redland", story="Wild Oats is an independent natural foods store on Lower Redland Road. This preview shows the online shop open again, so customers can order for collection or delivery across Bristol.",
 visittitle="Visit the shop", facts=[["Address","9–11 Lower Redland Road, Bristol BS6 6TB"],["Delivery","Local delivery across Bristol"],["Opening hours","Your hours would go here."]]))


def build(s):
    vars_ = ";".join(f"--{k}:{v}" for k, v in s["vars"].items())
    cfg = dict(slug=s["slug"], name=s["name"], dispFont=s["dispFont"], dw=s["dw"], heroWord=s["heroWord"], hero=s["hero"], lines=s["lines"],
               chapters=s["chapters"], cats=s["cats"], products=s["products"], modes=s["modes"], freeOver=s.get("freeOver"), facts=s["facts"])
    e = html.escape
    out = T
    rep = {"__TITLE__": e(s["name"]), "__FONTS__": s["fonts"], "__VARS__": vars_, "__NAME__": e(s["name"]), "__WHERE__": e(s["where"]),
           "__CTA__": e(s["cta"]), "__SHOPKICK__": e(s["shopkick"]), "__SHOPTITLE__": e(s["shoptitle"]), "__SHOPLEAD__": e(s["shoplead"]),
           "__STORYTITLE__": e(s["storytitle"]), "__STORY__": e(s["story"]), "__VISITTITLE__": e(s["visittitle"]),
           "__CONFIG__": json.dumps(cfg, ensure_ascii=False).replace("</", "<\\/")}
    for k, v in rep.items():
        out = out.replace(k, v)
    d = os.path.join(OUT, s["slug"]); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "index.html"), "w").write(out)
    return d

if __name__ == "__main__":
    for s in SHOPS:
        print(build(s))
