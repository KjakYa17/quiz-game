const advanced = [
  // 1. Earthquake
  {
    category: "Earthquake",
    questions: [
      {
        question_jp: "大地震で建物が倒壊した場合、屋内で安全に避難する最適な方法は？",
        question_en: "During a major earthquake when buildings collapse, what is the safest way to shelter indoors?",
        options_jp: ["頑丈な机の下や柱のそばに身を隠す", "窓際に立つ", "すぐに外に出る", "屋上に向かう"],
        options_en: ["Hide under a sturdy desk or near a pillar", "Stand by the window", "Go outside immediately", "Go to the roof"],
        answer: 0,
      },
      {
        question_jp: "地震後、余震や二次災害に備えるための正しい行動は？",
        question_en: "After an earthquake, what is the correct action to prepare for aftershocks and secondary disasters?",
        options_jp: ["避難経路の確認と安全な場所への移動", "家に留まる", "外で遊ぶ", "電化製品を使用する"],
        options_en: ["Check evacuation routes and move to a safe place", "Stay at home", "Play outside", "Use electrical appliances"],
        answer: 0,
      },
      {
        question_jp: "夜間に地震が発生した場合、最も安全な行動は？",
        question_en: "If an earthquake occurs at night, what is the safest action?",
        options_jp: ["すぐ外に出る", "電気をすべてつける", "ベッドの上で立つ", "枕で頭を守り、揺れが収まるまで身を低くする"],
        options_en: ["Go outside immediately", "Turn on all lights", "Stand on the bed", "Protect your head and stay low until shaking stops"],
        answer: 3,
      },
      {
        question_jp: "家具の転倒による負傷を防ぐための事前対策は？",
        question_en: "What is a preventive measure to avoid injury from falling furniture?",
        options_jp: ["家具を固定する", "家具を高く積む", "家具を窓際に置く", "何もしない"],
        options_en: ["Secure furniture", "Stack furniture higher", "Place furniture near windows", "Do nothing"],
        answer: 0,
      },
    ],
  },

  // 2. Tsunami
  {
    category: "Tsunami",
    questions: [
      {
        question_jp: "津波避難時、複数の高台がある場合、最適な避難行動は？",
        question_en: "During tsunami evacuation, if there are multiple high grounds, what is the optimal action?",
        options_jp: ["最も安全で距離の近い高台へ避難", "海に近い高台へ行く", "低い高台へ行く", "橋の上に避難"],
        options_en: ["Evacuate to the nearest safest high ground", "Go to high ground near sea", "Go to low high ground", "Evacuate on a bridge"],
        answer: 0,
      },
      {
        question_jp: "津波到達後、再び海に近づく前に確認すべきことは？",
        question_en: "After a tsunami arrives, what should you check before approaching the sea again?",
        options_jp: ["追加の津波や被害状況の情報", "写真撮影", "海水の温度", "友達の安否"],
        options_en: ["Information about secondary tsunamis or damages", "Take photos", "Sea temperature", "Friends' safety"],
        answer: 0,
      },
      {
        question_jp: "津波避難でエレベーターを使ってはいけない理由は？",
        question_en: "Why should you not use elevators during tsunami evacuation?",
        options_jp: ["混雑するから", "水没や停電の危険があるから", "遅いから", "面倒だから"],
        options_en: ["Because it's crowded", "Risk of flooding and power outage", "It's slow", "It's inconvenient"],
        answer: 1,
      },
      {
        question_jp: "津波警報が解除された後も注意が必要な理由は？",
        question_en: "Why should you remain cautious even after a tsunami warning is lifted?",
        options_jp: ["海がきれいだから", "観光客が多いから", "後続波や余震の可能性があるから", "疲れたから"],
        options_en: ["The sea is beautiful", "There are many tourists", "There may be follow-up waves or aftershocks", "You're tired"],
        answer: 2,
      },
    ],
  },

  // 3. Typhoon
  {
    category: "Typhoon",
    questions: [
      {
        question_jp: "強風で飛来物が多い状況での安全行動は？",
        question_en: "What is the safe action when there is flying debris during strong winds?",
        options_jp: ["頑丈な建物内に避難", "外で立つ", "車に乗る", "窓際に立つ"],
        options_en: ["Evacuate inside a sturdy building", "Stand outside", "Drive a car", "Stand near window"],
        answer: 0,
      },
      {
        question_jp: "台風で避難中に橋が危険な場合、最適な対応は？",
        question_en: "During typhoon evacuation, if a bridge is dangerous, what is the best response?",
        options_jp: ["安全な迂回ルートを使う", "そのまま渡る", "橋の下で待機", "川に飛び込む"],
        options_en: ["Use a safe detour", "Cross as is", "Wait under the bridge", "Jump into river"],
        answer: 0,
      },
      {
        question_jp: "台風前に窓ガラスの飛散を防ぐためにすべきことは？",
        question_en: "What should you do before a typhoon to prevent glass from shattering?",
        options_jp: ["窓を開ける", "カーテンを閉める", "窓にテープを貼る", "外に出る"],
        options_en: ["Open windows", "Close curtains", "Tape windows", "Go outside"],
        answer: 2,
      },
      {
        question_jp: "台風中に川の近くへ行くのが危険な理由は？",
        question_en: "Why is it dangerous to go near rivers during a typhoon?",
        options_jp: ["涼しいから", "魚が見えるから", "水位が急上昇するから", "静かだから"],
        options_en: ["It's cool", "You can see fish", "Water levels rise rapidly", "It's quiet"],
        answer: 2,
      },
    ],
  },

  // 4. Volcano
  {
    category: "Volcano",
    questions: [
      {
        question_jp: "火山噴火時、避難所に移動する際の最適な行動は？",
        question_en: "During a volcanic eruption, what is the best action when moving to a shelter?",
        options_jp: ["マスクやゴーグルで防護し、指示に従う", "裸で逃げる", "写真を撮る", "火口に近づく"],
        options_en: ["Protect with mask and goggles and follow instructions", "Escape naked", "Take photos", "Approach crater"],
        answer: 0,
      },
      {
        question_jp: "火山灰で視界が悪い場合、安全な移動方法は？",
        question_en: "When visibility is poor due to volcanic ash, what is a safe way to move?",
        options_jp: ["低い姿勢で慎重に進む", "走る", "車を猛スピードで運転", "屋外で休む"],
        options_en: ["Move carefully in low posture", "Run", "Drive fast", "Rest outside"],
        answer: 0,
      },
      {
        question_jp: "火山ガスを吸い込まないために必要な対策は？",
        question_en: "What is necessary to avoid inhaling volcanic gas?",
        options_jp: ["深呼吸する", "マスクや布で口と鼻を覆う", "外で運動する", "写真を撮る"],
        options_en: ["Take deep breaths", "Cover mouth and nose with mask or cloth", "Exercise outside", "Take photos"],
        answer: 1,
      },
      {
        question_jp: "火山噴火後、屋内で安全を保つための行動は？",
        question_en: "After a volcanic eruption, what action helps maintain indoor safety?",
        options_jp: ["窓や換気口を閉める", "窓を開ける", "外に出る", "扇風機を回す"],
        options_en: ["Close windows and vents", "Open windows", "Go outside", "Use a fan"],
        answer: 0,
      },
    ],
  },

  // 5. Flood
  {
    category: "Flood",
    questions: [
      {
        question_jp: "洪水で水位が急上昇した場合、最も安全な避難場所は？",
        question_en: "During a flood with rapidly rising water, what is the safest evacuation place?",
        options_jp: ["高台や安全な建物の上階", "地下室", "川沿い", "道路の中央"],
        options_en: ["High ground or upper floors of safe buildings", "Basement", "Riverside", "Middle of road"],
        answer: 0,
      },
      {
        question_jp: "洪水時に車で移動すると危険な理由は？",
        question_en: "Why is it dangerous to move by car during a flood?",
        options_jp: ["車が水没して流される可能性がある", "速く逃げられる", "便利だから", "燃費が悪い"],
        options_en: ["Car may be submerged and swept away", "Can escape faster", "Convenient", "Gas mileage"],
        answer: 0,
      },
      {
        question_jp: "冠水した道路を歩くのが危険な理由は？",
        question_en: "Why is it dangerous to walk on flooded roads?",
        options_jp: ["冷たいから", "静かだから", "マンホールや穴が見えないから", "人が多いから"],
        options_en: ["It's cold", "It's quiet", "Manholes or holes may be hidden", "There are many people"],
        answer: 2,
      },
      {
        question_jp: "洪水避難時に持ち出すべき重要品は？",
        question_en: "What important items should you take when evacuating during a flood?",
        options_jp: ["家具", "衣類だけ", "貴重品・水・懐中電灯", "テレビ"],
        options_en: ["Furniture", "Clothes only", "Valuables, water, flashlight", "Television"],
        answer: 2,
      },
    ],
  },

  // 6. Landslide
  {
    category: "Landslide",
    questions: [
      {
        question_jp: "土砂災害の危険度が高いとき、最優先すべき行動は？",
        question_en: "When landslide risk is high, what should be your top priority?",
        options_jp: ["速やかに避難する", "観察する", "写真を撮る", "川に行く"],
        options_en: ["Evacuate immediately", "Observe", "Take photos", "Go to river"],
        answer: 0,
      },
      {
        question_jp: "土砂災害が発生しやすい地形は？",
        question_en: "Which terrain is prone to landslides?",
        options_jp: ["急斜面や山のふもと", "平地", "公園", "道路"],
        options_en: ["Steep slopes or foot of mountains", "Flat land", "Park", "Roads"],
        answer: 0,
      },
      {
        question_jp: "大雨の後に聞こえる異音が危険な理由は？",
        question_en: "Why are strange sounds after heavy rain dangerous?",
        options_jp: ["動物が多いから", "風が強いから", "土砂が動いている可能性があるから", "楽しいから"],
        options_en: ["Many animals", "Strong wind", "Soil or rocks may be moving", "It's fun"],
        answer: 2,
      },
      {
        question_jp: "土砂災害時、避難所に向かう際に避けるべき場所は？",
        question_en: "Which place should you avoid when evacuating during a landslide?",
        options_jp: ["平地", "山のふもと", "広い道路", "公園"],
        options_en: ["Flat land", "Foot of mountains", "Wide roads", "Parks"],
        answer: 1,
      },
    ],
  },

  // 7. Heavy Snow
  {
    category: "Heavy Snow",
    questions: [
      {
        question_jp: "豪雪時に屋根の雪が落ちる危険がある場合の対応は？",
        question_en: "During heavy snow, if roof snow may fall, what should you do?",
        options_jp: ["建物から離れ安全な場所へ避難", "屋根の下に立つ", "雪かきに集中", "窓際に立つ"],
        options_en: ["Move away from building to safe area", "Stand under roof", "Focus on shoveling", "Stand by window"],
        answer: 0,
      },
      {
        question_jp: "雪道で滑落を防ぐための最善策は？",
        question_en: "What is the best measure to prevent slipping on snowy roads?",
        options_jp: ["滑り止め付き靴で慎重に歩く", "走る", "ジャンプする", "車で急ぐ"],
        options_en: ["Walk carefully with anti-slip shoes", "Run", "Jump", "Drive fast"],
        answer: 0,
      },
      {
        question_jp: "吹雪で視界が悪い時の安全行動は？",
        question_en: "What is a safe action when visibility is poor during a snowstorm?",
        options_jp: ["外に出る", "遠くを見る", "明るい服を着て屋内にとどまる", "走る"],
        options_en: ["Go outside", "Look far away", "Wear bright clothing and stay indoors", "Run"],
        answer: 2,
      },
      {
        question_jp: "雪の日に車で立ち往生した場合、正しい対応は？",
        question_en: "What is the correct response if your car gets stuck in snow?",
        options_jp: ["車を放置して歩く", "エンジンを止めて中で待つ", "車を揺らして無理に出る", "無理に走り続ける"],
        options_en: ["Leave the car and walk", "Turn off engine and wait inside", "Rock the car forcefully", "Keep driving aggressively"],
        answer: 1,
      },
    ],
  },

  // 8. Heatwave
  {
    category: "Heatwave",
    questions: [
      {
        question_jp: "熱中症予防で最も重要な行動は？",
        question_en: "What is the most important action to prevent heatstroke?",
        options_jp: ["水分補給・休憩・適切な服装", "厚着する", "激しい運動", "無視する"],
        options_en: ["Hydrate, rest, wear proper clothing", "Wear thick clothes", "Intense exercise", "Ignore"],
        answer: 0,
      },
      {
        question_jp: "高温環境で体調不良を感じた場合、まず行うことは？",
        question_en: "When feeling unwell in high temperatures, what should you do first?",
        options_jp: ["涼しい場所で休む", "運動を続ける", "屋外で日光浴", "何もしない"],
        options_en: ["Rest in a cool place", "Keep exercising", "Sunbathe outdoors", "Do nothing"],
        answer: 0,
      },
      {
        question_jp: "屋外作業中に水分補給が重要な理由は？",
        question_en: "Why is hydration important during outdoor work in heat?",
        options_jp: ["喉が渇くから", "疲れるから", "体温調節と脱水防止のため", "習慣だから"],
        options_en: ["Because you're thirsty", "Because you're tired", "For temperature regulation and dehydration prevention", "Because it's a habit"],
        answer: 2,
      },
      {
        question_jp: "熱中症の初期症状として正しいものは？",
        question_en: "Which is an early symptom of heatstroke?",
        options_jp: ["寒気", "咳", "めまい・吐き気", "腹痛"],
        options_en: ["Chills", "Cough", "Dizziness and nausea", "Stomach pain"],
        answer: 2,
      },
    ],
  },

  // 9. Fire
  {
    category: "Fire",
    questions: [
      {
        question_jp: "火災で煙が充満した階段を避ける理由は？",
        question_en: "Why should you avoid smoke-filled stairs during a fire?",
        options_jp: ["煙で窒息する危険がある", "速く逃げられる", "便利", "安全だから"],
        options_en: ["Risk of suffocation from smoke", "Escape faster", "Convenient", "Safe"],
        answer: 0,
      },
      {
        question_jp: "火災時、避難経路が煙で見えない場合の安全策は？",
        question_en: "During a fire, if evacuation routes are obscured by smoke, what is safe?",
        options_jp: ["床に近い姿勢で進む", "立ったまま進む", "窓から飛ぶ", "走り回る"],
        options_en: ["Move close to floor", "Move standing", "Jump from window", "Run around"],
        answer: 0,
      },
      {
        question_jp: "火災時にエレベーターを使ってはいけない理由は？",
        question_en: "Why should you not use elevators during a fire?",
        options_jp: ["混雑するから", "遅いから", "煙が少ないから", "停止や閉じ込めの危険があるから"],
        options_en: ["It's crowded", "It's slow", "Less smoke", "Risk of stopping and being trapped"],
        answer: 3,
      },
      {
        question_jp: "火災時、ドアを開ける前にすべき安全確認は？",
        question_en: "What safety check should you do before opening a door during a fire?",
        options_jp: ["ノックする", "ドアノブに触れて熱を確認する", "声を出す", "すぐ開ける"],
        options_en: ["Knock", "Check the knob for heat", "Shout", "Open immediately"],
        answer: 1,
      },
    ],
  },
];

export default advanced;
