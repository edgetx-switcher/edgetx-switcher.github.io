/* ===== RADIOART: the radio seen from the front, each control in its place =====
   Places measured on front views of the 20 radios of the editor; the unit is one thousandth of the width of the body. The case, its
   buttons and its light are drawn here, without any brand name or logo. The case is painted once in a canvas (one size, one radio);
   what moves (levers, knobs, trims, keys) is a light layer of SVG on top; the sticks are those of ring.js.
   L: {h, body, look, scr, lcd, gim, sw (front), sh (shoulders), rear, pots, keys, trims, bits}
   trims: lv rv (vertical, left and right) lh rh (horizontal) t5 t6, or nub (two small sticks). ===== */
const RADIOART = (() => {
'use strict';
const LOOK = {
  carbon:{top:'#33363A', bot:'#17191B', tex:'carbon', acc:'#C8232C', acc2:'#8E1119', rim:'#D9DDE1', well:'#C8232C', ink:'#E9ECEF'},
  dark:{top:'#4A4E53', bot:'#26292D', tex:'matt', acc:'#C9CED3', acc2:'#7E858C', rim:'#AEB5BC', well:'#3A3F45', ink:'#E9ECEF'},
  black:{top:'#33373C', bot:'#15181B', tex:'matt', acc:'#5E7180', acc2:'#34414B', rim:'#7F8B96', well:'#23272C', ink:'#E9ECEF'},
  navy:{top:'#3B4760', bot:'#1C2434', tex:'matt', acc:'#D3D8DE', acc2:'#8A929C', rim:'#E1E5E9', well:'#1A1E26', ink:'#E9ECEF'},
  grey:{top:'#B9BDC1', bot:'#85898E', tex:'matt', acc:'#2A2D31', acc2:'#15171A', rim:'#E3E6E9', well:'#24272B', ink:'#1B1E22'},
  white:{top:'#F4F5F6', bot:'#C9CDD1', tex:'matt', acc:'#26292D', acc2:'#121416', rim:'#DDE1E5', well:'#24272B', ink:'#23272B'},
  mint:{top:'#93CDBB', bot:'#5E9C8B', tex:'matt', acc:'#24282C', acc2:'#121416', rim:'#D5DADF', well:'#24282C', ink:'#17322B'},
  smoke:{top:'#6B6A6E', bot:'#343338', tex:'matt', acc:'#1D1F23', acc2:'#0E1012', rim:'#A9ADB3', well:'#1D1F23', ink:'#E9ECEF'},
  silver:{top:'#5A5F65', bot:'#2B2E32', tex:'matt', acc:'#D3D8DE', acc2:'#8A929C', rim:'#C9CED3', well:'#33373C', ink:'#E9ECEF', plate:'#C6CACE'}
};
/* bits: p pill, r round, d four-way pad, w wheel, rl roller, pw power, hk ring for the strap, sp loudspeaker, pl plate, an aerial */
const B = {
  box:'M232,2L768,2C850,4 905,16 938,62C975,115 1000,190 1000,300L1000,640C1000,790 925,880 790,908C700,926 600,927 500,927C400,927 300,926 210,908C75,880 0,790 0,640L0,300C0,190 25,115 62,62C95,16 150,4 232,2Z',
  mk3:'M330,0L670,0C760,4 850,20 905,50C960,85 990,170 996,270L1000,880C1000,980 960,1040 860,1066C740,1080 620,1077 500,1077C380,1077 260,1080 140,1066C40,1040 0,980 0,880L4,270C10,170 40,85 95,50C150,20 240,4 330,0Z',
  big:'M300,0L700,0C790,8 880,38 930,88C985,140 1000,240 1000,340L1000,880C1000,960 950,1000 880,1004L120,1004C50,1000 0,960 0,880L0,340C0,240 15,140 70,88C120,38 210,8 300,0Z',
  t15:'M300,0L700,0C800,4 890,40 940,110C975,160 985,230 988,300L1000,640C1000,770 940,850 840,872C720,880 600,880 500,880C400,880 280,880 160,872C60,850 0,770 0,640L12,300C15,230 25,160 60,110C110,40 200,4 300,0Z',
  v15:'M170,8C330,0 670,0 830,8C900,14 950,90 975,170C1000,250 1000,330 1000,420L1000,760C1000,800 985,830 960,860L900,925C880,945 850,955 810,955L190,955C150,955 120,945 100,925L40,860C15,830 0,800 0,760L0,420C0,330 0,250 25,170C50,90 100,14 170,8Z',
  st16:'M250,30C300,0 360,-5 500,-5C640,-5 700,0 750,30C790,60 800,120 850,150C940,180 990,260 995,360L1000,740C1000,800 985,830 950,870L870,990C862,1040 850,1062 810,1062L190,1062C150,1062 138,1040 130,990L50,870C15,830 0,800 0,740L5,360C10,260 60,180 150,150C200,120 210,60 250,30Z',
  t22:'M90,270C110,262 200,262 230,262L770,262C800,262 890,262 910,270C960,290 990,360 995,430L1000,760C1000,800 985,830 960,860L850,935C840,940 830,940 815,940L185,940C170,940 160,940 150,935L40,860C15,830 0,800 0,760L5,430C10,360 40,290 90,270Z',
  gx15:'M300,0L690,0C730,2 745,20 750,60L765,170C775,230 800,250 870,262C960,285 1000,370 1000,470L1000,790C1000,920 930,985 800,1000C700,1008 600,1008 500,1008C400,1008 300,1008 200,1000C70,985 0,920 0,790L0,470C0,370 40,285 130,262C195,250 215,230 225,170L240,60C245,20 260,2 300,0Z',
  gx10:'M320,0L680,0C715,2 725,20 727,60L735,180C745,250 790,275 860,300C920,320 945,350 955,420L995,740C1010,850 1000,945 900,945C850,940 810,920 790,870C760,800 740,740 640,718C590,710 410,710 360,718C260,740 240,800 210,870C190,920 150,940 100,945C0,945 -10,850 5,740L45,420C55,350 80,320 140,300C210,275 255,250 265,180L273,60C275,20 285,2 320,0Z',
  v12:'M300,30L700,30C740,20 780,15 830,35C880,60 900,110 920,180L990,520C1010,620 990,713 900,713C850,713 800,640 760,580C730,535 700,520 650,518L350,518C300,520 270,535 240,580C200,640 150,713 100,713C10,713 -10,620 10,520L80,180C100,110 120,60 170,35C220,15 260,20 300,30Z',
  pa01:'M300,55L690,55C720,30 770,10 820,40L900,110C925,150 935,200 950,280L995,560C1010,660 960,748 880,748C820,745 800,690 770,630C745,580 720,540 670,530L330,530C280,540 255,580 230,630C200,690 180,745 120,748C40,748 -10,660 5,560L50,280C65,200 75,150 100,110L180,40C230,10 280,30 300,55Z'
};
const row = (y, ...x) => x.map(v => [v, y]), four = (x, ys, w, h, t) => ys.map((y, i) => ['p', x, y, w, h, t[i]]);
const LAY = {
  TX15:{h:927, body:B.box, look:'carbon', scr:[281, 590, 426, 285], gim:[[211, 339], [781, 339], 136], sw:{SA:[98, 113], SB:[205, 88], SC:[787, 84], SD:[904, 103]}, sh:{SE:[140, 14], SF:[871, 18]}, pots:{P1:[350, 81, 32], P2:[639, 79, 32]}, keys:row(535, 320, 378, 436, 551, 608, 666), ks:[15, 15],
    trims:{lv:[426, 428], rv:[562, 428], lh:[210, 542], rh:[779, 542]}, bits:[['pl', 318, 34, 360, 92, 44], ['pw', 493, 330, 40, 40], ['hk', 493, 465], ['r', 91, 536, 31, 'SYS'], ['r', 900, 536, 31, 'MDL'], ...four(194, [630, 689, 747, 806], 76, 38, ['RTN', 'PG>', 'PG<', 'TELE']), ['rl', 793, 720, 64, 140], ['an', 500, -34, 120]]},
  TX16S3:{h:1077, body:B.mk3, look:'carbon', scr:[183, 615, 625, 379], gim:[[211, 368], [791, 368], 138], sw:{SA:[125, 109], SB:[213, 89], SC:[783, 89], SD:[872, 109]}, sh:{SF:[66, 82], SE:[168, 26], SG:[828, 26], SH:[932, 82]}, rear:{SL1:[-26, 470], SL2:[1026, 470]}, pots:{P1:[372, 60, 34], P2:[625, 60, 34]}, keys:row(564, 366, 413, 459, 536, 583, 628), ks:[14, 14],
    trims:{t5:[404, 259], t6:[591, 259], lv:[404, 472], rv:[591, 472], lh:[277, 564], rh:[715, 564]}, bits:[['sp', 497, 200, 130, 40], ['pw', 496, 368, 92, 52], ['hk', 496, 484], ['r', 79, 572, 32, 'SYS'], ['r', 917, 572, 32, 'MDL'], ...four(108, [704, 766, 828, 891], 68, 38, ['RTN', 'PG>', 'PG<', 'TELE']), ['rl', 891, 808, 57, 122], ['an', 500, -70, 700]]},
  TX16S2:{h:1041, body:B.big, look:'carbon', foot:1, scr:[223, 616, 552, 310], gim:[[205, 356], [783, 356], 134], sw:{SA:[127, 128], SB:[210, 108], SC:[782, 110], SD:[863, 128]}, sh:{SF:[62, 100], SE:[168, 30], SG:[824, 30], SH:[930, 96]}, rear:{SL1:[-24, 300], SL2:[1024, 300]}, pots:{P1:[385, 51, 32], P3:[610, 51, 32]}, six:row(168, 350, 408, 466, 531, 589, 652), keys:row(168, 350, 408, 466, 531, 589, 652), ks:[24, 12], fork:1,
    trims:{t5:[390, 259], t6:[607, 259], lv:[394, 458], rv:[601, 458], lh:[256, 532], rh:[738, 532]}, bits:[['pl', 322, 2, 356, 200, 30], ['sp', 498, 256, 120, 70], ['pl2', 432, 330, 132, 224, 16], ['pw', 498, 480, 22, 56], ['p', 117, 605, 124, 42, 'SYS'], ['p', 880, 605, 124, 42, 'MDL'], ...four(121, [674, 739, 805, 870], 92, 16, ['', '', '', '']), ['rl', 871, 770, 62, 172], ['an', 500, -60, 560]]},
  GX15:{h:1008, body:B.gx15, look:'carbon', scr:[254, 34, 478, 344], lcd:[304, 90, 383, 254], gim:[[189, 556], [803, 556], 121], sw:{SA:[108, 330], SB:[187, 304], SC:[808, 304], SD:[884, 330]}, sh:{SF:[62, 300], SE:[147, 262], SG:[847, 260], SH:[934, 298]}, rear:{SL1:[-26, 640], SL2:[1026, 640]}, pots:{P1:[414, 882, 30], P2:[572, 882, 30]}, keys:[[384, 738], [449, 738], [417, 793], [541, 738], [606, 738], [573, 793]], ks:[17, 17],
    trims:{t5:[383, 496], t6:[609, 496], lv:[383, 659], rv:[609, 659], lh:[284, 738], rh:[711, 738]}, bits:[['sp', 496, 450, 150, 34], ['pw', 496, 580, 103, 35], ['hk', 496, 657], ['r', 149, 758, 29, 'SYS'], ['r', 842, 758, 29, 'MDL'], ['d', 250, 859, 73, ['RTN', '>', 'TELE', '<']], ['w', 740, 859, 73]]},
  GX10:{h:945, body:B.gx10, look:'grey', scr:[292, 22, 416, 303], lcd:[337, 53, 319, 235], gim:[[212, 448], [783, 448], 110], sh:{SE:[118, 304], SB:[178, 278], SC:[820, 278], SF:[880, 304], SA:[64, 352], SD:[934, 352]}, rear:{SG:[-22, 560], SH:[1022, 560], SL1:[-22, 660], SL2:[1022, 660]}, keys:row(667, 372, 422, 472, 523, 573, 623), ks:[15, 15],
    trims:{lv:[384, 502], rv:[612, 502], lh:[363, 601], rh:[634, 601]}, bits:[['sp', 498, 405, 160, 24], ['sp', 498, 470, 160, 20], ['pw', 497, 598, 53, 25], ['hk', 497, 525], ['r', 225, 613, 28, 'SYS'], ['r', 771, 613, 28, 'MDL'], ['p', 200, 676, 58, 38, 'RTN', 20], ['p', 178, 727, 58, 38, 'P>', 20], ['p', 156, 777, 58, 38, 'P<', 20], ['rl', 778, 713, 52, 78, -18], ['p', 842, 777, 58, 38, 'TELE', -20]]},
  T15:{h:880, body:B.t15, look:'mint', scr:[275, 543, 453, 322], gim:[[203, 340], [798, 340], 140], sw:{SA:[168, 112], SC:[253, 76], SD:[738, 76], SB:[828, 112]}, sh:{SE:[118, 56], SF:[880, 56]}, pots:{P1:[373, 140, 30], P2:[623, 140, 30]}, keys:[[345, 508], [423, 508], [423, 458], [573, 458], [573, 508], [653, 508]], ks:[30, 11], kv:[2, 3],
    trims:{nub:[[413, 392], [573, 392]]}, bits:[['pl', 400, 96, 196, 60, 28], ['sp', 498, 194, 150, 26], ['pw', 498, 306, 42, 42], ['hk', 498, 470], ['p', 150, 548, 96, 18, ''], ['p', 853, 548, 96, 18, ''], ...four(173, [612, 684, 754], 78, 44, ['', '</>', '']), ['rl', 828, 678, 70, 150], ['an', 500, -80, 620]]},
  T15P:{h:880, body:B.t15, look:'navy', ink:'#1B1E22', scr:[228, 512, 537, 342], gim:[[211, 325], [790, 325], 137], sw:{SA:[159, 92], SC:[256, 60], SD:[737, 60], SB:[832, 92]}, sh:{SE:[118, 56], SF:[880, 56]}, pots:{P1:[376, 111, 28], P2:[618, 111, 28]}, keys:[[178, 512], [351, 478], [428, 478], [567, 478], [645, 478], [817, 512]], ks:[28, 13],
    trims:{nub:[[428, 396], [567, 396]]}, bits:[['pl2', 24, 146, 952, 392, 70], ['pl', 326, 28, 344, 128, 26], ['pw', 497, 290, 46, 46], ['hk', 497, 458], ['d', 143, 660, 67, ['', '', '', '']], ['w', 852, 660, 67], ['an', 500, -110, 700]]},
  T16:{h:1010, body:B.big, look:'silver', foot:1, scr:[236, 593, 526, 307], gim:[[219, 332], [776, 332], 126], sw:{SA:[139, 119], SB:[220, 101], SC:[778, 101], SD:[856, 119]}, sh:{SF:[62, 100], SE:[180, 26], SG:[818, 24], SH:[932, 96]}, rear:{SL1:[-24, 220], SL2:[1024, 220]}, pots:{P1:[390, 49, 30], P3:[610, 49, 30]}, six:row(154, 359, 415, 471, 525, 581, 637), keys:row(154, 359, 415, 471, 525, 581, 637), ks:[21, 7],
    trims:{t5:[396, 252], t6:[602, 252], lv:[400, 439], rv:[597, 439], lh:[266, 509], rh:[733, 509]}, bits:[['pl2', 60, 178, 880, 380, 60], ['pl', 310, -2, 380, 182, 30], ['sp', 498, 240, 130, 26], ['hk', 498, 460], ['p', 144, 586, 118, 36, 'SYS'], ['p', 850, 586, 118, 36, 'RTN'], ...four(133, [675, 756, 836], 92, 36, ['MDL', 'PAGE', 'TELE']), ['rl', 857, 743, 62, 180], ['an', 500, -60, 560]]},
  T18:{h:1004, body:B.big, look:'dark', foot:1, scr:[235, 616, 537, 284], gim:[[223, 346], [783, 346], 130], sw:{SA:[140, 126], SB:[223, 115], SC:[787, 115], SD:[867, 126]}, sh:{SF:[62, 100], SE:[182, 26], SG:[826, 26], SH:[934, 96]}, rear:{SL1:[-24, 220], SL2:[1024, 220]}, pots:{P1:[393, 66, 32], P3:[619, 66, 32]}, six:row(170, 364, 420, 475, 530, 586, 643), keys:row(170, 364, 420, 475, 530, 586, 643), ks:[21, 9],
    trims:{t5:[413, 267], t6:[597, 267], lv:[403, 458], rv:[607, 458], lh:[269, 529], rh:[741, 529]}, bits:[['pl', 316, 4, 368, 194, 30], ['sp', 505, 352, 150, 140], ['pw', 420, 548, 58, 24], ['pw', 590, 548, 58, 24], ['hk', 505, 470], ['p', 130, 562, 108, 40, 'SYS'], ['p', 882, 562, 108, 40, 'RTN'], ...four(141, [683, 745, 799], 74, 42, ['MDL', 'PAGE', 'TELE']), ['rl', 863, 755, 62, 170], ['an', 500, -60, 560]]},
  T18H7:{h:1004, body:B.big, look:'dark', foot:1, scr:[190, 563, 605, 373], gim:[[202, 305], [792, 305], 122], sw:{SA:[125, 97], SB:[207, 81], SC:[778, 81], SD:[856, 97]}, sh:{SF:[62, 100], SE:[166, 32], SG:[818, 24], SH:[930, 96]}, rear:{P3:[-24, 200], P4:[1024, 200]}, pots:{P1:[383, 38, 32], P2:[607, 38, 32]}, keys:row(132, 349, 407, 463, 519, 575, 632), ks:[24, 11], fork:1,
    trims:{t5:[400, 220], t6:[588, 220], lv:[388, 414], rv:[597, 414], lh:[249, 488], rh:[737, 488]}, bits:[['pl', 300, -8, 396, 166, 26], ['sp', 494, 330, 200, 130], ['pw', 402, 512, 60, 22], ['pw', 590, 512, 60, 22], ['hk', 494, 452], ['p', 117, 530, 106, 40, 'SYS'], ['p', 885, 530, 106, 40, 'RTN'], ...four(108, [660, 722, 785], 72, 44, ['MDL', 'PAGE', 'TELE']), ['rl', 875, 736, 62, 178], ['an', 500, -110, 860]]},
  T22:{h:940, body:B.t22, look:'navy', scr:[229, 0, 539, 349], gim:[[213, 506], [779, 506], 132], sq:1, sw:{SC:[120, 300], SD:[878, 300]}, sh:{SA:[52, 290], SB:[948, 290]}, rear:{SE:[-24, 420], SF:[1024, 420], SL3:[-24, 560], SL4:[1024, 560]}, pots:{P1:[419, 687, 38], P2:[560, 687, 38]}, sl:{SL1:[440, 806], SL2:[539, 806]}, btn:{SG:[313, 760], SH:[313, 812], SI:[313, 864], SJ:[673, 760], SK:[673, 812], SL:[673, 864]}, keys:row(690, 126, 211, 296, 693, 777, 862), ks:[35, 11],
    trims:{nub:[[424, 542], [566, 542]]}, bits:[['pl', 226, 620, 534, 284, 60], ['sp', 495, 428, 110, 40], ['hk', 494, 530], ['pl3', 374, 744, 238, 118, 56], ['d', 156, 815, 74, ['', '', '', '']], ['w', 837, 815, 74]]},
  V12:{h:713, body:B.v12, look:'grey', scr:[301, -23, 390, 256], lcd:[352, 4, 287, 200], gim:[[182, 238], [806, 238], 97], sh:{SA:[128, 48], SB:[218, 20], SC:[780, 20], SD:[868, 48]}, pots:{P1:[413, 314, 36], P2:[583, 314, 36]}, keys:row(399, 370, 401, 434, 562, 593, 626), ks:[9, 30],
    trims:{lv:[335, 316], rv:[663, 316], lh:[293, 395], rh:[705, 395]}, bits:[['hk', 498, 285], ['sp', 498, 399, 80, 50], ['p', 182, 442, 66, 48, '', 6], ['p', 163, 506, 66, 48, '', 6], ['rl', 851, 457, 46, 66, 14]]},
  V15:{h:955, body:B.v15, look:'white', scr:[168, 580, 668, 307], lcd:[225, 582, 555, 303], gim:[[215, 332], [791, 332], 133], sw:{SA:[88, 113], SB:[197, 68], SC:[807, 68], SD:[918, 113]}, sh:{SE:[142, 16], SF:[862, 16]}, pots:{P1:[340, 72, 34], P2:[664, 72, 34]}, keys:row(518, 363, 408, 453, 545, 592, 637), ks:[9, 24],
    trims:{lv:[410, 418], rv:[592, 418], lh:[250, 525], rh:[748, 525]}, bits:[['sp', 500, 334, 100, 34], ['pw', 500, 422, 25, 46], ['p', 113, 594, 88, 70, ''], ['p', 131, 690, 72, 46, ''], ['p', 131, 764, 72, 46, ''], ['p', 885, 594, 88, 70, ''], ['w', 879, 731, 38], ['an2', 242, 768]]},
  PA01:{h:748, body:B.pa01, look:'smoke', scr:[306, 90, 372, 231], lcd:[344, 98, 294, 215], gim:[[177, 282], [810, 282], 90], sh:{SB:[228, 22], SC:[759, 22], SA:[118, 74], SD:[872, 74]}, rear:{SE:[-22, 420], SF:[1022, 420], SL1:[-22, 520], SL2:[1022, 520]}, keys:[[408, 369], [408, 424], [579, 369], [579, 424]], ks:[31, 16],
    trims:{lv:[334, 385], rv:[652, 385], lh:[251, 425], rh:[735, 425]}, bits:[['hk', 492, 356], ['sp', 494, 425, 60, 70], ['pw', 355, 485, 30, 30], ['rlh', 602, 498, 97, 66], ['p', 215, 518, 62, 38, '', 56], ['p', 193, 561, 62, 38, '', 56], ['p', 777, 518, 62, 38, '', -56], ['p', 795, 561, 62, 38, '', -56], ['an', 490, -46, 410]]},
  ST16:{h:1062, body:B.st16, look:'black', scr:[223, 683, 530, 324], lcd:[276, 707, 428, 279], gim:[[186, 470], [799, 470], 131], sw:{SA:[100, 233], SB:[179, 208], SC:[796, 208], SD:[882, 233]}, sh:{SE:[139, 156], SF:[840, 146]}, rear:{SG:[-24, 560], SH:[-24, 640], SI:[1024, 560], SJ:[1024, 640], SL1:[-24, 330], SL2:[1024, 330]}, pots:{P1:[319, 97, 38], P2:[664, 97, 38]}, keys:row(244, 315, 383, 455, 525, 593, 663), ks:[27, 10],
    trims:{lv:[376, 560], rv:[603, 560], lh:[283, 649], rh:[697, 649]}, bits:[['pl', 232, 40, 520, 128, 50], ['sp', 491, 150, 140, 30], ['pl2', 418, 316, 130, 324, 50], ['pw', 482, 591, 30, 30], ['hk', 482, 420], ['r', 165, 741, 34, 'MENU'], ['r', 164, 877, 34, 'EXIT'], ['rl', 840, 807, 77, 172]]}
};
Object.assign(LAY, {TX15M:LAY.TX15, TX16S3M:LAY.TX16S3, TX16S1:LAY.TX16S2, GX10M:LAY.GX10, T15H7:LAY.T15P});
/* the switches and pots that each radio really has (hardware list of EdgeTX): name, kind (3, 2 positions, m momentary, p pot, 6 selector), printed name */
const HWS = {TX15:'SA3 SB3 SC3 SD3 SE2 SFm P1p:S1 P2p:S2',
  TX16S3:'SA3 SB3 SC3 SD3 SE3 SF2 SG3 SH2 P1p:S1 P2p:S2 SL1p:LS SL2p:RS',
  TX16S2:'SA3 SB3 SC3 SD3 SE3 SF2 SG3 SHm P1p:S1 P26:6POS P3p:S2 SL1p:LS SL2p:RS',
  GX15:'SA3 SB3 SC3 SD3 SE3 SF2 SG3 SHm P1p:S1 P2p:S2 SL1p:LS SL2p:RS',
  GX10:'SAm SB3 SC3 SDm SE3 SF3 SGm SHm SL1p:S1 SL2p:S2',
  T15:'SA3 SB3 SC3 SD3 SE2 SFm P1p:S1 P2p:S2',
  T15P:'SA3 SB3 SC3 SD3 SE2 SFm P1p:S1 P2p:S2',
  T16:'SA3 SB3 SC3 SD3 SE3 SF2 SG3 SHm P1p:S1 P26:6POS P3p:S2 SL1p:LS SL2p:RS',
  T18:'SA3 SB3 SC3 SD3 SE3 SF2 SG3 SHm P1p:S1 P26:6POS P3p:S2 SL1p:LS SL2p:RS',
  T18H7:'SA3 SB3 SC3 SD3 SE3 SF2 SG3 SHm P1p:S1 P2p:S2 P3p:S3 P4p:S4',
  T22:'SA2 SB2 SC3 SD3 SE2 SF2 SGm SHm SIm SJm SKm SLm P1p:S1 P2p:S2 SL1p:S3 SL2p:S4 SL3p:SL SL4p:SR',
  V12:'SA2 SB3 SC3 SDm P1p:S1 P2p:S2',
  V15:'SA3 SB3 SC3 SD3 SE2 SFm P1p:S1 P2p:S2',
  PA01:'SA2 SB3 SC3 SDm SEm SFm SL1p:LS SL2p:RS',
  ST16:'SA2 SB3 SC3 SD2 SE2 SF2 SGm SHm SIm SJm P1p:S1 P2p:S2 SL1p:LS SL2p:RS'};
Object.assign(HWS, {TX15M:HWS.TX15, TX16S3M:HWS.TX16S3, TX16S1:HWS.TX16S2, GX10M:HWS.GX10, T15H7:HWS.T15P});
const HWM = new Map(), hw = (id) => { if (!HWM.has(id)) HWM.set(id, (HWS[id] || '').split(' ').filter(Boolean).map(w => { const m = /^([A-Z]+\d*)([23mp6])(?::(.+))?$/.exec(w); return {id:m[1], t:m[2], name:m[3] || m[1]}; })); return HWM.get(id); };
const TOP = (L) => (L.bits.some(b => b[0] === 'an2') ? -170 : L.bits.some(b => b[0] === 'an') ? -112 : L.scr[1] < 20 ? -40 : -66);
/* the part of the drawing shown: the whole radio, or its keys and its screen, close up (pages of buttons) */
function view(L, near){
  if (!near) return {x:-64, y:TOP(L) - 6, w:1128, h:L.h - TOP(L) + 28}; const s = L.scr, ks = L.keys, x0 = Math.min(s[0], ...ks.map(k => k[0] - L.ks[0])) - 34, x1 = Math.max(s[0] + s[2], ...ks.map(k => k[0] + L.ks[0])) + 34, y0 = Math.min(s[1], ...ks.map(k => k[1] - L.ks[1] * 2)) - 58, y1 = Math.max(s[1] + s[3], ...ks.map(k => k[1] + L.ks[1])) + 62;
  return {x:x0, y:y0, w:x1 - x0, h:y1 - y0};
}

/* ---------- the case, painted once ---------- */
const TILE = new Map();
function texture(x, k, s){
  const px = k === 'carbon' ? Math.max(4, Math.round(15 * s)) : 64, id = k + px; let c = TILE.get(id);
  if (!c){ c = document.createElement('canvas'); c.width = c.height = px; const g = c.getContext('2d');
    if (k === 'carbon'){ g.lineCap = 'butt'; for (const [o, a] of [[0, .16], [px / 2, .03]]){ g.strokeStyle = 'rgba(255,255,255,' + a + ')'; g.lineWidth = px * .3; for (const d of [-px, 0, px]){ g.beginPath(); g.moveTo(-px * .2 + d + o, px * 1.2); g.lineTo(px * 1.2 + d + o, -px * .2); g.stroke(); } } g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(0, 0, px, Math.max(1, px * .12)); g.fillRect(0, px / 2, px, Math.max(1, px * .1)); }
    else { const d = g.createImageData(px, px); let r = 7; for (let i = 0; i < d.data.length; i += 4){ r = (r * 16807) % 2147483647; const v = r % 2 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 5 + r % 7; } g.putImageData(d, 0, 0); }
    if (TILE.size > 8) TILE.clear(); TILE.set(id, c); }
  return x.createPattern(c, 'repeat');
}
function paint(cv, id, near, px, fine){
  const L = LAY[id], v = view(L, near), s = px / v.w, k = LOOK[L.look], x = cv.getContext('2d'); cv.width = Math.round(v.w * s); cv.height = Math.round(v.h * s);
  x.setTransform(s, 0, 0, s, -v.x * s, -v.y * s); const blur = (n) => fine ? n * s : n * s * .6, sh = (c, b, dy) => { x.shadowColor = c; x.shadowBlur = blur(b); x.shadowOffsetY = dy * s; }, no = () => { x.shadowColor = 'transparent'; x.shadowBlur = 0; x.shadowOffsetY = 0; };
  const lin = (y0, y1, ...c) => { const g = x.createLinearGradient(0, y0, 0, y1); c.forEach((q, i) => g.addColorStop(i / (c.length - 1), q)); return g; }, hor = (x0, x1, ...c) => { const g = x.createLinearGradient(x0, 0, x1, 0); c.forEach((q, i) => g.addColorStop(i / (c.length - 1), q)); return g; }, rad = (cx, cy, r0, r1, ...c) => { const g = x.createRadialGradient(cx, cy, r0, cx, cy, r1); c.forEach((q, i) => g.addColorStop(i / (c.length - 1), q)); return g; };
  const rr = (a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, Math.min(r, w / 2, h / 2)); }, disc = (cx, cy, r, f) => { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fillStyle = f; x.fill(); }, P = new Path2D(L.body);
  const word = (t, cx, cy, z, c) => { x.fillStyle = c; x.font = '700 ' + z + 'px system-ui,-apple-system,Segoe UI,Roboto,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, cx, cy + z * .06); };
  /* a raised piece: its shadow, its colour, a bright edge above and a dark one below */
  const raised = (path, c0, c1, y0, y1, e) => { sh('rgba(0,0,0,.55)', 9, 4); path(); x.fillStyle = lin(y0, y1, c0, c1); x.fill(); no(); path(); x.lineWidth = e || 2; x.strokeStyle = lin(y0, y1, 'rgba(255,255,255,.45)', 'rgba(255,255,255,.04)', 'rgba(0,0,0,.45)'); x.stroke(); };
  /* behind the case: aerial, foot */
  for (const b of L.bits){
    if (b[0] === 'an'){ const w = b[3], y = b[2]; if (w > 200){ raised(() => rr(b[1] - 34, y + 30, 68, 96, 14), '#2B2E32', '#121416', y + 30, y + 126); raised(() => { x.beginPath(); x.moveTo(b[1] - w / 2 + 22, y); x.lineTo(b[1] + w / 2 - 22, y); x.lineTo(b[1] + w / 2, y + 38); x.lineTo(b[1] + w / 2 - 30, y + 46); x.lineTo(b[1] - w / 2 + 30, y + 46); x.lineTo(b[1] - w / 2, y + 38); x.closePath(); }, '#33373B', '#101214', y, y + 46); } else raised(() => rr(b[1] - w / 2, y, w, 60, 12), '#33373B', '#101214', y, y + 60); }
    if (b[0] === 'an2') for (const c of [b[1], b[2]]) raised(() => { x.beginPath(); x.moveTo(c - 36, -168); x.lineTo(c + 36, -176); x.lineTo(c + 34, -20); x.lineTo(c + 18, 6); x.lineTo(c - 18, 6); x.lineTo(c - 34, -20); x.closePath(); }, '#33373B', '#141618', -176, 6);
  }
  if (L.foot) raised(() => rr(92, L.h - 60, 816, 58, 16), '#303338', '#101214', L.h - 60, L.h);
  /* the case */
  sh('rgba(0,0,0,.45)', 26, 12); x.fillStyle = lin(0, L.h, k.top, k.bot); x.fill(P); no(); x.save(); x.clip(P);
  if (k.tex === 'carbon' || fine){ x.save(); x.scale(1 / s, 1 / s); x.fillStyle = texture(x, k.tex, s); x.fillRect(-200 * s, -300 * s, 1400 * s, (L.h + 600) * s); x.restore(); }
  x.fillStyle = rad(330, 120, 40, 900, 'rgba(255,255,255,.2)', 'rgba(255,255,255,.03)', 'rgba(0,0,0,.2)'); x.fillRect(-100, -300, 1200, L.h + 400);
  /* the light turns around the edge */
  x.lineWidth = 26; sh('rgba(0,0,0,.6)', 26, -6); x.strokeStyle = 'rgba(0,0,0,.28)'; x.stroke(P); no(); x.lineWidth = 7; x.strokeStyle = lin(0, L.h, 'rgba(255,255,255,.55)', 'rgba(255,255,255,.12)', 'rgba(0,0,0,.35)'); x.stroke(P); x.restore();
  x.lineWidth = 1.5; x.strokeStyle = 'rgba(0,0,0,.55)'; x.stroke(P);
  for (const b of L.bits){ const [t, a, c, w, h, r] = b; if (t === 'pl'){ raised(() => rr(a, c, w, h, r), k.tex === 'carbon' ? 'rgba(255,255,255,.07)' : '#22262B', k.tex === 'carbon' ? 'rgba(0,0,0,.25)' : '#0F1113', c, c + h, 1.5); } if (t === 'pl2') raised(() => rr(a, c, w, h, r), k.tex === 'carbon' ? k.acc : '#D9DDE1', k.tex === 'carbon' ? k.acc2 : '#9CA3AA', c, c + h); if (t === 'pl3') raised(() => rr(a, c, w, h, r), '#2A2E33', '#050607', c, c + h); }
  /* wells of the sticks */
  for (const [cx, cy] of L.gim.slice(0, 2)){ const R = L.gim[2] * 1.17; const p = L.sq ? () => rr(cx - R, cy - R, 2 * R, 2 * R, R * .55) : () => { x.beginPath(); x.arc(cx, cy, R, 0, 7); }; p(); x.fillStyle = lin(cy - R, cy + R, 'rgba(0,0,0,.75)', 'rgba(0,0,0,.35)', 'rgba(255,255,255,.18)'); x.fill();
    if (L.sq){ rr(cx - R * .93, cy - R * .93, R * 1.86, R * 1.86, R * .5); x.lineWidth = R * .07; x.strokeStyle = lin(cy - R, cy + R, '#F4F6F8', '#8A929C', '#E1E5E9'); x.stroke(); x.fillStyle = '#101215'; x.fill(); } else { disc(cx, cy, R * .93, lin(cy - R, cy + R, k.acc, k.acc2)); x.lineWidth = 2; x.strokeStyle = 'rgba(255,255,255,.35)'; x.stroke(); }
    disc(cx, cy, L.gim[2] * .99, '#0B0D0F'); }
  /* the screen */
  { const [a, b, w, h] = L.scr; if (b < 60 && !L.lcd){ raised(() => rr(a - 8, b - 6, w + 16, h + 12, 34), '#C9CED3', '#6B7279', b, b + h); } sh('rgba(0,0,0,.7)', 10, 0); rr(a, b, w, h, 16); x.fillStyle = '#050607'; x.fill(); no(); rr(a, b, w, h, 16); x.lineWidth = 2.5; x.strokeStyle = lin(b, b + h, 'rgba(0,0,0,.8)', 'rgba(255,255,255,.3)'); x.stroke(); }
  /* small pieces */
  for (const b of L.bits){ const [t, a, c] = b;
    if (t === 'p'){ const [, , , w, h, tx, rot] = b; x.save(); x.translate(a, c); x.rotate((rot || 0) * Math.PI / 180); raised(() => rr(-w / 2, -h / 2, w, h, h / 2), k.acc, k.acc2, -h / 2, h / 2); if (tx) word(tx, 0, 0, Math.min(h * .52, w / tx.length * 1.35), k.acc === '#C8232C' || /^#[0-5]/.test(k.acc) ? '#fff' : '#1B1E22'); x.restore(); }
    if (t === 'r'){ const [, , , r, tx] = b; disc(a, c, r * 1.12, 'rgba(0,0,0,.45)'); raised(() => { x.beginPath(); x.arc(a, c, r, 0, 7); }, k.acc, k.acc2, c - r, c + r); word(tx, a, c, r * (tx.length > 3 ? .5 : .66), k.acc === '#C8232C' || /^#[0-5]/.test(k.acc) ? '#fff' : '#1B1E22'); }
    if (t === 'd'){ const [, , , r, w] = b; disc(a, c, r * 1.08, 'rgba(0,0,0,.5)'); raised(() => rr(a - r, c - r, 2 * r, 2 * r, k.tex === 'carbon' ? r * .45 : r), k.tex === 'carbon' ? k.acc : '#2B3036', k.tex === 'carbon' ? k.acc2 : '#101215', c - r, c + r); if (k.tex !== 'carbon'){ x.lineWidth = r * .12; x.strokeStyle = 'rgba(180,200,210,.55)'; for (let i = 0; i < 4; i++){ x.beginPath(); x.arc(a, c, r * .72, i * Math.PI / 2 - .38, i * Math.PI / 2 + .38); x.stroke(); } } disc(a, c, r * .4, rad(a, c - r * .2, 1, r * .45, 'rgba(255,255,255,.18)', 'rgba(0,0,0,.35)')); [[0, -.68], [.7, 0], [0, .68], [-.7, 0]].forEach(([u, q], i) => w[i] && word(w[i], a + u * r, c + q * r, r * .27, '#fff')); }
    if (t === 'w'){ const r = b[3]; disc(a, c, r * 1.1, 'rgba(0,0,0,.5)'); raised(() => { x.beginPath(); x.arc(a, c, r, 0, 7); }, '#3A3F45', '#0E1012', c - r, c + r); x.lineWidth = r * .09; for (let i = 0; i < 12; i++){ const q = i * Math.PI / 6; x.strokeStyle = 'rgba(255,255,255,' + (.3 + .3 * Math.sin(q + 4)) + ')'; x.beginPath(); x.moveTo(a + r * .66 * Math.cos(q), c + r * .66 * Math.sin(q)); x.lineTo(a + r * .92 * Math.cos(q), c + r * .92 * Math.sin(q)); x.stroke(); } disc(a, c, r * .5, lin(c - r * .5, c + r * .5, k.tex === 'carbon' ? k.acc : '#24282D', k.tex === 'carbon' ? k.acc2 : '#0B0D0F')); }
    if (t === 'rl' || t === 'rlh'){ const [, , , w, h, rot] = b; x.save(); x.translate(a, c); if (rot) x.rotate(rot * Math.PI / 180); if (t === 'rlh') x.rotate(Math.PI / 2); const W = t === 'rlh' ? h : w, H = t === 'rlh' ? w : h; rr(-W * .56, -H * .72, W * 1.12, H * 1.44, W * .5); x.fillStyle = lin(-H * .7, H * .7, '#050607', '#1D2023', '#050607'); x.fill(); x.lineWidth = 1.5; x.strokeStyle = 'rgba(255,255,255,.14)'; x.stroke(); rr(-W * .42, -H / 2, W * .84, H, 8); x.fillStyle = lin(-H / 2, H / 2, k.tex === 'carbon' ? k.acc2 : '#121416', k.tex === 'carbon' ? '#F0525C' : '#5B6269', k.tex === 'carbon' ? k.acc2 : '#121416'); x.fill(); x.save(); x.clip(); x.lineWidth = 2; for (let i = 1; i < 18; i++){ const q = -H / 2 * Math.cos(i * Math.PI / 18); x.strokeStyle = 'rgba(0,0,0,.45)'; x.beginPath(); x.moveTo(-W, q); x.lineTo(W, q); x.stroke(); } x.fillStyle = hor(-W * .42, W * .42, 'rgba(0,0,0,.45)', 'rgba(255,255,255,.14)', 'rgba(0,0,0,.45)'); x.fillRect(-W, -H, 2 * W, 2 * H); x.restore(); x.restore(); }
    if (t === 'pw'){ const [, , , w, h] = b, r = Math.min(w, h), red = k.tex === 'carbon' && w > 60; raised(() => rr(a - w, c - h, 2 * w, 2 * h, r), red ? '#E8EBEE' : '#4A5057', red ? '#8A929C' : '#15181B', c - h, c + h); raised(() => rr(a - w * .9, c - h * .86, 1.8 * w, 1.72 * h, r * .84), red ? k.acc : '#2A2E33', red ? k.acc2 : '#0F1113', c - h, c + h); const q = Math.min(r * .4, 20); x.lineWidth = q * .24; x.lineCap = 'round'; x.strokeStyle = '#EEF1F4'; x.beginPath(); x.arc(a, c, q, -Math.PI / 2 + .6, Math.PI * 1.5 - .6); x.stroke(); x.beginPath(); x.moveTo(a, c - q * 1.15); x.lineTo(a, c - q * .1); x.stroke(); }
    if (t === 'hk'){ disc(a, c, 25, 'rgba(0,0,0,.5)'); disc(a, c, 22, rad(a - 6, c - 8, 1, 26, '#FFFFFF', '#A5ACB3', '#4A5057')); rr(a - 17, c - 5, 34, 10, 5); x.fillStyle = '#23272B'; x.fill(); }
    if (t === 'sp'){ const [, , , w, h] = b, n = Math.max(1, Math.round(h / 15)), m = Math.round(w / 15); x.fillStyle = 'rgba(0,0,0,.6)'; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++){ const u = (j - (m - 1) / 2) * 15 + (i % 2 ? 3.5 : -3.5), q = (i - (n - 1) / 2) * 14; if (n > 3 && Math.hypot(u / w, q / h) > .52) continue; x.beginPath(); x.arc(a + u, c + q, 3.6, 0, 7); x.fill(); } } }
  /* slots of the trims, collars of the switches and of the knobs */
  for (const [n, q] of Object.entries(L.trims)) for (const [a, c] of n === 'nub' ? q : [q]){ if (n === 'nub'){ disc(a, c, 24, 'rgba(0,0,0,.6)'); x.lineWidth = 2; x.strokeStyle = 'rgba(255,255,255,.25)'; x.stroke(); } else { const v2 = /v|t/.test(n), w = v2 ? 30 : 58, h = v2 ? 58 : 30; rr(a - w / 2, c - h / 2, w, h, 12); x.fillStyle = 'rgba(0,0,0,.72)'; x.fill(); x.lineWidth = 1.5; x.strokeStyle = lin(c - h / 2, c + h / 2, 'rgba(0,0,0,.6)', 'rgba(255,255,255,.3)'); x.stroke(); } }
  for (const [a, c] of Object.values(L.sw || {})){ disc(a, c, 35, 'rgba(0,0,0,.42)'); disc(a, c, 30, lin(c - 30, c + 30, k.acc, k.acc2)); x.lineWidth = 2; x.strokeStyle = 'rgba(255,255,255,.35)'; x.stroke(); disc(a, c, 20, lin(c - 20, c + 20, '#F2F4F6', '#7F878F')); disc(a, c, 13, '#15181B'); }
  for (const [a, c] of Object.values(L.sh || {})){ disc(a, c, 22, lin(c - 22, c + 22, k.acc, k.acc2)); disc(a, c, 13, lin(c - 13, c + 13, '#E3E7EA', '#6B737B')); }
  for (const [a, c, r] of Object.values(L.pots || {})){ disc(a, c, r * 1.3, 'rgba(0,0,0,.45)'); disc(a, c, r * 1.16, lin(c - r, c + r, '#17191C', '#3B4046')); }
  for (const [a, c] of Object.values(L.rear || {})){ rr(a - 24, c - 30, 48, 60, 14); x.fillStyle = lin(c - 30, c + 30, '#4A5057', '#1B1E22'); x.fill(); }
  /* numbers of the keys */
  L.keys.forEach(([a, c], i) => { const up = L.ks[1] < 20 && !near; if (up && !(L.kv || []).includes(i)) word(String(i + 1), a, c - L.ks[1] - 13, 19, L.ink || k.ink); });
  /* glass: a wide light across the screen */
  return v;
}

/* ---------- what moves: SVG, in the same units ---------- */
const DEFS = '<defs><linearGradient id="raM" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#6F777F"/><stop offset=".3" stop-color="#FBFCFD"/><stop offset=".62" stop-color="#B9C0C7"/><stop offset="1" stop-color="#5B636B"/></linearGradient><radialGradient id="raT" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#C5CBD1"/><stop offset="1" stop-color="#5F676F"/></radialGradient><linearGradient id="raB" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5B626A"/><stop offset="1" stop-color="#16191C"/></linearGradient><linearGradient id="raA" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F0525C"/><stop offset="1" stop-color="#8E1119"/></linearGradient></defs>';
const n1 = (v) => (+v).toFixed(1);
/* a lever seen from the front: away from the pilot (up), towards him (middle), down. f: 0 to 1 (0 up) */
function lever(x, y, f, a){
  const up = 1 - 2 * f, len = up * 58, w0 = 8, w1 = 13 + 5 * (1 - Math.abs(up)), sl = (a || 0) * (Math.abs(up) + .25), ex = x + sl * .5, ey = y - len; if (Math.abs(up) < .2) return '<ellipse cx="' + n1(x + 3) + '" cy="' + n1(y + 7) + '" rx="19" ry="17" fill="#000" opacity=".4"/><circle cx="' + x + '" cy="' + y + '" r="17" fill="url(#raT)" stroke="#3B4249" stroke-width="1.5"/><circle cx="' + x + '" cy="' + y + '" r="9" fill="none" stroke="#7F878F" stroke-width="2"/>';
  const g = up > 0 ? 1 : -1, p = 'M' + n1(x - w0) + ' ' + y + 'L' + n1(ex - w1) + ' ' + n1(ey) + 'Q' + n1(ex) + ' ' + n1(ey - g * 10) + ' ' + n1(ex + w1) + ' ' + n1(ey) + 'L' + n1(x + w0) + ' ' + y + 'Z';
  return '<path d="' + p + '" transform="translate(6 8)" fill="#000" opacity=".38"/><path d="' + p + '" fill="url(#raM)" stroke="#3B4249" stroke-width="1.5"/>';
}
/* a lever on the shoulder: it stands out of the case; leaning back, upright, leaning forward */
function shoulder(x, y, f, dir){ const len = 60 - 22 * f, a = dir * (14 + 10 * f), ex = x + a, ey = y - len, p = 'M' + (x - 7) + ' ' + y + 'L' + n1(ex - 11) + ' ' + n1(ey) + 'Q' + n1(ex) + ' ' + n1(ey - 9) + ' ' + n1(ex + 11) + ' ' + n1(ey) + 'L' + (x + 7) + ' ' + y + 'Z'; return '<path d="' + p + '" transform="translate(4 5)" fill="#000" opacity=".3"/><path d="' + p + '" fill="url(#raM)" stroke="#3B4249" stroke-width="1.5"/>'; }
function knob(x, y, r, v, red){ const a = v * 2.35; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + (red ? 'raA' : 'raB') + ')" stroke="#0B0D0F" stroke-width="2"/><circle cx="' + x + '" cy="' + y + '" r="' + n1(r * .9) + '" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-dasharray="2.2 4.6"/><path d="M' + n1(x + r * .3 * Math.sin(a)) + ' ' + n1(y - r * .3 * Math.cos(a)) + 'L' + n1(x + r * .82 * Math.sin(a)) + ' ' + n1(y - r * .82 * Math.cos(a)) + '" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'; }
const slide = (x, y, v, w, h) => '<rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + w / 2 + '" fill="#0B0D0F" stroke="#7F878F" stroke-opacity=".5" stroke-width="1.5"/><rect x="' + (x - w * .7) + '" y="' + n1(y - v * (h / 2 - 12) - 9) + '" width="' + w * 1.4 + '" height="18" rx="6" fill="url(#raT)" stroke="#3B4249"/>';
/* a trim: the side pressed sinks */
function trim(x, y, vert, side){ const w = vert ? 20 : 46, h = vert ? 46 : 20, d = side * 5; return '<rect x="' + (x - w / 2 + (vert ? 0 : d)) + '" y="' + (y - h / 2 - (vert ? d : 0)) + '" width="' + w + '" height="' + h + '" rx="7" fill="url(#raB)" stroke="#0B0D0F"/>' + [-1, 0, 1].map(i => vert ? '<path d="M' + (x - 7) + ' ' + (y + i * 6 - d) + 'h14" stroke="#9AA3AC" stroke-width="2"/>' : '<path d="M' + (x + i * 6 + d) + ' ' + (y - 7) + 'v14" stroke="#9AA3AC" stroke-width="2"/>').join(''); }
const nub = (x, y, dx, dy) => '<circle cx="' + (x + dx * 6) + '" cy="' + (y - dy * 6) + '" r="16" fill="url(#raT)" stroke="#3B4249" stroke-width="1.5"/>';
function key(x, y, w, h, c, round, fork, side){
  const d = fork ? (side < 0 ? 'M' + (x - w) + ' ' + (y - 4) + 'h' + w * .9 + 'l' + w * .9 + ' ' + (-h + 4) + 'v' + h * .8 + 'l' + -w * .5 + ' ' + h * .2 + 'l' + w * .5 + ' ' + h * .2 + 'v' + h * .8 + 'l' + -w * .9 + ' ' + (-h + 4) + 'h' + -w * .9 + 'z' : 'M' + (x + w) + ' ' + (y - 4) + 'h' + -w * .9 + 'l' + -w * .9 + ' ' + (-h + 4) + 'v' + h * .8 + 'l' + w * .5 + ' ' + h * .2 + 'l' + -w * .5 + ' ' + h * .2 + 'v' + h * .8 + 'l' + w * .9 + ' ' + (-h + 4) + 'h' + w * .9 + 'z') : '';
  const s = (e, m) => fork ? '<path d="' + d + '" ' + e + '/>' : '<rect x="' + (x - w - m) + '" y="' + (y - h - m) + '" width="' + 2 * (w + m) + '" height="' + 2 * (h + m) + '" rx="' + (round ? w + m : Math.min(w, h) + m) + '" ' + e + '/>';
  return s('fill="#000" opacity=".55"', 5) + (c ? s('fill="' + c + '" opacity=".45"', 9) : '') + s('fill="' + (c || '#D5DADF') + '" stroke="#23272B" stroke-width="2"', 0) + '<ellipse cx="' + x + '" cy="' + (y - h * .35) + '" rx="' + w * .55 + '" ry="' + h * .3 + '" fill="#fff" opacity=".45"/>';
}
/* the picture on the glass: the proportions of the real screen (w × h points), the same margin left and right, above and below */
function lcd(id, w, h){ const L = LAY[id], [x, y, W, H] = L.scr, m = L.lcd ? [L.lcd[2], L.lcd[3]] : [W - 6, H - 6], k = Math.min(m[0] / w, m[1] / h); return [x + (W - w * k) / 2, y + (H - h * k) / 2, w * k, h * k]; }
/* the place of each control of the model on this radio: {x, y, kind, …}; those the radio does not have are lined up under it.
   own: the model comes from this very radio. Otherwise a pot goes to the one that has the same printed name: S2 is P2 here, P3 there.
   ext: the switches and pots of this radio that the model does not know, drawn all the same */
function place(id, ctls, stickMode, TRIMPOS, own){
  const L = LAY[id], out = new Map(), odd = [], used = new Set(), H = hw(id); const P = (c, k, q, o) => out.set(c.id, Object.assign({kind:k, x:q[0], y:q[1], r:q[2]}, o));
  const spot = (z) => { for (const [k, l] of [['sw', L.sw], ['sh', L.sh], ['btn', L.btn], ['sl', L.sl], ['pot', L.pots], ['rear', L.rear]]) if (l && l[z.id]) return [k, l[z.id]]; return z.t === '6' && L.six ? ['six', [(L.six[2][0] + L.six[3][0]) / 2, L.six[0][1]], {pts:L.six}] : null; };
  const pot = (t) => t === 'p' || t === '6', real = (c) => { const by = H.find(z => z.id === c.id && pot(z.t) === pot(c.t) && (!pot(c.t) || own || z.t === c.t)); if (own || !pot(c.t)) return by; return H.find(z => z.t === c.t && z.name === c.name) || (by && !ctls.some(o => o !== c && pot(o.t) && o.name === by.name) ? by : null); };
  for (const c of ctls){ if (c.unit) continue;
    if (c.trim !== undefined){ const ti = c.trim, T = L.trims, at = ti > 3 ? (ti === 4 ? 't5' : 't6') : ['lh', 'lv', 'rv', 'rh'][TRIMPOS(ti)], d = c.side ? 1 : -1; if (T.nub && ti < 4){ const q = T.nub[/^l/.test(at) ? 0 : 1], v = /v$/.test(at); P(c, 'nub', q, {vert:v, side:d, at}); } else if (T[at]) P(c, 'trim', T[at], {vert:!/h$/.test(at), side:d, at}); else odd.push(c); continue; }
    { const m = /^SW(\d)$/.exec(c.id); if (m && L.keys[+m[1] - 1]){ P(c, 'key', L.keys[+m[1] - 1], {i:+m[1] - 1}); continue; } }   /* the six keys, on a radio set without EdgeTX Switcher */
    const z = real(c), q = z && !used.has(z.id) ? spot(z) : null; if (q){ used.add(z.id); P(c, q[0], q[1], q[2]); } else odd.push(c); }
  odd.forEach((c, i) => P(c, c.t === 'p' || c.t === '6' ? 'pot' : 'sw', [Math.max(60, 500 + (i - (odd.length - 1) / 2) * Math.min(110, 900 / odd.length)), L.h + 66, 30], {odd:true}));
  const ext = H.filter(z => !used.has(z.id)).map(z => { const q = spot(z); return q && z.t !== '6' ? Object.assign({id:'x:' + z.id, name:z.name, t:z.t, kind:q[0], x:q[1][0], y:q[1][1], r:q[1][2]}, q[2]) : null; }).filter(Boolean); for (const [k, n] of [['t5', 'T5'], ['t6', 'T6']]) if (L.trims[k] && ![...out.values()].some(q => q.kind === 'trim' && q.at === k)) ext.push({id:'x:' + n, name:n, t:'m', kind:'trim', x:L.trims[k][0], y:L.trims[k][1], vert:true, trim:[{id:'x:' + n, name:n}]}); return {at:out, odd:odd.length, ext};
}
return {LAY, LOOK, hw, lcd, view, paint, DEFS, lever, shoulder, knob, slide, trim, nub, key, place};
})();
if (typeof module !== 'undefined') module.exports = RADIOART;
