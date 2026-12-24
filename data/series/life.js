// ===== Life Lab: cells, plants, animals, ecosystems and how living things move, gather in groups, and partner, how many cells can live as one, a tiny fossil flower hidden in stone, and a water bear that can dry out and wait (preview of Shanghai 7th-grade biology). Every home activity is safe and done with an adult. =====
// Plan: ep1 animal locomotion (rolling snakes) · ep2 coral–algae mutualism · ep3 cells / label-free microscopy · ep4 fruit-specialist adaptation (structure↔diet) · ep5 fish schooling / collective movement (gain and loss) · ep6 flying-frog / gliding adaptation (webbed feet; telling species apart) · ep7 Volvox / colonial green alga / cells living as one bead (daughter colonies) · ep8 mid-Cretaceous flower fossil / monocot floral plan in threes (Tomlinsoniella pedicellata; void in stone; micro-CT; Kew, 23 Nov 2026) · ep9 tardigrade / water bear / anhydrobiosis (tun state; four weeks in Mars-like air; Penn State / Astrobiology; EurekAlert, 2 Dec 2026) · ep10 photosynthesis / 光合作用: leaves make sugar from carbon dioxide and water using light energy, releasing oxygen; sugar carried and stored as starch; sugar also a growth signal (VIB–Ghent / Science; Phys.org, 10 Dec 2026) · ep11 new mammal species / biological classification & taxonomy (Sorex miipuvuchi, miipʉvʉchi shrew; ~7.6 cm, <5 g, ~1.3 cm skull; micro-CT & DNA sequencing; 2,300–2,600 m San Juan Mountains; CU Boulder / Journal of Mammalogy; Phys.org, 15 Dec 2026) · later: body systems
// Episodes live in data/series/life/ep1.js … ep11.js
LBC.registerSeries({id:'life',icon:'leaf',color:'#3E8E3A',t:T("Life Lab","生命实验室"),
 desc:T("Cells, plants, animals, ecosystems, how living things move, gather in groups, and partner, how thousands of cells can live as one green bead, a rice-grain flower hidden inside a stone for about 100 million years, a water bear smaller than a pencil dot that can dry into a tun and later wake, how a leaf makes its own food from light, air and water, and how biologists confirm a tiny new mountain mammal species using skull scans and DNA. Every home activity is safe and done with an adult.","细胞、植物、动物、生态系统，以及生命如何运动、结群与合作，还有成千上万个细胞怎样组成一颗绿色的小珠，一朵在石头里藏了大约一亿年、只有米粒大的花，一种比铅笔点还小、能干成一团再醒来的水熊虫，叶子怎样用光、空气和水自己制造食物，以及生物学家如何用头骨扫描和DNA确认高山上的微型哺乳动物新物种。所有家庭小活动都安全，并需大人陪同。"),
 grade:T("A preview of Shanghai 7th-grade biology","上海七年级生物学预习"),
 // Episode titles, one per file data/series/life/ep<N>.js (in order). Must match each episode's t.
 titles:[
  T("The Cartwheel Escape","翻滚大逃亡"), // ep1
  T("Partners Under the Sea","海底好搭档"), // ep2
  T("Living Movies of Cells","细胞的实时电影"), // ep3
  T("Built for Fruit","为果实而生"), // ep4
  T("Swim as One","游成一片"), // ep5
  T("A Frog That Glides","会滑翔的青蛙"), // ep6
  T("A Swimming Bead of Jade","会游泳的翡翠珠"), // ep7
  T("The Flower in the Stone","石头里的花"), // ep8
  T("A Bear Smaller Than a Dot","比句号还小的熊"), // ep9
  T("Lunch Made from Light","用光做的午饭"), // ep10
  T("A Shrew Lighter Than a Coin","比硬币还轻的鼩鼱"), // ep11
 ]});
