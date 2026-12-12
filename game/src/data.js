// NIGHTMAIL — data: 72 cards (144 forms), 24 relics, 18 foes, 20 events.
// Every card carries a coupler colour: when two neighbouring cards in hand
// share a colour, the second one COUPLES (+50% effect, drawn as a lit link).
export const COLORS = { brass:'#e8b44a', teal:'#3ec6b8', rose:'#e86a92', violet:'#9a7bff' };
const C = (name,cost,color,kind,amt,text,art)=>({name,cost,color,kind,amt,text,art});
export const CARDS = [
C('Coal Shovel',1,'brass','atk',7,'Deal 7.','shovel'),C('Signal Flare',0,'rose','atk',4,'Deal 4. Draw 1 if coupled.','flare'),
C('Brake Shoe',1,'teal','blk',8,'Gain 8 Block.','brake'),C('Steam Vent',1,'brass','atk',9,'Deal 9. Lose 1 Block.','steam'),
C('Parcel Toss',1,'rose','atk',6,'Deal 6 to ALL foes.','parcel'),C('Wax Seal',1,'violet','blk',7,'Gain 7 Block. Keep 1 card.','seal'),
C('Timetable',0,'teal','draw',2,'Draw 2.','clock'),C('Second Class',1,'teal','blk',10,'Gain 10 Block.','seat'),
C('Iron Coupling',1,'brass','pow',1,'Coupled cards +2 damage.','link'),C('Night Porter',2,'violet','atk',13,'Deal 13.','porter'),
C('Dead Letter',1,'violet','atk',8,'Deal 8. Apply 2 Delay.','letter'),C('Sorting Frenzy',1,'rose','draw',3,'Draw 3, discard 1.','sort'),
C('Boiler Pressure',2,'brass','atk',16,'Deal 16.','boiler'),C('Glass Canopy',2,'teal','blk',15,'Gain 15 Block.','glass'),
C('Stampede of Stamps',2,'rose','atk',5,'Deal 5 three times.','stamp'),C('Customs Hold',1,'violet','weak',2,'Apply 2 Weak. Gain 5 Block.','hold'),
C('Express Lane',0,'brass','energy',1,'Gain 1 Steam.','lane'),C('Sleeper Berth',1,'teal','heal',4,'Heal 4.','berth'),
C('Telegram Wire',1,'violet','atk',7,'Deal 7. Scry 2.','wire'),C('Fog Horn',1,'teal','weak',1,'ALL foes 1 Weak.','horn'),
C('Cinder Rain',2,'brass','atk',8,'Deal 8 to ALL. Burn 1 card.','cinder'),C('Velvet Rope',1,'rose','blk',9,'Gain 9 Block.','rope'),
C('Lost & Found',1,'violet','draw',2,'Draw 2. Gain 4 Block.','lost'),C('Switchyard',1,'brass','pow',1,'First coupled card each turn costs 0.','switch'),
C('Midnight Run',2,'rose','atk',18,'Deal 18.','run'),C('Armoured Van',2,'teal','blk',18,'Gain 18 Block.','van'),
C('Postmark',0,'violet','mark',3,'Mark a foe: +3 damage taken.','mark'),C('Return to Sender',1,'rose','atk',6,'Deal 6. If foe intends attack, deal 6 more.','return'),
C('Gradient Climb',1,'brass','str',2,'Gain 2 Strength.','climb'),C('Tunnel Mouth',1,'violet','blk',6,'Gain 6 Block. Draw 1.','tunnel'),
C('Dining Car',2,'rose','heal',8,'Heal 8. Draw 1.','dining'),C('Ticket Punch',0,'teal','atk',3,'Deal 3. Gain 3 Block.','punch'),
C('Siding Ambush',2,'violet','atk',14,'Deal 14. Apply 1 Vulnerable.','siding'),C('Water Crane',1,'teal','energy',1,'Gain 1 Steam. Draw 1.','crane'),
C('Ballast Stones',1,'brass','atk',5,'Deal 5 twice.','stones'),C('Observation Dome',2,'teal','pow',1,'Draw +1 each turn.','dome'),
C('Red-Eye Special',3,'rose','atk',26,'Deal 26.','redeye'),C('Vault Wagon',3,'violet','blk',24,'Gain 24 Block.','vault'),
C('Ink & Quill',1,'violet','draw',2,'Draw 2. Next card couples free.','ink'),C('Platform Rush',1,'rose','atk',9,'Deal 9.','rush'),
C('Coupling Pin',0,'brass','link',1,'Your next two cards couple.','pin'),C('Frost on Rails',1,'teal','weak',2,'Apply 2 Weak.','frost'),
C('Ember Post',1,'brass','atk',8,'Deal 8. Apply 2 Burn.','ember'),C('Silk Gloves',1,'rose','blk',8,'Gain 8 Block. Draw 1 if coupled.','gloves'),
C('Manifest',1,'violet','scry',3,'Scry 3. Draw 1.','manifest'),C('Headlamp',1,'brass','vuln',2,'Apply 2 Vulnerable.','lamp'),
C('Quiet Carriage',1,'teal','blk',11,'Gain 11 Block.','quiet'),C('Pigeon Post',0,'rose','draw',1,'Draw 1. Gain 1 Steam if coupled.','pigeon'),
C('Freight Hook',2,'brass','atk',15,'Deal 15. Pull intent down 3.','hook'),C('Moonlit Viaduct',2,'violet','blk',13,'Gain 13 Block. Heal 3.','viaduct'),
C('Sparks & Soot',1,'brass','atk',4,'Deal 4 to ALL twice.','sparks'),C('First-Class Feast',2,'rose','heal',10,'Heal 10.','feast'),
C('Border Stamp',1,'violet','atk',10,'Deal 10 to a Marked foe, else 6.','border'),C('Reroute',0,'teal','draw',1,'Discard hand, draw that many.','reroute'),
C('Iron Horse',3,'brass','atk',30,'Deal 30. Exhaust.','horse'),C('Stationmaster',2,'violet','pow',1,'Start each fight with 8 Block.','master'),
C('Champagne Trolley',1,'rose','energy',2,'Gain 2 Steam. Exhaust.','trolley'),C('Snowplough',2,'teal','atk',12,'Deal 12 to ALL.','plough'),
C('Secret Compartment',1,'violet','blk',5,'Gain 5 Block. Draw 2 if coupled.','secret'),C('Whistle Code',1,'teal','str',1,'Gain 1 Strength. Draw 1.','whistle'),
C('Cargo Net',1,'brass','blk',9,'Gain 9 Block.','net'),C('Love Letter',1,'rose','heal',6,'Heal 6. Draw 1.','love'),
C('Blackout Curtain',2,'violet','blk',16,'Gain 16 Block. Foes lose 1 intent.','curtain'),C('Golden Spike',2,'brass','atk',20,'Deal 20.','spike'),
C('Aurora Window',1,'teal','draw',2,'Draw 2. Gain 5 Block.','aurora'),C('Confetti Cannon',2,'rose','atk',11,'Deal 11 to ALL.','confetti'),
C('Last Train Home',3,'violet','atk',24,'Deal 24. Heal 6.','last'),C('Conductor\u2019s Baton',1,'brass','pow',1,'Coupled Block +4.','baton'),
C('Smuggler\u2019s Trunk',2,'violet','draw',4,'Draw 4. Exhaust.','trunk'),C('Dawn Arrival',2,'rose','heal',12,'Heal 12. Gain 8 Block.','dawn'),
C('Perpetual Motion',3,'teal','pow',1,'Gain 1 Steam each turn.','motion'),C('Terminus',3,'brass','atk',34,'Deal 34. End your turn.','terminus'),
];
export const RELICS = ['Brass Key','Wax Stamp','Velvet Ticket','Pocket Timetable','Silver Whistle','Sealed Envelope','Coupling Chain','Lantern Oil','First-Class Pass','Parcel Twine','Signal Lens','Dining Silver','Moon Stamp','Iron Rivet','Silk Ribbon','Border Pass','Steam Gauge','Lost Umbrella','Golden Postmark','Nightcap','Track Spike','Aurora Ticket','Conductor Cap','Terminus Bell']
 .map((n,i)=>({name:n,desc:['Start fights +6 Block','First card each fight couples','Heal 2 after elites','Draw +1 on turn 1','Weak lasts +1','Keep 1 card each turn','Coupled +3 damage','Burn +1','Shop prices -20%','Block carries 4','Vulnerable +1 turn','Heal 3 at rests','Marked foes +2 taken','Strength +1','Coupled Block +3','Events favour you','+1 Steam turn 1','Elites drop +gold','Gold +25%','Rest heal +8','Attacks +1','Scry +1','Intent shown exact','Bosses start Marked'][i]}));
export const FOES = [
 ['Signal Imp',34,'attack 7 / steal card'],['Soot Gremlin',40,'attack 8 / weaken'],['Ticket Snatcher',38,'attack 6x2'],['Fog Wraith',46,'attack 10 / fog'],
 ['Baggage Brute',58,'attack 12'],['Customs Hound',52,'attack 9 / mark you'],['Switch Witch',50,'swap intents / attack 8'],['Coal Golem',66,'attack 14 / armour'],
 ['Parcel Mimic',48,'attack 11'],['Delay Demon',55,'attack 8 / add Delay'],['Rogue Porter',60,'attack 7x2'],['Storm Elemental',64,'attack 13 to all'],
 ['Elite: Inspector Vane',110,'attack 12 / confiscate'],['Elite: The Derailer',125,'attack 16 / shake'],['Elite: Baron of Sidings',118,'summon / attack 10'],
 ['Boss: The Blackout Engine',190,'phase 2 at half'],['Boss: Madame Terminus',210,'stamps your deck'],['Boss: The Last Signal',230,'rewrites intents']];
export const EVENTS = ['A porter offers tea','Lost luggage hums','A child trades stamps','The dining car is empty','Snow on the points','A telegram for you','The tunnel sings','An old conductor nods','Pigeons on the roof','A locked compartment','Moon over the viaduct','The buffet is free','A map in pencil','Rain of postcards','The guard sleeps','A brass key turns','Distant choir','The last platform','A parcel addressed to you','Dawn breaks early'];
export const ACTS = ['Act I · The Lowland Line','Act II · The Mountain Pass','Act III · The Terminus Beyond'];
export const CONDUCTORS = ['Mara the Night Conductor','Old Fenwick','Sister Aurora','Captain Brass'];
