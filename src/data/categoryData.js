import earthquakeImg from "../assets/images/地震.png";
import earthquakeImg1 from "../assets/images/地震１.jpeg";
import earthquakeImg2 from "../assets/images/地震画像.jpeg";
import earthquakeImg6 from "../assets/images/地震避難.jpg";
import earthquakeImg3 from "../assets/images/地震3.png";
import earthquakeImg4 from "../assets/images/地震４.png";
import earthquakeImg5 from "../assets/images/地震2.jpg";

import tsunamiImg from "../assets/images/津波.png";
import tsunamiImg0 from "../assets/images/津波画像.avif";
import tsunamiImg1 from "../assets/images/津波１.png";
import tsunamiImg2 from "../assets/images/津波２.jpg";
import tsunamiImg3 from "../assets/images/津波避難1.jpg";
import tsunamiImg4 from "../assets/images/津波４.png";
import tsunamiImg5 from "../assets/images/津波５.png";

import typhoonImg from "../assets/images/台風.png";
import typhoonImg0 from "../assets/images/台風画像.webp";
import typhoonImg1 from "../assets/images/台風５.jpeg";
import typhoonImg2 from "../assets/images/非常品準備.jpg";
import typhoonImg3 from "../assets/images/台風７.jpeg";
import typhoonImg4 from "../assets/images/台風対策.png";
import typhoonImg5 from "../assets/images/台風４.jpg";

import floodImg from "../assets/images/洪水.png";
import floodImg1 from "../assets/images/洪水画像.jpg";
import floodImg2 from "../assets/images/洪水１.jpeg";
import floodImg3 from "../assets/images/洪水２.jpeg";
import floodImg4 from "../assets/images/対策２.jpeg";
import floodImg5 from "../assets/images/洪水４.png";


import landslideImg from "../assets/images/土砂災害.png";
import landslideImg1 from "../assets/images/土砂災害画像.png";
import landslideImg2 from "../assets/images/土砂災害１.jpg";
import landslideImg3 from "../assets/images/土砂災害避難１.jpeg";
import landslideImg4 from "../assets/images/土砂災害対策.svg";
import landslideImg5 from "../assets/images/土砂災害４.gif";

import volcanoImg from "../assets/images/火山.png";
import volcanoImg1 from "../assets/images/火山噴火画像.jpg";
import volcanoImg2 from "../assets/images/火山噴火１.jpg";
import volcanoImg3 from "../assets/images/火山噴火２.jpg";
import volcanoImg4 from "../assets/images/火山噴火３.png";
import volcanoImg5 from "../assets/images/火山噴火４.jpg";

import fireImg from "../assets/images/火災.png";
import fireImg1 from "../assets/images/火災画像.jpg";
import fireImg2 from "../assets/images/火事８.jpg";
import fireImg3 from "../assets/images/火事２.png";
import fireImg4 from "../assets/images/火事５.jpeg";
import fireImg5 from "../assets/images/火事７.png";


import snowImg from "../assets/images/豪雪.png";
import snowImg1 from "../assets/images/豪雪画像.png";
import snowImg2 from "../assets/images/豪雪１.jpeg";
import snowImg3 from "../assets/images/豪雪２.jpeg";
import snowImg4 from "../assets/images/豪雪３.jpg";
import snowImg5 from "../assets/images/豪雪４.jpeg";

import heatstrokeImg from "../assets/images/熱中症.png";
import heatstrokeImg1 from "../assets/images/熱中症画像.png";
import heatstrokeImg2 from "../assets/images/熱中症１.png";
import heatstrokeImg3 from "../assets/images/熱中症２.png";
import heatstrokeImg4 from "../assets/images/熱中症３.jpeg";
import heatstrokeImg5 from "../assets/images/熱中症３.jpg";

const categoryData = {
  earthquake: {
    img: earthquakeImg,
    imgTop1: earthquakeImg2,
    imgTop2: earthquakeImg1,
    img1: earthquakeImg3,
    img2: earthquakeImg4,
    img3: earthquakeImg5,
    img4: earthquakeImg6,
    color: "bg-red-100",
    jp: {
      name: "地震",
      desc: "地面が激しく揺れる自然災害です。",
      knowledge:
        "地震は地球のプレートが動くことで発生します。建物の倒壊や火災、津波などの二次災害を引き起こすことがあります。",
      tips: [
        "机やテーブルの下に隠れて、頭と首を守る",
        "揺れが収まるまで慌てて外に出ない",
        "ガラスや棚、落下物から離れる",
        "出口を確保し、避難経路を事前に確認しておく",
        "エレベーターは絶対に使わず、階段を利用する",
        "火を使っている場合は、可能ならすぐに消す",
        "スマートフォンやラジオで正確な情報を確認する",
        "津波の恐れがある地域では、すぐに高台へ避難する",
        "余震に注意し、倒壊の危険がある建物には近づかない",
        "停電時に備えて懐中電灯や非常用品を準備しておく",
        "割れたガラスの上を歩かない（靴を履く）",
        "デマ情報を信じず、公的機関の情報を確認する"
      ],
    },
    en: {
      name: "Earthquake",
      desc: "A natural disaster where the ground shakes violently.",
      knowledge:
        "Earthquakes happen due to tectonic plate movement and can cause building collapse, fires, and tsunamis.",
      tips: [
        "Take cover under sturdy furniture and protect your head and neck",
        "Do not rush outside while the ground is shaking",
        "Stay away from windows, shelves, and falling objects",
        "Secure exits and know evacuation routes in advance",
        "Never use elevators; use stairs instead",
        "If safe, turn off fire or gas sources immediately",
        "Follow reliable information from official sources",
        "If you are near the coast, evacuate to higher ground immediately",
        "Be cautious of aftershocks and unstable buildings",
        "Prepare emergency supplies such as flashlight, water, and food",
        "Wear shoes to avoid stepping on broken glass",
        "Do not spread or believe rumors; confirm information from authorities"
      ],
    },
  },

  tsunami: {
    img: tsunamiImg,
    imgTop1: tsunamiImg0,
    imgTop2: tsunamiImg5,
    img1: tsunamiImg1,
    img2: tsunamiImg2,
    img3: tsunamiImg4,
    img4: tsunamiImg3,
    color: "bg-blue-100",
    jp: {
      name: "津波",
      desc: "巨大な波が陸地に押し寄せる災害です。",
      knowledge:
        "海底地震などで発生し、第一波より後の波の方が大きい場合もあります。",
      tips: [
        "強い揺れを感じたら、すぐに高い場所へ避難する",
        "海の様子を見に行かない（非常に危険）",
        "津波警報・注意報に必ず従う",
        "警報が解除されるまで海岸や川の近くに戻らない",
        "夜間や雨天時でも迷わず避難する",
        "徒歩で避難し、車は渋滞の原因になるため使わない",
        "避難場所と経路を事前に確認しておく",
        "家族や周囲の人に声をかけて一緒に避難する",
        "川沿いや低地には近づかない",
        "高台がない場合は、できるだけ高い建物の上階へ避難する",
        "津波は何度も来る可能性があることを忘れない",
        "正確な情報はテレビ・ラジオ・公式アプリで確認する"
      ],
    },
    en: {
      name: "Tsunami",
      desc: "Large waves that flood coastal areas.",
      knowledge:
        "Tsunamis can be triggered by underwater earthquakes, and later waves may be stronger than the first.",
      tips: [
        "Evacuate to higher ground immediately after strong shaking",
        "Never go to the shore to watch the waves",
        "Always follow tsunami warnings and alerts",
        "Do not return until authorities declare it safe",
        "Evacuate even at night or in bad weather",
        "Evacuate on foot; avoid using cars to prevent traffic jams",
        "Know evacuation routes and shelters in advance",
        "Warn others and evacuate together if possible",
        "Stay away from rivers and low-lying areas",
        "If no hills are nearby, go to the upper floors of sturdy buildings",
        "Remember that multiple waves may occur",
        "Get accurate updates from official sources"
      ],
    },
  },

  typhoon: {
    img: typhoonImg,
    imgTop1: typhoonImg0,
    imgTop2: typhoonImg5,
    img1: typhoonImg2,
    img2: typhoonImg3,
    img3: typhoonImg4,
    img4: typhoonImg1,
    color: "bg-green-100",
    jp: {
      name: "台風",
      desc: "強風と大雨をもたらす嵐です。",
      knowledge:
        "洪水、土砂災害、停電、交通機関の乱れなどを引き起こします。",
      tips: [
        "不要不急の外出は控える",
        "窓や雨戸をしっかり閉め、割れ物を片付ける",
        "ベランダや庭の物を室内に入れる",
        "非常用品（食料・水・懐中電灯など）を準備する",
        "スマートフォンやモバイルバッテリーを充電しておく",
        "川や用水路、海には近づかない",
        "低地や浸水しやすい場所から早めに避難する",
        "停電に備えて照明やラジオを準備する",
        "風が強いときはドアや窓を無理に開けない",
        "避難指示が出たら速やかに従う",
        "エレベーターではなく階段を使う",
        "屋外での作業や移動は絶対に避ける"
      ],
    },
    en: {
      name: "Typhoon",
      desc: "A storm with strong winds and heavy rain.",
      knowledge:
        "Typhoons can cause floods, landslides, power outages, and transportation disruption.",
      tips: [
        "Avoid unnecessary outings",
        "Secure windows, shutters, and remove breakable items",
        "Bring balcony and garden items indoors",
        "Prepare emergency supplies (food, water, flashlight)",
        "Charge phones and power banks in advance",
        "Stay away from rivers, canals, and the sea",
        "Evacuate early from low-lying or flood-prone areas",
        "Prepare lights and radios in case of power outages",
        "Do not force open doors or windows during strong winds",
        "Follow evacuation orders immediately",
        "Use stairs instead of elevators",
        "Avoid all outdoor activities during the storm"
      ],
    },
  },

  flood: {
    img: floodImg,
    imgTop1: floodImg1,
    imgTop2: floodImg2,
    img1: floodImg2,
    img2: floodImg3,
    img3: floodImg4,
    img4: floodImg5,
    color: "bg-sky-100",
    jp: {
      name: "洪水",
      desc: "川の氾濫や大雨による水害です。",
      knowledge:
        "低地や川の近くでは急激に水位が上昇することがあります。",
      tips: [
        "早めに高い場所や避難所へ移動する",
        "地下室や低地に近づかない",
        "増水した川や用水路には絶対に近づかない",
        "車で冠水した道路を走らない（エンジン停止の危険）",
        "夜間や雨の中でも避難をためらわない",
        "停電に備えて懐中電灯を準備する",
        "避難時は長靴ではなく運動靴を履く",
        "浸水した建物には許可が出るまで入らない",
        "水道水が安全かどうか確認してから使用する",
        "流された電線や壊れた設備に近づかない",
        "家族や近所の人と声をかけ合って避難する",
        "正確な情報は公式発表を確認する"
      ],
    },
    en: {
      name: "Flood",
      desc: "Water overflow from rivers or heavy rain.",
      knowledge:
        "Water levels can rise rapidly, especially in low-lying or riverside areas.",
      tips: [
        "Evacuate early to higher ground or shelters",
        "Avoid basements and low-lying areas",
        "Stay away from swollen rivers and canals",
        "Never drive through flooded roads",
        "Do not hesitate to evacuate at night or in heavy rain",
        "Prepare flashlights in case of power outages",
        "Wear sturdy shoes instead of boots when evacuating",
        "Do not enter flooded buildings until cleared safe",
        "Confirm water safety before using tap water",
        "Stay away from fallen power lines and damaged facilities",
        "Evacuate together with family and neighbors",
        "Follow official information and warnings"
      ],
    },
  },

  fire: {
    img: fireImg,
    imgTop1: fireImg1,
    imgTop2: fireImg2,
    img1: fireImg2,
    img2: fireImg3,
    img3: fireImg4,
    img4: fireImg5,
    color: "bg-red-200",
    jp: {
      name: "火災",
      desc: "火が広がる災害です。",
      knowledge:
        "炎よりも煙の方が命に危険で、一酸化炭素中毒の恐れがあります。",
      tips: [
        "煙を吸わないよう低い姿勢で避難する",
        "エレベーターは使わず、階段を使う",
        "出口や非常階段の場所を事前に確認しておく",
        "火災報知器の音がしたらすぐに行動する",
        "ドアを開ける前に熱を感じるか確認する",
        "濡れたタオルなどで口と鼻を覆う",
        "服に火がついた場合は走らず、転がって消す",
        "避難後は絶対に建物に戻らない",
        "119番通報を速やかに行う",
        "消火が可能な初期火災のみ消火器を使用する",
        "煙が充満している場所には入らない",
        "避難場所で安否確認を行う"
      ],
    },
    en: {
      name: "Fire",
      desc: "Uncontrolled fire disaster.",
      knowledge:
        "Smoke is often more dangerous than flames due to carbon monoxide poisoning.",
      tips: [
        "Stay low to avoid inhaling smoke",
        "Never use elevators; use stairs",
        "Know emergency exits and stairwells in advance",
        "Act immediately when fire alarms sound",
        "Check doors for heat before opening",
        "Cover your mouth and nose with a wet cloth",
        "If clothes catch fire, stop, drop, and roll",
        "Never return to the building after evacuating",
        "Call emergency services immediately",
        "Use fire extinguishers only for small, early fires",
        "Do not enter smoke-filled areas",
        "Check in at evacuation points for safety confirmation"
      ],
    },
  },

  snow: {
    img: snowImg,
    imgTop1: snowImg1,
    imgTop2: snowImg,
    img1: snowImg2,
    img2: snowImg3,
    img3: snowImg4,
    img4: snowImg5,
    color: "bg-cyan-100",
    jp: {
      name: "豪雪",
      desc: "大量の雪が降る災害です。",
      knowledge:
        "交通障害や屋根の崩壊、停電、凍結による事故が発生します。",
      tips: [
        "不要不急の外出を控える",
        "屋根の雪下ろしは必ず複数人で行う",
        "滑りにくい靴を履く",
        "暖房器具を使用する際は換気を行う",
        "雪道では急ブレーキや急発進を避ける",
        "車にはスコップ・毛布・非常食を準備する",
        "電線や屋根から落ちる雪や氷に注意する",
        "除雪作業中は無理をしない",
        "凍結した道では小さな歩幅で歩く",
        "停電に備えて懐中電灯や予備電池を準備する",
        "水道管凍結防止の対策を行う",
        "大雪警報や注意報を必ず確認する"
      ],
    },
    en: {
      name: "Heavy Snow",
      desc: "Extreme snowfall.",
      knowledge:
        "Can cause traffic disruption, roof collapse, power outages, and freezing accidents.",
      tips: [
        "Avoid unnecessary outings",
        "Remove roof snow with others, never alone",
        "Wear non-slip shoes",
        "Ventilate when using heating devices",
        "Avoid sudden braking or acceleration on snowy roads",
        "Keep shovel, blankets, and emergency food in your car",
        "Watch for falling snow or ice from roofs and wires",
        "Do not overexert during snow removal",
        "Walk with small steps on icy roads",
        "Prepare flashlights and spare batteries for outages",
        "Prevent frozen pipes",
        "Check snowstorm warnings and alerts"
      ],
    },
  },

  landslide: {
    img: landslideImg,
    imgTop1: landslideImg1,
    imgTop2: landslideImg2,
    img1: landslideImg2,
    img2: landslideImg3,
    img3: landslideImg4,
    img4: landslideImg5,
    color: "bg-yellow-100",
    jp: {
      name: "土砂災害",
      desc: "土や岩が崩れ落ちる災害です。",
      knowledge:
        "大雨や地震の後に発生しやすく、突然起こることがあります。",
      tips: [
        "斜面や崖の近くを避ける",
        "大雨の後は特に警戒する",
        "避難勧告・指示が出たらすぐに避難する",
        "夜間でもためらわず避難する",
        "異常な音（ゴーッという音）や地割れに注意する",
        "土砂災害警戒区域を事前に確認しておく",
        "雨が続くときは外出を控える",
        "川の水が濁るなどの異変に注意する",
        "家族や近所の人と声をかけ合って避難する",
        "危険を感じたら自己判断でも避難する",
        "避難時はヘルメットや帽子を着用する",
        "正確な情報は自治体の発表を確認する"
      ],
    },
    en: {
      name: "Landslide",
      desc: "Collapse of soil or rocks.",
      knowledge:
        "Often occurs after heavy rain or earthquakes and can happen suddenly.",
      tips: [
        "Avoid steep slopes and cliff areas",
        "Be especially alert after heavy rain",
        "Evacuate immediately when advised or ordered",
        "Do not hesitate to evacuate even at night",
        "Watch for warning signs like rumbling sounds or ground cracks",
        "Check landslide hazard zones in advance",
        "Avoid going outside during prolonged rain",
        "Watch for changes in river water such as sudden muddiness",
        "Evacuate together with family and neighbors",
        "Evacuate on your own judgment if you sense danger",
        "Wear helmets or hats when evacuating",
        "Follow official announcements for accurate information"
      ],
    },
  },

  volcano: {
    img: volcanoImg,
    imgTop1: volcanoImg1,
    imgTop2: volcanoImg,
    img1: volcanoImg2,
    img2: volcanoImg3,
    img3: volcanoImg4,
    img4: volcanoImg5,
    color: "bg-orange-100",
    jp: {
      name: "火山噴火",
      desc: "火山が噴き出す災害です。",
      knowledge:
        "火山灰、有毒ガス、噴石、溶岩流などに注意が必要です。",
      tips: [
        "噴火警報・避難情報に必ず従う",
        "指定された避難所へ速やかに避難する",
        "外出時はマスクやゴーグルで目や口を守る",
        "火山灰が降っているときは屋内にとどまる",
        "換気口や窓を閉め、室内に灰が入らないようにする",
        "自動車の運転はできるだけ避ける",
        "火山灰が積もった屋根の重さに注意する",
        "有毒ガスの可能性がある場所には近づかない",
        "飲料水や食べ物を灰から守る",
        "正確な情報は気象庁や自治体から確認する",
        "火口付近や立入禁止区域には絶対に近づかない",
        "噴火が収まっても警戒を続ける"
      ],
    },
    en: {
      name: "Volcano",
      desc: "Eruption of ash, gas, or lava.",
      knowledge:
        "Volcanic ash, toxic gases, rocks, and lava flows can be extremely dangerous.",
      tips: [
        "Always follow eruption alerts and evacuation orders",
        "Evacuate promptly to designated shelters",
        "Wear masks and goggles to protect eyes and lungs",
        "Stay indoors when ash is falling",
        "Close windows and vents to keep ash outside",
        "Avoid driving as ash reduces visibility and damages vehicles",
        "Be cautious of roof collapse due to ash weight",
        "Avoid areas with possible toxic gas exposure",
        "Protect drinking water and food from ash",
        "Get accurate information from authorities",
        "Never approach craters or restricted zones",
        "Remain alert even after eruptions appear to stop"
      ],
    },
  },

  heatstroke: {
    img: heatstrokeImg,
    imgTop1: heatstrokeImg1,
    imgTop2: heatstrokeImg,
    img1: heatstrokeImg2,
    img2: heatstrokeImg3,
    img3: heatstrokeImg4,
    img4: heatstrokeImg5,
    color: "bg-rose-100",
    jp: {
      name: "熱中症",
      desc: "暑さで体調が悪くなる状態です。",
      knowledge:
        "高温多湿な環境や水分不足により発生し、重症化すると命に関わります。",
      tips: [
        "こまめに水分と塩分を補給する",
        "直射日光を避け、日陰や涼しい場所で休む",
        "帽子や日傘、通気性の良い服を着用する",
        "室内ではエアコンや扇風機を適切に使用する",
        "無理な運動や作業を避ける",
        "高齢者や子どもの体調に特に注意する",
        "体調が悪くなったらすぐに休み、涼しい場所へ移動する",
        "めまい・吐き気・頭痛などの症状があれば医療機関を受診する",
        "寝不足や食事不足のときは特に注意する",
        "アルコールの飲み過ぎに注意する",
        "暑さ指数（WBGT）を確認して行動する",
        "外出前に天気予報と気温を確認する"
      ],
    },
    en: {
      name: "Heatstroke",
      desc: "Overheating of the body.",
      knowledge:
        "Caused by high temperatures and dehydration, and can become life-threatening if severe.",
      tips: [
        "Drink water and replenish salt regularly",
        "Avoid direct sunlight and rest in cool places",
        "Wear hats, use umbrellas, and choose breathable clothing",
        "Use air conditioners or fans indoors",
        "Avoid intense exercise or work during heat",
        "Pay special attention to elderly people and children",
        "Rest immediately and move to a cool place if unwell",
        "Seek medical help if experiencing dizziness, nausea, or headache",
        "Be extra cautious when sleep-deprived or undernourished",
        "Limit alcohol consumption",
        "Check the heat index (WBGT) before activities",
        "Check weather forecasts and temperature before going out"
      ],
    },
  },
};

export default categoryData;
