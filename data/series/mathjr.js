// ===== Math Detectives Junior: Shanghai 6th-grade math review (沪教版 五·四学制 六年级) =====
// Episodes live in data/series/mathjr/ep1.js … ep23.js
// Plan notes: ep19 powers of rational numbers / 有理数的乘方 (base, exponent; 2^n paper folds; (−2)² vs −2²)
//             ep20 absolute value / 绝对值: distance from 0 on the number line (|−4| = 4, |3| = 3); distance between two numbers |a − b| (playground chalk number line; no news)
//             ep21 mixed operations with rational numbers / 有理数的混合运算: order of operations (brackets, powers, × ÷, + −); −6 + 4 × (−2) = −14; (−6 + 4) × (−2) = 4 (classroom check; no news)
//             ep22 using letters to represent numbers / 用字母表示数: algebraic expressions and their values (代数式与代数式的值); writing rules (5 × n = 5n, a ÷ 2 = a/2); 5n + 3 yuan for n bags of popcorn plus straws (class party; no news)
//             ep23 like terms and combining like terms / 同类项与合并同类项: matching same letters and exponents; adding coefficients while keeping letters unchanged; 3x + 2y + 4x + 5y = 7x + 7y; 5x − x = 4x (class stationery order; no news)
LBC.registerSeries({id:'mathjr',icon:'calc',color:'#E07A1F',t:T("Math Detectives Junior","小小数学侦探"),
 desc:T("Factors and multiples, fractions, ratios, percentages as part of a whole, pie charts, circles, negative numbers, absolute value, powers, mixed operations, letters for numbers, algebraic expressions and combining like terms, equations, inequalities, boxes, averages, angles, possibility, cylinders and cones, and scale: a quick review of the 6th-grade toolkit.","因数与倍数、分数、比和比例、百分数（部分占总量）、扇形统计图、圆与扇形、负数、绝对值、乘方、混合运算、用字母表示数、代数式与合并同类项、方程、不等式、长方体、平均数、角、可能性、圆柱与圆锥，以及比例尺：快速复习六年级的数学工具箱。"),
 grade:T("6th-grade math review","六年级数学复习"),
 // Episode titles, one per file data/series/mathjr/ep<N>.js (in order). Must match each episode's t.
 titles:[
  T("The Double-Discount Mystery","双重折扣之谜"), // ep1
  T("The Mystery Below Zero","零下之谜"), // ep2
  T("The Party Bag Puzzle","礼包分装之谜"), // ep3
  T("Who Ate the Pizza?","谁吃了比萨？"), // ep4
  T("The Juice Ratio Mystery","果汁配比之谜"), // ep5
  T("One Big Pizza or Two Small?","一个大比萨还是两个小比萨？"), // ep6
  T("The Missing Price","消失的价格"), // ep7
  T("The Pocket Money Limit","零花钱的上限"), // ep8
  T("Chickens and Rabbits","鸡兔同笼"), // ep9
  T("The Mystery of the Box","盒子之谜"), // ep10
  T("The Average Mystery","平均数之谜"), // ep11
  T("The Clock Hands Mystery","钟面夹角之谜"), // ep12
  T("Fair Coin, Fair Chance","公平的硬币，公平的机会"), // ep13
  T("What Percent Is Left?","还剩百分之几？"), // ep14
  T("Can a Fraction Be a Polynomial?","有分数，也能是整式？"), // ep15
  T("Three Cones Fill a Can","三个圆锥装满一罐"), // ep16
  T("The Thumb-Sized Football Field","拇指大的足球场"), // ep17
  T("Half the Circle","半个圆"), // ep18
  T("Four Folds, Sixteen Layers","折四次，十六层"), // ep19
  T("How Far from Zero?","离零有多远？"), // ep20
  T("Who Goes First?","谁先算？"), // ep21
  T("One Price for Every Number","写给每个数的价格"), // ep22
  T("Apples Plus Bananas?","苹果加香蕉？"), // ep23
 ]});
