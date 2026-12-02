// ==UserScript==
// @name         QOL - Digipets
// @namespace    https://digipets.net/
// @version      1.4.7
// @description  Navegação QOL para DigiPets: bosses, mochila, mensagens, DigiFarm, loja, costumes, party e contadores.
// @author       Kizano
// @match        https://digipets.net/*
// @run-at       document-idle
// @grant        GM_getValue
// @grant        GM_setValue
// @noframes
// @homepageURL  https://github.com/mateuspedro/QOL-DigiPets
// @supportURL   https://github.com/mateuspedro/QOL-DigiPets/issues
// @updateURL    https://raw.githubusercontent.com/mateuspedro/QOL-DigiPets/main/QOL%20-%20Digipets.user.js
// @downloadURL  https://raw.githubusercontent.com/mateuspedro/QOL-DigiPets/main/QOL%20-%20Digipets.user.js
// ==/UserScript==
// AMBIENTES-ALVO: Desktop, iOS/Safari e Android/Firefox com gerenciador de userscripts.
// GM_getValue/GM_setValue são opcionais para armazenamento; há fallback para localStorage.
// iOS/Safari depende das permissões da extensão e da CSP do site; teste manual necessário.

(() => {
    "use strict";

    const HOST_ID = "qol-digipets-userscript";
    if (document.getElementById(HOST_ID)) return;

    const STORE_KEY = "qolDigipets.state.v1";
    const CURRENT_VERSION = "1.4.7";
    const UPDATE_CHECK_KEY = "qolDigipets.updateCheck.v1";
    const UPDATE_CHECK_INTERVAL = 6 * 60 * 60 * 1000;
    const UPDATE_CHECK_TIMEOUT = 8000;
    const UPDATE_SOURCE_URL = "https://raw.githubusercontent.com/mateuspedro/QOL-DigiPets/main/QOL%20-%20Digipets.user.js";
    const REPOSITORY_URL = "https://github.com/mateuspedro/QOL-DigiPets";
    const BUILT_IN_EPISODES = [
        ["1", "", "9,10,11,12,13"],
        ["2", "", "30,31,32,33,34"],
        ["3", "24", "20,21,22,23,24"],
        ["4", "29", "25,26,27,28,29"],
        ["5", "39", "35,36,37,38,39"],
        ["6", "19", "15,16,17,18,19"],
        ["7", "44", "40,41,42,43,44"],
        ["8", "54", "50,51,52,53,54"],
        ["9", "64", "60,61,62,63,64"],
        ["10", "59", "55,56,57,58,59"],
        ["11", "49", "45,46,47,48,49"],
        ["12", "69", "65,66,67,68,69"],
        ["13", "72", "72"],
        ["26", "81", "79,80,81"],
        ["27", "86", "85,86"],
        ["28", "89", "87,88,89"],
        ["29", "142", "140,141,142"],
        ["30", "92", "92"],
        ["31", "95", "93,94,95"],
        ["32", "98", "96,97,98"],
        ["33", "101", "99,100,101"],
        ["34", "104", "102,103,104"],
        ["35", "107", "105,106,107"],
        ["36", "110", "109,110"],
        ["37", "113", "111,112,113"],
        ["38", "116", "114,115,116"],
        ["39", "117", "117"],
        ["40", "120", "118,119,120"],
        ["41", "123", "121,122,123"],
        ["42", "124", "124"],
        ["43", "127", "125,126,127"],
        ["44", "130", "128,129,130"],
        ["45", "131", "131"],
        ["46", "134", "132,133,134"],
        ["47", "137", "135,136,137"],
        ["48", "138", "138"],
        ["49", "139", "139"],
        ["53", "381", "143,144,145,146,381"],
        ["70", "240", "238,239,240"],
        ["71", "243", "241,242,243"],
        ["72", "246", "244,245,246"],
        ["73", "249", "247,248,249"],
        ["74", "252", "250,251,252"],
        ["75", "255", "253,254,255"],
        ["76", "258", "256,257,258"],
        ["77", "261", "259,260,261"],
        ["78", "264", "262,263,264"],
        ["79", "267", "265,266,267"],
        ["80", "270", "268,269,270"],
        ["81", "273", "271,272,273"],
        ["82", "277", "275,276,277"],
        ["83", "280", "278,279,280"],
        ["84", "283", "281,282,283"],
        ["85", "284", "284"],
        ["86", "287", "285,286,287"],
        ["87", "290", "288,289,290"],
        ["88", "293", "291,292,293"],
        ["89", "294", "294"],
        ["90", "295", "295"],
        ["94", "274", "274"],
        ["100", "308", "306,307,308"],
        ["101", "311", "309,310,311"],
        ["102", "314", "312,313,314"],
        ["103", "317", "315,316,317"],
        ["104", "320", "318,319,320"],
        ["105", "323", "321,322,323"],
        ["106", "324", "324"],
        ["107", "327", "325,326,327"],
        ["108", "330", "328,329,330"],
        ["109", "333", "331,332,333"],
        ["110", "336", "334,335,336"],
        ["111", "339", "337,338,339"],
        ["112", "342", "340,341,342"],
        ["113", "345", "343,344,345"],
        ["114", "348", "346,347,348"],
        ["115", "351", "349,350,351"],
        ["116", "354", "352,353,354"],
        ["117", "357", "355,356,357"],
        ["118", "360", "358,359,360"],
        ["119", "361", "361"],
        ["120", "362", "362"],
        ["121", "363", "363"],
        ["122", "364", "364"],
        ["123", "365", "365"],
        ["124", "366", "366"],
        ["125", "367", "367"],
        ["126", "368", "368"],
        ["127", "369", "369"],
        ["128", "370", "370"],
        ["129", "371", "371"],
        ["130", "372", "372"],
        ["131", "373", "373"],
        ["132", "374", "374"],
        ["133", "375", "375"],
        ["138", "399", "398,399"],
        ["139", "402", "400,401,402"],
        ["140", "404", "403,404"],
        ["141", "407", "405,406,407"],
        ["142", "409", "408,409"],
        ["143", "412", "410,411,412"],
        ["144", "415", "413,414,415"],
        ["145", "418", "416,417,418"],
        ["146", "421", "419,420,421"],
        ["147", "424", "422,423,424"],
        ["148", "426", "425,426"],
        ["149", "429", "427,428,429"],
        ["150", "432", "430,431,432"],
        ["151", "435", "433,434,435"],
        ["152", "438", "436,437,438"],
        ["153", "440", "439,440"],
        ["154", "442", "441,442"],
        ["155", "444", "443,444"],
        ["156", "447", "445,446,447"],
        ["157", "449", "448,449"],
        ["158", "451", "450,451"],
        ["159", "454", "452,453,454"],
        ["160", "457", "455,456,457"],
        ["161", "458", "458"],
        ["169", "1851", "1849,1850,1851"],
        ["170", "1854", "1852,1853,1854"],
        ["171", "1857", "1855,1856,1857"],
        ["172", "1860", "1858,1859,1860"],
        ["173", "1863", "1861,1862,1863"],
        ["174", "1866", "1864,1865,1866"],
        ["175", "1869", "1867,1868,1869"],
        ["176", "1872", "1870,1871,1872"],
        ["177", "1875", "1873,1874,1875"],
        ["178", "1878", "1876,1877,1878"],
        ["180", "1881", "1879,1880,1881"],
        ["181", "1884", "1882,1883,1884"],
        ["182", "1887", "1885,1886,1887"],
        ["183", "1890", "1888,1889,1890"],
        ["184", "1893", "1891,1892,1893"],
        ["185", "1894", "1894"],
        ["186", "1897", "1895,1896,1897"],
        ["187", "1900", "1898,1899,1900"],
        ["188", "1903", "1901,1902,1903"],
        ["189", "1906", "1904,1905,1906"],
        ["190", "1909", "1907,1908,1909"],
        ["191", "1912", "1910,1911,1912"],
        ["192", "1914", "1913,1914"],
        ["193", "1917", "1915,1916,1917"],
        ["194", "1920", "1918,1919,1920"],
        ["195", "1923", "1921,1922,1923"],
        ["196", "1926", "1924,1925,1926"],
        ["197", "1929", "1927,1928,1929"],
        ["198", "1930", "1930"],
        ["199", "1932", "1932"]
    ];
    const BUILT_IN_STAGE_DETAILS = [
        ["13", "Pagumon", 5, 413, 1, true],
        ["19", "DemiMeramon", 10, 476, 6, true],
        ["24", "Gazimon", 24, 1040, 3, true],
        ["29", "Kuwagamon", 35, 1372, 4, true],
        ["34", "Shellmon", 35, 1372, 2, true],
        ["39", "Seadramon", 35, 1836, 5, true],
        ["44", "Meramon", 35, 1348, 7, true],
        ["49", "Andromon", 45, 2312, 11, true],
        ["54", "KyodaiNumemon", 35, 1976, 8, true],
        ["59", "Unimon", 35, 1836, 10, true],
        ["64", "Centarumon", 35, 1836, 9, true],
        ["69", "Frigimon", 35, 1836, 12, true],
        ["72", "Devimon", 40, 1832, 13, true],
        ["81", "DarkTyrannomon", 33, 1809, 26, true],
        ["86", "SkullGreymon", 56, 2350, 27, true],
        ["89", "Kokatorimon", 33, 1842, 28, true],
        ["92", "Etemon", 50, 2753, 30, true],
        ["95", "Digitamamon", 57, 3786, 31, true],
        ["98", "Vademon", 57, 3788, 32, true],
        ["101", "ShogunGekomon", 57, 3786, 33, true],
        ["104", "Tailmon", 33, 3191, 34, true],
        ["107", "Pumpkinmon", 57, 3018, 35, true],
        ["110", "VenomMyotismon", 70, 4369, 36, true],
        ["113", "Whamon (Ultimate)", 57, 3785, 37, true],
        ["116", "MarineDevimon", 57, 3785, 38, true],
        ["117", "MetalSeadramon", 100, 4794, 39, true],
        ["120", "Parasimon", 86, 4484, 40, true],
        ["123", "Rosemon", 86, 4553, 41, true],
        ["124", "Puppetmon", 100, 4729, 42, true],
        ["127", "RustTyranomon", 86, 4545, 43, true],
        ["130", "MetalEtemon", 86, 4552, 44, true],
        ["131", "Machinedramon", 100, 4757, 45, true],
        ["134", "Ghoulmon (Black)", 86, 4554, 46, true],
        ["137", "Callismon", 86, 4381, 47, true],
        ["138", "Piedmon", 100, 4727, 48, true],
        ["139", "Apocalymon", 100, 5060, 49, true],
        ["142", "Piximon", 57, 2463, 29, true],
        ["143", "Dorimon", 5, 170, 53, false],
        ["144", "Dorumon", 18, 446, 53, false],
        ["145", "Dorugamon", 34, 883, 53, false],
        ["146", "DoruGreymon", 57, 1542, 53, false],
        ["240", "Gazimon", 23, 491, 70, true],
        ["243", "RedVegiemon", 42, 2463, 71, true],
        ["246", "Andromon", 45, 2898, 72, true],
        ["249", "DarkTyrannomon", 39, 2351, 73, true],
        ["252", "SkullGreymon", 57, 3613, 74, true],
        ["255", "MetalGreymon (Virus)", 59, 3491, 75, true],
        ["258", "Dragomon", 57, 3962, 76, true],
        ["261", "ShogunGekomon", 56, 2913, 77, true],
        ["264", "MegaSeadramon", 61, 2986, 78, true],
        ["267", "Devimon", 42, 2357, 79, true],
        ["270", "Piximon", 55, 2933, 80, true],
        ["273", "Golemon", 39, 2273, 81, true],
        ["274", "Kimeramon", 100, 4475, 94, true],
        ["277", "Okuwamon", 61, 2953, 82, true],
        ["280", "Arukenimon", 64, 3102, 83, true],
        ["283", "MagnaAngemon", 59, 2932, 84, true],
        ["284", "BlackWarGreymon", 100, 5364, 85, true],
        ["287", "MetalMamemon", 59, 4191, 86, true],
        ["290", "SkullMeramon", 54, 4193, 87, true],
        ["293", "SkullSatamon", 53, 3248, 88, true],
        ["294", "Daemon", 100, 6650, 89, true],
        ["295", "MaloMyotismon", 100, 6804, 90, true],
        ["308", "Chamelemon", 47, 4060, 100, true],
        ["311", "Ogremon", 47, 2067, 101, true],
        ["314", "Gorillamon", 37, 2764, 102, true],
        ["317", "Devidramon", 40, 2769, 103, true],
        ["320", "ExTyrannomon", 55, 4726, 104, true],
        ["323", "MarineDevimon", 54, 4490, 105, true],
        ["324", "Giromon", 63, 5291, 106, true],
        ["327", "Mihiramon", 54, 9687, 107, true],
        ["330", "Sandiramon", 62, 8952, 108, true],
        ["333", "Sinduramon", 55, 9102, 109, true],
        ["336", "Pajiramon", 59, 9027, 110, true],
        ["339", "Vajramon", 57, 8912, 111, true],
        ["342", "Indramon", 52, 11087, 112, true],
        ["345", "Kumbhiramon", 61, 8994, 113, true],
        ["348", "Vikaralamon", 63, 11339, 114, true],
        ["351", "Majiramon", 52, 9812, 115, true],
        ["354", "Antylamon (Virus)", 52, 10451, 116, true],
        ["357", "Caturamon", 62, 11022, 117, true],
        ["360", "Makuramon", 57, 10136, 118, true],
        ["361", "Beelzemon", 85, 8369, 119, true],
        ["362", "Baihumon", 85, 11774, 120, true],
        ["363", "Ebonwumon", 81, 9663, 121, true],
        ["364", "Azulongmon", 74, 9500, 122, true],
        ["365", "Zhuqiaomon", 85, 9540, 123, true],
        ["366", "D-Reaper ADR-01", 74, 7103, 124, true],
        ["367", "D-Reaper ADR-02", 44, 3632, 125, true],
        ["368", "D-Reaper ADR-03", 53, 6099, 126, true],
        ["369", "D-Reaper ADR-04", 45, 3841, 127, true],
        ["370", "D-Reaper ADR-05", 54, 6159, 128, true],
        ["371", "D-Reaper ADR-06", 74, 8095, 129, true],
        ["372", "D-Reaper ADR-07", 82, 8235, 130, true],
        ["373", "D-Reaper ADR-08", 64, 6106, 131, true],
        ["374", "D-Reaper ADR-09", 84, 8196, 132, true],
        ["375", "Mother D-Reaper", 95, 11621, 133, true],
        ["381", "DoruGoramon", 80, 2184, 53, true],
        ["399", "Cerberumon", 61, 8589, 138, true],
        ["402", "Raremon", 42, 3100, 139, true],
        ["404", "Wizardmon", 41, 5598, 140, true],
        ["407", "Woodmon", 37, 6859, 141, true],
        ["409", "Snimon", 41, 7051, 142, true],
        ["412", "Grumblemon", 45, 10501, 143, true],
        ["415", "WaruMonzaemon", 59, 8974, 144, true],
        ["418", "Gigasmon", 54, 8635, 145, true],
        ["421", "BurningGreymon", 64, 4645, 146, true],
        ["424", "Mercurymon", 44, 8413, 147, true],
        ["426", "Petaldramon", 65, 9681, 148, true],
        ["429", "Calmaramon", 63, 9452, 149, true],
        ["432", "Petaldramon", 58, 10658, 150, true],
        ["435", "Calmaramon", 58, 9428, 151, true],
        ["438", "Karatenmon", 65, 9648, 152, true],
        ["440", "Petaldramon", 61, 9527, 153, true],
        ["442", "Duskmon", 46, 6971, 154, true],
        ["444", "ShadowSeraphimon", 80, 9067, 155, true],
        ["447", "Velgemon", 52, 9606, 156, true],
        ["449", "Cherubimon (Evil)", 76, 11081, 157, true],
        ["451", "Cherubimon (Evil)", 84, 14255, 158, true],
        ["454", "Dynasmon", 81, 13379, 159, true],
        ["457", "Lucemon Shadowlord Mode", 100, 23491, 160, true],
        ["458", "Lucemon Larva", 85, 17034, 161, true],
        ["1849", "Muchomon", 0, 0, 169, false, ["2 Axe", "2 Pickaxe"]],
        ["1850", "Diatrymon · RedVegiemon", 0, 0, 169, false, ["2 Axe", "2 Pickaxe"]],
        ["1851", "Kokatorimon", 0, 0, 169, true, []],
        ["1852", "Dokunemon · Kunemon", 0, 0, 170, false, ["2 Axe", "2 Pickaxe"]],
        ["1853", "Vegiemon · Kiwimon", 0, 0, 170, false, ["2 Axe", "2 Pickaxe"]],
        ["1854", "Flymon", 0, 0, 170, true, []],
        ["1855", "DemiMeramon · Boarmon", 0, 0, 171, false, ["2 Axe", "2 Pickaxe"]],
        ["1856", "Salamandermon · Flarerizamon · Lynxmon", 0, 0, 171, false, ["2 Axe", "2 Pickaxe"]],
        ["1857", "Meramon", 0, 0, 171, true, []],
        ["1858", "KaratsukiNumemon · Numemon", 0, 0, 172, false, ["2 Axe", "2 Pickaxe"]],
        ["1859", "Kuwagamon · Woodmon", 0, 0, 172, false, ["2 Axe", "2 Pickaxe"]],
        ["1860", "Drimogemon", 0, 0, 172, true, []],
        ["1861", "Centarumon · Drimogemon · Mikemon", 0, 0, 173, false, ["2 Axe", "2 Pickaxe"]],
        ["1862", "Kabuterimon · Dokugumon · Kogamon", 0, 0, 173, false, ["2 Axe", "2 Pickaxe"]],
        ["1863", "Digmon", 0, 0, 173, true, []],
        ["1864", "Shellmon · Tortomon · Coelamon", 0, 0, 174, false, ["2 Axe", "2 Pickaxe"]],
        ["1865", "Leomon · Elecmon", 0, 0, 174, false, ["2 Axe", "2 Pickaxe"]],
        ["1866", "BlackGarurumon", 0, 0, 174, true, []],
        ["1867", "Nanimon · BomberNanimon", 0, 0, 175, false, ["2 Axe", "2 Pickaxe"]],
        ["1868", "Kenkimon · Pandamon · Waspmon", 0, 0, 175, false, ["2 Axe", "2 Pickaxe"]],
        ["1869", "Citramon", 0, 0, 175, true, []],
        ["1870", "Devidramon · DarkLizardmon", 0, 0, 176, false, ["2 Axe", "2 Pickaxe"]],
        ["1871", "Musyamon · Saberdramon · Bakemon", 0, 0, 176, false, ["2 Axe", "2 Pickaxe"]],
        ["1872", "Chrysalimon", 0, 0, 176, true, []],
        ["1873", "Togemon · MegaKabuterimon (Blue) · Ponchomon", 0, 0, 177, false, ["2 Axe", "2 Pickaxe"]],
        ["1874", "Petaldramon · Triceramon · Etemon", 0, 0, 177, false, ["2 Axe", "2 Pickaxe"]],
        ["1875", "Monzaemon", 0, 0, 177, true, []],
        ["1876", "Vilemon · Soulmon · Devidramon", 0, 0, 178, false, ["2 Axe", "2 Pickaxe"]],
        ["1877", "ShogunGekomon · Zudomon", 0, 0, 178, false, ["2 Axe", "2 Pickaxe"]],
        ["1878", "Mistymon", 0, 0, 178, true, []],
        ["1879", "Parrotmon · Garudamon", 0, 0, 180, false, ["2 Axe", "2 Pickaxe"]],
        ["1880", "Karatenmon · Garudamon", 0, 0, 180, false, ["2 Axe", "2 Pickaxe"]],
        ["1881", "Merukimon", 0, 0, 180, true, []],
        ["1882", "Zudomon · MarineDevimon", 0, 0, 181, false, ["2 Axe", "2 Pickaxe"]],
        ["1883", "MasterTyrannomon · Triceramon", 0, 0, 181, false, ["2 Axe", "2 Pickaxe"]],
        ["1884", "BanchoStingmon", 0, 0, 181, true, []],
        ["1885", "MegaKabuterimon (Red) · MegaKabuterimon (Blue)", 0, 0, 182, false, ["2 Axe", "2 Pickaxe"]],
        ["1886", "Mummymon · MetalPhantomon · Asuramon", 0, 0, 182, false, ["2 Axe", "2 Pickaxe"]],
        ["1887", "Devitamamon", 0, 0, 182, true, []],
        ["1888", "Mammothmon · Blossomon", 0, 0, 183, false, ["2 Axe", "2 Pickaxe"]],
        ["1889", "BigMamemon · WaruMonzaemon · MetalMamemon", 0, 0, 183, false, ["2 Axe", "2 Pickaxe"]],
        ["1890", "Boltmon", 0, 0, 183, true, []],
        ["1891", "Meteormon · BanchoGolemon", 0, 0, 184, false, ["2 Axe", "2 Pickaxe"]],
        ["1892", "Okuwamon · Cannondramon", 0, 0, 184, false, ["2 Axe", "2 Pickaxe"]],
        ["1893", "SaberLeomon", 0, 0, 184, true, ["1 Bancho Transistor (Piece)"]],
        ["1894", "Merukimon", 0, 0, 185, true, ["1 Burst Transistor (Piece)", "1 Gem Box"]],
        ["1895", "Gizumon-PT", 0, 0, 186, false, ["2 Axe", "2 Pickaxe"]],
        ["1896", "Gizumon-AT", 0, 0, 186, false, ["2 Axe", "2 Pickaxe"]],
        ["1897", "Gizumon-XT", 0, 0, 186, true, []],
        ["1898", "BioThunderbirdmon · BioStegomon · BioQuetzalmon", 0, 0, 187, false, ["2 Axe", "2 Pickaxe"]],
        ["1899", "Gizumon-XT", 0, 0, 187, false, ["2 Axe", "2 Pickaxe"]],
        ["1900", "Bacchusmon", 0, 0, 187, true, []],
        ["1901", "Cerberumon · Pumpkinmon", 0, 0, 188, false, ["2 Axe", "2 Pickaxe"]],
        ["1902", "Gizumon-XT · Vulcanusmon", 0, 0, 188, false, ["2 Axe", "2 Pickaxe"]],
        ["1903", "BioLotusmon", 0, 0, 188, true, []],
        ["1904", "Gizumon-XT", 0, 0, 189, false, ["2 Axe", "2 Pickaxe"]],
        ["1905", "BanchoLillymon · Ornismon · Valkyrimon", 0, 0, 189, false, ["2 Axe", "2 Pickaxe"]],
        ["1906", "BioSpinomon", 0, 0, 189, true, []],
        ["1907", "Gizumon-XT", 0, 0, 190, false, ["2 Axe", "2 Pickaxe"]],
        ["1908", "AncientBeetlemon · D-Reaper ADR-05 · Kuzuhamon", 0, 0, 190, false, ["2 Axe", "2 Pickaxe"]],
        ["1909", "BioDarkdramon", 0, 0, 190, true, []],
        ["1910", "SaberLeomon · MirageGaogamon · Regulumon", 0, 0, 191, false, ["2 Axe", "2 Pickaxe"]],
        ["1911", "SkullMammothmon · Marsmon · Sakuyamon", 0, 0, 191, false, ["2 Axe", "2 Pickaxe"]],
        ["1912", "ShineGreymon Ruin Mode", 0, 0, 191, true, []],
        ["1913", "Belphemon Sleep Mode", 0, 0, 192, true, []],
        ["1914", "Belphemon Rage Mode", 0, 0, 192, true, ["1 Burst Transistor (Piece)", "1 Gem Box"]],
        ["1915", "Knightmon", 0, 0, 193, false, ["2 Axe", "2 Pickaxe"]],
        ["1916", "KingChessmon · Justimon · MetalEtemon", 0, 0, 193, false, ["2 Axe", "2 Pickaxe"]],
        ["1917", "Craniamon", 0, 0, 193, true, []],
        ["1918", "Magnadramon · RhinoKabuterimon · Titamon", 0, 0, 194, false, ["2 Axe", "2 Pickaxe"]],
        ["1919", "QueenChessmon · Babamon · Fujinmon", 0, 0, 194, false, ["2 Axe", "2 Pickaxe"]],
        ["1920", "Gallantmon", 0, 0, 194, true, []],
        ["1921", "Anubismon · Suijinmon · Boltmon", 0, 0, 195, false, ["2 Axe", "2 Pickaxe"]],
        ["1922", "JumboGamemon · Hououmon · Lampmon", 0, 0, 195, false, ["2 Axe", "2 Pickaxe"]],
        ["1923", "Crusadermon", 0, 0, 195, true, []],
        ["1924", "Pharaohmon · Eaglemon · Gryphonmon", 0, 0, 196, false, ["2 Axe", "2 Pickaxe"]],
        ["1925", "VenomMyotismon · GranKuwagamon · Raijinmon", 0, 0, 196, false, ["2 Axe", "2 Pickaxe"]],
        ["1926", "Leopardmon", 0, 0, 196, true, []],
        ["1927", "PrinceMamemon · RustTyranomon · Zanbamon", 0, 0, 197, false, ["2 Axe", "2 Pickaxe"]],
        ["1928", "Regulumon · Spinomon · Ghoulmon", 0, 0, 197, false, ["2 Axe", "2 Pickaxe"]],
        ["1929", "Craniamon", 0, 0, 197, true, []],
        ["1930", "Omnimon", 0, 0, 198, true, ["1 Burst Transistor (Piece)", "1 Gem Box"]],
        ["1932", "Yggdrasill", 0, 0, 199, true, ["1 Gem Box", "1 Marcus Costume (Piece)", "1 Ruin Transistor (Piece)"]]
    ];
    const BUILT_IN_STAGE_DETAILS_BY_ID = new Map(
        BUILT_IN_STAGE_DETAILS.map(([stage, name, level, bp, episode, isBoss, drops]) => [
            stage, { stage, name, level, bp, episode, isBoss, drops: parseBuiltInDrops(drops) }
        ])
    );
    const NEW_BOSS_EPISODE_MIN = 169;
    function isNewBossStage(stage) {
        return Number(BUILT_IN_STAGE_DETAILS_BY_ID.get(String(stage))?.episode) >= NEW_BOSS_EPISODE_MIN;
    }
    function bossListRank(stage) {
        if (state.favoriteBosses.includes(String(stage))) return 0;
        return isNewBossStage(stage) ? 2 : 1;
    }
    function parseBuiltInDrops(entries = []) {
        return entries.map((entry) => {
            const [, count, name] = /^(\d+) (.+)$/.exec(entry);
            return { count: Number(count), name };
        });
    }
    const EPISODE_IDS = BUILT_IN_EPISODES.map(([episode]) => Number(episode));
    const DIGITAMA_STAGE_IDS = new Set(["143", "144", "145", "146", "381"]);
    const BOSS_CATALOG = [
        ["13", "408", "60", "Pagumon", "Pagumon.gif"], ["19", "476", "60", "DemiMeramon", "DemiMeramon.gif"],
        ["24", "1030", "60", "Gazimon", "Gazimon.gif"], ["29", "1348", "60", "Kuwagamon", "Kuwagamon.gif"],
        ["34", "1372", "60", "Shellmon", "Shellmon.gif"], ["39", "1836", "60", "Seadramon", "Seadramon.gif"],
        ["44", "1421", "60", "Meramon", "Meramon.gif"], ["49", "2347", "60", "Andromon", "Andromon.gif"],
        ["54", "1976", "60", "KyodaiNumemon", "KyodaiNumemon2.gif"], ["59", "1836", "60", "Unimon", "Unimon.gif"],
        ["64", "1836", "60", "Centarumon", "Centarumon.gif"], ["69", "1836", "60", "Frigimon", "Frigimon.gif"],
        ["81", "1875", "60", "DarkTyrannomon", "DarkTyrannomon.gif"], ["86", "2382", "60", "SkullGreymon", "SkullGreymon2.gif"],
        ["89", "1842", "60", "Kokatorimon", "Kokatorimon.gif"], ["142", "2463", "60", "Piximon", "Piximon.gif"],
        ["92", "2720", "90", "Etemon", "Etemon.gif"], ["72", "1832", "90", "Devimon", "Devimon.gif"],
        ["95", "3854", "60", "Digitamamon", "Digitamamon.gif"], ["98", "3788", "60", "Vademon", "Vademon.gif"],
        ["101", "3786", "60", "ShogunGekomon", "ShogunGekomon.gif"], ["104", "3122", "60", "Tailmon", "Gatomon46202.gif"],
        ["107", "3088", "60", "Pumpkinmon", "Pumpkinmon.gif"], ["110", "4368", "90", "VenomMyotismon", "VenomMyotismon.gif"],
        ["113", "3854", "60", "Whamon (Ultimate)", "Whamon.gif"], ["116", "3788", "60", "MarineDevimon", "MarineDevimon.gif"],
        ["117", "4794", "90", "MetalSeadramon", "MetalSeadramon.gif"], ["120", "4551", "60", "Parasimon", "Parasimon.gif"],
        ["123", "4485", "60", "Rosemon", "Rosemon.gif"], ["124", "4729", "90", "Puppetmon", "Puppetmon.gif"],
        ["127", "4545", "60", "RustTyranomon", "RustTyranomon19480.gif"], ["130", "4485", "60", "MetalEtemon", "MetalEtemon.gif"],
        ["131", "4757", "90", "Machinedramon", "Machinedramon.gif"], ["134", "4486", "60", "Ghoulmon (Black)", "Ghoulmon (Black)9966.gif"],
        ["137", "4448", "60", "Callismon", "Callismon.gif"], ["138", "4727", "90", "Piedmon", "Piedmon.gif"],
        ["139", "5070", "180", "Apocalymon", "Apocalymon.gif"],
        ["240", "491", "60", "Gazimon", "Gazimon.gif"],
        ["243", "2514", "60", "RedVegiemon", "RedVegiemon.gif"], ["246", "2897", "60", "Andromon", "Andromon.gif"],
        ["249", "2299", "60", "DarkTyrannomon", "DarkTyrannomon.gif"], ["252", "3660", "60", "SkullGreymon", "SkullGreymon2.gif"],
        ["255", "3440", "60", "MetalGreymon (Virus)", "MetalGreymon (Virus).gif"], ["258", "3962", "60", "Dragomon", "Dragomon.gif"],
        ["261", "2914", "60", "ShogunGekomon", "ShogunGekomon.gif"], ["264", "2986", "60", "MegaSeadramon", "MegaSeadramon.gif"],
        ["267", "2357", "60", "Devimon", "Devimon.gif"], ["270", "2934", "60", "Piximon", "Piximon.gif"],
        ["274", "4475", "90", "Kimeramon", "Kimeramon2.gif"], ["273", "2274", "60", "Golemon", "Golemon.gif"],
        ["277", "3004", "60", "Okuwamon", "Okuwamon.gif"], ["283", "2933", "60", "MagnaAngemon", "MagnaAngemon.gif"],
        ["284", "5500", "90", "BlackWarGreymon", "BlackWarGreymon.gif"], ["287", "4120", "60", "MetalMamemon", "MetalMamemon.gif"],
        ["290", "4116", "60", "SkullMeramon", "SkullMeramon.gif"], ["293", "3205", "60", "SkullSatamon", "SkullSatamon.gif"],
        ["294", "6650", "90", "Daemon", "Daemon.gif"], ["295", "6623", "180", "MaloMyotismon", "MaloMyotismon.gif"],
        ["280", "3102", "60", "Arukenimon", "Arukenimon.gif"], ["308", "4054", "60", "Chamelemon", "Chamelemon21221.gif"],
        ["311", "2001", "60", "Ogremon", "Ogremon.gif"], ["314", "2709", "60", "Gorillamon", "Gorillamon.gif"],
        ["317", "2835", "60", "Devidramon", "Devidramon.gif"], ["320", "4643", "60", "ExTyrannomon", "ExTyrannomon.gif"],
        ["323", "4490", "60", "MarineDevimon", "MarineDevimon.gif"], ["324", "5292", "90", "Giromon", "Giromon.gif"],
        ["327", "9689", "60", "Mihiramon", "Mihiramon.gif"], ["330", "8949", "60", "Sandiramon", "Sandiramon.gif"],
        ["333", "9102", "60", "Sinduramon", "Sinduramon.gif"], ["336", "9179", "60", "Pajiramon", "Pajiramon.png"],
        ["339", "8909", "60", "Vajramon", "Vajramon.gif"], ["342", "11087", "60", "Indramon", "Indramon12401.gif"],
        ["345", "8994", "60", "Kumbhiramon", "Kumbhiramon.gif"], ["348", "11339", "60", "Vikaralamon", "Vikaralamon.gif"],
        ["351", "9812", "60", "Majiramon", "Majiramon.gif"], ["354", "10449", "60", "Antylamon (Virus)", "Antylamon (Virus).gif"],
        ["357", "11020", "60", "Caturamon", "Caturamon.gif"], ["360", "10136", "60", "Makuramon", "Makuramon7508.gif"],
        ["361", "8266", "90", "Beelzemon", "Beelzemon.gif"], ["362", "11826", "90", "Baihumon", "Baihumon.gif"],
        ["363", "9472", "90", "Ebonwumon", "Ebonwumon.gif"], ["364", "9320", "90", "Azulongmon", "Azulongmon.gif"],
        ["365", "9540", "90", "Zhuqiaomon", "Zhuqiaomon.gif"], ["366", "7104", "60", "D-Reaper ADR-01", "D-Reaper1.gif"],
        ["367", "3558", "60", "D-Reaper ADR-02", "D-Reaper2.gif"], ["368", "6232", "60", "D-Reaper ADR-03", "D-Reaper3.gif"],
        ["369", "3989", "60", "D-Reaper ADR-04", "D-Reaper ADR-04.gif"], ["370", "6020", "60", "D-Reaper ADR-05", "D-Reaper5.gif"],
        ["371", "8095", "60", "D-Reaper ADR-06", "D-Reaper ADR-06.gif"], ["372", "8235", "60", "D-Reaper ADR-07", "D-Reaper ADR-07.gif"],
        ["373", "6107", "60", "D-Reaper ADR-08", "D-Reaper ADR-08.gif"], ["374", "8196", "60", "D-Reaper ADR-09", "D-Reaper ADR-09.gif"],
        ["375", "12535", "180", "Mother D-Reaper", "Mother D-Reaper.gif"], ["399", "5158", "60", "Cerberumon", "Cerberumon.gif"],
        ["402", "2066", "60", "Raremon", "Raremon.gif"], ["404", "3543", "60", "Wizardmon", "Wizardmon44431.gif"],
        ["407", "4864", "60", "Woodmon", "Woodmon.gif"], ["409", "4996", "60", "Snimon", "Snimon.gif"],
        ["412", "5994", "90", "Grumblemon", "Grumblemon46280.gif"], ["415", "7663", "60", "WaruMonzaemon", "WaruMonzaemon.gif"],
        ["418", "8862", "60", "Gigasmon", "Gigasmon28385.gif"], ["421", "4645", "60", "BurningGreymon", "BurningGreymon.gif"],
        ["424", "8413", "60", "Mercurymon", "Mercurymon.gif"], ["426", "9558", "60", "Petaldramon", "Petaldramon42683.gif"],
        ["429", "9563", "60", "Calmaramon", "Calmaramon30747.gif"], ["432", "10658", "60", "Petaldramon", "Petaldramon42683.gif"],
        ["435", "9428", "60", "Calmaramon", "Calmaramon30747.gif"], ["438", "9648", "60", "Karatenmon", "Karatenmon.gif"],
        ["440", "9906", "60", "Petaldramon", "Petaldramon42683.gif"], ["442", "6971", "60", "Duskmon", "Duskmon.gif"],
        ["444", "9067", "60", "ShadowSeraphimon", "ShadowSeraphimon.gif"], ["447", "9523", "60", "Velgemon", "Velgemon57279.gif"],
        ["449", "11081", "60", "Cherubimon (Evil)", "Cherubimon (Evil).gif"], ["451", "12270", "90", "Cherubimon (Evil)", "Cherubimon (Evil).gif"],
        ["454", "13217", "60", "Dynasmon", "Dynasmon.gif"], ["457", "13176", "90", "Lucemon Shadowlord Mode", "Lucemon Shadowlord Mode.gif"],
        ["458", "15694", "180", "Lucemon Larva", "Lucemon Larva.gif"],
                ["1851", "", null, "Kokatorimon", ""], ["1854", "", null, "Flymon", ""],
                ["1857", "", null, "Meramon", ""], ["1860", "", null, "Drimogemon", ""],
                ["1863", "", null, "Digmon", ""], ["1866", "", null, "BlackGarurumon", ""],
                ["1869", "", null, "Citramon", ""], ["1872", "", null, "Chrysalimon", ""],
                ["1875", "", null, "Monzaemon", ""], ["1878", "", null, "Mistymon", ""],
                ["1881", "", null, "Merukimon", ""], ["1884", "", null, "BanchoStingmon", ""],
                ["1887", "", null, "Devitamamon", ""], ["1890", "", null, "Boltmon", ""],
                ["1893", "", null, "SaberLeomon", ""], ["1894", "", null, "Merukimon", ""],
                ["1897", "", null, "Gizumon-XT", ""], ["1900", "", null, "Bacchusmon", ""],
                ["1903", "", null, "BioLotusmon", ""], ["1906", "", null, "BioSpinomon", ""],
                ["1909", "", null, "BioDarkdramon", ""], ["1912", "", null, "ShineGreymon Ruin Mode", ""],
                ["1913", "", null, "Belphemon Sleep Mode", ""], ["1914", "", null, "Belphemon Rage Mode", ""],
                ["1917", "", null, "Craniamon", ""], ["1920", "", null, "Gallantmon", ""],
                ["1923", "", null, "Crusadermon", ""], ["1926", "", null, "Leopardmon", ""],
                ["1929", "", null, "Craniamon", ""], ["1930", "", null, "Omnimon", ""],
                ["1932", "", null, "Yggdrasill", ""]
    ].map(([stage, bp, cooldown, name, image], index) => ({
                stage, bp, cooldown, name, imageUrl: image ? `/recursos/img/digimons/${image}` : "", order: index + 1
    })).sort((left, right) => Number(left.stage) - Number(right.stage));
    const SYNC_BATCH_SIZE = 20;
    const SYNC_REQUEST_GAP = 1500;
    const FETCH_TIMEOUT = 10000;
    const SYNC_COOLDOWN_TTL = 6 * 60 * 60 * 1000;
    const STAGE_FRESH_MS = 6 * 60 * 60 * 1000;
    const DIGITAMA_SYNC_MAX_AGE = 2 * 60 * 1000;
    const BOSS_RUSH_MAX_REFRESHES = 20;
    const BOSS_RUSH_CONCURRENCY = 3;
    const MARKET_SCAN_INTERVAL = 5 * 60 * 1000;
    const MARKET_CONFIG_NAME_LIMIT = 100;
    const MARKET_TIERS = Object.freeze(["E", "D", "C", "B", "A", "S", "SS", "SSS"]);
    const BATTLE_RUSH_BUTTON_ID = "qol-rush-next-button";
    const STATE_DEFAULTS = {
        version: 3,
        countdownSkin: true,
        blockRepeatingPopups: false,
        favoriteStages: [],
        favoriteBosses: [],
        ignoredBosses: [],
        bossAlerts: [],
        favoriteFashions: [],
        favoriteItems: [],
        launcherPosition: null,
        shopType: "1",
        shopFilter: "maiorpreco",
        shopPage: 1,
        marketTracker: { digimons: [], items: [] },
        marketMatches: [],
        marketLastScanAt: 0,
        marketBadgeCount: 0,
        stages: {},
        episodes: {}
    };

    let store = null;
    let state = { ...STATE_DEFAULTS };
    let stateNeedsMigration = false;
    let view = "home";
    let modalView = "";
    let syncRunning = false;
    let syncStatus = "";
    let digitamaSyncRunning = false;
    let digitamaSyncStatus = "";
    let stageCooldownSyncRunning = false;
    let stageCooldownRefreshStage = "";
    let farmUserId = "";
    let farmUserIdLoading = false;
    let farmSlots = [];
    let farmSelectedSlot = "";
    let farmDigitamas = [];
    let farmSelectedDigitama = "0";
    let farmSlotsLoading = false;
    let farmLoading = false;
    let farmSubmitting = false;
    let farmRequestId = 0;
    let farmStatus = "";
    let marketTrackerTab = "digimons";
    let marketEditingId = "";
    let marketScanRunning = false;
    let marketScanStatus = "";
    let marketScanAt = 0;
    let marketProducts = [];
    let marketMatches = [];
    let marketBadgeCount = 0;
    let marketScanController = null;
    let importRunning = false;
    let searchQuery = "";
    let featureSearch = "";
    let featureStatus = "";
    let featureBusy = false;
    const BAG_CATEGORY_FILTERS = Object.freeze([
        ["all", "Todos"],
        ["0", "Batalha"],
        ["1", "Equip"],
        ["2", "HP/MP"],
        ["3", "Consumível"],
        ["4", "Shards"],
        ["5", "Pieces"],
        ["6", "Outros"]
    ]);
    const MAIL_STICKERS = Object.freeze([
        "ok", "sleep", "no", "what", "cool", "bye", "good", "sad",
        "fight", "shock", "lol", "bore", "awesome", "love", "surprise", "excuse"
    ]);
    let bagItems = [];
    let bagSearch = "";
    let bagCategory = "all";
    let bagSort = "recent";
    let bagStatus = "";
    let bagLoading = false;
    let bagDetails = null;
    let bagDetailsLoading = false;
    let bagDeleteConfirm = false;
    const bagSelectedIds = new Set();
    let mailEntries = [];
    let mailSearch = "";
    let mailStatus = "";
    let mailLoading = false;
    let mailView = "list";
    let mailMessage = null;
    let mailDraftRecipient = "";
    let mailDraftMessage = "";
    let mailReplyDraft = "";
    let mailSubmitting = false;
    let mailRequestId = 0;
    let bagRequestId = 0;
    let shopProducts = [];
    const SHOP_FILTER_LABELS = Object.freeze({
        maiorpreco: "Maior pre\u00e7o",
        menorpreco: "Menor pre\u00e7o",
        maisrecentes: "Mais recentes",
        maisantigos: "Mais antigos",
        produtoaz: "Produto A-Z",
        produtoza: "Produto Z-A",
        tierasc: "Tier crescente",
        tierdesc: "Tier decrescente"
    });
    let shopTotalPages = 1;
    let shopConfirmProduct = null;
    const shopVotesPending = new Set();
    let shopPurchasePending = false;
    let fashionOutfits = [];
    let fashionActiveRoleId = "";
    let fashionActiveSrc = "";
    let fashionActiveTitle = "";
    let fashionToken = "";
    let partyData = [];
    let partyToken = "";
    let partySelectedTab = 1;
    let partySelection = null;
    let partySearch = "";
    let partySort = "power-desc";
    const alertNotified = new Set();
    let digifarmPopupObserver = null;
    const handledDigifarmDialogs = new WeakSet();
    let updateCheckRunning = false;
    let bossRushAdvanceRunning = false;
    let saveTimer = 0;
    let toastTimer = 0;
    let lastSyncRequestAt = 0;
    let battleResultObserver = null;
    let battleResultCheckTimer = 0;
    let battleResultCheckInterval = 0;

    function createStore() {
        const localKey = (key) => `${HOST_ID}:${key}`;
        const readLocal = (key) => {
            const serialized = window.localStorage.getItem(localKey(key));
            if (serialized === null) return undefined;
            try {
                return JSON.parse(serialized);
            } catch (error) {
                console.error(`[QOL - Digipets] O valor local de "${key}" está inválido.`, error);
                throw error;
            }
        };
        const writeLocal = (key, value) => {
            const serialized = JSON.stringify(value);
            window.localStorage.setItem(localKey(key), serialized);
            if (window.localStorage.getItem(localKey(key)) !== serialized) {
                throw new Error("O navegador não confirmou a gravação local.");
            }
        };

        return {
            get(key) {
                if (typeof GM_getValue === "function") {
                    try {
                        const value = GM_getValue(key);
                        if (value !== undefined) return value;
                    } catch (error) {
                        console.warn("[QOL - Digipets] Armazenamento GM indisponível; tentando armazenamento local.", error);
                    }
                }
                return readLocal(key);
            },
            set(key, value) {
                if (typeof GM_setValue === "function" && typeof GM_getValue === "function") {
                    try {
                        GM_setValue(key, value);
                        if (JSON.stringify(GM_getValue(key)) === JSON.stringify(value)) return;
                        throw new Error("O gerenciador não confirmou a gravação GM.");
                    } catch (error) {
                        console.warn("[QOL - Digipets] Não foi possível gravar no armazenamento GM; usando armazenamento local.", error);
                    }
                }
                writeLocal(key, value);
            }
        };
    }

    function normalizeIds(values) {
        return Array.isArray(values)
            ? [...new Set(values.map(String).filter((value) => /^\d+$/.test(value)))]
            : [];
    }

    function normalizeFavoriteItemKeys(values) {
        return Array.isArray(values)
            ? [...new Set(values
                .filter((key) => typeof key === "string")
                .map((key) => key.trim())
                .filter((key) => key.length <= 512 && /^\d+\|[^|]+\|[^|]*$/.test(key)))]
            : [];
    }

    function normalizeMarketTracker(value) {
        const source = value && typeof value === "object" && !Array.isArray(value) ? value : {};
        const normalizeList = (entries, type) => Array.isArray(entries)
            ? entries.map((entry) => {
                if (!entry || typeof entry !== "object" || Array.isArray(entry)) return null;
                const name = typeof entry.name === "string" ? entry.name.trim().slice(0, MARKET_CONFIG_NAME_LIMIT) : "";
                if (!name) return null;
                const id = typeof entry.id === "string" && /^[a-zA-Z0-9_-]{1,80}$/.test(entry.id)
                    ? entry.id
                    : "";
                const rawPrice = entry.maxPrice;
                const hasPrice = rawPrice !== "" && rawPrice !== null && rawPrice !== undefined;
                const parsedPrice = Number(rawPrice);
                if (hasPrice && (!Number.isSafeInteger(parsedPrice) || parsedPrice < 0)) return null;
                const maxPrice = hasPrice ? parsedPrice : null;
                return {
                    id: id || `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
                    name,
                    maxPrice,
                    ...(type === "digimons" ? {
                        tier: MARKET_TIERS.includes(String(entry.tier).toUpperCase())
                            ? String(entry.tier).toUpperCase()
                            : "E",
                        includeHigher: Boolean(entry.includeHigher)
                    } : {})
                };
            }).filter(Boolean)
            : [];
        return {
            digimons: normalizeList(source.digimons, "digimons"),
            items: normalizeList(source.items, "items")
        };
    }

    function normalizeMarketMatches(value) {
        return Array.isArray(value)
            ? value.filter((match) => match && typeof match === "object"
                && ["digimons", "items"].includes(match.type)
                && typeof match.name === "string"
                && typeof match.productId === "string")
                .map((match) => ({
                    type: match.type,
                    configId: String(match.configId || ""),
                    configName: String(match.configName || "").slice(0, MARKET_CONFIG_NAME_LIMIT),
                    productId: String(match.productId).slice(0, 80),
                    name: String(match.name).slice(0, 200),
                    price: String(match.price || "").slice(0, 40),
                    page: Math.max(1, Number.parseInt(match.page, 10) || 1),
                    filter: Object.prototype.hasOwnProperty.call(SHOP_FILTER_LABELS, match.filter)
                        ? match.filter
                        : "maiorpreco",
                    priceValue: match.priceValue !== null
                        && match.priceValue !== undefined
                        && Number.isSafeInteger(Number(match.priceValue))
                        ? Number(match.priceValue)
                        : null,
                    tierName: MARKET_TIERS.includes(String(match.tierName).toUpperCase())
                        ? String(match.tierName).toUpperCase()
                        : ""
                }))
            : [];
    }

    function normalizeStoredState(value) {
        if (!value || typeof value !== "object" || Array.isArray(value)) {
            return { ...STATE_DEFAULTS };
        }
        const savedStages = value.stages && typeof value.stages === "object" && !Array.isArray(value.stages)
            ? value.stages
            : {};
        const savedEpisodes = value.episodes && typeof value.episodes === "object" && !Array.isArray(value.episodes)
            ? value.episodes
            : {};
        const savedVersion = Number(value.version) || 1;
        const stages = savedVersion >= 2
            ? savedStages
            : Object.fromEntries(Object.entries(savedStages).map(([stage, record]) => [
                stage,
                record && typeof record === "object" && !Array.isArray(record)
                    ? { ...record, available: false, remainingKnown: false, remainingSeconds: null, expiresAt: 0, checkedAt: 0 }
                    : record
            ]));
        const episodes = savedVersion >= 2
            ? savedEpisodes
            : Object.fromEntries(Object.entries(savedEpisodes).map(([episode, record]) => [
                episode,
                record && typeof record === "object" && !Array.isArray(record)
                    ? { ...record, checkedAt: 0 }
                    : record
            ]));
        if (savedVersion < 3) stateNeedsMigration = true;
        return {
            ...STATE_DEFAULTS,
            version: 3,
            countdownSkin: value.countdownSkin !== false,
            blockRepeatingPopups: Boolean(value.blockRepeatingPopups),
            favoriteStages: normalizeIds(value.favoriteStages),
            favoriteBosses: normalizeIds(value.favoriteBosses),
            ignoredBosses: normalizeIds(value.ignoredBosses),
            bossAlerts: normalizeIds(value.bossAlerts),
            favoriteFashions: normalizeIds(value.favoriteFashions),
            favoriteItems: normalizeFavoriteItemKeys(value.favoriteItems),
            launcherPosition: value.launcherPosition
                && Number.isFinite(Number(value.launcherPosition.left))
                && Number.isFinite(Number(value.launcherPosition.top))
                ? { left: Number(value.launcherPosition.left), top: Number(value.launcherPosition.top) }
                : null,
            shopType: ["1", "2"].includes(String(value.shopType)) ? String(value.shopType) : "1",
            shopFilter: typeof value.shopFilter === "string" ? value.shopFilter : "maiorpreco",
            shopPage: Math.max(1, Number.parseInt(value.shopPage, 10) || 1),
            marketTracker: normalizeMarketTracker(value.marketTracker),
            marketMatches: normalizeMarketMatches(value.marketMatches),
            marketLastScanAt: Math.max(0, Number(value.marketLastScanAt) || 0),
            marketBadgeCount: Math.max(0, Number.parseInt(value.marketBadgeCount, 10) || 0),
            stages,
            episodes
        };
    }

    function loadState() {
        if (!store) {
            console.error("[QOL - Digipets] O armazenamento não foi inicializado; as preferências não podem ser carregadas.");
            return { ...STATE_DEFAULTS };
        }
        try {
            const saved = store.get(STORE_KEY);
            return saved === undefined ? { ...STATE_DEFAULTS } : normalizeStoredState(saved);
        } catch (error) {
            console.error("[QOL - Digipets] Não foi possível carregar os dados salvos.", error);
            return { ...STATE_DEFAULTS };
        }
    }

    function seedBuiltInMaps() {
        let changed = false;
        const stageEpisodes = new Map();
        const bossStages = new Map();

        for (const [episode, bossStage, stageList] of BUILT_IN_EPISODES) {
            const stages = stageList.split(",");
            if (bossStage) bossStages.set(bossStage, true);
            for (const stage of stages) stageEpisodes.set(stage, Number(episode));
            const previous = state.episodes[episode];
            const savedStages = Array.isArray(previous?.stages)
                ? previous.stages.map(String).filter((stage) => /^\d+$/.test(stage))
                : [];
            const mergedStages = [...new Set([...stages, ...savedStages])];
            if (!previous
                || previous.bossStage !== bossStage
                || JSON.stringify(previous.stages) !== JSON.stringify(mergedStages)) {
                changed = true;
            }
            state.episodes[episode] = {
                ...previous,
                bossStage,
                stages: mergedStages
            };
        }

        for (const [stage, episode] of stageEpisodes) {
            const details = BUILT_IN_STAGE_DETAILS_BY_ID.get(stage);
            const previous = state.stages[stage] || {};
            const previousName = typeof previous.name === "string" ? previous.name.trim() : "";
            const name = previousName && !/^Estágio\s+\d+$/i.test(previousName)
                ? previousName
                : details?.name || `Estágio ${stage}`;
            const remainingSeconds = typeof previous.remainingSeconds === "number"
                && Number.isFinite(previous.remainingSeconds)
                ? previous.remainingSeconds
                : null;
            const next = {
                ...details,
                ...previous,
                stage,
                name,
                level: Number(previous.level) || details?.level || 0,
                bp: Number(previous.bp) || details?.bp || 0,
                episode: details?.episode || Number(previous.episode) || episode,
                isBoss: Boolean(previous.isBoss || details?.isBoss || bossStages.has(stage)),
                drops: Array.isArray(previous.drops) ? previous.drops : (details?.drops ?? null),
                available: Boolean(previous.available),
                remainingKnown: Boolean(previous.remainingKnown),
                remainingSeconds,
                expiresAt: Number(previous.expiresAt) || 0,
                checkedAt: Number(previous.checkedAt) || 0
            };
            if (!state.stages[stage]
                || ["name", "level", "bp", "episode", "isBoss", "available", "remainingKnown",
                    "remainingSeconds", "expiresAt", "checkedAt"]
                    .some((key) => state.stages[stage][key] !== next[key])
                || JSON.stringify(state.stages[stage].drops ?? null) !== JSON.stringify(next.drops)) {
                changed = true;
            }
            state.stages[stage] = next;
        }
        return changed;
    }

    function saveState() {
        if (!store) {
            showToast("Armazenamento do userscript indisponível; a altera\u00e7ão não foi salva.");
            return false;
        }
        try {
            store.set(STORE_KEY, state);
            const saved = store.get(STORE_KEY);
            if (!saved || JSON.stringify(saved) !== JSON.stringify(state)) {
                throw new Error("A confirma\u00e7ão da grava\u00e7ão não corresponde ao estado atual.");
            }
            return true;
        } catch (error) {
            console.error("[QOL - Digipets] Não foi possível confirmar a grava\u00e7ão.", error);
            showToast(`Falha ao salvar preferências: ${error.message || "armazenamento indisponível"}.`);
            return false;
        }
    }

    function scheduleSave() {
        clearTimeout(saveTimer);
        saveTimer = window.setTimeout(saveState, 120);
    }

    const host = document.createElement("div");
    host.id = HOST_ID;
    document.documentElement.appendChild(host);
    const shadow = host.attachShadow({ mode: "open" });
    shadow.innerHTML = `
        <style>
            :host { all: initial; --qol-viewport-height: 100vh; --qol-viewport-width: 100vw; --qol-safe-top: env(safe-area-inset-top,0px); --qol-safe-right: env(safe-area-inset-right,0px); --qol-safe-bottom: env(safe-area-inset-bottom,0px); --qol-safe-left: env(safe-area-inset-left,0px); display: block; font-family: Arial,sans-serif; }
            @supports (height: 100dvh) {
                :host { --qol-viewport-height: 100dvh; }
            }
            * { box-sizing: border-box; }
            #launcher { position: fixed; right: max(18px,env(safe-area-inset-right)); bottom: max(18px,env(safe-area-inset-bottom)); z-index: 2147483000; min-height: 44px; padding: 11px 15px; border: 1px solid #ffe083; border-radius: 999px; background: linear-gradient(130deg,#241a52,#075f91 58%,#00a4a8); color: #fff; font: 700 13px Arial,sans-serif; cursor: grab; touch-action: none; user-select: none; box-shadow: 0 5px 22px #001a2d99,0 0 14px #22e8e088; }
            #panel { position: fixed; right: 18px; bottom: 74px; z-index: 2147483000; display: none; width: min(460px,calc(100vw - 24px)); height: min(620px,calc(100vh - 100px)); height: min(620px,calc(var(--qol-viewport-height) - 100px)); flex-direction: column; overflow: hidden; border: 1px solid #9be9f266; border-radius: 14px; background: #f5f8fc; color: #1d2c3c; font: 14px Arial,sans-serif; box-shadow: 0 14px 44px #06192b66; }
            #panel.open { display: flex; }
            .header { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 48px; padding: 8px 11px; background: linear-gradient(110deg,#25144c,#124d80 62%,#087e88); color: white; }
            .header strong { flex: 1; font-size: 14px; }
            .update-notice { position: relative; display: inline-flex; min-width: 40px; min-height: 40px; flex: 0 0 auto; align-items: center; justify-content: center; gap: 5px; padding: 6px 9px; border: 1px solid #ffe083; border-radius: 9px; background: linear-gradient(135deg,#785315,#a94632); color: #fff3bd; font: 700 11px/1.2 Arial,sans-serif; text-align: center; text-decoration: none; box-shadow: 0 3px 9px #020b1a66,0 0 10px #ffc14c55; }
            .update-notice[hidden] { display: none; }
            .header .patch-notes-btn { min-height: 34px; padding: 6px 9px; font-size: 11px; white-space: nowrap; }
            .patch-notes-section + .patch-notes-section { margin-top: 14px; }
            .patch-notes-section h3 { margin: 0 0 6px; color: #ffe083; font-size: 13px; }
            .patch-notes-section ul { margin: 0; padding-left: 18px; color: #effaff; font-size: 12px; line-height: 1.5; }
            .patch-notes-section li + li { margin-top: 4px; }
            .patch-notes-section small { color: #9bbbd0; font-weight: 400; }
            .update-notice:hover { filter: brightness(1.13); }
            .update-icon { font-size: 16px; line-height: 1; }
            .update-badge { position: absolute; top: -6px; right: -6px; padding: 2px 5px; border: 1px solid #142744; border-radius: 999px; background: #e85d72; color: white; font-size: 9px; }
            .panel-footer { display: grid; flex: 0 0 auto; gap: 3px; padding: 9px 12px max(9px,env(safe-area-inset-bottom)); border-top: 1px solid #47d9ec55; background: linear-gradient(110deg,#17152f,#102744 65%,#172541); color: #d9eaf7; text-align: center; }
            .panel-footer strong { color: #ffe083; font-size: 11px; }
            .panel-footer small { color: #a9c8d8; font: 10px/1.4 Arial,sans-serif; }
            .header button, button { min-height: 40px; border: 1px solid #47d9ec88; border-radius: 9px; padding: 8px 11px; background: linear-gradient(135deg,#147db0,#3158b4); color: white; font: 700 12px Arial,sans-serif; cursor: pointer; touch-action: manipulation; box-shadow: 0 3px 9px #020b1a66; transition: transform .14s ease,filter .14s ease,box-shadow .14s ease; }
            button:hover:not(:disabled) { transform: translateY(-1px); filter: brightness(1.13); box-shadow: 0 5px 13px #020b1a88; }
            button.gray { border-color: #9c83ee66; background: linear-gradient(135deg,#554187,#384e92); }
            button.green { border-color: #ffe083; background: linear-gradient(135deg,#ffdf71,#ff9e43); color: #2b2045; }
            button.red { border-color: #ff91a3; background: linear-gradient(135deg,#fa5b78,#c93767); }
            button:disabled { opacity: .54; cursor: not-allowed; box-shadow: none; }
            button:focus-visible, input:focus-visible, select:focus-visible { outline: 2px solid #ffe083; outline-offset: 2px; }
            .content { min-height: 0; flex: 1; overflow: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; padding: 14px; background: radial-gradient(ellipse at 85% 2%,#18365b44,transparent 45%); }
            .toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 12px; }
            .toolbar strong { flex: 1; }
            .toolbar-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 7px; }
            .intro { margin: 0 0 12px; color: #607487; font-size: 12px; line-height: 1.45; }
            .home-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 9px; }
            .home-link { position: relative; display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; width: 100%; min-width: 0; min-height: 100px; padding: 11px; border: 1px solid #d5e0e8; border-left: 3px solid #25c8d7; border-radius: 11px; background: linear-gradient(110deg,#142c48,#182a43); color: #effaff; text-align: left; box-shadow: 0 5px 15px #030a1955; }
            .home-link > span:first-child { display: grid; flex: 1; min-width: 0; gap: 5px; }
            .home-link strong { font-size: 12px; line-height: 1.35; overflow-wrap: anywhere; }
            .home-link small { color: #6b7f90; font-size: 10px; font-weight: 400; line-height: 1.4; overflow-wrap: anywhere; }
            .home-link > b { flex: 0 0 auto; align-self: center; }
            .config-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 0; border-bottom: 1px solid #dce5ec; }
            .config-copy { display: grid; gap: 4px; }
            .config-copy small { color: #667b8d; font-size: 11px; line-height: 1.4; }
            .switch { flex: 0 0 auto; min-width: 90px; }
            .status { margin: 10px 0; padding: 10px; border-radius: 8px; background: #e9f1f6; color: #3d566d; font-size: 11px; line-height: 1.5; }
            .status[aria-live] { min-height: 34px; }
            .search { width: 100%; margin-bottom: 10px; padding: 9px 10px; border: 1px solid #cbd9e3; border-radius: 8px; color: #20364a; font: 13px Arial,sans-serif; }
            .stage-list { display: grid; gap: 7px; }
            .stage-card { display: grid; grid-template-columns: minmax(0,1fr) auto; align-items: center; gap: 8px; padding: 10px; border: 1px solid #dbe5ed; border-left: 3px solid #20d0db; border-radius: 10px; background: white; }
            .stage-name { display: grid; gap: 4px; min-width: 0; }
            .stage-name strong { overflow: hidden; color: #21384e; text-overflow: ellipsis; white-space: nowrap; }
            .stage-name small { color: #718394; font-size: 10px; }
            .stage-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 6px; }
            .stage-time { min-width: 62px; color: #566d80; font: 700 11px Consolas,monospace; text-align: right; }
            .stage-time.skin { color: #f3c45d; text-shadow: 0 0 8px #f0ad3d77; }
            .stage-actions button { padding: 6px 8px; }
            .feature-list { display: grid; gap: 8px; }
            .feature-card { display: grid; grid-template-columns: 48px minmax(0,1fr); gap: 10px; align-items: center; padding: 11px; border: 1px solid #dbe5ed; border-top: 2px solid #25c8d7; border-radius: 11px; background: #fff; }
            .feature-card > img { width: 46px; height: 46px; object-fit: contain; }
            .feature-copy { display: grid; gap: 4px; min-width: 0; }
            .feature-copy strong { overflow: hidden; color: #21384e; text-overflow: ellipsis; white-space: nowrap; }
            .feature-copy small { color: #718394; font-size: 10px; }
            .stage-drops { display: block; margin-top: 3px; line-height: 1.35; white-space: normal; }
            .feature-actions { display: flex; flex-wrap: wrap; grid-column: 1 / -1; gap: 6px; }
            .feature-actions button { padding: 6px 8px; }
            .farm-form { display: grid; gap: 11px; }
            .farm-form > label { display: grid; gap: 6px; color: #c4d9ee; font-size: 12px; font-weight: 700; }
            .farm-form select { width: 100%; min-height: 44px; padding: 9px 10px; border: 1px solid #3b5b75; border-radius: 8px; background: #0b1728; color: #eaf5ff; font: 14px Arial,sans-serif; }
            .farm-actions { display: flex; flex-wrap: wrap; gap: 8px; }
            .farm-actions button { flex: 1 1 150px; min-height: 44px; }
            .farm-inventory { margin-top: 15px; padding-top: 13px; border-top: 1px solid #3b5b75; }
            .farm-inventory-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 7px; margin-bottom: 9px; }
            .farm-inventory-head strong { color: #ffe083; font-size: 13px; }
            .farm-inventory-head small { color: #9bbbd0; font-size: 11px; }
            .farm-digitama-list { display: grid; gap: 7px; margin: 0; padding: 0; list-style: none; }
            .farm-digitama-item { width: 100%; min-height: 42px; padding: 9px 11px; border-color: #3b5b75; background: linear-gradient(120deg,#172e49,#14213a); color: #c4d9ee; text-align: left; overflow-wrap: anywhere; }
            .farm-digitama-item[aria-pressed="true"] { border-color: #ffe083; background: linear-gradient(120deg,#614a20,#493b38); color: #fff1bd; }
            .market-notification { position: absolute; top: 6px; right: 7px; display: grid; min-width: 22px; height: 22px; place-items: center; padding: 0 5px; border: 1px solid #ffd1d8; border-radius: 999px; background: #e54862; color: white; font: 800 11px Arial,sans-serif; box-shadow: 0 0 12px #fa466b99; }
            .market-notification[hidden] { display: none; }
            .mt-tabs { display: flex; gap: 8px; overflow-x: auto; margin: 0 0 12px; padding: 2px 2px 7px; -webkit-overflow-scrolling: touch; }
            .mt-tabs button { flex: 1 0 120px; min-height: 44px; border-color: #3b5b75; background: #172a43; color: #b9d8e8; }
            .mt-tabs button.selected { border-color: #ffe083; background: linear-gradient(135deg,#604817,#47333d); color: #ffe083; }
            .mt-form, .mt-config-card, .mt-match-card { display: grid; gap: 9px; padding: 12px; border: 1px solid #355a77; border-radius: 10px; background: linear-gradient(125deg,#142b45,#182540); }
            .mt-form { border-left: 3px solid #25c8d7; }
            .mt-form label { display: grid; gap: 6px; color: #c4d9ee; font-size: 12px; font-weight: 700; }
            .mt-form input:not([type="checkbox"]), .mt-form select { width: 100%; min-height: 44px; padding: 9px 10px; border: 1px solid #3b5b75; border-radius: 8px; background: #0b1728; color: #eaf5ff; font: 14px Arial,sans-serif; }
            .mt-checkbox { display: flex !important; grid-template-columns: auto 1fr; align-items: center; gap: 9px !important; min-height: 44px; }
            .mt-checkbox input { width: 20px; height: 20px; accent-color: #20c9d3; }
            .mt-help, .mt-config-card small, .mt-match-card small { color: #9bbbd0; font-size: 11px; line-height: 1.45; }
            .mt-form-actions, .mt-card-actions { display: flex; flex-wrap: wrap; gap: 8px; }
            .mt-form-actions button, .mt-card-actions button { min-height: 44px; flex: 1 1 120px; }
            .mt-config-list, .mt-match-list { display: grid; gap: 8px; margin-top: 12px; }
            .mt-config-card { grid-template-columns: minmax(0,1fr) auto; align-items: center; }
            .mt-config-copy, .mt-match-copy { display: grid; gap: 4px; min-width: 0; }
            .mt-config-copy strong, .mt-match-copy strong { color: #effaff; overflow-wrap: anywhere; }
            .mt-card-actions { justify-content: flex-end; }
            .mt-card-actions button { flex: 0 0 auto; min-height: 40px; }
            .mt-section-title { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px; margin: 15px 0 8px; color: #ffe083; font-size: 13px; }
            .mt-match-card { grid-template-columns: minmax(0,1fr) auto auto; align-items: center; }
            .mt-match-card > button { min-height: 44px; }
            .mt-match-price { color: #71f0bd; font-weight: 700; white-space: nowrap; }
            .feature-actions .favorite-action, .stage-actions .favorite-action, .fashion-card-actions .favorite-action { border-color: #718096; background: linear-gradient(135deg,#3b4758,#293449); color: #aeb9c7; }
            button.favorite-action[aria-pressed="true"] { border-color: #ffe083; background: linear-gradient(135deg,#604817,#47333d); color: #ffe083; }
            .favorite-star { color: #9aa7b5; font-size: 17px; line-height: 1; text-shadow: none; vertical-align: -1px; }
            button.favorite-action[aria-pressed="true"] .favorite-star { color: #ffd447; text-shadow: 0 0 8px #ffcf39aa; }
            .stage-map-button { border-color: #c28cff; background: linear-gradient(135deg,#6042a0,#3d4d96); }
            .sync-tools { display: flex; flex-wrap: wrap; gap: 8px; }
            .sync-upload-input { display: none; }
            .feature-tools { display: flex; gap: 7px; margin-bottom: 10px; }
            .feature-tools input, .feature-tools select { min-width: 0; flex: 1; padding: 9px; border: 1px solid #cbd9e3; border-radius: 8px; color: #20364a; font: 13px Arial,sans-serif; }
            .shop-product { display: grid; grid-template-columns: 52px minmax(0,1fr) auto; gap: 9px; align-items: center; padding: 9px; border: 1px solid #dbe5ed; border-radius: 9px; background: white; }
            .shop-product img { width: 48px; height: 48px; object-fit: contain; }
            .shop-product-copy { display: grid; gap: 4px; min-width: 0; }
            .shop-product-copy strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
            .party-tabs { display: flex; gap: 5px; margin-bottom: 10px; }
            .party-tabs button { flex: 1; padding: 7px 4px; }
            .party-modal-tools { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
            .party-modal-tools .search, .party-modal-tools select { min-width: 180px; flex: 1; margin: 0; padding: 10px; border: 1px solid #3b5b75; border-radius: 7px; background: #0b1728; color: #eaf5ff; font: 13px Arial,sans-serif; }
            .party-summary { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 12px 0; padding: 16px; border: 1px solid #2d536d; border-radius: 10px; background: #12253a; }
            .inline-actions { display: flex; gap: 6px; align-items: center; }
            #panel { border-color: #47d9ec88; background: linear-gradient(145deg,#16132f,#102d4b 58%,#192541); color: #eaf5ff; }
            .content { color: #eaf5ff; }
            .intro { color: #a9c8d8; }
            .home-link { border-color: #375875; }
            .home-link:nth-child(2) { border-left-color: #ffbf4d; }
            .home-link:nth-child(3) { border-left-color: #eb79d2; }
            .home-link:nth-child(4) { border-left-color: #39d6bb; }
            .home-link:nth-child(5) { border-left-color: #ff7d69; }
            .home-link:nth-child(6) { border-left-color: #8f91ff; }
            .home-link:nth-child(7) { border-left-color: #ffe083; }
            .home-link:hover { border-color: #55e3f2; background: linear-gradient(110deg,#1d3e60,#202d51); }
            .home-link small { color: #9bbbd0; }
            .config-row { margin: 9px 0; padding: 13px; border: 1px solid #365874; border-left: 3px solid #ad79ef; border-radius: 10px; background: linear-gradient(115deg,#172b45,#182441); color: #effaff; }
            .config-copy strong { color: #effaff; }
            .config-copy small { color: #9bbbd0; }
            .status { border: 1px solid #3c617f; border-left: 3px solid #25c8d7; background: linear-gradient(110deg,#152b45,#1b2845); color: #c4d9ee; }
            .search, .feature-tools input, .feature-tools select { border-color: #3b5b75; background: #0b1728; color: #eaf5ff; }
            .stage-card, .feature-card, .shop-product { border-color: #355a77; background: linear-gradient(125deg,#142b45,#182540); color: #effaff; }
            .stage-card:nth-child(3n) { border-left-color: #f2b84b; }
            .stage-card:nth-child(3n + 1) { border-left-color: #32d1d2; }
            .stage-card:nth-child(3n + 2) { border-left-color: #bc79ec; }
            .stage-name strong, .feature-copy strong { color: #effaff; }
            .stage-name small, .feature-copy small { color: #9bbbd0; }
            .stage-time { color: #b9d8e8; }
            .feature-list { grid-template-columns: repeat(auto-fill,minmax(190px,1fr)); }
            .feature-card { min-height: 210px; grid-template-columns: 1fr; justify-items: center; align-content: start; text-align: center; }
            .feature-card > img { width: 82px; height: 82px; filter: drop-shadow(0 4px 10px #0006); }
            .feature-copy { justify-items: center; }
            .feature-copy strong { white-space: normal; }
            .feature-actions { justify-content: center; }
            #panel.expanded { width: min(1120px,calc(100vw - 32px)); height: min(850px,calc(100vh - 40px)); height: min(850px,calc(var(--qol-viewport-height) - 40px)); }
            #panel.expanded .content { padding: 18px; }
            #panel.expanded .feature-list { grid-template-columns: repeat(auto-fill,minmax(185px,1fr)); gap: 12px; }
            #feature-modal { position: fixed; inset: 0; z-index: 2147483250; display: none; align-items: center; justify-content: center; overscroll-behavior: contain; padding: max(24px,env(safe-area-inset-top)) max(24px,env(safe-area-inset-right)) max(24px,env(safe-area-inset-bottom)) max(24px,env(safe-area-inset-left)); background: #050c18cc; color: #eaf5ff; font: 14px Arial,sans-serif; }
            #feature-modal.open { display: flex; }
            .feature-window { position: relative; display: flex; flex-direction: column; width: min(1280px,96vw); height: min(900px,94vh); height: min(900px,calc(var(--qol-viewport-height) - 32px)); overflow: hidden; border: 1px solid #55dceb; border-radius: 16px; background: radial-gradient(ellipse at 90% 0%,#16395766,transparent 44%),linear-gradient(145deg,#15132f,#102744 58%,#18243f); color: #eaf5ff; font: 14px Arial,sans-serif; box-shadow: 0 22px 70px #000c,0 0 28px #00d5ff33; }
            .feature-modal-head { display: flex; flex: 0 0 auto; align-items: center; justify-content: space-between; gap: 12px; min-height: 62px; padding: 12px 18px; border-bottom: 1px solid #ffe08355; background: linear-gradient(110deg,#26164a,#15416a 65%,#0d6b77); }
            .feature-modal-head strong { color: #ffe083; font-size: 16px; }
            .feature-modal-body { min-height: 0; flex: 1; overflow: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; padding: 16px; }
            .feature-modal-body.bag-details-open { overflow: hidden; }
            .shop-tabs { display: flex; gap: 8px; padding: 12px 16px 0; }
            .shop-tabs button { border-color: #43718f; background: #1a3049; color: #b9d8e8; }
            .shop-tabs button.selected { border-color: #55e3f2; background: #087e91; color: white; }
            .shop-tools { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; padding: 12px 16px; }
            .shop-tools input, .shop-tools select { min-width: 150px; flex: 1; padding: 10px; border: 1px solid #3b5b75; border-radius: 7px; background: #0b1728; color: #eaf5ff; font: 13px Arial,sans-serif; }
            .shop-status { min-height: 25px; padding: 0 16px 8px; color: #9bbbd0; }
            .shop-grid { display: grid; grid-template-columns: repeat(5,minmax(0,1fr)); gap: 12px; padding: 4px 16px 16px; }
            .shop-card { position: relative; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 11px; border: 1px solid #355a77; border-top: 2px solid #38d1d7; border-radius: 11px; background: linear-gradient(150deg,#172e49,#14213a); box-shadow: inset 0 0 18px #00bcd411,0 5px 14px #050d1e55; text-align: center; }
            .shop-card:nth-child(4n + 2) { border-top-color: #f7bd4c; }
            .shop-card:nth-child(4n + 3) { border-top-color: #dc79e3; }
            .shop-card:nth-child(4n + 4) { border-top-color: #f17e6e; }
            .shop-card > img { width: 100%; height: 112px; object-fit: contain; }
            .shop-card img.shop-tier { width: auto; height: 18px; max-width: 100%; }
            .shop-card .shop-name { min-height: 38px; display: flex; align-items: center; justify-content: center; color: #effaff; font-weight: 700; }
            .shop-card .shop-price { color: #71f0bd; font-weight: 700; }
            .shop-rank { display: flex; align-items: center; gap: 5px; color: #b9d8e8; font-size: 11px; }
            .shop-rank img { width: auto; height: 18px; object-fit: contain; }
            .shop-ratings { display: flex; justify-content: center; gap: 5px; flex-wrap: wrap; }
            .shop-details-toggle { width: 100%; min-height: 40px; }
            .shop-details-layer { position: fixed; inset: 0; z-index: 2147483300; display: flex; align-items: center; justify-content: center; padding: 12px; color: #effaff; font: 13px Arial,sans-serif; }
            .shop-details-layer[hidden] { display: none; }
            .shop-details-backdrop { position: absolute; inset: 0; background: #02070ccc; }
            .shop-details-panel { position: relative; width: min(460px,100%); max-height: min(88vh,100%); overflow-y: auto; overscroll-behavior: contain; padding: 14px; border: 1px solid #38d1d7aa; border-top: 3px solid #38d1d7; border-radius: 14px; background: linear-gradient(160deg,#172e49,#0e1b2e); box-shadow: 0 18px 50px #000c; animation: shop-details-in .16s ease-out; }
            .shop-details-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }
            .shop-details-title { display: block; color: #ffe083; font-size: 16px; line-height: 1.25; overflow-wrap: anywhere; }
            .shop-details-rank { display: inline-block; margin-top: 4px; padding: 2px 8px; border-radius: 999px; background: #ffffff14; color: #b9d8e8; font-size: 12px; }
            .shop-details-close { flex: none; min-height: 44px; padding: 8px 14px; }
            .shop-details-bp { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-top: 12px; padding: 8px 12px; border: 1px solid #f7bd4c55; border-radius: 10px; background: #00000033; color: #b9d8e8; }
            .shop-details-bp strong { color: #ffe083; font-size: 18px; }
            .shop-details-stats { display: grid; grid-template-columns: repeat(auto-fit,minmax(84px,1fr)); gap: 8px; margin-top: 10px; }
            .shop-stat { display: grid; gap: 2px; padding: 8px 6px; border-top: 3px solid var(--stat-color); border-radius: 10px; background: #ffffff0d; text-align: center; }
            .shop-stat span { color: #9fb8c9; font-size: 11px; }
            .shop-stat strong { color: var(--stat-color); font-size: 14px; overflow-wrap: anywhere; }
            .shop-details-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; margin: 12px 0 0; }
            .shop-info { min-width: 0; padding: 7px 9px; border-radius: 9px; background: #ffffff0a; }
            .shop-info.wide { grid-column: 1 / -1; }
            .shop-info dt { color: #9fb8c9; font-size: 11px; }
            .shop-info dd { margin: 2px 0 0; font-weight: 700; overflow-wrap: anywhere; }
            .shop-info dd small { display: block; margin-top: 3px; color: #c3d6e3; font-weight: 400; line-height: 1.35; }
            .shop-details-layer[data-mode="hover"] { pointer-events: none; }
            .shop-details-layer[data-mode="hover"] .shop-details-backdrop,
            .shop-details-layer[data-mode="hover"] .shop-details-close { display: none; }
            .shop-details-layer[data-mode="hover"] .shop-details-panel { position: fixed; width: 300px; max-height: calc(100vh - 16px); animation: none; }
            @media (max-width: 480px) {
                .shop-details-layer[data-mode="sheet"] { align-items: flex-end; padding: 0; }
                .shop-details-layer[data-mode="sheet"] .shop-details-panel { width: 100%; max-height: 88vh; max-height: 88dvh; border-radius: 16px 16px 0 0; }
            }
            @keyframes shop-details-in { from { opacity: 0; transform: translateY(8px); } }
            .shop-pager { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 12px; padding: 12px; border-top: 1px solid #26c6da44; }
            .shop-confirm { position: absolute; inset: 0; z-index: 2; display: flex; align-items: center; justify-content: center; padding: 18px; background: #040b15cc; }
            .shop-confirm[hidden] { display: none; }
            .shop-confirm-card { width: min(390px,100%); padding: 20px; border: 1px solid #55e3f2; border-radius: 10px; background: #142941; box-shadow: 0 10px 40px #000b; }
            .shop-confirm-card h3 { margin: 0 0 12px; color: #77eaff; }
            .shop-confirm-card p { color: #d6e8f4; line-height: 1.5; }
            .shop-confirm-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px; }
            .fashion-preview { display: flex; align-items: center; gap: 16px; margin: 0 16px 14px; padding: 14px; border: 1px solid #26c6da44; border-radius: 11px; background: linear-gradient(110deg,#10243c,#15354e); }
            .fashion-preview img { width: 90px; height: 90px; object-fit: contain; image-rendering: pixelated; }
            .fashion-grid { display: grid; grid-template-columns: repeat(auto-fill,minmax(165px,1fr)); gap: 12px; padding: 4px 16px 16px; }
            .fashion-card { position: relative; display: flex; min-width: 0; flex-direction: column; gap: 8px; padding: 10px; border: 1px solid #355a77; border-top: 2px solid #d779e6; border-radius: 11px; background: linear-gradient(150deg,#172e49,#14213a); color: #effaff; text-align: left; }
            .fashion-card:nth-child(3n + 2) { border-top-color: #32d1d2; }
            .fashion-card:nth-child(3n) { border-top-color: #ffbd4b; }
            .fashion-card.active { border-color: #71f0bd; border-top-color: #71f0bd; background: linear-gradient(145deg,#10352f,#172d47 72%); }
            .fashion-card-art { display: grid; place-items: center; height: 120px; overflow: hidden; border-radius: 8px; background: radial-gradient(ellipse at center,#28425a,#0c1929 76%); }
            .fashion-card-art img { max-width: 100%; max-height: 110px; object-fit: contain; image-rendering: pixelated; }
            .fashion-card-copy { display: grid; gap: 5px; }
            .fashion-card-copy strong { color: #effaff; font-size: 13px; overflow-wrap: anywhere; }
            .fashion-card-copy small { color: #b6cad8; line-height: 1.4; }
            .fashion-card-actions { display: flex; gap: 6px; margin-top: auto; }
            .fashion-card-actions .favorite-action { min-width: 40px; padding: 6px 9px; }
            .fashion-card-art img { max-width: 100%; max-height: 110px; object-fit: contain; image-rendering: pixelated; }
            .party-slots { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 12px; margin-top: 12px; }
            .party-slot-card { display: flex; min-width: 0; min-height: 240px; flex-direction: column; align-items: center; gap: 10px; padding: 14px 10px; border: 1px solid #355a77; border-top: 2px solid #27c9dc; border-radius: 12px; background: linear-gradient(150deg,#172e49,#101c32); text-align: center; box-shadow: 0 6px 18px #020a1c66; }
            .party-slot-card:nth-child(2) { border-top-color: #f5bd4b; }
            .party-slot-card:nth-child(3) { border-top-color: #ba7bea; }
            .party-slot-card.leader { border-color: #c99c42; box-shadow: inset 0 0 0 1px #c99c4233; }
            .party-slot-art { display: grid; place-items: center; width: 100%; height: 110px; border-radius: 9px; background: radial-gradient(ellipse at center,#28425a,#0c1929 76%); }
            .party-slot-art img { max-width: 100%; max-height: 104px; object-fit: contain; image-rendering: pixelated; }
            .party-slot-name { min-height: 36px; display: grid; align-content: center; color: #effaff; font-weight: 700; overflow-wrap: anywhere; }
            .party-slot-label { color: #9bbbd0; font-size: 10px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
            .party-slot-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-top: auto; }
            .party-option-list { display: grid; grid-template-columns: repeat(auto-fill,minmax(220px,1fr)); gap: 9px; max-height: 65vh; overflow: auto; padding: 2px; }
            .party-option { display: grid; grid-template-columns: minmax(0,1fr) auto; align-items: center; gap: 6px 10px; min-height: 76px; padding: 11px 12px; border: 1px solid #355a77; border-left: 2px solid #27c9dc; border-radius: 10px; background: linear-gradient(145deg,#172e49,#14213a); color: #effaff; font: 14px Arial,sans-serif; text-align: left; }
            .party-option:hover:not(:disabled) { border-color: #55e3f2; background: #193751; }
            .party-option-name { min-width: 0; grid-column: 1 / -1; overflow: hidden; color: #effaff; font-size: 13px; font-weight: 700; text-overflow: ellipsis; white-space: nowrap; }
            .party-option-power { color: #ffd166; font-size: 16px; font-weight: 800; font-variant-numeric: tabular-nums; }
            .party-option-tier { justify-self: end; padding: 3px 8px; border: 1px solid currentColor; border-radius: 999px; font-size: 10px; font-weight: 800; letter-spacing: .06em; }
            .party-option-tier.tier-e { border-color: #8d969e; background: #555d65; color: #e3e7ea; }
            .party-option-tier.tier-d { border-color: #718da3; background: #30475a; color: #c3d6e5; }
            .party-option-tier.tier-c { border-color: #77828c; background: #343c45; color: #cbd2d8; }
            .party-option-tier.tier-b { border-color: #d97725; background: #653513; color: #ffad5c; }
            .party-option-tier.tier-a { border-color: #e2b63f; background: #5a4712; color: #ffe16b; }
            .party-option-tier.tier-s { border-color: #3999e6; background: #123d66; color: #78c5ff; }
            .party-option-tier.tier-ss { border-color: #e64e5f; background: #5f1c2b; color: #ff8b98; }
            .party-option-tier.tier-sss { border-color: #a76bea; background: #3e215f; color: #d2a4ff; }
            .party-option-tier.tier-unknown { border-color: #52687b; background: #23384d; color: #9bbbd0; }
            .party-window { width: min(1080px,96vw); }
            .party-modal-tools { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0; }
            .party-modal-tools input, .party-modal-tools select { min-width: 160px; flex: 1; padding: 10px; border: 1px solid #3b5b75; border-radius: 7px; background: #0b1728; color: #eaf5ff; }
            .party-tabs { display: flex; gap: 7px; }
            .party-tabs button { flex: 1; }
            .party-warning { margin: 10px 0; padding: 12px; border: 1px solid #e4a84e66; border-radius: 8px; background: #503b2155; color: #ffd477; }
            .bag-toolbar, .mail-toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 12px; }
            .bag-toolbar input, .bag-toolbar select, .mail-toolbar input, .mail-compose input, .mail-compose textarea, .mail-reply textarea, .bag-use-controls input, .bag-use-controls select { min-width: 0; flex: 1 1 180px; padding: 10px 12px; border: 1px solid #3b5b75; border-radius: 9px; background: #0b1728; color: #effaff; font: 14px Arial,sans-serif; }
            .bag-status, .mail-status { min-height: 24px; margin: 7px 0 11px; color: #a9c8d8; font-size: 12px; line-height: 1.5; }
            .bag-categories { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 12px; }
            .bag-category { min-height: 36px; padding: 7px 10px; border-color: #3b5b75; background: #172a43; color: #b9d8e8; box-shadow: none; }
            .bag-category[aria-pressed="true"] { border-color: #ffe083; background: linear-gradient(135deg,#604817,#47333d); color: #ffe083; }
            .bag-items { display: grid; grid-template-columns: repeat(5,minmax(0,1fr)); align-items: stretch; gap: 10px; }
            .mail-list { display: grid; gap: 9px; }
            .bag-item { position: relative; display: flex; min-width: 0; min-height: 184px; flex-direction: column; align-items: stretch; gap: 8px; padding: 10px; border: 1px solid #355a77; border-left: 3px solid #25c8d7; border-radius: 11px; background: linear-gradient(145deg,#172e49,#101d32); box-shadow: 0 5px 14px #020a1c55; }
            .bag-item:nth-child(3n + 2) { border-left-color: #f2b84b; }
            .bag-item:nth-child(3n) { border-left-color: #bc79ec; }
            .bag-item-select { position: absolute; top: 8px; left: 8px; z-index: 1; display: grid; place-items: center; width: 40px; min-height: 40px; cursor: pointer; }
            .bag-item-select input { width: 18px; height: 18px; accent-color: #ef6d81; }
            .bag-item > img, .bag-item-image { display: grid; place-items: center; align-self: center; width: 56px; height: 56px; margin: 2px 0; object-fit: contain; }
            .bag-item-copy { display: grid; align-content: start; gap: 5px; min-width: 0; }
            .bag-item-copy strong { display: -webkit-box; min-height: 2.6em; overflow: hidden; color: #effaff; font-size: 12px; line-height: 1.3; overflow-wrap: anywhere; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
            .bag-item-copy small { color: #9bbbd0; font-size: 11px; }
            .bag-item-equipped { display: inline-flex; align-items: center; gap: 4px; justify-self: start; color: #71dce8; font-size: 11px; }
            .bag-item-actions { display: grid; grid-template-columns: 40px minmax(0,1fr); gap: 6px; margin-top: auto; }
            .bag-item-actions button { min-width: 0; min-height: 40px; padding: 6px; font-size: 11px; }
            .bag-detail-overlay { position: fixed; inset: 0; z-index: 4; display: grid; place-items: center; padding: 16px; background: #040b15cc; }
            .bag-detail { display: grid; gap: 10px; box-sizing: border-box; width: min(520px,100%); max-height: calc(100vh - 32px); max-height: calc(100dvh - 32px); overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; padding: 16px; border: 1px solid #55e3f2; border-radius: 11px; background: linear-gradient(135deg,#10243a,#142b45); color: #d7eaf6; box-shadow: 0 18px 50px #000b; }
            .bag-detail-head { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
            .bag-detail-head button { min-width: 44px; min-height: 44px; }
            .bag-detail-title { display: grid; min-width: 0; gap: 3px; }
            .bag-detail-title small { color: #71dce8; font-size: 10px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
            .bag-detail-title strong { color: #effaff; font-size: 15px; overflow-wrap: anywhere; }
            .bag-detail-summary { display: grid; grid-template-columns: 76px minmax(0,1fr); align-items: center; gap: 12px; padding: 10px; border: 1px solid #355a77; border-radius: 9px; background: #0b1728; }
            .bag-detail-image { display: grid; place-items: center; width: 72px; height: 72px; border-radius: 8px; background: radial-gradient(ellipse at center,#28425a,#0c1929 76%); }
            .bag-detail-image img { max-width: 64px; max-height: 64px; object-fit: contain; }
            .bag-detail-copy { display: grid; min-width: 0; gap: 6px; }
            .bag-detail-quantity { color: #71f0bd; font-size: 12px; font-weight: 700; }
            .bag-detail-description { max-height: 96px; overflow: auto; margin: 0; color: #d7eaf6; font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
            .bag-use-controls { display: flex; flex-wrap: wrap; align-items: end; gap: 8px; }
            .bag-use-controls label, .mail-compose label { display: grid; flex: 1 1 160px; gap: 6px; color: #b9d8e8; font-size: 12px; font-weight: 700; }
            .bag-equip-slots { display: flex; flex-wrap: wrap; gap: 8px; }
            .bag-equip-slot { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 5px; min-width: 90px; min-height: 44px; padding: 6px; border: 1px solid #3b5b75; border-radius: 9px; background: #0b1728; cursor: pointer; }
            .bag-equip-slot img { grid-column: 1 / -1; justify-self: center; max-width: 56px; height: 56px; object-fit: contain; }
            .bag-equip-slot:focus-within { outline: 2px solid #71dce8; outline-offset: 2px; }
            .bag-target-heading { color: #b9d8e8; font-size: 12px; font-weight: 700; }
            .bag-target-copy { display: grid; gap: 2px; min-width: 0; overflow-wrap: anywhere; }
            .bag-target-copy small { color: #9bbbd0; font-size: 11px; }
            .bag-target-placeholder { grid-column: 1 / -1; display: grid; place-items: center; height: 56px; color: #9bbbd0; font-size: 24px; }
            .bag-confirm { position: fixed; inset: 0; z-index: 3; display: grid; place-items: center; padding: 16px; background: #040b15cc; }
            .bag-confirm-card { width: min(390px,100%); padding: 18px; border: 1px solid #ff91a3; border-radius: 12px; background: #142941; box-shadow: 0 10px 40px #000b; }
            .bag-confirm-card p { color: #c4d9ee; line-height: 1.5; }
            .bag-confirm-card > div { display: flex; justify-content: flex-end; gap: 8px; }
            .mail-compose { display: grid; gap: 12px; max-width: 780px; margin: 0 auto; padding: 14px; border: 1px solid #355a77; border-radius: 12px; background: linear-gradient(145deg,#142b45,#182540); }
            .mail-compose textarea { min-height: 180px; resize: vertical; line-height: 1.5; }
            .mail-compose button { justify-self: end; min-width: 160px; }
            .mail-entry { display: grid; grid-template-columns: minmax(0,1fr) auto; align-items: center; gap: 12px; padding: 13px; border: 1px solid #355a77; border-left: 3px solid #32d1d2; border-radius: 11px; background: linear-gradient(125deg,#142b45,#182540); color: #dcecf6; }
            .mail-entry-main { display: grid; min-width: 0; gap: 6px; }
            .mail-entry-meta, .mail-message-meta { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 12px; }
            .mail-entry-meta strong, .mail-message-meta strong { color: #ffe083; font-size: 13px; overflow-wrap: anywhere; }
            .mail-entry-meta time, .mail-message-meta time { color: #9bbbd0; font-size: 11px; }
            .mail-entry-preview { display: -webkit-box; margin: 0; overflow: hidden; color: #dcecf6; font-size: 12px; line-height: 1.45; overflow-wrap: anywhere; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
            .mail-entry > button { min-width: 112px; white-space: nowrap; }
            .mail-reading { display: grid; gap: 12px; padding: 14px; border: 1px solid #355a77; border-radius: 12px; background: linear-gradient(145deg,#142b45,#182540); }
            .mail-reading-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px 12px; padding-bottom: 10px; border-bottom: 1px solid #3b5b75; }
            .mail-reading-head strong { color: #ffe083; font-size: 16px; }
            .mail-reading-head small { color: #9bbbd0; font-size: 11px; }
            .mail-thread { display: grid; gap: 9px; }
            .mail-message { padding: 12px; border: 1px solid #355a77; border-left: 3px solid #32d1d2; border-radius: 10px; background: #0e1e32; }
            .mail-message:nth-child(even) { border-left-color: #bc79ec; background: #17243b; }
            .mail-message-meta { justify-content: space-between; margin-bottom: 8px; }
            .mail-person { display: flex; flex-wrap: wrap; min-width: 0; align-items: center; gap: 8px; }
            .mail-avatar { position: relative; display: grid; flex: 0 0 32px; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg,#32d1d2,#bc79ec); color: #0b1728; font-size: 13px; font-weight: 800; }
            .mail-avatar img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; }
            .mail-avatar-dot { position: absolute; right: -1px; bottom: -1px; width: 10px; height: 10px; border: 2px solid #142b45; border-radius: 50%; background: #4ade80; }
            .mail-entry.is-unread { border-left-color: #ffe083; background: linear-gradient(125deg,#1d3558,#22305a); box-shadow: 0 0 0 1px rgba(255,224,131,.18); }
            .mail-entry.is-unread .mail-entry-meta strong { color: #fff; }
            .mail-badge { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 999px; background: #ffe083; color: #1a1400; font-size: 11px; font-weight: 800; white-space: nowrap; }
            .mail-message-body { color: #eaf5ff; line-height: 1.6; white-space: pre-wrap; overflow-wrap: anywhere; }
            .mail-reply { display: grid; gap: 9px; padding: 12px; border: 1px solid #3b5b75; border-radius: 10px; background: #0d1d31; }
            .mail-reply > label { color: #ffe083; font-size: 12px; font-weight: 700; }
            .mail-reply textarea { display: block; width: 100%; min-height: 96px; margin-top: 6px; resize: vertical; line-height: 1.5; }
            .mail-stickers { display: flex; gap: 6px; overflow-x: auto; padding: 2px 1px 5px; -webkit-overflow-scrolling: touch; }
            .mail-sticker { display: grid; flex: 0 0 44px; place-items: center; width: 44px; min-height: 44px; padding: 4px; border-color: #3b5b75; background: #172a43; }
            .mail-sticker img { width: 32px; height: 32px; object-fit: contain; }
            .mail-reply button[type="submit"] { justify-self: end; min-width: 150px; }
            .mail-divider { display: flex; align-items: center; gap: 10px; margin: 4px 0; color: #ffe083; font-size: 11px; font-weight: 800; letter-spacing: .04em; text-transform: uppercase; }
            .mail-divider::before, .mail-divider::after { content: ""; flex: 1; height: 1px; background: #ffe08366; }
            .mail-message.is-unread { border-left-color: #ffe083; background: #1a2a48; }
            .mail-notice strong { display: block; color: #ffe083; font-size: 13px; overflow-wrap: anywhere; }
            .mail-amount { display: inline-flex; align-items: center; gap: 6px; margin: 6px 0 2px; padding: 3px 10px; border-radius: 999px; background: #1f3d2c; color: #4ade80; font-size: 12px; font-weight: 800; }
            .mail-amount img { width: 18px; height: 16px; }
            .mail-log { display: grid; gap: 10px; }
            .mail-chips { display: flex; flex-wrap: wrap; gap: 6px; }
            .mail-chip { display: inline-flex; align-items: center; gap: 5px; padding: 4px 8px; border: 1px solid #3b5b75; border-radius: 8px; background: #172a43; color: #dcecf6; font-size: 12px; }
            .mail-chip img { width: 20px; height: 20px; object-fit: contain; }
            .mail-chip b { color: #ffe083; }
            .mail-log-details summary { padding: 6px 0; color: #32d1d2; font-size: 12px; font-weight: 700; cursor: pointer; }
            .mail-log-details ol { display: grid; gap: 4px; max-height: 260px; margin: 6px 0 0; padding: 0 0 0 28px; overflow-y: auto; color: #dcecf6; font-size: 12px; }
            .modal-empty { grid-column: 1 / -1; padding: 36px 16px; border: 1px dashed #45647b; border-radius: 10px; color: #b2c9d7; text-align: center; }
            #toast { position: fixed; right: 18px; bottom: 72px; z-index: 2147483300; display: none; max-width: min(360px,calc(100vw - 36px)); padding: 11px 14px; border: 1px solid #37bfd0; border-radius: 10px; background: #132d45; color: white; font: 12px Arial,sans-serif; box-shadow: 0 8px 24px #00172966; }
            #toast.open { display: block; }
            @media (max-width: 900px) { .shop-grid { grid-template-columns: repeat(4,minmax(0,1fr)); } .bag-items { grid-template-columns: repeat(4,minmax(0,1fr)); } }
            @media (max-width: 760px) { .shop-grid { grid-template-columns: repeat(3,minmax(0,1fr)); } .bag-items { grid-template-columns: repeat(3,minmax(0,1fr)); } }
            @media (max-width: 600px) {
                #panel, #panel.expanded { width: calc(var(--qol-viewport-width,100vw) - 16px); height: calc(var(--qol-viewport-height,100vh) - 16px); max-height: calc(var(--qol-viewport-height,100vh) - 16px); border-radius: 14px; }
                button { min-height: 44px; }
                .stage-card { grid-template-columns: 1fr; }
                .stage-actions { justify-content: space-between; }
                .stage-actions button { min-height: 44px; }
                #feature-modal { padding: max(8px,env(safe-area-inset-top)) max(8px,env(safe-area-inset-right)) max(8px,env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left)); }
                .feature-window { width: 100%; height: calc(var(--qol-viewport-height,100vh) - 16px); max-height: calc(var(--qol-viewport-height,100vh) - 16px); border-radius: 12px; }
                .feature-modal-body { padding: 10px; }
                .feature-modal-head { min-height: 56px; padding: 8px 10px; }
                .feature-modal-head button { min-width: 72px; min-height: 44px; }
                .shop-grid { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; padding: 4px 10px 10px; }
                .shop-card { padding: 8px; }
                .shop-card > img { height: 82px; }
                .fashion-grid { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; }
                .fashion-card-art { height: 88px; }
                .party-option-list { grid-template-columns: 1fr; }
                .bag-items { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; }
                .bag-item { min-height: 176px; padding: 8px; }
                .bag-item > img, .bag-item-image { width: 48px; height: 48px; }
                .bag-item-actions button { min-height: 44px; }
                .bag-toolbar > button, .mail-toolbar > button { flex: 1 1 120px; min-height: 44px; }
                .bag-toolbar input, .bag-toolbar select, .mail-toolbar input, .mail-compose input, .mail-compose textarea, .mail-reply textarea, .bag-use-controls input, .bag-use-controls select { flex-basis: 100%; min-height: 44px; font-size: 16px; }
                .bag-category { min-height: 44px; }
                .bag-use-controls > button { width: 100%; min-height: 44px; }
                .mail-entry { grid-template-columns: 1fr; }
                .mail-entry > button { width: 100%; }
                .mail-compose { padding: 10px; }
                .mail-compose button { width: 100%; }
                .mail-reply button[type="submit"] { width: 100%; min-height: 44px; }
                .bag-confirm-card > div { flex-wrap: wrap; }
                .bag-confirm-card button { flex: 1; min-height: 44px; }
                .party-slots { grid-template-columns: 1fr; }
                .party-slot-card { min-height: 0; display: grid; grid-template-columns: 70px minmax(0,1fr); justify-items: start; text-align: left; }
                .party-slot-art { grid-row: span 2; width: 64px; height: 64px; }
                .party-slot-art img { max-height: 60px; }
                .party-slot-actions { grid-column: 2; justify-content: start; }
                .shop-tabs { position: sticky; top: -10px; z-index: 1; padding: 8px 10px 0; background: #121e33; }
                .shop-tabs button { flex: 1; min-height: 44px; }
                .shop-tools { gap: 7px; padding: 10px; }
                .shop-tools input, .shop-tools select, .party-modal-tools .search, .party-modal-tools select,
                .search, .feature-tools input, .feature-tools select { min-height: 44px; font-size: 16px; }
                .shop-ratings button, .fashion-card-actions button, .party-slot-actions button { min-height: 44px; }
                .shop-confirm { position: fixed; }
                .shop-confirm-card { max-height: 100%; overflow: auto; padding: 16px; }
                .shop-confirm-actions { flex-wrap: wrap; }
                .shop-confirm-actions button { flex: 1; min-height: 44px; }
                .shop-pager { gap: 8px; padding: 10px 4px; }
                .shop-pager button { min-height: 44px; }
                .header { min-height: 52px; padding: 6px 8px 6px 12px; }
                .header button { width: 44px; height: 44px; padding: 0; font-size: 20px; }
                .header .patch-notes-btn { width: auto; min-width: 44px; height: 44px; padding: 0 8px; font-size: 11px; }
                .header strong { min-width: 0; font-size: 12px; }
                .update-notice { width: auto; min-width: 0; max-width: 145px; min-height: 44px; flex: 0 1 auto; gap: 3px; padding: 6px 8px; font-size: 10px; }
                .update-badge { position: static; flex: 0 0 auto; margin-left: 2px; padding: 2px 4px; font-size: 8px; }
                .home-link { min-height: 100px; padding: 10px; }
                .config-row { align-items: flex-start; }
                .switch { min-height: 44px; }
                .farm-form select { font-size: 16px; }
                .farm-actions { flex-direction: column; }
                .farm-actions button { width: 100%; flex-basis: auto; }
                .mt-config-card, .mt-match-card { grid-template-columns: 1fr; }
                .mt-match-card > button { width: 100%; }
                .mt-card-actions { justify-content: stretch; }
                .mt-card-actions button { flex: 1 1 120px; }
                .mt-form input:not([type="checkbox"]), .mt-form select { font-size: 16px; }
                #toast { right: max(12px,env(safe-area-inset-right)); bottom: max(72px,calc(env(safe-area-inset-bottom) + 60px)); max-width: calc(100vw - 24px); }
            }
            @media (max-width: 360px) {
                .shop-grid, .fashion-grid { grid-template-columns: 1fr; }
                .home-grid { gap: 7px; }
                .home-link { min-height: 108px; padding: 9px; }
                .home-link strong { font-size: 11px; }
                .home-link small { font-size: 9px; }
                .toolbar-actions { width: 100%; justify-content: stretch; }
                .toolbar-actions button { flex: 1; }
                .config-row { flex-direction: column; }
                .config-row > button, .sync-tools { width: 100%; }
                .sync-tools button { flex: 1; min-height: 44px; }
                .shop-tools button { min-height: 44px; }
            }
            @media (hover: none) {
                button:hover:not(:disabled) { transform: none; filter: none; }
            }
        </style>
        <button id="launcher" type="button" aria-expanded="false">✦ QOL - Digipets</button>
        <section id="panel" role="dialog" aria-label="QOL - Digipets">
            <header class="header"><strong>✦ QOL - Digipets</strong><button type="button" class="patch-notes-btn" data-action="patch-notes" aria-label="Ver patch notes">Patch notes</button><a id="update-notice" class="update-notice" href="${REPOSITORY_URL}" target="_blank" rel="noopener noreferrer" aria-label="Nova versão disponível. Abrir repositório no GitHub." title="Nova versão disponível — abrir repositório no GitHub" hidden><span class="update-icon" aria-hidden="true">⬆</span><span class="update-label">Atualização</span><span class="update-badge">NOVA</span></a><button type="button" class="gray" data-action="close" aria-label="Fechar">×</button></header>
            <main class="content" id="content"></main>
            <footer class="panel-footer"><strong>Criado por Kizano</strong><small>Para mais dicas, contacte-me pelo jogo: Kizano (ID #4019)</small></footer>
        </section>
        <div id="feature-modal" role="dialog" aria-modal="true" aria-labelledby="feature-modal-title">
            <section class="feature-window">
                <header class="feature-modal-head"><strong id="feature-modal-title"></strong><button class="gray" type="button" data-action="modal-close">Fechar</button></header>
                <main class="feature-modal-body" id="feature-modal-content"></main>
            </section>
        </div>
        <div id="shop-details-layer" class="shop-details-layer" data-mode="sheet" hidden>
            <div class="shop-details-backdrop" data-action="shop-details-close"></div>
            <section id="shop-details-panel" class="shop-details-panel" role="dialog" aria-label="Detalhes do Digimon"></section>
        </div>
        <input id="sync-file" class="sync-upload-input" type="file" accept=".json,application/json">
        <div id="toast" role="status" aria-live="polite"></div>
    `;

    const launcher = shadow.querySelector("#launcher");
    const panel = shadow.querySelector("#panel");
    const content = shadow.querySelector("#content");
    const featureModal = shadow.querySelector("#feature-modal");
    const modalContent = shadow.querySelector("#feature-modal-content");
    const modalTitle = shadow.querySelector("#feature-modal-title");
    const shopDetailsLayer = shadow.querySelector("#shop-details-layer");
    const shopDetailsPanel = shadow.querySelector("#shop-details-panel");
    const hoverDetailsQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    let shopDetailsId = "";
    let shopDetailsTrigger = null;
    const toast = shadow.querySelector("#toast");
    const updateNotice = shadow.querySelector("#update-notice");

    function escapeHtml(value) {
        return String(value ?? "").replace(/[&<>"']/g, (character) => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        })[character]);
    }

    function showToast(message) {
        toast.textContent = String(message);
        toast.classList.add("open");
        clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => toast.classList.remove("open"), 3500);
    }

    function compareVersions(left, right) {
        const parse = (value) => /^\d+(?:\.\d+)*$/.test(String(value))
            ? String(value).split(".").map(Number)
            : null;
        const first = parse(left);
        const second = parse(right);
        if (!first || !second) return null;
        const length = Math.max(first.length, second.length);
        for (let index = 0; index < length; index += 1) {
            const difference = (first[index] || 0) - (second[index] || 0);
            if (difference) return Math.sign(difference);
        }
        return 0;
    }

    function setUpdateNotice(version) {
        const hasUpdate = Boolean(version);
        updateNotice.hidden = !hasUpdate;
        if (hasUpdate) {
            updateNotice.querySelector(".update-label").textContent = `Nova versão ${version}`;
            updateNotice.title = `Versão ${version} disponível — abrir repositório no GitHub`;
            updateNotice.setAttribute("aria-label", `Versão ${version} disponível. Abrir repositório no GitHub.`);
        }
    }

    async function checkForUpdate(force = false) {
        if (updateCheckRunning || !store) return;
        updateCheckRunning = true;
        let cached = null;
        try {
            cached = store.get(UPDATE_CHECK_KEY);
        } catch (error) {
            console.warn("[QOL - Digipets] Não foi possível ler o cache da verificação de atualização.", error);
        }
        const cachedVersion = typeof cached?.version === "string" ? cached.version : "";
        if (compareVersions(cachedVersion, CURRENT_VERSION) === 1) {
            setUpdateNotice(cachedVersion);
        }
        const checkedAt = Number(cached?.checkedAt) || 0;
        const cacheAge = Date.now() - checkedAt;
        if (!force && checkedAt > 0 && cacheAge >= 0 && cacheAge < UPDATE_CHECK_INTERVAL) {
            updateCheckRunning = false;
            return;
        }

        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), UPDATE_CHECK_TIMEOUT);
        try {
            const response = await fetch(UPDATE_SOURCE_URL, {
                cache: "no-store",
                credentials: "omit",
                headers: { Accept: "text/plain" },
                signal: controller.signal
            });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const script = await response.text();
            const remoteVersion = script.match(/^\s*\/\/\s*@version\s+([0-9]+(?:\.[0-9]+)*)\s*$/m)?.[1];
            if (!remoteVersion) throw new Error("Não foi possível ler a versão publicada.");
            const comparison = compareVersions(remoteVersion, CURRENT_VERSION);
            if (comparison === null) throw new Error(`Versão remota inválida: ${remoteVersion}`);
            setUpdateNotice(comparison > 0 ? remoteVersion : "");
            const nextCache = { checkedAt: Date.now(), version: remoteVersion };
            store.set(UPDATE_CHECK_KEY, nextCache);
            const savedCache = store.get(UPDATE_CHECK_KEY);
            if (Number(savedCache?.checkedAt) !== nextCache.checkedAt
                || savedCache?.version !== nextCache.version) {
                throw new Error("O cache da verificação não foi persistido.");
            }
        } catch (error) {
            console.warn("[QOL - Digipets] Não foi possível verificar se há atualização.", error);
        } finally {
            clearTimeout(timeout);
            updateCheckRunning = false;
        }
    }

    function formatRemaining(seconds) {
        if (!Number.isFinite(seconds) || seconds <= 0) return "Disponível";
        const total = Math.ceil(seconds);
        const hours = Math.floor(total / 3600);
        const minutes = Math.floor((total % 3600) / 60);
        const remainder = total % 60;
        return hours
            ? `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`
            : `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
    }

    function cooldownSeconds(text) {
        const value = String(text || "").replace(/\s+/g, " ").trim();
        const match = value.match(/\b(\d{1,2}):(\d{2})(?::(\d{2}))?\b/);
        if (!match) return null;
        return match[3] === undefined
            ? Number(match[1]) * 60 + Number(match[2])
            : Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]);
    }

    function isSafeSyncPage() {
        return !["/batalha", "/premio_online", "/icelabyrinths", "/gearsavannah"].includes(location.pathname);
    }

    const EXCLUDED_DROP_PATTERN = /\b(?:Golden|Silver) Token\b/i;

    function readStageDrops(tab) {
        const elements = Array.from(tab.querySelectorAll(".dp-loot-item .dp-loot-name"));
        if (!elements.length) return null;
        return elements
            .map((element) => {
                const text = (element.textContent || "").replace(/\s+/g, " ").trim();
                const match = text.match(/^(\d+)\s+(.+)$/);
                return match ? { count: Number(match[1]), name: match[2] } : { count: 1, name: text };
            })
            .filter((drop) => drop.name && !EXCLUDED_DROP_PATTERN.test(drop.name));
    }

    function formatStageDrops(record) {
        if (!record || !Array.isArray(record.drops)) return "Drops n/d · use Sync mapas";
        if (!record.drops.length) return "Nenhum drop além de tokens";
        return record.drops.map((drop) => `${drop.count}× ${drop.name}`).join(" · ");
    }

    function readEpisodePage(html, episode) {
        const parsed = new DOMParser().parseFromString(String(html || ""), "text/html");
        const scripts = Array.from(parsed.scripts, (script) => script.textContent || "").join("\n");
        const secondsByStage = new Map();
        for (const match of scripts.matchAll(/\btempo(\d+)\s*=\s*(\d+)\s*;/g)) {
            const stage = String(match[1]);
            secondsByStage.set(stage, Math.max(secondsByStage.get(stage) || 0, Number(match[2])));
        }
        const tabs = Array.from(parsed.querySelectorAll('div[id^="tabs-"]'))
            .filter((element) => /^tabs-\d+$/.test(element.id));
        const stages = [];
        for (let index = 0; index < tabs.length; index += 1) {
            const tab = tabs[index];
            const tabNumber = tab.id.slice("tabs-".length);
            const anchors = Array.from(tab.querySelectorAll("a[href]"));
            const startLink = anchors.find((anchor) => /\/batalha\?estagio=\d+/.test(anchor.getAttribute("href") || ""));
            const linkMatch = startLink?.getAttribute("href")?.match(/[?&]estagio=(\d+)/);
            const counter = Array.from(tab.querySelectorAll("[id^='contador']"))
                .find((element) => /^contador\d+$/.test(element.id));
            const counterMatch = counter?.id.match(/^contador(\d+)$/);
            const stage = linkMatch?.[1] || counterMatch?.[1] || "";
            if (!stage) continue;

            const slots = [];
            for (let slot = 1; slot <= 3; slot += 1) {
                const digimon = tab.querySelector(`#BatalhaDigimau${tabNumber}${slot}`);
                const title = digimon?.getAttribute("title") || "";
                const nameMatch = title.match(/^(.*?)\s*\(Level\s*(\d+)\)\s*$/i);
                if (!nameMatch) continue;
                const image = digimon.querySelector("img[src]")?.getAttribute("src") || "";
                let imageUrl = "";
                if (image) {
                    try {
                        const parsedUrl = new URL(image, location.origin);
                        if (parsedUrl.origin === location.origin) imageUrl = parsedUrl.href;
                    } catch (error) {
                        console.warn("[QOL - Digipets] Imagem de Digimon inválida no estágio.", error);
                    }
                }
                slots.push({ slot, name: nameMatch[1].trim(), level: Number(nameMatch[2]), imageUrl });
            }
            const principal = slots.find((item) => item.slot === 2 && slots.length >= 3)
                || [...slots].sort((left, right) => right.level - left.level || left.slot - right.slot)[0];
            const bpText = tab.querySelector(`#EstagioDigimonBPowerValor${tabNumber}`)?.textContent || "";
            const bp = Number(bpText.replace(/[^\d]/g, "")) || 0;
            const drops = readStageDrops(tab);
            const scriptSeconds = secondsByStage.get(stage) || 0;
            const scriptHasTime = secondsByStage.has(stage);
            const textSeconds = cooldownSeconds(counter?.textContent);
            const remainingSeconds = scriptHasTime ? scriptSeconds : textSeconds;
            const remainingKnown = scriptHasTime || textSeconds !== null;
            const bossMarker = Boolean(tab.querySelector(`#Boss${tabNumber}`));
            const isBoss = bossMarker || index === tabs.length - 1;
            const available = Boolean(startLink)
                && !counter
                && (!remainingKnown || remainingSeconds <= 0);
            const blocked = !available && (Boolean(counter) || (remainingKnown && remainingSeconds > 0));
            stages.push({
                stage,
                episode: Number(episode),
                name: principal?.name || `Estágio ${stage}`,
                imageUrl: principal?.imageUrl || "",
                level: principal?.level || 0,
                bp,
                drops,
                isBoss,
                available,
                blocked,
                remainingKnown,
                remainingSeconds: available ? 0 : (remainingKnown ? remainingSeconds : null),
                expiresAt: available
                    ? 0
                    : (remainingKnown ? Date.now() + Math.max(0, remainingSeconds) * 1000 : 0),
                checkedAt: Date.now()
            });
        }
        return { episode: Number(episode), stages, checkedAt: Date.now() };
    }

    function applyEpisode(result) {
        if (!result || !Array.isArray(result.stages) || !result.stages.length) {
            throw new Error(`O episódio ${result?.episode || "?"} não retornou estágios reconhecíveis.`);
        }
        state.episodes[String(result.episode)] = {
            checkedAt: result.checkedAt,
            stages: result.stages.map((stage) => stage.stage)
        };
        for (const stage of result.stages) {
            state.stages[String(stage.stage)] = stage;
        }
        scheduleSave();
    }

    const DIGITAMA_STAGES = [
        { stage: "143", name: "Dorimon", bp: 175, imageUrl: "/recursos/img/digimons/Dorimon.gif" },
        { stage: "144", name: "Dorumon", bp: 468, imageUrl: "/recursos/img/digimons/Dorumon.gif" },
        { stage: "145", name: "Dorugamon", bp: 883, imageUrl: "/recursos/img/digimons/Dorugamon.gif" },
        { stage: "146", name: "DoruGreymon", bp: 1474, imageUrl: "/recursos/img/digimons/DoruGreymon.gif" },
        { stage: "381", name: "Dorugoramon", bp: 2184, imageUrl: "/recursos/img/digimons/Dorugoramon.gif" }
    ];

    function toggleSavedArray(key, value) {
        const supported = ["favoriteBosses", "ignoredBosses", "bossAlerts", "favoriteFashions", "favoriteItems"];
        const validValue = key === "favoriteItems"
            ? normalizeFavoriteItemKeys([value]).length === 1
            : /^\d+$/.test(String(value));
        if (!supported.includes(key) || !validValue) return false;
        const normalized = String(value);
        state[key] = state[key].includes(normalized)
            ? state[key].filter((entry) => entry !== normalized)
            : [...state[key], normalized];
        const saved = saveState();
        render();
        return saved;
    }

    function stageReadiness(stageId) {
        const record = state.stages[String(stageId)];
        if (!record) return { fresh: false, ready: false, remaining: null };
        const fresh = Date.now() - Number(record.checkedAt || 0) <= STAGE_FRESH_MS;
        const expiry = Number(record.expiresAt) || 0;
        const remaining = record.available ? 0 : (expiry ? Math.max(0, Math.ceil((expiry - Date.now()) / 1000)) : null);
        const ready = fresh && (Boolean(record.available) || (record.remainingKnown && remaining === 0));
        return { fresh, ready, remaining, record };
    }

    function bossRushOrderAfter(currentStage) {
        const ordered = BOSS_CATALOG
            .filter((item) => !DIGITAMA_STAGE_IDS.has(item.stage))
            .sort((left, right) => left.order - right.order);
        const currentIndex = ordered.findIndex((item) => item.stage === String(currentStage));
        if (currentIndex < 0) return ordered;
        return [...ordered.slice(currentIndex + 1), ...ordered.slice(0, currentIndex)];
    }

    function getEpisodeForStage(stage) {
        const knownEpisode = Number(state.stages[String(stage)]?.episode);
        if (EPISODE_IDS.includes(knownEpisode)) return knownEpisode;
        const match = Object.entries(state.episodes)
            .find(([, entry]) => Array.isArray(entry?.stages) && entry.stages.map(String).includes(String(stage)));
        return match ? Number(match[0]) : 0;
    }

    function setBossRushAdvanceBusy(busy) {
        const panelButton = shadow.querySelector('[data-action="next-boss"]');
        if (panelButton) {
            panelButton.disabled = busy;
            panelButton.textContent = busy ? "Consultando cooldowns…" : "⚔️ Continuar Rush Boss";
        }
        const battleButton = document.getElementById(BATTLE_RUSH_BUTTON_ID);
        if (battleButton) {
            battleButton.disabled = busy;
            battleButton.textContent = busy ? "Consultando cooldowns…" : "⚔️ Continuar Rush Boss";
        }
    }

    function hasCachedBossCooldown(entry) {
        const episode = state.episodes[String(entry.episode)];
        const episodeCheckedAt = Number(episode?.checkedAt) || 0;
        if (!episodeCheckedAt
            || Date.now() - episodeCheckedAt < 0
            || Date.now() - episodeCheckedAt > STAGE_FRESH_MS) return false;
        return entry.bosses.every((item) => {
            const record = state.stages[item.stage];
            const checkedAt = Number(record?.checkedAt) || 0;
            return Number(record?.episode) === entry.episode
                && checkedAt > 0
                && Date.now() - checkedAt >= 0
                && Date.now() - checkedAt <= STAGE_FRESH_MS
                && record.remainingKnown
                && !record.available
                && Number(record.expiresAt) > Date.now();
        });
    }

    async function continueBossRush(currentStage = "") {
        if (bossRushAdvanceRunning) {
            showToast("A consulta do próximo boss já está em andamento.");
            return;
        }
        if (marketScanRunning) {
            showToast("Aguarde a verificação do Market Tracker terminar antes de continuar o Rush.");
            return;
        }
        if (syncRunning || digitamaSyncRunning || stageCooldownSyncRunning) {
            showToast("Aguarde a sincronização de cooldowns em andamento.");
            return;
        }
        const battleStage = location.pathname === "/batalha"
            ? new URLSearchParams(location.search).get("estagio") || ""
            : "";
        const originStage = String(currentStage || battleStage);
        const ordered = bossRushOrderAfter(originStage)
            .filter((item) => !state.ignoredBosses.includes(item.stage));
        const episodes = new Map();
        for (const item of ordered) {
            const episode = getEpisodeForStage(item.stage);
            if (!EPISODE_IDS.includes(episode)) continue;
            if (!episodes.has(episode)) episodes.set(episode, []);
            episodes.get(episode).push(item);
        }
        if (!episodes.size) {
            showToast("Não há bosses com episódios mapeados para continuar o Rush.");
            return;
        }

        bossRushAdvanceRunning = true;
        setBossRushAdvanceBusy(true);
        featureStatus = "Atualizando os cooldowns no jogo antes de escolher o próximo boss…";
        if (panel.classList.contains("open") && view === "bosses" && !modalView) render();

        const work = Array.from(episodes, ([episode, bosses]) => ({ episode, bosses }));
        let index = 0;
        let refreshedEpisodes = 0;
        let firstFailedEpisode = 0;
        const failures = [];
        const verifiedEpisodes = new Set();
        const verifiedStageIds = new Set();
        try {
            while (index < work.length && refreshedEpisodes < BOSS_RUSH_MAX_REFRESHES) {
                const batchStart = index;
                const batch = [];
                while (index < work.length
                    && batch.length < BOSS_RUSH_CONCURRENCY
                    && refreshedEpisodes + batch.length < BOSS_RUSH_MAX_REFRESHES) {
                    const candidate = work[index];
                    if (hasCachedBossCooldown(candidate)) {
                        verifiedEpisodes.add(candidate.episode);
                        candidate.bosses.forEach((item) => verifiedStageIds.add(item.stage));
                        index += 1;
                        continue;
                    }
                    batch.push(candidate);
                    index += 1;
                }
                if (!batch.length) continue;

                const requests = [];
                for (const candidate of batch) {
                    featureStatus = `Consultando cooldowns: episódio ${candidate.episode} (${refreshedEpisodes + 1}/${BOSS_RUSH_MAX_REFRESHES})…`;
                    if (panel.classList.contains("open") && view === "bosses" && !modalView) render();
                    await waitForSyncGap();
                    const controller = new AbortController();
                    const timeout = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT);
                    lastSyncRequestAt = Date.now();
                    refreshedEpisodes += 1;
                    requests.push((async () => {
                        try {
                            const result = await fetchEpisode(candidate.episode, controller.signal);
                            const returnedStages = new Set(result.stages.map((stage) => String(stage.stage)));
                            const matchedBosses = candidate.bosses.filter((item) => returnedStages.has(item.stage));
                            if (!matchedBosses.length) {
                                throw new Error(`O episódio ${candidate.episode} não retornou o estágio de boss esperado.`);
                            }
                            saveState();
                            return { candidate, result, matchedBosses };
                        } catch (error) {
                            const message = error?.name === "AbortError" ? "tempo esgotado" : (error?.message || "falha inesperada");
                            failures.push({ episode: candidate.episode, message });
                            console.error(`[QOL - Digipets] Não foi possível consultar o episódio ${candidate.episode} para o Boss Rush.`, error);
                            return { candidate, result: null, matchedBosses: [] };
                        } finally {
                            clearTimeout(timeout);
                        }
                    })());
                }

                const results = await Promise.all(requests);
                let failedAtIndex = -1;
                for (let resultIndex = 0; resultIndex < results.length; resultIndex += 1) {
                    const { candidate, result, matchedBosses } = results[resultIndex];
                    if (!result || !matchedBosses.length) {
                        failedAtIndex = batchStart + resultIndex;
                        firstFailedEpisode = candidate.episode;
                        break;
                    }
                    verifiedEpisodes.add(candidate.episode);
                    matchedBosses.forEach((item) => verifiedStageIds.add(item.stage));
                    const freshBossStages = result.stages.filter((stage) =>
                        matchedBosses.some((item) => item.stage === String(stage.stage))
                        && stage.available
                        && (!stage.remainingKnown || Number(stage.remainingSeconds) <= 0));
                    const nextReady = matchedBosses.find((item) =>
                        freshBossStages.some((stage) => String(stage.stage) === item.stage));
                    if (nextReady) {
                        saveState();
                        featureStatus = `${nextReady.name} está disponível. Abrindo o estágio ${nextReady.stage}…`;
                        window.location.href = `/batalha?estagio=${encodeURIComponent(nextReady.stage)}#DP`;
                        return;
                    }
                }
                if (failedAtIndex >= 0) {
                    index = failedAtIndex;
                    break;
                }
            }

            const nearestCooldown = ordered
                .map((item) => ({
                    item,
                    episode: getEpisodeForStage(item.stage),
                    readiness: stageReadiness(item.stage)
                }))
                .filter(({ item, episode }) =>
                    verifiedEpisodes.has(episode) && verifiedStageIds.has(item.stage))
                .filter(({ readiness }) => readiness.fresh && readiness.remaining > 0)
                .sort((left, right) => left.readiness.remaining - right.readiness.remaining)[0];
            const hasUnverifiedEpisodes = Boolean(firstFailedEpisode) || index < work.length;
            if (failures.length) {
                featureStatus = `Não foi possível confirmar a disponibilidade do episódio ${firstFailedEpisode || "consultado"}. Tente novamente; o Rush não abrirá um estágio sem confirmação atual.`;
            } else if (hasUnverifiedEpisodes) {
                featureStatus = `Cooldowns atualizados em ${refreshedEpisodes} episódio(s). Toque novamente em “Continuar Rush Boss” para verificar os próximos sem reutilizar dados antigos.`;
            } else if (nearestCooldown) {
                featureStatus = `Nenhum boss disponível. Mais próximo: ${nearestCooldown.item.name} · ${formatRemaining(nearestCooldown.readiness.remaining)}.`;
            } else {
                featureStatus = "Nenhum boss disponível foi encontrado nos episódios consultados.";
            }
            saveState();
            showToast(featureStatus);
        } finally {
            bossRushAdvanceRunning = false;
            setBossRushAdvanceBusy(false);
            if (panel.classList.contains("open") && view === "bosses" && !modalView) render();
        }
    }

    function isPageElementVisible(element) {
        if (!element) return false;
        const style = window.getComputedStyle(element);
        return style.display !== "none"
            && style.visibility !== "hidden"
            && element.getClientRects().length > 0;
    }

    function refreshBattleRushButton() {
        if (location.pathname !== "/batalha") return;
        const stage = new URLSearchParams(location.search).get("estagio") || "";
        const isBoss = !DIGITAMA_STAGE_IDS.has(stage)
            && BOSS_CATALOG.some((item) => item.stage === stage);
        const mobileViewport = window.matchMedia("(max-width: 600px)").matches;
        const existing = document.getElementById(BATTLE_RUSH_BUTTON_ID);
        if (!isBoss) {
            existing?.remove();
            return;
        }
        if (existing?.dataset.stage === stage && existing.isConnected) {
            const existingIsFixed = existing.style.position === "fixed";
            if (existingIsFixed === mobileViewport) return;
        }
        existing?.remove();

        const repeatButton = document.querySelector("#RepetirEstagio");
        const resultPanel = document.querySelector("#BatalhaResultado");
        const stageNavigation = document.querySelector("#BatalhaEstagios");
        const resultVisible = isPageElementVisible(repeatButton) && !repeatButton.disabled
            || isPageElementVisible(resultPanel);
        if (!resultVisible) return;
        const resultContainer = mobileViewport
            ? document.body
            : [stageNavigation, resultPanel, repeatButton?.parentElement]
                .find(isPageElementVisible) || document.body;
        if (!resultContainer) return;
        const button = document.createElement("button");
        button.id = BATTLE_RUSH_BUTTON_ID;
        button.dataset.stage = stage;
        button.type = "button";
        button.className = "btn btn-primary btn-flat";
        button.textContent = bossRushAdvanceRunning ? "Consultando cooldowns…" : "⚔️ Continuar Rush Boss";
        button.disabled = bossRushAdvanceRunning;
        Object.assign(button.style, {
            margin: mobileViewport ? "0" : "10px 0 10px 8px",
            padding: "11px 18px",
            border: "1px solid #ffe083",
            borderRadius: "10px",
            background: "linear-gradient(115deg,#ffdf71,#ff9947)",
            color: "#2b2045",
            font: "800 14px Arial,sans-serif",
            cursor: "pointer",
            boxShadow: "0 5px 16px #030a1c66,0 0 14px #ffbf4b44"
        });
        if (mobileViewport) {
            Object.assign(button.style, {
                position: "fixed",
                left: "50%",
                bottom: "max(76px, calc(env(safe-area-inset-bottom) + 76px))",
                zIndex: "2147483647",
                width: "min(92vw, 360px)",
                minHeight: "48px",
                transform: "translateX(-50%)",
                whiteSpace: "normal"
            });
        }
        button.addEventListener("mouseenter", () => { button.style.filter = "brightness(1.08)"; });
        button.addEventListener("mouseleave", () => { button.style.filter = ""; });
        button.addEventListener("click", () => continueBossRush(stage));
        resultContainer.appendChild(button);
    }

    function installBattleResultObserver() {
        if (location.pathname !== "/batalha" || !document.documentElement || battleResultObserver) return;
        refreshBattleRushButton();
        const Observer = window.MutationObserver;
        if (typeof Observer !== "function") {
            console.warn("[QOL - Digipets] MutationObserver indisponível; usando verificação periódica do resultado.");
        } else {
            const observer = new Observer(() => {
                if (battleResultCheckTimer) return;
                battleResultCheckTimer = window.setTimeout(() => {
                    battleResultCheckTimer = 0;
                    refreshBattleRushButton();
                }, 180);
            });
            const observerRoot = document.body || document.documentElement;
            try {
                observer.observe(observerRoot, {
                    childList: true,
                    subtree: true,
                    attributes: true,
                    attributeFilter: ["class", "style", "hidden", "disabled"]
                });
                battleResultObserver = observer;
            } catch (error) {
                observer.disconnect();
                console.error("[QOL - Digipets] Não foi possível observar o resultado da batalha; usando verificação periódica.", error);
            }
        }
        battleResultCheckInterval = window.setInterval(refreshBattleRushButton, 2000);
        window.addEventListener("pageshow", refreshBattleRushButton);
    }

    function checkBossAlerts() {
        const armed = new Set(state.bossAlerts);
        for (const stageId of [...alertNotified]) {
            if (!armed.has(stageId) || !stageReadiness(stageId).ready) alertNotified.delete(stageId);
        }
        for (const stageId of state.bossAlerts) {
            if (alertNotified.has(stageId) || !stageReadiness(stageId).ready) continue;
            alertNotified.add(stageId);
            const stage = state.stages[stageId];
            const message = `${stage?.name || "Boss"} (estágio ${stageId}) está disponível.`;
            showToast(message);
            if ("Notification" in window && window.Notification.permission === "granted") {
                try {
                    new window.Notification("DigiPets · Boss disponível", { body: message });
                } catch (error) {
                    console.warn("[QOL - Digipets] Não foi possível mostrar a notifica\u00e7ão do boss.", error);
                }
            }
        }
    }

    function renderBosses(isDigitama = false) {
        const items = isDigitama
            ? DIGITAMA_STAGES.map((entry) => ({
                ...entry,
                ...(state.stages[entry.stage] || {}),
                stage: entry.stage,
                name: state.stages[entry.stage]?.name || entry.name,
                imageUrl: entry.imageUrl,
                bp: entry.bp
            }))
            : BOSS_CATALOG.map((entry) => ({
                ...entry,
                ...(state.stages[entry.stage] || {}),
                stage: entry.stage,
                name: state.stages[entry.stage]?.name || entry.name,
                imageUrl: entry.imageUrl || state.stages[entry.stage]?.imageUrl || ""
            }));
        const query = featureSearch.trim().toLocaleLowerCase("pt-BR");
        const visible = items
            .filter((item) => {
                if (!isDigitama && !showIgnoredBosses && state.ignoredBosses.includes(String(item.stage))) return false;
                return !query || `${item.name || ""} ${item.stage} ${item.episode || ""}`
                    .toLocaleLowerCase("pt-BR").includes(query);
            })
            .sort((left, right) =>
                bossListRank(left.stage) - bossListRank(right.stage)
                || Number(left.stage) - Number(right.stage));
        const cards = visible.map((item) => {
            const id = String(item.stage);
            const readiness = stageReadiness(id);
            const favorite = state.favoriteBosses.includes(id);
            const alert = state.bossAlerts.includes(id);
            const ignored = state.ignoredBosses.includes(id);
            const refreshing = stageCooldownSyncRunning && stageCooldownRefreshStage === id;
            const coolingDown = readiness.fresh && readiness.remaining !== null && readiness.remaining > 0;
            const stageAction = readiness.ready ? "feature-start" : "refresh-stage-cooldown";
            const stageActionText = readiness.ready
                ? "⚔️ Começar"
                : coolingDown ? "⏳ Em cooldown" : refreshing ? "Consultando…" : "Atualizar CD";
            const timer = !readiness.fresh
                ? (item.cooldown ? `CD atual n/d · catálogo ${item.cooldown} min` : "CD atual n/d")
                : readiness.remaining === null
                    ? "Cooldown desconhecido"
                : readiness.remaining > 0 ? formatRemaining(readiness.remaining) : "Disponível";
            const imageUrl = item.imageUrl
                ? (new URL(item.imageUrl, location.origin)).href
                : "";
            return `<article class="feature-card">
                ${imageUrl ? `<img src="${escapeHtml(imageUrl)}" alt="">` : '<span aria-hidden="true">🐉</span>'}
                <div class="feature-copy"><strong>${escapeHtml(item.name || `Estágio ${id}`)}</strong>
                    <small>Estágio ${escapeHtml(id)}${item.episode ? ` · Episódio ${escapeHtml(item.episode)}` : ""}${item.bp ? ` · BP ${escapeHtml(item.bp)}` : ""}${!isDigitama && item.cooldown ? ` · CD cadastrado ${escapeHtml(item.cooldown)} min` : ""} · <span class="boss-cooldown" data-expiry="${Number(state.stages[id]?.expiresAt) || 0}" data-available="${Boolean(state.stages[id]?.available)}" data-unknown="${readiness.remaining === null}" data-stale="${!readiness.fresh}" data-stale-label="${escapeHtml(!isDigitama && item.cooldown ? `CD atual n/d · catálogo ${item.cooldown} min` : "CD desatualizado")}" data-stage="${escapeHtml(id)}">${escapeHtml(timer)}</span></small>${isDigitama ? "" : `<small class="stage-drops">🎁 ${escapeHtml(formatStageDrops(state.stages[id]))}</small>`}</div>
                <div class="feature-actions">
                    <button class="green" type="button" data-action="${stageAction}" data-stage="${escapeHtml(id)}" ${coolingDown || refreshing || !item.episode || bossRushAdvanceRunning || marketScanRunning ? "disabled" : ""}>${stageActionText}</button>
                    <button class="${alert ? "green" : "gray"}" type="button" data-action="toggle-boss-alert" data-stage="${escapeHtml(id)}" aria-pressed="${alert}">${alert ? "🔔 Alarme ativo" : "🔕 Alarme"}</button>
                    <button class="favorite-action" type="button" data-action="toggle-boss-favorite" data-stage="${escapeHtml(id)}" aria-pressed="${favorite}"><span class="favorite-star" aria-hidden="true">★</span> ${favorite ? "Favorito" : "Favoritar"}</button>
                    ${item.episode ? `<button class="stage-map-button" type="button" data-action="open-episode" data-episode="${escapeHtml(item.episode)}">🗺️ Mapa</button>` : ""}
                    ${!isDigitama ? `<button class="${ignored ? "red" : "gray"}" type="button" data-action="toggle-boss-ignore" data-stage="${escapeHtml(id)}">${ignored ? "Mostrar novamente" : "Ignorar"}</button>` : ""}
                </div>
            </article>`;
        }).join("");
        const header = isDigitama ? "Digitamas" : "Boss Rush";
        const syncNote = isDigitama
            ? "Ao abrir esta tela, o mapa de Digitamas (episódio 53) é consultado para atualizar os cooldowns."
            : `Catálogo completo de ${items.length} bosses. O mapeamento é integrado; atualize cada cooldown pelo jogo ou sincronize os episódios. Os drops (sem Golden/Silver Token) são lidos dos mapas: use Sync mapas para atualizá-los.`;
        const rushSyncBlocked = marketScanRunning || syncRunning || digitamaSyncRunning || stageCooldownSyncRunning;
        const rushButtonDisabled = bossRushAdvanceRunning || rushSyncBlocked;
        const rushButtonText = bossRushAdvanceRunning
            ? "Consultando cooldowns…"
            : rushSyncBlocked ? "Aguarde a sincronização…" : "⚔️ Continuar Rush Boss";
        content.innerHTML = `
            <div class="toolbar"><button class="gray" data-action="home">← Início</button><strong>${header}</strong><div class="toolbar-actions">
                ${!isDigitama ? `<button class="green" data-action="next-boss" ${rushButtonDisabled ? "disabled" : ""}>${rushButtonText}</button>` + '<button class="gray" data-action="sync-stages" ' + (marketScanRunning || syncRunning || digitamaSyncRunning || stageCooldownSyncRunning || bossRushAdvanceRunning ? "disabled" : "") + '>' + (syncRunning ? "Sync…" : "Sync mapas") + '</button>' : '<button class="green" data-action="refresh-digitamas" ' + (marketScanRunning || digitamaSyncRunning || syncRunning || stageCooldownSyncRunning || bossRushAdvanceRunning ? "disabled" : "") + '>' + (digitamaSyncRunning ? "Atualizando…" : "Atualizar CD") + '</button>'}
            </div></div>
            <p class="intro">${escapeHtml(syncNote)} Os alarmes são locais e verificam os cooldowns enquanto o DigiPets está aberto.</p>
            ${!isDigitama ? '<button class="gray" type="button" data-action="show-ignored">Exibir bosses ignorados</button>' : ""}
            <input class="search" id="feature-search" type="search" placeholder="Buscar por nome ou estágio" value="${escapeHtml(featureSearch)}">
            <div class="status" role="status">${escapeHtml(isDigitama ? (digitamaSyncStatus || featureStatus || "Consultando o mapa real para carregar cooldowns.") : (featureStatus || `${visible.length} de ${items.length} resultado(s). Use Atualizar CD ou sincronize os episódios para consultar o jogo.`))}</div>
            <div class="feature-list">${cards || '<div class="status">Nenhum resultado disponível. Verifique a pesquisa ou sincronize estágios.</div>'}</div>
        `;
        const ignoredButton = content.querySelector('[data-action="show-ignored"]');
        if (ignoredButton) {
            ignoredButton.dataset.showIgnored = String(showIgnoredBosses);
            ignoredButton.textContent = showIgnoredBosses ? "Ocultar bosses ignorados" : "Exibir bosses ignorados";
        }
    }

    let showIgnoredBosses = false;

    function parseFashion(response) {
        if (response && typeof response === "object" && !Array.isArray(response)) {
            if (Number(response.status) !== 1) {
                throw new Error(response.mensagem || "O jogo recusou carregar os costumes.");
            }
            if (!Array.isArray(response.costumes)) {
                throw new Error("O jogo não retornou a coleção de costumes.");
            }
            const outfits = response.costumes.map((costume, order) => {
                const id = String(costume?.id ?? "");
                if (!/^\d+$/.test(id)) return null;
                let src = "";
                try {
                    const url = new URL(String(costume.imagem || "").trim(), location.origin);
                    if (url.origin === location.origin && /^https?:$/.test(url.protocol)) src = url.href;
                } catch (error) {
                    console.warn("[QOL - Digipets] URL de costume inválida.", error);
                }
                return {
                    id,
                    name: String(costume.nome || "").trim() || `Costume #${id}`,
                    description: String(costume.sobre || "").trim(),
                    src,
                    active: costume.ativo === true,
                    order
                };
            }).filter(Boolean);
            const active = response.ativo && typeof response.ativo === "object"
                ? response.ativo
                : outfits.find((item) => item.active);
            let activeSrc = "";
            try {
                const url = new URL(String(active?.imagem || "").trim(), location.origin);
                if (url.origin === location.origin && /^https?:$/.test(url.protocol)) activeSrc = url.href;
            } catch (error) {
                console.warn("[QOL - Digipets] URL do costume ativo inválida.", error);
            }
            const activeId = String(active?.id ?? "");
            return {
                outfits,
                activeSrc,
                activeTitle: String(active?.nome || "").trim(),
                activeRoleId: /^\d+$/.test(activeId) ? activeId : "",
                token: typeof response.token === "string" ? response.token : ""
            };
        }

        const parsed = new DOMParser().parseFromString(String(response || ""), "text/html");
        const active = parsed.querySelector("#UsuarioFashion2");
        const outfits = Array.from(parsed.querySelectorAll('#FashionGuardaRoupa img[data-roleid]'))
            .map((image, order) => {
                const id = image.getAttribute("data-roleid") || "";
                if (!/^\d+$/.test(id)) return null;
                const rawTitle = image.getAttribute("title") || "";
                const separator = rawTitle.indexOf(":");
                const name = separator >= 0 ? rawTitle.slice(0, separator).trim() : rawTitle.trim();
                const description = separator >= 0 ? rawTitle.slice(separator + 1).trim() : "";
                let src = "";
                const rawSrc = image.getAttribute("src")?.trim() || "";
                if (rawSrc) {
                    try {
                        const url = new URL(rawSrc, location.origin);
                        if (url.origin === location.origin) src = url.href;
                    } catch (error) {
                        console.warn("[QOL - Digipets] URL de costume inválida.", error);
                    }
                }
                return { id, name: name || `Costume #${id}`, description, src, order };
            })
            .filter(Boolean);
        let activeSrc = "";
        try {
            const rawSrc = active?.getAttribute("src")?.trim() || "";
            if (rawSrc) {
                const url = new URL(rawSrc, location.origin);
                if (url.origin === location.origin) activeSrc = url.href;
            }
        } catch (error) {
            console.warn("[QOL - Digipets] URL do costume ativo inválida.", error);
        }
        const title = (active?.getAttribute("title") || "").split(":")[0].trim();
        const titleMatches = title ? outfits.filter((item) => item.name === title) : [];
        const sourceMatches = activeSrc ? outfits.filter((item) => item.src === activeSrc) : [];
        return {
            outfits,
            activeSrc,
            activeTitle: title,
            activeRoleId: titleMatches.length === 1
                ? titleMatches[0].id
                : sourceMatches.length === 1 ? sourceMatches[0].id : "",
            token: ""
        };
    }

    async function requestFashionChange(id) {
        const body = new URLSearchParams({ id: String(id) });
        if (fashionToken) body.set("token", fashionToken);
        const response = await fetch("/ajax/dp-usuario-fashion-alterar.php", {
            method: "POST",
            credentials: "same-origin",
            headers: {
                "X-Requested-With": "XMLHttpRequest",
                "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8"
            },
            body
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const result = await response.json();
        if (!result || Number(result.status) !== 1) {
            throw new Error(result?.mensagem || "o jogo recusou a troca");
        }
        return result;
    }

    async function loadFashion() {
        featureBusy = true;
        featureStatus = "Carregando guarda-roupa...";
        render();
        try {
            const response = await fetch(`/ajax/dp-usuario-fashion-carregar.php?_=${Date.now()}`, {
                credentials: "same-origin",
                headers: { "X-Requested-With": "XMLHttpRequest" }
            });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const result = await response.json();
            const parsed = parseFashion(result);
            fashionOutfits = parsed.outfits;
            fashionActiveSrc = parsed.activeSrc;
            fashionActiveTitle = parsed.activeTitle;
            fashionActiveRoleId = parsed.activeRoleId;
            fashionToken = parsed.token;
            featureStatus = `${fashionOutfits.length} costume(s) carregado(s).`;
        } catch (error) {
            console.error("[QOL - Digipets] Falha ao carregar costumes.", error);
            featureStatus = `Não foi possível carregar os costumes: ${error.message || "erro inesperado"}.`;
        } finally {
            featureBusy = false;
            render();
        }
    }

    async function applyFashion(id) {
        if (featureBusy || !/^\d+$/.test(String(id))) return;
        featureBusy = true;
        featureStatus = "Trocando costume...";
        render();
        try {
            const result = await requestFashionChange(id);
            const outfit = fashionOutfits.find((entry) => entry.id === String(id));
            const active = result.ativo && typeof result.ativo === "object" ? result.ativo : null;
            if (typeof result.token === "string" && result.token) fashionToken = result.token;
            fashionActiveRoleId = String(active?.id ?? id);
            const activeImage = active?.imagem || result.novafashion;
            if (typeof activeImage === "string" && activeImage.trim()) {
                const url = new URL(activeImage, location.origin);
                if (url.origin === location.origin) fashionActiveSrc = url.href;
            }
            if (!fashionActiveSrc) fashionActiveSrc = outfit?.src || "";
            fashionActiveTitle = String(active?.nome || outfit?.name || "");
            featureStatus = `Costume alterado${outfit?.name ? `: ${outfit.name}` : ""}.`;
            showToast(featureStatus);
        } catch (error) {
            console.error("[QOL - Digipets] Falha ao trocar costume.", error);
            featureStatus = `Falha ao trocar costume: ${error.message || "erro inesperado"}.`;
        } finally {
            featureBusy = false;
            render();
        }
    }

    function renderPatchNotes() {
        const notes = [
            {
                version: `Versão ${CURRENT_VERSION}`,
                topics: ["Botão Patch notes no topo do painel."]
            },
            {
                version: "Versão 1.4.6",
                topics: ["Corrigido o ícone que não aparecia no Tampermonkey (erro ao carregar a tabela de drops)."]
            },
            {
                title: "✉️ Mensagens",
                topics: [
                    "Layout das conversas reformulado, com leitura mais clara.",
                    "Conversas com mensagens não lidas ganham destaque e contador.",
                    "Logs de recompensas agrupados em resumo, com detalhes expansíveis."
                ]
            },
            {
                title: "🛒 Black Trader",
                topics: [
                    "Lista de Digimons e itens carregada pelo endpoint JSON, mais confiável.",
                    "Filtro por tier e confirmação antes de comprar."
                ]
            },
            {
                title: "🗺️ Estágios e drops",
                topics: [
                    "Estágios Data Squad adicionados, com Digimon, mapa, cooldown e drops (sem Golden e Silver Token não contam).",
                    "Bosses novos ficam no fim da lista, exceto os favoritos."
                ]
            }
        ];
        modalContent.innerHTML = notes.map((note) => `
            <section class="patch-notes-section">
                <h3>${escapeHtml(note.version ? note.version : note.title)}${note.version && note.title ? ` <small>${escapeHtml(note.title)}</small>` : ""}</h3>
                <ul>${note.topics.map((topic) => `<li>${escapeHtml(topic)}</li>`).join("")}</ul>
            </section>`).join("");
    }

    function renderFashion() {
        const query = featureSearch.trim().toLocaleLowerCase("pt-BR");
        const outfits = fashionOutfits
            .filter((item) => !query || `${item.name} ${item.description}`.toLocaleLowerCase("pt-BR").includes(query))
            .sort((left, right) =>
                Number(state.favoriteFashions.includes(right.id)) - Number(state.favoriteFashions.includes(left.id))
                || left.order - right.order);
        modalContent.innerHTML = `
            <div class="shop-tools">
                <input class="search" id="feature-search" type="search" placeholder="🔎 Buscar costume" value="${escapeHtml(featureSearch)}">
                <button class="gray" type="button" data-action="fashion-refresh" ${featureBusy ? "disabled" : ""}>↻ Atualizar</button>
            </div>
            <div class="shop-status" role="status">${escapeHtml(featureStatus || (fashionOutfits.length ? `${outfits.length} costume(s).` : "Carregue a cole\u00e7ão para come\u00e7ar."))}</div>
            ${fashionActiveSrc ? `<div class="fashion-preview"><img src="${escapeHtml(fashionActiveSrc)}" alt=""><div><small>EM USO</small><strong>${escapeHtml(fashionActiveTitle || "Costume ativo")}</strong></div></div>` : ""}
            <div class="fashion-grid">${outfits.map((item) => {
                const favorite = state.favoriteFashions.includes(item.id);
                const active = item.id === fashionActiveRoleId;
                return `<article class="fashion-card ${active ? "active" : ""}">
                    <div class="fashion-card-art">${item.src ? `<img src="${escapeHtml(item.src)}" alt="">` : '<span>👕</span>'}</div>
                    <div class="fashion-card-copy"><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.description || "Sem descri\u00e7ão de bônus")} · ID ${escapeHtml(item.id)}</small></div>
                    <div class="fashion-card-actions">
                        <button class="favorite-action" data-action="toggle-fashion-favorite" data-id="${escapeHtml(item.id)}" aria-pressed="${favorite}" title="${favorite ? "Remover favorito" : "Favoritar"}"><span class="favorite-star" aria-hidden="true">★</span></button>
                        <button class="green" data-action="apply-fashion" data-id="${escapeHtml(item.id)}" ${featureBusy || active ? "disabled" : ""}>${active ? "Em uso" : "Usar"}</button>
                    </div>
                </article>`;
            }).join("") || '<div class="modal-empty">Nenhum costume corresponde à pesquisa.</div>'}</div>
        `;
    }

    function extractPartyToken(html) {
        const parsed = new DOMParser().parseFromString(html, "text/html");
        const tokenPattern = /\bparty_token\s*=\s*(["'])([^"'\r\n]+)\1/;
        for (const script of Array.from(parsed.scripts)) {
            const token = script.textContent.match(tokenPattern)?.[2];
            if (token) return token;
        }
        throw new Error("O jogo não forneceu o token necessário para gerenciar parties.");
    }

    async function requestPartyApi(fields, endpoint = "/ajax/dp-party-consultar.php") {
        const response = await fetch(endpoint, {
            method: "POST",
            credentials: "same-origin",
            cache: "no-store",
            headers: {
                Accept: "application/json",
                "X-Requested-With": "XMLHttpRequest"
            },
            body: new URLSearchParams(fields)
        });
        if (!response.ok) throw new Error(`A API de parties respondeu com HTTP ${response.status}.`);
        let result;
        try {
            result = await response.json();
        } catch (error) {
            throw new Error(`A API de parties retornou JSON inválido: ${error.message}`);
        }
        if (!result || typeof result !== "object" || Array.isArray(result)) {
            throw new Error("A API de parties retornou um formato inesperado.");
        }
        return result;
    }

    function getPartyImageUrl(value) {
        const raw = String(value || "").trim();
        if (!raw) return "";
        try {
            const url = new URL(raw, location.origin);
            return url.origin === location.origin ? url.href : "";
        } catch (error) {
            console.warn("[QOL - Digipets] URL de imagem inválida na resposta de party.", error);
            return "";
        }
    }

    function getPartyMemberName(imageUrl) {
        try {
            const fileName = decodeURIComponent(imageUrl.split("/").pop() || "");
            return fileName.replace(/\.[^.]+$/, "").replace(/\d+$/, "").replace(/[_-]+/g, " ").trim()
                || "Digimon";
        } catch (error) {
            console.warn("[QOL - Digipets] Nome de imagem inválido na resposta de party.", error);
            return "Digimon";
        }
    }

    function parsePartyFormation(result, number) {
        if (result.sucesso !== true) {
            if (number >= 4 && result.sucesso === false) {
                return {
                    number,
                    letter: String.fromCharCode(64 + number),
                    warning: String(result.mensagem || "Party bloqueada."),
                    selected: false,
                    selectable: false,
                    power: "—",
                    slots: []
                };
            }
            throw new Error(String(result.mensagem || `A Party ${number} não pôde ser carregada.`));
        }
        if (!Array.isArray(result.slots) || result.slots.length !== 3) {
            throw new Error(`A Party ${number} retornou slots inválidos.`);
        }
        const activeParty = Number(result.party_ativa);
        if (!Number.isInteger(activeParty) || activeParty < 1 || activeParty > 5) {
            throw new Error("A API de parties não informou a party ativa.");
        }
        const slots = result.slots.map((slot) => {
            const slotNumber = Number(slot?.slot);
            if (!Number.isInteger(slotNumber) || slotNumber < 1 || slotNumber > 3) {
                throw new Error(`A Party ${number} retornou uma posição inválida.`);
            }
            const aid = Number(slot.aid);
            const hasMember = Number.isFinite(aid) && aid > 0;
            const src = getPartyImageUrl(slot.imagem);
            return {
                number: slotNumber,
                name: String(slot.nome || "").trim() || (src ? getPartyMemberName(src) : "Espaço vazio"),
                src,
                removable: slotNumber > 1 && hasMember
            };
        });
        if (new Set(slots.map((slot) => slot.number)).size !== 3) {
            throw new Error(`A Party ${number} retornou posições duplicadas.`);
        }
        return {
            number,
            letter: String.fromCharCode(64 + number),
            warning: "",
            selected: activeParty === number,
            selectable: activeParty !== number,
            power: String(result.poder || "—"),
            slots
        };
    }

    function parsePartyDigimonOptions(result) {
        if (result.sucesso !== true || !Array.isArray(result.digimons)) {
            throw new Error(String(result.mensagem || "O jogo não retornou os Digimons disponíveis."));
        }
        return result.digimons.map((digimon) => {
            const id = String(digimon?.aid || "");
            const name = String(digimon?.nome || "").trim();
            if (!/^\d+$/.test(id) || !name) {
                throw new Error("A lista de Digimons contém um registro inválido.");
            }
            const tierValue = String(digimon.tier || "").toUpperCase();
            const tier = /^(SSS|SS|S|A|B|C|D|E)$/.test(tierValue) ? tierValue : "";
            const powerText = String(digimon.poder || "").trim();
            return {
                id,
                name,
                tier,
                power: Number(powerText.replace(/[^\d]/g, "")) || 0
            };
        });
    }

    async function submitPartyChange(action, party, slot = 0, digimon = 0) {
        if (!partyToken) throw new Error("Atualize as parties antes de fazer uma alteração.");
        const result = await requestPartyApi({
            act: action,
            party: String(party),
            slot: String(slot),
            digimon: String(digimon),
            token: partyToken
        }, "/ajax/dp-party-alterar.php");
        if (result.sucesso !== true) {
            throw new Error(String(result.mensagem || "O jogo recusou a alteração da party."));
        }
        return result;
    }

    async function loadParty() {
        featureBusy = true;
        featureStatus = "Carregando parties...";
        render();
        try {
            const response = await fetch("/usuario_party", { credentials: "same-origin", cache: "no-store" });
            if (!response.ok) throw new Error(`A página de parties respondeu com HTTP ${response.status}.`);
            partyToken = extractPartyToken(await response.text());
            const nextParties = [];
            for (let number = 1; number <= 5; number += 1) {
                const result = await requestPartyApi({ party: String(number), act: "formacao" });
                nextParties.push(parsePartyFormation(result, number));
            }
            partyData = nextParties;
            featureStatus = "Parties atualizadas.";
        } catch (error) {
            console.error("[QOL - Digipets] Falha ao carregar parties.", error);
            featureStatus = `Não foi possível carregar parties: ${error.message || "erro inesperado"}.`;
            partyData = [];
        } finally {
            featureBusy = false;
            render();
        }
    }

    async function openPartySelection(party, slot) {
        partySelection = { party, slot, options: [] };
        partySearch = "";
        featureStatus = "Carregando Digimons disponíveis...";
        render();
        try {
            const result = await requestPartyApi({
                party: String(party),
                slot: String(slot),
                act: "digimons"
            });
            partySelection.options = parsePartyDigimonOptions(result);
            featureStatus = partySelection.options.length
                ? `${partySelection.options.length} Digimon(s) disponíveis.`
                : "Não há Digimons disponíveis para esta posi\u00e7ão.";
        } catch (error) {
            console.error("[QOL - Digipets] Falha ao carregar op\u00e7ões da party.", error);
            featureStatus = `Não foi possível carregar Digimons: ${error.message || "erro inesperado"}.`;
        }
        render();
    }

    async function changeParty(action, party, slot = 0, digimon = "") {
        if (featureBusy) return;
        featureBusy = true;
        featureStatus = "Salvando party...";
        render();
        try {
            await submitPartyChange(action === "select" ? "selecionar" : action, party, slot, digimon || 0);
            partySelection = null;
            await loadParty();
            if (!partyData.length) return;
            featureStatus = action === "select"
                ? `Party ${String.fromCharCode(64 + party)} ativada.`
                : action === "remover" ? "Digimon removido da party." : "Party atualizada.";
            render();
            showToast(featureStatus);
        } catch (error) {
            console.error("[QOL - Digipets] Falha ao atualizar party.", error);
            featureStatus = `Não foi possível salvar: ${error.message || "erro inesperado"}.`;
            featureBusy = false;
            render();
        }
    }

    function renderParty() {
        const party = partyData.find((item) => item.number === partySelectedTab);
        if (partySelection) {
            const query = partySearch.trim().toLocaleLowerCase("pt-BR");
            const options = partySelection.options.filter((item) =>
                `${item.name} ${item.tier} ${item.power || ""}`.toLocaleLowerCase("pt-BR").includes(query));
            const tierOrder = { E: 0, D: 1, C: 2, B: 3, A: 4, S: 5, SS: 6, SSS: 7 };
            const compareTier = (left, right) => (tierOrder[left.tier] ?? -1) - (tierOrder[right.tier] ?? -1);
            const powerTieBreak = (left, right) => right.power - left.power || left.name.localeCompare(right.name, "pt-BR");
            const sorters = {
                "power-desc": (left, right) => Number(!left.power) - Number(!right.power) || powerTieBreak(left, right),
                "power-asc": (left, right) => Number(!left.power) - Number(!right.power) || (left.power - right.power) || left.name.localeCompare(right.name, "pt-BR"),
                "tier-desc": (left, right) => Number(!left.tier) - Number(!right.tier) || compareTier(right, left) || powerTieBreak(left, right),
                "tier-asc": (left, right) => Number(!left.tier) - Number(!right.tier) || compareTier(left, right) || powerTieBreak(left, right),
                "name-asc": (left, right) => left.name.localeCompare(right.name, "pt-BR")
            };
            options.sort(sorters[partySort] || sorters["power-desc"]);
            modalContent.innerHTML = `
                <div class="party-modal-tools">
                    <input class="search" id="feature-search" type="search" placeholder="Buscar por nome, tier ou BP" value="${escapeHtml(partySearch)}">
                    <select id="party-sort" aria-label="Ordenar Digimons">
                        <option value="power-desc" ${partySort === "power-desc" ? "selected" : ""}>Maior BP primeiro</option>
                        <option value="power-asc" ${partySort === "power-asc" ? "selected" : ""}>Menor BP primeiro</option>
                        <option value="tier-desc" ${partySort === "tier-desc" ? "selected" : ""}>Maior Rank primeiro</option>
                        <option value="tier-asc" ${partySort === "tier-asc" ? "selected" : ""}>Menor Rank primeiro</option>
                        <option value="name-asc" ${partySort === "name-asc" ? "selected" : ""}>Nome A–Z</option>
                    </select>
                    <button class="gray" type="button" data-action="party-back">← Party ${String.fromCharCode(64 + partySelection.party)}</button>
                </div>
                <div class="shop-status" role="status">${escapeHtml(featureStatus || `${options.length} Digimon(s) encontrados. Dados não fornecidos pelo jogo aparecem como “n/d”.`)}</div>
                <div class="party-option-list">${options.map((item) => `<button class="party-option" data-action="party-choose" data-digimon="${escapeHtml(item.id)}">
                    <span class="party-option-name" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</span>
                    <span class="party-option-power">${item.power ? `${item.power.toLocaleString("pt-BR")} BP` : "BP n/d"}</span>
                    <span class="party-option-tier tier-${item.tier ? item.tier.toLowerCase() : "unknown"}">${escapeHtml(item.tier || "—")}</span>
                </button>`).join("") || '<div class="modal-empty">Nenhum Digimon encontrado.</div>'}</div>
            `;
            return;
        }
        const tabs = Array.from({ length: 5 }, (_, index) => {
            const number = index + 1;
            const current = partyData.find((item) => item.number === number);
            return `<button class="${number === partySelectedTab ? "green" : "gray"}" data-action="party-tab" data-party="${number}" ${current?.warning ? "title=\"Party bloqueada\"" : ""}>${String.fromCharCode(64 + number)}</button>`;
        }).join("");
        modalContent.innerHTML = `
            <div class="party-modal-tools">
                <span class="shop-status">${escapeHtml(featureStatus || "Selecione uma forma\u00e7ão para editar ou ativar.")}</span>
                <button class="gray" data-action="party-refresh" ${featureBusy ? "disabled" : ""}>↻ Atualizar</button>
            </div>
            <nav class="party-tabs" aria-label="Selecionar party">${tabs}</nav>
            ${party?.warning ? `<div class="party-warning">${escapeHtml(party.warning)}</div>` : ""}
            ${party && !party.warning ? `<section class="party-summary"><div><strong>Party ${party.letter}${party.selected ? " · atual" : ""}</strong><div><small>${escapeHtml(party.power)} BP</small></div></div>${party.selected ? '<button class="green" disabled>✓ Em uso</button>' : `<button class="green" data-action="party-select" data-party="${party.number}" ${featureBusy ? "disabled" : ""}>⚔️ Usar esta Party</button>`}</section>
                <div class="party-slots">${Array.from({ length: 3 }, (_, index) => {
                    const slot = party.slots.find((item) => item.number === index + 1) || {
                        number: index + 1, name: "Espa\u00e7o vazio", src: "", removable: false
                    };
                    return `<article class="party-slot-card ${slot.number === 1 ? "leader" : ""}">
                        <div class="party-slot-art">${slot.src ? `<img src="${escapeHtml(slot.src)}" alt="">` : "<span>＋</span>"}</div>
                        <span class="party-slot-label">${slot.number === 1 ? "Líder" : `Slot ${slot.number}`}</span>
                        <strong class="party-slot-name">${escapeHtml(slot.name)}</strong>
                        <div class="party-slot-actions">
                            <button class="gray" data-action="party-edit" data-party="${party.number}" data-slot="${slot.number}" ${featureBusy ? "disabled" : ""}>${slot.src ? "Trocar" : "Adicionar"}</button>
                            ${slot.removable && slot.src ? `<button class="red" data-action="party-remove" data-party="${party.number}" data-slot="${slot.number}" ${featureBusy ? "disabled" : ""}>Remover</button>` : ""}
                        </div>
                    </article>`;
                }).join("")}</div>` : ""}
            ${!partyData.length && !featureBusy ? `<div class="modal-empty">${escapeHtml(featureStatus || "Não foi possível carregar as parties.")}</div>` : ""}
        `;
    }

    const SHOP_TYPE_API = Object.freeze({ "1": "digimons", "2": "itens" });
    const SHOP_BASE_FILTERS = ["maisrecentes", "maisantigos", "menorpreco", "maiorpreco", "produtoaz", "produtoza"];

    function getShopFilterOptions(type) {
        const values = type === "1" ? [...SHOP_BASE_FILTERS, "tierasc", "tierdesc"] : SHOP_BASE_FILTERS;
        return values.map((value) => ({ value, label: SHOP_FILTER_LABELS[value] }));
    }

    function normalizeShopFilter(type, filter) {
        return getShopFilterOptions(type).some((item) => item.value === filter) ? filter : "maiorpreco";
    }

    function resolveShopImageUrl(path) {
        if (!path) return "";
        try {
            const url = new URL(String(path), location.origin);
            return url.origin === location.origin ? url.href : "";
        } catch (error) {
            console.warn("[QOL - Digipets] URL de produto inválida.", error);
            return "";
        }
    }

    function mapShopApiProduct(item, type) {
        const id = String(item?.id ?? "");
        const name = String(item?.nome || "").trim();
        if (!/^\d+$/.test(id) || !name) return null;
        const isDigimon = type === "1";
        const description = String(item.descricao || "");
        const bits = Number(item.bits);
        return {
            id,
            name,
            price: Number.isFinite(bits) ? bits.toLocaleString("pt-BR") : "—",
            image: resolveShopImageUrl(item.imagem),
            tierName: isDigimon ? String(item.tier || "").toUpperCase() : "",
            details: isDigimon ? {
                level: description.match(/Level\s+(\d+)/i)?.[1] || "",
                bp: description.match(/BP\s+([\d.,]+)/i)?.[1] || "",
                attitude: String(item.attitude || "").trim()
            } : null,
            own: Boolean(item.meu),
            likes: String(item.likes ?? 0),
            dislikes: String(item.dislikes ?? 0)
        };
    }

    async function requestShopListing(type, filter, page, signal) {
        const response = await fetch("/ajax/blacktrader/listar.php", {
            method: "POST",
            credentials: "same-origin",
            cache: "no-store",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
                "X-Requested-With": "XMLHttpRequest"
            },
            body: new URLSearchParams({ aba: "comprar", tipo: SHOP_TYPE_API[type], filtro: filter, busca: "", pagina: String(page) }),
            signal
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        let result;
        try {
            result = await response.json();
        } catch (error) {
            throw new Error("resposta inesperada da Black Trader; verifique se a sessão do DigiPets continua ativa");
        }
        if (!result || result.ok !== true || !Array.isArray(result.produtos)) {
            throw new Error(result?.mensagem || "a Black Trader não retornou a lista de produtos");
        }
        return {
            products: result.produtos.map((item) => mapShopApiProduct(item, type)).filter(Boolean),
            totalPages: Math.max(1, Number.parseInt(result.paginas, 10) || 1)
        };
    }
    function normalizeMarketName(value) {
        return String(value || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLocaleLowerCase("pt-BR")
            .trim();
    }

    function parseMarketPrice(value) {
        const digits = String(value || "").replace(/[^\d]/g, "");
        if (!digits) return null;
        const price = Number(digits);
        return Number.isSafeInteger(price) ? price : null;
    }

    function getMarketMatches(products, tracker = state.marketTracker) {
        const matches = [];
        for (const product of products) {
            const configs = tracker[product.type] || [];
            const normalizedName = normalizeMarketName(product.name);
            const priceValue = parseMarketPrice(product.price);
            for (const config of configs) {
                if (!normalizedName.includes(normalizeMarketName(config.name))) continue;
                if (config.maxPrice !== null
                    && (priceValue === null || priceValue > config.maxPrice)) continue;
                if (product.type === "digimons") {
                    const selectedTier = MARKET_TIERS.indexOf(config.tier);
                    const productTier = MARKET_TIERS.indexOf(product.tierName);
                    if (productTier < 0 || selectedTier < 0) continue;
                    const tierAllowed = config.includeHigher
                        ? productTier >= selectedTier
                        : productTier === selectedTier;
                    if (!tierAllowed) continue;
                }
                matches.push({
                    type: product.type,
                    configId: config.id,
                    configName: config.name,
                    productId: product.id,
                    name: product.name,
                    price: product.price,
                    priceValue,
                    page: product.page,
                    filter: product.filter,
                    tierName: product.tierName || ""
                });
            }
        }
        return matches;
    }

    async function fetchMarketPage(shopType, filter, page, signal) {
        await waitForSyncGap();
        if (signal.aborted) throw new DOMException("A varredura foi cancelada.", "AbortError");
        const timeout = window.setTimeout(() => marketScanController?.abort(), FETCH_TIMEOUT);
        lastSyncRequestAt = Date.now();
        try {
            const listing = await requestShopListing(shopType, filter, page, signal);
            return {
                ...listing,
                products: listing.products.map((item) => ({
                    ...item,
                    type: shopType === "1" ? "digimons" : "items",
                    page,
                    filter
                }))
            };
        } finally {
            clearTimeout(timeout);
        }
    }

    async function loadMarketType(type, signal) {
        const shopType = type === "digimons" ? "1" : "2";
        const filter = "maiorpreco";
        const first = await fetchMarketPage(shopType, filter, 1, signal);
        const products = [...first.products];
        const seen = new Set(products.map((item) => item.id));
        const pages = Math.max(1, first.totalPages);
        for (let page = 2; page <= pages; page += 1) {
            marketScanStatus = `Verificando ${type === "digimons" ? "Digimons" : "itens"}: página ${page}/${pages}…`;
            if (view === "market-tracker" && panel.classList.contains("open")) render();
            const listing = await fetchMarketPage(shopType, filter, page, signal);
            for (const product of listing.products) {
                if (seen.has(product.id)) continue;
                seen.add(product.id);
                products.push(product);
            }
        }
        return products;
    }

    function getMarketConfigCount() {
        return state.marketTracker.digimons.length + state.marketTracker.items.length;
    }

    function loadMarketNotifications() {
        if (!getMarketConfigCount()) {
            marketMatches = [];
            marketBadgeCount = 0;
            if (state.marketMatches.length || state.marketBadgeCount) {
                state.marketMatches = [];
                state.marketBadgeCount = 0;
                state.marketLastScanAt = 0;
                marketScanAt = 0;
                saveState();
            }
            return;
        }
        marketMatches = normalizeMarketMatches(state.marketMatches);
        marketBadgeCount = marketMatches.length;
        if (state.marketBadgeCount !== marketBadgeCount) {
            state.marketBadgeCount = marketBadgeCount;
            saveState();
        }
        if (getMarketConfigCount() && isSafeSyncPage()
            && (!marketScanAt || Date.now() - marketScanAt >= MARKET_SCAN_INTERVAL)) {
            void scanMarket();
        }
    }

    async function scanMarket(force = false) {
        if (marketScanRunning) {
            if (view === "market-tracker") {
                marketScanStatus = "A varredura da loja já está em andamento.";
                render();
            }
            return;
        }
        if (!getMarketConfigCount()) {
            marketScanStatus = "Adicione ao menos uma configuração para iniciar a varredura.";
            marketMatches = [];
            marketBadgeCount = 0;
            state.marketMatches = [];
            state.marketBadgeCount = 0;
            state.marketLastScanAt = 0;
            marketScanAt = 0;
            saveState();
            return;
        }
        if (!isSafeSyncPage()) {
            marketScanStatus = "A verificação do mercado fica pausada durante batalha e coleta; tente novamente fora dessas telas.";
            if (view === "market-tracker" && panel.classList.contains("open")) render();
            return;
        }
        if (!force && marketScanAt && Date.now() - marketScanAt < MARKET_SCAN_INTERVAL) {
            marketScanStatus = `Última varredura: ${new Date(marketScanAt).toLocaleString("pt-BR")} · ${marketMatches.length} correspondência(s).`;
            return;
        }
        if (bossRushAdvanceRunning || syncRunning || digitamaSyncRunning || stageCooldownSyncRunning) {
            marketScanStatus = "Aguarde a sincronização atual terminar para verificar a loja.";
            if (view === "market-tracker") render();
            return;
        }

        marketScanRunning = true;
        marketScanController = new AbortController();
        const controller = marketScanController;
        marketScanStatus = "Consultando todas as páginas da Black Trader…";
        if (view === "market-tracker") render();
        try {
            const products = [];
            for (const type of ["digimons", "items"]) {
                products.push(...await loadMarketType(type, controller.signal));
            }
            if (controller.signal.aborted) throw new DOMException("A varredura foi cancelada.", "AbortError");
            marketProducts = products;
            marketMatches = getMarketMatches(products);
            marketScanAt = Date.now();
            marketBadgeCount = marketMatches.length;
            state.marketMatches = marketMatches;
            state.marketLastScanAt = marketScanAt;
            state.marketBadgeCount = marketBadgeCount;
            marketScanStatus = `Varredura concluída em todas as páginas · ${products.length} anúncio(s) · ${marketMatches.length} correspondência(s) · ${new Date(marketScanAt).toLocaleString("pt-BR")}.`;
            saveState();
        } catch (error) {
            console.error("[QOL - Digipets] Falha ao verificar a Black Trader para o Market Tracker.", error);
            marketScanStatus = `Não foi possível concluir a varredura: ${error.message || "erro inesperado"}. As correspondências da última consulta foram mantidas.`;
        } finally {
            if (marketScanController === controller) marketScanController = null;
            marketScanRunning = false;
            if (panel.classList.contains("open") && ["home", "market-tracker"].includes(view)) render();
        }
    }

    function saveMarketConfig() {
        const name = content.querySelector("#mt-name")?.value.trim().slice(0, MARKET_CONFIG_NAME_LIMIT) || "";
        const rawPrice = content.querySelector("#mt-price")?.value.trim() || "";
        const tier = String(content.querySelector("#mt-tier")?.value || "E").toUpperCase();
        const includeHigher = Boolean(content.querySelector("#mt-higher-tiers")?.checked);
        if (!name) {
            showToast("Informe o nome do Digimon ou item.");
            content.querySelector("#mt-name")?.focus();
            return;
        }
        if (rawPrice && (!/^\d+$/.test(rawPrice) || !Number.isSafeInteger(Number(rawPrice)))) {
            showToast("O valor pretendido deve ser um número inteiro igual ou maior que zero.");
            content.querySelector("#mt-price")?.focus();
            return;
        }
        if (marketTrackerTab === "digimons" && !MARKET_TIERS.includes(tier)) {
            showToast("Selecione um tier válido para o Digimon.");
            return;
        }
        const entries = state.marketTracker[marketTrackerTab];
        const editing = entries.find((item) => item.id === marketEditingId);
        const config = {
            id: editing?.id || `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
            name,
            maxPrice: rawPrice ? Number(rawPrice) : null,
            ...(marketTrackerTab === "digimons" ? { tier, includeHigher } : {})
        };
        state.marketTracker[marketTrackerTab] = editing
            ? entries.map((item) => item.id === editing.id ? config : item)
            : [...entries, config];
        marketEditingId = "";
        state.marketMatches = [];
        state.marketBadgeCount = 0;
        state.marketLastScanAt = 0;
        marketMatches = [];
        marketBadgeCount = 0;
        marketScanAt = 0;
        const saved = saveState();
        marketScanStatus = saved
            ? "Configuração salva. Atualizando a loja para encontrar correspondências…"
            : "Não foi possível salvar a configuração.";
        render();
        if (saved) void scanMarket(true);
    }

    function deleteMarketConfig(id) {
        const entries = state.marketTracker[marketTrackerTab];
        if (!entries.some((item) => item.id === id)) return;
        state.marketTracker[marketTrackerTab] = entries.filter((item) => item.id !== id);
        if (marketEditingId === id) marketEditingId = "";
        state.marketMatches = [];
        state.marketBadgeCount = 0;
        state.marketLastScanAt = 0;
        marketMatches = [];
        marketBadgeCount = 0;
        marketScanAt = 0;
        const saved = saveState();
        marketScanStatus = saved
            ? "Configuração removida. Atualizando os resultados…"
            : "A configuração foi removida nesta sessão, mas não pôde ser salva.";
        render();
        if (saved && getMarketConfigCount()) void scanMarket(true);
    }

    function renderMarketTracker() {
        const type = marketTrackerTab;
        const entries = state.marketTracker[type];
        const editing = entries.find((item) => item.id === marketEditingId);
        const matches = marketMatches.filter((match) => match.type === type);
        const configCards = entries.length
            ? entries.map((config) => {
                const configMatches = matches.filter((match) => match.configId === config.id).length;
                const priceLabel = config.maxPrice === null
                    ? "Sem limite de preço · alerta qualquer valor"
                    : `Até ${config.maxPrice.toLocaleString("pt-BR")} bits`;
                const tierLabel = type === "digimons"
                    ? ` · Tier ${config.tier}${config.includeHigher ? " e tiers maiores" : ""}`
                    : "";
                return `<article class="mt-config-card">
                    <div class="mt-config-copy"><strong>${escapeHtml(config.name)}</strong><small>${escapeHtml(priceLabel + tierLabel)} · ${configMatches} correspondência(s)</small></div>
                    <div class="mt-card-actions">
                        <button class="gray" type="button" data-action="mt-edit" data-id="${escapeHtml(config.id)}">Editar</button>
                        <button class="red" type="button" data-action="mt-delete" data-id="${escapeHtml(config.id)}">Remover</button>
                    </div>
                </article>`;
            }).join("")
            : `<div class="status">Ainda não há alertas nesta aba. Cadastre uma configuração abaixo.</div>`;
        const matchCards = matches.length
            ? matches.map((match) => `<article class="mt-match-card">
                <div class="mt-match-copy"><strong>${escapeHtml(match.name)}</strong><small>Encontrado por “${escapeHtml(match.configName)}”${match.type === "digimons" ? ` · Tier ${escapeHtml(match.tierName || "n/d")}` : ""}</small></div>
                <span class="mt-match-price">${escapeHtml(match.price)} bits</span>
                <button class="gray" type="button" data-action="mt-open-shop" data-type="${escapeHtml(match.type)}" data-id="${escapeHtml(match.productId)}">Abrir na loja</button>
            </article>`).join("")
            : `<div class="status">${marketScanRunning ? "A varredura está em andamento." : "Nenhum anúncio corresponde às configurações desta aba na última consulta."}</div>`;
        const scanSummary = marketScanAt
            ? `Última consulta: ${new Date(marketScanAt).toLocaleString("pt-BR")} · ${marketMatches.length} correspondência(s) no total.`
            : "A loja ainda não foi consultada nesta sessão.";
        modalContent.innerHTML = "";
        content.innerHTML = `
            <div class="toolbar">
                <button class="gray" type="button" data-action="home">← Início</button>
                <strong>📈 MT · Market Tracker</strong>
                <div class="toolbar-actions">
                    <button class="gray" type="button" data-action="mt-scan" ${marketScanRunning ? "disabled" : ""}>${marketScanRunning ? "Verificando…" : "Verificar loja"}</button>
                </div>
            </div>
            <p class="intro">Receba um indicador quando a Black Trader anunciar Digimons ou itens que correspondam aos seus alertas.</p>
            <nav class="mt-tabs" aria-label="Tipo de alerta">
                <button class="${type === "digimons" ? "selected" : ""}" type="button" data-action="mt-tab" data-type="digimons" aria-pressed="${type === "digimons"}">🐉 Digimons</button>
                <button class="${type === "items" ? "selected" : ""}" type="button" data-action="mt-tab" data-type="items" aria-pressed="${type === "items"}">🧰 Itens</button>
            </nav>
            <div class="status" role="status" aria-live="polite">${escapeHtml(marketScanStatus || scanSummary)}</div>
            <section class="mt-form" aria-label="${type === "digimons" ? "Configuração de alerta de Digimon" : "Configuração de alerta de item"}">
                <label for="mt-name">${type === "digimons" ? "Nome do Digimon" : "Nome do item"}
                    <input id="mt-name" type="text" maxlength="${MARKET_CONFIG_NAME_LIMIT}" value="${escapeHtml(editing?.name || "")}" placeholder="${type === "digimons" ? "Ex.: NeoMyotismon" : "Ex.: Master"}" autocomplete="off">
                </label>
                <label for="mt-price">Valor pretendido (bits)
                    <input id="mt-price" type="number" min="0" step="1" inputmode="numeric" value="${editing?.maxPrice ?? ""}" placeholder="Sem limite de valor">
                </label>
                ${type === "digimons" ? `<label for="mt-tier">Tier
                    <select id="mt-tier">${MARKET_TIERS.map((tier) => `<option value="${tier}" ${tier === (editing?.tier || "E") ? "selected" : ""}>${tier}</option>`).join("")}</select>
                </label>
                <label class="mt-checkbox" for="mt-higher-tiers">
                    <input id="mt-higher-tiers" type="checkbox" ${editing?.includeHigher ? "checked" : ""}>
                    <span>Considerar tiers maiores</span>
                </label>` : ""}
                <small class="mt-help">${editing?.maxPrice === null || !editing
                    ? "Se o valor ficar vazio, qualquer preço será aceito; o nome e, para Digimons, o tier continuam sendo aplicados."
                    : "O alerta considera anúncios com preço igual ou menor ao valor definido."}</small>
                <div class="mt-form-actions">
                    <button class="green" type="button" data-action="mt-save">${editing ? "Salvar alterações" : "Adicionar alerta"}</button>
                    ${editing ? '<button class="gray" type="button" data-action="mt-cancel-edit">Cancelar</button>' : ""}
                </div>
            </section>
            <h3 class="mt-section-title"><span>Configurações</span><small>${entries.length} alerta(s)</small></h3>
            <div class="mt-config-list">${configCards}</div>
            <h3 class="mt-section-title"><span>Anúncios correspondentes</span><small>${matches.length} anúncio(s)</small></h3>
            <div class="mt-match-list">${matchCards}</div>
            <div class="mt-help">A varredura percorre todas as páginas da loja e se repete a cada cinco minutos enquanto o userscript estiver aberto. O indicador reflete as correspondências atuais; use <b>Abrir na loja</b> para ir à categoria, página e pesquisa do anúncio.</div>
        `;
    }

    function openMarketMatchInShop(type, productId) {
        if (!["digimons", "items"].includes(type)) return;
        const match = marketMatches.find((item) => item.type === type && item.productId === String(productId));
        if (!match) {
            showToast("Este anúncio não está mais disponível nas correspondências do MT.");
            return;
        }
        state.shopType = type === "digimons" ? "1" : "2";
        state.shopFilter = Object.prototype.hasOwnProperty.call(SHOP_FILTER_LABELS, match.filter)
            ? match.filter
            : "maiorpreco";
        state.shopPage = Math.max(1, Number.parseInt(match.page, 10) || 1);
        featureSearch = match.name;
        featureStatus = "";
        shopProducts = [];
        shopConfirmProduct = null;
        saveState();
        openFeatureModal("shop");
        void loadShop();
    }

    async function loadShop() {
        featureBusy = true;
        featureStatus = "Carregando Black Trader...";
        render();
        try {
            state.shopFilter = normalizeShopFilter(state.shopType, state.shopFilter);
            const listing = await requestShopListing(state.shopType, state.shopFilter, state.shopPage);
            shopProducts = listing.products;
            shopTotalPages = listing.totalPages;
            featureStatus = `${shopProducts.length} produto(s) nesta página.`;
        } catch (error) {
            console.error("[QOL - Digipets] Falha ao carregar a loja.", error);
            featureStatus = `Não foi possível carregar a loja: ${error.message || "erro inesperado"}.`;
            shopProducts = [];
        } finally {
            featureBusy = false;
            render();
        }
    }

    async function voteShop(productId, vote) {
        if (!/^\d+$/.test(String(productId)) || !["like", "dislike"].includes(vote) || shopVotesPending.has(productId)) return;
        shopVotesPending.add(productId);
        render();
        try {
            const response = await fetch(`/ajax/blacktrader/${vote}.php`, {
                method: "POST",
                credentials: "same-origin",
                headers: { "X-Requested-With": "XMLHttpRequest" },
                body: new URLSearchParams({ id: String(productId) })
            });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const result = await response.json();
            if (Number(result.status) === 0 || !Number.isFinite(Number(result.votes))) {
                throw new Error(result.msg || "O jogo não confirmou o voto.");
            }
            const product = shopProducts.find((entry) => entry.id === String(productId));
            if (product) product[vote === "like" ? "likes" : "dislikes"] = String(result.votes);
            featureStatus = "Voto registrado.";
            showToast(featureStatus);
        } catch (error) {
            console.error("[QOL - Digipets] Falha ao avaliar produto.", error);
            featureStatus = `Não foi possível registrar o voto: ${error.message || "erro inesperado"}.`;
            showToast(featureStatus);
        } finally {
            shopVotesPending.delete(productId);
            render();
        }
    }

    async function purchaseShopProduct(product) {
        if (shopPurchasePending || product.own) return;
        shopPurchasePending = true;
        featureBusy = true;
        featureStatus = "Enviando compra...";
        render();
        let purchased = false;
        try {
            const pageResponse = await fetch("/shop_blacktrader", {
                credentials: "same-origin",
                cache: "no-store",
                headers: { Accept: "text/html" }
            });
            if (!pageResponse.ok) throw new Error(`HTTP ${pageResponse.status}`);
            const token = (await pageResponse.text()).match(/var\s+bt_token\s*=\s*"([0-9a-f]+)"/)?.[1];
            if (!token) throw new Error("token de compra não encontrado na loja");
            const result = await requestBagJson("/ajax/blacktrader/acoes.php", { act: "comprar", id: product.id, token });
            if (result.ok !== true) throw new Error(result.mensagem || "a compra não foi concluída");
            purchased = true;
            const bitsElement = document.querySelector("#Bits");
            if (bitsElement && result.bits !== undefined) bitsElement.textContent = String(result.bits);
            showToast(result.mensagem || "Compra concluída.");
        } catch (error) {
            console.error("[QOL - Digipets] Falha ao comprar produto.", error);
            featureStatus = `Não foi possível concluir a compra: ${error.message || "erro inesperado"}.`;
            showToast(featureStatus);
        } finally {
            shopPurchasePending = false;
            featureBusy = false;
            render();
        }
        if (purchased) await loadShop();
    }

    function normalizeBagItemName(name) {
        return String(name || "").trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();
    }

    function getBagFavoriteKey(item) {
        return `${item.category}|${normalizeBagItemName(item.name)}|${item.imagePath.toLocaleLowerCase()}`;
    }

    function parseBagListing(html) {
        const parsed = new DOMParser().parseFromString(html, "text/html");
        return [...parsed.querySelectorAll(".mochila_item[id^='item_']")].map((card, order) => {
            const cardId = card.id.match(/^item_(\d+)$/)?.[1];
            const trigger = card.querySelector(".dropt_mochila[data-id]");
            const checkbox = card.querySelector(".item_apagar");
            const id = String(trigger?.getAttribute("data-id") || checkbox?.value || cardId || "");
            const name = card.querySelector(".mochila_nome")?.textContent?.trim() || "";
            const imageUrl = card.querySelector("img")?.getAttribute("src") || "";
            let imagePath = "";
            try {
                const image = new URL(imageUrl, location.origin);
                if (image.origin === location.origin) imagePath = image.pathname;
            } catch (error) {
                console.warn("[QOL - Digipets] Imagem de item inválida na mochila.", error);
            }
            const quantity = Number(card.getAttribute("data-quantidade")) || 1;
            const category = /^\d+$/.test(card.getAttribute("data-category") || "")
                ? card.getAttribute("data-category")
                : "0";
            if (!/^\d+$/.test(id) || !name) return null;
            const equippedBadge = card.querySelector("[id^='icone_equipado_']");
            const equipped = Boolean(equippedBadge) && !/display\s*:\s*none/i.test(equippedBadge.getAttribute("style") || "");
            const item = { id, name, imagePath, image: imagePath, category, quantity, order, equipped };
            item.favoriteKey = getBagFavoriteKey(item);
            return item;
        }).filter(Boolean);
    }

    function filterAndSortBagItems(items, { query = "", category = "all", sort = "recent", favoriteKeys = [] } = {}) {
        const normalizedQuery = normalizeBagItemName(query);
        return items
            .filter((item) => (category === "all" || item.category === category)
                && normalizeBagItemName(item.name).includes(normalizedQuery))
            .sort((first, second) => {
                const favoriteOrder = Number(favoriteKeys.includes(second.favoriteKey))
                    - Number(favoriteKeys.includes(first.favoriteKey));
                if (favoriteOrder) return favoriteOrder;
                const recentOrder = (Number(first.order) || 0) - (Number(second.order) || 0);
                if (sort === "name") return first.name.localeCompare(second.name, "pt-BR") || recentOrder;
                if (sort === "quantity") return Number(second.quantity) - Number(first.quantity) || recentOrder;
                return recentOrder;
            });
    }

    function parseBagDetailMarkup(html) {
        const parsed = new DOMParser().parseFromString(html, "text/html");
        const descriptionNode = parsed.querySelector(".well.well-md, .well-md, .well, .item-description, .descricao")
            || parsed.querySelector("p");
        const imageUrl = parsed.querySelector("img[src]")?.getAttribute("src") || "";
        let image = "";
        try {
            const imageUrlResolved = new URL(imageUrl, location.origin);
            if (imageUrlResolved.origin === location.origin) image = imageUrlResolved.pathname;
        } catch (error) {
            if (imageUrl) console.warn("[QOL - Digipets] Imagem inválida nos detalhes da mochila.", error);
        }
        const inputs = [...parsed.querySelectorAll("input[name='dslot']")];
        return {
            description: (descriptionNode?.textContent || "").replace(/\s+/g, " ").trim(),
            image,
            requiresPosition: inputs.length > 0,
            positions: inputs.filter((input) => !input.disabled && !input.hidden).map((input) => {
                const labelNode = input.closest("label");
                const slotImageNode = labelNode?.querySelector?.("img[src]");
                const name = (slotImageNode?.getAttribute("alt") || slotImageNode?.getAttribute("title")
                    || labelNode?.textContent || "").replace(/\s+/g, " ").trim();
                const slotImage = slotImageNode?.getAttribute("src") || "";
                let image = "";
                try {
                    if (slotImage) {
                        const url = new URL(slotImage, location.origin);
                        if (url.origin === location.origin) image = url.pathname;
                    }
                } catch (error) {
                    console.warn("[QOL - Digipets] Imagem inválida na posição da party.", error);
                }
                return { value: input.value, label: `Posição ${input.value}`, name, image };
            }).filter((position) => /^\d+$/.test(position.value))
        };
    }

    async function readSiteHtml(response) {
        const contentType = response.headers.get("content-type") || "";
        const headerCharset = contentType.match(/charset\s*=\s*["']?([^;"'\s]+)/i)?.[1];
        const bytes = await response.arrayBuffer();
        const preview = new TextDecoder("windows-1252").decode(bytes.slice(0, 2048));
        const metaCharset = preview.match(/<meta[^>]+charset\s*=\s*["']?([^;"'\s/>]+)/i)?.[1]
            || preview.match(/<meta[^>]+content\s*=\s*["'][^"']*charset=([^;"'\s]+)/i)?.[1];
        const charset = headerCharset || metaCharset || "utf-8";
        try {
            return new TextDecoder(charset).decode(bytes);
        } catch (error) {
            throw new Error(`O navegador não consegue decodificar a resposta (${charset}).`);
        }
    }

    async function requestBagJson(endpoint, fields) {
        const response = await fetch(endpoint, {
            method: "POST",
            credentials: "same-origin",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
                "X-Requested-With": "XMLHttpRequest"
            },
            body: new URLSearchParams(fields)
        });
        if (!response.ok) throw new Error(`O DigiPets respondeu com HTTP ${response.status}.`);
        const result = await response.json();
        if (!result || typeof result !== "object" || Array.isArray(result)) {
            throw new Error("O DigiPets retornou uma resposta inválida.");
        }
        return result;
    }

    function renderBagResults() {
        const results = modalContent.querySelector("#bag-items");
        const status = modalContent.querySelector("#bag-status");
        const detailStatus = modalContent.querySelector("#bag-detail-status");
        const deleteButton = modalContent.querySelector('[data-action="bag-delete"]');
        if (!results || !status || !deleteButton) return;
        const visibleItems = filterAndSortBagItems(bagItems, {
            query: bagSearch,
            category: bagCategory,
            sort: bagSort,
            favoriteKeys: state.favoriteItems
        });
        status.textContent = bagLoading
            ? "Atualizando mochila…"
            : bagStatus || `${visibleItems.length} item(ns) encontrado(s) · ${bagSelectedIds.size} selecionado(s).`;
        if (detailStatus) detailStatus.textContent = bagStatus;
        deleteButton.disabled = bagLoading || bagSelectedIds.size === 0;
        if (bagLoading && !bagItems.length) {
            results.innerHTML = '<div class="modal-empty">Carregando os itens…</div>';
            return;
        }
        if (!visibleItems.length) {
            results.innerHTML = '<div class="modal-empty">Nenhum item corresponde à pesquisa.</div>';
            return;
        }
        results.innerHTML = visibleItems.map((item) => {
            const favorite = state.favoriteItems.includes(item.favoriteKey);
            return `<article class="bag-item">
                <label class="bag-item-select" title="Selecionar para excluir">
                    <input type="checkbox" data-action="bag-select" data-item-id="${escapeHtml(item.id)}" ${bagSelectedIds.has(item.id) ? "checked" : ""} aria-label="Selecionar ${escapeHtml(item.name)}">
                    <span></span>
                </label>
                ${item.image ? `<img src="${escapeHtml(item.image)}" alt="" loading="lazy">` : '<span class="bag-item-image" aria-hidden="true">🎒</span>'}
                <div class="bag-item-copy">
                    <strong title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</strong>
                    <small>Quantidade: ${escapeHtml(item.quantity)}</small>
                    ${item.equipped ? '<span class="bag-item-equipped"><img src="/recursos/img/mochila/digimon.png" alt="" width="14" height="14">Equipado</span>' : ""}
                </div>
                <div class="bag-item-actions">
                    <button class="favorite-action" type="button" data-action="bag-favorite" data-item-id="${escapeHtml(item.id)}" aria-pressed="${favorite}" title="${favorite ? "Remover favorito" : "Favoritar"}">${favorite ? "★" : "☆"}</button>
                    <button class="gray" type="button" data-action="bag-details" data-item-id="${escapeHtml(item.id)}" title="Ver detalhes e opções de uso" ${bagDetailsLoading || bagLoading ? "disabled" : ""}>Detalhes</button>
                </div>
            </article>`;
        }).join("");
    }

    function renderBag() {
        const scrollTop = modalContent.scrollTop;
        const detailHadFocus = modalContent.querySelector("#bag-detail")?.contains(shadow.activeElement);
        modalContent.innerHTML = `
            <div class="bag-toolbar">
                <input id="bag-search" type="search" value="${escapeHtml(bagSearch)}" placeholder="Pesquisar itens..." aria-label="Pesquisar itens da mochila">
                <select id="bag-sort" aria-label="Ordenar itens da mochila">
                    <option value="recent" ${bagSort === "recent" ? "selected" : ""}>Mais recentes</option>
                    <option value="name" ${bagSort === "name" ? "selected" : ""}>Nome (A-Z)</option>
                    <option value="quantity" ${bagSort === "quantity" ? "selected" : ""}>Maior quantidade</option>
                </select>
                <button class="gray" type="button" data-action="bag-refresh" ${bagLoading ? "disabled" : ""}>↻ Atualizar</button>
                <button class="red" type="button" data-action="bag-delete" ${bagLoading || !bagSelectedIds.size ? "disabled" : ""}>Excluir selecionados</button>
            </div>
            <div class="bag-categories" role="group" aria-label="Filtrar itens por categoria">
                ${BAG_CATEGORY_FILTERS.map(([value, label]) => `<button class="bag-category" type="button" data-action="bag-category" data-category="${value}" aria-pressed="${bagCategory === value}">${label}</button>`).join("")}
            </div>
            <div class="bag-status" id="bag-status" role="status" aria-live="polite"></div>
            ${bagDetails ? `<div class="bag-detail-overlay"><section class="bag-detail" id="bag-detail" role="dialog" aria-modal="true" aria-labelledby="bag-detail-title">
                <div class="bag-detail-head">
                    <div class="bag-detail-title"><small>Detalhes do item</small><strong id="bag-detail-title">${escapeHtml(bagDetails.name)}</strong></div>
                    <button class="gray" type="button" data-action="bag-detail-close" aria-label="Fechar detalhes">×</button>
                </div>
                <div class="bag-detail-summary">
                    <div class="bag-detail-image">${bagDetails.image ? `<img src="${escapeHtml(bagDetails.image)}" alt="${escapeHtml(bagDetails.name)}">` : '<span aria-hidden="true">🎒</span>'}</div>
                    <div class="bag-detail-copy">
                        <span class="bag-detail-quantity">Na mochila: ${escapeHtml(bagDetails.quantityMax)}</span>
                        <p class="bag-detail-description">${escapeHtml(bagDetails.description || "Sem descrição adicional.")}</p>
                    </div>
                </div>
                ${(bagDetails.canUse || bagDetails.canEquip) && bagDetails.positions.length ? `<div class="bag-target-heading" id="bag-target-heading">Selecione o Digimon</div>
                <div class="bag-equip-slots" role="radiogroup" aria-labelledby="bag-target-heading">
                    ${bagDetails.positions.map((position) => `<label class="bag-equip-slot">
                        ${position.image ? `<img src="${escapeHtml(position.image)}" alt="">` : '<span class="bag-target-placeholder" aria-hidden="true">🐉</span>'}
                        <input type="radio" name="bag-target-position" value="${escapeHtml(position.value)}" ${bagLoading ? "disabled" : ""}>
                        <span class="bag-target-copy"><strong>${escapeHtml(position.name || "Digimon")}</strong><small>${escapeHtml(position.label)}</small></span>
                    </label>`).join("")}
                </div>` : ""}
                ${bagDetails.requiresPosition && !bagDetails.positions.length ? "<small>Nenhum Digimon disponível para este item.</small>" : ""}
                ${bagDetails.canUse ? `<div class="bag-use-controls">
                    <label>Quantidade para usar <input id="bag-use-quantity" type="number" min="1" max="${escapeHtml(bagDetails.quantityMax)}" value="${escapeHtml(bagDetails.quantity)}"></label>
                    <button class="green" type="button" data-action="bag-use" data-item-id="${escapeHtml(bagDetails.id)}" ${bagLoading || (bagDetails.requiresPosition && !bagDetails.positions.length) ? "disabled" : ""}>Usar item</button>
                </div>` : ""}
                ${bagDetails.canEquip ? `<div class="bag-use-controls">
                    <button class="green" type="button" data-action="bag-equip" data-item-id="${escapeHtml(bagDetails.id)}" ${bagLoading || bagDetails.equipAttempted || !bagDetails.positions.length ? "disabled" : ""}>Equipar</button>
                </div><small>${bagDetails.positions.length ? "O equipamento atual do Digimon poderá ser substituído." : "Nenhuma posição de Digimon disponível."}</small>` : ""}
                ${bagDetails.canUnequip ? `<div class="bag-use-controls">
                    <button class="red" type="button" data-action="bag-unequip" data-item-id="${escapeHtml(bagDetails.id)}" ${bagLoading ? "disabled" : ""}>Desequipar</button>
                </div>` : ""}
                ${!bagDetails.canUse && !bagDetails.canEquip && !bagDetails.canUnequip ? '<small>Nenhuma ação de uso ou equipamento disponível no atalho.</small>' : ""}
                <div class="bag-status" id="bag-detail-status" role="status" aria-live="polite"></div>
            </section></div>` : ""}
            <div class="bag-items" id="bag-items"></div>
            ${bagDeleteConfirm ? `<div class="bag-confirm" role="alertdialog" aria-modal="true" aria-label="Confirmar exclusão">
                <div class="bag-confirm-card"><strong>Excluir itens selecionados?</strong><p>A ação não pode ser desfeita. Os favoritos permanecerão salvos.</p>
                    <div><button class="gray" type="button" data-action="bag-delete-cancel">Cancelar</button><button class="red" type="button" data-action="bag-delete-confirm">Excluir</button></div>
                </div>
            </div>` : ""}
        `;
        renderBagResults();
        modalContent.classList.toggle("bag-details-open", Boolean(bagDetails));
        modalContent.scrollTop = scrollTop;
        if (detailHadFocus && bagDetails) {
            modalContent.querySelector('[data-action="bag-detail-close"]')?.focus({ preventScroll: true });
        }
    }

    async function loadBag() {
        const requestId = ++bagRequestId;
        bagLoading = true;
        bagStatus = "";
        render();
        try {
            const response = await fetch("/usuario_mochila", {
                credentials: "same-origin",
                cache: "no-store",
                headers: { Accept: "text/html" }
            });
            if (!response.ok) throw new Error(`A mochila respondeu com HTTP ${response.status}.`);
            const finalUrl = new URL(response.url, location.origin);
            if (finalUrl.origin !== location.origin || finalUrl.pathname !== "/usuario_mochila") {
                throw new Error("A sessão do DigiPets expirou ou a mochila redirecionou para outra página.");
            }
            const items = parseBagListing(await readSiteHtml(response));
            if (requestId !== bagRequestId) return;
            bagItems = items;
            const existingIds = new Set(items.map((item) => item.id));
            for (const id of bagSelectedIds) if (!existingIds.has(id)) bagSelectedIds.delete(id);
            if (!items.length) bagStatus = "Nenhum item foi encontrado. Se a mochila não estiver vazia, atualize novamente.";
        } catch (error) {
            if (requestId !== bagRequestId) return;
            console.error("[QOL - Digipets] Não foi possível carregar a mochila.", error);
            bagStatus = error.message || "Falha ao carregar a mochila.";
        } finally {
            if (requestId === bagRequestId) {
                bagLoading = false;
                render();
            }
        }
    }

    async function openBagDetails(itemId) {
        const item = bagItems.find((entry) => entry.id === itemId);
        if (!item || bagDetailsLoading || bagLoading) return;
        bagDetailsLoading = true;
        bagDetails = null;
        bagStatus = "Carregando detalhes…";
        render();
        try {
            const result = await requestBagJson("/ajax/mochila/detalhes.php", { id: item.id });
            if (typeof result.exibe !== "string" || typeof result.botoes !== "string") {
                throw new Error("O DigiPets retornou detalhes em um formato inesperado.");
            }
            const details = parseBagDetailMarkup(result.exibe);
            const actions = new DOMParser().parseFromString(result.botoes, "text/html");
            const quantityInput = actions.querySelector("#qnt, [name='qnt']");
            const equipButton = actions.querySelector("#equipar");
            const unequipButton = actions.querySelector("#desequipar");
            bagDetails = {
                id: item.id,
                name: item.name,
                description: details.description,
                image: details.image,
                canUse: Boolean(actions.querySelector("#usar")),
                canEquip: Boolean(equipButton && !equipButton.disabled && !equipButton.hidden && equipButton.style.display !== "none"),
                canUnequip: Boolean(unequipButton && !unequipButton.hidden && unequipButton.style.display !== "none"),
                equipAttempted: false,
                quantityMax: Math.max(1, item.quantity),
                quantity: Math.max(1, Math.min(item.quantity, Number(quantityInput?.value) || 1)),
                requiresPosition: details.requiresPosition,
                positions: details.positions
            };
            bagStatus = "";
        } catch (error) {
            console.error("[QOL - Digipets] Não foi possível carregar os detalhes do item.", error);
            bagStatus = error.message || "Falha ao carregar os detalhes do item.";
        } finally {
            bagDetailsLoading = false;
            render();
            if (bagDetails?.id === itemId && modalView === "bag") {
                modalContent.querySelector('[data-action="bag-detail-close"]')?.focus({ preventScroll: true });
            }
        }
    }

    function closeBagDetails() {
        const itemId = bagDetails?.id;
        bagDetails = null;
        renderBag();
        if (itemId) modalContent.querySelector(`[data-action="bag-details"][data-item-id="${itemId}"]`)?.focus({ preventScroll: true });
    }

    function handleBagDetailKeydown(event) {
        if (!bagDetails) return false;
        if (event.key === "Escape") {
            event.preventDefault();
            closeBagDetails();
            return true;
        }
        if (event.key !== "Tab") return false;
        const dialog = modalContent.querySelector("#bag-detail");
        const controls = [...dialog.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled)')];
        const index = controls.indexOf(shadow.activeElement);
        if (controls.length && (index < 0 || (event.shiftKey ? index === 0 : index === controls.length - 1))) {
            event.preventDefault();
            controls[event.shiftKey ? controls.length - 1 : 0].focus();
        }
        return true;
    }

    async function useBagItem(itemId) {
        const item = bagItems.find((entry) => entry.id === itemId);
        if (!item || !bagDetails || bagDetails.id !== itemId || bagLoading) return;
        const quantity = Number(modalContent.querySelector("#bag-use-quantity")?.value);
        if (!Number.isInteger(quantity) || quantity < 1 || quantity > item.quantity) {
            showToast(`Escolha uma quantidade entre 1 e ${item.quantity}.`);
            return;
        }
        const fields = { id: item.id, qnt: String(quantity) };
        const position = modalContent.querySelector('input[name="bag-target-position"]:checked')?.value || "";
        if (bagDetails.requiresPosition) {
            if (!bagDetails.positions.some((entry) => entry.value === position)) {
                showToast("Selecione o Digimon que receberá o item.");
                return;
            }
            fields.pos = position;
        }
        bagLoading = true;
        bagStatus = "Usando item…";
        renderBagResults();
        try {
            const result = await requestBagJson("/ajax/mochila/usar.php", fields);
            if (result.usou !== "s" || result.item_qnt === null || result.item_qnt === undefined
                || result.item_qnt === "" || !Number.isFinite(Number(result.item_qnt))) {
                throw new Error(typeof result.mensagem === "string" ? result.mensagem : "O DigiPets não confirmou o uso do item.");
            }
            bagDetails = null;
            bagSelectedIds.delete(item.id);
            await loadBag();
            bagStatus = "Item usado. Mochila atualizada.";
            render();
        } catch (error) {
            console.error("[QOL - Digipets] Não foi possível usar o item.", error);
            bagLoading = false;
            bagStatus = error.message || "Falha ao usar o item.";
            render();
        }
    }

    async function equipBagItem(itemId) {
        const details = bagDetails;
        if (!details || details.id !== itemId || !details.canEquip || details.equipAttempted || bagLoading) return;
        const position = modalContent.querySelector('input[name="bag-target-position"]:checked')?.value || "";
        if (!details.positions.some((entry) => entry.value === position)) {
            showToast("Selecione o Digimon que receberá o equipamento.");
            return;
        }
        details.equipAttempted = true;
        bagLoading = true;
        bagStatus = "Enviando solicitação de equipamento…";
        renderBag();
        try {
            const result = await requestBagJson("/ajax/mochila/equipar.php", { id: itemId, pos: position });
            const notice = typeof result.mensagem === "string"
                ? new DOMParser().parseFromString(result.mensagem, "text/html").body.textContent.replace(/\s+/g, " ").trim()
                : "";
            if (bagDetails === details) {
                bagStatus = `${notice ? `${notice} ` : ""}O resultado não foi confirmado. Confira o equipamento no jogo antes de tentar novamente.`;
            }
        } catch (error) {
            console.error("[QOL - Digipets] Não foi possível confirmar o equipamento.", error);
            if (bagDetails === details) {
                bagStatus = `${error.message || "Falha na solicitação."} Confira o equipamento no jogo antes de tentar novamente.`;
            }
        } finally {
            bagLoading = false;
            render();
        }
    }

    async function unequipBagItem(itemId) {
        const details = bagDetails;
        if (!details || details.id !== itemId || !details.canUnequip || bagLoading) return;
        bagLoading = true;
        bagStatus = "Desequipando item…";
        renderBag();
        try {
            const result = await requestBagJson("/ajax/mochila/desequipar.php", { id: itemId });
            const notice = typeof result.mensagem === "string"
                ? new DOMParser().parseFromString(result.mensagem, "text/html").body.textContent.replace(/\s+/g, " ").trim()
                : "";
            if (result.desequipado !== "s") throw new Error(notice || "O DigiPets não confirmou o desequipamento.");
            const item = bagItems.find((entry) => entry.id === itemId);
            if (item) item.equipped = false;
            bagDetails = null;
            bagStatus = notice || "Item desequipado.";
        } catch (error) {
            console.error("[DigiPets Helper] Não foi possível desequipar o item.", error);
            bagStatus = error.message || "Falha ao desequipar o item.";
        } finally {
            bagLoading = false;
            renderBag();
        }
    }

    async function deleteSelectedBagItems() {
        const ids = [...bagSelectedIds].filter((id) => bagItems.some((item) => item.id === id));
        if (!ids.length || bagLoading) return;
        bagLoading = true;
        bagDeleteConfirm = false;
        bagStatus = "Excluindo itens…";
        renderBag();
        try {
            const result = await requestBagJson("/ajax/mochila/apagar.php", { id: ids.join(",") });
            if (result.mochila_qnt === undefined || !Number.isFinite(Number(result.mochila_qnt))) {
                throw new Error("O DigiPets não confirmou a exclusão dos itens.");
            }
            for (const id of ids) bagSelectedIds.delete(id);
            await loadBag();
            bagStatus = `${ids.length} item(ns) excluído(s). Favoritos preservados.`;
            render();
        } catch (error) {
            console.error("[QOL - Digipets] Não foi possível excluir os itens selecionados.", error);
            bagLoading = false;
            bagStatus = error.message || "Falha ao excluir os itens.";
            render();
        }
    }

    function parseMailListing(html) {
        const parsed = new DOMParser().parseFromString(html, "text/html");
        return [...parsed.querySelectorAll(".messages-container .message-block")].map((block) => {
            const link = block.querySelector("a.message-link[href]");
            if (!link) return null;
            let url;
            try {
                url = new URL(link.getAttribute("href"), location.origin);
            } catch (error) {
                return null;
            }
            const id = url.searchParams.get("id") || "";
            if (url.origin !== location.origin || url.pathname !== "/usuario_correio_ler" || !/^\d+$/.test(id)) return null;
            const sender = block.querySelector(".avatar strong")?.textContent?.trim() || "Remetente desconhecido";
            const timestamp = block.querySelector(".avatar i")?.textContent?.trim() || "";
            const preview = block.querySelector(".msg-content")?.textContent?.trim().replace(/\s+/g, " ")
                || "Sem prévia disponível.";
            const avatar = resolveMailAvatar(block.querySelector(".avatar img")?.getAttribute("src") || "");
            const unreadBadge = parseInt(block.querySelector(".sidebar-comments")?.textContent || "", 10);
            return {
                id,
                sender,
                timestamp,
                preview,
                avatar,
                online: block.querySelector(".avatar")?.classList.contains("online") === true,
                unreadCount: block.classList.contains("unread") ? Math.max(1, unreadBadge || 0) : 0,
                summary: `${sender} ${timestamp} ${preview}`.trim().slice(0, 1000)
            };
        }).filter(Boolean);
    }

    function extractMailText(root) {
        const copy = root.cloneNode(true);
        copy.querySelectorAll(".date-time, .user-name, script, style, noscript").forEach((element) => element.remove());
        copy.querySelectorAll("img[src*='/stickers/']").forEach((image) => {
            const sticker = image.getAttribute("src").match(/\/stickers\/([^/?#]+)\.png/i)?.[1];
            image.replaceWith(sticker ? ` :${sticker}: ` : "");
        });
        copy.querySelectorAll("br").forEach((lineBreak) => lineBreak.replaceWith("\u0001"));
        copy.querySelectorAll("p, div, center, h1, h2, h3, h4, h5, h6, li, tr, blockquote").forEach((block) => {
            block.before("\u0002");
            block.after("\u0002");
        });
        return copy.textContent
            .replace(/\s+/g, " ")
            .replace(/ *\u0002 */g, "\n\n")
            .replace(/ *\u0001 */g, "\n")
            .replace(/\n{3,}/g, "\n\n")
            .trim();
    }

    function resolveMailAvatar(src) {
        if (!src) return "";
        try {
            const url = new URL(src, location.origin);
            return url.origin === location.origin ? url.href : "";
        } catch (error) {
            return "";
        }
    }

    function parseMailLogLine(line) {
        const text = line.textContent.replace(/\s+/g, " ").trim();
        const match = text.match(/^\d+\.\s*Obteve\s+(.+)$/);
        if (!match) return null;
        const rest = match[1].trim();
        const rawIcon = line.querySelector("img")?.getAttribute("src") || "";
        const icon = /^\/recursos\/img\/[\w\-./]+$/.test(rawIcon) ? rawIcon : "";
        if (/^[\d.]+$/.test(rest)) {
            return { name: /gemas/i.test(icon) ? "Gemas" : "Bits", quantity: Number(rest.replace(/\./g, "")), icon };
        }
        const named = rest.match(/^(.*?)\s*\(x(\d+)\)$/);
        return named
            ? { name: named[1], quantity: Number(named[2]), icon }
            : { name: rest, quantity: 1, icon };
    }

    function parseMailThreadMessage(node, unread) {
        const sender = node.querySelector(".user-name")?.textContent?.trim() || "Remetente desconhecido";
        const timestamp = node.querySelector(".date-time")?.textContent?.trim() || "";
        const body = node.querySelector(".conversation-text") || node;
        const base = {
            sender,
            timestamp,
            avatar: resolveMailAvatar(node.querySelector(".conversation-user img")?.getAttribute("src") || ""),
            online: node.querySelector(".conversation-user .avatar")?.classList.contains("online") === true,
            unread
        };
        const items = [...body.querySelectorAll("div")].map(parseMailLogLine).filter(Boolean);
        if (items.length) {
            return {
                ...base,
                kind: "log",
                title: body.querySelector("b")?.textContent?.trim() || "Log de obtenções",
                amount: "",
                text: "",
                items
            };
        }
        const heading = body.querySelector("h3");
        const title = heading?.textContent?.trim() || "";
        heading?.remove();
        return {
            ...base,
            kind: title ? "notice" : "text",
            title,
            amount: body.querySelector(".text-success")?.textContent?.trim() || "",
            text: extractMailText(body) || "Mensagem sem texto.",
            items: []
        };
    }

    function parseMailThread(parsed) {
        const nodes = [...parsed.querySelectorAll("#MsgScroll .conversation-single, #MsgScroll .unread-messageline")];
        if (!nodes.some((node) => node.classList.contains("conversation-single"))) {
            throw new Error("Não foi possível localizar as mensagens da conversa nesta resposta do DigiPets.");
        }
        let unread = false;
        return nodes.flatMap((node) => {
            if (node.classList.contains("unread-messageline")) {
                unread = true;
                return [];
            }
            return [parseMailThreadMessage(node, unread)];
        });
    }

    function mailLogTotals(items) {
        const totals = new Map();
        items.forEach((item) => {
            const current = totals.get(item.name) || { name: item.name, icon: item.icon, quantity: 0 };
            current.quantity += item.quantity;
            totals.set(item.name, current);
        });
        return [...totals.values()].sort((a, b) => b.quantity - a.quantity);
    }

    function formatMailLogQuantity(name, quantity) {
        const value = quantity.toLocaleString("pt-BR");
        return /^(Bits|Gemas)$/.test(name) ? value : `×${value}`;
    }

    function renderMailMessageBody(message) {
        if (message.kind === "log") {
            const totals = mailLogTotals(message.items);
            return `
                <div class="mail-log">
                    <div class="mail-chips">${totals.map((total) => `<span class="mail-chip">${total.icon ? `<img src="${escapeHtml(total.icon)}" alt="" loading="lazy">` : ""}${escapeHtml(total.name)} <b>${escapeHtml(formatMailLogQuantity(total.name, total.quantity))}</b></span>`).join("")}</div>
                    <details class="mail-log-details">
                        <summary>${escapeHtml(message.title)} · ver as ${message.items.length} obtenções</summary>
                        <ol>${message.items.map((item) => `<li>${escapeHtml(item.name)} ${escapeHtml(formatMailLogQuantity(item.name, item.quantity))}</li>`).join("")}</ol>
                    </details>
                </div>`;
        }
        if (message.kind === "notice") {
            return `
                <div class="mail-notice">
                    <strong>${escapeHtml(message.title)}</strong>
                    ${message.amount ? `<span class="mail-amount"><img src="/recursos/img/icones/bits.png" alt="">+${escapeHtml(message.amount)}</span>` : ""}
                    <div class="mail-message-body">${escapeHtml(message.text)}</div>
                </div>`;
        }
        return `<div class="mail-message-body">${escapeHtml(message.text)}</div>`;
    }

    function renderMailThreadMessage(message, previous) {
        const divider = message.unread && !previous?.unread
            ? '<div class="mail-divider" role="separator"><span>Mensagens não lidas</span></div>'
            : "";
        return `${divider}
            <article class="mail-message is-${message.kind}${message.unread ? " is-unread" : ""}">
                <div class="mail-message-meta"><span class="mail-person">${mailAvatar(message.sender, { src: message.avatar, online: message.online })}<strong>${escapeHtml(message.sender)}</strong></span><time>${escapeHtml(message.timestamp)}</time></div>
                ${renderMailMessageBody(message)}
            </article>`;
    }

    function buildMailReplyRequest(messageId, message) {
        if (!/^\d+$/.test(messageId)) throw new Error("ID de conversa inválido.");
        return {
            url: `/usuario_correio_ler?id=${encodeURIComponent(messageId)}&act=enviar`,
            options: {
                method: "POST",
                credentials: "same-origin",
                headers: {
                    Accept: "text/html",
                    "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8"
                },
                body: new URLSearchParams({ mensagem: message })
            }
        };
    }

    async function loadMail() {
        const requestId = ++mailRequestId;
        mailLoading = true;
        mailStatus = "";
        render();
        try {
            const response = await fetch("/usuario_correio", {
                credentials: "same-origin",
                cache: "no-store",
                headers: { Accept: "text/html" }
            });
            if (!response.ok) throw new Error(`O correio respondeu com HTTP ${response.status}.`);
            const finalUrl = new URL(response.url, location.origin);
            if (finalUrl.origin !== location.origin || finalUrl.pathname !== "/usuario_correio") {
                throw new Error("A sessão do DigiPets expirou ou as mensagens redirecionaram para outra página.");
            }
            const entries = parseMailListing(await readSiteHtml(response));
            if (requestId !== mailRequestId) return;
            mailEntries = entries;
            if (!entries.length) mailStatus = "Nenhuma mensagem encontrada.";
        } catch (error) {
            if (requestId !== mailRequestId) return;
            console.error("[QOL - Digipets] Não foi possível carregar o correio.", error);
            mailStatus = error.message || "Falha ao carregar as mensagens.";
        } finally {
            if (requestId === mailRequestId) {
                mailLoading = false;
                render();
            }
        }
    }

    function mailAvatar(name, { src = "", online = false } = {}) {
        const initial = [...String(name || "").trim()][0] || "?";
        const face = src ? `<img src="${escapeHtml(src)}" alt="">` : escapeHtml(initial.toLocaleUpperCase("pt-BR"));
        const dot = online ? '<i class="mail-avatar-dot" aria-hidden="true"></i>' : "";
        return `<span class="mail-avatar" aria-hidden="true">${face}${dot}</span>`;
    }

    function renderMail() {
        if (mailView === "compose") {
            modalContent.innerHTML = `
                <div class="mail-toolbar"><button class="gray" type="button" data-action="mail-back" ${mailSubmitting ? "disabled" : ""}>← Mensagens</button></div>
                <form class="mail-compose" id="mail-compose" novalidate>
                    <label>Destinatário<input id="mail-recipient" name="usuario" type="text" value="${escapeHtml(mailDraftRecipient)}" autocomplete="off" required></label>
                    <label>Mensagem<textarea id="mail-message" name="mensagem" rows="8" required>${escapeHtml(mailDraftMessage)}</textarea></label>
                    <div class="mail-status" role="status" aria-live="polite">${escapeHtml(mailStatus)}</div>
                    <button class="green" type="submit" data-action="mail-send" ${mailSubmitting ? "disabled" : ""}>${mailSubmitting ? "Enviando…" : "Enviar mensagem"}</button>
                </form>
            `;
            return;
        }
        if (mailView === "read" && mailMessage) {
            modalContent.innerHTML = `
                <div class="mail-toolbar"><button class="gray" type="button" data-action="mail-back" ${mailSubmitting ? "disabled" : ""}>← Mensagens</button></div>
                <section class="mail-reading" aria-label="Conversa">
                    <div class="mail-reading-head"><strong>Conversa · ${escapeHtml(mailMessage.title)}</strong><small>${mailMessage.messages.length} mensagem(ns)</small></div>
                    <div class="mail-thread">${mailMessage.messages.map((message, index) => renderMailThreadMessage(message, mailMessage.messages[index - 1])).join("")}</div>
                    <form class="mail-reply" id="mail-reply" novalidate>
                        <label for="mail-reply-message">Responder</label>
                        <div class="mail-stickers" role="group" aria-label="Inserir figurinha">
                            ${MAIL_STICKERS.map((sticker) => `<button class="mail-sticker" type="button" data-action="mail-sticker" data-sticker="${sticker}" title="Inserir :${sticker}:" aria-label="Inserir figurinha ${sticker}" ${mailSubmitting ? "disabled" : ""}><img src="/recursos/img/stickers/${sticker}.png" alt="" loading="lazy"></button>`).join("")}
                        </div>
                        <textarea id="mail-reply-message" name="mensagem" rows="4" placeholder="Escreva sua resposta..." required ${mailSubmitting ? "disabled" : ""}>${escapeHtml(mailReplyDraft)}</textarea>
                        <div class="mail-status" role="status" aria-live="polite">${escapeHtml(mailStatus)}</div>
                        <button class="green" type="submit" data-action="mail-reply-send" ${mailSubmitting ? "disabled" : ""}>${mailSubmitting ? "Enviando…" : "Enviar resposta"}</button>
                    </form>
                </section>
            `;
            return;
        }
        const query = normalizeBagItemName(mailSearch);
        const visible = mailEntries.filter((entry) => normalizeBagItemName(entry.summary).includes(query));
        const unreadCount = mailEntries.reduce((total, entry) => total + entry.unreadCount, 0);
        modalContent.innerHTML = `
            <div class="mail-toolbar">
                <input id="mail-search" type="search" value="${escapeHtml(mailSearch)}" placeholder="Pesquisar mensagens..." aria-label="Pesquisar mensagens">
                <button class="gray" type="button" data-action="mail-compose">✎ Nova mensagem</button>
                <button class="gray" type="button" data-action="mail-refresh" ${mailLoading ? "disabled" : ""}>↻ Atualizar</button>
            </div>
            <div class="mail-status" role="status" aria-live="polite">${escapeHtml(mailLoading ? "Atualizando mensagens…" : mailStatus || `${visible.length} mensagem(ns)${unreadCount ? ` · ${unreadCount} não lida(s)` : ""}.`)}</div>
            <div class="mail-list">${visible.length ? visible.map((entry) => `
                <article class="mail-entry${entry.unreadCount ? " is-unread" : ""}">
                    <div class="mail-entry-main">
                        <div class="mail-entry-meta"><span class="mail-person">${mailAvatar(entry.sender, { src: entry.avatar, online: entry.online })}<strong>${escapeHtml(entry.sender)}</strong>${entry.unreadCount ? `<span class="mail-badge">${entry.unreadCount} não lida(s)</span>` : ""}</span><time>${escapeHtml(entry.timestamp)}</time></div>
                        <p class="mail-entry-preview">${escapeHtml(entry.preview)}</p>
                    </div>
                    <button class="gray" type="button" data-action="mail-read" data-message-id="${escapeHtml(entry.id)}" aria-label="Abrir conversa com ${escapeHtml(entry.sender)}">Ver conversa</button>
                </article>`).join("") : '<div class="modal-empty">Nenhuma mensagem corresponde à pesquisa.</div>'}</div>
        `;
    }

    async function fetchMailThread(messageId) {
        if (!/^\d+$/.test(messageId)) throw new Error("ID de conversa inválido.");
        const requestUrl = `/usuario_correio_ler?id=${encodeURIComponent(messageId)}`;
        const response = await fetch(requestUrl, {
            credentials: "same-origin",
            cache: "no-store",
            headers: { Accept: "text/html" }
        });
        if (!response.ok) throw new Error(`A mensagem respondeu com HTTP ${response.status}.`);
        const finalUrl = new URL(response.url || requestUrl, location.origin);
        if (finalUrl.origin !== location.origin
            || finalUrl.pathname !== "/usuario_correio_ler"
            || finalUrl.searchParams.get("id") !== messageId) {
            throw new Error("A sessão expirou ou o DigiPets não abriu a conversa solicitada.");
        }
        const parsed = new DOMParser().parseFromString(await readSiteHtml(response), "text/html");
        parsed.querySelectorAll("script, style, noscript, nav, header, footer, form")
            .forEach((element) => element.remove());
        return parseMailThread(parsed);
    }

    async function openMailMessage(messageId) {
        if (!/^\d+$/.test(messageId) || mailLoading) return;
        if (mailMessage?.id !== messageId) mailReplyDraft = "";
        mailLoading = true;
        mailStatus = "Abrindo mensagem…";
        render();
        try {
            const messages = await fetchMailThread(messageId);
            const entry = mailEntries.find((item) => item.id === messageId);
            if (entry) entry.unreadCount = 0;
            mailMessage = {
                id: messageId,
                title: entry?.sender || messages.at(-1)?.sender || "Conversa",
                messages
            };
            mailView = "read";
            mailStatus = "";
        } catch (error) {
            console.error("[QOL - Digipets] Não foi possível abrir a mensagem.", error);
            mailStatus = error.message || "Falha ao abrir a mensagem.";
        } finally {
            mailLoading = false;
            render();
        }
    }

    async function sendMailMessage() {
        const recipient = modalContent.querySelector("#mail-recipient")?.value.trim() || "";
        const message = modalContent.querySelector("#mail-message")?.value || "";
        if (!recipient || !message.trim() || mailSubmitting) {
            showToast("Informe o destinatário e escreva a mensagem.");
            return;
        }
        mailDraftRecipient = recipient;
        mailDraftMessage = message;
        mailSubmitting = true;
        mailStatus = "Enviando mensagem…";
        render();
        try {
            await fetch("/usuario_correio_criar?act=enviar", {
                method: "POST",
                credentials: "same-origin",
                headers: {
                    Accept: "text/html",
                    "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8"
                },
                body: new URLSearchParams({ usuario: recipient, mensagem: message })
            });
        } catch (error) {
            console.error("[QOL - Digipets] Não foi possível enviar a mensagem.", error);
        }
        mailDraftRecipient = "";
        mailDraftMessage = "";
        mailStatus = "";
        mailView = "list";
        mailSubmitting = false;
        render();
        await loadMail();
    }

    async function sendMailReply() {
        const message = modalContent.querySelector("#mail-reply-message")?.value || mailReplyDraft;
        if (!mailMessage?.id || !message.trim() || mailSubmitting) {
            if (!mailMessage?.id || !message.trim()) showToast("Escreva uma resposta antes de enviar.");
            return;
        }
        mailReplyDraft = message;
        const thread = mailMessage;
        const messageId = thread.id;
        mailSubmitting = true;
        mailStatus = "Enviando resposta…";
        renderMail();
        try {
            const request = buildMailReplyRequest(messageId, message);
            const response = await fetch(request.url, request.options);
            if (!response.ok) throw new Error(`O correio respondeu com HTTP ${response.status}.`);
            const finalUrl = new URL(response.url || request.url, location.origin);
            if (finalUrl.origin !== location.origin) {
                throw new Error("O DigiPets redirecionou o envio para outra origem.");
            }
            if (!response.redirected) {
                const parsed = new DOMParser().parseFromString(await readSiteHtml(response), "text/html");
                const notice = parsed.querySelector(".alert-danger, .text-danger, [role='alert']")?.textContent?.trim();
                if (notice) throw new Error(notice);
            }
            if (mailMessage === thread) mailStatus = "Atualizando conversa…";
            const updatedMessages = await fetchMailThread(messageId);
            thread.messages = updatedMessages;
            if (mailMessage === thread) {
                mailReplyDraft = "";
                mailStatus = "";
            }
            const latest = updatedMessages[updatedMessages.length - 1];
            const entry = mailEntries.find((item) => item.id === messageId);
            if (entry) {
                entry.sender = latest.sender;
                entry.timestamp = latest.timestamp;
                entry.preview = latest.text.replace(/\s+/g, " ").slice(0, 240);
                entry.summary = `${entry.sender} ${entry.timestamp} ${entry.preview}`.trim();
            }
        } catch (error) {
            console.error("[QOL - Digipets] Não foi possível enviar ou atualizar a conversa.", error);
            if (mailMessage === thread) {
                const detail = error.message || "Falha ao responder.";
                mailStatus = detail.includes("Confira a conversa antes de reenviar")
                    ? detail
                    : `${detail} Confira a conversa antes de reenviar.`;
            }
        } finally {
            mailSubmitting = false;
            if (mailMessage === thread && mailView === "read" && modalView === "mail") renderMail();
        }
    }

    function renderShopInfo([label, value, note = "", wide = false]) {
        if (!value) return "";
        return `<div class="shop-info${wide ? " wide" : ""}"><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}${note ? `<small>${escapeHtml(note)}</small>` : ""}</dd></div>`;
    }

    function renderShopDetailsPanel(product) {
        const details = product.details;
        const infos = [
            ["Nível", details.level],
            ["Atitude", details.attitude, "", true]
        ];
        return `
            <header class="shop-details-head">
                <div>
                    <strong class="shop-details-title">${escapeHtml(product.name)}</strong>
                    ${product.tierName ? `<span class="shop-details-rank">Rank ${escapeHtml(product.tierName)}</span>` : ""}
                </div>
                <button class="gray shop-details-close" type="button" data-action="shop-details-close">Fechar</button>
            </header>
            ${details.bp ? `<div class="shop-details-bp"><span>Battle Power</span><strong>${escapeHtml(details.bp)}</strong></div>` : ""}
            <dl class="shop-details-grid">${infos.map(renderShopInfo).join("")}</dl>
        `;
    }

    function hideShopDetails() {
        if (shopDetailsLayer.hidden) return;
        const wasSheet = shopDetailsLayer.dataset.mode === "sheet";
        shopDetailsLayer.hidden = true;
        shopDetailsPanel.replaceChildren();
        shopDetailsId = "";
        if (wasSheet && shopDetailsTrigger?.isConnected) shopDetailsTrigger.focus();
        shopDetailsTrigger = null;
    }

    function showShopDetails(product, mode) {
        shopDetailsId = product.id;
        shopDetailsLayer.dataset.mode = mode;
        shopDetailsPanel.removeAttribute("style");
        shopDetailsPanel.innerHTML = renderShopDetailsPanel(product);
        shopDetailsLayer.hidden = false;
    }

    function positionShopDetailsHover(card) {
        const rect = card.getBoundingClientRect();
        const { offsetWidth: width, offsetHeight: height } = shopDetailsPanel;
        const gap = 8;
        let left = rect.right + gap;
        if (left + width > window.innerWidth - gap) left = rect.left - width - gap;
        left = Math.min(Math.max(gap, left), window.innerWidth - width - gap);
        const top = Math.min(Math.max(gap, rect.top), window.innerHeight - height - gap);
        shopDetailsPanel.style.left = `${left}px`;
        shopDetailsPanel.style.top = `${top}px`;
    }

    function renderShop() {
        if (shopDetailsLayer.dataset.mode === "hover") hideShopDetails();
        const query = featureSearch.trim().toLocaleLowerCase("pt-BR");
        const products = shopProducts.filter((item) => item.name.toLocaleLowerCase("pt-BR").includes(query));
        modalContent.innerHTML = `
            <nav class="shop-tabs" aria-label="Categoria da loja">
                <button type="button" class="${state.shopType === "1" ? "selected" : ""}" data-action="shop-tab" data-type="1">🐉 Digimons</button>
                <button type="button" class="${state.shopType === "2" ? "selected" : ""}" data-action="shop-tab" data-type="2">🧰 Itens</button>
            </nav>
            <div class="shop-tools">
                <input class="search" id="feature-search" type="search" placeholder="🔎 Pesquisar nesta página" value="${escapeHtml(featureSearch)}">
                <select id="shop-filter" aria-label="Ordenar produtos">${getShopFilterOptions(state.shopType).map((item) => `<option value="${escapeHtml(item.value)}" ${item.value === state.shopFilter ? "selected" : ""}>${escapeHtml(item.label)}</option>`).join("")}</select>
                <button class="gray" type="button" data-action="shop-refresh" ${featureBusy ? "disabled" : ""}>↻ Atualizar</button>
            </div>
            <div class="shop-status" role="status">${escapeHtml(featureStatus)}</div>
            <div class="shop-grid">${products.map((item) => `<article class="shop-card"${item.details ? ` data-shop-details="${escapeHtml(item.id)}"` : ""}>
                ${item.image ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}">` : '<div class="modal-empty">Imagem indisponível</div>'}
                <div class="shop-name">${escapeHtml(item.name)}</div>
                ${item.tierName ? `<div class="shop-rank"><span>Rank ${escapeHtml(item.tierName)}</span></div>` : '<div class="shop-rank"> </div>'}
                <div class="shop-price">${escapeHtml(item.price)} bits</div>
                <div class="shop-ratings">
                    <button class="gray" type="button" data-action="shop-vote" data-vote="like" data-id="${escapeHtml(item.id)}" ${shopVotesPending.has(item.id) ? "disabled" : ""}>👍 ${escapeHtml(item.likes)}</button>
                    <button class="gray" type="button" data-action="shop-vote" data-vote="dislike" data-id="${escapeHtml(item.id)}" ${shopVotesPending.has(item.id) ? "disabled" : ""}>👎 ${escapeHtml(item.dislikes)}</button>
                </div>
                <button class="green" type="button" data-action="shop-buy" data-id="${escapeHtml(item.id)}" ${item.own || shopPurchasePending || featureBusy ? "disabled" : ""}>${item.own ? "Sua oferta" : "Comprar"}</button>
                ${item.details ? `<button class="gray shop-details-toggle" type="button" data-action="shop-details" data-id="${escapeHtml(item.id)}">ℹ️ Detalhes</button>` : ""}
            </article>`).join("") || `<div class="modal-empty">${featureBusy ? "Carregando produtos..." : "Nenhum produto encontrado nesta página."}</div>`}</div>
            <footer class="shop-pager"><button class="gray" type="button" data-action="shop-prev" ${state.shopPage <= 1 || featureBusy ? "disabled" : ""}>← Anterior</button><span>Página ${state.shopPage} de ${shopTotalPages}</span><button class="gray" type="button" data-action="shop-next" ${state.shopPage >= shopTotalPages || featureBusy ? "disabled" : ""}>Próxima →</button></footer>
            <div class="shop-confirm" ${shopConfirmProduct ? "" : "hidden"}>
                ${shopConfirmProduct ? `<div class="shop-confirm-card" role="alertdialog" aria-modal="true" aria-labelledby="shop-confirm-title">
                    <h3 id="shop-confirm-title">Confirmar compra</h3>
                    <p>Deseja comprar <strong>${escapeHtml(shopConfirmProduct.name)}</strong> por <strong>${escapeHtml(shopConfirmProduct.price)} bits</strong>?</p>
                    <div class="shop-confirm-actions"><button class="gray" type="button" data-action="shop-cancel">Cancelar</button><button class="green" type="button" data-action="shop-confirm">Confirmar compra</button></div>
                </div>` : ""}
            </div>
        `;
    }

    async function fetchEpisode(episode, signal) {
        const response = await fetch(`/estagios?episodio=${encodeURIComponent(episode)}`, {
            credentials: "same-origin",
            cache: "no-store",
            signal
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const result = readEpisodePage(await response.text(), episode);
        applyEpisode(result);
        return result;
    }

    async function refreshStageCooldown(stageId) {
        if (syncRunning || digitamaSyncRunning || stageCooldownSyncRunning || bossRushAdvanceRunning || marketScanRunning) {
            showToast("Já existe uma consulta de cooldown em andamento. Aguarde ela terminar.");
            return;
        }
        const episode = getEpisodeForStage(stageId);
        if (!EPISODE_IDS.includes(episode)) {
            showToast("Não foi possível localizar o episódio deste estágio no mapa integrado.");
            return;
        }
        if (!isSafeSyncPage()) {
            showToast("Consulte o cooldown fora da batalha e das páginas de coleta.");
            return;
        }

        stageCooldownSyncRunning = true;
        stageCooldownRefreshStage = String(stageId);
        featureStatus = `Consultando o cooldown do estágio ${stageId} no episódio ${episode}…`;
        render();
        await waitForSyncGap();
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT);
        lastSyncRequestAt = Date.now();
        try {
            await fetchEpisode(episode, controller.signal);
            saveState();
            featureStatus = `Cooldown atualizado pelo jogo · episódio ${episode}.`;
            showToast(featureStatus);
        } catch (error) {
            const message = error?.name === "AbortError" ? "tempo esgotado" : (error?.message || "falha inesperada");
            console.error(`[QOL - Digipets] Não foi possível atualizar o cooldown do estágio ${stageId}.`, error);
            featureStatus = `Falha ao consultar o estágio ${stageId}: ${message}.`;
            showToast(featureStatus);
        } finally {
            clearTimeout(timeout);
            stageCooldownSyncRunning = false;
            stageCooldownRefreshStage = "";
            if (panel.classList.contains("open")) render();
        }
    }

    function getCoverage() {
        return EPISODE_IDS.filter((episode) => state.episodes[String(episode)]).length;
    }

    function renderHome() {
        loadMarketNotifications();
        content.innerHTML = `
            <p class="intro">Qualidade de vida para o DigiPets: navega\u00e7ão de bosses e Digitamas, envio à DigiFarm, loja e contadores.</p>
            <div class="home-grid">
                <button class="home-link" type="button" data-action="view-stages"><span><strong>🗺️ Mapas e estágios</strong><small>${Object.keys(state.stages).length} estágio(s) no mapa · ${getCoverage()}/${EPISODE_IDS.length} episódios conhecidos</small></span><b>›</b></button>
                <button class="home-link" type="button" data-action="view-bosses"><span><strong>⚔️ Boss Rush</strong><small>${BOSS_CATALOG.length} bosses no catálogo · alarmes, favoritos e ignorar</small></span><b>›</b></button>
                <button class="home-link" type="button" data-action="view-digitamas"><span><strong>🥚 Digitamas</strong><small>Consultar cooldowns e abrir estágios</small></span><b>›</b></button>
                <button class="home-link" type="button" data-action="view-digifarm"><span><strong>🏡 Enviar à DigiFarm</strong><small>Selecionar ovos e enviar para uma incubadora livre</small></span><b>›</b></button>
                <button class="home-link" type="button" data-action="view-market-tracker"><span><strong>📈 MT · Market Tracker</strong><small>Alertas de preço para Digimons e itens</small></span><b>›</b><span class="market-notification" ${marketBadgeCount ? "" : "hidden"} aria-label="${marketBadgeCount} anúncio(s) correspondentes">${marketBadgeCount > 99 ? "99+" : marketBadgeCount}</span></button>
                <button class="home-link" type="button" data-action="view-shop"><span><strong>🛒 Loja Black Trader</strong><small>Pesquisar produtos e comprar com confirma\u00e7ão</small></span><b>›</b></button>
                <button class="home-link" type="button" data-action="view-fashion"><span><strong>👕 Trocar Costume</strong><small>Escolher roupa e guardar favoritos</small></span><b>›</b></button>
                <button class="home-link" type="button" data-action="view-party"><span><strong>👥 Editar Party</strong><small>Trocar membros, remover Digimons e ativar forma\u00e7ão</small></span><b>›</b></button>
                <button class="home-link" type="button" data-action="view-bag"><span><strong>🎒 Mochila</strong><small>Pesquisar, favoritar, usar ou excluir itens sem sair da página</small></span><b>›</b></button>
                <button class="home-link" type="button" data-action="view-mail"><span><strong>✉️ Mensagens</strong><small>Ler e enviar mensagens nesta janela</small></span><b>›</b></button>
                <button class="home-link" type="button" data-action="view-settings"><span><strong>⚙️ Configura\u00e7ões</strong><small>Skin do countdown, sincroniza\u00e7ão e popups</small></span><b>›</b></button>
            </div>
        `;
    }

    function updateCountdowns() {
        for (const element of content.querySelectorAll("[data-expiry]")) {
            const expiresAt = Number(element.dataset.expiry) || 0;
            const remaining = Math.ceil((expiresAt - Date.now()) / 1000);
            const unknown = element.dataset.unknown === "true";
            const stale = element.dataset.stale === "true";
            const available = !unknown && !stale && (element.dataset.available === "true" || remaining <= 0);
            element.textContent = stale
                ? (element.dataset.staleLabel || "CD não atualizado")
                : unknown ? "CD n/d" : formatRemaining(remaining);
            const stageCard = element.closest(".stage-card");
            const featureCard = element.closest(".feature-card");
            const start = stageCard?.querySelector('[data-action="start-stage"]')
                || featureCard?.querySelector('[data-action="feature-start"], [data-action="refresh-stage-cooldown"]');
            if (start) {
                if (featureCard) {
                    const canRefresh = stale || unknown;
                    const refreshing = stageCooldownSyncRunning
                        && stageCooldownRefreshStage === element.dataset.stage;
                    start.dataset.action = canRefresh ? "refresh-stage-cooldown" : "feature-start";
                    start.disabled = canRefresh ? refreshing : !available;
                    start.textContent = available
                        ? "⚔️ Come\u00e7ar"
                        : canRefresh ? refreshing ? "Consultando…" : "Atualizar CD" : "⏳ Em cooldown";
                } else {
                    start.disabled = !available;
                    start.textContent = available
                        ? "⚔️ Entrar"
                        : stale || unknown ? "CD n/d" : "⏳ Em cooldown";
                }
            }
        }
    }

    function renderStages() {
        const query = searchQuery.trim().toLocaleLowerCase("pt-BR");
        const stages = Object.values(state.stages)
            .filter((stage) => stage && /^\d+$/.test(String(stage.stage)))
            .filter((stage) => !query || `${stage.name} ${stage.stage} ${stage.episode}`
                .toLocaleLowerCase("pt-BR").includes(query))
            .sort((left, right) =>
                Number(state.favoriteStages.includes(String(right.stage)))
                    - Number(state.favoriteStages.includes(String(left.stage)))
                || Number(right.isBoss) - Number(left.isBoss)
                || Number(left.stage) - Number(right.stage));
        content.innerHTML = `
            <div class="toolbar"><button class="gray" data-action="home">← Início</button><strong>Mapas e estágios</strong><div class="toolbar-actions">
                <button class="gray" data-action="import-sync">⬆ Importar sync</button>
                <button class="gray" data-action="export-sync" ${Object.keys(state.episodes).length ? "" : "disabled"}>⬇ Exportar</button>
                <button class="green" data-action="sync-stages" ${marketScanRunning || syncRunning || digitamaSyncRunning || stageCooldownSyncRunning || bossRushAdvanceRunning ? "disabled" : ""}>${syncRunning ? "Sincronizando…" : "Atualizar mapas"}</button>
            </div></div>
            <p class="intro">O mapeamento de episódios e estágios já vem integrado. Use <b>Mapa</b> para consultar o jogo e atualizar os cooldowns; importar um sync é opcional.</p>
            <input class="search" id="stage-search" type="search" placeholder="Buscar por nome, estágio ou episódio" value="${escapeHtml(searchQuery)}">
            <div class="status" role="status">${escapeHtml(syncStatus || `${stages.length} estágio(s) · ${getCoverage()}/${EPISODE_IDS.length} episódios mapeados.`)}</div>
            <div class="stage-list">${stages.length ? stages.map((stage) => {
                const stageId = String(stage.stage);
                const expiry = Number(stage.expiresAt) || 0;
                const fresh = Date.now() - Number(stage.checkedAt || 0) <= STAGE_FRESH_MS;
                const unknown = !stage.available && !stage.remainingKnown;
                const available = fresh
                    && (Boolean(stage.available) || (stage.remainingKnown && (!expiry || expiry <= Date.now())));
                const favorite = state.favoriteStages.includes(stageId);
                return `<article class="stage-card">
                    <div class="stage-name"><strong>${escapeHtml(stage.name)}${stage.isBoss ? " · Boss" : ""}</strong><small>Estágio ${escapeHtml(stageId)} · Episódio ${escapeHtml(stage.episode || "?")}${stage.bp ? ` · BP ${escapeHtml(stage.bp)}` : ""}</small><small class="stage-drops">🎁 ${escapeHtml(formatStageDrops(stage))}</small></div>
                    <div class="stage-actions">
                        <span class="stage-time ${state.countdownSkin ? "skin" : ""}" data-expiry="${expiry}" data-available="${Boolean(stage.available)}" data-unknown="${unknown}" data-stale="${!fresh}">${escapeHtml(!fresh ? "CD não atualizado" : unknown ? "CD n/d" : formatRemaining((expiry - Date.now()) / 1000))}</span>
                        <button class="favorite-action" type="button" data-action="favorite-stage" data-stage="${escapeHtml(stageId)}" aria-pressed="${favorite}" title="${favorite ? "Remover favorito" : "Favoritar"}"><span class="favorite-star" aria-hidden="true">★</span></button>
                        <button class="stage-map-button" type="button" data-action="open-episode" data-episode="${escapeHtml(stage.episode || "")}" ${stage.episode ? "" : "disabled"}>🗺️ Mapa</button>
                        <button class="green" type="button" data-action="start-stage" data-stage="${escapeHtml(stageId)}" ${available ? "" : "disabled"}>${available ? "⚔️ Entrar" : fresh && stage.remainingKnown ? "Em cooldown" : "CD n/d"}</button>
                    </div>
                </article>`;
            }).join("") : '<div class="status">O mapa integrado ainda não contém estágios. Atualize o userscript e tente novamente.</div>'}</div>
        `;
    }

    function renderSettings() {
        const popupState = state.blockRepeatingPopups ? "Ativado" : "Desativado";
        content.innerHTML = `
            <div class="toolbar"><button class="gray" data-action="home">← Início</button><strong>Configura\u00e7ões</strong></div>
            <div class="config-row">
                <div class="config-copy"><strong>Skin do countdown</strong><small>Real\u00e7a os contadores com o tema digital do QOL.</small></div>
                <button class="switch ${state.countdownSkin ? "green" : "gray"}" type="button" role="switch" aria-checked="${state.countdownSkin}" data-action="toggle-countdown-skin">${state.countdownSkin ? "Ativada" : "Desativada"}</button>
            </div>
            <div class="config-row">
                <div class="config-copy"><strong>Bloquear popups repetitivos</strong><small>Oculta avisos repetidos de ovos chocados e experiência recebida.</small></div>
                <button class="switch ${state.blockRepeatingPopups ? "green" : "gray"}" type="button" role="switch" aria-checked="${state.blockRepeatingPopups}" data-action="toggle-popups">${popupState}</button>
            </div>
            <div class="config-row">
                <div class="config-copy"><strong>Sincronizar estágios</strong><small>O mapeamento já vem integrado. Consulta até ${SYNC_BATCH_SIZE} episódios por execu\u00e7ão, com intervalo entre pedidos; execute novamente para atualizar o restante.</small></div>
                <button class="green" type="button" data-action="sync-stages" ${marketScanRunning || syncRunning || digitamaSyncRunning || stageCooldownSyncRunning || bossRushAdvanceRunning ? "disabled" : ""}>${syncRunning ? "Sincronizando…" : "Atualizar mapas"}</button>
            </div>
            <section class="config-row sync-config">
                <div class="config-copy"><strong>Sync opcional</strong><small>Importe ou exporte um JSON para compartilhar dados. O mapa necessário para navegação e cooldowns já está integrado ao userscript.</small></div>
                <div class="sync-tools">
                    <button class="gray" type="button" data-action="import-sync" ${importRunning ? "disabled" : ""}>⬆ Importar sync</button>
                    <button class="gray" type="button" data-action="export-sync" ${Object.keys(state.episodes).length ? "" : "disabled"}>⬇ Exportar sync</button>
                </div>
            </section>
            <div class="status" role="status">${escapeHtml(syncStatus || `${getCoverage()}/${EPISODE_IDS.length} episódios mapeados · ${Object.keys(state.stages).length} estágio(s) conhecidos.`)}</div>
        `;
    }

    function renderDigifarm() {
        const slotOptions = farmSlots.map((slot) =>
            `<option value="${escapeHtml(slot)}" ${farmSelectedSlot === slot ? "selected" : ""}>Incubadora ${escapeHtml(slot)}</option>`
        ).join("");
        const digitamaOptions = farmDigitamas.map((digitama) =>
            `<option value="${escapeHtml(digitama.value)}" ${farmSelectedDigitama === digitama.value ? "selected" : ""}>${escapeHtml(digitama.label)}</option>`
        ).join("");
        const digitamaList = farmDigitamas.length
            ? `<ul class="farm-digitama-list">${farmDigitamas.map((digitama) => `
                <li><button class="farm-digitama-item" type="button" data-action="farm-select-digitama" data-digitama="${escapeHtml(digitama.value)}" aria-pressed="${farmSelectedDigitama === digitama.value}" ${farmLoading || farmSubmitting ? "disabled" : ""}>${escapeHtml(digitama.label)}</button></li>
            `).join("")}</ul>`
            : `<div class="status">${farmLoading ? "Carregando os Digitamas desta incubadora…" : "Nenhum Digitama disponível nesta incubadora."}</div>`;
        content.innerHTML = `
            <div class="toolbar">
                <button class="gray" type="button" data-action="home">← Início</button>
                <strong>🏡 Enviar à DigiFarm</strong>
                <div class="toolbar-actions">
                    <button class="gray" type="button" data-action="farm-refresh-slots" ${farmSlotsLoading || farmLoading || farmSubmitting ? "disabled" : ""}>${farmSlotsLoading ? "Atualizando…" : "Atualizar incubadoras"}</button>
                </div>
            </div>
            <p class="intro">Escolha uma incubadora livre, atualize os Digitamas disponíveis e envie um ovo para iniciar a incubação.</p>
            <div class="farm-form">
                <label for="farm-slot">Incubadora
                    <select id="farm-slot" ${farmSlotsLoading || farmLoading || farmSubmitting || !farmSlots.length ? "disabled" : ""}>
                        ${slotOptions || '<option value="">Nenhuma incubadora disponível</option>'}
                    </select>
                </label>
                <label for="farm-digitama">Digitama disponível
                    <select id="farm-digitama" ${farmLoading || farmSlotsLoading || farmSubmitting || !farmDigitamas.length ? "disabled" : ""}>
                        ${digitamaOptions || '<option value="0">Nenhum Digitama disponível</option>'}
                    </select>
                </label>
                <div class="farm-actions">
                    <button class="gray" type="button" data-action="farm-refresh-eggs" ${farmLoading || farmSlotsLoading || farmSubmitting || !farmSelectedSlot ? "disabled" : ""}>${farmLoading ? "Atualizando ovos…" : "Atualizar ovos"}</button>
                    <button class="green" type="button" data-action="farm-send" ${farmLoading || farmSlotsLoading || farmSubmitting || !farmSelectedSlot || !farmDigitamas.some((item) => item.value === farmSelectedDigitama) ? "disabled" : ""}>${farmSubmitting ? "Enviando…" : "Enviar à incubadora"}</button>
                </div>
                <div class="status" role="status" aria-live="polite">${escapeHtml(farmStatus || "As incubadoras livres e desbloqueadas aparecem na lista.")}</div>
                <section class="farm-inventory" aria-label="Digitamas disponíveis">
                    <div class="farm-inventory-head"><strong>🥚 Digitamas disponíveis</strong><small>${farmLoading ? "Atualizando lista…" : `${farmDigitamas.length} ovo(s)`}</small></div>
                    ${digitamaList}
                </section>
            </div>
        `;
    }

    function updateFarmDigitamaSelection() {
        const select = content.querySelector("#farm-digitama");
        if (select) select.value = farmSelectedDigitama;
        for (const button of content.querySelectorAll(".farm-digitama-item")) {
            button.setAttribute("aria-pressed", String(button.dataset.digitama === farmSelectedDigitama));
        }
    }

    async function fetchFarmRequest(url, options = {}) {
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT);
        try {
            return await fetch(url, {
                ...options,
                credentials: "same-origin",
                cache: "no-store",
                signal: controller.signal
            });
        } catch (error) {
            if (error?.name === "AbortError") {
                throw new Error("A consulta à DigiFarm demorou demais. Tente novamente.");
            }
            throw error;
        } finally {
            clearTimeout(timeout);
        }
    }

    async function loadFarmUserId(forceRefresh = false) {
        if (farmUserIdLoading) throw new Error("A identificação da conta já está em andamento.");
        if (farmUserId && !forceRefresh) return farmUserId;
        farmUserIdLoading = true;
        try {
            const response = await fetchFarmRequest("/usuario_perfil");
            if (!response.ok) throw new Error(`Erro HTTP ${response.status}`);
            const profileHtml = await response.text();
            const profile = new DOMParser().parseFromString(profileHtml, "text/html");
            const userName = profile.querySelector(".UsuarioNome")?.textContent || "";
            const match = userName.match(/\bID\s*#\s*(\d+)\b/i);
            if (!match) throw new Error("Não foi possível identificar a conta no perfil do DigiPets.");
            farmUserId = match[1];
            return farmUserId;
        } finally {
            farmUserIdLoading = false;
        }
    }

    async function fetchFarmSlots(forceUserIdRefresh = false) {
        const uid = await loadFarmUserId(forceUserIdRefresh);
        const response = await fetchFarmRequest("/ajax/dp-digifarm-carregar.php", {
            method: "POST",
            headers: { "X-Requested-With": "XMLHttpRequest" },
            body: new URLSearchParams({ uid })
        });
        if (!response.ok) throw new Error(`Erro HTTP ${response.status}`);
        const result = await response.json();
        if (result.possuifarm !== "s" || typeof result.incubadoras !== "string") {
            throw new Error("O jogo não retornou os dados da DigiFarm.");
        }
        const farm = new DOMParser().parseFromString(result.incubadoras, "text/html");
        return [...new Set(Array.from(farm.querySelectorAll("a[onclick]"))
            .map((link) => link.getAttribute("onclick")?.match(/boxAdicionaDigitama\(\s*(\d+)\s*\)/)?.[1] || "")
            .filter(Boolean))];
    }

    function parseFarmDigitamas(listHtml) {
        const parsed = new DOMParser().parseFromString(String(listHtml || ""), "text/html");
        const select = parsed.querySelector('select[name="digitama"]');
        if (!select) throw new Error("O jogo não retornou a lista de Digitamas.");
        return Array.from(select.options)
            .filter((option) => /^\d+$/.test(option.value) && option.value !== "0")
            .map((option) => ({ value: option.value, label: option.textContent.trim() }))
            .filter((digitama) => digitama.label);
    }

    async function loadFarmDigitamas(slot = farmSelectedSlot) {
        if (!/^\d+$/.test(String(slot || "")) || farmSlotsLoading || farmSubmitting) return;
        const requestId = ++farmRequestId;
        farmSelectedSlot = String(slot);
        farmLoading = true;
        farmStatus = "Carregando os Digitamas disponíveis...";
        if (view === "digifarm") render();
        try {
            const response = await fetchFarmRequest("/ajax/dp-digifarm-listar-conteudo.php", {
                method: "POST",
                headers: { "X-Requested-With": "XMLHttpRequest" },
                body: new URLSearchParams({ slotid: farmSelectedSlot })
            });
            if (!response.ok) throw new Error(`Erro HTTP ${response.status}`);
            const result = await response.json();
            if (Number(result.status) !== 1 || typeof result.listar !== "string") {
                throw new Error("O jogo não retornou os Digitamas disponíveis.");
            }
            const digitamas = parseFarmDigitamas(result.listar);
            if (requestId !== farmRequestId) return;
            farmDigitamas = digitamas;
            if (!farmDigitamas.some((item) => item.value === farmSelectedDigitama)) {
                farmSelectedDigitama = farmDigitamas[0]?.value || "0";
            }
            farmStatus = farmDigitamas.length
                ? `${farmDigitamas.length} Digitama(s) disponível(is) para esta incubadora.`
                : "Nenhum Digitama disponível para esta incubadora.";
        } catch (error) {
            if (requestId !== farmRequestId) return;
            console.error("[QOL - Digipets] Falha ao consultar os Digitamas da DigiFarm.", error);
            farmDigitamas = [];
            farmSelectedDigitama = "0";
            farmStatus = error.message || "Não foi possível carregar os Digitamas.";
        } finally {
            if (requestId === farmRequestId) {
                farmLoading = false;
                if (view === "digifarm") render();
            }
        }
    }

    async function loadFarmSlots(forceUserIdRefresh = false) {
        if (farmSlotsLoading) return;
        farmSlotsLoading = true;
        farmRequestId += 1;
        farmLoading = false;
        farmDigitamas = [];
        farmSelectedDigitama = "0";
        farmStatus = "Consultando as incubadoras disponíveis...";
        if (forceUserIdRefresh) farmUserId = "";
        if (view === "digifarm") render();
        try {
            const slots = await fetchFarmSlots(forceUserIdRefresh);
            farmSlots = slots;
            if (!farmSlots.includes(farmSelectedSlot)) farmSelectedSlot = farmSlots[0] || "";
            farmStatus = farmSlots.length
                ? `${farmSlots.length} incubadora(s) livre(s) e desbloqueada(s).`
                : "Não há incubadoras vazias e desbloqueadas disponíveis.";
        } catch (error) {
            console.error("[QOL - Digipets] Falha ao consultar as incubadoras da DigiFarm.", error);
            farmSlots = [];
            farmSelectedSlot = "";
            farmStatus = error.message || "Não foi possível consultar a DigiFarm.";
        } finally {
            farmSlotsLoading = false;
            if (view === "digifarm") render();
        }
        if (farmSelectedSlot) await loadFarmDigitamas(farmSelectedSlot);
    }

    async function addFarmDigitama() {
        if (farmSubmitting || farmLoading || farmSlotsLoading
            || !farmSlots.includes(farmSelectedSlot)
            || !farmDigitamas.some((item) => item.value === farmSelectedDigitama)) return;
        const digitama = farmDigitamas.find((item) => item.value === farmSelectedDigitama);
        farmSubmitting = true;
        farmStatus = "Enviando o Digitama para a incubadora...";
        if (view === "digifarm") render();
        try {
            const response = await fetchFarmRequest("/ajax/dp-digifarm-digitama-adicionar.php", {
                method: "POST",
                headers: { "X-Requested-With": "XMLHttpRequest" },
                body: new URLSearchParams({
                    slotid: farmSelectedSlot,
                    digitama: farmSelectedDigitama
                })
            });
            if (!response.ok) throw new Error(`Erro HTTP ${response.status}`);
            const result = await response.json();
            if (Number(result.status) !== 1 || result.adicionou !== "s") {
                throw new Error(result.mensagem || "O jogo não confirmou o envio do Digitama.");
            }
            const successMessage = `${digitama.label} enviado à incubadora ${farmSelectedSlot}.`;
            showToast(successMessage);
            farmSubmitting = false;
            await loadFarmSlots();
        } catch (error) {
            console.error("[QOL - Digipets] Falha ao enviar o Digitama para a DigiFarm.", error);
            farmStatus = error.message || "Não foi possível enviar o Digitama.";
            showToast(farmStatus);
        } finally {
            farmSubmitting = false;
            if (view === "digifarm") render();
        }
    }

    function render() {
        if (modalView !== "shop") hideShopDetails();
        if (modalView !== "bag") modalContent.classList.remove("bag-details-open");
        featureModal.classList.toggle("open", Boolean(modalView));
        if (modalView) {
            modalTitle.textContent = modalView === "shop"
                ? "🛒 Black Trader"
                : modalView === "fashion" ? "👕 Trocar Costume"
                    : modalView === "bag" ? "🎒 Mochila"
                        : modalView === "mail" ? "✉️ Mensagens"
                            : modalView === "patch-notes" ? "📝 Patch notes"
                    : partySelection ? `👥 Trocar Digimon · Party ${String.fromCharCode(64 + partySelection.party)}`
                        : "👥 Editor de Party";
            const wasExpanded = panel.classList.contains("expanded");
            panel.classList.remove("expanded");
            if (wasExpanded && panel.classList.contains("open")) requestAnimationFrame(positionPanelNearLauncher);
            if (modalView === "shop") renderShop();
            else if (modalView === "fashion") renderFashion();
            else if (modalView === "bag") renderBag();
            else if (modalView === "mail") renderMail();
            else if (modalView === "party") renderParty();
            else if (modalView === "patch-notes") renderPatchNotes();
            updateViewportMetrics();
            return;
        }
        const expanded = ["bosses", "digitamas"].includes(view);
        const expandedChanged = panel.classList.contains("expanded") !== expanded;
        panel.classList.toggle("expanded", expanded);
        if (expandedChanged && panel.classList.contains("open")) requestAnimationFrame(positionPanelNearLauncher);
        if (view === "stages") renderStages();
        else if (view === "settings") renderSettings();
        else if (view === "bosses") renderBosses(false);
        else if (view === "digitamas") renderBosses(true);
        else if (view === "digifarm") renderDigifarm();
        else if (view === "market-tracker") renderMarketTracker();
        else renderHome();
        updateViewportMetrics();
    }

    function applyLauncherPosition() {
        const position = state.launcherPosition;
        if (!position) {
            launcher.style.left = "";
            launcher.style.top = "";
            launcher.style.right = "18px";
            launcher.style.bottom = "18px";
            return;
        }
        const viewport = window.visualViewport;
        const viewportWidth = viewport?.width || window.innerWidth;
        const viewportHeight = viewport?.height || window.innerHeight;
        const mobileViewport = window.matchMedia("(max-width: 600px)").matches;
        const safeArea = mobileViewport ? getSafeAreaInsets() : { top: 0, right: 0, bottom: 0, left: 0 };
        const minLeft = Math.max(8, safeArea.left);
        const minTop = Math.max(8, safeArea.top);
        const maxLeft = Math.max(minLeft, viewportWidth - launcher.offsetWidth - Math.max(8, safeArea.right));
        const maxTop = Math.max(minTop, viewportHeight - launcher.offsetHeight - Math.max(8, safeArea.bottom));
        const left = Math.min(maxLeft, Math.max(minLeft, position.left));
        const top = Math.min(maxTop, Math.max(minTop, position.top));
        launcher.style.left = `${left}px`;
        launcher.style.top = `${top}px`;
        launcher.style.right = "auto";
        launcher.style.bottom = "auto";
    }

    function getSafeAreaInsets() {
        const styles = window.getComputedStyle(host);
        const read = (property) => Math.max(0, Number.parseFloat(styles.getPropertyValue(property)) || 0);
        return {
            top: read("--qol-safe-top"),
            right: read("--qol-safe-right"),
            bottom: read("--qol-safe-bottom"),
            left: read("--qol-safe-left")
        };
    }

    function positionPanelNearLauncher() {
        if (!panel.classList.contains("open")) return;
        const viewport = window.visualViewport;
        const viewportLeft = viewport?.offsetLeft || 0;
        const viewportTop = viewport?.offsetTop || 0;
        const viewportWidth = viewport?.width || window.innerWidth;
        const viewportHeight = viewport?.height || window.innerHeight;
        const mobileViewport = window.matchMedia("(max-width: 600px)").matches;
        const safeArea = mobileViewport ? getSafeAreaInsets() : { top: 0, right: 0, bottom: 0, left: 0 };
        const insetTop = Math.max(8, safeArea.top);
        const insetRight = Math.max(8, safeArea.right);
        const insetBottom = Math.max(8, safeArea.bottom);
        const insetLeft = Math.max(8, safeArea.left);
        if (mobileViewport) {
            panel.style.width = `${Math.max(0, viewportWidth - insetLeft - insetRight)}px`;
            panel.style.height = `${Math.max(0, viewportHeight - insetTop - insetBottom)}px`;
        } else {
            panel.style.width = "";
            panel.style.height = "";
        }
        const launcherRect = launcher.getBoundingClientRect();
        const panelRect = panel.getBoundingClientRect();
        const width = panelRect.width || Math.min(460, viewportWidth - 24);
        const height = panelRect.height || Math.min(620, viewportHeight - 24);
        const left = mobileViewport
            ? viewportLeft + insetLeft
            : Math.min(viewportLeft + viewportWidth - width - 8, Math.max(viewportLeft + 8, launcherRect.right - width));
        if (mobileViewport) {
            panel.style.left = `${left}px`;
            panel.style.top = `${viewportTop + insetTop}px`;
            panel.style.right = "auto";
            panel.style.bottom = "auto";
            return;
        }
        let top = launcherRect.top - height - 10;
        if (top < viewportTop + 8) top = launcherRect.bottom + 10;
        top = Math.min(viewportTop + viewportHeight - height - 8, Math.max(viewportTop + 8, top));
        panel.style.left = `${left}px`;
        panel.style.top = `${top}px`;
        panel.style.right = "auto";
        panel.style.bottom = "auto";
    }

    function updateViewportMetrics() {
        const viewport = window.visualViewport;
        if (viewport) {
            host.style.setProperty("--qol-viewport-width", `${viewport.width}px`);
            host.style.setProperty("--qol-viewport-height", `${viewport.height}px`);
        } else {
            host.style.removeProperty("--qol-viewport-width");
            host.style.removeProperty("--qol-viewport-height");
        }
        applyLauncherPosition();
        positionPanelNearLauncher();
        if (modalView && viewport) {
            featureModal.style.left = `${viewport.offsetLeft}px`;
            featureModal.style.top = `${viewport.offsetTop}px`;
            featureModal.style.width = `${viewport.width}px`;
            featureModal.style.height = `${viewport.height}px`;
        } else {
            featureModal.style.removeProperty("left");
            featureModal.style.removeProperty("top");
            featureModal.style.removeProperty("width");
            featureModal.style.removeProperty("height");
        }
    }

    function setPanelOpen(open) {
        panel.classList.toggle("open", open);
        launcher.setAttribute("aria-expanded", String(open));
        if (open) {
            render();
            requestAnimationFrame(positionPanelNearLauncher);
        }
    }

    function openFeatureModal(name) {
        view = "home";
        modalView = name;
        render();
        requestAnimationFrame(() => modalContent.querySelector("#feature-search")?.focus());
    }

    function waitForSyncGap() {
        const wait = Math.max(0, SYNC_REQUEST_GAP - (Date.now() - lastSyncRequestAt));
        return new Promise((resolve) => window.setTimeout(resolve, wait));
    }

    async function syncStages() {
        if (syncRunning) return;
        if (digitamaSyncRunning || stageCooldownSyncRunning || bossRushAdvanceRunning || marketScanRunning) {
            showToast("Aguarde a consulta de cooldown em andamento antes de sincronizar os mapas.");
            return;
        }
        if (!isSafeSyncPage()) {
            showToast("A sincroniza\u00e7ão está disponível fora da batalha e das páginas de coleta.");
            return;
        }
        syncRunning = true;
        const oldestFirst = [...EPISODE_IDS].sort((left, right) =>
            Number(state.episodes[String(left)]?.checkedAt || 0)
            - Number(state.episodes[String(right)]?.checkedAt || 0));
        const batch = oldestFirst.slice(0, SYNC_BATCH_SIZE);
        let completed = 0;
        const failures = [];
        render();
        for (const episode of batch) {
            await waitForSyncGap();
            const controller = new AbortController();
            const timeout = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT);
            lastSyncRequestAt = Date.now();
            try {
                const result = await fetchEpisode(episode, controller.signal);
                completed += 1;
                syncStatus = `Sincronizando: ${completed}/${batch.length} desta rodada · episódio ${episode} · ${result.stages.length} estágio(s).`;
            } catch (error) {
                const message = error?.name === "AbortError" ? "tempo esgotado" : (error?.message || "falha");
                failures.push({ episode, message });
                console.error(`[QOL - Digipets] Falha ao sincronizar o episódio ${episode}.`, error);
                syncStatus = `Episódio ${episode}: ${message}. Continuando a rodada (${completed}/${batch.length}).`;
            } finally {
                clearTimeout(timeout);
            }
            if (panel.classList.contains("open")) render();
        }
        syncRunning = false;
        syncStatus = failures.length
            ? `Rodada concluída: ${completed}/${batch.length} episódios sincronizados; ${failures.length} falha(s). Repita para tentar novamente.`
            : `Rodada concluída: ${completed}/${batch.length} episódios sincronizados. Cobertura: ${getCoverage()}/${EPISODE_IDS.length}.`;
        saveState();
        if (panel.classList.contains("open")) render();
        showToast(syncStatus);
    }

    async function refreshDigitamaCooldowns(force = false) {
        if (digitamaSyncRunning) return;
        const lastCheckedAt = Number(state.episodes["53"]?.checkedAt) || 0;
        if (!force && lastCheckedAt && Date.now() - lastCheckedAt < DIGITAMA_SYNC_MAX_AGE) {
            digitamaSyncStatus = "Cooldowns do episódio 53 atualizados recentemente.";
            render();
            return;
        }
        if (syncRunning || stageCooldownSyncRunning || bossRushAdvanceRunning || marketScanRunning) {
            digitamaSyncStatus = "A sincroniza\u00e7ão geral já está consultando episódios; aguarde a rodada.";
            render();
            return;
        }
        if (!isSafeSyncPage()) {
            digitamaSyncStatus = "Abra a tela de Digitamas fora da batalha para consultar o cooldown atual.";
            render();
            return;
        }
        digitamaSyncRunning = true;
        digitamaSyncStatus = "Consultando o mapa real das Digitamas (episódio 53)…";
        render();
        await waitForSyncGap();
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT);
        lastSyncRequestAt = Date.now();
        try {
            const result = await fetchEpisode(53, controller.signal);
            saveState();
            digitamaSyncStatus = `Cooldowns atualizados pelo jogo · episódio 53 · ${result.stages.length} estágio(s).`;
        } catch (error) {
            const message = error?.name === "AbortError" ? "tempo esgotado" : (error?.message || "falha inesperada");
            console.error("[QOL - Digipets] Não foi possível atualizar o cooldown das Digitamas.", error);
            digitamaSyncStatus = `Falha ao consultar os cooldowns: ${message}.`;
        } finally {
            clearTimeout(timeout);
            digitamaSyncRunning = false;
            if (panel.classList.contains("open") && view === "digitamas") render();
        }
    }

    function normalizeSyncFile(raw) {
        if (!raw || typeof raw !== "object" || Array.isArray(raw) || Number(raw.version) !== 1) {
            throw new Error("Formato de sync incompatível; é necessário o JSON de sync versão 1.");
        }
        const rawEpisodes = raw.episodes && typeof raw.episodes === "object"
            ? raw.episodes
            : raw.schedule?.episodes;
        const rawStages = raw.stages && typeof raw.stages === "object"
            ? raw.stages
            : raw.schedule?.stages;
        if (!rawEpisodes || typeof rawEpisodes !== "object") {
            throw new Error("O arquivo não contém o mapa de episódios.");
        }

        const episodes = {};
        for (const [key, entry] of Object.entries(rawEpisodes)) {
            const episode = Number(key);
            if (!EPISODE_IDS.includes(episode) || !entry || typeof entry !== "object") continue;
            const stages = Array.isArray(entry.stages)
                ? [...new Set(entry.stages.map(String).filter((id) => /^\d+$/.test(id)))]
                : [];
            const bossStage = /^\d+$/.test(String(entry.bossStage || ""))
                ? String(entry.bossStage)
                : stages.at(-1) || "";
            if (stages.length) episodes[String(episode)] = { stages, bossStage };
        }

        const stageDetails = {};
        if (rawStages && typeof rawStages === "object") {
            for (const [key, entry] of Object.entries(rawStages)) {
                if (!/^\d+$/.test(key) || !entry || typeof entry !== "object") continue;
                const stage = String(key);
                const episode = Number(entry.episode) || Object.entries(episodes)
                    .find(([, info]) => info.stages.includes(stage))?.[0] || 0;
                stageDetails[stage] = {
                    stage,
                    name: typeof entry.name === "string" && entry.name.trim() ? entry.name.trim() : "",
                    level: Number.isFinite(Number(entry.level)) ? Number(entry.level) : 0,
                    bp: Number.isFinite(Number(entry.bp)) ? Number(entry.bp) : 0,
                    episode: EPISODE_IDS.includes(Number(episode)) ? Number(episode) : 0,
                    isBoss: Boolean(entry.isBoss),
                    drops: Array.isArray(entry.drops)
                        ? entry.drops
                            .filter((drop) => typeof drop?.name === "string" && drop.name.trim() && !EXCLUDED_DROP_PATTERN.test(drop.name))
                            .map((drop) => ({ name: drop.name.trim(), count: Number(drop.count) || 1 }))
                        : undefined
                };
            }
        }
        if (!Object.keys(episodes).length && !Object.keys(stageDetails).length) {
            throw new Error("O arquivo não contém episódios ou estágios reconhecíveis.");
        }

        const generatedAt = Number(raw.generatedAt)
            || Date.parse(String(raw.generatedAt || ""))
            || 0;
        const capturedAt = Number(raw.capturedAt)
            || Date.parse(String(raw.capturedAt || ""))
            || generatedAt;
        const age = capturedAt ? Date.now() - capturedAt : Infinity;
        const cooldowns = [];
        if (capturedAt > 0 && age >= 0 && age <= SYNC_COOLDOWN_TTL) {
            const rawCooldowns = Array.isArray(raw.cooldowns)
                ? raw.cooldowns
                : Array.isArray(raw.schedule?.cooldowns) ? raw.schedule.cooldowns : [];
            for (const entry of rawCooldowns) {
                if (!/^\d+$/.test(String(entry?.stage || ""))) continue;
                const expiresAt = Number(entry.expiresAt);
                if (Number.isFinite(expiresAt) && expiresAt > Date.now()) {
                    cooldowns.push({ stage: String(entry.stage), expiresAt });
                }
            }
        }
        return { generatedAt, capturedAt, episodes, stageDetails, cooldowns };
    }

    function applyImportedSync(payload) {
        const now = Date.now();
        const importedCooldowns = new Map(payload.cooldowns.map((entry) => [entry.stage, entry.expiresAt]));
        const stageEpisodes = new Map();
        for (const [episode, info] of Object.entries(payload.episodes)) {
            for (const stage of info.stages) stageEpisodes.set(stage, Number(episode));
            const previous = state.episodes[episode];
            state.episodes[episode] = {
                checkedAt: Number(previous?.checkedAt) || 0,
                importedAt: payload.capturedAt,
                bossStage: info.bossStage || info.stages.at(-1) || "",
                stages: [...new Set([...(previous?.stages || []), ...info.stages].map(String))]
            };
        }

        const allStageIds = new Set([...stageEpisodes.keys(), ...Object.keys(payload.stageDetails)]);
        let acceptedCooldowns = 0;
        for (const stage of allStageIds) {
            const details = payload.stageDetails[stage] || {};
            const episode = Number(details.episode) || stageEpisodes.get(stage) || 0;
            const catalogEntry = BOSS_CATALOG.find((item) => item.stage === stage)
                || DIGITAMA_STAGES.find((item) => item.stage === stage);
            const previous = state.stages[stage] || {};
            const previousCheckedAt = Number(previous.checkedAt) || 0;
            const previousIsFresh = previousCheckedAt > 0 && now - previousCheckedAt <= STAGE_FRESH_MS;
            const importedExpiry = importedCooldowns.get(stage);
            const keepPreviousLive = previousIsFresh
                && (!payload.capturedAt || previousCheckedAt >= payload.capturedAt || importedExpiry === undefined);
            const hasImportedCooldown = importedExpiry !== undefined && !keepPreviousLive;
            if (hasImportedCooldown) acceptedCooldowns += 1;
            state.stages[stage] = {
                ...details,
                ...previous,
                stage,
                drops: Array.isArray(details.drops) ? details.drops : previous.drops,
                name: keepPreviousLive && previous.name
                    ? previous.name
                    : details.name || catalogEntry?.name || previous.name || `Estágio ${stage}`,
                imageUrl: keepPreviousLive && previous.imageUrl
                    ? previous.imageUrl
                    : catalogEntry?.imageUrl || previous.imageUrl || "",
                episode: Number(details.episode) || Number(previous.episode) || episode,
                bp: Number(details.bp) || Number(previous.bp) || Number(catalogEntry?.bp) || 0,
                level: Number(details.level) || Number(previous.level) || 0,
                isBoss: Boolean(details.isBoss || previous.isBoss || payload.episodes[String(episode)]?.bossStage === stage),
                available: keepPreviousLive ? Boolean(previous.available) : false,
                remainingKnown: keepPreviousLive ? Boolean(previous.remainingKnown) : hasImportedCooldown,
                remainingSeconds: keepPreviousLive
                    ? previous.remainingSeconds
                    : hasImportedCooldown ? Math.max(0, Math.ceil((importedExpiry - now) / 1000)) : null,
                expiresAt: keepPreviousLive
                    ? Number(previous.expiresAt) || 0
                    : hasImportedCooldown ? importedExpiry : 0,
                checkedAt: keepPreviousLive ? previousCheckedAt : hasImportedCooldown ? payload.capturedAt : 0
            };
        }
        return {
            episodeCount: Object.keys(payload.episodes).length,
            stageCount: allStageIds.size,
            cooldownCount: acceptedCooldowns
        };
    }

    async function importSyncFile(file) {
        if (!file) return;
        if (file.size > 10 * 1024 * 1024) {
            showToast("O arquivo de sync excede o limite de 10 MB.");
            return;
        }
        importRunning = true;
        syncStatus = "Lendo arquivo de sync…";
        render();
        try {
            const payload = normalizeSyncFile(JSON.parse(await file.text()));
            const applied = applyImportedSync(payload);
            if (!saveState()) throw new Error("O estado importado não pôde ser salvo.");
            const staleNote = payload.capturedAt && Date.now() - payload.capturedAt > SYNC_COOLDOWN_TTL
                ? " Os cooldowns expirados do arquivo foram ignorados."
                : "";
            syncStatus = `Sync importado: ${applied.episodeCount} episódio(s), ${applied.stageCount} estágio(s), ${applied.cooldownCount} cooldown(s) recente(s).${staleNote}`;
            showToast(syncStatus);
        } catch (error) {
            console.error("[QOL - Digipets] Falha ao importar o sync.", error);
            syncStatus = `Não foi possível importar o sync: ${error.message || "arquivo inválido"}.`;
            showToast(syncStatus);
        } finally {
            importRunning = false;
            const input = shadow.querySelector("#sync-file");
            if (input) input.value = "";
            render();
        }
    }

    function exportSyncFile() {
        const episodes = {};
        for (const episode of EPISODE_IDS) {
            const record = state.episodes[String(episode)];
            if (!record || !Array.isArray(record.stages) || !record.stages.length) continue;
            const stages = [...new Set(record.stages.map(String).filter((stage) => /^\d+$/.test(stage)))];
            if (!stages.length) continue;
            episodes[String(episode)] = { bossStage: String(record.bossStage || stages.at(-1)), stages };
        }
        if (!Object.keys(episodes).length) {
            showToast("O mapa integrado ainda não contém episódios para exportar.");
            return;
        }
        const stages = {};
        const cooldowns = [];
        const now = Date.now();
        for (const [id, record] of Object.entries(state.stages)) {
            if (!/^\d+$/.test(id) || !record) continue;
            const episode = Number(record.episode) || Object.entries(episodes)
                .find(([, info]) => info.stages.includes(id))?.[0] || 0;
            const catalogEntry = BOSS_CATALOG.find((item) => item.stage === id)
                || DIGITAMA_STAGES.find((item) => item.stage === id);
            const name = record.name || catalogEntry?.name || "";
            if (name && !/^Estágio\s+\d+$/i.test(name)) {
                stages[id] = {
                    name,
                    level: Number(record.level) || 0,
                    bp: Number(record.bp) || Number(catalogEntry?.bp) || 0,
                    episode: Number(episode) || 0,
                    isBoss: Boolean(record.isBoss || catalogEntry),
                    ...(Array.isArray(record.drops) ? { drops: record.drops } : {})
                };
            }
            const expiry = Number(record.expiresAt) || 0;
            const checkedAt = Number(record.checkedAt) || 0;
            if (record.remainingKnown && !record.available && expiry > now
                && checkedAt > 0 && now - checkedAt <= STAGE_FRESH_MS) {
                cooldowns.push({ stage: id, expiresAt: expiry });
            }
        }
        const payload = {
            version: 1,
            helper: "QOL - Digipets",
            generatedAt: now,
            coverage: {
                episodes: Object.keys(episodes).length,
                episodeTotal: EPISODE_IDS.length,
                bosses: Object.keys(stages).length,
                bossTotal: BOSS_CATALOG.length + DIGITAMA_STAGES.length,
                complete: Object.keys(episodes).length >= EPISODE_IDS.length
            },
            episodes,
            stages,
            cooldowns
        };
        try {
            const stamp = new Date(now).toISOString().slice(0, 19).replace(/[:T]/g, "-");
            const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }));
            const anchor = document.createElement("a");
            anchor.href = url;
            anchor.download = `digipets-helper-sync-${stamp}.json`;
            document.body.appendChild(anchor);
            try {
                anchor.click();
            } finally {
                anchor.remove();
            }
            window.setTimeout(() => URL.revokeObjectURL(url), 10000);
            showToast(`Sync exportado: ${Object.keys(episodes).length} episódio(s) e ${Object.keys(stages).length} estágio(s).`);
        } catch (error) {
            console.error("[QOL - Digipets] Falha ao exportar o sync.", error);
            showToast("Não foi possível gerar o arquivo de sync.");
        }
    }

    function isDigifarmNotificationDialog(dialog) {
        if (!dialog?.isConnected || !isPageElementVisible(dialog)) return false;
        const html = dialog.innerHTML;
        if (!/(?:href\s*=\s*["']\/usuario_digifarm|popup_digifarm\.jpg)/i.test(html)) return false;
        const text = dialog.textContent.toLocaleLowerCase();
        return (/\bdigitama\b/.test(text) && /\b(?:chocou|eclodiu|abriu)\b/.test(text))
            || /recebeu\s+exp\s+na\s+digifarm/.test(text);
    }

    function dismissDigifarmNotificationDialog(dialog) {
        if (!state.blockRepeatingPopups
            || handledDigifarmDialogs.has(dialog)
            || !isDigifarmNotificationDialog(dialog)) return;
        const confirmButton = Array.from(dialog.querySelectorAll(".jconfirm-buttons button"))
            .find((button) => button.textContent.trim().toLocaleLowerCase() === "ok"
                && !button.disabled
                && isPageElementVisible(button));
        if (!confirmButton) return;
        handledDigifarmDialogs.add(dialog);
        confirmButton.click();
    }

    function collectDigifarmDialogs(node, dialogs, includeDescendants = false) {
        const element = node?.nodeType === 1 ? node : node?.parentElement;
        if (!element) return;
        const selector = ".jconfirm-box[role='dialog']";
        const enclosingDialog = element.matches(selector) ? element : element.closest(selector);
        if (enclosingDialog) dialogs.add(enclosingDialog);
        if (includeDescendants) {
            element.querySelectorAll(selector).forEach((dialog) => dialogs.add(dialog));
        }
    }

    function scanDigifarmDialogs(root = document) {
        root.querySelectorAll(".jconfirm-box[role='dialog']")
            .forEach(dismissDigifarmNotificationDialog);
    }

    function activatePopupFilter() {
        if (!state.blockRepeatingPopups) return true;
        if (!digifarmPopupObserver) {
            const Observer = window.MutationObserver;
            if (typeof Observer !== "function" || !document.documentElement) {
                console.error("[QOL - Digipets] MutationObserver indisponível; não foi possível monitorar os popups da Digifarm.");
                return false;
            }
            const observer = new Observer((records) => {
                if (!state.blockRepeatingPopups) return;
                const dialogs = new Set();
                for (const record of records) {
                    collectDigifarmDialogs(record.target, dialogs);
                    record.addedNodes.forEach((node) => collectDigifarmDialogs(node, dialogs, true));
                }
                dialogs.forEach(dismissDigifarmNotificationDialog);
            });
            try {
                observer.observe(document.documentElement, { childList: true, subtree: true });
                digifarmPopupObserver = observer;
            } catch (error) {
                observer.disconnect();
                console.error("[QOL - Digipets] Não foi possível monitorar os popups da Digifarm.", error);
                return false;
            }
        }
        scanDigifarmDialogs();
        return true;
    }

    function deactivatePopupFilter() {
        digifarmPopupObserver?.disconnect();
        digifarmPopupObserver = null;
    }

    function toggleFavorite(stage) {
        const key = String(stage);
        state.favoriteStages = state.favoriteStages.includes(key)
            ? state.favoriteStages.filter((item) => item !== key)
            : [...state.favoriteStages, key];
        saveState();
        render();
    }

    let launcherDrag = null;
    let suppressLauncherClick = false;
    launcher.addEventListener("pointerdown", (event) => {
        if (event.button !== 0) return;
        const rect = launcher.getBoundingClientRect();
        launcherDrag = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, left: rect.left, top: rect.top, moved: false };
        launcher.setPointerCapture(event.pointerId);
    });
    launcher.addEventListener("pointermove", (event) => {
        if (!launcherDrag || launcherDrag.pointerId !== event.pointerId) return;
        const dx = event.clientX - launcherDrag.startX;
        const dy = event.clientY - launcherDrag.startY;
        if (!launcherDrag.moved && Math.hypot(dx, dy) < 5) return;
        launcherDrag.moved = true;
        const viewport = window.visualViewport;
        const viewportLeft = viewport?.offsetLeft || 0;
        const viewportTop = viewport?.offsetTop || 0;
        const viewportWidth = viewport?.width || window.innerWidth;
        const viewportHeight = viewport?.height || window.innerHeight;
        const safeArea = window.matchMedia("(max-width: 600px)").matches
            ? getSafeAreaInsets()
            : { top: 0, right: 0, bottom: 0, left: 0 };
        const left = Math.min(viewportLeft + viewportWidth - launcher.offsetWidth - Math.max(8, safeArea.right), Math.max(viewportLeft + Math.max(8, safeArea.left), launcherDrag.left + dx));
        const top = Math.min(viewportTop + viewportHeight - launcher.offsetHeight - Math.max(8, safeArea.bottom), Math.max(viewportTop + Math.max(8, safeArea.top), launcherDrag.top + dy));
        launcher.style.left = `${left}px`;
        launcher.style.top = `${top}px`;
        launcher.style.right = "auto";
        launcher.style.bottom = "auto";
        if (panel.classList.contains("open")) positionPanelNearLauncher();
    });
    launcher.addEventListener("pointerup", (event) => {
        if (!launcherDrag || launcherDrag.pointerId !== event.pointerId) return;
        if (launcherDrag.moved) {
            const rect = launcher.getBoundingClientRect();
            state.launcherPosition = { left: rect.left, top: rect.top };
            saveState();
            suppressLauncherClick = true;
            window.setTimeout(() => { suppressLauncherClick = false; }, 0);
        }
        launcherDrag = null;
    });
    launcher.addEventListener("pointercancel", () => { launcherDrag = null; });
    launcher.addEventListener("click", () => {
        if (suppressLauncherClick) return;
        setPanelOpen(!panel.classList.contains("open"));
    });
    window.addEventListener("resize", () => {
        updateViewportMetrics();
    });
    window.visualViewport?.addEventListener("resize", updateViewportMetrics);
    window.visualViewport?.addEventListener("scroll", updateViewportMetrics);

    shadow.addEventListener("click", (event) => {
        const target = event.composedPath().find((node) =>
            node instanceof Element && node.matches("[data-action]"));
        if (!target) return;
        const { action } = target.dataset;
        if (action === "close") setPanelOpen(false);
        else if (action === "home") { modalView = ""; view = "home"; render(); }
        else if (action === "modal-close") { modalView = ""; render(); }
        else if (action === "view-stages") { view = "stages"; render(); }
        else if (action === "view-settings") { view = "settings"; render(); }
        else if (action === "view-bosses") { view = "bosses"; featureSearch = ""; featureStatus = ""; render(); }
        else if (action === "view-digitamas") {
            view = "digitamas";
            featureSearch = "";
            featureStatus = "";
            digitamaSyncStatus = "";
            render();
            void refreshDigitamaCooldowns();
        }
        else if (action === "view-market-tracker") {
            modalView = "";
            view = "market-tracker";
            marketEditingId = "";
            marketScanStatus = "Consultando todas as páginas da Black Trader…";
            render();
            void scanMarket(true);
        }
        else if (action === "mt-open-shop") {
            openMarketMatchInShop(String(target.dataset.type || ""), String(target.dataset.id || ""));
        }
        else if (action === "mt-tab" && ["digimons", "items"].includes(target.dataset.type)) {
            marketTrackerTab = target.dataset.type;
            marketEditingId = "";
            render();
        }
        else if (action === "mt-scan") void scanMarket(true);
        else if (action === "mt-save") saveMarketConfig();
        else if (action === "mt-cancel-edit") { marketEditingId = ""; render(); }
        else if (action === "mt-edit") {
            const config = state.marketTracker[marketTrackerTab].find((item) => item.id === target.dataset.id);
            if (config) {
                marketEditingId = config.id;
                render();
                content.querySelector("#mt-name")?.focus();
            }
        }
        else if (action === "mt-delete") deleteMarketConfig(String(target.dataset.id || ""));
        else if (action === "view-digifarm") {
            modalView = "";
            view = "digifarm";
            farmStatus = "Consultando incubadoras e Digitamas disponíveis...";
            render();
            void loadFarmSlots();
        }
        else if (action === "farm-refresh-slots") void loadFarmSlots(true);
        else if (action === "farm-refresh-eggs") void loadFarmDigitamas();
        else if (action === "farm-send") void addFarmDigitama();
        else if (action === "farm-select-digitama") {
            const digitama = String(target.dataset.digitama || "");
            if (farmDigitamas.some((item) => item.value === digitama)) {
                farmSelectedDigitama = digitama;
                updateFarmDigitamaSelection();
            }
        }
        else if (action === "refresh-digitamas") void refreshDigitamaCooldowns(true);
        else if (action === "import-sync") shadow.querySelector("#sync-file")?.click();
        else if (action === "export-sync") exportSyncFile();
        else if (action === "open-episode") {
            const episode = Number(target.dataset.episode);
            if (!EPISODE_IDS.includes(episode)) {
                showToast("Este estágio não tem um episódio reconhecido no mapa integrado.");
                return;
            }
            window.location.href = `/estagios?episodio=${encodeURIComponent(episode)}`;
        }
        else if (action === "patch-notes") openFeatureModal("patch-notes");
        else if (action === "view-fashion") { featureSearch = ""; featureStatus = ""; openFeatureModal("fashion"); void loadFashion(); }
        else if (action === "fashion-refresh") void loadFashion();
        else if (action === "toggle-fashion-favorite") toggleSavedArray("favoriteFashions", target.dataset.id);
        else if (action === "apply-fashion") void applyFashion(target.dataset.id);
        else if (action === "view-party") { partySelection = null; featureStatus = ""; openFeatureModal("party"); void loadParty(); }
        else if (action === "party-refresh") void loadParty();
        else if (action === "party-tab") { partySelectedTab = Number(target.dataset.party) || 1; partySelection = null; render(); }
        else if (action === "party-edit") void openPartySelection(Number(target.dataset.party), Number(target.dataset.slot));
        else if (action === "party-back") { partySelection = null; featureStatus = ""; render(); }
        else if (action === "party-choose" && partySelection) void changeParty("mudar", partySelection.party, partySelection.slot, target.dataset.digimon);
        else if (action === "party-select") void changeParty("select", Number(target.dataset.party));
        else if (action === "party-remove") void changeParty("remover", Number(target.dataset.party), Number(target.dataset.slot));
        else if (action === "view-bag") {
            bagSearch = "";
            bagCategory = "all";
            bagSort = "recent";
            bagStatus = "";
            bagDetails = null;
            bagDeleteConfirm = false;
            bagSelectedIds.clear();
            openFeatureModal("bag");
            void loadBag();
        }
        else if (action === "bag-refresh") void loadBag();
        else if (action === "bag-category") {
            const category = String(target.dataset.category || "");
            if (BAG_CATEGORY_FILTERS.some(([value]) => value === category)) {
                bagCategory = category;
                renderBag();
            }
        }
        else if (action === "bag-details") void openBagDetails(String(target.dataset.itemId || ""));
        else if (action === "bag-detail-close") closeBagDetails();
        else if (action === "bag-favorite") {
            const item = bagItems.find((entry) => entry.id === target.dataset.itemId);
            if (item) {
                const saved = toggleSavedArray("favoriteItems", item.favoriteKey);
                bagStatus = saved
                    ? (state.favoriteItems.includes(item.favoriteKey) ? "Item adicionado aos favoritos." : "Item removido dos favoritos.")
                    : "Não foi possível salvar este favorito.";
                renderBagResults();
            }
        }
        else if (action === "bag-delete") { bagDeleteConfirm = true; render(); }
        else if (action === "bag-delete-cancel") { bagDeleteConfirm = false; render(); }
        else if (action === "bag-delete-confirm") void deleteSelectedBagItems();
        else if (action === "bag-use") void useBagItem(String(target.dataset.itemId || ""));
        else if (action === "bag-equip") void equipBagItem(String(target.dataset.itemId || ""));
        else if (action === "bag-unequip") void unequipBagItem(String(target.dataset.itemId || ""));
        else if (action === "view-mail") {
            mailSearch = "";
            mailStatus = "";
            mailView = "list";
            mailMessage = null;
            mailReplyDraft = "";
            openFeatureModal("mail");
            void loadMail();
        }
        else if (action === "mail-refresh") void loadMail();
        else if (action === "mail-compose") { mailView = "compose"; mailStatus = ""; render(); }
        else if (action === "mail-back") {
            mailView = "list";
            mailMessage = null;
            mailReplyDraft = "";
            mailStatus = "";
            render();
            void loadMail();
        }
        else if (action === "mail-read") void openMailMessage(String(target.dataset.messageId || ""));
        else if (action === "mail-send") {
            event.preventDefault();
            void sendMailMessage();
        } else if (action === "mail-reply-send") {
            event.preventDefault();
            void sendMailReply();
        } else if (action === "mail-sticker") {
            const sticker = String(target.dataset.sticker || "");
            if (MAIL_STICKERS.includes(sticker)) {
                const textarea = modalContent.querySelector("#mail-reply-message");
                if (textarea) {
                    const start = textarea.selectionStart ?? textarea.value.length;
                    const end = textarea.selectionEnd ?? textarea.value.length;
                    const insertion = ` :${sticker}: `;
                    textarea.value = `${textarea.value.slice(0, start)}${insertion}${textarea.value.slice(end)}`;
                    textarea.focus();
                    const caret = start + insertion.length;
                    textarea.setSelectionRange(caret, caret);
                    mailReplyDraft = textarea.value;
                }
            }
        }
        else if (action === "view-shop") { featureSearch = ""; featureStatus = ""; shopProducts = []; shopConfirmProduct = null; openFeatureModal("shop"); void loadShop(); }
        else if (action === "shop-tab") {
            if (["1", "2"].includes(target.dataset.type) && state.shopType !== target.dataset.type) {
                state.shopType = target.dataset.type;
                state.shopPage = 1;
                shopProducts = [];
                shopConfirmProduct = null;
                saveState();
                void loadShop();
            }
        }
        else if (action === "shop-refresh") void loadShop();
        else if (action === "shop-prev" || action === "shop-next") {
            state.shopPage = Math.max(1, Math.min(shopTotalPages, state.shopPage + (action === "shop-next" ? 1 : -1)));
            shopConfirmProduct = null;
            saveState();
            void loadShop();
        } else if (action === "shop-details") {
            const product = shopProducts.find((item) => item.id === target.dataset.id);
            if (product?.details) {
                shopDetailsTrigger = target;
                showShopDetails(product, "sheet");
                shopDetailsPanel.querySelector(".shop-details-close")?.focus();
            }
        } else if (action === "shop-details-close") hideShopDetails();
        else if (action === "shop-buy") {
            shopConfirmProduct = shopProducts.find((item) => item.id === target.dataset.id) || null;
            if (shopConfirmProduct) render();
        } else if (action === "shop-cancel") { shopConfirmProduct = null; render(); }
        else if (action === "shop-confirm" && shopConfirmProduct) {
            const product = shopConfirmProduct;
            shopConfirmProduct = null;
            void purchaseShopProduct(product);
        } else if (action === "shop-vote") void voteShop(target.dataset.id, target.dataset.vote);
        else if (action === "toggle-boss-favorite") toggleSavedArray("favoriteBosses", target.dataset.stage);
        else if (action === "toggle-boss-ignore") toggleSavedArray("ignoredBosses", target.dataset.stage);
        else if (action === "toggle-boss-alert") toggleSavedArray("bossAlerts", target.dataset.stage);
        else if (action === "show-ignored") { showIgnoredBosses = !showIgnoredBosses; render(); }
        else if (action === "next-boss") void continueBossRush();
        else if (action === "feature-start") {
            const id = String(target.dataset.stage || "");
            if (!/^\d+$/.test(id) || !stageReadiness(id).ready) {
                showToast("Atualize o cooldown deste estágio e confirme que ele está disponível.");
                return;
            }
            window.location.href = `/batalha?estagio=${encodeURIComponent(id)}#DP`;
        }
        else if (action === "refresh-stage-cooldown") {
            void refreshStageCooldown(String(target.dataset.stage || ""));
        }
        else if (action === "sync-stages") void syncStages();
        else if (action === "toggle-countdown-skin") {
            state.countdownSkin = !state.countdownSkin;
            const saved = saveState();
            render();
            if (saved) {
                showToast(`Skin do countdown ${state.countdownSkin ? "ativada" : "desativada"}.`);
            } else {
                showToast("A skin mudou nesta sessão, mas a preferência não pôde ser salva.");
            }
        } else if (action === "toggle-popups") {
            state.blockRepeatingPopups = !state.blockRepeatingPopups;
            const saved = saveState();
            const filterReady = state.blockRepeatingPopups
                ? activatePopupFilter()
                : (deactivatePopupFilter(), true);
            render();
            showToast(`${filterReady
                ? `Bloqueio de popups ${state.blockRepeatingPopups ? "ativado" : "desativado"}.`
                : "O navegador não disponibiliza o observador de página; o restante do QOL continua funcionando."}`
                + (saved ? "" : " A preferência não foi salva."));
        } else if (action === "favorite-stage") {
            toggleFavorite(target.dataset.stage);
        } else if (action === "start-stage") {
            const stage = String(target.dataset.stage || "");
            const record = state.stages[stage];
            const fresh = record && Date.now() - Number(record.checkedAt || 0) <= STAGE_FRESH_MS;
            const canEnter = fresh
                && (record.available || (record.remainingKnown && Number(record.expiresAt) <= Date.now()));
            if (!/^\d+$/.test(stage) || !canEnter) {
                showToast(fresh ? "Este estágio ainda não está liberado." : "Sincronize este estágio antes de abri-lo.");
                return;
            }
            window.location.href = `/batalha?estagio=${encodeURIComponent(stage)}#DP`;
        }
    });

    shadow.addEventListener("input", (event) => {
        if (event.target.id === "bag-search") {
            bagSearch = event.target.value;
            renderBagResults();
            return;
        }
        if (event.target.id === "mail-reply-message") {
            mailReplyDraft = event.target.value;
            return;
        }
        if (event.target.id === "mail-search") {
            mailSearch = event.target.value;
            const position = event.target.selectionStart;
            renderMail();
            const refreshed = modalContent.querySelector("#mail-search");
            refreshed?.focus();
            if (refreshed && position !== null) refreshed.setSelectionRange(position, position);
            return;
        }
        if (event.target.id === "feature-search") {
            const input = event.target;
            const position = input.selectionStart;
            if (modalView === "party" && partySelection) partySearch = input.value;
            else featureSearch = input.value;
            render();
            const refreshed = shadow.querySelector("#feature-search");
            refreshed?.focus();
            if (refreshed && position !== null) refreshed.setSelectionRange(position, position);
            return;
        }
        if (event.target.id !== "stage-search") return;
        const position = event.target.selectionStart;
        searchQuery = event.target.value;
        renderStages();
        const search = shadow.querySelector("#stage-search");
        search.focus();
        search.setSelectionRange(position, position);
    });
    shadow.addEventListener("submit", (event) => {
        if (event.target.id === "mail-reply") {
            event.preventDefault();
            void sendMailReply();
            return;
        }
        if (event.target.id !== "mail-compose") return;
        event.preventDefault();
        void sendMailMessage();
    });

    shadow.addEventListener("change", (event) => {
        if (event.target.matches('[data-action="bag-select"]')) {
            const id = String(event.target.dataset.itemId || "");
            if (/^\d+$/.test(id)) {
                if (event.target.checked) bagSelectedIds.add(id);
                else bagSelectedIds.delete(id);
                renderBagResults();
            }
        } else if (event.target.id === "bag-sort") {
            bagSort = ["recent", "name", "quantity"].includes(event.target.value) ? event.target.value : "recent";
            renderBagResults();
        } else if (event.target.id === "shop-filter") {
            state.shopFilter = normalizeShopFilter(state.shopType, event.target.value);
            state.shopPage = 1;
            shopConfirmProduct = null;
            saveState();
            void loadShop();
        } else if (event.target.id === "party-sort") {
            partySort = event.target.value;
            render();
        } else if (event.target.id === "sync-file") {
            void importSyncFile(event.target.files?.[0]);
        } else if (event.target.id === "farm-slot" && event.target.value !== farmSelectedSlot) {
            farmSelectedDigitama = "0";
            farmDigitamas = [];
            void loadFarmDigitamas(event.target.value);
        } else if (event.target.id === "farm-digitama") {
            farmSelectedDigitama = event.target.value;
            updateFarmDigitamaSelection();
        }
    });
    shadow.addEventListener("click", (event) => {
        if (event.target === featureModal) {
            modalView = "";
            render();
        }
    });
    const isShopDetailsSheetOpen = () => !shopDetailsLayer.hidden && shopDetailsLayer.dataset.mode === "sheet";
    modalContent.addEventListener("mouseover", (event) => {
        if (!hoverDetailsQuery.matches || isShopDetailsSheetOpen()) return;
        const card = event.target.closest?.(".shop-card[data-shop-details]");
        if (!card) {
            if (!shopDetailsLayer.hidden) hideShopDetails();
            return;
        }
        if (card.dataset.shopDetails === shopDetailsId) return;
        const product = shopProducts.find((item) => item.id === card.dataset.shopDetails);
        if (!product?.details) return;
        showShopDetails(product, "hover");
        positionShopDetailsHover(card);
    });
    modalContent.addEventListener("mouseleave", () => {
        if (shopDetailsLayer.dataset.mode === "hover") hideShopDetails();
    });
    const dismissHoverDetails = () => {
        if (shopDetailsLayer.dataset.mode === "hover") hideShopDetails();
    };
    shadow.addEventListener("scroll", dismissHoverDetails, { capture: true, passive: true });
    window.addEventListener("scroll", dismissHoverDetails, { capture: true, passive: true });
    window.addEventListener("resize", dismissHoverDetails);
    shadow.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !shopDetailsLayer.hidden) {
            hideShopDetails();
            return;
        }
        if (modalView === "bag" && handleBagDetailKeydown(event)) return;
        if (event.key === "Escape" && modalView) {
            modalView = "";
            render();
        }
    });

    store = createStore();
    state = loadState();
    marketMatches = state.marketMatches;
    marketBadgeCount = state.marketBadgeCount;
    marketScanAt = state.marketLastScanAt;
    marketScanStatus = marketScanAt
        ? `Última varredura: ${new Date(marketScanAt).toLocaleString("pt-BR")} · ${marketMatches.length} correspondência(s).`
        : "";
    const builtInMapsChanged = seedBuiltInMaps();
    if ((builtInMapsChanged || stateNeedsMigration) && store) {
        saveState();
        stateNeedsMigration = false;
    }
    void checkForUpdate(true);
    window.setInterval(() => void checkForUpdate(), UPDATE_CHECK_INTERVAL);
    if (getMarketConfigCount() && isSafeSyncPage()
        && (!marketScanAt || Date.now() - marketScanAt >= MARKET_SCAN_INTERVAL)) {
        void scanMarket();
    }
    window.setInterval(() => {
        if (getMarketConfigCount() && isSafeSyncPage()) void scanMarket();
    }, MARKET_SCAN_INTERVAL);
    updateViewportMetrics();

    const currentEpisode = location.pathname === "/estagios"
        ? Number(new URLSearchParams(location.search).get("episodio"))
        : 0;
    if (currentEpisode && EPISODE_IDS.includes(currentEpisode)) {
        try {
            const result = readEpisodePage(document.documentElement.outerHTML, currentEpisode);
            if (result.stages.length) {
                applyEpisode(result);
                console.info(`[QOL - Digipets] Episódio ${currentEpisode} sincronizado a partir da página atual.`);
            }
        } catch (error) {
            console.error("[QOL - Digipets] Não foi possível ler o episódio aberto.", error);
        }
    }
    if (state.blockRepeatingPopups && !activatePopupFilter()) {
        console.warn("[QOL - Digipets] O bloqueio de popups não foi iniciado; o restante do QOL continua funcionando.");
    }
    installBattleResultObserver();
    window.setInterval(updateCountdowns, 1000);
    window.setInterval(checkBossAlerts, 15000);
})();
