// ===== Earth Rangers: preview of Shanghai 8th-grade geography and earth science. Every home activity is safe and done with an adult. =====
// Episodes live in data/series/earth/ep1.js … ep19.js
// Plan notes: ep15 shallow submarine eruption builds tephra land that waves may wash away (Landsat / Earth Observatory, Nov 2026)
//             ep16 complete southern mammoth skull vs bone scraps (Xinhua, 28 Nov 2026)
//             ep17 rock stress memory from everyday heat and cold (tiny cracks; sunny side ~8% vs cooler centre ~40% more cracking at 65°C; AGU / JGR: Earth Surface, 7 Dec 2026)
//             ep18 Coriolis effect / 地转偏向: tropical cyclones spin counterclockwise north of the equator and clockwise south of it; twin cyclones on opposite sides of the equator, centres ~1,200 km apart (NASA Earth Observatory, 11 Dec 2026)
//             ep19 Earth's 23.5° axial tilt & winter solstice / 地轴倾角与冬至: tilt — not distance from the Sun — causes seasons, shorter winter days (~10 h in Shanghai), and lower slanted midday sunlight (EarthSky / NASA & EUMETSAT satellite views, 17 Dec 2026; 2026 solstice 21 Dec 20:50 UTC = 22 Dec 04:50 Shanghai)
LBC.registerSeries({id:'earth',icon:'globe',color:'#2F9E5B',t:T("Earth Rangers","地球巡游"),
 desc:T("Weather, climate, rocks, oceans, fossils — including amber and a complete mammoth skull — how a volcano can build new land that waves may wash away, how everyday heat and cold leave a kind of memory in rock, why cyclones spin opposite ways on the two sides of the equator, and why Earth’s 23.5° tilt — not distance from the Sun — gives Shanghai its shortest day at the winter solstice. Every home activity is safe and done with an adult.","天气、气候、岩石、海洋，化石——包括琥珀和一具完整的猛犸象头骨——火山怎样堆出可能被海浪冲走的新陆地，日常冷热怎样在岩石里留下一种“记忆”，为什么气旋在赤道两侧朝相反方向旋转，以及为什么是地球约23.5°的倾角——而不是离太阳的远近——给上海带来冬至最短的白昼。所有家庭小实验都安全，并需大人陪同。"),
 grade:T("A preview of Shanghai 8th-grade geography and earth science","上海八年级地理与地球科学预习"),
 // Episode titles, one per file data/series/earth/ep<N>.js (in order). Must match each episode's t.
 titles:[
  T("Why Is Shanghai So Muggy?","为什么上海这么闷？"), // ep1
  T("Where Do Clouds Come From?","云是从哪里来的？"), // ep2
  T("Why Does Rain Fall?","雨为什么会落下来？"), // ep3
  T("Weather or Climate?","天气还是气候？"), // ep4
  T("Typhoon Season","台风来了"), // ep5
  T("Rock Detectives","岩石侦探"), // ep6
  T("Into the Ocean","潜入海洋"), // ep7
  T("The Shaking Ground","震动的大地"), // ep8
  T("The Sun's Hidden Magnet","太阳藏着的磁"), // ep9
  T("An Earth With No Life","没有生命的地球"), // ep10
  T("A Feather in Amber","琥珀里的羽毛"), // ep11
  T("Why the Path Zigzags","山路为什么弯着走"), // ep12
  T("A Plant in a Rock Crack","石缝里的植物"), // ep13
  T("Are You Really Ready?","你真的准备好了吗？"), // ep14
  T("The Beach That May Wash Away","可能被浪带走的海滩"), // ep15
  T("The Complete Skull","完整的头骨"), // ep16
  T("Rocks That Remember Heat","记得热的石头"), // ep17
  T("Twin Cyclones, Opposite Spins","双胞胎气旋，反向旋转"), // ep18
  T("Why Are Winter Days So Short?","为什么冬天白天这么短？"), // ep19
 ]});
