// ===== Build It!: technology & engineering strand of the 2022 national science standard =====
// Episodes live in data/series/eng/ep1.js … ep13.js
// Plan notes: ep10 close-up inspection after a spacecraft bump (ESA Hera photos of Dimorphos, 25 Nov 2026)
//             ep11 touch-and-go sampling of a tiny asteroid with a complex spin (Tianwen-2 / 2016 HO3, CNSA via Xinhua, 5 Dec 2026)
//             ep12 reconfigurable structures / 可重构结构: 3D-printed beam lattices with half-beams that fuse into new load-bearing connections when pressed together (self-healing polymer), tuning stiffness (EPFL, 14 Dec 2026)
LBC.registerSeries({id:'eng',icon:'gear',color:'#F08A24',t:T("Build It!","动手造"),
 desc:T("The design process, strong shapes and bridges, simple machines, circuits, skyscrapers, a smart device, biomimicry, building big things from parts in space, magnetic helpers that catch color in water, a close-up look at the dent a spacecraft bump left on a small asteroid, a brief touch-and-go to sample a tiny spinning asteroid, how a printed lattice can change its stiffness when beams join later, and how inflatable moiré-pattern robot fingertips sense tiny forces and adapt their grip.","工程设计流程、稳固结构与桥梁、简单机械、电路、摩天大楼、可动手做的智能装置、仿生、用零件在太空拼出大型结构、能从水里捉住颜色的磁力帮手，对飞船轻轻一撞后小行星上留下的坑做近距离查看，以及一次短暂的触地复飞，从一颗又小又在转的小行星上取样，打印出来的格子怎样在梁后来接上时改变软硬，以及可充气摩尔纹机器指尖怎样感知微小受力并调节握力。"),
 grade:T("Technology and engineering, from the 2022 national science curriculum standard","对应2022版义务教育科学课程标准“技术与工程”"),
 // Episode titles, one per file data/series/eng/ep<N>.js (in order). Must match each episode's t.
 titles:[
  T("Think Like an Engineer","像工程师一样思考"), // ep1
  T("Bridges and Strong Shapes","桥梁与稳固结构"), // ep2
  T("Simple Machines","简单机械"), // ep3
  T("Making Electricity Flow","让电流动起来"), // ep4
  T("Tall Towers and Wild Winds","高楼与大风"), // ep5
  T("The Smart Plant Helper","智能浇花助手"), // ep6
  T("Nature Did It First","大自然早就想到了"), // ep7
  T("Built in Orbit","在轨道上造出来"), // ep8
  T("A Magnet That Catches Color","会捉住颜色的磁铁"), // ep9
  T("A Stadium-Sized Dent","体育场那么大的坑"), // ep10
  T("Touch, Then Away","一碰就离开"), // ep11
  T("The Beams That Join Later","后来才接上的梁"), // ep12
  T("Soft Enough for a Strawberry","托起草莓不捏碎"), // ep13
 ]});
