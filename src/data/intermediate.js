const intermediate = [
  // 1. Earthquake
  {
    category: "Earthquake",
    questions: [
      {
        question_jp: "地震が起きたとき、最初に取るべき行動は？",
        question_en: "What should you do first during an earthquake?",
        options_jp: ["外に飛び出す", "机の下に隠れる", "窓を開ける", "階段へ行く"],
        options_en: ["Run outside", "Hide under a desk", "Open windows", "Go to stairs"],
        answer: 1,
      },
      {
        question_jp: "地震後にガスのにおいがしたらどうする？",
        question_en: "What should you do if you smell gas after an earthquake?",
        options_jp: ["火を使う", "元栓を閉めて換気する", "電気をつける", "そのままにする"],
        options_en: ["Use fire", "Turn off gas and ventilate", "Turn on electricity", "Do nothing"],
        answer: 1,
      },
      {
        question_jp: "エレベーターに乗っているときに地震が起きたら？",
        question_en: "What should you do if an earthquake occurs while you're in an elevator?",
        options_jp: ["非常停止ボタンを押す", "動き続ける", "ドアを無理に開ける", "すぐ降りる"],
        options_en: ["Press emergency button", "Keep moving", "Force the door open", "Get off immediately"],
        answer: 0,
      },
      {
        question_jp: "地震の後、津波の危険がある地域ではどうする？",
        question_en: "What should you do in coastal areas after an earthquake?",
        options_jp: ["家に戻る", "写真を撮る", "高台へ避難する", "海を見に行く"],
        options_en: ["Go home", "Take photos", "Evacuate to high ground", "Go see the sea"],
        answer: 2,
      },
    ],
  },

  // 2. Tsunami
  {
    category: "Tsunami",
    questions: [
      {
        question_jp: "強い揺れを感じた後、海の近くで取るべき行動は？",
        question_en: "What should you do near the sea after a strong earthquake?",
        options_jp: ["様子を見る", "車で海岸へ行く", "海に近づく", "すぐ高台へ避難する"],
        options_en: ["Wait and see", "Drive to the coast", "Go closer to the sea", "Evacuate to high ground immediately"],
        answer: 3,
      },
      {
        question_jp: "津波警報が出たらどうする？",
        question_en: "What should you do when a tsunami warning is issued?",
        options_jp: ["テレビを見る", "外出する", "海を見に行く", "すぐ避難する"],
        options_en: ["Watch TV", "Go outside", "Go to see the ocean", "Evacuate immediately"],
        answer: 3,
      },
      {
        question_jp: "津波は何回も来ることがあるのはなぜ？",
        question_en: "Why can tsunamis occur multiple times?",
        options_jp: ["一度だけだから", "風の影響だから", "複数の波が続くから", "波が疲れるから"],
        options_en: ["It happens only once", "Because of wind", "Multiple waves follow", "Waves get tired"],
        answer: 2,
      },
      {
        question_jp: "津波避難後、すぐに海岸へ戻ってはいけない理由は？",
        question_en: "Why shouldn't you return to the coast immediately after evacuating from a tsunami?",
        options_jp: ["寒いから", "誰もいないから", "写真を撮りたいから", "二次波の危険があるから"],
        options_en: ["It's cold", "No one is there", "You want photos", "There may be more waves"],
        answer: 3,
      },
    ],
  },

  // 3. Typhoon
  {
    category: "Typhoon",
    questions: [
      {
        question_jp: "台風の前に窓ガラスを守る方法は？",
        question_en: "How can you protect windows before a typhoon?",
        options_jp: ["ガムテープを貼る", "窓を開ける", "外に出る", "何もしない"],
        options_en: ["Tape the windows", "Open the windows", "Go outside", "Do nothing"],
        answer: 0,
      },
      {
        question_jp: "台風の最中に外出するのが危険な理由は？",
        question_en: "Why is it dangerous to go outside during a typhoon?",
        options_jp: ["暗いから", "暑いから", "風や飛来物が危険だから", "暇だから"],
        options_en: ["It's dark", "It's hot", "Strong winds and flying debris", "You're bored"],
        answer: 2,
      },
      {
        question_jp: "台風で停電した場合、最初にすべきことは？",
        question_en: "What should you do first during a typhoon power outage?",
        options_jp: ["外に出る", "電話をかける", "テレビを見る", "懐中電灯を用意する"],
        options_en: ["Go outside", "Make phone calls", "Watch TV", "Prepare a flashlight"],
        answer: 3,
      },
      {
        question_jp: "台風前に準備しておくべきものは？",
        question_en: "What should you prepare before a typhoon?",
        options_jp: ["写真", "服だけ", "水・食料・電池", "お菓子だけ"],
        options_en: ["Photos", "Clothes only", "Water, food, batteries", "Snacks only"],
        answer: 2,
      },
    ],
  },

  // 4. Volcano
  {
    category: "Volcano",
    questions: [
      {
        question_jp: "火山灰が降っているとき、外出時に必要なものは？",
        question_en: "What should you wear when going outside during volcanic ash fall?",
        options_jp: ["サンダル", "帽子だけ", "マスクとゴーグル", "何もいらない"],
        options_en: ["Sandals", "Hat only", "Mask and goggles", "Nothing"],
        answer: 2,
      },
      {
        question_jp: "火山噴火時に屋外に出るのが危険な理由は？",
        question_en: "Why is it dangerous to go outside during a volcanic eruption?",
        options_jp: ["暗いから", "人が多いから", "寒いから", "灰やガスで健康被害が出るから"],
        options_en: ["It's dark", "There are many people", "It's cold", "Ash and gas harm health"],
        answer: 3,
      },
      {
        question_jp: "避難指示が出た場合、どうすべき？",
        question_en: "What should you do if an evacuation order is issued?",
        options_jp: ["仕事を続ける", "写真を撮る", "様子を見る", "すぐ避難する"],
        options_en: ["Keep working", "Take photos", "Wait and see", "Evacuate immediately"],
        answer: 3,
      },
      {
        question_jp: "火山灰で道路が滑りやすい時の安全な行動は？",
        question_en: "What is the safest action when roads are slippery due to volcanic ash?",
        options_jp: ["車でスピードを出す", "走る", "ゆっくり歩く", "外に出ない"],
        options_en: ["Drive fast", "Run", "Walk slowly", "Never go outside"],
        answer: 2,
      },
    ],
  },

  // 5. Flood
  {
    category: "Flood",
    questions: [
      {
        question_jp: "洪水時に地下室が危険な理由は？",
        question_en: "Why is a basement dangerous during a flood?",
        options_jp: ["静かだから", "水が流れ込むから", "暗いから", "寒いから"],
        options_en: ["It's quiet", "Water can flow in", "It's dark", "It's cold"],
        answer: 1,
      },
      {
        question_jp: "洪水中に車を使うのが危険な理由は？",
        question_en: "Why is using a car during a flood dangerous?",
        options_jp: ["燃料が高いから", "遅いから", "水で流される可能性があるから", "混雑するから"],
        options_en: ["Fuel is expensive", "It's slow", "The car may be swept away", "It's crowded"],
        answer: 2,
      },
      {
        question_jp: "洪水警報が出たらまず何をすべき？",
        question_en: "What should you do first when a flood warning is issued?",
        options_jp: ["川を見に行く", "テレビを見る", "高い場所へ避難する", "外出する"],
        options_en: ["Go see the river", "Watch TV", "Evacuate to higher ground", "Go outside"],
        answer: 2,
      },
      {
        question_jp: "濁った水に触れるのが危険な理由は？",
        question_en: "Why is it dangerous to touch muddy floodwater?",
        options_jp: ["冷たいから", "深いから", "感染症や危険物が含まれている可能性があるから", "臭いから"],
        options_en: ["It's cold", "It's deep", "It may contain bacteria and hazards", "It smells"],
        answer: 2,
      },
    ],
  },

  // 6. Landslide
  {
    category: "Landslide",
    questions: [
      {
        question_jp: "土砂災害警報が出たときの最も安全な行動は？",
        question_en: "What is the safest action when a landslide warning is issued?",
        options_jp: ["川に行く", "山に行く", "避難する", "様子を見る"],
        options_en: ["Go to the river", "Go to the mountain", "Evacuate", "Wait and see"],
        answer: 2,
      },
      {
        question_jp: "土砂災害が起きやすい場所はどこ？",
        question_en: "Where are landslides most likely to occur?",
        options_jp: ["駅前", "海辺", "公園", "斜面の近く"],
        options_en: ["Stations", "Coast", "Parks", "Near slopes"],
        answer: 3,
      },
      {
        question_jp: "大雨の後、山の近くに行くのが危険な理由は？",
        question_en: "Why is it dangerous to go near mountains after heavy rain?",
        options_jp: ["人が多いから", "暗いから", "寒いから", "地盤が緩んでいるから"],
        options_en: ["Many people are there", "It's dark", "It's cold", "The ground is unstable"],
        answer: 3,
      },
      {
        question_jp: "土砂災害の前兆として正しいものは？",
        question_en: "Which is a warning sign of a landslide?",
        options_jp: ["空が青くなる", "風が止まる", "山から異音がする", "川の水がきれいになる"],
        options_en: ["Sky becomes blue", "Wind stops", "Strange sounds from the mountain", "River water becomes clear"],
        answer: 2,
      },
    ],
  },

  // 7. Heavy Snow
  {
    category: "Heavy Snow",
    questions: [
      {
        question_jp: "大雪で屋根が崩れる危険があるとき、どうするべき？",
        question_en: "What should you do when there's a risk of roof collapse due to heavy snow?",
        options_jp: ["屋根の下に行く", "写真を撮る", "窓から見る", "建物から離れる"],
        options_en: ["Go under the roof", "Take photos", "Look from the window", "Stay away from the building"],
        answer: 3,
      },
      {
        question_jp: "雪道で転ばないための行動は？",
        question_en: "What helps prevent slipping on snowy roads?",
        options_jp: ["走る", "ジャンプする", "急ぐ", "ゆっくり歩く"],
        options_en: ["Run", "Jump", "Rush", "Walk slowly"],
        answer: 3,
      },
      {
        question_jp: "吹雪の中で外出するのが危険な理由は？",
        question_en: "Why is it dangerous to go outside during a snowstorm?",
        options_jp: ["楽しいから", "静かだから", "視界が悪くなるから", "暑いから"],
        options_en: ["It's fun", "It's quiet", "Poor visibility", "It's hot"],
        answer: 2,
      },
      {
        question_jp: "雪の日に車を運転する際の注意点は？",
        question_en: "What should you be careful of when driving on snowy days?",
        options_jp: ["ライトを消す", "窓を開ける", "スピードを上げる", "急ブレーキを避ける"],
        options_en: ["Turn off lights", "Open windows", "Increase speed", "Avoid sudden braking"],
        answer: 3,
      },
    ],
  },

  // 8. Heatwave
  {
    category: "Heatwave",
    questions: [
      {
        question_jp: "熱中症のリスクが最も高い時間帯は？",
        question_en: "When is the risk of heatstroke highest?",
        options_jp: ["朝", "夜", "正午から午後3時", "早朝"],
        options_en: ["Morning", "Night", "12 PM to 3 PM", "Early morning"],
        answer: 2,
      },
      {
        question_jp: "熱中症を防ぐために重要な行動は？",
        question_en: "What is important to prevent heatstroke?",
        options_jp: ["運動を増やす", "外出する", "厚着する", "水分補給と休憩"],
        options_en: ["Increase exercise", "Go outside", "Wear thick clothes", "Hydration and rest"],
        answer: 3,
      },
      {
        question_jp: "屋外作業中に体調が悪くなったらどうする？",
        question_en: "What should you do if you feel unwell while working outdoors in heat?",
        options_jp: ["走る", "作業を続ける", "我慢する", "日陰で休憩し水を飲む"],
        options_en: ["Run", "Keep working", "Endure it", "Rest in shade and drink water"],
        answer: 3,
      },
      {
        question_jp: "熱中症になりやすい人は誰？",
        question_en: "Who is more likely to suffer from heatstroke?",
        options_jp: ["若者", "運動選手", "夜型の人", "高齢者や子ども"],
        options_en: ["Young adults", "Athletes", "Night people", "Elderly and children"],
        answer: 3,
      },
    ],
  },

  // 9. Fire
  {
    category: "Fire",
    questions: [
      {
        question_jp: "火災時に煙が多い場所を避ける理由は？",
        question_en: "Why should you avoid smoky areas during a fire?",
        options_jp: ["暗いから", "人が多いから", "煙で窒息する危険があるから", "暑いから"],
        options_en: ["It's dark", "There are many people", "Risk of suffocation", "It's hot"],
        answer: 2,
      },
      {
        question_jp: "火災報知器が鳴ったとき、最初にすべきことは？",
        question_en: "What should you do first when the fire alarm rings?",
        options_jp: ["写真を撮る", "窓を開ける", "寝る", "安全に避難する"],
        options_en: ["Take photos", "Open windows", "Sleep", "Evacuate safely"],
        answer: 3,
      },
      {
        question_jp: "煙の中を移動するときの正しい姿勢は？",
        question_en: "What is the correct posture when moving through smoke?",
        options_jp: ["走る", "ジャンプする", "姿勢を低くして移動する", "立ったまま歩く"],
        options_en: ["Run", "Jump", "Stay low and move", "Walk upright"],
        answer: 2,
      },
      {
        question_jp: "火災時にエレベーターを使ってはいけない理由は？",
        question_en: "Why should you not use elevators during a fire?",
        options_jp: ["音がうるさいから", "混雑するから", "停止する危険があるから", "遅いから"],
        options_en: ["It's noisy", "It's crowded", "It may stop", "It's slow"],
        answer: 2,
      },
    ],
  },
];

export default intermediate;
