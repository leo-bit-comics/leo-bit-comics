// ===== Star Path: how far space is, how light travels, and how we talk to distant probes (preview of Shanghai 8th-grade physics: 光的传播). Every home activity is safe and done with an adult. =====
// Plan: ep1 light-day / radio delay (Voyager 1) · ep2 sound vs radio / dish antennas · ep3 light-day as distance unit · ep4 why Mercury takes eight years (BepiColombo orbit insertion; gravity assists as brakes) · ep5 lookback time / we see the past (Euclid most distant quasar, 24 Nov 2026) · ep6 a star map is a multi-year catalog of positions, motions, and brightness (Gaia Data Release 4, 2 Dec 2026; nearly two billion stars) · ep7 the solar wind seen in 3D by polarized light (NASA PUNCH, SwRI, 10 Dec 2026) · ep8 standard candles / Type Ia supernovae, true vs. apparent brightness, galaxy dust & multi-wavelength light (NASA Hubble SN 2023ONO in ESO 480-G11, 16 Dec 2026) · later: scale of the solar system, a gold time capsule
// Episodes live in data/series/space/ep1.js … ep8.js
LBC.registerSeries({id:'space',icon:'wave',color:'#3B47B8',t:T("Star Path","星路漫游"),
 desc:T("How far space is, how light travels, how we talk to distant probes, why a picture from a telescope is a picture of the past, how a space telescope mapped nearly two billion stars, how polarized light revealed the faint solar wind in 3D, and how exploding stars act as standard candles to measure galaxy distances. Every home activity is safe and done with an adult.","太空有多远，光怎样传播，我们如何与远处的探测器对话，为什么望远镜里的照片是过去的模样，一架空间望远镜怎样为将近二十亿颗恒星绘制地图，偏振光怎样让暗淡的太阳风露出三维模样，以及爆炸的恒星怎样作为标准烛光帮我们测量星系距离。所有家庭小活动都安全，并需大人陪同。"),
 grade:T("A preview of Shanghai 8th-grade physics: how light travels","上海八年级物理预习：光的传播"),
 // Episode titles, one per file data/series/space/ep<N>.js (in order). Must match each episode's t.
 titles:[
  T("The Hello That Takes a Day","走了一天的问候"), // ep1
  T("The Dish That Catches a Whisper","能捉住耳语的碟子"), // ep2
  T("A Light-Day Is a Distance","光日是一段距离"), // ep3
  T("Eight Years to the Closest Planet","八年才到最近的行星"), // ep4
  T("The Light from Long Ago","来自很久以前的光"), // ep5
  T("A Map of Two Billion Stars","二十亿颗星的地图"), // ep6
  T("Seeing the Solar Wind","看见太阳风"), // ep7
  T("A Candle in Another Galaxy","另一个星系里的烛光"), // ep8
 ]});
