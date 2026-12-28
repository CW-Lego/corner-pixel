"""Irish batch: 7 previews, prices in euro."""
import os
from gen import P, CH, build

S = []

# IE1 Better Bedding, Galway
S.append(dict(slug="betterbedding", name="Better Bedding", where="Galway", fonts="family=DM+Serif+Display&family=DM+Sans:wght@400;600",
 vars=dict(bg="#f3f4f7", ink="#1b2030", acc="#2b3a67", acc2="#e8b04a", onacc="#fff", card="#fff", card2="#e3e7f0", disp="'DM Serif Display'", body="'DM Sans'", dw="400", r="12px"),
 dispFont="DM Serif Display", dw=400, heroWord="BETTER BEDDING",
 hero=dict(sky=["#141a33","#2b3a67","#8a9ac8"], glow="#fff2cc", far="#2a3558", near="#141a2c", word="#f3f4f7", sunX=1200, pa="#e8b04a", pb="#f3f4f7",
   props=[["bed",270,700,1.5,"#e3e7f0","#e8b04a"],["lamp",470,700,1.1,"#e8b04a","#f3f4f7"],["bed",1240,700,1.3,"#8a9ac8","#e3e7f0"],["sofa",1440,700,1.0,"#e8b04a","#2b3a67"]]),
 lines=["Beds and mattresses in Galway since 1990.","See the range and the prices first.","Then come in and try them."], cta="Browse beds and mattresses",
 chapters=[CH("Mattresses","Pocket sprung, memory foam and orthopaedic.","#e3e7f0","#2b3a67","#1b2030","#2b3a67","#e8b04a",["bed","bed","box","leaf"]),
   CH("Beds","Divans, frames and storage beds in every size.","#2b3a67","#e8b04a","#fff","#e8b04a","#fff",["bed","bed","handle","box"]),
   CH("Bedroom furniture","Wardrobes, lockers and chests.","#f4ead6","#a4763a","#1b2030","#a4763a","#2b3a67",["chair","lamp","box","handle"]),
   CH("Delivery","Delivered and set up for you.","#1b2030","#e8b04a","#f3f4f7","#e8b04a","#f3f4f7",["store","box","bed","gift"])],
 shopkick="Shop online", shoptitle="The showroom, open after hours", shoplead="Customers compare beds and prices, then order for delivery or reserve one to try in store. On the real site, your own range and prices would be here.",
 cats=[["matt","Mattresses"],["beds","Beds"],["furn","Furniture"],["acc","Pillows and toppers"]],
 products=[P("m1","Pocket sprung mattress, double","Example listing.",499,"matt","bed","#e8ecf6","#2b3a67","#e8b04a","Popular"),
   P("m2","Memory foam mattress, king","Example listing.",699,"matt","bed","#eef0f4","#8a9ac8","#2b3a67"),
   P("b1","Storage divan base, double","Example listing.",449,"beds","bed","#f4ead6","#a4763a","#2b3a67",frm=True),
   P("b2","Upholstered bed frame, king","Example listing.",599,"beds","bed","#e3e7f0","#5a6a98","#e8b04a"),
   P("f1","Two-drawer locker","Example listing.",149,"furn","chair","#f4ead6","#c4965a","#2b3a67"),
   P("a1","Mattress topper, double","Example listing.",89,"acc","box","#eef0f4","#e8b04a","#2b3a67"),
   P("a2","Pillow pair","Example listing.",45,"acc","box","#e8ecf6","#ffffff","#2b3a67")],
 modes=[["deliver","Delivery and set-up",0],["collect","Reserve and try in store",0]], freeOver=None,
 storytitle="In Galway since 1990", story="Better Bedding has sold beds, mattresses and bedroom furniture in Galway for more than 35 years. This preview puts the range and the prices online, so customers can choose before they visit or order from home.",
 visittitle="Visit the showroom", facts=[["Address","Sean Mulvoy Road, Galway"],["Since","1990"],["Ordering","Online, or reserve to try in store"]]))

# IE2 John Stone Fine Foods
S.append(dict(slug="johnstone", name="John Stone Fine Foods", where="Co. Longford", fonts="family=Playfair+Display:wght@700&family=Work+Sans:wght@400;600",
 vars=dict(bg="#f4f0ea", ink="#1d1714", acc="#5a1e1a", acc2="#c49a5a", onacc="#fff", card="#fff", card2="#e8dfd3", disp="'Playfair Display'", body="'Work Sans'", dw="700", r="6px"),
 dispFont="Playfair Display", dw=700, heroWord="JOHN STONE",
 hero=dict(sky=["#1c1210","#5a1e1a","#c49a5a"], glow="#ffe0b0", far="#3c2620", near="#1a110e", word="#f4f0ea", sunX=420, pa="#c49a5a", pb="#f4f0ea",
   props=[["steak",260,690,1.4],["leaf",460,700,1.0,"#6a8a4a","#c49a5a"],["steak",1250,690,1.2],["box",1430,700,1.1,"#c49a5a","#5a1e1a"]]),
 lines=["Dry-aged Irish beef.","Right now you order by phone or email.","Here is the same order, done in a minute."], cta="Build a beef order",
 chapters=[CH("Dry-aged steaks","Aged on the bone for depth of flavour.","#e8dfd3","#5a1e1a","#1d1714","#9e2a22","#c49a5a",["steak","steak","steak","leaf"]),
   CH("Roasting joints","For the Sunday table and for occasions.","#5a1e1a","#c49a5a","#fff","#c49a5a","#fff",["steak","box","steak","grain"]),
   CH("Boxes","Mixed boxes to fill the freezer.","#f3e6cc","#8a5a2a","#1d1714","#8a5a2a","#5a1e1a",["box","box","steak","gift"]),
   CH("Gifts","A beef box makes a gift people remember.","#1d1714","#c49a5a","#f4f0ea","#c49a5a","#f4f0ea",["gift","steak","box","store"])],
 shopkick="Order online", shoptitle="Pick, pay, done", shoplead="Customers choose cuts and pay online instead of ringing or emailing. On the real site, your own cuts and prices would be here.",
 cats=[["steak","Steaks"],["roast","Roasts"],["box","Boxes"],["gift","Gifts"]],
 products=[P("s1","Dry-aged rib-eye, 2","Example listing.",34,"steak","steak","#f3dcd5","#9e2a22","#fff","Dry-aged"),
   P("s2","Dry-aged sirloin, 2","Example listing.",29,"steak","steak","#f1d8d0","#b8463a","#fff"),
   P("s3","Fillet steaks, 2","Example listing.",42,"steak","steak","#f6e4dc","#c4574a","#fff"),
   P("r1","Rib of beef on the bone","Example listing.",65,"roast","steak","#f3e6d4","#8a3a2a","#fff",frm=True),
   P("x1","Mixed beef box","Example listing.",95,"box","box","#efe3cf","#c49a5a","#5a1e1a"),
   P("g1","Gift box","Example listing.",75,"gift","gift","#e8dfd3","#5a1e1a","#c49a5a")],
 modes=[["deliver","Delivery in Ireland",9.95],["collect","Collection",0]], freeOver=100,
 storytitle="Beef aged the slow way", story="John Stone Fine Foods sells dry-aged Irish beef. Today customers order by phone or email. This preview shows the same order placed and paid online, any hour of the day.",
 visittitle="Ordering", facts=[["Now","Phone or email to order"],["With this site","Choose, pay and pick a delivery day online"],["Prices","Your own prices would go here"]]))

# IE3 McCarthy's of Kanturk
S.append(dict(slug="mccarthyskanturk", name="McCarthy's of Kanturk", where="Kanturk, Co. Cork", fonts="family=Alfa+Slab+One&family=Lato:wght@400;700",
 vars=dict(bg="#f5f1e8", ink="#1f1b16", acc="#1f4a32", acc2="#c8963e", onacc="#fff", card="#fff", card2="#e7e0d0", disp="'Alfa Slab One'", body="'Lato'", dw="400", r="8px"),
 dispFont="Alfa Slab One", dw=400, heroWord="McCARTHY'S",
 hero=dict(sky=["#1c2e22","#4a6a4c","#e0c08a"], glow="#fff0c8", far="#3e5a44", near="#18261c", word="#f5f1e8", sunX=1220, pa="#c8963e", pb="#f5f1e8",
   props=[["store",260,700,1.4,"#f5f1e8","#1f4a32"],["sausage",460,690,1.1],["steak",1240,690,1.2],["tree",1440,700,1.4,"#3f6a4a","#5a3b1e"]]),
 lines=["Butchers on Main Street, Kanturk.","Five generations, since 1892.","Your website could be selling too."], cta="See the shop online",
 chapters=[CH("Beef and lamb","From the counter on Main Street.","#e7e0d0","#1f4a32","#1f1b16","#9e2a22","#c8963e",["steak","steak","box","leaf"]),
   CH("Puddings and sausages","Made in Kanturk.","#1f4a32","#c8963e","#fff","#c8963e","#fff",["sausage","sausage","steak","grain"]),
   CH("Pork and bacon","Cured and cut by the family.","#f3e6cc","#a4663a","#1f1b16","#a4663a","#1f4a32",["steak","sausage","steak","egg"]),
   CH("Five generations","A family trade since 1892.","#1f1b16","#c8963e","#f5f1e8","#c8963e","#f5f1e8",["store","gift","steak","tree"])],
 shopkick="Order online", shoptitle="Main Street, open online", shoplead="Customers order for collection in Kanturk or delivery around Ireland. On the real site, your own products and prices would be here.",
 cats=[["pud","Puddings"],["saus","Sausages"],["meat","Meat"],["box","Boxes"]],
 products=[P("p1","Black pudding","Example listing.",4.5,"pud","sausage","#2a1a18","#3a2420","#c8963e","Kanturk"),
   P("p2","White pudding","Example listing.",4.5,"pud","sausage","#f3ece0","#e8dcc8","#c8963e"),
   P("s1","Pork sausages, 1lb","Example listing.",5,"saus","sausage","#f4e2d6","#c47a5a","#fff"),
   P("m1","Sirloin steaks, 2","Example listing.",22,"meat","steak","#f3dcd5","#9e2a22","#fff"),
   P("m2","Lamb leg","Example listing.",28,"meat","steak","#f6e4dc","#c4574a","#fff",frm=True),
   P("x1","Pudding and sausage box","Example listing.",35,"box","box","#efe3cf","#c8963e","#1f4a32")],
 modes=[["collect","Collect on Main Street",0],["deliver","Delivery in Ireland",8]], freeOver=60,
 storytitle="Since 1892 in Kanturk", story="McCarthy's of Kanturk is a family butchers on Main Street, Kanturk, now in its fifth generation. This preview shows what jackmccarthy.ie could look like: the shop's products online, ready to order.",
 visittitle="Visit the shop", facts=[["Address","Main Street, Kanturk, Co. Cork"],["Since","1892"],["Ordering","Online, collect or delivery"]]))

# IE4 Finline Furniture
S.append(dict(slug="finline", name="Finline Furniture", where="Emo, Co. Laois", fonts="family=Fraunces:wght@600;700&family=Inter:wght@400;600",
 vars=dict(bg="#f4f1ec", ink="#1e1d1b", acc="#2f4a44", acc2="#c98a5a", onacc="#fff", card="#fff", card2="#e6e0d6", disp="'Fraunces'", body="'Inter'", dw="700", r="14px"),
 dispFont="Fraunces", dw=700, heroWord="FINLINE",
 hero=dict(sky=["#1c2826","#2f4a44","#d8b48a"], glow="#ffe8c8", far="#3a5550", near="#18221f", word="#f4f1ec", sunX=1200, pa="#c98a5a", pb="#f4f1ec",
   props=[["sofa",270,700,1.6,"#c98a5a","#2f4a44"],["lamp",480,700,1.1,"#c98a5a","#f4f1ec"],["chair",1240,700,1.3,"#d8b48a","#2f4a44"],["sofa",1440,700,1.0,"#e6e0d6","#c98a5a"]]),
 lines=["Sofas handcrafted in Emo since 1979.","Pick a design, then a fabric.","See the price before you visit."], cta="Price a sofa",
 chapters=[CH("Sofas","Made to order in the Emo factory.","#e6e0d6","#2f4a44","#1e1d1b","#2f4a44","#c98a5a",["sofa","sofa","chair","lamp"]),
   CH("Corner sofas","Sized to the room you have.","#2f4a44","#c98a5a","#fff","#c98a5a","#fff",["sofa","sofa","box","lamp"]),
   CH("Chairs","Armchairs and recliners to match.","#f3e6d6","#a4663a","#1e1d1b","#a4663a","#2f4a44",["chair","chair","lamp","leaf"]),
   CH("Fabric brackets","Bronze to Platinum, on any design.","#1e1d1b","#c98a5a","#f4f1ec","#c98a5a","#f4f1ec",["gift","sofa","chair","store"])],
 shopkick="Price and order", shoptitle="Every design, with a starting price", shoplead="Customers see a from-price per design and fabric bracket, then order or book a showroom visit. On the real site, your own designs and prices would be here.",
 cats=[["sofa","Sofas"],["corner","Corner sofas"],["chair","Chairs"],["fab","Fabric samples"]],
 products=[P("s1","Three-seater sofa, Bronze fabric","Example listing.",1495,"sofa","sofa","#e6e0d6","#2f4a44","#c98a5a","Irish made",frm=True),
   P("s2","Two-seater sofa, Silver fabric","Example listing.",1295,"sofa","sofa","#f3e6d6","#c98a5a","#2f4a44",frm=True),
   P("c1","Corner sofa, Gold fabric","Example listing.",2695,"corner","sofa","#e8eeec","#5a7a72","#c98a5a",frm=True),
   P("a1","Armchair, Bronze fabric","Example listing.",795,"chair","chair","#f3e6d6","#a4663a","#2f4a44",frm=True),
   P("a2","Recliner chair, Platinum fabric","Example listing.",1195,"chair","chair","#e6e0d6","#2f4a44","#c98a5a",frm=True),
   P("f1","Fabric sample pack","Example listing.",5,"fab","box","#efe3cf","#c98a5a","#2f4a44")],
 modes=[["deliver","Delivery in Ireland",0],["collect","Book a showroom visit",0]], freeOver=None,
 storytitle="Handcrafted in Emo since 1979", story="Finline Furniture is a family business making sofas and chairs to order in Emo, Co. Laois, with showrooms in Dublin, Cork, Galway and Emo. This preview shows designs with starting prices, so customers know the cost before they make the trip.",
 visittitle="Showrooms", facts=[["Factory showroom","Emo, Co. Laois"],["Also","Dublin, Cork and Galway"],["Guarantee","20-year frame guarantee"]]))

# IE5 Trim Hardware & DIY
S.append(dict(slug="trimhardware", name="Trim Hardware & DIY", where="Trim, Co. Meath", fonts="family=Oswald:wght@500;700&family=Source+Sans+3:wght@400;600",
 vars=dict(bg="#f2f2ee", ink="#1a1c1e", acc="#1f3f6a", acc2="#f0b429", onacc="#fff", card="#fff", card2="#e2e4e6", disp="'Oswald'", body="'Source Sans 3'", dw="700", r="6px"),
 dispFont="Oswald", dw=700, heroWord="TRIM HARDWARE",
 hero=dict(sky=["#14202e","#1f3f6a","#9ab4d0"], glow="#fff0c0", far="#24344a", near="#121a24", word="#f2f2ee", sunX=420, pa="#f0b429", pb="#f2f2ee",
   props=[["spanner",260,700,1.4,"#f0b429","#f2f2ee"],["can",460,700,1.1,"#f0b429","#1f3f6a"],["screw",1240,700,1.3,"#c8ccd0","#f0b429"],["pipe",1440,700,1.1,"#c8ccd0","#f0b429"]]),
 lines=["Emmet Street, Trim, for over 35 years.","Building, DIY and household supplies.","Check the price before you drive in."], cta="Browse the range",
 chapters=[CH("Building materials","For the trade and the self-builder.","#e2e4e6","#1f3f6a","#1a1c1e","#1f3f6a","#f0b429",["box","pipe","screw","spanner"]),
   CH("Paint","Colour mixing and every accessory.","#1f3f6a","#f0b429","#fff","#f0b429","#fff",["can","can","can","spanner"]),
   CH("Heating and plumbing","Fittings, valves and bathroom pieces.","#f4ead0","#a4763a","#1a1c1e","#a4763a","#1f3f6a",["pipe","pipe","gear","screw"]),
   CH("Free local delivery","Free within 20 miles of Trim.","#1a1c1e","#f0b429","#f2f2ee","#f0b429","#f2f2ee",["store","box","wheel","spanner"])],
 shopkick="Shop online", shoptitle="The counter, open online", shoplead="Customers check prices, order and choose collection or free local delivery. On the real site, your own stock and prices would be here.",
 cats=[["build","Building"],["paint","Paint"],["plumb","Plumbing"],["tools","Tools"]],
 products=[P("b1","Cement, 25kg","Example listing.",9.5,"build","box","#e2e4e6","#8a8f96","#1f3f6a","Trade"),
   P("b2","Insulation roll","Example listing.",39,"build","box","#f4ead0","#f0b429","#1f3f6a"),
   P("p1","Emulsion paint, 10L","Example listing.",54,"paint","can","#e8eef6","#1f3f6a","#f0b429"),
   P("p2","Roller and tray set","Example listing.",14,"paint","spanner","#f4ead0","#f0b429","#1f3f6a"),
   P("h1","Mixer tap","Example listing.",69,"plumb","pipe","#e2e4e6","#c8ccd0","#1f3f6a"),
   P("t1","Cordless drill","Example listing.",129,"tools","gear","#e8eef6","#1f3f6a","#f0b429"),
   P("t2","Screw selection box","Example listing.",19,"tools","screw","#f4ead0","#c8ccd0","#1f3f6a")],
 modes=[["collect","Collect on Emmet Street",0],["deliver","Free delivery within 20 miles",0]], freeOver=None,
 storytitle="A family business in Trim", story="Trim Hardware & DIY Ltd has supplied Meath and the counties around it with building, DIY and household goods for more than 35 years. This preview puts the range and the prices online, with collection or free local delivery.",
 visittitle="Visit the store", facts=[["Address","Emmet Street, Trim, Co. Meath"],["Opening hours","Mon–Fri 8am–6pm, Sat 9am–5pm"],["Phone","046 943 1133"]]))

# IE6 Maloney Hardware
S.append(dict(slug="maloneyhardware", name="Maloney Hardware", where="Shannon, Co. Clare", fonts="family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;600",
 vars=dict(bg="#f3f3f0", ink="#1b1d1f", acc="#c0262d", acc2="#f0c040", onacc="#fff", card="#fff", card2="#e4e4e0", disp="'Barlow Condensed'", body="'Barlow'", dw="700", r="8px"),
 dispFont="Barlow Condensed", dw=700, heroWord="MALONEY",
 hero=dict(sky=["#1a1c20","#4a2024","#d88a6a"], glow="#ffe0c0", far="#3a2a2c", near="#161618", word="#f3f3f0", sunX=1210, pa="#c0262d", pb="#f3f3f0",
   props=[["spanner",260,700,1.4,"#c8ccd0","#c0262d"],["handle",460,700,1.1,"#c8ccd0","#c0262d"],["can",1240,700,1.2,"#c0262d","#f3f3f0"],["plant",1440,700,1.2,"#4a8a4a","#a4663a"]]),
 lines=["Serving Shannon since 1988.","Paint, tools, electrical and keys.","Now with prices online."], cta="Browse the shop",
 chapters=[CH("Paint","Ready-mixed colours and decorating.","#e4e4e0","#c0262d","#1b1d1f","#c0262d","#2a2f36",["can","can","can","spanner"]),
   CH("Tools","Hand and power tools for the job.","#2a2f36","#c0262d","#fff","#c0262d","#fff",["spanner","gear","screw","spanner"]),
   CH("Electrical","Bulbs, plugs and heaters.","#f4ead6","#a4763a","#1b1d1f","#a4763a","#c0262d",["lamp","lamp","gear","box"]),
   CH("Keys and locks","Key cutting and security in store.","#1b1d1f","#c0262d","#f3f3f0","#c0262d","#f3f3f0",["handle","handle","screw","store"])],
 shopkick="Shop online", shoptitle="Skycourt, open online", shoplead="Customers see prices, order and collect at Skycourt. On the real site, your own stock and prices would be here.",
 cats=[["paint","Paint"],["tools","Tools"],["elec","Electrical"],["garden","Garden"]],
 products=[P("p1","Ready-mixed paint, 2.5L","Example listing.",26,"paint","can","#f6e4e4","#c0262d","#2a2f36","Offer"),
   P("p2","Brush set","Example listing.",12,"paint","spanner","#e4e4e0","#a4763a","#c0262d"),
   P("t1","Claw hammer","Example listing.",18,"tools","spanner","#e4e4e0","#2a2f36","#c0262d"),
   P("e1","Fan heater, 2000W","Example listing.",35,"elec","gear","#f4ead6","#c0262d","#2a2f36"),
   P("e2","LED bulbs, 4 pack","Example listing.",9,"elec","lamp","#f6f0d8","#f0c429","#2a2f36"),
   P("g1","Wild bird feed","Example listing.",11,"garden","grain","#e6eedc","#6a8a4a","#a4763a")],
 modes=[["collect","Collect at Skycourt",0],["deliver","Local delivery",5]], freeOver=60,
 storytitle="In Shannon since 1988", story="Maloney Hardware has served Shannon from the Skycourt Shopping Centre since 1988 and joined the Expert Hardware group in 2011. This preview shows the range with prices online, ready to order for collection.",
 visittitle="Visit the shop", facts=[["Address","Unit 56/57, Skycourt Shopping Centre, Shannon"],["Opening hours","Mon–Sat 9am–6pm"],["Phone","061 362263"]]))

# IE7 John Hearn Hardware
S.append(dict(slug="johnhearn", name="John Hearn Hardware", where="Carrick-on-Suir", fonts="family=Libre+Baskerville:wght@700&family=Karla:wght@400;600",
 vars=dict(bg="#f3efe6", ink="#1d1b18", acc="#2c3a2e", acc2="#b8823a", onacc="#fff", card="#fff", card2="#e6dfd0", disp="'Libre Baskerville'", body="'Karla'", dw="700", r="4px"),
 dispFont="Libre Baskerville", dw=700, heroWord="JOHN HEARN",
 hero=dict(sky=["#1a201a","#2c3a2e","#d0a870"], glow="#ffe6b8", far="#344232", near="#151a14", word="#f3efe6", sunX=420, pa="#b8823a", pb="#f3efe6",
   props=[["store",260,700,1.4,"#f3efe6","#2c3a2e"],["pipe",460,700,1.1,"#c8ccd0","#b8823a"],["spanner",1240,700,1.3,"#c8ccd0","#b8823a"],["gear",1440,700,1.1,"#b8823a","#2c3a2e"]]),
 lines=["Carrick-on-Suir's hardware store since 1896.","Four generations, rare and modern lines.","Reserve it online, collect it in store."], cta="Reserve for collection",
 chapters=[CH("Tools","Hand and power tools, backed at our own desk.","#e6dfd0","#2c3a2e","#1d1b18","#2c3a2e","#b8823a",["spanner","gear","screw","spanner"]),
   CH("Hydraulic hose","Assembly and repair while you wait.","#2c3a2e","#b8823a","#fff","#b8823a","#fff",["pipe","pipe","gear","spanner"]),
   CH("Fittings","Water, gas, oil and irrigation.","#f4ead6","#a4763a","#1d1b18","#a4763a","#2c3a2e",["pipe","screw","gear","pipe"]),
   CH("Farm, garden and home","Housewares, workwear and gifts.","#1d1b18","#b8823a","#f3efe6","#b8823a","#f3efe6",["plant","handle","gift","store"])],
 shopkick="Reserve online", shoptitle="Check it's in stock, then call in", shoplead="Customers reserve an item and collect it from Main Street, with the same back-up service at the desk. On the real site, your own stock and prices would be here.",
 cats=[["tools","Tools"],["fit","Fittings"],["farm","Farm and garden"],["home","Home"]],
 products=[P("t1","Cordless combi drill","Example listing.",149,"tools","gear","#e6dfd0","#2c3a2e","#b8823a","Local service"),
   P("t2","Socket set","Example listing.",59,"tools","spanner","#f4ead6","#c8ccd0","#2c3a2e"),
   P("f1","Brass gate valve","Example listing.",14,"fit","pipe","#f4ead6","#b8823a","#2c3a2e"),
   P("f2","Hydraulic hose assembly","Made to order.",35,"fit","pipe","#e6dfd0","#2c3a2e","#b8823a",frm=True),
   P("g1","Garden hose, 30m","Example listing.",39,"farm","plant","#e6eedc","#4a8a4a","#2c3a2e"),
   P("h1","Work gloves","Example listing.",8,"home","handle","#f4ead6","#a4763a","#2c3a2e")],
 modes=[["collect","Collect on Main Street",0]], freeOver=None,
 storytitle="Since 1896 on Main Street", story="John Hearn Hardware & Engineering is a family hardware business in Carrick-on-Suir, now in its fourth generation. This preview keeps the in-store service at the centre: customers reserve online and collect from the shop.",
 visittitle="Visit the store", facts=[["Address","Main Street, Carrick-on-Suir, Co. Tipperary"],["Also","Entrance from the North Quays car park"],["Phone","051 640018"]]))


def to_euro(path):
    f = os.path.join(path, "index.html")
    h = open(f).read()
    h = h.replace("£", "€").replace('lang="en-GB"', 'lang="en-IE"')
    open(f, "w").write(h)


if __name__ == "__main__":
    for s in S:
        d = build(s)
        to_euro(d)
        print(d)
