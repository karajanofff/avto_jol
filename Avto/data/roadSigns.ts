export const signCategories = [
  "Eskertiwshi belgiler",
  "Tıyım salıwshı belgiler",
  "Buyırıwshı belgiler",
  "Axborot-kórsetkish belgiler",
  "Servis belgileri",
  "Ustunlıq belgileri"
] as const;

export type RoadSignType =
  | "stop"
  | "yield"
  | "pedestrian-crossing"
  | "speed-limit"
  | "no-entry"
  | "children"
  | "traffic-light-warning"
  | "parking"
  | "main-road"
  | "no-parking"
  | "turn-right"
  | "roundabout";

export type RoadSignSeed = {
  name: string;
  code: string;
  category: string;
  description: string;
  meaning: string;
  correctPlacement: string;
  wrongPlacementExample: string;
  svgType: RoadSignType;
};

export const roadSigns: RoadSignSeed[] = [
  {
    name: "STOP",
    code: "STOP",
    category: "Ustunlıq belgileri",
    description: "Tolıq toqtap, jol jaǵdayın tekseriwdi talap etedi.",
    meaning: "Haydawshı toqtaw sızıǵı aldında tolıq toqtaydı hám keyin ǵana háreketlenedi.",
    correctPlacement: "Kesilispege kiriw aldında, toqtaw sızıǵı menen bir qatarda qoyıladı.",
    wrongPlacementExample: "Belgi kesilispeden keyin qoyılsa, haydawshı toqtaw ornın ótkerip jiberedi.",
    svgType: "stop"
  },
  {
    name: "Jol beriń",
    code: "YIELD",
    category: "Ustunlıq belgileri",
    description: "Basqa qatnasıwshılarǵa ustunlıq beriw kerek ekenin bildirip turadı.",
    meaning: "Haydawshı tezlikti azaytıp, ustun jol boyınsha keliwshilerge jol beredi.",
    correctPlacement: "Kesilispege kiriwden aldın, kóriw múmkin bolǵan orında qoyıladı.",
    wrongPlacementExample: "Kesilispe ortasında qoyılsa, qarar qabıllawǵa waqıt jetpeydi.",
    svgType: "yield"
  },
  {
    name: "Jayawlar ótiw ornı",
    code: "PEDESTRIAN",
    category: "Axborot-kórsetkish belgiler",
    description: "Jayawlar zebra arqalı ótiw ornın bildirip turadı.",
    meaning: "Haydawshı zebra aldında jayawlarǵa jol beriwge tayın turadı.",
    correctPlacement: "Zebra sızıqları aldında, jol shetinde anıq kórinetuǵın orında turadı.",
    wrongPlacementExample: "Zebradan uzaq qoyılsa, haydawshı ótiw ornın waqtında bayqamaydı.",
    svgType: "pedestrian-crossing"
  },
  {
    name: "Tezlik shegarası 50",
    code: "SPEED_50",
    category: "Tıyım salıwshı belgiler",
    description: "Maksimal tezlik 50 km/saattan aspawı kerek.",
    meaning: "Haydawshı usı segment basınan belgilengen tezlikti saqlaydı.",
    correctPlacement: "Tezlik shegarası baslanatuǵın jol segmentiniń aldında qoyıladı.",
    wrongPlacementExample: "Segment ortasına qoyılsa, shegara qashannan baslanǵanı túsiniksiz boladı.",
    svgType: "speed-limit"
  },
  {
    name: "Kiriw qadaǵan",
    code: "NO_ENTRY",
    category: "Tıyım salıwshı belgiler",
    description: "Belgiden keyingi baǵdarǵa kiriw qadaǵan.",
    meaning: "Bir tárepli yamasa jabıq jolǵa qarsı baǵdarda kiriwge bolmaydı.",
    correctPlacement: "Jabıq kiriw yamasa bir tárepli jolǵa qarsı kiriw aldında qoyıladı.",
    wrongPlacementExample: "Ashıq eki tárepli jolda qoyılsa, transport aǵımın nadurıs shekleydi.",
    svgType: "no-entry"
  },
  {
    name: "Balalar",
    code: "CHILDREN",
    category: "Eskertiwshi belgiler",
    description: "Mektep yamasa balalar kóp júretuǵın aymaq jaqın ekenin eskertedi.",
    meaning: "Haydawshı tezlikti azaytıp, jol shetin diqqat penen baqlaydı.",
    correctPlacement: "Mektep, baqsha yamasa oyın maydanı aldında qoyıladı.",
    wrongPlacementExample: "Balalar aymaǵınan uzaq qoyılsa, belgi óz áhmiyetin joytadı.",
    svgType: "children"
  },
  {
    name: "Svetofor retlew",
    code: "TRAFFIC_LIGHT",
    category: "Eskertiwshi belgiler",
    description: "Aldında svetofor arqalı basqarılatuǵın aymaq bar.",
    meaning: "Haydawshı signalǵa tayınlanıp, tezlikti baqlaydı.",
    correctPlacement: "Svetoforlı kesilispe yamasa ótiw ornına jaqınlasıwdan aldın qoyıladı.",
    wrongPlacementExample: "Svetoforsız jolda qoyılsa, haydawshını adastıradı.",
    svgType: "traffic-light-warning"
  },
  {
    name: "Parkovka",
    code: "PARKING",
    category: "Axborot-kórsetkish belgiler",
    description: "Transport turıwına ruxsat etilgen aymaqtı kórsetedi.",
    meaning: "Haydawshı usı aymaqta qaǵıydaǵa muwapıq toqtap tura aladı.",
    correctPlacement: "Parkovka maydanı yamasa ruxsat etilgen jol shetinde qoyıladı.",
    wrongPlacementExample: "Toqtaw qadaǵan aymaqta qoyılsa, qaǵıydaǵa qarsı signal beredi.",
    svgType: "parking"
  },
  {
    name: "Bas jol",
    code: "MAIN_ROAD",
    category: "Ustunlıq belgileri",
    description: "Bul jol ustun jol ekenin bildirip turadı.",
    meaning: "Haydawshı kesilispede ustunlıq qáǵıydasın usı belgi arqalı anıqlaydı.",
    correctPlacement: "Ustun jol baslanatuǵın bólimde hám zárúr kesilispeler aldında qoyıladı.",
    wrongPlacementExample: "Ekinshi dárejeli jolǵa qoyılsa, qáwipli ustunlıq qatelesin payda etedi.",
    svgType: "main-road"
  },
  {
    name: "Toqtap turıw qadaǵan",
    code: "NO_PARKING",
    category: "Tıyım salıwshı belgiler",
    description: "Belgi ámel etetuǵın aymaqta parkovka qadaǵan.",
    meaning: "Transport qısqa toqtawdan keyin aymaqtı bosatıwı kerek.",
    correctPlacement: "Parkovka qadaǵan jol sheti yamasa qatnasqa kederge bolatuǵın aymaq aldında qoyıladı.",
    wrongPlacementExample: "Ruxsat etilgen turıw maydanında qoyılsa, haydawshını nadurıs shekleydi.",
    svgType: "no-parking"
  },
  {
    name: "Ońǵa burılıw",
    code: "TURN_RIGHT",
    category: "Buyırıwshı belgiler",
    description: "Háreket tek oń tárepke dawam etiwi kerek.",
    meaning: "Haydawshı belgi kórsetken baǵdardan basqa baǵdarǵa júre almaydı.",
    correctPlacement: "Burılıw noqatı aldında, qarar qabıllawǵa jetkilikli aralıqta qoyıladı.",
    wrongPlacementExample: "Burılıwdan keyin qoyılsa, belgi basqarıw máǵlıwmatın waqtında bermeydi.",
    svgType: "turn-right"
  },
  {
    name: "Aylanba háreket",
    code: "ROUNDABOUT",
    category: "Buyırıwshı belgiler",
    description: "Háreket aylanba baǵdar boyınsha boladı.",
    meaning: "Haydawshı aylanba jolǵa kiriwde belgilengen baǵdarǵa boysınadı.",
    correctPlacement: "Aylanba kesilispege kiriw aldında qoyıladı.",
    wrongPlacementExample: "Ápiwayı kesilispede qoyılsa, baǵdardı nadurıs kórsetedi.",
    svgType: "roundabout"
  }
];

export const expandedRoadSigns: RoadSignSeed[] = [
  ...roadSigns,
  ...roadSigns.slice(0, 12).map((sign, index) => ({
    ...sign,
    name: `${sign.name} (${index + 1})`,
    code: `${sign.code}_${index + 1}`,
    description: `${sign.description} Bul variant oqıw katalogında qosımsha mısal retinde berilgen.`,
    meaning: `${sign.meaning} Belginiń forma hám reńi sol kategoriyaǵa sáykes saqlanadı.`
  })),
  {
    ...roadSigns[3],
    name: "Tezlik shegarası 70",
    code: "SPEED_70",
    meaning: "Haydawshı maksimal 70 km/saat tezlikten aspawı kerek."
  }
];
