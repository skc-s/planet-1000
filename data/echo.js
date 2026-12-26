// Stories that return decades after the original choice, in choice order.
const ECHOES = {};
function echoes(text) {
  for (const [id, ...a] of splitRows(text)) {
    ECHOES[+id] = Array.from({length:a.length/2}, (_,i)=>a.slice(i*2,i*2+2));
  }
}
// Technology
echoes(`
0|あの木陰の道に、夏だけ開く絵本屋ができた。|A summer bookshop has opened along the shady route.|あの近道を、今は三世代が横に並んで散歩する。|Three generations now walk side by side on the step-free shortcut.|地図で店を見つけた子が、今はそこで自転車を直している。|A child who found the shop on the map now fixes bikes there.
1|バスを待つ子が、屋根の発電量で雨の強さを言い当てる。|Kids waiting for the bus can tell how hard it rains by the power meter.|雨で動く畑の計器が、今はベランダの鉢にもついている。|The farm's rain-powered gauges now fit balcony flowerpots.
2|屋根の電気を分け合う家同士で、鍋ごと夕飯を交換する日ができた。|Homes that share solar power now swap pots of stew once a week.|街灯に電気を送った家の窓に、小さな星が灯るようになった。|A tiny star lights up in each window as the house powers a streetlamp.
3|あの海草の地図を手に、子どもたちがタツノオトシゴを探している。|Children use the old seagrass map to look for seahorses.|あの網のひれが、今は子ども用の足ひれにもなった。|Children now swim in flippers made from the nets the robots collect.
4|直したカメラで、親子三代が同じ場所で入学写真を撮った。|The repaired camera took school portraits for three generations.|新学期の文具売り場では、まず手形を取る。|A handprint is now the first step in shopping for school scissors.
5|あの窓を知る卒業生の家では、桃色が家族の休憩の合図だ。|In former pupils' homes, a pink window means it's time for a break.|初めての当番でも、窓の色を見て温室の風通しを調節できる。|Even beginners can tend the greenhouse by watching its windows.
6|海底火山の動きに合わせて、港の時計に小さな針が増えた。|A new hand on the harbor clock tracks the pulse of the undersea volcano.|充電器を持って旅に出た頃の話に、今の子は驚く。|Children are amazed that people used to pack chargers for trips.
7|水車の下に集まる人が増え、夕市が立つようになった。|So many neighbors gather by the waterwheel that it has a night market.|あのホルンで演奏する曲を、地元の子が初めて作った。|A local child has written the first new piece for the restored horn.
8|道を教えた駅員さんの孫が、同じガラスに乗り換え案内を吹き込んだ。|The guide's grandchild has added transfer tips to the same glass panel.|あのガラスに触れれば、親子で同じ年ごろの声を重ねられる。|At the glass, children can sing with their parents' school-age voices.
9|町の祭りで集めた古い電池が、翌年の山車を動かしている。|Batteries collected at the fair now power next year's floats.|水飲み場の蛇口に、生まれ変わる前の水道管の地図が刻まれた。|A map on the drinking fountain shows where its metal once carried water.
10|橋でためた電気が、今は対岸の朝市のパンを焼く。|Power stored by the bridge now bakes bread across the river.|あの橋の風よけの下が、赤ちゃんを寝かせる散歩の定番だ。|The sheltered bridge is a favorite walk for getting babies to sleep.
11|窓枠を直してから、冬の窓辺はずっと猫のお気に入りだ。|Ever since the frames were fixed, cats spend winter by the windows.|静かになった床の上で、町の楽団が初めて録音した。|The town band made its first recording on the newly steady floor.
12|祖母の代から破れ知らずの帆で、孫が初めて一人で海に出た。|A young sailor went solo for the first time under Grandma’s trusty sail.|遠足の救急箱には、どの子の手にも合う包帯が一巻き入る。|One roll of bandage in a school trip kit now fits every little hand.
13|山へのパン便が、帰りには山の花の蜜を町に運んでいる。|The bread airship now brings mountain honey back to town.|波すれすれの船で、隣の島まで朝ごはんを食べに行ける。|Islanders catch a wave-skimming boat to breakfast on the next island.
14|あれから舗装を掘らずに済み、通りの桜が一本も移らずに育った。|With no pipes to dig up, every cherry tree grew up where it was planted.|長く潜れるようになり、深海のイカが卵を守る姿を一月追えた。|A longer dive let crews film a deep-sea squid tending eggs for a month.
15|休憩を勧めていた未来の声に、今の自分の声がそっくりになった。|My voice now sounds just like the one that used to remind me to rest.|あのノートを仕上げた人が、今は孫と次の一冊を始めた。|After finishing the notebook, one learner started another with a grandchild.
16|霧の矢印をたどって育った子たちが、今は避難訓練を案内する。|Children raised on the mist arrows now lead the town's safety drills.|霧の字幕で言葉を覚えた観客が、今夜は広場の舞台に立つ。|A fan who learned the language from mist captions takes the stage tonight.
17|霜の心配がない道を選んで、冬も朝のパン屋が自転車で回る。|Even in winter the baker cycles the frost-free route at dawn.|貯水池の下に残した夏の熱で、正月の朝風呂が沸いた。|Summer heat under the reservoir warmed the baths on New Year's Day.
18|木が水を欲しがると、近所の子のじょうろの柄が光る。|When a tree needs a drink, a child's watering can lights up next door.|木々の間を届いた最初の招待状が、今では森の結婚式の定番だ。|Couples marrying in the woods now send invitations through the trees.
19|昼のチェス仲間が、通りの両端に駒をしまう店を開いた。|The lunchtime chess club now runs a shop at each end to store pieces.|通りの下で根が伸びて、両側の木の枝が頭上でつながった。|Fed by rain through the paving, trees now meet over the street.
20|あのペンに助けられた生徒が、次の子向けに図を描き足している。|A pupil who learned with the pen now draws hints for the next class.|月の描き直しを見た子たちが、下描きだけの展覧会を開いた。|The artist's many moons inspired children to hold a show of rough drafts.
21|堤防の前のベンチに、季節ごとに魚の名前が刻み足されている。|Each season brings new fish names to the benches by the clear seawall.|あの歯車を譲り受けた時計が、今も工場の昼休みを告げる。|A new clock with the original gears still chimes for the factory lunch break.
22|雨の夜だけ泊まりたい人で、あの壁のある宿は予約がいっぱいだ。|The inn with rain-softening walls sells out on wet nights.|食堂の端と端に座って、孫と祖父が声をひそめてなぞなぞを出し合う。|A child and Grandpa trade whispered riddles across the busy dining hall.
23|ロボットが作った穴をまねて、電気のいらない夏の教室ができた。|A classroom with vents like the robots' burrows stays cool without power.|あの階段の一番人気の段に、いつも将棋盤が出ている。|There's always a shogi board on the neighbors' favorite step.
24|昔は水の届かなかった丘から、毎年学校にリンゴが届く。|Apples from the once-dry hill now reach the school every autumn.|屋根の上に出る舞台で、星を背景にした夜の卒業式が始まった。|The rising stage now hosts rooftop graduations under the stars.
`);
echoes(`
25|引っ越しの大掃除で集まったほこりが、新居の呼び鈴になった。|Dust from cleaning out the old house became the new home's doorbell.|家々の空気の地図を重ねて、子どもが深呼吸できる通学路を選んだ。|Maps from nearby homes helped parents find cleaner air on the school run.
26|あの浮きが動くたび、港の製氷機から魚を冷やす氷が落ちる。|Each dip of a harbor float now drops fresh ice into a fish crate.|揺れない桟橋は、港で一番小さなカフェのテラスになった。|The steady pier is now the terrace of the harbor's smallest café.
27|ちりの旅を記した暦を見て、畑の人が豆をまく日を決める。|Farmers choose bean planting days from a calendar of dust journeys.|洗濯物を外に干す日を、山の花粉予報で選べるようになった。|Families check the mountain pollen forecast before hanging laundry out.
28|時計の話の続きを聞こうと、昼休みを広場で過ごす親子が増えた。|Families bring lunch to the square for the next part of the clock's tale.|糸の張り方を教わった弟子の声が、今は織り機の先生役だ。|The loom now teaches beginners in the voice of its first apprentice.
29|冬の朝、食卓についてくる猫のためにもう一脚椅子が増えた。|The cat that follows the sunny breakfast table now has its own chair.|台所の隣で摘んだ香草を、孫が毎朝お弁当に入れてくれる。|A grandchild adds herbs from the kitchen garden to each day's lunch.
30|海の中から授業をする先生の背中に、地上の子がタコを見つけた。|In a live dive lesson, a child on shore spotted an octopus behind the teacher.|昔は船が通った浅瀬で、毎年小さな魚が群れを作る。|Shoals of young fish gather each year where boats once crossed the shallows.
31|昼寝の路地に、小さな子の手が届く低いハンモックも増えた。|The nap lane now has low hammocks little ones can climb into on their own.|借りた窯で練習していた親子が、路地の角にパン屋を開いた。|A family that practiced with the loan oven opened a bakery on the corner.
32|満員電車で沸かしたお湯で、終点の駅がスープを出している。|The last stop serves soup made with water heated by commuters.|倉庫で守った昔の豆が、今は町じゅうの給食に出る。|An old bean variety saved in the vault is now on every school menu.
33|あの透明な舟に乗って、親子で湖の底の宝探しをする。|Families ride the glass boat on treasure hunts across the lake bed.|基地の窓の前に、初めてオーロラを見た日を記す帳面が置かれた。|Visitors log their first aurora sightings in a book by the station window.
34|坂に変わる階段ができて、丘の楽団に大きなハープが加わった。|A full-size harp joined the hilltop band thanks to the stairs that flatten.|手すりの雨で満ちた池から、春はカエルの声が丘まで届く。|Each spring, frogs in the rain-fed pond can be heard all the way up the hill.
35|あの紫の空の下で育った子が、読書室で絵本の読み聞かせを始めた。|A child raised under the purple glass now reads picture books to others there.|銀の天井の下なら、日が暮れるまで電気をつけずに針に糸が通せる。|Under the silver ceiling, people can thread a needle unaided until dusk.
36|海底から届く雨の予報で、村の田植え祭りの日が毎年決まる。|A forecast from the seafloor sets the date of each rice planting festival.|波を追う船の常連は、近道よりも長く滑れる便を予約する。|Regulars on the wave boats book the longest glide instead of the shortest trip.
37|溶岩の音の地図を頼りに掘った温泉が、今は町の共同風呂だ。|A hot spring found with the lava sound map now feeds the public baths.|見習いの職人が、今もあの橋の石をたたいた音を聞き比べる。|Apprentices still compare recordings of taps on the old stone bridge.
38|初めて家を包んだ布の端切れを、今も冬のひざ掛けにしている。|Scraps of the first house wrap still keep knees warm in winter.|屋上の風に乗せて、今では毎朝パンが窓辺まで届く。|Fresh bread now sails from rooftop to windowsill on a scrap of flying cloth.
39|駅で車両をつないでも、赤ちゃんは終点までぐっすりだ。|Trains couple so gently now that sleeping babies snooze to the last stop.|昼休みに葉が閉じる時刻を、今は生徒が新任の先生に教えている。|Pupils now teach new teachers when the leaves fold for their midday rest.
40|手つきを習った子の器が、海の向こうの先生の食卓に並んだ。|Bowls from the young potter now sit on the teacher's table across the sea.|水族館の布に手を置けば、海で育つ同じ海綿に毎年触れられる。|Each year visitors touch the same growing sea sponge through aquarium cloth.
41|家族が増えるたびに壁をずらして、食卓はとうとう三軒分になった。|As families grew, they slid walls aside until one table spanned three homes.|丘の時計の針が生まれた日から進んだ分を、親子で歩くのが流行だ。|Families walk the arc the giant hand has traced since each child's birth.
42|風車の模型で光の足場を組む授業が、町の学校で始まった。|Schools now teach children to build light scaffolds on model windmills.|美術館を入れた箱が、週に一度は島の小学校に届く。|The museum in a box now visits the island school every week.
43|昔の海岸線を歩けるように、新しい道に貝殻が埋め込まれた。|Shells set into the new road let walkers trace the old shoreline.|あの苗の木陰で、未来の果物に合わせるお菓子を試作している。|In the young tree's shade, bakers test pastries to go with its future fruit.|次の手紙の晩に備えて、屋根裏に星を見る小窓が増えた。|Families have added attic skylights for the night the next letter arrives.
44|子どもの頃に渡った飛び石で、今は親が川の深さを教えている。|Parents show children how to judge river depth from the old stepping stones.|川底の通路に魚の腹の模様だけで名前を当てる遊びが生まれた。|Children in the river tunnel play a game of naming fish by their bellies.
45|地下の職人たちは、机が赤く染まると道具を片づけて帰る。|Workers underground know it's time to pack up when their benches turn red.|日を長く当てた枝の実が、毎年町で一番早いジャムになる。|Fruit from the sunlit branch makes the town's first jam each year.
46|今では蛇口に耳を当てれば、どの管を直せばいいか聞こえる。|A listener at the tap can now hear which pipe needs work.|上流の知らせを受けて、下流の町が春の渡し舟を出す。|The meltwater message tells the town downstream when to launch its spring ferry.
47|初めて工具を持つ子も、印をたどって自分の自転車を直せる。|Even first-time mechanics follow the marks to fix their own bikes.|鞄の花を一つ指すと、祖父がその旅の話をしてくれる。|Point to a flower on Grandpa's bag and he'll tell the story of that trip.
48|台風の真ん中で撮れた空の写真が、学校の天気の教科書に載った。|A photo taken in the eye of the storm now appears in school weather books.|夜の定期船は、鳥が眠る波を起こさないよう遠回りしている。|Night ferries take a wider route around the waves where seabirds sleep.
49|あの柱に、親と子の背丈が同じ高さで並ぶ日が来た。|Two marks on the old post finally line up, a parent's and a child's.|鍋から作った匙を一本ずつ持ち寄る日が、家族の集まる日になった。|Each guest brings a spoon from the old pot to the family reunion.
`);
echoes(`
50|画面越しに歌った百人が、仲間二人の銀婚式でまた歌った。|The online choir of a hundred sang again for two members' silver wedding.|橋の真ん中に、二人が初めて会った日の写真が飾られた。|A photo at the midpoint of the bridge shows the day its designers finally met.
51|空気で体を支える敷物を丸めて、今は旅先にも持っていける。|The bed that cradles sleepers on air now rolls up for trips away.|朝摘んだ花が箱に触れずに旅をして、海の向こうで開いた。|Flowers picked at dawn traveled on air cushions and opened across the sea.
52|岩の答えを待った子が、見つけた泉のほとりに茶屋を開いた。|A child who waited for the rock's answer now runs a teahouse by the spring.|未来の山脈に名をつけた学校では、毎年地面の高さを測っている。|The school that named the future mountains measures its elevation each year.
53|あの糸をほどいた子が、今は通学路の信号に新しい糸を織り込む。|The child who pulled the thread now weaves timing patterns for school crossings.|祖母が縫った小さな布が、新居でも朝の日差しを加減してくれる。|Grandma's patch of cloth still softens the morning light in our new house.
54|星の記録の最初の点と今日の点を、孫が細い線で結んだ。|A grandchild drew a fine line from the first mark on the star record to today's.|録音を聴けば、あの細い若木に鳥が巣をかけた春までわかる。|The forest recordings tell us just which spring birds first nested in that tree.
55|曲げても長さの戻る物差しが、島じゅうの仕立て屋を巡っている。|The ruler that always springs back to length makes the rounds of island tailors.|舟になるベンチの背もたれに、町の子が覚えた結び方が彫られた。|Local children carved a guide to knots into the back of the bench boat.
56|入学前の親子が、日向で机をばらして日陰で組み直す。|Before school starts, families take desks apart in sunlight to refit them.|鏡の自分に振り付けを教わった子が、初めて二人分の踊りを作った。|A child who learned with the delay mirror has choreographed a first duet.
57|秋の落ち葉を追って塔に着く散歩が、園児の毎年の楽しみだ。|Each autumn preschoolers follow the leaves to the hidden tower.|塔に続く光の線の下で、夜空の読み方を習えるようになった。|Beneath the line of light to the tower, visitors learn to read the stars.
58|昔の道路標識の横で、今の子たちは小川に紙の舟を流している。|Children float paper boats on the stream by the old road sign.|あの買い物メモの朝食が、近所の喫茶店の定番になった。|A breakfast from the old shopping list is now a café favorite.
59|年号の入った葉を押し葉にして、家族が一冊の暦を作った。|A family has pressed the dated leaves into a calendar of their own.|子守歌で工房を開けた子が、今はその歌を赤ちゃんに歌っている。|A child who sang the workshop open now hums the tune to a baby.
`);

// Space
echoes(`
60|探査車の記録をもとに、月の家に夜の冷え込みを知らせる鈴がついた。|Rover data now helps lunar homes ring a bell when a cold night is coming.|教室で地球を見た子が、今は月から母校へ朝の空を送っている。|A pupil who watched Earth rise now sends morning skies from the Moon to school.|探査車が拾った石でできた床に、月で生まれた子の足形が並ぶ。|A floor made from the rover's rock bears the footprints of Moon-born children.
61|役目を終えた衛星を見送る夜、子どもたちは小さな帆を折る。|Children fold little paper sails on nights when satellites come home.|光の帆を操る技を覚えた小さな衛星が、今は迷子の船を案内している。|Tiny satellites with sun sails now guide lost ships back on course.
62|流れ星の色を見て、何が燃えたか当てる星見の会ができた。|Stargazers have a new game of guessing what burned by the color of each meteor.|初めて天井で星を見た世代が、今は病室にも流星群を届ける。|The first ceiling stargazers now bring meteor showers to hospital rooms.
63|溝のついた宇宙の茶わんが、地球でも寝たまま飲めると評判だ。|Back on Earth, grooved space cups let people drink tea lying down.|宇宙の誕生会では、自分の年の数だけお茶の粒をつかまえる。|A birthday in space means catching one bead of tea for each year.
64|月の昼でも窓辺に座れるようになり、日よけの下にパン屋ができた。|A bakery now has window seats under the brick shade in the long lunar day.|レンガの壁の内側で育った子が、初めて自分の星の音を探し当てた。|A child raised by the brick shield has picked out a star's signal unaided.
65|水の壁越しに青い朝日が差す部屋が、今は基地の赤ちゃんの寝室だ。|The room where sunlight turns blue through water is now the station nursery.|氷で燃料を補う船が増え、基地に立ち寄るたび友達に会える。|So many ships refuel with ice that crew members meet old friends at every stop.
66|火星の孫からお返しに届いたのは、温室で初めて雨を降らせた日の香りだ。|A grandchild on Mars sent back the scent of the first rain in the greenhouse.|火星の食堂で影がスプーンの絵に届くと、今も子どもが一番に並ぶ。|The children line up when the sundial shadow touches a painted spoon.
67|結晶のレンズで拾った雲の模様が、今では旅先の天気予報に出てくる。|Cloud patterns from the crystal lens now appear in forecasts for travelers.|骨の育つ形をまねた軽い支えで、庭まで歩ける人が増えた。|Light braces modeled on growing bones help more people walk to the garden.
68|月の庭師が育てた最初の木が、今は広場で結婚式を見守っている。|The lunar gardener's first tree now shades weddings in the square.|地下街の鏡に朝日が差すと、焼きたてのパンが店に並ぶ。|Fresh loaves go on sale when the first sunlight hits the underground mirror.
69|海の色が変わる日を、港の子たちは春休みの始まりにしている。|For children at the port, spring break starts when the sea changes color.|地図を見て休ませた湾から、大きく育った魚が隣の町にも届く。|Fish raised in the sheltered bay on that map now feed the next town too.
70|洞窟で眠っていた種の一つが、月の食卓に昔の豆料理を戻した。|A seed from the cave has brought an old bean stew to dinner tables on the Moon.|洞窟の実験をまねて、糸と玉で月の重力を測る自由研究が人気だ。|Pupils copy the cave experiment with a ball and string to measure lunar gravity.
71|火星の旅人は、二つの月の合図で時計を合わせてから家路につく。|Travelers on Mars set their watches by both moons before heading home.|火星の月で船を直す間に、隣の月から焼きたてのパンも届く。|While one Martian moon fixes a ship, fresh bread arrives from the other.
72|あの渦が赤くなった日の映像が、今も木星の天気の授業を始める合図だ。|A film of the vortex turning red still opens every class on Jupiter's weather.|水槽で渦を作った子が、今は木星探査の仲間に加わった。|A child who made swirls in the tank has joined the team exploring Jupiter.
73|宇宙港を結ぶ橋の真ん中で、両側の店が交代で朝市を開く。|Shops from each spaceport take turns running a market halfway across the bridge.|雲の中の観測台から、学校の理科室に初めてひょうの粒が届いた。|The school lab has received its first hailstone from the platform in the clouds.
74|足元を照らす街灯の下、ふたつの町で天の川を眺める夜が増えた。|With the lamps angled down, both towns see the Milky Way more often.|星の形が同じ町同士で、通学路までそっくりな友達が見つかった。|In the two star-shaped towns, pen pals discovered identical walks to school.
`);
echoes(`
75|古い宇宙船の窓をたどり、トマトのつるが船尾まで届いた。|Tomato vines now run from the cockpit windows all the way to the stern.|船窓で作った望遠鏡を使って、子どもが真っ先に帰りの船を見つける。|Children spot returning ships first through the old porthole telescope.
76|土星の氷の音を小さく流すと、船で生まれた子がよく眠る。|Children born on ships fall asleep to the soft patter of Saturn's ice.|土星の氷の山の模型ができて、子どもが影の長さを歩いて測る。|Children pace out the shadows on a scale model of Saturn's ice peaks.
77|あの公園で遊んだ子は、初めて月に来た日も迷わず家に着けた。|A child who knew the park found the way home on the very first day on the Moon.|月の町と同じ名の船に、住民が作った小さな町の模型が飾られた。|The ship now carries a model of the Moon town it was named for, made by locals.
78|盾の陰で守ったカメラが、今日も海の向こうの台風を追っている。|The camera saved by the shield still tracks storms across the ocean.|オーロラの予報が出ると、町のパン屋が夜食の準備を始める。|An aurora forecast is the local baker's cue to start a batch of midnight snacks.
79|船と地球で同じ日に咲く花を囲んで、今も家族でお茶を飲む。|Families still share tea by video when flowers open on Earth and aboard ship.|船の子どもは、誕生日のたびに今年何度目の麦刈りか数える。|On birthdays, children on board count how many harvests they've seen that year.
80|地球と月の中間で生まれた子が、今は同じ救護所で働いている。|A baby born halfway to the Moon grew up to work at that same clinic.|乗り継ぎの駅に、月と地球の家族が昼食だけに集まるようになった。|Families from Earth and the Moon meet at the transfer stop just for lunch.
81|火星へ引っ越す人に、地球の友達があの花の香水を贈ってくれた。|Friends on Earth give travelers a little Mars blossom perfume before they move.|火星で初めて花が咲いた木の子孫に、子どもの秘密基地ができた。|A tree grown from the first blossom on Mars now holds a secret treehouse.
82|氷の下の波を聞き分ける遊びが、地球の音楽の授業に加わった。|Music classes on Earth play a listening game with waves from beneath the ice.|氷が動く地図を見れば、観測隊が今夜テントを張る場所も決まる。|The map of shifting ice now tells survey teams where to pitch camp each night.
83|あの運動場の幅跳びでは、着地までに一回転する子もいる。|At the low-gravity field, some children turn a full somersault before landing.|地球の重さの坂を上りきると、故郷の町の写真が待っている。|Climb the hill set to Earth gravity and a photo of your hometown awaits.
84|探査船の写真で太陽を探す遊びを、孫と一緒に始めた。|Grandparents and grandchildren hunt for the Sun in the probe's latest pictures.|氷の星の小さな月に名前を贈った子が、今はその軌道を調べている。|The child who named the icy world's tiny moon now studies its orbit.
85|朝日に追いつく列車で、何十年ぶりかの同窓会が開かれた。|Old classmates held their first reunion in decades on the sunrise train.|野菜を運ぶ列車で、今は収穫した農家の手紙も届く。|The vegetable train now brings a note from the grower in every crate.
86|金星の風を読むこつが、地球を一周する気球の旅に役立った。|Lessons from the winds of Venus helped a balloon circle Earth.|金星の気球が奏でた低い音が、今は地元の合唱団を支えている。|A local choir now sings to the low chord first heard on the Venus balloon.
87|月で育った子が地球に来て、覚えたとおりの波で遊べた。|A child raised on the Moon knew just when to jump the waves on Earth.|月の地下で凧を揚げたい子は、まず木の葉の動きを見る。|Children flying kites underground on the Moon check the leaves for wind first.
88|あの一滴をくんだ浜に、今の船の位置を示す小さな星図がある。|A star chart on the beach where the drop was taken shows the ship's position.|宇宙へ送った声の主が、孫に自分の笑い声を当ててもらった。|A grandchild picked out Grandpa's laugh in the street sounds sent to the stars.
89|彗星と旅する港では、太陽に近づく季節だけ露店が出る。|At the port riding a comet, market stalls open only when the Sun draws near.|彗星が戻る日を、今は港の子どもたちが太鼓で知らせてくれる。|Children at the port now drum out the news of the comet's return.
90|遠い星の海の色を映す時計が、学校の理科室に置かれた。|The science classroom has a clock that keeps time by a distant ocean's colors.|あの星の雲を追って育った子が、初めて遠い惑星の雨を予報した。|A child who watched those clouds now forecasts rain on another world.
91|地球と火星の子が考えた踊りが、今は両方の学校の運動会に残る。|Schools on Earth and Mars still dance the steps their pupils made together.|火星の返事を待つ間の歌に、今年は初めて赤ちゃんの声が入った。|This year a baby joined the song that fills the wait for light from Mars.
92|あの長い食卓の端には、地球と月のパンの焼き方が並んでいる。|The long table holds bread recipes from Earth and the Moon side by side.|月が自分の背丈ほど遠ざかった日に、駅の窓辺で記念写真を撮る。|People pose at the station when the Moon has drifted a whole body length away.
93|古い探査船が見つけた小惑星の間に、新しい船の通り道ができた。|Ships now follow a lane through the asteroids the old probe discovered.|親子の探査船が互いを撮った写真が、学校の廊下に並んでいる。|Portraits the two probes took of each other line the school hallway.
94|月のつる草の下に、日差しを気にせず遊べる砂場ができた。|Moon children have a shady new sandbox beneath the vines.|葉のトンネルを通って、今朝もお隣から焼きたてのパンが届いた。|Fresh bread came through the leafy tunnel from next door again this morning.
95|あの星より古い一粒の模型に、子どもが入って中を見られる。|Children can step inside a model of the tiny grain older than its star.|あの金色の輪を写した結婚指輪が、星を旅する二人に届いた。|Two space travelers received wedding rings modeled on those rings of dust.
96|地球を回った歌を、今は朝が来た順に学校が歌いつなぐ。|Schools pass the song around Earth in the order that morning reaches them.|あの夜を覚えている人が、毎年一晩だけ庭を星見の席に開放する。|People who remember that night open their gardens to stargazers once a year.
97|雨の森を歩いた子が、火星の庭で葉から水が落ちる音を再現した。|The young visitor recreated the sound of drops on leaves in a garden on Mars.|地球の波をまねた砂の絵を、今では火星の学校で習える。|Schools on Mars now teach children to draw Earth's wave patterns in sand.
98|船で生まれた子は、小川をひと回りできると一人で学校に行く。|Once they can follow the stream full circle, children walk to school alone.|図書館に増えた棚の一つは、船の子どもだけで書いた図鑑でいっぱいだ。|One new shelf holds nothing but field guides written by children on the ship.
99|衛星の古い写真と同じ形の雲を、孫と探すのが朝の楽しみだ。|The grandkids and I look for clouds that match the old satellite photo.|二枚の地球をまねて、毎年同じ日に同じ窓から写真を撮る。|Families copy the Earth photos with yearly shots from the same window.
`);

// Culture
echoes(`
200|静物画のスープを頼むと、今はあの夜と同じ青い器で出てくる。|The soup from the painting still comes in the same blue bowl.|虫の声と弦の音を聴き分けた子が、今は庭で楽団を指揮している。|A child who heard crickets among the strings now leads the garden orchestra.
201|空白の八小節を、家族ごとに違う子守歌にして歌い継いでいる。|Every family sings a different lullaby to fill the missing eight bars.|あの日の拍手のリズムをまねると、駅のピアノも返事をする。|Clap the rhythm of that first encore and even the station piano answers.
202|映画の魚が飛び込んだ岸で、今は子どもが本物の魚を数えている。|Children count real fish by the bank where the movie fish once leapt in.|あの帆を縫った人の孫が、つなぎ目に合わせて海の映画を撮った。|The sailmaker's grandchild shot a seascape to match the seam in the old screen.
203|駅の本屋に並ぶ短い話を、今は沿線の高校生が書いている。|Students along the line now write the station bookshop's one-stop stories.|日記の最初と最後のページを書いた人が、同じ駅でやっと会えた。|The first and last writers in the diary finally met at the station.|駅の図鑑に昔書き込んだ巣に、今年もひなが顔を出した。|Chicks peep out of a nest marked long ago in the station bird guide.
204|あの包丁のリズムで踊った子が、今は同じ拍子で朝の野菜を刻む。|A child who danced to the kitchen beat now chops breakfast vegetables in time.|雨音の地図を頼りに、舗装の下で眠っていた小川を見つけた。|The map of rain sounds led neighbors to a stream hidden under the paving.
205|宇宙の結婚式では、花束のひもを二人でほどくのがお決まりになった。|Newlyweds in orbit now untie a floating bouquet together.|宇宙港の見送りの窓に、あの劇と同じ筆跡で「またね」が浮かぶ。|The farewell from the play floats in the spaceport window in ink.
206|手袋で初めて作った器に、今は自分の子どものおやつを盛っている。|A new parent serves snacks in the first bowl they made with the gloves.|上着の袖を直す手袋に、四代目が覚えた縫い方も加わった。|The mending gloves now know a stitch added by the fourth owner of the jacket.
207|あの夢の猫の絵が、朝市の入り口の看板になった。|The cat from the old dream portrait now welcomes shoppers to the market.|夢の中で鐘の音が雪に見えた人が、眠りの展示の案内役になった。|A dreamer who saw snow at the sound of a bell now leads sleep tours.
208|幕間のお茶の屋台は、葉の影を見てお湯を沸かし始める。|Tea sellers watch the leaf shadows to know when to boil water for the interval.|風で飛ぶ竜の小さな人形を、町の子は卒業するときに作る。|Children build tiny wind-powered dragons for graduation.
209|地球を一周した踊りの一歩目が、港の朝の体操に残った。|The first step of the dance around Earth lives on in the harbor morning workout.|踊った人たちの靴音を、今も駅の発車の合図に使っている。|The dancers' footsteps still signal departures at the station.
210|月の滞空記録が伸びるたび、応援歌に短い節が増えていく。|Every lunar hang time record adds another verse to the team song.|あの日一番小さかった選手が、今は小さな選手に最初の球を渡す。|The youngest player from that first game now hands the ball to each new child.
211|サンゴの暦についた最初の印を記念して、毎年浜を掃除する。|The first date on the coral calendar has become an annual beach cleanup day.|祭りの服を孫に譲ると、裾に新しいサンゴの枝が一本増えた。|A new branch grew on the hem as the robe passed to a grandchild.
212|放送の日に起こしたパン種を、今でも近所で分け合っている。|Neighbors still share the bread starter they made on the day of the broadcast.|遠くの森から届く土の香りで、街の子が雪解けの日を言い当てる。|City children can tell when distant forests thaw by the scent of the soil.
213|小説に出た湿地で、読者が毎年同じ鳥の家族を迎えている。|Readers return to the wetland in the novel to greet each generation of birds.|小説の続きを読める席が、今も路面電車の一番後ろにある。|The back seat of the old tram is still the place to read the latest chapter.
214|公園のベンチに座ると、昔は読まれる側だった子が続きを聞かせてくれる。|Children who once listened on the bench now read the secret chapter to visitors.|池の物語で旅をした魚に、下流の町の子が続きを書いた。|Children downstream wrote the next chapter of the pond fish story.
215|港町の千の窓を見終えた人が、登場人物全員の名簿を作った。|A fan who saw all thousand windows made a list of every character.|劇を見た人同士が会うと、今もまず互いの靴を見て笑う。|Fans of the play still glance at each other's shoes and smile when they meet.
216|月の音楽堂で練習する子は、遠い星の電波に合わせて拍を取る。|Young musicians at the Moon hall now practice to the pulse of a distant star.|あの合唱で眠った赤ちゃんが、今は子守歌を歌う側だ。|A baby who slept through the first concert now sings in the lullaby choir.
217|毎年春の訪れを告げるのは、マイクで魚の恋の歌を聞いた子どもだ。|Each spring begins with a child hearing a fish love song on a borrowed mic.|舟を借りると、前の読者がおすすめの一冊を座席に残してくれている。|Borrow a boat and you'll find the last reader's favorite book on the seat.
218|あの席で出会った二人は、記念日に同じ星座のゼリーを作る。|The couple who met at that table make the same starry jelly on each anniversary.|あの晩の種から育った木の実だけで、次の食事会が開けた。|Trees grown from the dinner seeds bore enough fruit for a new feast.|虹の飴をのぞいた子が、今は光を教える授業で同じ飴を配っている。|A child who saw rainbows in the candy now hands it out in lessons on light.
219|クジラを呼ぶ口笛を、祭りの前に子どもたちが下の学年に教える。|Older children teach the younger ones how to whistle for the whale.|光のクジラが潮を吹くと、港の食堂は満潮の定食を出す。|When the light whale spouts, the harbor café serves its high tide special.
220|天井に残された一番最初の靴跡を、踊り手が今も目印にしている。|Dancers still aim for the very first shoe print on the ceiling.|羽根の踊りを習いに来る子は、自分で拾った一枚を持ってくる。|Each new student brings a feather they found to the first dance lesson.
221|あの絵に沿って花を植えた道に、倉庫の種から育った花も咲いた。|The pollen trail garden now blooms with flowers raised from the vault's seeds.|古い傘の花粉の絵を写して、雨の日の通学かばんに縫いつける。|The pollen print from old umbrellas now decorates school bags for rainy days.
222|火星から届く謎を最初に解いた子が、今夜は探偵役で登場する。|The first child to solve a puzzle from Mars plays the detective tonight.|地球と火星のやりとりにぴったりの時間で開く茶葉ができた。|A new tea takes just long enough to steep for a reply from Mars.
223|千の挨拶の歌を聞くと、今も歌い手のふるさとがわかる。|You can still tell where singers grew up from the greetings they sing.|夜空を見上げて星を指すと、百の名前を歌ってくれる星図ができた。|Point to a star in the night sky and a new chart sings its hundred names.
224|博物館のおにぎりが、今は遠足の朝の売店で真っ先に売り切れる。|The museum rice ball sells out first on the morning of every school trip.|展示室の隣で採れた米を、孫と祖母が一緒に握っている。|A child and grandmother shape rice balls from the paddy beside the gallery.
`);
echoes(`
225|あの猫の映画館には今も、お昼寝つきの切符がある。|The cinema that screened the cat film still sells tickets with a nap included.|芽が出る前の雨音を覚えた子が、今は苗を育てている。|A child who learned the sound of rain before a seed sprouts now runs a nursery.
226|朝の散歩で、親子が歩道の夕焼けと本物の朝焼けを見比べている。|Families compare the sunset on the pavement with the real dawn above.|あの雲の絵の端に、今年の空の色を塗る子が選ばれた。|A child was picked to add this year's sky to the edge of the cloud painting.
227|たこにつけた願いがかなうと、広場に小さな明かりが一つ増える。|Each wish that comes true from the kite adds a light to the square.|たこが拾った星くずを見に、今も理科の遠足がやってくる。|School trips still come to see the ancient dust the kite caught.
228|窓の開け方で曲が変わる家に、楽譜のついた窓枠ができた。|Musical windows now come with sheet music carved into their frames.|帰りの電車の低い音に合わせ、駅前で合唱の練習が始まる。|The hum of the evening train gives the station choir its starting note.
229|迷路で覚えた冗談を、自分の子に初めて聞かせる日が来た。|The first maze visitors now tell their children the jokes that got them out.|迷路の星を頼りに道を探した子が、今は船を港に案内する。|A child who steered by stars in the maze now guides ships into port.
230|灯台の階段に、二人の詩が一段に一行ずつ刻まれた。|The lighthouse stairs carry the poem, one line on each step.|青い葉から生まれた色の名前が、町の色鉛筆の箱に並んでいる。|The local pencil box lists the names the poet gave the blue leaves.
231|鳥の目印を結んで歩くと、湖を一周できるようになった。|A walk following the bird beacons now takes you around the whole lake.|お弁当箱のふたの裏に、これまでの贈り主の名前が並ぶ。|The underside of each lunch box lid bears the names of past givers.
232|鏡に誘われて楽器を始めた人だけで、楽団が一つできた。|Players inspired by the mirror now fill a whole orchestra.|鏡に映った街に引っ越した人から、同じ景色の絵はがきが届いた。|A mover sent a postcard of the exact view once seen in the mirror.
233|小惑星の舞台で絹が地球のように垂れる仕掛けができた。|A stage trick on the asteroid now makes silk hang as it does on Earth.|劇団から光の帯が届き、初舞台を迎える子に手渡された。|The troupe sent a sash of light back for a child's stage debut.
234|干潟のカニの足跡が、町の絵の具の箱の模様になった。|The crabs' tracks now decorate boxes of paint made in town.|次の砂絵が浜に現れる時刻が、港の時計に加わった。|The harbor clock now tells when the tide will reveal the next picture.
235|折りたたんだ街で育った子が、初めて出会う地球の路地を懐かしんだ。|A child from the foldaway town felt at home on a first walk down an Earth alley.|屋台街と一緒に旅する子が、どの浜にも友達を作った。|Children traveling with the pop-up stalls now have friends on every beach.
236|若木の低い音を聞いて水をやった場所が、今は涼しい林だ。|The saplings watered at the sound of a low note are a shady grove now.|土の中のリズムをまねた子守歌を、街の子も歌っている。|City children sing a lullaby to the rhythm of the forest floor.
237|一緒に空に描いた花が、毎年二人の誕生日のケーキを飾る。|Their shared birthday cake still carries the flower they painted in the sky.|海流の絵を覚えていた子が、今は魚の通り道を船に教えている。|A child who memorized the sky map now helps boats avoid shoals of fish.|月の子が描いたうさぎの耳は、今も地球の祭りで人気のお面だ。|The rabbit ears drawn by Moon children are a favorite festival mask on Earth.
238|その一ページから聞こえる祖母の笑い方が、孫にそっくりだ。|The laugh on Grandma's page sounds just like her grandchild's.|あの一枚の手引きの余白が、弟子の工夫でいっぱいになった。|Apprentices have filled the margins of the old guide with tricks of their own.
239|遠い星の青い屋根を目印に、今日も船が家に帰ってくる。|Boats find home by roofs painted the blue of a distant sky.|旅に出た人が、星図の隅に本物の夕暮れの写真を貼ってくれた。|Travelers have pasted a photo of the real sunset beside the star chart.
240|漫画の傘と同じ直し方を頼める店が、駅前にできた。|A shop at the station mends umbrellas just like the one in the comic.|漫画をまねた手紙が、本当にひ孫の子どもへ届いた。|A letter inspired by the comic really did reach a great-great-grandchild.
241|夢の中の仲間が集まる日は、あの鈴を玄関につるしておく。|Friends from the dream hang the same bell by the door for reunions.|夢の花にそっくりな一輪が、朝の園芸会でとうとう咲いた。|The garden club finally grew a flower just like the one in the dream.
242|あの氷の泡の映像に、今日の空を重ねて見る授業がある。|Classes compare today's sky with the one in that tiny ice bubble.|雪の宮殿の掃除当番には、親子で通う人もいる。|Families now take turns sweeping fresh snow from the palace steps.
243|二つの砂時計の砂が落ちきる間に、地球と月の子が手品を競う。|Children on Earth and the Moon race the twin sandglasses with magic tricks.|飛び入りで出会った二人が、今年は自分たちの劇を持ってきた。|Two guests who met on stage have returned with a play of their own.
244|夏の部屋で作った氷菓子を、隣の冬の部屋で保存している。|Ices made in the summer room keep all year in the winter room next door.|香り月のお茶会では、同じ木の花を浮かべた果汁が出る。|Tea guests now sip fruit juice topped with flowers from the same tree.
245|小さな地球で遊んだ子が、今は本物の街の予算を決めている。|A child who ran a tiny Earth on the phone now helps set a real town budget.|昔のスマホと同じ場所から、家族が毎年大木の写真を撮る。|Families photograph the tree each year from the spot in the phone picture.
246|お辞儀を交わした二人の家族が、今は次の一歩を送り合う。|The families who exchanged those bows now trade the next steps of the dance.|あの二人の回り方を、星をまたぐ初めてのダンスで習う。|Every first dance lesson across the stars now includes that turn.
247|昔の通知音を聞くと、スマホを知らない子まで歌い出す。|Children who've never seen a phone sing along at the sound of its chime.|歌の終わりに、孫が今朝の浜の波を録って足した。|A grandchild added this morning's waves to the end of the song.
248|案内役だった一粒の種が育った木の下が、次の見学会の集合場所だ。|The next tour meets under the tree grown from the seed that led the first.|光の魚が泳いだ道を、今は夜の帰り道に子どもがたどる。|Children follow the old light fish route home at night.
249|あの席で眠った子が、今は大勢の前で同じ子守歌を歌う。|The baby who slept in that seat now sings the lullaby to a full hall.|あの木の種を育てた人たちが、新しい木陰に集まった。|People who planted the old tree's seeds have gathered in their own new shade.|あのミント色の案内役が、今度は自分で最後の席に子どもを招いた。|The little mint guide has invited a child to take the last seat this time.
`);

// Society and the economy
echoes(`
250|最初のドリルで作った二つ目の棚も、貸し出す道具でいっぱいだ。|A second shelf built with the first drill is already full of tools to borrow.|初めての収穫を祝った食卓が、駅前の結婚式にも使われている。|The table from the first harvest feast now hosts weddings by the station.
251|自転車の直し方を教わった子が、今では券一枚で二人に教えている。|One child from the bike lessons now teaches two neighbors for a single ticket.|朝の手伝いに救われた親が、今は向かいの家に朝食を届けている。|A parent who once needed a morning off now takes breakfast across the street.
252|仮の街で選んだベンチが、今は本物の木の下でいつも満席だ。|The bench chosen on a virtual walk is always full under a real tree.|古いレシートを並べて、家族で街灯が増えた道をたどった。|A trail of old receipts helped one family trace the spread of streetlights.|積み木の橋を考えた子が、自分の子を橋の遊び場に連れてきた。|The designer of the block bridge now brings her own child to play there.
253|冷蔵庫の果物が熟れた頃に、近所の人がジャム用の瓶を持ってくる。|When fruit in the shared fridge ripens, neighbors turn up with jam jars.|あのベンチで出会った二人が、毎年記念日にはそこで充電している。|A couple who met on the charging bench return to plug in on each anniversary.
254|荷物に本を添える車が、今は読み終えた本も次の家へ運んでくれる。|The parcel van now passes finished books on to the next household.|何度も川を往復した箱に、子どもが港ごとの絵を描き足した。|Children have painted every port on a crate that keeps going up and downriver.
255|片手で使える調理台で、赤ちゃんを抱いたままスープを混ぜられる。|The one-handed kitchen lets parents stir soup with a baby on one arm.|古いモーターで水をやった苗が、工房の屋根を越えた。|The sapling watered by the old fan motor has grown taller than the workshop.
256|同じ食卓で勉強した親子が、今は二人で夜の教室を開く。|A parent and child who shared homework at dinner now teach an evening class.|町の実験室で作った雨よけが、通学路のバス停に並んだ。|Rain shelters designed at the local lab now line the school bus route.
257|川で泳げた日の記録をたどって、三世代で泳げる夏の日を決めた。|Swim calendars helped three generations pick a summer day to meet in the river.|木陰で節約した電気の分だけ、図書館の開館時間が延びた。|Power saved by the trees now pays for extra hours at the library.
258|教室の酵母で焼いたパンが、今も宇宙船の朝食に出る。|The crew still eats bread made with yeast from the classroom experiment.|あの庭の香りを頼りに、船に小さな雨の庭を作った。|The soil scent inspired a little garden aboard ship with its own rain.
259|宿に残した散歩道のメモに、帰ってきた旅人が新しい店を書き足した。|A returning guest added a new shop to the walking notes left years ago.|宿帳のレシピが一周して、故郷のスープに知らない香辛料が加わった。|After a trip around the world, the inn's soup recipe came home with a new spice.
260|教室に広げた部屋が、週末は孫たちの大きな寝室になる。|On weekends, the room that grew into a classroom sleeps all the grandchildren.|昔の家の位置を示す石の上で、今はカワセミが魚を待っている。|A kingfisher waits for fish on the stone marking the old site of the house.
261|登校前の試合で使った通りに、今は親子の得点板が立っている。|The street where children played before school now has a family scoreboard.|朝市で会う農家に、子どもが自分の育てた野菜を初めて見せた。|A young gardener brought a first harvest to show the market farmers.
262|木の上の宿で交わした約束を守り、子どもの代も森を見回る。|The next generation still patrols the woods to keep a treehouse promise.|椅子の名札を頼りに、木が育った森を訪ねる旅が始まった。|Families trace the labels on their chairs back to the forest.
263|地球の夜食が月で朝ごはんになり、今ではお互いの味で一日が始まる。|Both markets now start the day with a dish from the other world's night menu.|開店ベルを聞いて育った子は、音だけで船の大きさを当てられる。|Children raised on the market bells can tell the size of each ship by ear.
264|転入を手伝った小鳥のAIが、同じ家族の孫の入学を案内した。|The AI bird that helped a family move now guides a grandchild into school.|引っ越しの手順を描いた地図に、先輩家族がランチの店を書き込んだ。|Past movers have marked the best lunch stops on the map of town errands.
265|波で光る市場の隅に、同じ電気で氷を作る小さな店ができた。|A stall at the wave-lit market now makes ice with the same power.|広場の水路を通る魚の数が、毎朝黒板に書かれている。|Every morning a chalkboard lists the fish count from the town square canals.
266|昔住んだ家の住所の歌を、兄弟が久しぶりに最後まで歌えた。|Two brothers remembered every note of the address where they grew up.|星で書いた古い宛先に、転校前の仲間から同窓会の案内が届いた。|An old address written in stars has brought a school reunion invitation home.
267|雨水の目盛りを読んで育った子が、今度は広場で水の授業をする。|A child who read the water marks now teaches the class in the square.|草がほぐした土に、雨がやむたび小さな白い花が咲く。|White flowers appear after rain in the soil loosened by grass.
268|一週間借りた店の奥に、次の人が商売を試せる区画を作った。|Behind the old trial shop, a new stall offers beginners a week of their own.|百歳違いの二人が、年の離れた仲間を探す相談所を開いた。|The partners a century apart now introduce founders of different ages.
269|ドローンが避けた枝の上に、鳥の巣がもう一つ増えた。|A second nest has appeared on the branch the drones fly around.|空で荷物を渡す瞬間を見に、今では屋上に見学席がある。|A rooftop gallery now gives visitors a view of the midair parcel handoff.|薬が届く窓辺の小さな港に、飲み終わった瓶を返す棚がついた。|The little medicine dock at the window now has a shelf for returning bottles.
270|月の家族切符に、初めて地球に降りるひ孫の名が加わった。|The Moon pass now lists a great-grandchild on a first visit to Earth.|空席待ちで知り合った二人が、今度はそろって月の席を予約した。|Two strangers who met on standby now book seats to the Moon together.
271|地下で冬を越した桃が、今年も春一番の市に並んだ。|Peaches kept underground through winter are on sale at the first spring fair.|市役所が近い地下鉄の駅で、結婚届を出した二人に拍手が起きた。|Subway riders cheered a couple coming out of the station registry office.
272|初めての失敗作が、今は発明教室で一番よく触られる見本だ。|The first failed invention is now the most handled object in the workshop.|休みの午後に練習を始めた合奏団が、今年は初めて町の外で演奏した。|The band that met on free afternoons played its first concert out of town.
273|夏の住民が提案した屋根の下で、今は冬の朝市が開かれる。|The roof a summer resident suggested now shelters a winter market.|移った家でも同じ場所に本棚があり、子どもがすぐに絵本を見つけた。|With the old layout in the new house, the children found their books right away.
274|昔の値札を見て弟子入りした人が、自分の店に初めての作品を飾った。|An apprentice drawn in by the old tag now displays a first piece too.|あの靴が孫の足にぴったりで、まだあと五回は直せるそうだ。|The shoes fit a grandchild now. The tag says they have five repairs left.
`);
echoes(`
275|地球と宇宙で一緒に朝食を作るための家族の料理本ができた。|The family wrote a cookbook for making breakfast together on Earth and in orbit.|平日に空いたプールで泳いだ子が、今は同じ曜日に泳ぎ方を教える。|A child who swam on quiet weekdays now teaches swimming on the same day off.
276|海を巡る畑の到着に合わせ、港ごとに違う野菜のスープが出る。|Each port serves its own soup when the traveling farm arrives.|あの日種を分けた畑に、今度は孫の世代が種を取りに来た。|A new generation has come to collect seeds from the first floating garden.
277|借りた人のひと言を集めた小さな本が、図書館で一番の人気だ。|A little book of borrowers' tips is now the library's most popular loan.|ベンチを直した人の名が並ぶ板に、子どもの名前も加わった。|The bench now bears a child's name among the borrowers who fixed it.
278|玄関の金属の模様を見比べて、同じ小惑星から来た家を探している。|Children match patterns on doors to find houses from the same asteroid.|借りた金属がどんな形を旅したか、今は図書館で調べられる。|The library now lists every shape a borrowed sheet of metal has taken.
279|食堂の列で生まれた案を、今もお盆の裏で読める。|Ideas born in the lunch line now appear on the backs of trays.|模型で場所を選んだ橋を渡ると、家で朝のお茶を一杯余分に飲める。|The bridge moved on the model saves enough time for an extra cup of tea.
280|星を移りながら学んだ人が、三つの空を比べる授業を始めた。|A former student who moved between planets now teaches a class on three skies.|教室で再会した二人は、今度はそろって卒業制作を出した。|The old classmates who met again turned in a joint graduation project.
281|柱の下を渡った動物の足跡を、朝の食卓から数えられる。|At breakfast, families count the tracks left under the houses overnight.|舟を並べて出勤する人たちが、水辺に小さな朝の食堂を開いた。|Rowing commuters opened a little breakfast stand at the water's edge.
282|あの手すりに指が届いた日を、家族が成長の記録に残している。|Families now mark the day a child can first reach the adjustable rail.|工場の切れ端で作った積み木が、学校を巡っている。|Building blocks made from workshop scraps are passed from school to school.
283|帰り道に何年も聴いた曲を、夕方の通りで親子が初めて一緒に弾いた。|A family played the tune they heard for years on the walk home.|店先の花に沿って歩くだけで、次の季節の色がわかる。|A walk along the shopfronts gives a preview of next season's colors.
284|地面の下に眠る夏の熱を測る役を、今は孫が引き受けている。|A grandchild now checks how much of that summer's heat remains underground.|ゆっくり育つ木の下に、家族みんなが座れる長い椅子ができた。|A long bench now fits the whole family under the slow-growing tree.
285|給料の基準になった定食を、星ごとに食べ比べる旅が人気だ。|Travelers compare the meal used to set wages on each world they visit.|電気代を比べた仲間が、星をまたいで節電グッズを売る市を開いた。|Workers comparing bills now sell energy-saving devices across planets.
286|あの切符で家族が歩いた道に、小さな初代の校門が戻ってきた。|The old school gate is back on the route families walk with their passes.|帰省のたびに育てた木の下で、今は遠くから帰る人を迎えている。|People wait under the homecoming trees to greet travelers from far away.
287|朝食の大きな卓に、昔ここで朝ごはんを食べた子が椅子を作った。|A child who grew up at the long table has built a new breakfast chair.|みんなで使ったそりの裏に、雪の降った年がずらりと刻まれている。|The shared sled has a year carved underneath for every winter it saw snow.
288|列車の帆が見えると、畑の人が駅まで野菜を運び始める。|Farmers head for the station with their produce as soon as the sails appear.|風がつないだ草原を、今年初めて馬の群れが端から端まで歩いた。|A herd of horses crossed the full sweep of the wind-sown grasslands this year.
289|訓練で広げた坂道が、今は双子のベビーカーのお気に入りの道だ。|The ramp widened after the drill is now a favorite route for double strollers.|仮の街で仲良くなった店の人が、本物の引っ越しの朝にパンをくれた。|A baker from the virtual town brought real bread on moving day.
290|船の窓辺に、先祖が選んだ星雲を描く小さな画帳が残った。|A sketchbook of the family nebula rests by the window their ancestors chose.|先祖が残した海辺の一日を、家族は朝の貝拾いから始めた。|The family started their inherited day at the beach by gathering shells at dawn.
291|工事の道を変えて残した木が、今は並木道で一番広い木陰を作る。|A tree saved by rerouting the works now casts the widest shade on the avenue.|あの日旅人役をした人の絵が、今も手続きの最初の案内だ。|A drawing from the visitor trial is still the first thing newcomers see.
292|山の雪解けを聞いた子が、今は下流の学校に春の水位を知らせている。|A child who heard the snow melt now tracks spring floods for local schools.|潮に合わせて開く門を通り、今年も小さなカニが浜に戻った。|Tiny crabs have returned through the gates that open with the tide.
293|録音を残した人の孫が、同じ言葉を次の誰かに吹き込んだ。|A grandchild recorded the same kind words for someone else to hear one day.|昔の織り機で織った布が、今の子どもたちの通学かばんになった。|Children carry school bags made from cloth woven on the old loom.
294|ツバメの名を選んだ世代が、今は巣立ちの日を町の暦に記している。|The founders of Swallow Town mark each year’s first flight on the calendar.|街の名が変わっても、駅では昔の名前が挨拶として返ってくる。|People at the station still greet you with the town’s old name.
295|橋を渡ったことのある人に、宇宙船から銘板と星の写真が届いた。|People who once crossed the bridge got a photo of its plaque among the stars.|百本の小さな橋を全部渡る親子の旅が、今年で二周目に入った。|A family walking all hundred little bridges has started a second round.
296|新居を案内された家族が、今日は隣に来た人と一緒に町を歩く。|A family greeted on moving day now shows the newest neighbors around town.|床下の箱で育てた部品で、孫が初めて自分の机を直した。|A grandchild fixed a desk for the first time with parts grown under the floor.
297|コップから水道の歴史を調べた子が、今は水源を案内してくれる。|A child who traced a glass of water in the archive now leads spring tours.|昔の案をもとに作った広場で、次の街の計画を話し合っている。|People meet in a square built from the old proposal to plan the next town.
298|海のない星の子どもたちから、初めて作った波の歌が届いた。|Children on the world without seas have sent us their first song about waves.|二つの影が重なる頃、遠い星の子たちが木陰でお昼を食べる。|When the twin shadows meet, children on that world eat lunch under the trees.
299|名簿に最初に載った家族から、新しい星の朝ごはんの写真が届いた。|The first family on the list sent a photo of breakfast on their new world.|丘の森を見つけるのは、帰ってくる船の一番小さな子の役目だ。|The youngest child aboard gets to call out the first sight of the forest.|街の灯りが消える晩には、今も屋上に家族の毛布が並ぶ。|Families still spread blankets on the roof for the night the city lights go out.
`);
