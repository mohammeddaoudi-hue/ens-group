const postcodes={"1000":"Brussel","1020":"Brussel","1030":"Schaarbeek","1040":"Etterbeek","1050":"Elsene","1060":"Sint-Gillis","1070":"Anderlecht","1080":"Sint-Jans-Molenbeek","1081":"Koekelberg","1082":"Sint-Agatha-Berchem","1083":"Ganshoren","1090":"Jette","1120":"Brussel","1130":"Brussel","1140":"Evere","1150":"Sint-Pieters-Woluwe","1160":"Oudergem","1170":"Watermaal-Bosvoorde","1180":"Ukkel","1190":"Vorst","1200":"Sint-Lambrechts-Woluwe","1210":"Sint-Joost-ten-Node","1300":"Waver","1301":"Waver","1310":"Terhulpen","1315":"Incourt","1320":"Bevekom","1325":"Chaumont-Gistoux","1330":"Rixensart","1331":"Rixensart","1332":"Rixensart","1340":"Ottignies-Louvain-la-Neuve","1341":"Ottignies-Louvain-la-Neuve","1342":"Ottignies-Louvain-la-Neuve","1348":"Ottignies-Louvain-la-Neuve","1350":"Orp-Jauche","1357":"Hélécine","1360":"Perwijs","1367":"Ramillies","1370":"Geldenaken","1380":"Lasne","1390":"Graven","1400":"Nijvel","1401":"Nijvel","1402":"Nijvel","1404":"Nijvel","1410":"Waterloo","1420":"Eigenbrakel","1421":"Eigenbrakel","1428":"Eigenbrakel","1430":"Rebecq","1435":"Mont-Saint-Guibert","1440":"Kasteelbrakel","1450":"Chastre","1457":"Walhain","1460":"Itter","1461":"Itter","1470":"Genepiën","1471":"Genepiën","1472":"Genepiën","1473":"Genepiën","1474":"Genepiën","1476":"Genepiën","1480":"Tubeke","1490":"Court-Saint-Etienne","1495":"Villers-la-Ville","1500":"Halle","1501":"Halle","1502":"Halle","1540":"Pajottegem","1541":"Pajottegem","1547":"Bever","1560":"Hoeilaart","1570":"Pajottegem","1600":"Sint-Pieters-Leeuw","1601":"Sint-Pieters-Leeuw","1602":"Sint-Pieters-Leeuw","1620":"Drogenbos","1630":"Linkebeek","1640":"Sint-Genesius-Rode","1650":"Beersel","1651":"Beersel","1652":"Beersel","1653":"Beersel","1654":"Beersel","1670":"Pepingen","1671":"Pepingen","1673":"Pepingen","1674":"Pepingen","1700":"Dilbeek","1701":"Dilbeek","1702":"Dilbeek","1703":"Dilbeek","1730":"Asse","1731":"Asse","1740":"Ternat","1741":"Ternat","1742":"Ternat","1745":"Opwijk","1750":"Lennik","1755":"Pajottegem","1760":"Roosdaal","1761":"Roosdaal","1770":"Liedekerke","1780":"Wemmel","1785":"Merchtem","1790":"Affligem","1800":"Vilvoorde","1820":"Steenokkerzeel","1830":"Machelen","1831":"Machelen","1840":"Londerzeel","1850":"Grimbergen","1851":"Grimbergen","1852":"Grimbergen","1853":"Grimbergen","1860":"Meise","1861":"Meise","1880":"Kapelle-op-den-Bos","1910":"Kampenhout","1930":"Zaventem","1932":"Zaventem","1933":"Zaventem","1950":"Kraainem","1970":"Wezembeek-Oppem","1980":"Zemst","1981":"Zemst","1982":"Zemst","2000":"Antwerpen","2018":"Antwerpen","2020":"Antwerpen","2030":"Antwerpen","2040":"Antwerpen","2050":"Antwerpen","2060":"Antwerpen","2070":"Beveren-Kruibeke-Zwijndrecht","2100":"Antwerpen","2110":"Wijnegem","2140":"Antwerpen","2150":"Antwerpen","2160":"Wommelgem","2170":"Antwerpen","2180":"Antwerpen","2200":"Herentals","2220":"Heist-op-den-Berg","2221":"Heist-op-den-Berg","2222":"Heist-op-den-Berg","2223":"Heist-op-den-Berg","2230":"Herselt","2235":"Hulshout","2240":"Zandhoven","2242":"Zandhoven","2243":"Zandhoven","2250":"Olen","2260":"Westerlo","2270":"Herenthout","2275":"Lille","2280":"Grobbendonk","2288":"Grobbendonk","2290":"Vorselaar","2300":"Turnhout","2310":"Rijkevorsel","2320":"Hoogstraten","2321":"Hoogstraten","2322":"Hoogstraten","2323":"Hoogstraten","2328":"Hoogstraten","2330":"Merksplas","2340":"Beerse","2350":"Vosselaar","2360":"Oud-Turnhout","2370":"Arendonk","2380":"Ravels","2381":"Ravels","2382":"Ravels","2387":"Baarle-Hertog","2390":"Malle","2400":"Mol","2430":"Laakdal","2431":"Laakdal","2440":"Geel","2450":"Meerhout","2460":"Kasterlee","2470":"Retie","2480":"Dessel","2490":"Balen","2491":"Balen","2500":"Lier","2520":"Ranst","2530":"Boechout","2531":"Boechout","2540":"Hove","2547":"Lint","2550":"Kontich","2560":"Nijlen","2570":"Duffel","2580":"Putte","2590":"Berlaar","2600":"Antwerpen","2610":"Antwerpen","2620":"Hemiksem","2627":"Schelle","2630":"Aartselaar","2640":"Mortsel","2650":"Edegem","2660":"Antwerpen","2800":"Mechelen","2801":"Mechelen","2811":"Mechelen","2812":"Mechelen","2820":"Bonheiden","2830":"Willebroek","2840":"Rumst","2845":"Niel","2850":"Boom","2860":"Sint-Katelijne-Waver","2861":"Sint-Katelijne-Waver","2870":"Puurs-Sint-Amands","2880":"Bornem","2890":"Puurs-Sint-Amands","2900":"Schoten","2910":"Essen","2920":"Kalmthout","2930":"Brasschaat","2940":"Stabroek","2950":"Kapellen","2960":"Brecht","2970":"Schilde","2980":"Zoersel","2990":"Wuustwezel","3000":"Leuven","3001":"Leuven","3010":"Leuven","3012":"Leuven","3018":"Leuven","3020":"Herent","3040":"Huldenberg","3050":"Oud-Heverlee","3051":"Oud-Heverlee","3052":"Oud-Heverlee","3053":"Oud-Heverlee","3054":"Oud-Heverlee","3060":"Bertem","3061":"Bertem","3070":"Kortenberg","3071":"Kortenberg","3078":"Kortenberg","3080":"Tervuren","3090":"Overijse","3110":"Rotselaar","3111":"Rotselaar","3118":"Rotselaar","3120":"Tremelo","3128":"Tremelo","3130":"Begijnendijk","3140":"Keerbergen","3150":"Haacht","3190":"Boortmeerbeek","3191":"Boortmeerbeek","3200":"Aarschot","3201":"Aarschot","3202":"Aarschot","3210":"Lubbeek","3211":"Lubbeek","3212":"Lubbeek","3220":"Holsbeek","3221":"Holsbeek","3270":"Scherpenheuvel-Zichem","3271":"Scherpenheuvel-Zichem","3272":"Scherpenheuvel-Zichem","3290":"Diest","3293":"Diest","3294":"Diest","3300":"Tienen","3320":"Hoegaarden","3321":"Hoegaarden","3350":"Linter","3360":"Bierbeek","3370":"Boutersem","3380":"Glabbeek","3381":"Glabbeek","3384":"Glabbeek","3390":"Tielt-Winge","3391":"Tielt-Winge","3400":"Landen","3401":"Landen","3404":"Landen","3440":"Zoutleeuw","3450":"Geetbets","3454":"Geetbets","3460":"Bekkevoort","3461":"Bekkevoort","3470":"Kortenaken","3471":"Kortenaken","3472":"Kortenaken","3473":"Kortenaken","3500":"Hasselt","3501":"Hasselt","3510":"Hasselt","3511":"Hasselt","3512":"Hasselt","3520":"Zonhoven","3530":"Houthalen-Helchteren","3540":"Herk-de-Stad","3545":"Halen","3550":"Heusden-Zolder","3560":"Lummen","3570":"Alken","3580":"Beringen","3581":"Beringen","3582":"Beringen","3583":"Beringen","3590":"Diepenbeek","3600":"Genk","3620":"Lanaken","3621":"Lanaken","3630":"Maasmechelen","3631":"Maasmechelen","3640":"Kinrooi","3650":"Dilsen-Stokkem","3660":"Oudsbergen","3665":"As","3668":"As","3670":"Oudsbergen","3680":"Maaseik","3690":"Zutendaal","3700":"Tongeren-Borgloon","3717":"Herstappe","3720":"Hasselt","3721":"Hasselt","3722":"Hasselt","3723":"Hasselt","3724":"Hasselt","3730":"Bilzen-Hoeselt","3732":"Bilzen-Hoeselt","3740":"Bilzen-Hoeselt","3742":"Bilzen-Hoeselt","3746":"Bilzen-Hoeselt","3770":"Riemst","3790":"Voeren","3791":"Voeren","3792":"Voeren","3793":"Voeren","3798":"Voeren","3800":"Sint-Truiden","3803":"Sint-Truiden","3806":"Sint-Truiden","3830":"Wellen","3831":"Wellen","3832":"Wellen","3840":"Tongeren-Borgloon","3850":"Nieuwerkerken","3870":"Heers","3890":"Gingelom","3891":"Gingelom","3900":"Pelt","3910":"Pelt","3920":"Lommel","3930":"Hamont-Achel","3940":"Hechtel-Eksel","3941":"Hechtel-Eksel","3945":"Tessenderlo-Ham","3950":"Bocholt","3960":"Bree","3970":"Leopoldsburg","3971":"Leopoldsburg","3980":"Tessenderlo-Ham","3990":"Peer","4000":"Luik","4020":"Luik","4030":"Luik","4031":"Luik","4032":"Luik","4040":"Herstal","4041":"Herstal","4042":"Herstal","4050":"Chaudfontaine","4051":"Chaudfontaine","4052":"Chaudfontaine","4053":"Chaudfontaine","4100":"Seraing","4101":"Seraing","4102":"Seraing","4120":"Neupré","4121":"Neupré","4122":"Neupré","4130":"Esneux","4140":"Sprimont","4141":"Sprimont","4160":"Anthisnes","4161":"Anthisnes","4162":"Anthisnes","4163":"Anthisnes","4170":"Comblain-au-Pont","4171":"Comblain-au-Pont","4180":"Hamoir","4181":"Hamoir","4190":"Ferrières","4210":"Burdinne","4217":"Héron","4218":"Héron","4219":"Wasseiges","4250":"Geer","4252":"Geer","4253":"Geer","4254":"Geer","4257":"Berloz","4260":"Braives","4261":"Braives","4263":"Braives","4280":"Hannuit","4287":"Lijsem","4300":"Borgworm","4317":"Faimes","4340":"Awans","4342":"Awans","4347":"Fexhe-le-Haut-Clocher","4350":"Remicourt","4351":"Remicourt","4357":"Donceel","4360":"Oerle","4367":"Crisnée","4400":"Flémalle","4420":"Saint-Nicolas","4430":"Ans","4431":"Ans","4432":"Ans","4450":"Juprelle","4451":"Juprelle","4452":"Juprelle","4453":"Juprelle","4458":"Juprelle","4460":"Grâce-Hollogne","4470":"Saint-Georges-sur-Meuse","4480":"Engis","4500":"Hoei","4520":"Wanze","4530":"Villers-le-Bouillet","4537":"Verlaine","4540":"Amay","4550":"Nandrin","4557":"Tinlot","4560":"Clavier","4570":"Marchin","4577":"Modave","4590":"Ouffet","4600":"Wezet","4601":"Wezet","4602":"Wezet","4606":"Dalhem","4607":"Dalhem","4608":"Dalhem","4610":"Beyne-Heusay","4620":"Fléron","4621":"Fléron","4623":"Fléron","4624":"Fléron","4630":"Soumagne","4631":"Soumagne","4632":"Soumagne","4633":"Soumagne","4650":"Herve","4651":"Herve","4652":"Herve","4653":"Herve","4654":"Herve","4670":"Blegny","4671":"Blegny","4672":"Blegny","4680":"Oupeye","4681":"Oupeye","4682":"Oupeye","4683":"Oupeye","4684":"Oupeye","4690":"Bitsingen","4700":"Eupen","4701":"Eupen","4710":"Lontzen","4711":"Lontzen","4720":"Kelmis","4721":"Kelmis","4728":"Kelmis","4730":"Raeren","4731":"Raeren","4750":"Bütgenbach","4760":"Büllingen","4761":"Büllingen","4770":"Amel","4771":"Amel","4780":"Sankt Vith","4782":"Sankt Vith","4783":"Sankt Vith","4784":"Sankt Vith","4790":"Burg-Reuland","4791":"Burg-Reuland","4800":"Verviers","4801":"Verviers","4802":"Verviers","4820":"Dison","4821":"Dison","4830":"Limburg","4831":"Limburg","4834":"Limburg","4837":"Baelen","4840":"Welkenraat","4841":"Welkenraat","4845":"Jalhay","4850":"Blieberg","4851":"Blieberg","4852":"Blieberg","4860":"Pepinster","4861":"Pepinster","4870":"Trooz","4877":"Olne","4880":"Aubel","4890":"Thimister-Clermont","4900":"Spa","4910":"Theux","4920":"Aywaille","4950":"Waimes","4960":"Malmedy","4970":"Stavelot","4980":"Trois-Ponts","4983":"Trois-Ponts","4987":"Stoumont","4990":"Lierneux","5000":"Namen","5001":"Namen","5002":"Namen","5003":"Namen","5004":"Namen","5020":"Namen","5021":"Namen","5022":"Namen","5024":"Namen","5030":"Gembloers","5031":"Gembloers","5032":"Gembloers","5060":"Sambreville","5070":"Fosses-la-Ville","5080":"La Bruyère","5081":"La Bruyère","5100":"Namen","5101":"Namen","5140":"Sombreffe","5150":"Floreffe","5170":"Profondeville","5190":"Jemeppe-sur-Sambre","5300":"Andenne","5310":"Eghezée","5330":"Assesse","5332":"Assesse","5333":"Assesse","5334":"Assesse","5336":"Assesse","5340":"Gesves","5350":"Ohey","5351":"Ohey","5352":"Perwez-Haillot","5353":"Ohey","5354":"Ohey","5360":"Hamois","5361":"Hamois","5362":"Hamois","5363":"Hamois","5364":"Hamois","5370":"Havelange","5372":"Havelange","5374":"Havelange","5376":"Havelange","5377":"Somme-Leuze","5380":"Fernelmont","5500":"Dinant","5501":"Dinant","5502":"Dinant","5503":"Dinant","5504":"Dinant","5520":"Onhaye","5521":"Onhaye","5522":"Onhaye","5523":"Onhaye","5524":"Onhaye","5530":"Yvoir","5537":"Anhée","5540":"Hastière","5541":"Hastière","5542":"Hastière","5543":"Hastière","5544":"Hastière","5550":"Vresse-sur-Semois","5555":"Bièvre","5560":"Houyet","5561":"Houyet","5562":"Houyet","5563":"Houyet","5564":"Houyet","5570":"Beauraing","5571":"Beauraing","5572":"Beauraing","5573":"Beauraing","5574":"Beauraing","5575":"Gedinne","5576":"Beauraing","5580":"Rochefort","5590":"Ciney","5600":"Philippeville","5620":"Florennes","5621":"Florennes","5630":"Cerfontaine","5640":"Mettet","5641":"Mettet","5644":"Mettet","5646":"Mettet","5650":"Walcourt","5651":"Walcourt","5660":"Couvin","5670":"Viroinval","5680":"Doische","6000":"Charleroi","6001":"Charleroi","6010":"Charleroi","6020":"Charleroi","6030":"Charleroi","6031":"Charleroi","6032":"Charleroi","6040":"Charleroi","6041":"Charleroi","6042":"Charleroi","6043":"Charleroi","6044":"Charleroi","6060":"Charleroi","6061":"Charleroi","6110":"Montigny-le-Tilleul","6111":"Montigny-le-Tilleul","6120":"Ham-sur-Heure-Nalinnes","6140":"Fontaine-l'Évêque","6141":"Fontaine-l'Évêque","6142":"Fontaine-l'Évêque","6150":"Anderlues","6180":"Courcelles","6181":"Courcelles","6182":"Courcelles","6183":"Courcelles","6200":"Châtelet","6210":"Les Bons Villers","6211":"Les Bons Villers","6220":"Fleurus","6221":"Fleurus","6222":"Fleurus","6223":"Fleurus","6224":"Fleurus","6230":"Pont-à-Celles","6238":"Pont-à-Celles","6240":"Farciennes","6250":"Aiseau-Presles","6280":"Gerpinnes","6440":"Froidchapelle","6441":"Froidchapelle","6460":"Chimay","6461":"Chimay","6462":"Chimay","6463":"Chimay","6464":"Chimay","6470":"Sivry-Rance","6500":"Beaumont","6511":"Beaumont","6530":"Thuin","6531":"Thuin","6532":"Thuin","6533":"Thuin","6534":"Thuin","6536":"Thuin","6540":"Lobbes","6542":"Lobbes","6543":"Lobbes","6560":"Erquelinnes","6567":"Merbes-le-Château","6590":"Momignies","6591":"Momignies","6592":"Momignies","6593":"Momignies","6594":"Momignies","6596":"Momignies","6600":"Bastenaken","6630":"Martelange","6637":"Fauvillers","6640":"Vaux-sur-Sûre","6642":"Vaux-sur-Sûre","6660":"Houffalize","6661":"Houffalize","6662":"Houffalize","6663":"Houffalize","6666":"Houffalize","6670":"Gouvy","6671":"Gouvy","6672":"Gouvy","6673":"Gouvy","6674":"Gouvy","6680":"Sainte-Ode","6681":"Sainte-Ode","6686":"Bastenaken","6687":"Bastenaken","6688":"Bastenaken","6690":"Vielsalm","6692":"Vielsalm","6698":"Vielsalm","6700":"Aarlen","6704":"Aarlen","6706":"Aarlen","6717":"Attert","6720":"Habay","6721":"Habay","6723":"Habay","6724":"Habay","6730":"Tintigny","6740":"Étalle","6741":"Étalle","6742":"Étalle","6743":"Étalle","6747":"Saint-Léger","6750":"Musson","6760":"Virton","6761":"Virton","6762":"Virton","6767":"Rouvroy","6769":"Meix-devant-Virton","6780":"Messancy","6781":"Messancy","6782":"Messancy","6790":"Aubange","6791":"Aubange","6792":"Aubange","6800":"Libramont-Chevigny","6810":"Chiny","6811":"Chiny","6812":"Chiny","6813":"Chiny","6820":"Florenville","6821":"Florenville","6823":"Florenville","6824":"Florenville","6830":"Bouillon","6831":"Bouillon","6832":"Bouillon","6833":"Bouillon","6834":"Bouillon","6836":"Bouillon","6838":"Bouillon","6840":"Neufchâteau","6850":"Paliseul","6851":"Paliseul","6852":"Paliseul","6853":"Paliseul","6856":"Paliseul","6860":"Léglise","6870":"Saint-Hubert","6880":"Bertrix","6887":"Herbeumont","6890":"Libin","6900":"Marche-en-Famenne","6920":"Wellin","6921":"Wellin","6922":"Wellin","6924":"Wellin","6927":"Tellin","6929":"Daverdisse","6940":"Durbuy","6941":"Durbuy","6950":"Nassogne","6951":"Nassogne","6952":"Nassogne","6953":"Nassogne","6960":"Manhay","6970":"Tenneville","6971":"Tenneville","6972":"Tenneville","6980":"La Roche-en-Ardenne","6982":"La Roche-en-Ardenne","6983":"La Roche-en-Ardenne","6984":"La Roche-en-Ardenne","6986":"La Roche-en-Ardenne","6987":"Rendeux","6990":"Hotton","6997":"Érezée","7000":"Bergen","7011":"Bergen","7012":"Bergen","7020":"Bergen","7021":"Bergen","7022":"Bergen","7024":"Bergen","7030":"Bergen","7031":"Bergen","7032":"Bergen","7033":"Bergen","7034":"Bergen","7040":"Quévy","7041":"Quévy","7050":"Jurbeke","7060":"Zinnik","7061":"Zinnik","7062":"Zinnik","7063":"Zinnik","7070":"Le Rœulx","7080":"Frameries","7090":"'s-Gravenbrakel","7100":"La Louvière","7110":"La Louvière","7120":"Estinnes","7130":"Binche","7131":"Binche","7133":"Binche","7134":"Binche","7140":"Morlanwelz","7141":"Morlanwelz","7160":"Chapelle-lez-Herlaimont","7170":"Manage","7180":"Seneffe","7181":"Seneffe","7190":"Écaussinnes","7191":"Écaussinnes","7300":"Boussu","7301":"Boussu","7320":"Bernissart","7321":"Bernissart","7322":"Bernissart","7330":"Saint-Ghislain","7331":"Saint-Ghislain","7332":"Saint-Ghislain","7333":"Saint-Ghislain","7334":"Saint-Ghislain","7340":"Colfontaine","7350":"Hensies","7370":"Dour","7380":"Quiévrain","7382":"Quiévrain","7387":"Honnelles","7390":"Quaregnon","7500":"Doornik","7501":"Doornik","7502":"Doornik","7503":"Doornik","7504":"Doornik","7506":"Doornik","7520":"Doornik","7521":"Doornik","7522":"Doornik","7530":"Doornik","7531":"Doornik","7532":"Doornik","7533":"Doornik","7534":"Doornik","7536":"Doornik","7538":"Doornik","7540":"Doornik","7542":"Doornik","7543":"Doornik","7548":"Doornik","7600":"Péruwelz","7601":"Péruwelz","7602":"Péruwelz","7603":"Péruwelz","7604":"Péruwelz","7608":"Péruwelz","7610":"Rumes","7611":"Rumes","7618":"Rumes","7620":"Brunehaut","7621":"Brunehaut","7622":"Brunehaut","7623":"Brunehaut","7624":"Brunehaut","7640":"Antoing","7641":"Antoing","7642":"Antoing","7643":"Antoing","7700":"Moeskroen","7711":"Moeskroen","7712":"Moeskroen","7730":"Steenput","7740":"Pecq","7742":"Pecq","7743":"Pecq","7750":"Mont-de-l'Enclus","7760":"Celles","7780":"Komen-Waasten","7781":"Komen-Waasten","7782":"Komen-Waasten","7783":"Komen-Waasten","7784":"Komen-Waasten","7800":"Aat","7801":"Aat","7802":"Aat","7803":"Aat","7804":"Aat","7810":"Aat","7811":"Aat","7812":"Aat","7822":"Aat","7823":"Aat","7830":"Opzullik","7850":"Edingen","7860":"Lessen","7861":"Lessen","7862":"Lessen","7863":"Lessen","7864":"Lessen","7866":"Lessen","7870":"Lens","7880":"Vloesberg","7890":"Elzele","7900":"Leuze-en-Hainaut","7901":"Leuze-en-Hainaut","7903":"Leuze-en-Hainaut","7904":"Leuze-en-Hainaut","7906":"Leuze-en-Hainaut","7910":"Frasnes-lez-Anvaing","7911":"Frasnes-lez-Anvaing","7912":"Frasnes-lez-Anvaing","7940":"Brugelette","7941":"Brugelette","7942":"Brugelette","7943":"Brugelette","7950":"Chièvres","7951":"Chièvres","7970":"Belœil","7971":"Belœil","7972":"Belœil","7973":"Belœil","8000":"Brugge","8020":"Oostkamp","8200":"Brugge","8210":"Zedelgem","8211":"Zedelgem","8300":"Knokke-Heist","8301":"Knokke-Heist","8310":"Brugge","8340":"Damme","8370":"Blankenberge","8377":"Zuienkerke","8380":"Brugge","8400":"Oostende","8420":"De Haan","8421":"De Haan","8430":"Middelkerke","8431":"Middelkerke","8432":"Middelkerke","8433":"Middelkerke","8434":"Middelkerke","8450":"Bredene","8460":"Oudenburg","8470":"Gistel","8480":"Ichtegem","8490":"Jabbeke","8500":"Kortrijk","8501":"Kortrijk","8510":"Kortrijk","8511":"Kortrijk","8520":"Kuurne","8530":"Harelbeke","8531":"Harelbeke","8540":"Deerlijk","8550":"Zwevegem","8551":"Zwevegem","8552":"Zwevegem","8553":"Zwevegem","8554":"Zwevegem","8560":"Wevelgem","8570":"Anzegem","8572":"Anzegem","8573":"Anzegem","8580":"Avelgem","8581":"Avelgem","8582":"Avelgem","8583":"Avelgem","8587":"Spiere-Helkijn","8600":"Diksmuide","8610":"Kortemark","8620":"Nieuwpoort","8630":"Veurne","8640":"Vleteren","8647":"Lo-Reninge","8650":"Houthulst","8660":"De Panne","8670":"Koksijde","8680":"Koekelare","8690":"Alveringem","8691":"Alveringem","8700":"Tielt","8710":"Wielsbeke","8720":"Dentergem","8730":"Beernem","8740":"Pittem","8750":"Wingene","8755":"Wingene","8760":"Tielt","8770":"Ingelmunster","8780":"Oostrozebeke","8790":"Waregem","8791":"Waregem","8792":"Waregem","8793":"Waregem","8800":"Roeselare","8810":"Lichtervelde","8820":"Torhout","8830":"Hooglede","8840":"Staden","8850":"Ardooie","8851":"Ardooie","8860":"Lendelede","8870":"Izegem","8880":"Ledegem","8890":"Moorslede","8900":"Ieper","8902":"Ieper","8904":"Ieper","8906":"Ieper","8908":"Ieper","8920":"Langemark-Poelkapelle","8930":"Menen","8940":"Wervik","8950":"Heuvelland","8951":"Heuvelland","8952":"Heuvelland","8953":"Heuvelland","8954":"Heuvelland","8956":"Heuvelland","8957":"Mesen","8958":"Heuvelland","8970":"Poperinge","8972":"Poperinge","8978":"Poperinge","8980":"Zonnebeke","9000":"Gent","9030":"Gent","9031":"Gent","9032":"Gent","9040":"Gent","9041":"Gent","9042":"Gent","9050":"Gent","9051":"Gent","9052":"Gent","9060":"Zelzate","9070":"Destelbergen","9080":"Lochristi","9090":"Merelbeke-Melle","9100":"Sint-Niklaas","9111":"Sint-Niklaas","9112":"Sint-Niklaas","9120":"Beveren-Kruibeke-Zwijndrecht","9130":"Beveren-Kruibeke-Zwijndrecht","9140":"Temse","9150":"Beveren-Kruibeke-Zwijndrecht","9160":"Lokeren","9170":"Sint-Gillis-Waas","9180":"Lokeren","9185":"Lochristi","9190":"Stekene","9200":"Dendermonde","9220":"Hamme","9230":"Wetteren","9240":"Zele","9250":"Waasmunster","9255":"Buggenhout","9260":"Wichelen","9270":"Laarne","9280":"Lebbeke","9290":"Berlare","9300":"Aalst","9308":"Aalst","9310":"Aalst","9320":"Aalst","9340":"Lede","9400":"Ninove","9401":"Ninove","9402":"Ninove","9403":"Ninove","9404":"Ninove","9406":"Ninove","9420":"Erpe-Mere","9450":"Haaltert","9451":"Haaltert","9470":"Denderleeuw","9472":"Denderleeuw","9473":"Denderleeuw","9500":"Geraardsbergen","9506":"Geraardsbergen","9520":"Sint-Lievens-Houtem","9521":"Sint-Lievens-Houtem","9550":"Herzele","9551":"Herzele","9552":"Herzele","9570":"Lierde","9571":"Lierde","9572":"Lierde","9600":"Ronse","9620":"Zottegem","9630":"Zwalm","9636":"Zwalm","9660":"Brakel","9661":"Brakel","9667":"Horebeke","9680":"Maarkedal","9681":"Maarkedal","9688":"Maarkedal","9690":"Kluisbergen","9700":"Oudenaarde","9750":"Kruisem","9770":"Kruisem","9771":"Kruisem","9772":"Kruisem","9790":"Wortegem-Petegem","9800":"Deinze","9810":"Nazareth-De Pinte","9820":"Merelbeke-Melle","9830":"Sint-Martens-Latem","9831":"Sint-Martens-Latem","9840":"Nazareth-De Pinte","9850":"Deinze","9860":"Oosterzele","9870":"Zulte","9880":"Aalter","9881":"Aalter","9890":"Gavere","9900":"Eeklo","9910":"Aalter","9920":"Lievegem","9921":"Lievegem","9930":"Lievegem","9931":"Lievegem","9932":"Lievegem","9940":"Evergem","9950":"Lievegem","9960":"Assenede","9961":"Assenede","9968":"Assenede","9970":"Kaprijke","9971":"Kaprijke","9980":"Sint-Laureins","9981":"Sint-Laureins","9982":"Sint-Laureins","9988":"Sint-Laureins","9990":"Maldegem","9991":"Maldegem","9992":"Maldegem"};
const form=one('#aanvraag'),steps=all('.step'),prevStep=one('.back'),pc=one('#postcode');
const zip=one('#zip'),regionAnswer=one('#check-output'),regionLinks=one('#region-links');
let stage=0, job='', kind=document.body.classList.contains('page-plaatsbezoek')?'Plaatsbezoek':'Offerte';
const answerBox=one('#ons-antwoord');
const townButtons=all('#werkgebied button[data-zip]');
const zipForm=one('#regio');
const lookup=code=>/^[1-9]\d{3}$/.test(code)&&Object.hasOwn(postcodes,code)?postcodes[code]:'';
let propagated='', queuedScroll=0;
function checkArea(code,explicit=false,scroll=false){
  cancelAnimationFrame(queuedScroll);
  const town=lookup(code), error=!town&&(explicit||code.length===4);
  townButtons.forEach(b=>b.setAttribute('aria-pressed',String(!!town&&b.dataset.zip===code)));
  regionAnswer.classList.toggle('yes',!!town);
  regionAnswer.textContent=town?'Ja, wij komen in '+town+'.':!error?'':code.length===4?'Deze postcode kennen we niet. Kijkt u hem even na?':'Vul de vier cijfers van uw postcode in.';
  regionLinks.hidden=!town;
  answerBox.hidden=!town&&!error;
  if(error)zip.setAttribute('aria-invalid','true');else zip.removeAttribute('aria-invalid');
  if(!pc){
    one('a',regionLinks).href=town?'offerte.html#postcode-'+code:'offerte.html';
  }else if(town || (propagated&&pc.value===propagated)){
    pc.value=town?code:'';
    propagated=pc.value;
    postalStep();
  }
  if(town&&scroll){
    if(document.activeElement===zip)zip.blur();
    queuedScroll=requestAnimationFrame(()=>{
      if(answerBox.hidden||regionLinks.hidden)return;
      answerBox.focus({preventScroll:true});
      answerBox.scrollIntoView({block:'center',behavior:motion.matches?'instant':'smooth'});
    });
  }
}
townButtons.forEach(b=>b.addEventListener('click',()=>{
  zip.value=b.dataset.zip;
  checkArea(zip.value,true,true);
}));
window.addEventListener('submit',e=>{
  if(e.target!==zipForm)return;
  e.preventDefault();
  checkArea(zip.value,true,true);
  if(!lookup(zip.value))zip.focus({preventScroll:true});
},true);
zip?.addEventListener('input',()=>{
  zip.value=zip.value.replace(/\D/g,'').slice(0,4);
  checkArea(zip.value,false,false);
});
function postalStep(){return !!lookup(pc.value)}
window.addEventListener('pageshow',()=>{
  if(zip&&(zip.value||!answerBox.hidden))checkArea(zip.value);
  if(pc)postalStep();
});

function showForm(el){
  const {top,bottom}=el.getBoundingClientRect();
  if(top<80||bottom>innerHeight-12)el.scrollIntoView({block:'start',behavior:motion.matches?'instant':'smooth'});
}

if(form){
function step(n,focus=true){
  stage=n;
  clearTimeout(busy);
  one('.analyse',form).hidden=one('.bedankt',form).hidden=one('.fout',form).hidden=true;
  one('.wizard-head',form).hidden=one('.wizard-bar',form).hidden=false;
  steps.forEach((s,i)=>{s.hidden=i!==n;s.disabled=i!==n});
  backTop.hidden=prevStep.hidden=!n;
  one('#counter').textContent='Stap '+(n+1)+' van '+steps.length;
  one('#wizard-kind').textContent=(kind==='Offerte'?'Gratis offerte':'Gratis bezoek')+(n&&job&&!job.startsWith('Anders')&&innerWidth>579?' voor '+job.toLowerCase():'');
  all('.wizard-bar i').forEach((el,i)=>el.classList.toggle('filled',i<=n));
  if(n===1)askDetail();
  if(n===3){
    postalStep();
    one('.summary').textContent=[job,eerste,detail,start].filter((x,i)=>x&&!x.startsWith('Ik weet')&&(i||!x.startsWith('Anders'))).join(' · ');
    const bericht=one('[name=bericht]',form),anders=/anders/i.test([job,eerste,detail].join(' '));
    bericht.placeholder=anders?'Vertel kort wat u wilt laten doen':questions[job][2];
    if(anders)bericht.closest('details').open=true;
    one('[type=submit]',form).textContent='Gratis voorstel aanvragen';
  }
  if(focus){
    one('legend',steps[n]).focus({preventScroll:true});
    showForm(form);
  }
}
let busy,detail='',start='',eerste='';
// Vervolgvragen. De iconen bevatten geen tekst, zo blijft de waarde van de knop gelijk.
const backTop=prevStep.cloneNode(true);
backTop.className='back-top';
backTop.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" class="icon"><use href="#arrow"/></svg>');
one('.wizard-head',form).append(backTop);

const choiceIcon=(()=>{
  const path=d=>'<path d="'+d+'"/>';
  const sheet=(height=17)=>path('M3 9 16 3l13 6-13 6Z')+path('M3 9v'+(height-9)+'l13 6 13-6V9')+path('M16 15v'+(height-9));
  const calendar=mark=>path('M4 9q0-3 3-3h18q3 0 3 3v16q0 3-3 3H7q-3 0-3-3ZM4 12h24M10 3v5m12-5v5'+mark);
  const windowFrame=(x,w)=>path('M'+x+' 6h'+w+'v20H'+x+'Z')+path('M'+x+' 6h'+w+'v6H'+x+'Z');
  const gable=path('M3 15 16 4l13 11M6 13v15h20V13');
  const flat=path('M5 11v16h22V11M10 27V16h12v11')+path('M3 6h26v5H3z');
  const skylight=path('M9.5 4H29l-6 24H3ZM7 13h19m-14 8 5-4');
  const timer='#klok';
  const more=path('M29 16a13 13 0 1 1-26 0 13 13 0 1 1 26 0ZM12 12a4 3.6 0 1 1 6 3l-2 1.5V18m0 4v.3');
  const drop=path('M16 3C13 8 6 15 6 19a10 10 0 0 0 20 0c0-5-7-12-10-16Z')+path('M10 19q0 4 4 5');
  const bolt=path('M18 2 5 18h10l-2 12 14-18H17Z');
  const room=path('M4 8 16 3l12 5v16l-12 5-12-5Z');
  const panes=windowFrame(4,12)+windowFrame(16,12);
  const icon={
    'Zo snel mogelijk':bolt,
    'Binnen 3 maanden':calendar('M13 16h6l-3.5 3.5h1.2c4 0 3.6 6.3-3.3 4.3'),
    'Binnen 6 maanden':calendar('M19 16q-6-2-6 5a3.1 3.1 0 1 0 3-2.5q-2 0-3 2'),
    'Ik weet het nog niet':more,'Ik twijfel nog':more,'Ik weet het niet':more,
    'Een nieuwe woning':gable+path('M13 28v-8h6v8'),
    'Een aanbouw':path('M2 12 11 4l9 8M5 10v17h14V11M9 27v-8h5v8')+path('M19 16h10v11H19Z'),
    'Een extra verdieping':path('M5 27V9h22v18ZM5 18h22m-17 5h3m6 0h3')+path('M5 9h22v9H5Z')+path('M12 3h8m-9 10h10'),
    'Een muur uitbreken':path('M3 27V6h26v21H3ZM11 27V16h10v11M3 20h8m10 0h8M3 13h26')+path('M9 6h14v7H9Z'),
    'Een nieuw dak':'#roof',
    'Een herstelling':path('M17 7a8 8 0 0 0-1 8L4 25a2.6 2.6 0 0 0 4 4l11-12a8 8 0 0 0 10-10l-5 5-5-5 5-4q-4-1-7 4Z'),
    'Isolatie':sheet(16)+path('M3 20l13 6 13-6'),
    'Een dakraam of dakkapel':skylight,
    'Crepi':'#finish',
    'Gevelbekleding':'#clad',
    'Isolatie en een nieuwe afwerking':sheet(15)+path('M3 19l13 6 13-6M3 23l13 6 13-6'),
    'Nieuwe ramen':panes+path('m8 20 4-4m8 4 4-4M2 26h28'),
    'Een voordeur':path('M6 28V4h20v24M3 28h26')+path('M10 28V8h12v20Z')+path('M18 18h1'),
    'Een schuifraam':panes+path('M2 28h28M8 19h15m-4-4 4 4-4 4'),
    'Ramen en deuren':'#frame',
    'Muren':room+path('M4 8 16 13v16M8 14l4 2m-4 3 4 2')+path('m16 13 12-5'),
    'Plafonds':room+path('M4 8l12 5 12-5m-16 0 4-1.7L20 8')+path('M16 13v16'),
    'Muren en plafonds':room+path('m4 8 12 5 12-5M8 15l4 2m0-9 4-1.7L20 8M16 13v16'),
    'De hele woning':gable+path('M6 20h20m-10 0v8'),
    'Ik woon er al':gable+path('M16 26c-2-2-7-5-5-8q2-3 5 0 3-3 5 0c2 3-3 6-5 8Z'),
    'Ik heb ze pas gekocht':path('M16 15a7.5 7.5 0 1 0-2-4L3 22v6h6v-4h4v-4l4-4Z')+path('M22 9h1'),
    'Ik wil ze nog kopen':path('M5 23V5h20v9M4 5h24M9 5v6m12-6v6')+path('M9 11h12v12H9Z')+path('M4 28h7m2-11h4'),
    'Ik ga nieuw bouwen':'#brick',
    'Het lekt':drop,'Het regent nu binnen':drop,
    'Losse of kapotte pannen':path('M8 4h18l-3 11-4 2-5-5-4 4-5-2ZM5 18l5 2 4-4 5 5 4-2-2 9H3Z'),
    'Schade na een storm':path('M8 20a6 6 0 0 1 0-12 8 8 0 0 1 15 2 5 5 0 1 1 1 10')+path('M17 13 10 22h6l-1 8 8-11h-7Z'),
    'Goot, schouw of dakraam':skylight,'Deze week nog':calendar('M12 16h8l-5 8'),
    'Binnen een maand':calendar('M14 18l3-2v8m-3 0h6'),'Het is niet dringend':timer,
    'Onder een hellend dak':gable+path('M9 22h14'),
    'Op een plat dak':flat,'Op de zoldervloer':gable+path('M6 17h20v4H6Z'),
    'Nog geen isolatie':path('M3 12 16 6l13 6-13 6ZM3 20l13 6 13-6M11 3l10 26'),
    'Een dunne laag':sheet(13),'Oude isolatie':sheet(16)+path('M4 20l8 3 4-1 4 4 8-4'),
    'Een dakraam plaatsen':skylight,'Een oud dakraam vervangen':skylight+path('M22 28h8m-3-3 3 3-3 3'),
    'Een dakkapel':gable+path('M10 16h12v12H10Z')+path('M16 16v12'),
    'Eén':windowFrame(9,14),'Twee':panes,'Drie of meer':windowFrame(2.5,9)+windowFrame(11.5,9)+windowFrame(20.5,9),
    'Een hellend dak':'#roof','Een plat dak':flat,'Allebei':path('M2 16 11 6l9 10M5 14v13h22V16H17v11')+path('M17 13h12v4H17Z'),
    'Pannen':path('M7 5h22l-5 22H2Z')+path('M5 16h21M14 5l-2 11M22 5l-2 11m-4 0-2 11'),
    'Leien':path('M7 5h22l-5 22H2Z')+path('M5 16h21M18 5l-2 11m-6 0-2 11m14-11-2 11'),
    'Golfplaten':path('M7 6q3-4 6 0t6 0 6 0 5 0l-5 20q-3 4-6 0t-6 0-6 0-5 0Z')+path('M13 6 8 26M19 6l-5 20M25 6l-5 20'),
    'Iets anders':path('M3 16a13 13 0 1 0 26 0 13 13 0 1 0-26 0M9 16h.5m6.3 0h.5m6.3 0h.5'),
    'Ja, ook isoleren':sheet(14)+path('M12 26h8m-4-4v8'),
    'Het is al geïsoleerd':sheet(14)+path('m11 25 4 4 7-7'),
    'Alleen als het nodig is':more,
    'Minder dan 20 jaar':calendar('M12 20l8-4m-8 4 8 4'),
    '20 tot 40 jaar':timer,
    'Ouder dan 40 jaar':calendar('M20 20l-8-4m8 4-8 4'),
    'Op de woning':gable+path('M13 28v-8h6v8'),
    'Op een garage':flat+path('M11 20h10m-10 4h10'),
    'Op een appartementsgebouw':'#clad',
    'De laag is versleten':sheet(14)+path('M3 21l8 4 4-3 3 5 11-6'),
    'Een volledig nieuw dak':flat,'Een nieuwe laag':sheet(14)+path('M3 21l13 6 13-6'),'Een lek herstellen':drop,
    'Enkele kamers verbouwen':path('M4 5h24v22H4ZM4 16h9m6 0h9M17 5v6m0 9v7'),'Metselwerk of beton':'#brick',
    'Afbraakwerken':path('M3 15h26l-3 12H6Z')+path('m8 15 3-7 5 3 4-6 4 10'),
    'Anders / combinatie':path('M4 4h10v10H4ZM18 4h10v10H18ZM4 18h10v10H4ZM23 18v10m-5-5h10'),
    'Later dan 6 maanden':calendar('M10 20h12m-4-4 4 4-4 4'),
    'De hele woning renoveren':gable+path('M6 20h20m-10 0v8'),
    'Dak en gevel':'#roof','Gevel en ramen':path('M5 28V4h22v24ZM5 28h22')+path('M10 9h4v5h-4Zm8 0h4v5h-4Zm-8 9h4v5h-4Zm8 0h4v5h-4Z'),
    'Alleen nieuw glas':windowFrame(5,22)+path('m12 20 5-5m0 6 4-4'),
    'Op meerdere plaatsen':path('M2 16 11 6l9 10M5 14v13h22V16H17v11')+path('M17 13h12v4H17Z')
  };
  icon['Hellend met pannen']=icon.Pannen;
  icon['Hellend met leien']=icon.Leien;
  icon['Op een aanbouw']=icon['Een aanbouw'];
  icon['Ergens anders']=icon['Iets anders'];
  return button=>{
    const shape=icon[button.textContent.trim().replace(/\s+/g,' ')];
    if(!shape)return;
    const shared=shape.startsWith('#');
    button.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" class="icon" viewBox="0 0 '+(shared?'24 24':'32 32')+'">'+
      (shared?'<use href="'+shape+'"/>':shape)+'</svg>');
  };
})();
all('.job-choice.kort button',form).forEach(choiceIcon);
const questions={
  'Algemene bouwwerken':['Wat wilt u laten doen?',['De hele woning renoveren','Enkele kamers verbouwen','Een muur uitbreken','Metselwerk of beton','Afbraakwerken','Anders / combinatie'],'Bijvoorbeeld een open keuken in een rijwoning'],
  'Ruwbouw':['Wat wilt u laten bouwen?',['Een nieuwe woning','Een aanbouw','Een extra verdieping','Een muur uitbreken','Anders / combinatie'],'Bijvoorbeeld een aanbouw van 30 m² aan de keuken'],
  'Dakwerken':['Wat is er nodig aan uw dak?',['Een nieuw dak','Een herstelling','Isolatie','Een dakraam of dakkapel','Anders / combinatie'],'Bijvoorbeeld nieuwe pannen op een rijwoning'],
  'Gevelwerken':['Wat wilt u aan uw gevel laten doen?',['Crepi','Gevelbekleding','Isolatie en een nieuwe afwerking','Een herstelling','Anders / combinatie','Ik twijfel nog'],'Bijvoorbeeld witte crepi op de voorgevel'],
  'Ramen en deuren':['Wat wilt u laten plaatsen?',['Nieuwe ramen','Een voordeur','Ramen en deuren','Een schuifraam','Alleen nieuw glas','Anders / combinatie'],'Bijvoorbeeld zes ramen en een voordeur'],
  'Bezettingswerken':['Wat wilt u laten pleisteren?',['Muren','Plafonds','Muren en plafonds','De hele woning','Een herstelling','Anders / combinatie'],'Bijvoorbeeld twee slaapkamers en de gang'],
  'Anders / combinatie':['Wat hebt u in gedachten?',['De hele woning renoveren','Een nieuwe woning','Dak en gevel','Gevel en ramen','Iets anders'],'Bijvoorbeeld nieuwe ramen en crepi']
};
function askDetail(){
  const [title,options]=questions[job];
  one('#detail-vraag').textContent=title;
  one('#detail-keuze').innerHTML=options.map(o=>'<button type="button" aria-pressed="'+(o===detail)+'">'+o+'</button>').join('');
  all('#detail-keuze button',form).forEach(choiceIcon);
}
one('#detail-keuze').onclick=e=>{
  const b=e.target.closest('button');
  if(b){detail=b.textContent;step(2)}
};
all('[data-start]').forEach(b=>b.onclick=()=>{
  start=b.dataset.start;
  all('[data-start]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
  analyse();
});
function selectJob(name){
  if(job!==name)detail='';
  job=name;
  all('[data-job]').forEach(b=>b.setAttribute('aria-pressed',String(name===b.dataset.job)));
}
all('[data-job]').forEach(b=>b.onclick=()=>{selectJob(b.dataset.job);step(1)});
function analyse(){
  const box=one('.analyse',form),text=one('strong',box);
  steps[stage].hidden=backTop.hidden=prevStep.hidden=true;
  box.classList.remove('klaar');text.textContent='Gegevens analyseren';box.hidden=false;
  clearTimeout(busy);
  busy=setTimeout(()=>{
    text.textContent='Gegevens geanalyseerd';box.classList.add('klaar');
    busy=setTimeout(()=>step(3),900);
  },1600);
}
one('#wijzig').onclick=()=>step(0);
backTop.onclick=prevStep.onclick=()=>step(Math.max(0,stage-1));
const jobs={"algemene-bouwwerken":"Algemene bouwwerken","ruwbouw":"Ruwbouw","dakwerken":"Dakwerken","gevelwerken":"Gevelwerken","ramen-en-deuren":"Ramen en deuren","bezettingswerken":"Bezettingswerken","meerdere":"Anders / combinatie"};

const id=new URLSearchParams(location.search).get('dienst');
const region=location.hash.match(/^#postcode-(\d{4})$/);
if(region&&lookup(region[1]))pc.value=region[1];
const eigen=one('#vragen');
if(eigen){
 questions.Dakwerken=JSON.parse(eigen.textContent);selectJob('Dakwerken');
 all('[data-eerste]').forEach(b=>b.onclick=()=>{eerste=b.textContent;all('[data-eerste]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));step(1)});
}
if(!eigen&&Object.hasOwn(jobs,id)){selectJob(jobs[id]);step(1,false)}else step(0,false);
document.addEventListener('click',e=>{
  const link=e.target.closest('[data-kind]');
  if(!link)return;
  
  kind=link.dataset.kind;
  one('#wizard-kind').textContent=kind==='Offerte'?'Gratis offerte':'Gratis bezoek';
  one('.quote-copy h2').innerHTML=kind==='Offerte'?'Gratis offerte<br>aanvragen':'Gratis bezoek<br>aanvragen';
  selectJob('');step(0,false);
  if(link.closest('#region-links')){pc.value=zip.value;postalStep()}
});
form.onsubmit=e=>{
  e.preventDefault();
  if(stage!==3||!job)return step(0);
  const f=form.elements,telefoon=f.telefoon.value.trim();
  prepare(form,{soort:kind,werken:job,keuze:[eerste,detail].filter(Boolean).join(' · '),start,postcode:pc.value,gemeente:postcodes[pc.value],naam:f.naam.value.trim(),telefoon,email:f.email.value.trim(),bericht:f.bericht.value.trim()},thanks=>{
    one('b',thanks).textContent=telefoon;
    steps[3].hidden=prevStep.hidden=one('.wizard-head',form).hidden=true;
    one('.wizard-bar',form).hidden=true;
    thanks.hidden=false;thanks.focus({preventScroll:true});showForm(form);
  });
};
}
// Adres dat de aanvragen ontvangt: GoHighLevel, subaccount ENS Group, workflow "Lead Capture and Follow-up".
const ontvanger='';
// Belgisch nummer naar +32, zodat het contact herkend wordt en de bel- en statuslinks werken.
function telefoonE164(t){
  const c=String(t).replace(/[^\d+]/g,'').replace(/(?!^)\+/g,'');
  if(c.startsWith('+'))return c.replace(/^\+320/,'+32');
  if(c.startsWith('00'))return '+'+c.slice(2);
  if(c.startsWith('32')&&c.length>=10)return '+'+c;
  if(c.startsWith('0'))return '+32'+c.slice(1);
  return /^4\d{8}$/.test(c)?'+32'+c:c;
}
// De velden die de workflow leest. "Type werk" en "Bron lead" zijn keuzelijsten: alleen deze exacte namen worden bewaard.
function aanvraag(d){
  const q=new URLSearchParams(location.search),utm=k=>(q.get(k)||'').slice(0,200),bron=utm('utm_source').toLowerCase();
  const advertentie=['gclid','gbraid','wbraid','gad_source','gad_campaignid'].some(k=>q.has(k))||bron==='google'&&/^(cpc|ppc|paid)/i.test(utm('utm_medium'));
  const [voornaam='',...rest]=d.naam.split(/\s+/).filter(Boolean).map((w,i)=>i&&/[A-Z]/.test(d.naam)?w:w[0].toUpperCase()+w.slice(1));
  const plaats=d.postcode?d.postcode+' '+d.gemeente:'',pad=location.pathname,vraag=d.soort==='Vraag';
  return {
    firstName:voornaam,lastName:rest.join(' '),name:d.naam,email:d.email.toLowerCase(),phone:telefoonE164(d.telefoon),
    postalCode:d.postcode||'',city:d.gemeente||'',country:'BE',adres_project:plaats,
    type_werk:vraag?'Nog te bepalen':d.werken.startsWith('Anders')?'Combinatie van werken':d.werken,
    aanvullende_info:[vraag?'Vraag via de website':d.soort==='Plaatsbezoek'?'Wil een gratis bezoek':'Wil een gratis offerte',d.werken&&'Werken: '+d.werken,d.keuze&&'Keuze: '+d.keuze,d.start&&'Start: '+d.start,plaats&&'Plaats: '+plaats,d.bericht&&'Bericht: '+d.bericht,'Pagina: '+pad].filter(Boolean).join('\n'),
    bron_lead:advertentie?'Google Ads':q.has('fbclid')||/^(facebook|instagram|meta|fb|ig)$/.test(bron)?'Social':'Website',
    bron_lead_detail:'site:'+(vraag?'vraag':d.soort==='Plaatsbezoek'?'bezoek':'offerte')+':'+pad,
    soort:d.soort,page_path:pad,source:'contact_form',submitted_at:new Date().toISOString(),
    utm_source:utm('utm_source'),utm_medium:utm('utm_medium'),utm_campaign:utm('utm_campaign'),utm_term:utm('utm_term'),utm_content:utm('utm_content'),gclid:utm('gclid'),fbclid:utm('fbclid')
  };
}
// Valt de verbinding weg of hapert de ontvanger, dan gaat de aanvraag vanzelf nog twee keer. Na 15 seconden zonder antwoord stopt het wachten.
async function verstuur(lead,poging=1){
  const stop=new AbortController(),klok=setTimeout(()=>stop.abort(),15000);
  let hapert;
  try{
    const answer=await fetch(ontvanger,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(lead),keepalive:true,signal:stop.signal});
    if(answer.ok)return;
    hapert=answer.status>=500;
  }catch{hapert=!stop.signal.aborted}
  finally{clearTimeout(klok)}
  if(!hapert||poging>2)throw Error('niet verstuurd');
  await new Promise(r=>setTimeout(r,poging*1500));
  return verstuur(lead,poging+1);
}
async function prepare(formElement,data,done){
  const button=one('[type=submit]',formElement),error=one('.fout',formElement),text=button.textContent;
  let gelukt=false;
  error.hidden=true;button.disabled=true;button.textContent='Even geduld';
  try{
    // Op de eigen computer gaat er niets naar buiten: daar toont de pagina alleen de bevestiging.
    if(['localhost','127.0.0.1'].includes(location.hostname))dispatchEvent(new CustomEvent('aanvraag',{detail:aanvraag(data)}));
    else await verstuur(aanvraag(data));
    gelukt=true;
  }catch{error.hidden=false}
  button.disabled=false;button.textContent=text;
  if(gelukt)done(one('.bedankt',formElement));
}
const contact=one('#bericht');
if(contact){const question=contact.elements.bericht;
question.oninput=()=>question.setCustomValidity('');
contact.onsubmit=e=>{
  e.preventDefault();
  if(!question.value.trim()){question.setCustomValidity('Schrijf hier uw bericht, dan kunnen we u antwoorden.');question.reportValidity();return}
  const telefoon=contact.elements.telefoon.value.trim();
  prepare(contact,{soort:'Vraag',naam:contact.elements.naam.value.trim(),telefoon,email:contact.elements.email.value.trim(),bericht:question.value.trim()},thanks=>{
    one('b',thanks).textContent=telefoon;
    [...contact.children].forEach(el=>el.hidden=el!==thanks);
    thanks.focus({preventScroll:true});showForm(contact);
  });
};
}
