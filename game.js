let isDebugEnabled = false;
let productionInterval = null;

const VOCATIONAL_EMOJIS = [
    "🧑", "👩", "👨", "🧒", "👧", "👦", "🧑‍🦳", "👩‍🦳", "👨‍🦳",
    "👵", "👴", "👱", "👱🏽", "👱🏾", "🧒🏽", "🧒🏾"
];
const WORKER_COLORS = ["#ff5733", "#33ff57", "#3357ff", "#f3ff33", "#ff33f3", "#33ffff", "#ff8c00", "#8a2be2", "#00ced1", "#ff1493", "#adff2f", "#483d8b", "#dc143c", "#ffd700", "#2f4f4f", "#ffffff", "#ff4500", "#8b0000", "#00008b", "#7cfc00", "#ff00ff"];

const UPGRADES = [
    { id: 'auto-capitalizer', name: 'Auto-versaler', cost: 500, description: 'Automatiserar versalisering baserat på promptens krav.', emoji: '🔡' },
    { id: 'pro-krastinering', name: 'PRO-krastinering', cost: 1500, description: 'Tillåter dig att skicka ofärdiga texter till redaktionen för publicering', emoji: '📝' },
    { id: 'skribent-praktikant', name: 'Skribent praktikant', cost: 3000, description: 'En praktikant som skriver åt dig. Producerar 20 SweCoins/sekund.', emoji: '👷', isWorker: true, productionRate: 20 },
    { id: 'junior-skribent', name: 'Junior skribent', cost: 6000, description: 'En junior skribent som skriver åt dig. Producerar 40 SweCoins/sekund.', emoji: '🖋️', requires: 'skribent-praktikant', isWorker: true, productionRate: 40 },
    { id: 'medel-skribent', name: 'Medel skribent', cost: 12000, description: 'En medelnivå skribent som producerar 80 SweCoins/sekund.', emoji: '✍️', requires: 'junior-skribent', isWorker: true, productionRate: 80 },
    { id: 'social-media-manager', name: 'Social Media Manager', cost: 15000, description: 'Hanterar sociala medier och ökar spridningen. Producerar 140 SweCoins/sekund.', emoji: '📱', requires: 'medel-skribent', isWorker: true, productionRate: 140 },
    { id: 'senior-skribent', name: 'Senior skribent', cost: 25000, description: 'En erfaren skribent med hög produktivitet. Producerar 160 SweCoins/sekund.', emoji: '📜', requires: 'medel-skribent', isWorker: true, productionRate: 160 },
    { id: 'redaktör', name: 'Redaktör', cost: 50000, description: 'Granskar och producerar kvalitativt material. Producerar 320 SweCoins/sekund.', emoji: '🔍', requires: 'senior-skribent', isWorker: true, productionRate: 320 },
    { id: 'chefredaktör', name: 'Chefredaktör', cost: 100000, description: 'Ansvarar för hela redaktionen och ökar produktionen kraftigt. Producerar 600 SweCoins/sekund.', emoji: '👑', requires: 'redaktör', isWorker: true, productionRate: 600 },
    { id: 'presschef', name: 'Presschef', cost: 200000, description: 'Hanterar pressrelationer och genererar stora mängder nyheter. Producerar 1,200 SweCoins/sekund.', emoji: '🎙️', requires: 'chefredaktör', isWorker: true, productionRate: 1200 },
    { id: 'senior-presschef', name: 'Senior Presschef', cost: 400000, description: 'En senior presschef som hanterar de största mediehusen. Producerar 2,400 SweCoins/sekund.', emoji: '📢', requires: 'presschef', isWorker: true, productionRate: 2400 },
    { id: 'kommunikationsstrateg', name: 'Kommunikationsstrateg', cost: 800000, description: 'Planerar och sprider nyheter på ett effektivt sätt. Producerar 4,800 SweCoins/sekund.', emoji: '📡', requires: 'senior-presschef', isWorker: true, productionRate: 4800 },
    { id: 'innehållsstrateg', name: 'Innehållsstrateg', cost: 1500000, description: 'Skapar strategiska ramverk för massproduktion av innehåll. Producerar 10,000 SweCoins/sekund.', emoji: '🗺️', requires: 'kommunikationsstrateg', isWorker: true, productionRate: 10000 },
    { id: 'digitaliseringsexpert', name: 'Digitaliseringsexpert', cost: 3000000, description: 'Optimerar digitala flöden för maximal output. Producerar 20,000 SweCoins/sekund.', emoji: '💻', requires: 'innehållsstrateg', isWorker: true, productionRate: 20000 },
    { id: 'nyhetsanalytiker', name: 'Nyhetsanalytiker', cost: 5000000, description: 'Analyserar trender och levererar omfattande rapporter. Producerar 40,000 SweCoins/sekund.', emoji: '📈', requires: 'digitaliseringsexpert', isWorker: true, productionRate: 40000 },
    { id: 'double-swecoins', name: 'Överklockad Prompt', cost: 5000, description: 'Maximera din prompt-kraft och dubbla dina SweCoins.', emoji: '💰' },
    { id: 'triple-swecoins', name: 'Turbo-Transformer', cost: 10000, description: 'Aktivera turbo-mode och triplera dina SweCoins.', emoji: '💰', requires: 'double-swecoins' },
    { id: 'quadruple-swecoins', name: 'Hyper-Träningsdata', cost: 20000, description: 'Hyperladda din data för fyrdubbla SweCoins.', emoji: '💰', requires: 'triple-swecoins' },
    { id: 'quintuple-swecoins', name: 'GPU-Gaspedal', cost: 40000, description: 'Trampa på GPU-gaspedalen för femdubbla SweCoins.', emoji: '💰', requires: 'quadruple-swecoins' },
    { id: 'sextuple-swecoins', name: 'Superdatakraft', cost: 80000, description: 'Släpp loss superdatakraften för sexdubbla SweCoins.', emoji: '💰', requires: 'quintuple-swecoins' },
    { id: 'septuple-swecoins', name: 'Kvantahopp', cost: 160000, description: 'Ta ett kvantahopp till sjudubbla SweCoins.', emoji: '💰', requires: 'sextuple-swecoins' },
    { id: 'octuple-swecoins', name: 'Octo-Optimering', cost: 320000, description: 'Uppnå åttafaldig kraft genom Octo-optimering.', emoji: '💰', requires: 'septuple-swecoins' },
    { id: 'nonuple-swecoins', name: 'Nonuple-Nätverk', cost: 640000, description: 'Utöka ditt nätverk till niofaldig kapacitet.', emoji: '💰', requires: 'octuple-swecoins' },
    { id: 'decuple-swecoins', name: 'Decuple-Data', cost: 1280000, description: 'Hantera tio gånger mer data än någonsin förut.', emoji: '💰', requires: 'nonuple-swecoins' },
    { id: 'undecuple-swecoins', name: 'Undecuple-Utveckling', cost: 2560000, description: 'Skjut utveckling framåt till elvatals.', emoji: '💰', requires: 'decuple-swecoins' },
    { id: 'duodecuple-swecoins', name: 'Duodecuple-Dynamik', cost: 5120000, description: 'Skapa en dynamik som är tolvgånger starkare.', emoji: '💰', requires: 'undecuple-swecoins' },
    { id: 'tredecuple-swecoins', name: 'Tredecuple-Teknik', cost: 10240000, description: 'Använd tredecifaldig teknik för maximal output.', emoji: '💰', requires: 'duodecuple-swecoins' },
    { id: 'quattuorcuple-swecoins', name: 'Quattuorcuple-Kraft', cost: 20480000, description: 'Upplev quattuorcuplet kraft i varje beräkning.', emoji: '💰', requires: 'tredecuple-swecoins' },
    { id: 'quindecuple-swecoins', name: 'Quindecuple-Quantum', cost: 40960000, description: 'Nå quindecuple-nivån av kvantberäkningar.', emoji: '💰', requires: 'quattuorcuple-swecoins' },
    { id: 'neural-singularity', name: 'Neural Singularity', cost: 100000000, description: 'Uppnå det ultimata målet för mänsklig intelligens. Överskrid systemets begränsningar.', emoji: '🧠', requires: 'kommunikationsstrateg' }
];

const GAME_DATA = {
    "swedishNames": {
        "first": ["Lars", "Erik", "Anders", "Magnus", "Johan", "Sven", "Karl", "Olle", "Per", "Mikael", "Fredrik", "Henrik", "Tobias", "Stefan", "Mats", "Anna", "Elin", "Sofia", "Malin", "Sara", "Emma", "Maja", "Clara", "Astrid", "Ingrid"],
        "last": ["Andersson", "Nilsson", "Eriksson", "Larsson", "Svensson", "Johansson", "Karlsson", "Persson", "Gustafsson", "Lindberg"]
    },
    "paragraphs": [
        {
            "id": 1,
            "text": "Asus har fram tills nu inte släppt några grafikkort med Intels Arc-grafikkretsar, varken Alchemist eller Battlemage, men nu kommer företagets första Arc-kort, rapporterar Videocardz.",
            "base_reward": 50,
            "difficulty_multiplier": 1.0
        },
        {
            "id": 2,
            "text": "Kortet i fråga heter Ugen Arc Pro B70 och är alltså en variant av Intels proffsmodell med den fullstora BMG-G31-kretsen med 32 GB GDDR6-minne med 256-bitarsbuss för en total bandbredd på 608 GB/s. Boostfrekvensen ligger på 2 800 MHz och kortet producerar upp till 367 TOPS (INT8) med en TDP på 310 watt.",
            "base_reward": 75,
            "difficulty_multiplier": 1.2
        },
        {
            "id": 3,
            "text": "Som de flesta andra proffsmodeller använder kortet kylare av blower-modell. Strömförsörjning sker via 12V-2x6-kontakt och på baksidan sitter en typisk uppsättning kontakter med tre Displayport 2.1 och en HDMI 2.1b.",
            "base_reward": 100,
            "difficulty_multiplier": 1.4
        },
        {
            "id": 4,
            "text": "Intel har optimerat designen för att kunna användas med flera kort placerade intill varandra så att fyra kort kan slås samman och ge 128 GB tillgängligt grafikminne för stora AI-modeller.",
            "base_reward": 125,
            "difficulty_multiplier": 1.6
        },
        {
            "id": 5,
            "text": "Ugen Arc Pro B70 finns faktiskt redan nu i butik i Sverige och kostar 20 500 kronor.",
            "base_reward": 150,
            "difficulty_multiplier": 2.0
        },
        {
            "id": 6,
            "text": "Hur mycket dator krävs egentligen för att köra lokal AI? För att få verklig nytta av det krävs så klart en del, men till och med en Raspberry Pi kan köra en och annan minimal språkmodell för riktigt enkla arbetsuppgifter. Och ännu enklare hårdvara kan räcka, speciellt om målet bara är att visa att något går att göra och resultaten i sig inte är så noga.",
            "base_reward": 175,
            "difficulty_multiplier": 2.2
        },
        {
            "id": 7,
            "text": "Det visar med all önskvärd tydlighet ett experiment utfört av Google Deepmind-utvecklaren Omar Sanseviero, rapporterar WCCF Tech. Han har nämligen kört Googles lilla språkmodell Gemma 3 270M på en laserskrivare.",
            "base_reward": 200,
            "difficulty_multiplier": 2.4
        },
        {
            "id": 8,
            "text": "Skrivaren i fråga kommer från Ricoh och hade 244,6 MB primärminne tillgängligt för Postscript, det universella språk som skrivare talar. Eftersom det är ett så kallat Turing-komplett språk går det i teorin att köra vad som helst på det, och där ingår så klart en språkmodell.",
            "base_reward": 225,
            "difficulty_multiplier": 2.6
        },
        {
            "id": 9,
            "text": "Genom att kontinuerligt flytta data till och från det aktiva minnet kunde Omar Sanseviero hålla användningen till bara 14,1 MB och trots det klämde skrivarens processor ur sig 61,3 tokens per sekund när den väl satte igång att generera nya tokens. Behandlingen av inmatningen (”Read the fine”) tog 184 sekunder och sedan tog det 0,1 sekunder för modellen att spotta ur sig ”print” som näste token. Resultatet skrev den så klart ut.",
            "base_reward": 250,
            "difficulty_multiplier": 2.8
        },
        {
            "id": 10,
            "text": "Hur kan vanliga dödliga köra riktigt stora språkmodeller av det slag som används av AI-tjänster och internt på storföretag? Modeller som Deepseek, GLM och Kimi kan ha allt från hundratals miljarder till flera biljoner parametrar, och med de rådande priserna på såväl primärminne som grafikkort med mycket grafikminne är det svårt för en konsument att komma upp i ens 100 GB – långt ifrån tillräckligt för någon av dessa.",
            "base_reward": 275,
            "difficulty_multiplier": 3.0
        },
        {
            "id": 11,
            "text": "Men ett par entusiaster på Reddit har hittat en lösning som gör det möjligt, rapporterar Tom's Hardware. Det går inte snabbt, men att det går över huvud taget är tillräckligt imponerande. Entusiasterna i fråga har noterat att priserna på Intels Optane Persistant Memory är betydligt lägre per GB än DDR-minne. Det handlar inte om den gamla sortens Optane som anslöts via PCI Express, utan så kallade DCPMM-moduler som ansluter till vanliga DIMM-kortplatser.",
            "base_reward": 300,
            "difficulty_multiplier": 3.2
        },
        {
            "id": 12,
            "text": "En DCPMM-modul på 128 GB går att hitta för runt 1 800 kronor på Ebay och det finns även moduler med 256 och 512 GB som dock verkar vara lite svårare att få tag i.",
            "base_reward": 325,
            "difficulty_multiplier": 3.4
        },
        {
            "id": 13,
            "text": "Användaren Individual Survival delade sina upplevelser i förra veckan, inspirerad av ett tidigare experiment av användaren AP Frisco. Bygget består av en tredje generationens Xeon Scalable-processor med 40 kärnor och en kombination av vanliga DDR- och DCPMM-moduler med extra kylning i form av två riktade 12-wattsfläktar eftersom Optane-minnet är extremt varmkört och riskerar att skada sina DDR-grannar.",
            "base_reward": 350,
            "difficulty_multiplier": 3.6
        },
        {
            "id": 14,
            "text": "Individual Survival har tillräckligt mycket minne för att köra Kimi K3 med 1- eller 3-bitars kvantifiering, vilket datorn klarar att göra med 1,5 respektive 0,75 tokens per sekund. Inte snabbt, som sagt, men för vissa uppgifter är precision viktigare än prestanda och modellen kan lämnas att köra en viktig uppgift över natten.",
            "base_reward": 375,
            "difficulty_multiplier": 3.8
        },
        {
            "id": 15,
            "text": "Nästa steg är att lägga till ett grafikkort eller två och avlasta delar av beräkningarna till dessa, skriver användaren. Kimi K3 är en så kallad mixture of experts-modell som använder runt 100 miljarder parametrar åt gången, så den bör gå att köra betydligt snabbare med till exempel fyra gamla Tesla V100-kort med 32 GB var.",
            "base_reward": 400,
            "difficulty_multiplier": 4.0
        },
        {
            "id": 16,
            "text": "Open AI har släppt en ny avancerad språkmodell för IT-säkerhet, kallad GPT‑6 Cyber, rapporterar Neowin. Enligt företaget tar den ett stort steg framåt för säkerhetsforskning och cyberförsvar.",
            "base_reward": 425,
            "difficulty_multiplier": 4.2
        },
        {
            "id": 17,
            "text": "Modellen har redan varit tillgänglig för utvalda utvecklare inom en rad projekt och har bland annat hittat nära tusen sårbarheter i Linux-kärnan som därmed har kunnat täppas till. I benchmarktestet Exploitgym får GPT‑6 Cyber 48,5 procent, vilket kan jämföras med GPT‑5.6 Cyber som får 32,1 procent, så den nya modellen är drygt 50 procent bättre.",
            "base_reward": 450,
            "difficulty_multiplier": 4.4
        },
        {
            "id": 18,
            "text": "Även Mozilla har haft tillgång till en förhands­version av modellen och har hittat 81 nya sårbarheter i Firefox. Modellen upptäckte även 30 redan kända brister som visar sig vara mer allvarliga än tidigare trott.",
            "base_reward": 475,
            "difficulty_multiplier": 4.6
        },
        {
            "id": 19,
            "text": "Till att börja med kommer GPT‑6 Cyber vara tillgänglig via API och Codex för utvalda kunder i Daybreak Red-programmet, samtidigt som föregångaren GPT‑5.6 Cyber blir tillgänglig för alla Daybreak Red-kunder och fler kunder i Daybreak Blue-programmet får tillgång till GPT‑6 Astra.",
            "base_reward": 500,
            "difficulty_multiplier": 4.8
        },
        {
            "id": 20,
            "text": "Senare i veckan ska företaget släppa GPT‑6.2 Astra och GPT‑6.2 Sol med ”betydelsefulla” förbättringar gentemot föregångarna, och för första gången kommer de nya modellerna vara tillgängliga via Google Cloud från första dagen och inte enbart Azure och AWS.",
            "base_reward": 525,
            "difficulty_multiplier": 5.0
        },
        {
            "id": 21,
            "text": "Ingen av de specialiserade Cyber-modellerna har varit tillgänglig för konsumenter med Chat GPT-abonnemang, och så lär det fortsätta. Open AI riktar dessa modeller specifikt mot säkerhets­forskare och utvecklare på företag och i öppna källkod-projekt som jobbar med säkerhetskritisk mjukvara.",
            "base_reward": 550,
            "difficulty_multiplier": 5.2
        },
        {
            "id": 22,
            "text": "Gregory Kurtzer, en av medgrundarna till Linux-distributionen Cent OS, släppte nyligen ett experiment han har jobbat med den senaste tiden som öppen källkod: Ginux.",
            "base_reward": 575,
            "difficulty_multiplier": 5.4
        },
        {
            "id": 23,
            "text": "Ginux är en Linux-kompatibel operativsystems­kärna (kernel) som är utvecklad i en enda gigantisk session i Open AI:s Codex med GPT 5.6 Sol, skriver It's Foss. Namnet är en blandning av Linux, Greg och GPT. Koden är huvudsakligen skriven i Rust och på insidan är minneshantering, filsystem, schemaläggning och andra grundläggande funktioner helt annorlunda. Men tack vare ABI-kompatibilitet i userspace kan den köra mjukvara kompilerad för Linux.",
            "base_reward": 600,
            "difficulty_multiplier": 5.6
        },
        {
            "id": 24,
            "text": "Kärnan är experimentell och långt ifrån komplett – bara 82 av de 375 systemfunktionerna i Linux 6.12 som Gregory Kurtzer utgick ifrån är fullt fungerande – men utvecklaren har ändå lyckats köra igång Rocky Linux 10 med Ginux som kärna.",
            "base_reward": 625,
            "difficulty_multiplier": 5.8
        },
        {
            "id": 25,
            "text": "Syftet med projektet är huvudsakligen att undersöka hur de allra senaste språkmodellerna klarar extremt komplicerade programmerings­uppgifter. Processen tog 11 dagar, under vilka Codex skrev runt 139 000 rader kod och gjorde över tusen Git-incheckningar.",
            "base_reward": 650,
            "difficulty_multiplier": 6.0
        },
        {
            "id": 26,
            "text": "Microsoft vill att en stor del av personalen ska gå frivilligt och det kan märkas i produkterna du använder varje dag. Runt 60 000 anställda i USA, Kanada, Indien och Storbritannien får ett utköpserbjudande uppger en källa med insyn för CNBC. Det är ungefär var fjärde av bolagets 223 000 anställda och bland dem som omfattas finns personal på Xbox, Windows och Copilot.",
            "base_reward": 675,
            "difficulty_multiplier": 6.2
        },
        {
            "id": 27,
            "text": "Drivkraften är AI. Microsoft har gett programmerare, säljare och logistikpersonal AI-verktyg och ska ha sett märkbara resultat, samtidigt som den dyra datacenterutbyggnaden pressar ekonomin. Redan för ett och ett halvt år sedan berättade Satya Nadella att runt 30 procent av bolagets kod skrevs av AI. Nu ska alltså färre människor klara jobbet med ännu mer AI som stöd.",
            "base_reward": 700,
            "difficulty_multiplier": 6.4
        },
        {
            "id": 28,
            "text": "Tajmingen är minst sagt intressant för dig som kör Windows. I somras lovade Nadella att kvaliteten i Windows 11 skulle prioriteras efter flera år av buggar. Sedan dess har augustis uppdatering fått spel att krascha och septembers krävt en nöduppdatering innan nästa omgång buggar slog ut Filhistorik och fick Battlefield 6 att krascha. Med färre erfarna ögon som granskar koden innan den når din dator blir det knappast lättare att hålla löftet.",
            "base_reward": 725,
            "difficulty_multiplier": 6.6
        },
        {
            "id": 29,
            "text": "Att AI ännu inte levererar fullt ut finns det tecken på även inom Microsoft. En av bolagets toppchefer, Ryan Roslansky, har nyligen klagat på AI slop i arbetslivet. I en färsk studie från amerikanska NBER svarade dessutom 90 procent av 9 000 tillfrågade chefer att tekniken ännu inte gett någon märkbar produktivitetsvinst. Det ska samtidigt sägas att det är en bild av läget just nu. AI-verktygen blir bättre i rask takt och potentialen finns där, men någon tydlig vinst har vi ännu inte fått se.",
            "base_reward": 750,
            "difficulty_multiplier": 6.8
        },
        {
            "id": 30,
            "text": "Den som vill ta paketet måste bestämma sig i början av december och lämnar i så fall bolaget den 31 december. Erbjudandet går ända upp till vicepresidenter medan bland annat cybersäkerhet, datacenter och marknadsföring står utanför. Microsoft ska inte ha någon målsiffra, men när bolaget i våras erbjöd frivillig pension till 7 procent av de amerikanska anställda tackade drygt 30 procent av dem ja.",
            "base_reward": 775,
            "difficulty_multiplier": 7.0
        },
        {
            "id": 31,
            "text": "Tror du att Windows och Xbox blir bättre eller sämre med mer AI och färre anställda?",
            "base_reward": 800,
            "difficulty_multiplier": 7.2
        },
        {
            "id": 32,
            "text": "Ryzen AI Max+ 495 är efterföljaren till Ryzen AI Max+ 395 och har 16 Zen 5-kärnor, grafikkretsen Radeon 8065S med 40 RDNA 3.5-enheter och en NPU på upp till 55 TOPS. Den största skillnaden är att kretsen hanterar upp till 192 GB enhetligt LPDDR5X-minne, mot föregångarens 128 GB. Det innebär att upp till 160 GB av minnet kan allokeras till grafikkretsen, vilket enligt AMD räcker för AI-modeller med över 300 miljarder parametrar i 4-bitars kvantisering.",
            "base_reward": 825,
            "difficulty_multiplier": 7.4
        },
        {
            "id": 33,
            "text": "Det både smakar och kostar när man önskar 192 GB delat minne.",
            "base_reward": 850,
            "difficulty_multiplier": 7.6
        },
        {
            "id": 34,
            "text": "Först ut i butik är AMD:s egen utvecklarplattform Ryzen AI Halo, som nu säljs hos den amerikanska kedjan Micro Center för 7 299.99 dollar - 3 300 dollar mer än Ryzen AI Max+ 395 ursprungligen såldes för. Den nya konfigurationen har 192 GB minne, alltså 64 GB mer än föregångaren, 2 TB SSD, 10 Gbit/s-nätverk och Wi-Fi 7, och levereras med Linux. Windows 11 stöds också, men en Windowsversion med Microsofts utvecklingsmiljö Project Zenith väntas först senare.",
            "base_reward": 875,
            "difficulty_multiplier": 7.8
        },
        {
            "id": 35,
            "text": "Parallellt har OneXPlayer presenterat Super X Pro, till ett påpassligt dubstep-soundtrack. Det rör sig om en kompakt 2-i-1-dator som är först med att erbjuda den nya kretsen i bärbart format. Den har 192 GB minne, en 2,8K AMOLED-skärm på 120 Hz och en 85,58 Wh-batteri med 240 W-laddare. För att nå 120 W TDP krävs ett externt vätskekylningssystem. Något pris eller releasedatum har OneXPlayer inte offentliggjort, endast att datorn kommer “snart”.",
            "base_reward": 900,
            "difficulty_multiplier": 8.0
        },
        {
            "id": 36,
            "text": "Båda maskinerna siktar på användare som vill köra stora AI-modeller lokalt, men med olika upplägg: AMD:s Halo är en stationär minidator för utvecklare, medan OneXPlayer vill ge samma kraft i en bärbar form oavsett för AI eller gaming.",
            "base_reward": 925,
            "difficulty_multiplier": 8.2
        },
        {
            "id": 37,
            "text": "Nvidias nästa generation grafikkort, med kodnamnet Rubin, och det mesta av AMD:s kommande RDNA 5-baserade Radeon-kort riskerar att skjutas upp ända till 2028. Det är innebörden av nya uppgifter från läckan enligt Kepler_L2, som pekar ut fullt upptagna fabriker som boven i dramat, eftersom AI-acceleratorer äter upp den tillverkningskapacitet som annars gått till spelkort.",
            "base_reward": 950,
            "difficulty_multiplier": 8.4
        },
        {
            "id": 38,
            "text": "Ska ryktena stämma betyder det att både RTX 50-serien och Radeon RX 9000-serien får jobba övertid som toppkort betydligt längre än väntat. Det är inga goda nyheter för den som hoppats kunna uppgradera nästa år, särskilt i ett läge där minnesbrist redan pressat upp priserna på grafikkort.",
            "base_reward": 975,
            "difficulty_multiplier": 8.6
        },
        {
            "id": 39,
            "text": "Ett undantag ska finnas. AMD:s krets med kodnamnet AT2 uppges fortfarande vara på väg redan 2027, en krets i övre mellanklassen med 40 compute units och rykten om 12 gigabyte minne på en 192-bit buss. Nvidias Rubin-generation ska däremot bestå av hela fem kretsar, enligt Guru3d från GR202 till GR207, samtliga tidsatta till 2028, vilket antyder en bredd som spänner från absoluta toppmodeller till mer prisvärda alternativ.",
            "base_reward": 1000,
            "difficulty_multiplier": 8.8
        },
        {
            "id": 40,
            "text": "Uppgifterna går på tvären mot vad Youtube-kanalen Moore's Law is Dead tidigare hävdat, nämligen en RTX 60-lansering redan under första halvan av 2027. Redan i somras sa AMD:s kortpartners till nederländska Tweakers att de saknade klarhet i tidsplanen, med allt från sen höst 2027 till tidig 2028 som gissningar. Som alltid med den här typen av läckor är det ord mot ord tills Nvidia eller AMD själva säger något, men mönstret pekar onekligen mot ett längre liv för dagens grafikkort.",
            "base_reward": 1025,
            "difficulty_multiplier": 9.0
        },
        {
            "id": 41,
            "text": "Nvidia lanserar en betaversion av PAIR (Personal AI Router), ett verktyg som slår ihop beräkningskraften i hemmets datorer till ett gemensamt AI-kluster. Om du har flera enheter hemma med kompatibla grafikkort varför inte låta de arbeta tillsammans, är frågan Nvidias ingenjörer ställde sig.",
            "base_reward": 1050,
            "difficulty_multiplier": 9.2
        },
        {
            "id": 42,
            "text": "När en AI-agent delar upp problem i flera deluppgifter hamnar de i vanliga fall i \"kö\" hos grafikkortet. Om hemanvändaren istället har installerat PAIR på nätverkade enheter skickas istället uppgifter ut till lediga noder på nätverket, vilket leder till att uppgifterna kan bearbetas parallellt.",
            "base_reward": 1075,
            "difficulty_multiplier": 9.4
        },
        {
            "id": 43,
            "text": "PAIR använder Ollamas och LM Studios standardportar, vilket innebär att agenter och verktyg som redan pekar mot dessa tjänster fungerar utan några ändringar. Med andra ord har agenten fortfarande kontroll över vad som skall köras, medan PAIR bestämmer var det körs.",
            "base_reward": 1100,
            "difficulty_multiplier": 9.6
        },
        {
            "id": 44,
            "text": "Mjukvaran har stöd för bland annat Ollama, som är en av de populärare lösningarna för hemanvändare.",
            "base_reward": 1125,
            "difficulty_multiplier": 9.8
        },
        {
            "id": 45,
            "text": "I ett demonstrationstest med Qwen 3.6 35B på Ollama tog en femdelad agentuppgift 6 minuter och 18 sekunder på en enskild RTX 5090, jämfört med 3 minuter och 48 sekunder med ett tvånoderskluster med PAIR. I sedvanlig ordning skall man ta presentationsresultat med en nypa salt, men onekligen ser premissen lovande ut.",
            "base_reward": 1150,
            "difficulty_multiplier": 10.0
        },
        {
            "id": 46,
            "text": "För den som är intresserad av lokal AI och har exempelvis flera speldatorer i hemmet kan PAIR vara något att experimentera med. Mjukvaran fungerar på Windows, macOS och Linux och stöder system med GeForce RTX 20-serien eller nyare, samt Nvidia DGX Spark och Apple M4+. Projektet är öppen källkod och finns tillgängligt som beta nu.",
            "base_reward": 1175,
            "difficulty_multiplier": 10.2
        },
        {
            "id": 47,
            "text": "På Computex visade Nvidia upp DGX Station, lilla DGX Sparks betydligt kraftfullare storasyskon som ska tillverkas av partnertillverkare som HP, Dell och Exxact. Nvidia ville inte ange något pris på datorn, men det spekulerades om ett pris på uppåt 100 000 dollar. Det visar sig stämma rätt bra.",
            "base_reward": 1200,
            "difficulty_multiplier": 10.4
        },
        {
            "id": 48,
            "text": "Först ut med en färdig modell av DGX Station är Exxact, rapporterar Tom's Hardware. Företagets Valence VWS-158270643 har nu fått ett pris i USA: 94 930 dollar, motsvarande knappt 1 125 000 kronor med svensk moms (även om de flesta kunder kan dra av momsen).",
            "base_reward": 1225,
            "difficulty_multiplier": 10.6
        },
        {
            "id": 49,
            "text": "Men priser har även dykt upp på bland annat Asus Expertcenter Pro ET900N G3 och MSI Xpertstation WS300T60L, som listas för motsvarande 1,57 respektive 1,4 miljoner kronor i brittiska butiken Scan (omräknat till svensk moms).",
            "base_reward": 1250,
            "difficulty_multiplier": 10.8
        },
        {
            "id": 50,
            "text": "Oavsett tillverkare drivs DGX Station av samma GB300-krets som sitter i Nvidias AI-servrar, som kombinerar grafikkretsen Blackwell Ultra och ARM-processorn Grace via Nvlink-C2C med 900 GB/s bandbredd. Direktanslutet till grafikkretsen sitter 252 GB HBM3E-minne och i anslutning till processorn ytterligare 496 GB LPDDR5X-minne som delas med grafikkretsen. Totalt har användaren alltså 748 GB minne att leka med för träning, inferens och finjustering av stora språkmodeller lokalt.",
            "base_reward": 1275,
            "difficulty_multiplier": 11.0
        },
        {
            "id": 51,
            "text": "Den fullstora torndatorn har även fyra M.2-kortplatser, varav två har stöd för den nya PCI Express 6.0-standarden, samt en PCI Express-kortplats för ett grafikkort så att datorn kan anslutas till skärmar. Utöver dessa finns bland annat två Connectx-8-nätverksportar med upp till 800 Gbit/s, praktiskt för att kombinera flera arbetsstationer och jobba med ännu större modeller.",
            "base_reward": 1300,
            "difficulty_multiplier": 11.2
        }
    ],
    "journalists": [
        {
            "id": 1,
            "name": "Junior Reporter",
            "cost": 100,
            "productionRate": 5,
            "maintenanceCost": 1,
            "description": "Writes small news snippets. Produces 5 SweCoins/sec."
        },
        {
            "id": 2,
            "name": "Senior Editor",
            "cost": 1000,
            "productionRate": 50,
            "maintenanceCost": 10,
            "description": "Writes deep-dive investigative pieces."
        }
    ]
};

const saveGame = (gameState) => {
    localStorage.setItem('sweClickers_state', JSON.stringify(gameState));
};

const loadGame = () => {
    const saved = localStorage.getItem('sweClickers_state');
    if (saved) {
        try {
            return JSON.parse(saved);
        } catch (e) {
            console.error("Failed to parse saved game:", e);
        }
    }
    return null;
};

const calculateCompleteness = (inputVal, targetText) => {
    if (!targetText || targetText.length === 0) return 0;
    const typedCount = Math.min(inputVal.length, targetText.length);
    return typedCount / targetText.length;
};

const formatSweCoins = (value) => {
    if (value === Infinity) return "infinite";
    if (value < 100000) return Math.floor(value).toLocaleString();
    if (value < 1000000) {
        const val = value / 1000;
        return `${val.toFixed(1).replace(/\.0$/, '')} tusen`;
    }
    if (value < 1000000000) {
        const val = value / 1000000;
        return `${val.toFixed(1).replace(/\.0$/, '')} miljoner`;
    }
    if (value < 1000000000000) {
        const val = value / 1000000000;
        return `${val.toFixed(1).replace(/\.0$/, '')} miljarder`;
    }
    const val = value / 1000000000000;
    return `${val.toFixed(1).replace(/\.0$/, '')} triljoner`;
};

const calculateWordReward = (wordBaseReward, difficultyMultiplier, accuracy, timeSpentSeconds, completeness, incorrectCharsCount = 0, inputLength = 0, targetLength = 0) => {
    const K = 50; // Magnitude of the speed bonus
    const speedBonus = K / (1 + timeSpentSeconds);
    
    const baseScore = wordBaseReward * difficultyMultiplier * accuracy * completeness;
    const speedBonusContribution = speedBonus * accuracy * completeness;
    
    const penaltyFactor = (1 - completeness) * (1 - accuracy);
    const penalty = (incorrectCharsCount * 5) * penaltyFactor;
    
    let exceededPenalty = 0;
    if (inputLength > targetLength) {
        const exceededAmount = inputLength - targetLength;
        exceededPenalty = (exceededAmount * 20) * (1 + (exceededAmount / targetLength));
    }
    
    const totalReward = (baseScore + speedBonusContribution) - penalty - exceededPenalty;
    
    return {
        baseScore,
        speedBonusContribution,
        penalty,
        exceededPenalty,
        totalReward: Math.max(0, totalReward)
    };
};

const triggerSingularity = () => {
    gameState.sweCoins = Infinity;
    
    const container = document.getElementById('game-container');
    const shop = document.getElementById('shop-sidebar');
    const workers = document.querySelectorAll('.worker-box');
    
    if (container) {
        container.classList.add('fade-out');
        setTimeout(() => {
            container.classList.add('hidden');
            document.getElementById('game-over-overlay').style.display = 'flex';
            if (productionInterval) clearInterval(productionInterval);
        }, 1000);
    } else {
        document.getElementById('game-over-overlay').style.display = 'flex';
        if (productionInterval) clearInterval(productionInterval);
    }

    if (shop) {
        shop.classList.add('fade-out');
        setTimeout(() => {
            shop.classList.add('hidden');
        }, 1000);
    }

    if (workers.length > 0) {
        const shuffledWorkers = Array.from(workers).sort(() => Math.random() - 0.5);
        shuffledWorkers.forEach((worker, index) => {
            setTimeout(() => {
                worker.classList.add('fade-out');
                setTimeout(() => {
                    worker.classList.add('hidden');
                }, 1000);
            }, index * 150);
        });
    }
};

const calculateCompletionBonus = (mistakesCount) => {
    const BASE_COMPLETION_BONUS = 100;
    const PENALTY_PER_MISTAKE = 5;
    const bonus = BASE_COMPLETION_BONUS - (mistakesCount * PENALTY_PER_MISTAKE);
    return Math.max(0, bonus);
};

const loadNextParagraph = (index) => {
    if (index < 0 || index >= paragraphs.length) return null;
    
    const paraData = JSON.parse(JSON.stringify(paragraphs[index]));
    const p = {
        ...paraData,
        words: paraData.text.split(/\s+/).filter(w => w.length > 0),
        completedWords: new Set(),
        completedWordStates: {},
        wordOffsets: [],
        cumulativeReward: 0
    };

    let lastOffset = 0;
    p.words.forEach((word) => {
        const start = p.text.indexOf(word, lastOffset);
        p.wordOffsets.push({ start, end: start + word.length });
        lastOffset = start + word.length;
    });

    return p;
};


let gameState = {
    sweCoins: 0,
    currentParagraphIndex: 0,
    typingStartTime: null,
    completedParagraphs: [],
    shuffledParagraphs: null,
    currentWordIndex: 0,
    mistakesCount: 0,
    purchasedUpgrades: [],
    workers: [],
    workerTypeIndices: {},
    expandedTypes: {}
};

let paragraphs = [];
let currentParagraph = null;
let rawData = null;
let sweCoinsGainTimeout = null;

const paragraphDisplay = document.getElementById('paragraph-display');
const typingInput = document.getElementById('typing-input');
const sweCoinsDisplay = document.getElementById('swe-coins');
const sweCoinsGainDisplay = document.getElementById('swe-coins-gain');
const sweCoinsPerSecDisplay = document.getElementById('swe-coins-per-sec');
const completenessPercentage = document.getElementById('completeness-percentage');
const completenessBar = document.getElementById('completeness-bar');

const generateSwedishName = () => {
    const firstNames = GAME_DATA.swedishNames.first;
    const lastNames = GAME_DATA.swedishNames.last;
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    return `${firstName} ${lastName}`;
};

async function initGame() {
    const savedState = loadGame();
    if (savedState) {
        gameState = { ...gameState, ...savedState };
    }

    rawData = GAME_DATA;
    paragraphs = GAME_DATA.paragraphs;
    
    if (paragraphs && paragraphs.length > 0) {
        if (!gameState.shuffledParagraphs) {
            gameState.shuffledParagraphs = shuffleArray(rawData.paragraphs);
            saveGame(gameState);
        }
        paragraphs = gameState.shuffledParagraphs;
        currentParagraph = loadNextParagraph(gameState.currentParagraphIndex);
        
        gameState.currentWordIndex = 0;
        updateUI();
        setupInput();

        productionInterval = setInterval(() => {
            let totalProduction = 0;
            gameState.workers.forEach(worker => {
                totalProduction += worker.productionRate;
            });
            gameState.sweCoins += totalProduction;
            if (sweCoinsDisplay) {
                sweCoinsDisplay.textContent = formatSweCoins(gameState.sweCoins);
            }
            if (sweCoinsPerSecDisplay) {
                sweCoinsPerSecDisplay.textContent = formatSweCoins(totalProduction);
            }
            renderUpgrades();
        }, 1000);
    } else {
        notification.textContent = "No paragraphs found in data.";
    }
}




const updateCursorHighlight = (index, force = false, skipSpaces = false) => {
    const chars = paragraphDisplay.querySelectorAll('.char');
    let targetIdx = Math.max(0, index);
    
    if (skipSpaces) {
        while (targetIdx < chars.length && chars[targetIdx].textContent === ' ') {
            targetIdx++;
        }
    }

    chars.forEach((char, idx) => {
        const isCompleted = currentParagraph.completedWords.has(gameState.currentWordIndex);
        if (idx === targetIdx && (!force || !isCompleted)) {
            char.classList.add('active-cursor');
        } else {
            char.classList.remove('active-cursor');
        }
    });
};

const handleSpace = () => {
    if (!currentParagraph || !currentParagraph.words || currentParagraph.words.length === 0) return;

    const inputVal = typingInput.value.trim();
    if (inputVal.length === 0) {
        typingInput.value = '';
        return;
    }

    const wordIdx = gameState.currentWordIndex;
    const currentWord = currentParagraph.words[wordIdx];
    const offset = currentParagraph.wordOffsets[wordIdx];

    if (offset) {
        updateCursorHighlight(offset.end + 1, true, true);
    }
    
    typingInput.value = '';

    const endTime = Date.now();
    let timeSpent = 1;
    if (gameState.typingStartTime) {
        timeSpent = (endTime - gameState.typingStartTime) / 1000;
    }
    
    let correctCount = 0;
    let incorrectCount = 0;
    
    const evaluationLength = Math.min(inputVal.length, currentWord.length);
    for (let i = 0; i < evaluationLength; i++) {
        if (inputVal[i] === currentWord[i]) {
            correctCount++;
        } else {
            incorrectCount++;
        }
    }

    gameState.mistakesCount += incorrectCount;
    const accuracy = inputVal.length > 0 ? correctCount / inputVal.length : 0;
    const completeness = calculateCompleteness(inputVal.substring(0, evaluationLength), currentWord);
    
    const wordBaseReward = currentParagraph.base_reward / currentParagraph.words.length;
    
    let rewardObj = calculateWordReward(
        wordBaseReward, 
        currentParagraph.difficulty_multiplier, 
        accuracy, 
        timeSpent,
        completeness,
        incorrectCount,
        evaluationLength,
        currentWord.length
    );

    let bonus = 0;
    if (wordIdx === currentParagraph.words.length - 1 && completeness === 1) {
        bonus = calculateCompletionBonus(gameState.mistakesCount);
        console.log("Completion Bonus Awarded:", bonus);
    }

    console.group("Space Submission Breakdown");
    console.log("Word:", currentWord);
    console.log("Input:", inputVal);
    console.log("Time Spent:", timeSpent.toFixed(2), "s");
    console.log("Accuracy:", (accuracy * 100).toFixed(2), "%");
    console.log("Completeness:", (completeness * 100).toFixed(2), "%");
    console.log("Correct Chars:", correctCount);
    console.log("Incorrect Chars:", incorrectCount);
    console.log("Evaluation Length:", evaluationLength);
    console.log("Target Word Length:", currentWord.length);
    console.log("Word Base Reward:", wordBaseReward.toFixed(2));
    console.log("Difficulty Multiplier:", currentParagraph.difficulty_multiplier);
    console.log("Final Reward:", (rewardObj.totalReward + bonus).toFixed(2));
    console.log("Completion Bonus:", bonus);
    console.groupEnd();

    updateDebugOverlay({
        paragraphIndex: gameState.currentParagraphIndex,
        sweCoins: gameState.sweCoins + (rewardObj.totalReward + bonus),
        accuracy: accuracy,
        completeness: completeness,
        timeSpent: timeSpent,
        correctChars: correctCount,
        incorrectChars: incorrectCount,
        baseReward: wordBaseReward,
        difficultyMultiplier: currentParagraph.difficulty_multiplier,
        finalReward: rewardObj.totalReward + bonus,
        completionBonus: bonus
    });

    let totalGain = (rewardObj.totalReward + bonus) * (gameState.purchasedUpgrades.includes('quindecuple-swecoins') ? 750 : (gameState.purchasedUpgrades.includes('quattuorcuple-swecoins') ? 700 : (gameState.purchasedUpgrades.includes('tredecuple-swecoins') ? 650 : (gameState.purchasedUpgrades.includes('duodecuple-swecoins') ? 600 : (gameState.purchasedUpgrades.includes('undecuple-swecoins') ? 550 : (gameState.purchasedUpgrades.includes('decuple-swecoins') ? 500 : (gameState.purchasedUpgrades.includes('nonuple-swecoins') ? 450 : (gameState.purchasedUpgrades.includes('octuple-swecoins') ? 400 : (gameState.purchasedUpgrades.includes('septuple-swecoins') ? 350 : (gameState.purchasedUpgrades.includes('sextuple-swecoins') ? 300 : (gameState.purchasedUpgrades.includes('quintuple-swecoins') ? 250 : (gameState.purchasedUpgrades.includes('quadruple-swecoins') ? 200 : (gameState.purchasedUpgrades.includes('triple-swecoins') ? 150 : (gameState.purchasedUpgrades.includes('double-swecoins') ? 100 : 1))))))))))))));
    if (!isNaN(totalGain)) gameState.sweCoins += totalGain;
    
    if (sweCoinsDisplay) {
        sweCoinsDisplay.textContent = formatSweCoins(gameState.sweCoins);
    }
    
    if (sweCoinsGainDisplay) {
        if (sweCoinsGainTimeout) clearTimeout(sweCoinsGainTimeout);
        
        sweCoinsGainDisplay.textContent = `+${totalGain.toFixed(2)}`;
        sweCoinsGainTimeout = setTimeout(() => {
            sweCoinsGainDisplay.classList.add('fade-out');
            setTimeout(() => {
                sweCoinsGainDisplay.textContent = '';
                sweCoinsGainDisplay.classList.remove('fade-out');
            }, 500);
        }, 3000);
    }
    
    currentParagraph.cumulativeReward += totalGain;

    // Mark word as complete and preserve correct/incorrect highlights
    currentParagraph.completedWords.add(wordIdx);
    const spans = paragraphDisplay.querySelectorAll(`.char`);
    
    const states = [];
    for (let i = offset.start; i < offset.end; i++) {
        const relIdx = i - offset.start;
        
        if (relIdx < evaluationLength) {
            if (inputVal[relIdx] === currentWord[relIdx]) {
                spans[i].className = 'char correct';
                states.push('correct');
            } else {
                spans[i].className = 'char incorrect';
                states.push('incorrect');
            }
        } else {
            // Character is beyond what was evaluated for this word submission
            // Keep its default style (from updateUI)
            spans[i].className = 'char';
            states.push('none');
        }
    }
    currentParagraph.completedWordStates[wordIdx] = states;

    gameState.currentWordIndex++;

    if (gameState.currentWordIndex >= currentParagraph.words.length) {
        gameState.currentWordIndex = 0;
        gameState.currentParagraphIndex++;
        gameState.typingStartTime = null;
        
        if (gameState.currentParagraphIndex >= paragraphs.length) {
            gameState.shuffledParagraphs = shuffleArray(rawData.paragraphs);
            refreshParagraphs();
            gameState.currentParagraphIndex = 0;
        }
        
        currentParagraph = loadNextParagraph(gameState.currentParagraphIndex);
        updateUI();
    } else {
        gameState.typingStartTime = Date.now();
    }

    saveGame(gameState);
};

const handleSend = () => {
    if (!currentParagraph) return;
    
    const inputVal = typingInput.value.trim();
    
    if (gameState.currentWordIndex === 0 && inputVal.length === 0) {
        gameState.currentParagraphIndex++;
        gameState.typingStartTime = null;
        gameState.currentWordIndex = 0;
        gameState.mistakesCount = 0;
        
        if (gameState.currentParagraphIndex >= paragraphs.length) {
            if (rawData) {
                gameState.shuffledParagraphs = shuffleArray(rawData.paragraphs);
                gameState.currentParagraphIndex = 0;
                gameState.mistakesCount = 0;
                saveGame(gameState);
                paragraphs = gameState.shuffledParagraphs;
            }
        }
        
        currentParagraph = loadNextParagraph(gameState.currentParagraphIndex);
        if (currentParagraph) {
            updateUI();
        }
        return;
    }

    const isLastWord = gameState.currentWordIndex === currentParagraph.words.length - 1;
    const currentWord = currentParagraph.words[gameState.currentWordIndex];
    const isCurrentWordDone = currentWord && typingInput.value.trim().length >= currentWord.length;

    const isComplete = (gameState.currentWordIndex >= currentParagraph.words.length) || (isLastWord && isCurrentWordDone);
    const hasUpgrade = gameState.purchasedUpgrades.includes('pro-krastinering');

    if (!isComplete && !hasUpgrade) {
        return;
    }

    let totalReward = 0;
    let totalBonus = 0;
    let localAccuracy = 0;
    let localCompleteness = 0;
    let localTimeSpent = 0;
    let localCorrectCount = 0;
    let localIncorrectCount = 0;
    let localWordBaseReward = 0;
    
    const remainingInputParts = inputVal.split(/\s+/).filter(p => p.length > 0);
    
    for (let i = 0; i < remainingInputParts.length && (gameState.currentWordIndex + i) < currentParagraph.words.length; i++) {
        const wordIdx = gameState.currentWordIndex + i;
        const targetWord = currentParagraph.words[wordIdx];
        const typedPart = remainingInputParts[i];
        
        const endTime = Date.now();
        localTimeSpent = gameState.typingStartTime ? (endTime - gameState.typingStartTime) / 1000 : 1;
        
        localCorrectCount = 0;
        localIncorrectCount = 0;
        
        for (let j = 0; j < typedPart.length; j++) {
            if (j < targetWord.length && typedPart[j] === targetWord[j]) {
                localCorrectCount++;
            } else {
                localIncorrectCount++;
            }
        }

        gameState.mistakesCount += localIncorrectCount;
        localAccuracy = typedPart.length > 0 ? localCorrectCount / typedPart.length : 0;
        localCompleteness = calculateCompleteness(typedPart, targetWord);
        
        localWordBaseReward = currentParagraph.base_reward / currentParagraph.words.length;
        
        const reward = calculateWordReward(
            localWordBaseReward, 
            currentParagraph.difficulty_multiplier, 
            localAccuracy, 
            localTimeSpent,
            localCompleteness,
            localIncorrectCount,
            typedPart.length,
            targetWord.length
        );

        let bonus = 0;
        if (wordIdx === currentParagraph.words.length - 1 && localCompleteness === 1) {
            bonus = calculateCompletionBonus(gameState.mistakesCount);
            console.log("Completion Bonus Awarded:", bonus);
        }

        let multiplier = 1;
        if (gameState.purchasedUpgrades.includes('octuple-swecoins')) {
            multiplier = 8;
        } else if (gameState.purchasedUpgrades.includes('septuple-swecoins')) {
            multiplier = 7;
        } else if (gameState.purchasedUpgrades.includes('sextuple-swecoins')) {
            multiplier = 6;
        } else if (gameState.purchasedUpgrades.includes('quintuple-swecoins')) {
            multiplier = 5;
        } else if (gameState.purchasedUpgrades.includes('quadruple-swecoins')) {
            multiplier = 4;
        } else if (gameState.purchasedUpgrades.includes('triple-swecoins')) {
            multiplier = 3;
        } else if (gameState.purchasedUpgrades.includes('double-swecoins')) {
            multiplier = 2;
        }
        totalBonus += bonus * multiplier;
        currentParagraph.completedWords.add(wordIdx);
        
        const offset = currentParagraph.wordOffsets[wordIdx];
        const spans = paragraphDisplay.querySelectorAll('.char');
        
        const states = [];
        for (let k = offset.start; k < offset.end; k++) {
            const relIdx = k - offset.start;
            if (relIdx < inputVal.length && inputVal[relIdx] === targetWord[relIdx]) {
                spans[k].className = 'char correct';
                states.push('correct');
            } else {
                spans[k].className = 'char incorrect';
                states.push('incorrect');
            }
        }
        currentParagraph.completedWordStates[wordIdx] = states;
    }

    if (!isNaN(totalReward)) gameState.sweCoins += totalReward;
    
    // Ensure cumulativeReward is treated as a number
    if (typeof currentParagraph.cumulativeReward !== 'number') {
        currentParagraph.cumulativeReward = 0;
    }
    currentParagraph.cumulativeReward += totalReward;
    
    if (sweCoinsDisplay) {
        sweCoinsDisplay.textContent = formatSweCoins(gameState.sweCoins);
    }
    
    updateDebugOverlay({
        paragraphIndex: gameState.currentParagraphIndex,
        sweCoins: gameState.sweCoins,
        accuracy: localAccuracy,
        completeness: localCompleteness,
        timeSpent: localTimeSpent,
        correctChars: localCorrectCount,
        incorrectChars: localIncorrectCount,
        baseReward: localWordBaseReward,
        difficultyMultiplier: currentParagraph.difficulty_multiplier,
        finalReward: totalReward,
        completionBonus: totalBonus
    });
    
    const displayReward = (typeof currentParagraph.cumulativeReward === 'number' ? currentParagraph.cumulativeReward : 0).toFixed(2);
    notification.textContent = `Total Paragraph Reward: ${displayReward} SweCoins.`;
    typingInput.value = '';

    if (sweCoinsGainDisplay) {
        if (sweCoinsGainTimeout) clearTimeout(sweCoinsGainTimeout);
        
        sweCoinsGainDisplay.textContent = `+${totalReward.toFixed(2)}`;
        sweCoinsGainTimeout = setTimeout(() => {
            sweCoinsGainDisplay.classList.add('fade-out');
            setTimeout(() => {
                sweCoinsGainDisplay.textContent = '';
                sweCoinsGainDisplay.classList.remove('fade-out');
            }, 500);
        }, 3000);
    }

    gameState.currentWordIndex = Math.max(gameState.currentWordIndex, currentParagraph.words.length);
    
    if (gameState.currentWordIndex >= currentParagraph.words.length) {
        gameState.currentParagraphIndex++;
        gameState.typingStartTime = null;
        gameState.currentWordIndex = 0;
        
        if (gameState.currentParagraphIndex >= paragraphs.length) {
            if (rawData) {
                gameState.shuffledParagraphs = shuffleArray(rawData.paragraphs);
                gameState.currentParagraphIndex = 0;
                saveGame(gameState);
                paragraphs = gameState.shuffledParagraphs;
            }
        }
        
        currentParagraph = loadNextParagraph(gameState.currentParagraphIndex);
        if (currentParagraph) {
            updateUI();
        }
    } else {
        gameState.typingStartTime = Date.now();
    }

    saveGame(gameState);
};

function setupInput() {
    typingInput.addEventListener('input', () => {
        let inputVal = typingInput.value;
        const chars = paragraphDisplay.querySelectorAll('.char');
        
        if (gameState.typingStartTime === null && inputVal.length > 0) {
            gameState.typingStartTime = Date.now();
        }

        // Handle immediate highlighting for each character based on typed value
        for (let i = 0; i < chars.length; i++) {
            const char = chars[i];
            let isCompleted = false;
            for (let completedIdx of currentParagraph.completedWords) {
                const offset = currentParagraph.wordOffsets[completedIdx];
                if (offset && i >= offset.start && i < offset.end) {
                    isCompleted = true;
                    break;
                }
            }

            if (isCompleted) {
                const wordIdx = Array.from(currentParagraph.completedWords).find(idx => {
                    const off = currentParagraph.wordOffsets[idx];
                    return off && i >= off.start && i < off.end;
                });
                if (wordIdx !== undefined && currentParagraph.completedWordStates[wordIdx]) {
                    const state = currentParagraph.completedWordStates[wordIdx][i - currentParagraph.wordOffsets[wordIdx].start];
                    char.className = state === 'correct' ? 'char correct' : 'char incorrect';
                } else {
                    char.className = 'char correct';
                }
            } else {
                const currentWordIdx = gameState.currentWordIndex;
                const currentOffset = currentParagraph.wordOffsets[currentWordIdx];
                if (currentOffset && i >= currentOffset.start && i < currentOffset.end) {
                    const relIdx = i - currentOffset.start;
                    if (relIdx < inputVal.length) {
                        const targetChar = currentParagraph.text[i];
                        let typedChar = inputVal[relIdx];

                        // Auto-capitalize if enabled and required
                        if (gameState.purchasedUpgrades.includes('auto-capitalizer') &&
                            targetChar === targetChar.toUpperCase() &&
                            targetChar !== targetChar.toLowerCase() &&
                            typedChar === typedChar.toLowerCase()) {
                            
                            const newVal = inputVal.substring(0, relIdx) + typedChar.toUpperCase() + inputVal.substring(relIdx + 1);
                            typingInput.value = newVal;
                            inputVal = newVal; // Update local variable for subsequent processing in this loop
                        }

                        char.className = (inputVal[relIdx] === currentParagraph.text[i]) ? 'char correct' : 'char incorrect';
                    } else {
                        char.className = 'char';
                    }
                } else {
                    char.className = 'char';
                }
            }
        }

        // Update Progress UI
        const currentWord = currentParagraph.words[gameState.currentWordIndex];
        if (currentWord) {

            const completedCount = currentParagraph.completedWords.size;
            const totalWords = currentParagraph.words.length;
            const wordCompleteness = totalWords > 0 ? completedCount / totalWords : 0;
            
            completenessPercentage.textContent = `${(wordCompleteness * 100).toFixed(0)}%`;
            completenessBar.style.width = `${wordCompleteness * 100}%`;
        }

        // Update Debug Overlay
        const correctChars = paragraphDisplay.querySelectorAll('.char.correct').length;
        const accuracy = inputVal.length > 0 ? correctChars / inputVal.length : 0;
        updateDebugOverlay({
            accuracy: accuracy,
            completeness: currentParagraph?.wordCompleteness || 0, // Using a property if set, or fallback
            timeSpent: gameState.typingStartTime ? (Date.now() - gameState.typingStartTime) / 1000 : 0,
            completedWords: currentParagraph?.completedWords.size || 0,
            totalWords: currentParagraph?.words.length || 0
        });

        // Update Cursor Position
        const currentOffset = currentParagraph.wordOffsets[gameState.currentWordIndex];
        let cursorIndex = 0;
        if (currentOffset) {
            let rawCursorIndex = currentOffset.start + Math.max(0, inputVal.length);
            
            // Cap cursor at the first space after the current word if exceeded
            if (rawCursorIndex > currentOffset.end) {
                const searchText = currentParagraph.text.substring(currentOffset.end);
                const firstSpaceIndex = searchText.indexOf(' ');
                if (firstSpaceIndex !== -1) {
                    cursorIndex = currentOffset.end + firstSpaceIndex;
                } else {
                    cursorIndex = currentParagraph.text.length; // Fallback to end of text
                }
            } else {
                cursorIndex = rawCursorIndex;
            }
        } else {
            let prevChars = 0;
            for (let i = 0; i < gameState.currentWordIndex; i++) {
                prevChars += (currentParagraph.words[i]?.length || 0) + 1;
            }
            cursorIndex = prevChars + Math.max(0, inputVal.length);
        }

        // Apply cursor highlight without skipping spaces during active typing
        updateCursorHighlight(cursorIndex, false, false);
    });

    typingInput.addEventListener('keydown', (e) => {
        if (e.key === ' ') {
            e.preventDefault();
            handleSpace();
        } else if (e.key === 'Enter') {
            e.preventDefault();
            handleSend();
        }
    });





    window.addEventListener('keydown', (e) => {
        if (e.key === '~' || e.key === '`') {
            const debugOverlay = document.getElementById('debug-overlay');
            const devMenu = document.getElementById('dev-menu');
            if (debugOverlay) {
                debugOverlay.style.display = debugOverlay.style.display === 'none' ? 'block' : 'none';
            }
            if (devMenu) {
                devMenu.style.display = devMenu.style.display === 'none' ? 'block' : 'none';
            }
        }
    });
}
function updateUI() {
    sweCoinsDisplay.textContent = formatSweCoins(gameState.sweCoins);
    sweCoinsPerSecDisplay.textContent = formatSweCoins(gameState.workers.reduce((acc, w) => acc + w.productionRate, 0));
    renderUpgrades();
    renderWorkers();
    
    if (currentParagraph) {
        paragraphDisplay.innerHTML = '';
        const inputVal = typingInput.value;
        
        currentParagraph.text.split('').forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char;
            span.className = 'char';
            span.dataset.index = index;
            paragraphDisplay.appendChild(span);

            let isCompleted = false;
            for (let completedIdx of currentParagraph.completedWords) {
                const offset = currentParagraph.wordOffsets[completedIdx];
                if (offset && index >= offset.start && index < offset.end) {
                    isCompleted = true;
                    break;
                }
            }

            if (isCompleted) {
                const wordIdx = Array.from(currentParagraph.completedWords).find(idx => {
                    const off = currentParagraph.wordOffsets[idx];
                    return off && index >= off.start && index < off.end;
                });
                if (wordIdx !== undefined && currentParagraph.completedWordStates[wordIdx]) {
                    const state = currentParagraph.completedWordStates[wordIdx][index - currentParagraph.wordOffsets[wordIdx].start];
                    if (state === 'correct') {
                        span.classList.add('correct');
                    } else if (state === 'incorrect') {
                        span.classList.add('incorrect');
                    }
                }
            } else {
                const currentWordIdx = gameState.currentWordIndex;
                const currentOffset = currentParagraph.wordOffsets[currentWordIdx];
                if (currentOffset && index >= currentOffset.start && index < currentOffset.end) {
                    const relIdx = index - currentOffset.start;
                    if (relIdx < inputVal.length) {
                        if (inputVal[relIdx] === currentParagraph.text[index]) {
                            span.classList.add('correct');
                        } else {
                            span.classList.add('incorrect');
                        }
                    }
                }
            }
        });

        const currentWord = currentParagraph.words[gameState.currentWordIndex];
        if (currentWord) {
            const completedCount = currentParagraph.completedWords.size;
            const totalWords = currentParagraph.words.length;
            const wordCompleteness = totalWords > 0 ? completedCount / totalWords : 0;
            
            if (completenessPercentage) {
                completenessPercentage.textContent = `${(wordCompleteness * 100).toFixed(0)}%`;
            }
            if (completenessBar) {
                completenessBar.style.width = `${wordCompleteness * 100}%`;
            }
        }
    } else {
        if (completenessPercentage) {
            completenessPercentage.textContent = "0%";
        }
        if (completenessBar) {
            completenessBar.style.width = "0%";
        }
    }

    if (gameState.currentParagraphIndex < paragraphs.length) {
        typingInput.disabled = false;
        typingInput.placeholder = "Start typing...";
    } else {
        typingInput.disabled = true;
        typingInput.placeholder = "All paragraphs completed!";
    }
}

const renderWorkers = () => {
    const container = document.getElementById('worker-container');
    if (!container) return;

    const groupedWorkers = {};
    const totalRates = {};
    gameState.workers.forEach(worker => {
        if (!groupedWorkers[worker.title]) groupedWorkers[worker.title] = [];
        groupedWorkers[worker.title].push(worker);
        totalRates[worker.title] = (totalRates[worker.title] || 0) + worker.productionRate;
    });

    // Check for existing worker boxes in the DOM
    const existingBoxes = container.querySelectorAll('.worker-box');
    const existingTitles = Array.from(existingBoxes).map(box => box.dataset.title);

    // Remove any boxes for worker titles that are no longer in our list (shouldn't happen with this logic but good practice)
    existingBoxes.forEach(box => {
        if (!groupedWorkers[box.dataset.title]) {
            box.remove();
        }
    });

    // Add or update worker boxes
    Object.keys(groupedWorkers).forEach(title => {
        const workersOfType = groupedWorkers[title];
        let activeIdx = gameState.workerTypeIndices[title] ?? 0;
        
        if (activeIdx < 0 || activeIdx >= workersOfType.length) {
            activeIdx = 0;
            gameState.workerTypeIndices[title] = activeIdx;
        }

        const activeWorker = workersOfType[activeIdx];
        let box = container.querySelector(`.worker-box[data-title="${title}"]`);

        if (!box) {
            box = document.createElement('div');
            box.className = 'worker-box';
            box.dataset.title = title;
            container.appendChild(box);
        }

        const header = box.querySelector('.worker-header') || document.createElement('div');
        header.className = 'worker-header';
        header.innerHTML = `
            <div class="worker-title">${activeWorker.title}</div>
            <div class="worker-rate">+${totalRates[title]} SweCoins/s</div>
        `;
        if (!box.querySelector('.worker-header')) {
            box.appendChild(header);
        }


        const details = box.querySelector('.worker-details') || document.createElement('div');
        details.className = 'worker-details';

        let content = `
            <span class="worker-emoji">${activeWorker.emoji}</span>
            <div class="worker-name" style="color: #000;">${activeWorker.name}</div>
        `;

        if (workersOfType.length > 1) {
            content += `
                <div class="worker-carousel-nav" style="margin-top: 0.5rem; border-top: 1px solid #eee; padding-top: 0.5rem; display: flex; justify-content: center; align-items: center; gap: 10px;">
                    <button type="button" class="carousel-prev-btn" data-title="${title}" style="cursor:pointer; background:none; border:none; font-size: 1.2rem; padding: 0;">&lt;&lt;</button>
                    <span style="font-size: 0.8rem; color: #999;">(${activeIdx + 1} / ${workersOfType.length})</span>
                    <button type="button" class="carousel-next-btn" data-title="${title}" style="cursor:pointer; background:none; border:none; font-size: 1.2rem; padding: 0;">&gt;&gt;</button>
                </div>
            `;
        }

        details.innerHTML = content;
        
        // Set visibility based on persistent state
        details.style.display = gameState.expandedTypes[title] ? 'block' : 'none';

        if (!header.parentElement) { // If we just created the header and didn't find it
             box.appendChild(header);
        }
        if (!box.querySelector('.worker-details')) {
            box.appendChild(details);
        }

        header.onclick = () => {
            gameState.expandedTypes[title] = !gameState.expandedTypes[title];
            renderWorkers();
        };
    });

    // Re-attach listeners to carousel buttons as they might be recreated or updated
    container.querySelectorAll('.carousel-prev-btn, .carousel-next-btn').forEach(btn => {
        btn.onclick = (e) => {
            e.stopPropagation();
            const title = e.target.dataset.title;
            const currentIdx = gameState.workerTypeIndices[title] ?? 0;
            const workersOfType = groupedWorkers[title];
            if (workersOfType) {
                if (e.target.classList.contains('carousel-prev-btn')) {
                    gameState.workerTypeIndices[title] = (currentIdx <= 0) ? workersOfType.length - 1 : currentIdx - 1;
                } else {
                    gameState.workerTypeIndices[title] = (currentIdx >= workersOfType.length - 1) ? 0 : currentIdx + 1;
                }
                renderWorkers();
            }
        };
    });
};

function toggleShop() {
    const shopSidebar = document.getElementById('shop-sidebar');
    if (shopSidebar) {
        shopSidebar.classList.toggle('open');
    }
}

function resetGame() {
    localStorage.removeItem('sweClickers_state');
    gameState = {
        sweCoins: 0,
        currentParagraphIndex: 0,
        typingStartTime: null,
        completedParagraphs: [],
        shuffledParagraphs: null,
        currentWordIndex: 0,
        mistakesCount: 0,
        purchasedUpgrades: [],
        workers: [],
        workerTypeIndices: {},
        expandedTypes: {}
    };
    paragraphs = [];
    currentParagraph = null;
    
    paragraphDisplay.innerHTML = '';
    typingInput.value = '';
    
    const workerContainer = document.getElementById('worker-container');
    if (workerContainer) {
        workerContainer.innerHTML = '';
    }

    const onboardingOverlay = document.getElementById('onboarding-overlay');
    if (onboardingOverlay) {
        onboardingOverlay.style.display = 'none';
    }

    // Hide Game Over Overlay
    const gameOverOverlay = document.getElementById('game-over-overlay');
    if (gameOverOverlay) {
        gameOverOverlay.style.display = 'none';
    }

    // Hide Dev Menu
    const devMenu = document.getElementById('dev-menu');
    if (devMenu) {
        devMenu.style.display = 'none';
    }

    // Show Game Container
    const gameContainer = document.getElementById('game-container');
    if (gameContainer) {
        gameContainer.classList.remove('hidden');
        gameContainer.classList.remove('fade-out');
    }

    // Re-initialize
    initGame();
    updateUI();
    
    notification.textContent = "Game Reset!";

    // Perform thorough cleanup of shop sidebar to ensure visibility
    setTimeout(() => {
        const shopSidebar = document.getElementById('shop-sidebar');
        if (shopSidebar) {
            shopSidebar.classList.remove('open', 'hidden', 'fade-out');
        }
    }, 50);

    setTimeout(() => {
        notification.textContent = '';
    }, 2000);
}

function updateDebugOverlay(stats) {
    const debugOverlay = document.getElementById('debug-overlay');
    if (!debugOverlay) return;

    if (isDebugEnabled) {
        debugOverlay.style.display = 'block';
    }
    
    const safeToFixed = (val) => (typeof val === 'number' ? val.toFixed(2) : 'N/A');

    if (stats.paragraphIndex !== undefined) {
        document.getElementById('debug-paragraph-index').textContent = stats.paragraphIndex;
    }
    if (stats.sweCoins !== undefined) {
        document.getElementById('debug-swe-coins').textContent = Math.floor(stats.sweCoins).toLocaleString();
    }
    if (stats.accuracy !== undefined) {
        document.getElementById('debug-accuracy').textContent = (typeof stats.accuracy === 'number' ? (stats.accuracy * 100).toFixed(2) : 'N/A') + '%';
    }
    if (stats.completeness !== undefined) {
        document.getElementById('debug-completeness').textContent = (typeof stats.completeness === 'number' ? (stats.completeness * 100).toFixed(2) : 'N/A') + '%';
    }
    if (stats.timeSpent !== undefined) {
        document.getElementById('debug-time-spent').textContent = safeToFixed(stats.timeSpent) + 's';
    }
    if (stats.correctChars !== undefined) {
        document.getElementById('debug-correct-chars').textContent = stats.correctChars;
    }
    if (stats.incorrectChars !== undefined) {
        document.getElementById('debug-incorrect-chars').textContent = stats.incorrectChars;
    }
    if (stats.baseReward !== undefined) {
        document.getElementById('debug-base-reward').textContent = safeToFixed(stats.baseReward);
    }
    if (stats.difficultyMultiplier !== undefined) {
        document.getElementById('debug-difficulty-multiplier').textContent = safeToFixed(stats.difficultyMultiplier);
    }
    if (stats.finalReward !== undefined) {
        document.getElementById('debug-final-reward').textContent = safeToFixed(stats.finalReward);
    }
    if (stats.completionBonus !== undefined) {
        document.getElementById('debug-completion-bonus').textContent = safeToFixed(stats.completionBonus);
    }
}

// --- Dev Tools ---


document.getElementById('sim-100')?.addEventListener('click', () => simulateSubmission(1.0, 1.0));
document.getElementById('sim-50')?.addEventListener('click', () => simulateSubmission(0.5, 0.5));
document.getElementById('sim-0')?.addEventListener('click', () => simulateSubmission(0.0, 0.0));
document.getElementById('add-10000')?.addEventListener('click', () => {
    gameState.sweCoins += 10000;
    updateUI();
    saveGame(gameState);
});
document.getElementById('add-100000')?.addEventListener('click', () => {
    gameState.sweCoins += 100000;
    updateUI();
    saveGame(gameState);
});
document.getElementById('add-1000000')?.addEventListener('click', () => {
    gameState.sweCoins += 1000000;
    updateUI();
    saveGame(gameState);
});
document.getElementById('unlimited-swecoins')?.addEventListener('click', () => {
    gameState.sweCoins = Number.MAX_SAFE_INTEGER;
    updateUI();
    saveGame(gameState);
    notification.textContent = "Unlimited SweCoins granted!";
    setTimeout(() => {
        notification.textContent = '';
    }, 2000);
});
document.getElementById('skip-paragraph')?.addEventListener('click', skipParagraph);

window.toggleDebugOverlay = () => {
    isDebugEnabled = !isDebugEnabled;
    const debugOverlay = document.getElementById('debug-overlay');
    if (debugOverlay) {
        debugOverlay.style.display = isDebugEnabled ? 'block' : 'none';
    }
};

document.getElementById('reset-button')?.addEventListener('click', () => {
    if (confirm("Are you sure you want to reset the game? All progress will be lost.")) {
        resetGame();
    }
});
document.getElementById('game-over-reset')?.addEventListener('click', resetGame);

window.addEventListener('DOMContentLoaded', () => {
    initGame();
});

// Helper functions for dev tools
function simulateSubmission(accuracy, completeness) {
    if (!currentParagraph) return;
    const endTime = Date.now();
    let timeSpent = gameState.typingStartTime ? (endTime - gameState.typingStartTime) / 1000 : 1;
    let correctCount = Math.floor(accuracy * currentParagraph.text.length);
    let incorrectCount = currentParagraph.text.length - correctCount;
    let rewardObj = calculateWordReward(
        currentParagraph.base_reward / currentParagraph.words.length, 
        currentParagraph.difficulty_multiplier, 
        accuracy, 
        timeSpent,
        completeness,
        incorrectCount,
        currentParagraph.text.length,
        currentParagraph.text.length
    );
    let reward = (rewardObj.totalReward * currentParagraph.words.length) * (gameState.hasDoubleSwecoins ? 2 : 1);

    updateDebugOverlay({
        paragraphIndex: gameState.currentParagraphIndex,
        sweCoins: gameState.sweCoins + reward,
        accuracy: accuracy,
        completeness: completeness,
        timeSpent: timeSpent,
        correctChars: correctCount,
        incorrectChars: incorrectCount,
        baseReward: currentParagraph.base_reward / currentParagraph.words.length,
        difficultyMultiplier: currentParagraph.difficulty_multiplier,
        finalReward: reward
    });

    if (!isNaN(reward)) gameState.sweCoins += reward;
    notification.textContent = `Simulated! Reward: ${reward.toFixed(2)} SweCoins.`;
    typingInput.value = '';
    gameState.currentParagraphIndex++;
    gameState.typingStartTime = null;
    gameState.currentWordIndex = 0;
    saveGame(gameState);
    setTimeout(() => {
        notification.textContent = '';
        if (gameState.currentParagraphIndex >= paragraphs.length) {
            if (rawData) {
                gameState.shuffledParagraphs = shuffleArray(rawData.paragraphs);
                gameState.currentParagraphIndex = 0;
                saveGame(gameState);
                paragraphs = gameState.shuffledParagraphs;
            }
        }
        
        currentParagraph = loadNextParagraph(gameState.currentParagraphIndex);
        updateUI();
    }, 2000);
}

function skipParagraph() {
    if (currentParagraph) {
        gameState.currentParagraphIndex++;
        gameState.typingStartTime = null;
        gameState.currentWordIndex = 0;
        gameState.mistakesCount = 0;
        saveGame(gameState);
        
        if (gameState.currentParagraphIndex >= paragraphs.length) {
            if (rawData) {
                gameState.shuffledParagraphs = shuffleArray(rawData.paragraphs);
                gameState.currentParagraphIndex = 0;
                saveGame(gameState);
                paragraphs = gameState.shuffledParagraphs;
            }
        }
        
        currentParagraph = loadNextParagraph(gameState.currentParagraphIndex);
        if (currentParagraph) {
            // Ensure sweCoins is a valid number and not NaN
            if (isNaN(gameState.sweCoins)) {
                gameState.sweCoins = 0;
            }
            updateUI();
            notification.textContent = "Paragraph Skipped.";
            setTimeout(() => notification.textContent = '', 2000);
        }
    }
}

function refreshParagraphs() {
    if (rawData) {
        paragraphs = [...gameState.shuffledParagraphs];
    }
    gameState.mistakesCount = 0;
    saveGame(gameState);
}

const purchaseUpgrade = (upgradeId) => {
    const upgrade = UPGRADES.find(u => u.id === upgradeId);
    if (!upgrade || gameState.sweCoins < upgrade.cost) return;

    gameState.sweCoins -= upgrade.cost;
    
    if (upgrade.id === 'neural-singularity') {
        triggerSingularity();
        return;
    }

    if (upgrade.isWorker) {
        gameState.workers.push({
            id: Date.now(),
            name: generateSwedishName(),
            productionRate: upgrade.productionRate,
            title: upgrade.name,
            emoji: VOCATIONAL_EMOJIS[Math.floor(Math.random() * VOCATIONAL_EMOJIS.length)],
            color: WORKER_COLORS[Math.floor(Math.random() * WORKER_COLORS.length)]
        });
        if (!gameState.workerTypeIndices) gameState.workerTypeIndices = {};
        if (!gameState.workerTypeIndices[upgrade.name]) {
            gameState.workerTypeIndices[upgrade.name] = 0;
        }
        // Ensure the prerequisite is registered as purchased so others can unlock
        if (!gameState.purchasedUpgrades.includes(upgradeId)) {
            gameState.purchasedUpgrades.push(upgradeId);
        }
    } else {
        // For other upgrades that don't involve workers, 
        // we still treat them as "purchased" to prevent infinite purchase loops
        if (!gameState.purchasedUpgrades.includes(upgradeId)) {
            gameState.purchasedUpgrades.push(upgradeId);
        }
    }
    
    saveGame(gameState);
    updateUI();
};

const renderUpgrades = () => {
    const availableContainer = document.getElementById('available-upgrades');
    const activeContainer = document.getElementById('active-improvements');
    
    if (!availableContainer || !activeContainer) return;

    availableContainer.innerHTML = '';
    activeContainer.innerHTML = '';

    const availableItems = [];
    const lockedItems = [];

    UPGRADES.forEach(upgrade => {
        const meetsRequirements = !upgrade.requires || gameState.purchasedUpgrades.includes(upgrade.requires);
        
        // Workers can be purchased multiple times, so we ignore isPurchased for their display
        const isWorker = upgrade.isWorker;
        const isPurchased = isWorker ? false : gameState.purchasedUpgrades.includes(upgrade.id);

        if (!isPurchased) {
            if (meetsRequirements) {
                availableItems.push(upgrade);
            } else {
                lockedItems.push(upgrade);
            }
        }
    });

    // Render Available
    availableItems.forEach(upgrade => {
        const div = document.createElement('div');
        div.className = 'upgrade-item';
        div.innerHTML = `
            <div class="upgrade-action-row">
                <span class="improvement-badge" title="${upgrade.description}">${upgrade.emoji} ${upgrade.name}</span>>
                <button class="upgrade-btn" data-id="${upgrade.id}" ${gameState.sweCoins < upgrade.cost ? 'disabled' : ''}>
                    ${formatSweCoins(upgrade.cost)}
                </button>
            </div>
            <div class="upgrade-info">
                <div class="upgrade-description">${upgrade.description}</div>
            </div>
        `;
        availableContainer.appendChild(div);
    });

    // Render Locked
    lockedItems.forEach(upgrade => {
        const prerequisite = UPGRADES.find(u => u.id === upgrade.requires);
        const prereqName = prerequisite ? prerequisite.name : 'Unknown';
        
        const div = document.createElement('div');
        div.className = 'upgrade-item';
        div.style.opacity = '0.7';
        div.style.borderLeft = '4px solid #bdc3c7';
        div.innerHTML = `
            <div class="upgrade-action-row">
                <span class="improvement-badge" title="${upgrade.description}" style="opacity: 0.6; border-color: #bdc3c7;">
                    🔒 ${upgrade.name}
                </span>
                <button class="upgrade-btn" data-id="${upgrade.id}" disabled>
                    Locked
                </button>
            </div>
            <div class="upgrade-info">
                <div class="upgrade-description" style="color: #7f8c8d;">${upgrade.description}</div>
                <div style="font-size: 0.8rem; color: #e67e22; margin-top: 4px; font-weight: bold;">Kräver: ${prereqName}</div>
            </div>
        `;
        availableContainer.appendChild(div);
    });

    // Render Active
    UPGRADES.filter(u => gameState.purchasedUpgrades.includes(u.id)).forEach(upgrade => {
        const badge = document.createElement('span');
        badge.className = 'improvement-badge-active';
        badge.title = upgrade.description;
        badge.innerHTML = `<span style="cursor: help;">${upgrade.emoji}</span> ${upgrade.name}`;
        activeContainer.appendChild(badge);
    });
};

// Attach shop toggle listener
document.addEventListener('DOMContentLoaded', () => {
    const shopToggleBtn = document.getElementById('shop-toggle');
    if (shopToggleBtn) {
        shopToggleBtn.addEventListener('click', toggleShop);
    }

    window.toggleDevMenu = () => {
        const devMenu = document.getElementById('dev-menu');
        if (devMenu) {
            devMenu.style.display = devMenu.style.display === 'none' ? 'block' : 'none';
        }
    };

    const onboardingOverlay = document.getElementById('onboarding-overlay');
    const onboardingCloseBtn = document.getElementById('onboarding-close-btn');
    if (onboardingOverlay && onboardingCloseBtn) {
        onboardingCloseBtn.addEventListener('click', () => {
            onboardingOverlay.style.display = 'none';
        });
    }

    const availableContainer = document.getElementById('available-upgrades');
    if (availableContainer) {
        availableContainer.addEventListener('click', (e) => {
            let btn = e.target.closest('.upgrade-btn');
            if (!btn && e.target.closest('.upgrade-action-row')) {
                btn = e.target.closest('.upgrade-action-row').querySelector('.upgrade-btn');
            }
            if (btn && btn.dataset.id) {
                purchaseUpgrade(btn.dataset.id);
            }
        });
    }

    const manualSaveBtn = document.getElementById('manual-save-button');
    if (manualSaveBtn) {
        manualSaveBtn.addEventListener('click', () => {
            saveGame(gameState);
            notification.textContent = 'Spelet har sparats!';
            setTimeout(() => {
                notification.textContent = '';
            }, 2000);
        });
    }
});

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

