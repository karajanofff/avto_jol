const baseQuestions = [
  ["STOP belgisi qayerge qoyıladı?", "Kesilispe ortasına", "Toqtaw sızıǵı aldına", "Zebradan keyin", "Parkovka ishine", "B", "STOP belgisi haydawshı tolıq toqtaytuǵın noqat aldında turadı.", "Ustunlıq"],
  ["Jayawlar ótiw ornı belgisi qaysı jerde durıwı kerek?", "Zebra janında", "Mektep ishinde", "Kesilispe ortasında", "Tezlik belgisi ornında", "A", "Belgi zebraǵa jaqın hám haydawshıǵa anıq kórinetuǵın jerde qoyıladı.", "Jayaw"],
  ["Qızıl svetofor signalında avtomobil ne isleydi?", "Háreketlenedi", "Stop line aldında toqtaydı", "Tezlikti arttıradı", "Burılıp ketedi", "B", "Qızıl signal tolıq toqtawdı talap etedi.", "Svetofor"],
  ["Jasıl signal jayaw ushın neni bildirip turadı?", "Ótiwge ruxsat", "Toqtaw", "Qaytıw", "Júgiriw majburiy", "A", "Jasıl jayaw signalı zebra arqalı ótiwge ruxsat beredi.", "Svetofor"],
  ["Tıyım salıwshı belgilerdiń negizgi stili qanday?", "Qızıl doira", "Kók doira", "Sarı úshmúyesh", "Jasıl kvadrat", "A", "Tıyım belgileri kóbinese qızıl doira menen beriledi.", "Belgiler"],
  ["Eskertiwshi belgiler qanday formaǵa iye?", "Úshmúyesh", "Segiz múyesh", "Kók doira", "Qara kvadrat", "A", "Eskertiwshi belgiler qáwipti aldın ala bildiriw ushın úshmúyesh formada boladı.", "Belgiler"],
  ["Kiriw qadaǵan belgisi qaysı jaǵdayda qoyıladı?", "Bir tárepli jolǵa qarsı kiriwde", "Parkovkada", "Mektep aldında", "Jasıl signalda", "A", "Bul belgi qadaǵan kiriw baǵdarın jabıw ushın qoyıladı.", "Tıyım"],
  ["Tezlik shegarası belgisi qayerde turıwı mantiqlı?", "Segment basında", "Segment aqırında", "Jol shetinen uzaqta", "Zebra ortasında", "A", "Shegara belgisi qaysı noqttan baslanatuǵının anıq kórsetiwi kerek.", "Tezlik"],
  ["Balalar belgisi qaysı aymaqta qoyıladı?", "Mektep yamasa baqsha jaqınında", "Magistral ortasında", "Tunelde", "Janılǵı stanciyasında", "A", "Belgi balalar kóp júretuǵın aymaq aldında eskertedi.", "Eskertiw"],
  ["Parkovka belgisi qaysı jerde durıwı kerek?", "Ruxsat etilgen turıw aymaǵında", "Toqtaw qadaǵan jerde", "Kesilispe ortasında", "Zebra ústinde", "A", "Parkovka belgisi tek transport turıwına ruxsat etilgen aymaqtı kórsetedi.", "Axborot"]
] as const;

export const quizQuestions = Array.from({ length: 40 }, (_, index) => {
  const item = baseQuestions[index % baseQuestions.length];
  return {
    question: index < baseQuestions.length ? item[0] : `${item[0]} (${index + 1})`,
    optionA: item[1],
    optionB: item[2],
    optionC: item[3],
    optionD: item[4],
    correctOption: item[5],
    explanation: item[6],
    topic: item[7]
  };
});
