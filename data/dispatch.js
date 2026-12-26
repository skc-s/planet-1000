'use strict';
// Each century has two different developments in every policy area.
// Entries are stored as IDs so the whole journal can change language instantly.
const DISPATCHES=splitRows(`
商店街のAIが、余ったパンを近くの食卓へ案内。|A neighborhood AI finds dinner tables for the last loaves of the day.
音を文字にする眼鏡で、旅先の会話に字幕がつく。|Glasses now add live captions to conversations on the road.
道ばたの小さな花壇をつなぐと、チョウが街を横切った。|Butterflies cross town on a chain of tiny roadside gardens.
古い駐車場が森に変わり、木陰で初めての運動会。|Children hold their first field day in a forest that used to be a parking lot.
町の望遠鏡で撮った月の写真が、今朝の新聞の一面に。|A Moon photo from a neighborhood telescope makes the front page.
月を回る実験室から、生徒たちが育てた朝顔の種が帰還。|Morning glory seeds from a school experiment return from lunar orbit.
駅にできた休憩室で、乗り換えの合間に一眠り。|A new rest lounge at the station makes room for naps between trains.
小さな診療所がどの村にも届く、移動診療の定期便が始動。|Clinics on wheels begin regular visits to every village.
子どもが描いた絵をバスの切符にする町が増えている。|More towns are printing local children’s art on bus tickets.
音楽室を夜も開放、仕事帰りの人たちが合奏団を結成。|Music rooms stay open late and an after-work orchestra takes shape.
台所の道具を直す手順を、AIが台の上に映して案内。|An AI projects repair instructions right on the kitchen counter.
雨の日だけ屋根が伸びる駅、AIが雲の動きを先読み。|A station roof unfolds before the rain as AI tracks approaching clouds.
ビルの屋上で育てた木に、渡り鳥が一晩羽を休めた。|Migrating birds spend the night in trees on office rooftops.
川沿いの森が海までつながり、カワウソの家族が遠出。|A family of otters follows a new river forest all the way to the sea.
月の朝焼けを地上の駅で生中継、始発を待つ人が見入る。|Early commuters watch a live lunar sunrise on the station wall.
宇宙で生まれた初めての楽団が、月の港に到着。|The first orchestra formed in orbit arrives at a lunar port.
体に合わせて高さが変わるベンチが公園に登場。|Park benches now adjust their height for each visitor.
家の窓が睡眠の深さに合わせて朝日を取り込む。|New windows let in the sunrise as sleepers begin to wake.
路地の足音を重ねて作った曲が、今季の人気曲に。|A tune built from footsteps in alleyways tops the charts.
街の壁一面で昔の祭りを再現、かつての踊りが復活。|A festival fills the city walls with moving images and revives a lost dance.
家のAIが、祖父母の手書きレシピを一緒に読み解く。|Home assistants help families decipher grandparents’ handwritten recipes.
工場が注文のたびに形を変え、一人分から道具を作る。|Factories reshape their own tools to fill orders for a single person.
小さな干潟が戻った湾で、カニの巣穴を数える遠足。|A school trip counts crab burrows on a newly restored tidal flat.
海草の森が沖まで広がり、幼い魚の大群が育つ。|Underwater meadows spread offshore, sheltering thousands of young fish.
宇宙船で使った布が地球に戻り、学校のかばんに。|Fabric from retired spacecraft returns to Earth as school bags.
地球と月の間を走る夜行便で、窓側の席が大人気。|Window seats sell out on the overnight service to the Moon.
買い物かごが段差を越えて、家の玄関までついてくる。|Shopping baskets now climb steps and follow people to their doors.
歩く力を助ける靴で、家族四世代が同じ山の頂へ。|Four generations reach a summit together wearing walking-assist shoes.
水面を楽譜にした演奏会、池の波で毎回違う曲に。|Musicians read a pond’s ripples as notes, playing a new piece each time.
空に絵を描く大会で、雲と一緒に動く作品が優勝。|A picture that moves with the clouds wins the sky art contest.
大雨の前に家同士で相談し、屋根の水を分けてためる。|Homes agree on how to share rooftop rainwater before a storm.
光で働く計算機が小さくなり、服の糸に織り込まれる。|Light-based computers are now small enough to weave into clothing.
街の片隅に残った泉で、水辺の生き物が春を迎えた。|A hidden spring in the city welcomes another generation of pond life.
森の上を通る道が完成、地上は動物たちの道に戻る。|An elevated road gives an entire forest floor back to wildlife.
火星の風を地球の教室で再現、紙飛行機で飛び方を比較。|Pupils fly paper planes in a classroom breeze modeled on Martian winds.
火星の駅に、地球からの家族を迎える花の広場が完成。|A plaza full of flowers welcomes families from Earth to a station on Mars.
音の大きさを席ごとに選べる食堂、昔話が弾む。|Diners share stories in a hall where every seat has its own volume control.
海に浮かぶ病院で、波を見ながら歩く練習ができる。|Patients practice walking with an ocean view in floating hospitals.
木の年輪をなぞると、その年の歌が流れる展示が人気。|Museum visitors trace tree rings to hear a song from each year.
どの星からも参加できる劇場で、月と地球の二人芝居。|Earth and the Moon stage a duet in a theater open to every world.
家を建てるAIが、近所の人と一緒に風の通り道を探す。|A building AI works with neighbors to map paths for cool breezes.
使い終えた橋を自分でほどき、次の橋へと組み直す機械が完成。|Machines can now take apart a retired bridge and build its successor.
海辺の草地に風が運んだ種から、新しい林が育つ。|Seeds carried by the wind grow into a coastal woodland.
大陸を横切る森の道で、長い旅をする動物たちが合流。|Animal herds meet on a woodland trail that crosses a continent.
月から届いた石のかけらを、近所の図書館で手に取れる。|Lunar rock samples arrive at local libraries for visitors to hold.
宇宙の街に畑が増え、地球へ初めての果物便。|Orbital farms send their first shipment of fresh fruit to Earth.
屋根つきの散歩道が、海辺の家と市場を結ぶ。|A sheltered walking path links seaside homes to the market.
一人ひとりの歩幅に合わせて、歩道の動く速さが変わる。|Moving walkways can now match each traveler’s stride.
海底の景色を織り込んだじゅうたんが、旅のお土産に。|Rugs woven with views of the seafloor become a favorite souvenir.
空中の遊び場で、落ちる速さを選べる新競技が誕生。|A new sport on floating courts lets players choose how fast they fall.
修理の得意な小さな機械が、古い時計に合う歯車を作る。|A tiny repair robot makes a missing gear for a centuries-old clock.
街全体の電気をAIが融通し合い、夜の道を明るく照らす。|A network of AIs shares power across the city to light every night path.
住宅地に残した沼で、久しぶりにカエルの合唱。|Frogs sing again in a marsh preserved between homes.
氷の下に生き物が戻り、海中カメラが親子の姿を記録。|Underwater cameras spot families of animals returning beneath the ice.
宇宙に浮かぶ島から、雲の写真が毎朝届く。|Pictures of Earth’s clouds arrive each morning from an island in orbit.
小惑星を回る港に、地球の苗木を育てる大温室が開園。|A harbor orbiting an asteroid opens a greenhouse for saplings from Earth.
体が疲れる前に、上着がそっと休み時間を教えてくれる。|A jacket gives its wearer a gentle reminder to rest before getting tired.
手の動きを取り戻す練習に、空中の光で描く道具が活躍。|Drawing in midair with light helps patients regain control of their hands.
空の色に合わせて模様が変わる楽器が人気に。|Instruments with patterns that shift with the sky come into fashion.
海と宇宙をつなぐ舞台、波の音に星の動きが重なる。|On a stage linking sea and space, the stars move to the sound of waves.
森の中で働くAIが、倒れた木の使い道を動物の巣の外で探す。|A forest AI finds uses for fallen trees while leaving animal nests alone.
建物の壁が自分でひびを見つけ、朝までに修理を終える。|Buildings find cracks in their own walls and repair them before dawn.
海辺で育てた小さなサンゴが、初めて一斉に卵を放つ。|Young corals raised by the shore spawn together for the first time.
百年かけて育てた森が、街の夏の暑さを和らげている。|A forest planted a century ago now cools the entire city in summer.
遠くの探査船から届いた星空を、村の広場で上映。|A village square screens a starry sky sent by a distant spacecraft.
土星の輪を望む宿で、地球から来た最初の客が朝食。|The first guests from Earth have breakfast overlooking Saturn’s rings.
月と地球に離れて暮らす家族が、同じ庭を歩く体験。|Families on Earth and the Moon take a walk in the same virtual garden.
海中の家にも空の家にも、小さな診療室が一晩で届く。|Compact clinics can reach homes underwater or in the sky overnight.
三百年前の子どもの落書きが、新しい遊びのきっかけに。|A child’s doodle from three centuries ago inspires a new game.
一つの物語を百の星で演じる祭り、観客も役を選べる。|Audiences choose roles in one story staged across a hundred worlds.
ものづくりを学ぶ教室で、AIが昔の職人の手つきを再現。|Workshop students learn from an AI that recreates historic hand movements.
街の地下で眠る機械が目覚め、古い材料を新品に戻す。|Machines beneath the city wake up to turn worn materials into new ones.
かつての道路に育った草原を、学校のみんなで観察。|Students explore a meadow that has grown over a former road.
海と山の間を移動する鳥の数が、観測を始めて以来最多に。|Record numbers of birds travel between the mountains and the sea.
地球で拾った流れ星のかけらが、宇宙の博物館へ里帰り。|A meteorite found on Earth returns to space for a museum exhibit.
木星の雲を眺める列車で、車窓から巨大な嵐を観察。|Rail passengers watch a giant storm cross Jupiter’s clouds.
百年前の友だちと昔の街を歩ける、思い出の散歩会が人気。|Friends retrace walks from a century ago in a recreation of their town.
長い宇宙の旅を終えた人も、重力を少しずつ戻せる家で安心。|Homes ease returning space travelers back into Earth’s gravity.
海の中に沈めた鐘が、満月の夜だけ港に響く。|An underwater bell sounds across the harbor only on full-moon nights.
音と香りで遠い星を旅する劇が、地球で千回目の上演。|A play that visits distant stars through sound and scent marks its 1,000th show.
長く眠っていたAIが、街の昔の言葉で朝のあいさつ。|A long-dormant AI greets the city in a language once spoken here.
星と星を結ぶ計算機が、次の百年の航路を一緒に考える。|Computers on different worlds chart the next century of voyages together.
百年に一度だけ咲く花を見に、森への小道に家族連れ。|Families follow a forest path to see a flower that opens once a century.
雲をつかまえる森が山を覆い、乾いた谷に川が戻る。|A forest that catches moisture from clouds brings a river back to a dry valley.
遠い星の駅で使える切符が、地球の小さな郵便局でも買える。|Local post offices on Earth now sell tickets for stations on distant worlds.
太陽系を離れる船の窓から、故郷の地球の夜景を生中継。|Ships leaving the solar system stream live views of night on Earth.
小さな島の食堂が、百歳のお祝いに思い出の味を再現。|An island café recreates a childhood meal for a hundredth birthday.
生まれた星が違う人も、一緒に泳げるように水の重さを調整。|Pools adjust the feel of the water so people from different worlds can swim together.
八百年前の遊び歌を、星から来た子どもたちが口ずさむ。|Children visiting Earth hum a playground song from eight centuries ago.
宇宙の街を結ぶ光の絵巻、一周見るのに一晩かかる。|A ribbon of illuminated art winds through orbital cities on an all-night tour.
千年前の機械をAIが修理し、最初の持ち主の声が流れた。|An AI restores an ancient machine and its first owner’s voice rings out.
地球中の発明を試せる工房が、次の千年に向けて始動。|A workshop opens to test inventions from across Earth for the next millennium.
古い写真に写っていた木の子孫が、今も道に木陰を作る。|Descendants of trees in an ancient photograph still shade the same road.
地球を囲む緑の帯が完成、宇宙からも季節の移り変わりが見える。|A belt of forests around Earth now shows the seasons even from space.
月の街から届いた手紙に、地球の青を写した切手。|Letters from the Moon arrive with stamps the color of Earth’s oceans.
遠い星を巡った船が帰港、千年の航路を地球の子どもに伝える。|Returning crews share a thousand years of star routes with Earth’s children.
家族が暮らした九百年前の部屋を、一日だけ借りられる。|Families can spend a day in a room their ancestors knew nine centuries ago.
地球で育った命を支える庭が、近くの星の街にも広がる。|Gardens that sustain life from Earth spread to neighboring worlds.
人々が千年分の夕焼けから、好きな色を一つずつ選ぶ。|Everyone picks a favorite color from a thousand years of sunsets.
次の千年の最初の音を決める演奏会に、星々から楽団が集合。|Orchestras gather from the stars to choose the first note of the next millennium.
`);
