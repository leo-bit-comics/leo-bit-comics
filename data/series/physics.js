// ===== Physics Explorers: preview of Shanghai 8th-grade physics =====
// Episodes live in data/series/physics/ep1.js … ep18.js
// Plan notes: ep16 gravity assist as a boost / 引力助推（加速） (NASA Europa Clipper Earth flyby, 3 Dec 2026)
//             ep17 pressure waves and shock waves / 压强波与激波: a rarefaction shock wave, where pressure drops suddenly (TU Delft, 27 Nov 2026)
//             ep18 electrical resistance & superconductivity / 电阻与超导: La–Sc–H near 270 K (−3 °C) at ~200 GPa (Nature, 16 Dec 2026)
LBC.registerSeries({id:'physics',icon:'bulb',color:'#E0A21B',t:T("Physics Explorers","物理探险"),
 desc:T("Measurement, sound, light, colour, motion, force, how surfaces bounce heat, how gravity can bend light, how wind starts sand moving, why a star can look green, how water can climb thin gaps even when gravity is weak, and how a planned flyby of a moving planet can speed a spacecraft up without much fuel, and how a shock wave can make pressure jump up — or, in a special vapour, suddenly drop, and how superconductors carry current with zero resistance — recently confirmed near 0 °C under ultra-high pressure.","测量、声、光、颜色、运动、力，以及表面怎样把热弹走、引力怎样弯折光线、风怎样让沙子开始移动、星星为什么会看起来是绿色的，水怎样顺着细缝往上爬——即使重力很弱时也可以，还有一次从运动中的行星旁边有计划地飞过，怎样能在少用燃料的情况下让航天器加快，以及激波怎样让压强突然升高——或者在一种特殊的蒸气中突然下降，以及超导体怎样以零电阻传输电流——最近在超高压下已被证实接近0°C。"),
 grade:T("A preview of Shanghai 8th-grade physics","上海八年级物理预习"),
 // Episode titles, one per file data/series/physics/ep<N>.js (in order). Must match each episode's t.
 titles:[
  T("Measuring the World","测量世界"), // ep1
  T("Good Vibrations","声音的秘密"), // ep2
  T("Bouncing and Bending Light","光的反射与折射"), // ep3
  T("Where Rainbows Come From","彩虹从哪里来"), // ep4
  T("How Fast?","有多快？"), // ep5
  T("Push and Pull","推与拉"), // ep6
  T("The Spinning Ping-Pong Ball","旋转的乒乓球"), // ep7
  T("Ghost Particles from Space","来自太空的幽灵粒子"), // ep8 · 2026 Nobel Prize in Physics
  T("Can a Car Really Fly?","汽车真的能飞吗？"), // ep9
  T("Why Can Metal Float?","金属也能浮起来？"), // ep10
  T("Why White Feels Cooler","为什么白色更凉快？"), // ep11
  T("A Space Magnifying Glass","太空放大镜"), // ep12
  T("A Wind Meter Made of Sand","沙子做的风速计"), // ep13
  T("Can a Star Be Green?","星星也可以是绿色的吗？"), // ep14
  T("The Water That Climbs","会往上爬的水"), // ep15
  T("A Push from Earth","地球推了一把"), // ep16
  T("A Shock Wave in Reverse","反过来的激波"), // ep17
  T("The Wire That Never Gets Warm","永不发热的导线"), // ep18
 ]});
