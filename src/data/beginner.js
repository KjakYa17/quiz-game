const beginner = [
  // 1. Earthquake
  {
    category: "Earthquake",
    questions: [
      {
        question_jp: "地震が起きたとき、まず最初にするべきことは？",
        question_en: "What should you do first when an earthquake happens?",
        options_jp: ["机の下に隠れる", "外に走る", "エレベーターを使う", "窓を開ける"],
        options_en: ["Hide under a desk", "Run outside", "Use the elevator", "Open the window"],
        answer: 0,
      },
      {
        question_jp: "地震のときに一番危険な場所はどこですか？",
        question_en: "Which place is most dangerous during an earthquake?",
        options_jp: ["公園", "川の近く", "建物の外壁の近く", "木の下"],
        options_en: ["Park", "Near a river", "Next to building walls", "Under a tree"],
        answer: 2,
      },
      {
        question_jp: "地震のあとに最初に確認するべきことは？",
        question_en: "What should you check first after an earthquake?",
        options_jp: ["テレビ", "外の景色", "ガスや電気の状態", "友達のSNS"],
        options_en: ["TV", "Outside view", "Gas and electricity safety", "Friends' social media"],
        answer: 2,
      },
      {
        question_jp: "揺れが止まった後にしてはいけないことは？",
        question_en: "What should you NOT do after the shaking stops?",
        options_jp: ["周囲の安全を確認する", "出口を探す", "すぐエレベーターに乗る", "家族を探す"],
        options_en: ["Check surroundings", "Find an exit", "Use the elevator immediately", "Look for family"],
        answer: 2,
      },
    ],
  },

  // 2. Tsunami
  {
    category: "Tsunami",
    questions: [
      {
        question_jp: "津波のときはどこに避難しますか？",
        question_en: "Where should you evacuate during a tsunami?",
        options_jp: ["海辺", "高台", "橋の下", "家の中"],
        options_en: ["Beach", "High ground", "Under a bridge", "Inside your house"],
        answer: 1,
      },
      {
        question_jp: "津波警報が出たら何をすべきですか？",
        question_en: "What should you do when a tsunami warning is issued?",
        options_jp: ["家に留まる", "海を見に行く", "高台に避難する", "車で逃げる"],
        options_en: ["Stay at home", "Go to see the sea", "Go to high ground", "Evacuate by car"],
        answer: 2,
      },
      {
        question_jp: "強い地震のあと、海の近くにいるときはどうしますか？",
        question_en: "After a strong earthquake near the sea, what should you do?",
        options_jp: ["友達に電話", "すぐ高台へ避難", "写真を撮る", "海を見に行く"],
        options_en: ["Call a friend", "Evacuate to high ground immediately", "Take photos", "Go see the sea"],
        answer: 1,
      },
      {
        question_jp: "津波から逃げるときに一番大切なことは？",
        question_en: "What is most important when escaping a tsunami?",
        options_jp: ["荷物を集める", "車を探す", "家に戻る", "できるだけ早く移動"],
        options_en: ["Collect belongings", "Find a car", "Return home", "Move as fast as possible"],
        answer: 3,
      },
    ],
  },

  // 3. Typhoon
  {
    category: "Typhoon",
    questions: [
      {
        question_jp: "台風の時にしてはいけないことは？",
        question_en: "What should you NOT do during a typhoon?",
        options_jp: ["窓を閉める", "情報を見る", "食料を準備する", "外に出る"],
        options_en: ["Close windows", "Check information", "Prepare food", "Go outside"],
        answer: 3,
      },
      {
        question_jp: "台風が来たら安全な場所は？",
        question_en: "Where is safe during a typhoon?",
        options_jp: ["川の近く", "高台", "地下", "海辺"],
        options_en: ["Near a river", "High ground", "Underground", "Seaside"],
        answer: 1,
      },
      {
        question_jp: "台風の前に準備しておくべきものは？",
        question_en: "What should you prepare before a typhoon?",
        options_jp: ["おもちゃ", "本", "水・食料・懐中電灯", "テレビ"],
        options_en: ["Toys", "Books", "Water, food, flashlight", "TV"],
        answer: 2,
      },
      {
        question_jp: "台風の最中に窓が割れそうな時、どうしますか？",
        question_en: "If windows seem about to break during a typhoon, what should you do?",
        options_jp: ["外を見る", "窓を開ける", "窓から離れる", "外に出る"],
        options_en: ["Look outside", "Open windows", "Stay away from windows", "Go outside"],
        answer: 2,
      },
    ],
  },

  // 4. Volcano
  {
    category: "Volcano",
    questions: [
      {
        question_jp: "火山が噴火したらどうしますか？",
        question_en: "What should you do if a volcano erupts?",
        options_jp: ["写真を撮る", "避難指示に従う", "山に行く", "家にとどまる"],
        options_en: ["Take pictures", "Follow evacuation orders", "Go to the mountain", "Stay home"],
        answer: 1,
      },
      {
        question_jp: "火山灰から身を守る方法は？",
        question_en: "How can you protect yourself from volcanic ash?",
        options_jp: ["服を脱ぐ", "寝る", "外に出る", "マスクをする"],
        options_en: ["Take off clothes", "Sleep", "Go outside", "Wear a mask"],
        answer: 3,
      },
      {
        question_jp: "噴火警報が出たとき、正しい行動は？",
        question_en: "What is the correct action when an eruption alert is issued?",
        options_jp: ["様子を見る", "すぐ避難する", "写真を撮る", "山に登る"],
        options_en: ["Wait and see", "Evacuate immediately", "Take photos", "Climb the mountain"],
        answer: 1,
      },
      {
        question_jp: "火山灰が降っているときに外出するときは？",
        question_en: "When going outside during volcanic ash fall, what should you do?",
        options_jp: ["走る", "半袖で出る", "マスクとゴーグルを着用", "傘を捨てる"],
        options_en: ["Run", "Go out in short sleeves", "Wear mask and goggles", "Throw away umbrella"],
        answer: 2,
      },
    ],
  },

  // 5. Flood
  {
    category: "Flood",
    questions: [
      {
        question_jp: "洪水の時に安全なのは？",
        question_en: "What is safe during a flood?",
        options_jp: ["地下", "道路", "川の近く", "高い階"],
        options_en: ["Basement", "Roads", "Near river", "High floor"],
        answer: 3,
      },
      {
        question_jp: "洪水避難で持っていくべきものは？",
        question_en: "What should you take when evacuating from a flood?",
        options_jp: ["家具", "貴重品・水・懐中電灯", "家電製品", "ペットボトルだけ"],
        options_en: ["Furniture", "Valuables, water, flashlight", "Appliances", "Only bottled water"],
        answer: 1,
      },
      {
        question_jp: "洪水の恐れがあるとき、どこが安全ですか？",
        question_en: "Where is safe when there is a risk of flooding?",
        options_jp: ["道路", "地下", "高い場所", "川のそば"],
        options_en: ["Roads", "Basement", "High places", "Near rivers"],
        answer: 2,
      },
      {
        question_jp: "洪水時にしてはいけないことは？",
        question_en: "What should you NOT do during a flood?",
        options_jp: ["避難指示に従う", "高い場所へ移動", "情報を確認", "水の中を歩く"],
        options_en: ["Follow evacuation orders", "Move to high places", "Check information", "Walk through floodwater"],
        answer: 3,
      },
    ],
  },

  // 6. Landslide
  {
    category: "Landslide",
    questions: [
      {
        question_jp: "土砂災害のサインは？",
        question_en: "What is a sign of a landslide?",
        options_jp: ["鳥の鳴き声", "雨がやむ", "川の色が変わる", "風が弱い"],
        options_en: ["Birds chirping", "Rain stops", "River color changes", "Wind calms"],
        answer: 2,
      },
      {
        question_jp: "土砂災害の前に何をするべきですか？",
        question_en: "What should you do before a landslide occurs?",
        options_jp: ["写真を撮る", "川に行く", "避難する", "山に登る"],
        options_en: ["Take photos", "Go to river", "Evacuate", "Climb mountain"],
        answer: 2,
      },
      {
        question_jp: "大雨のあと、危険な場所はどこですか？",
        question_en: "After heavy rain, which place is dangerous?",
        options_jp: ["公園", "駅", "山の斜面", "学校"],
        options_en: ["Parks", "Stations", "Mountain slopes", "Schools"],
        answer: 2,
      },
      {
        question_jp: "土砂災害の警報が出たらどうしますか？",
        question_en: "What should you do when a landslide warning is issued?",
        options_jp: ["写真を撮る", "すぐ避難する", "様子を見る", "川に行く"],
        options_en: ["Take photos", "Evacuate immediately", "Wait and see", "Go to the river"],
        answer: 1,
      },
    ],
  },

  // 7. Heavy Snow
  {
    category: "Heavy Snow",
    questions: [
      {
        question_jp: "豪雪のときに気をつけることは？",
        question_en: "What should you watch out for during heavy snow?",
        options_jp: ["冷蔵庫", "花粉", "屋根の雪", "日焼け"],
        options_en: ["Fridge", "Pollen", "Snow on roof", "Sunburn"],
        answer: 2,
      },
      {
        question_jp: "雪で通れない時に安全なのは？",
        question_en: "What is safe when snow blocks the way?",
        options_jp: ["外に走る", "車で移動", "川に行く", "高い場所に避難"],
        options_en: ["Run outside", "Drive", "Go to river", "Evacuate to high place"],
        answer: 3,
      },
      {
        question_jp: "大雪のときに外出するとき、何が大切ですか？",
        question_en: "When going out during heavy snow, what is important?",
        options_jp: ["半袖", "水着", "防寒と滑り止め", "サンダル"],
        options_en: ["Short sleeves", "Swimsuit", "Warm clothes and anti-slip shoes", "Sandals"],
        answer: 2,
      },
      {
        question_jp: "雪が屋根に積もったとき、何に注意しますか？",
        question_en: "What should you watch out for when snow piles on the roof?",
        options_jp: ["虫", "雨", "雪崩れ落ちる危険", "日焼け"],
        options_en: ["Insects", "Rain", "Falling snow hazard", "Sunburn"],
        answer: 2,
      },
    ],
  },

  // 8. Heatwave
  {
    category: "Heatwave",
    questions: [
      {
        question_jp: "熱中症を防ぐには？",
        question_en: "How to prevent heatstroke?",
        options_jp: ["走る", "厚着する", "水を飲む", "何もしない"],
        options_en: ["Run", "Wear thick clothes", "Drink water", "Do nothing"],
        answer: 2,
      },
      {
        question_jp: "熱中症の初期症状は？",
        question_en: "What is an early symptom of heatstroke?",
        options_jp: ["咳", "寒気", "眠気", "めまい"],
        options_en: ["Cough", "Chills", "Sleepiness", "Dizziness"],
        answer: 3,
      },
      {
        question_jp: "暑い日に外で運動するときに大切なことは？",
        question_en: "What is important when exercising outside on hot days?",
        options_jp: ["厚着する", "日陰を避ける", "無理して続ける", "こまめに水分補給"],
        options_en: ["Wear thick clothes", "Avoid shade", "Push yourself", "Drink water frequently"],
        answer: 3,
      },
      {
        question_jp: "熱中症の人を見かけたらどうしますか？",
        question_en: "What should you do if you see someone with heatstroke?",
        options_jp: ["放っておく", "走らせる", "涼しい場所へ移動させる", "外に出す"],
        options_en: ["Leave them alone", "Make them run", "Move them to a cool place", "Send them outside"],
        answer: 2,
      },
    ],
  },

  // 9. Fire
  {
    category: "Fire",
    questions: [
      {
        question_jp: "火災が起きたら最初に何をしますか？",
        question_en: "What should you do first in case of fire?",
        options_jp: ["写真を撮る", "外に出ない", "消火器で遊ぶ", "119に電話"],
        options_en: ["Take pictures", "Stay inside", "Play with extinguisher", "Call 119"],
        answer: 3,
      },
      {
        question_jp: "火災時に安全に避難するには？",
        question_en: "How to evacuate safely during a fire?",
        options_jp: ["走り回る", "階段を使わない", "煙を吸わないように低く進む", "窓から飛ぶ"],
        options_en: ["Run around", "Avoid stairs", "Move low to avoid smoke", "Jump from window"],
        answer: 2,
      },
      {
        question_jp: "火災の煙を吸わないためにどうしますか？",
        question_en: "How can you avoid inhaling smoke during a fire?",
        options_jp: ["窓を開ける", "上を向く", "走り回る", "低い姿勢で移動"],
        options_en: ["Open windows", "Look up", "Run around", "Move low to the ground"],
        answer: 3,
      },
      {
        question_jp: "火災時、エレベーターは使いますか？",
        question_en: "Should you use elevators during a fire?",
        options_jp: ["様子を見る", "必ず使う", "使わない", "荷物を運ぶ"],
        options_en: ["Wait and see", "Always use", "Do not use", "Use to carry luggage"],
        answer: 2,
      },
    ],
  },
];

export default beginner;
