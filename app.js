(function () {
  "use strict";

  const STOPS = [
    {
      id: "d0",
      day: "集合晚",
      date: "1/31 → 2/1",
      nights: 1,
      place: "海口 · 骑楼老街",
      routeNote: "D1 出发起点 + 顺路寄收快递车箱",
      urgent: false,
      hybridPick: "comfort",
      options: {
        budget: {
          label: "性价比",
          hotel: "海口Banana巴纳纳国际青旅（飞猪F3）",
          pricePerNight: 76,
          score: "4.9分 · 495评（飞猪F3）",
          tags: ["飞猪F3更省", "青旅×2床", "免费取消"],
          note: "飞猪 F3 仅 ¥38/床（携程 ¥45）；双床可选飞猪锦江之星 ¥101 或龙猫精灵(4.9分) ¥119"
        },
        comfort: {
          label: "舒适档",
          hotel: "海口骑楼老街骑遇精品酒店",
          pricePerNight: 125,
          score: "4.7分 · 773评（差评<2%）",
          tags: ["★ 评论已验", "2023装修", "距骑楼<100m", "免费取消"],
          note: "备注不临街房更安静；备选艺龙安云(解放西) ¥127"
        },
        luxury: {
          label: "豪华档",
          hotel: "v8plus欢致酒店（解放西骑楼老街店）",
          pricePerNight: 171,
          score: "4.6分 · 1,657评",
          tags: ["全屋智能", "4K电视", "免费取消"],
          note: "人均仅 ¥85.5，位置与硬件都很扎实"
        }
      }
    },
    {
      id: "d1",
      day: "D1",
      date: "2/1 → 2/2",
      nights: 1,
      place: "临高 · 县城中心",
      routeNote: "海口 → 临高角 97.9 km / 爬升 179 m · 吃烤乳猪方便",
      urgent: false,
      hybridPick: "budget",
      options: {
        budget: {
          label: "性价比",
          hotel: "吉胜商务酒店（临高汽车站店）",
          pricePerNight: 89,
          score: "4.7分 · 69评",
          tags: ["洗衣", "免费取消"],
          note: "人均 ¥44.5；或加 ¥8.5/人选临高椰利亚 4.8分(880评) ¥106"
        },
        comfort: {
          label: "舒适档",
          hotel: "温德森酒店（临高店）",
          pricePerNight: 162,
          score: "4.7分 · 1,255评",
          tags: ["AI客控", "零压双床", "免费取消"],
          note: "人均 ¥81，临高口碑大店；飞猪 F3 宜朵酒店 ¥149（比携程省 ¥8）、锦江之星 ¥159"
        },
        luxury: {
          label: "豪华档",
          hotel: "LEOUR HOTEL乐朵酒店（临高店）",
          pricePerNight: 228,
          score: "4.7分 · 280评",
          tags: ["65寸投屏", "冰箱", "记忆枕", "免费取消"],
          note: "人均 ¥114，原价 ¥458 折扣力度大"
        }
      }
    },
    {
      id: "d2",
      day: "D2",
      date: "2/2 → 2/3",
      nights: 1,
      place: "儋州 · 白马井镇",
      routeNote: "临高角 → 白马井 115.4 km · 次日 D3 140 km 起点",
      urgent: false,
      hybridPick: "budget",
      options: {
        budget: {
          label: "性价比",
          hotel: "儋州暖庭酒店（白马井店）",
          pricePerNight: 107,
          score: "4.6分 · 201评（仅1差评）",
          tags: ["★ 评论已验", "洗衣", "电梯+停车", "免费取消"],
          note: "西线性价比天花板！0压床品+隔音好，直接省掉 ¥76"
        },
        comfort: {
          label: "舒适档",
          hotel: "堡格丽酒店（白马井洋浦港店）",
          pricePerNight: 173,
          score: "4.6分 · 697评",
          tags: ["全屋智能", "干湿分离", "免费取消"],
          note: "人均 ¥86.5，距镇中心 780 m"
        },
        luxury: {
          label: "豪华档",
          hotel: "丽思顿国际酒店（白马井中心大道店）",
          pricePerNight: 257,
          score: "4.8分 · 552评",
          tags: ["AI客控", "Minibar", "免费取消"],
          note: "人均 ¥128.5，次日长途前可睡得很好"
        }
      }
    },
    {
      id: "d3",
      day: "D3",
      date: "2/3 → 2/4",
      nights: 1,
      place: "东方 · 八所城区",
      routeNote: "白马井 → 东方 140.0 km（全程最长）/ 爬升 326 m",
      urgent: false,
      hybridPick: "budget",
      options: {
        budget: {
          label: "性价比",
          hotel: "东方四季优品旅租（万达广场店）",
          pricePerNight: 120,
          score: "4.6分 · 44评",
          tags: ["洗衣", "近万达", "免费取消"],
          note: "人均 ¥60；更省可选东方好莱多旅租 4.8分 ¥104"
        },
        comfort: {
          label: "舒适档",
          hotel: "凯里亚德酒店（3.0东方环岛公路海景店 · 飞猪）",
          pricePerNight: 188,
          score: "4.8分 · 347评（近鱼鳞洲）",
          tags: ["飞猪更省¥47", "海景3.0连锁"],
          note: "飞猪仅 ¥188（旧报告 ¥235）；携程备选 W·非梵设计酒店(4.8分) ¥204"
        },
        luxury: {
          label: "豪华档",
          hotel: "东方奥雅国际酒店（高铁站文化广场店）",
          pricePerNight: 267,
          score: "4.6分 · 1,475评",
          tags: ["阳台观景", "智能客控", "免费取消"],
          note: "人均 ¥133.5，千评高口碑大酒店"
        }
      }
    },
    {
      id: "d4",
      day: "D4",
      date: "2/4 → 2/5",
      nights: 1,
      place: "乐东 · 黄流镇",
      routeNote: "东方 → 黄流 85.0 km（全程最平恢复日，吃黄流老鸭）",
      urgent: false,
      hybridPick: "budget",
      options: {
        budget: {
          label: "性价比",
          hotel: "乐东朵莱影院酒店（黄流车站店）",
          pricePerNight: 118,
          score: "4.7分 · 376评（仅4差评）",
          tags: ["★ 评论已验", "洗衣+烘干", "2023新店", "冰箱"],
          note: "黄流闭眼选！免费洗烘+亚朵床品；飞猪 F3 乐东栖曼智慧酒店(4.8分)仅 ¥110（比携程省 ¥33）"
        },
        comfort: {
          label: "舒适档",
          hotel: "乐东卡尔顿智选酒店（黄流店）",
          pricePerNight: 173,
          score: "4.6分 · 340评",
          tags: ["零压床垫", "冰箱", "中央空调", "免费取消"],
          note: "人均 ¥86.5；备选瑞轩智享 4.8分 ¥192"
        },
        luxury: {
          label: "豪华档",
          hotel: "乐东铂莱智能酒店（黄流车站店）",
          pricePerNight: 228,
          score: "4.7分 · 159评",
          tags: ["智能马桶", "三区分离", "免费取消"],
          note: "人均 ¥114，黄流镇内顶配"
        }
      }
    },
    {
      id: "d5",
      day: "D5–D7（3晚）",
      date: "2/5 → 2/8",
      nights: 3,
      place: "三亚 · 市中心 / 三亚湾",
      routeNote: "黄流 → 三亚 108.5 km · 除夕/初一/初二连住 3 晚休整+吃年夜饭",
      urgent: true,
      hybridPick: "comfort",
      options: {
        budget: {
          label: "性价比",
          hotel: "三亚雨树背包客青年旅舍（双床房）",
          pricePerNight: 152,
          score: "4.5分 · 38评（仅2差评）",
          tags: ["★ 评论已验", "青旅双床", "距第一市场518m", "洗衣", "免费取消"],
          note: "3晚 ¥456（人均 ¥76/晚）！有电梯+免费停车+晾衣；飞猪还有 7楼青旅(情人桥,5.0分111评) ¥92起、乐酷青旅(5.0分) ¥142起"
        },
        comfort: {
          label: "舒适档",
          hotel: "三亚南都商务酒店（港华市场市中心）",
          pricePerNight: 219,
          score: "4.7分 · 服务4.8（仅3差评）",
          tags: ["★ 评论已验", "市中心", "电梯+停车", "免费取消"],
          note: "3晚 ¥657（人均 ¥109.5/晚）；备选三亚赣湖 ¥203/晚(3晚¥609，带免费洗衣，避开516房)"
        },
        luxury: {
          label: "豪华档",
          hotel: "智悦呈祥酒店（海旅免税城店 · 同程）",
          pricePerNight: 290,
          score: "4.7分 · 95评",
          tags: ["智能客控", "免费停车"],
          note: "3晚 ¥870（人均 ¥145/晚），紧贴 ¥150 上限"
        }
      }
    },
    {
      id: "d8",
      day: "D8",
      date: "2/8 → 2/9",
      nights: 1,
      place: "陵水 · 县城海韵 / 汇丰广场",
      routeNote: "三亚 → 陵水 88.2 km（初三东线起程，次日翻牛岭）",
      urgent: true,
      hybridPick: "luxury",
      options: {
        budget: {
          label: "性价比",
          hotel: "泰隆宾馆（陵水汇丰广场店）",
          pricePerNight: 83,
          score: "4.2分 · 48评（仅1差评）",
          tags: ["★ 评论已验", "汇丰<100m", "⚠️老旧+蹲便"],
          note: "人均 ¥41.5；介意老旧建议加钱选陵水中强快捷 4.5分 ¥165"
        },
        comfort: {
          label: "舒适档",
          hotel: "如家派柏·云酒店（陵水海韵广场 · 飞猪）",
          pricePerNight: 162,
          score: "连锁品牌 · 距海韵广场 1.4 km",
          tags: ["飞猪直省¥56", "县城核心"],
          note: "飞猪 ¥162 vs 携程 ¥218！飞猪 F3 沙滩民宿(4.8分)也仅 ¥181（比携程省 ¥31）"
        },
        luxury: {
          label: "豪华档",
          hotel: "金沙湾酒店（汇丰广场店）",
          pricePerNight: 275,
          score: "4.5分 · 1,238评（差评2.6%）",
          tags: ["★ 评论已验", "2023装修", "楼下夜市", "免费停车"],
          note: "人均 ¥137.5，春节陵水县城最稳的高口碑大店"
        }
      }
    },
    {
      id: "d9",
      day: "D9",
      date: "2/9 → 2/10",
      nights: 1,
      place: "万宁 · 兴隆镇",
      routeNote: "陵水 → 日月湾 49.6 km/+367 m（翻牛岭）· 玩完顺路多骑 15–20 km 住兴隆省一半",
      urgent: false,
      hybridPick: "comfort",
      options: {
        budget: {
          label: "性价比",
          hotel: "万宁兴隆隆鑫商务酒店",
          pricePerNight: 131,
          score: "4.1分 · 42评",
          tags: ["距镇中心290m", "⚠️无免费取消"],
          note: "人均 ¥65.5；要免费取消选长丰聚贤庄 ¥135"
        },
        comfort: {
          label: "舒适档",
          hotel: "万宁福源楼旅馆（兴隆镇中心）",
          pricePerNight: 165,
          score: "4.4分 · 64评（卫生4.6）",
          tags: ["★ 评论已验", "热水给力", "免费取消", "⚠️蹲厕"],
          note: "人均 ¥82.5，备注非临街房；住万宁城区可选您好酒店 4.5分 ¥206"
        },
        luxury: {
          label: "豪华档",
          hotel: "万宁隆启酒店（兴隆旅游度假区店）",
          pricePerNight: 295,
          score: "4.1分 · 217评",
          tags: ["免费取消"],
          note: "人均 ¥147.5（注：若住万宁城区，您好酒店 ¥206 口碑更稳）"
        }
      }
    },
    {
      id: "d10",
      day: "D10",
      date: "2/10 → 2/11",
      nights: 1,
      place: "琼海 · 博鳌镇",
      routeNote: "日月湾/兴隆 → 博鳌 ~75–93 km · 玉带滩看日落",
      urgent: false,
      hybridPick: "budget",
      options: {
        budget: {
          label: "性价比",
          hotel: "琼海博鳌畔海栖岸民宿",
          pricePerNight: 101,
          score: "4.4分 · 163评",
          tags: ["近海的故事", "免费取消"],
          note: "人均 ¥50.5，步行 1.3 km 到博鳌镇中心；备选怡蓝湾 ¥115"
        },
        comfort: {
          label: "舒适档",
          hotel: "希岸美宿（博鳌店）",
          pricePerNight: 185,
          score: "4.5分 · 115评",
          tags: ["免费取消"],
          note: "人均 ¥92.5；备选半望海 4.5分 阳台双床 ¥211"
        },
        luxury: {
          label: "豪华档",
          hotel: "璟蓝湾大酒店（博鳌镇海的故事店）",
          pricePerNight: 266,
          score: "4.5分 · 68评",
          tags: ["智能客控", "手机投屏", "免费取消"],
          note: "人均 ¥133，位置核心"
        }
      }
    },
    {
      id: "d11",
      day: "D11",
      date: "2/11 → 2/12",
      nights: 1,
      place: "文昌 · 龙楼镇",
      routeNote: "博鳌 → 龙楼 97.4 km · 不绕文昌市区，次日 D12 冲 138 km 回海口",
      urgent: true,
      hybridPick: "luxury",
      options: {
        budget: {
          label: "性价比",
          hotel: "文昌飞天客栈（航天城店）",
          pricePerNight: 135,
          score: "4.2分 · 113评",
          tags: ["距中心840m", "免费取消"],
          note: "人均 ¥67.5，比国际版最低价 ¥270 直接腰斩！"
        },
        comfort: {
          label: "舒适档",
          hotel: "来野民宿（文昌龙楼店）",
          pricePerNight: 249,
          score: "4.8分 · 62评",
          tags: ["距中心830m", "免费取消"],
          note: "人均 ¥124.5，评分高且稳"
        },
        luxury: {
          label: "豪华档",
          hotel: "云栖山居民宿（文昌龙楼航天城店）",
          pricePerNight: 288,
          score: "4.8分 · 150评（仅1差评）",
          tags: ["★ 评论已验", "洗衣+专人烘干", "全屋智能", "极安静"],
          note: "全线口碑天花板！D12 冲 138 km 前最值得住好的一晚"
        }
      }
    },
    {
      id: "d12",
      day: "D12",
      date: "2/12 → 2/13",
      nights: 1,
      place: "海口 · 骑楼老街闭环",
      routeNote: "龙楼 → 海口 138.1 km 收尾闭环（次日早班机可改美兰机场）",
      urgent: false,
      hybridPick: "budget",
      options: {
        budget: {
          label: "性价比",
          hotel: "海口邂逅精品民宿（钟楼骑楼老街店）",
          pricePerNight: 75,
          score: "4.1分 · 225评",
          tags: ["距骑楼<100m", "免费取消"],
          note: "人均 ¥37.5；早班机可选美兰机场壹航假日 4.6分(接送机) ¥105"
        },
        comfort: {
          label: "舒适档",
          hotel: "锦江之星品尚（骑楼老街滨海大道店）",
          pricePerNight: 148,
          score: "4.6分 · 3,877评",
          tags: ["连锁标杆"],
          note: "人均 ¥74；备选良智汇品(解放西) ¥126（免费取消）"
        },
        luxury: {
          label: "豪华档",
          hotel: "爱丽智慧酒店（友谊商业广场骑楼老街店）",
          pricePerNight: 181,
          score: "4.6分 · 3,247评",
          tags: ["距骑楼230m", "免费取消"],
          note: "人均 ¥90.5，三千评高分收官"
        }
      }
    }
  ];

  const BLACKLIST = [
    {
      head: "三亚国顺旅租（旧报告 ¥163 / 国内 ¥130）",
      body: "位置巨坑！实测在海棠湾藤桥镇南田农贸市场（距凤凰机场 45.2 km、远离市区 30+ km），且春节差评直指床单黄印、无隔音、虫咬、图文差距大。"
    },
    {
      head: "三亚锦绣旅租·群众街汽车站店（¥135）",
      body: "虽在市中心，但 2026-01 差评实锤潮湿发霉、无浴巾仅破毛巾、空调噪音极大、床上有虫咬红斑，千万别连住 3 晚。"
    },
    {
      head: "三亚低分青旅（漫旅途 3.7分 / 喜富来 2.5分）",
      body: "漫旅途低价仅限女生 8 人间床位，喜富来评分 2.5 过低，直接绕开。"
    }
  ];

  const REDLIST = [
    {
      head: "文昌·云栖山居民宿（¥288，人均 ¥144）",
      body: "150 评仅 1 差评（0.67%），全项 4.9 分，免费洗衣房+专人帮忙烘干衣服+极安静，D12 冲 138 km 前最值的一晚。"
    },
    {
      head: "三亚·雨树背包客青旅（双床 ¥152/晚，人均 ¥76）",
      body: "距第一农贸市场仅 518 m！有电梯、免费停车、洗衣晾衣极方便，38 评仅 2 差评；设施略旧但干净，三亚性价比王者。"
    },
    {
      head: "三亚·南都商务（¥219） / 赣湖酒店（¥203）",
      body: "南都在港华市场市中心、卫生 4.7/服务 4.8（备注高层非临街）；赣湖 2023 装修带免费洗衣房，携程比同程 3 晚省 ¥252（备注前楼避开 516）。"
    },
    {
      head: "白马井·暖庭（¥107） & 黄流·朵莱（¥118）",
      body: "暖庭 201 评仅 1 差评（免费洗衣+电梯）；朵莱 2023 新店 376 评仅 4 差评（免费洗衣+烘干+冰箱+亚朵床品），西线神级性价比。"
    },
    {
      head: "陵水·金沙湾酒店（¥275） & 海口·骑遇（¥125）",
      body: "金沙湾 2023 装修、1,238 评、楼下夜市+免费停车；骑遇就在骑楼老街路口 <100 m、773 评差评 <2%（备注不临街）。"
    }
  ];

  const TIPS = [
    "今晚先锁 3 个春节最紧俏站（全选「免费取消」先占坑）：三亚 2/5–2/8（南都 / 赣湖 / 雨树青旅）、文昌龙楼 2/11（云栖山居 / 飞天客栈）、陵水 2/8（金沙湾 / 中强快捷）。",
    "下单前给前台打个电话确认两件事：① 公路车能否推进房间，或锁在有监控的室内大厅；② 海口 1/31 首晚酒店能否提前 3–5 天代收快递车箱。",
    "D9 日月湾住本湾春节双床 ¥468+，强烈建议白天玩完后沿 D10 路线顺路多骑 15–20 km 到兴隆镇住（¥131–165），房费腰斩还能给次日减负。",
    "三平台最优分工：飞猪 F3 在海口(巴纳纳¥38/锦江¥101)、临高(宜朵¥149)、东方(凯里亚德海景¥188)、黄流(栖曼¥110)、三亚(7楼青旅¥92起)、陵水(派柏云¥162)有明显低价；白马井/兴隆/博鳌/龙楼四镇以携程国内版库存最全、价格最稳。"
  ];

  const PRESETS = [
    { key: "hybrid", label: "混搭推荐" },
    { key: "budget", label: "性价比档" },
    { key: "comfort", label: "舒适档" },
    { key: "luxury", label: "豪华档" }
  ];

  let activePreset = "hybrid";
  const selections = {};

  function applyPreset(presetKey) {
    activePreset = presetKey;
    STOPS.forEach(function (stop) {
      selections[stop.id] = presetKey === "hybrid" ? stop.hybridPick : presetKey;
    });
    renderAll();
  }

  function updateSummary() {
    let totalRoom = 0;
    let totalNights = 0;
    STOPS.forEach(function (stop) {
      const tierKey = selections[stop.id];
      const opt = stop.options[tierKey];
      totalRoom += opt.pricePerNight * stop.nights;
      totalNights += stop.nights;
    });
    const totalPP = totalRoom / 2;
    const avgPP = totalPP / totalNights;

    const totalPPEl = document.getElementById("total-pp");
    const avgPPEl = document.getElementById("avg-pp");
    const totalRoomEl = document.getElementById("total-room");

    totalPPEl.textContent = "¥" + (Number.isInteger(totalPP) ? totalPP.toLocaleString("zh-CN") : totalPP.toFixed(1));
    avgPPEl.textContent = "¥" + avgPP.toFixed(1);
    totalRoomEl.textContent = "¥" + totalRoom.toLocaleString("zh-CN");
  }

  function renderPresets() {
    const group = document.getElementById("preset-group");
    group.replaceChildren();
    PRESETS.forEach(function (preset) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "preset-btn" + (activePreset === preset.key ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", activePreset === preset.key ? "true" : "false");
      btn.textContent = preset.label;
      btn.addEventListener("click", function () {
        applyPreset(preset.key);
      });
      group.appendChild(btn);
    });
  }

  function renderStops() {
    const container = document.getElementById("stops-list");
    container.replaceChildren();

    STOPS.forEach(function (stop) {
      const card = document.createElement("article");
      card.className = "stop-card";

      const header = document.createElement("div");
      header.className = "stop-header";

      const titleRow = document.createElement("div");
      titleRow.className = "stop-title-row";

      const dayBadge = document.createElement("span");
      dayBadge.className = "day-badge";
      dayBadge.textContent = stop.day;

      const place = document.createElement("h3");
      place.className = "stop-place";
      place.textContent = stop.place;

      titleRow.appendChild(dayBadge);
      titleRow.appendChild(place);

      if (stop.urgent) {
        const urgent = document.createElement("span");
        urgent.className = "urgent-tag";
        urgent.textContent = "🔥 春节紧俏 · 优先锁";
        titleRow.appendChild(urgent);
      }

      const dateEl = document.createElement("span");
      dateEl.className = "stop-date";
      dateEl.textContent = stop.date;

      header.appendChild(titleRow);
      header.appendChild(dateEl);

      const routeNote = document.createElement("p");
      routeNote.className = "stop-route-note";
      routeNote.textContent = stop.routeNote;

      const grid = document.createElement("div");
      grid.className = "tier-grid";

      ["budget", "comfort", "luxury"].forEach(function (tierKey) {
        const opt = stop.options[tierKey];
        const isSelected = selections[stop.id] === tierKey;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tier-option" + (isSelected ? " selected" : "");
        btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
        btn.addEventListener("click", function () {
          activePreset = "custom";
          selections[stop.id] = tierKey;
          renderPresets();
          renderStops();
          updateSummary();
        });

        const top = document.createElement("div");
        top.className = "tier-top";

        const badge = document.createElement("span");
        badge.className = "tier-name tier-" + tierKey;
        badge.textContent = opt.label;

        const price = document.createElement("span");
        price.className = "tier-price";
        const ppNight = opt.pricePerNight / 2;
        price.textContent = "¥" + opt.pricePerNight + "/晚 · 人均¥" + (Number.isInteger(ppNight) ? ppNight : ppNight.toFixed(1));

        top.appendChild(badge);
        top.appendChild(price);

        const hName = document.createElement("div");
        hName.className = "hotel-name";
        hName.textContent = opt.hotel;

        const hMeta = document.createElement("div");
        hMeta.className = "hotel-meta";
        hMeta.textContent = opt.score;

        const tagsWrap = document.createElement("div");
        tagsWrap.className = "hotel-tags";
        opt.tags.forEach(function (t) {
          const span = document.createElement("span");
          let cls = "tag";
          if (t.indexOf("★") === 0) cls += " tag-star";
          else if (t.indexOf("洗衣") !== -1) cls += " tag-laundry";
          else if (t.indexOf("⚠️") === 0) cls += " tag-warn";
          span.className = cls;
          span.textContent = t;
          tagsWrap.appendChild(span);
        });

        const note = document.createElement("div");
        note.className = "hotel-note";
        note.textContent = opt.note;

        btn.appendChild(top);
        btn.appendChild(hName);
        btn.appendChild(hMeta);
        btn.appendChild(tagsWrap);
        btn.appendChild(note);
        grid.appendChild(btn);
      });

      card.appendChild(header);
      card.appendChild(routeNote);
      card.appendChild(grid);
      container.appendChild(card);
    });
  }

  function renderAuditList(targetId, items) {
    const ul = document.getElementById(targetId);
    ul.replaceChildren();
    items.forEach(function (item) {
      const li = document.createElement("li");
      li.className = "audit-item";

      const head = document.createElement("div");
      head.className = "audit-item-head";
      head.textContent = item.head;

      const body = document.createElement("div");
      body.className = "audit-item-body";
      body.textContent = item.body;

      li.appendChild(head);
      li.appendChild(body);
      ul.appendChild(li);
    });
  }

  function renderTips() {
    const wrap = document.getElementById("tips-list");
    wrap.replaceChildren();
    TIPS.forEach(function (tip, idx) {
      const row = document.createElement("div");
      row.className = "tip-row";

      const num = document.createElement("span");
      num.className = "tip-num";
      num.textContent = String(idx + 1);

      const text = document.createElement("span");
      text.textContent = tip;

      row.appendChild(num);
      row.appendChild(text);
      wrap.appendChild(row);
    });
  }

  function renderAll() {
    renderPresets();
    renderStops();
    updateSummary();
  }

  renderAuditList("blacklist", BLACKLIST);
  renderAuditList("redlist", REDLIST);
  renderTips();
  applyPreset("hybrid");
})();
