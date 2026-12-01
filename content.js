/* HUBBUNA content: songs, love messages, Arabic words, duas.
   All songs and messages are original writing for this app. */

const SONGS=[
{title:"KHADIJAH – ADƊU'ATA ❤️",sub:"Wakar addu'a ga Khadijah",lang:"HAUSA",parts:[
 ["Baiti na 1","Khadijah, ke ce addu'ata,\nKe ce murmushin zuciyata,\nDuk lokacin da na ɗaga hannuwa,\nSunanki na cikin roƙona."],
 ["Amsa-amo","Ke ce addu'ata, ke ce burina,\nAllah Ya haɗa mu cikin alheri,\nSoyayyarmu ta zama da yardar Allah,\nGidanmu ya cika da albarka."],
 ["Baiti na 2","Ya Allah, Ka kiyaye ta a kowane lokaci,\nKa ba ta lafiya, Ka ba ta nutsuwa,\nKa sa mata alheri a kowace hanya,\nKa cika ranakunta da farin ciki."],
 ["Baiti na 3","Idan na yi nisa, zuciyata na tare da ke,\nIdan na kusa, nutsuwata ke ce,\nNi naki ne cikin gaskiya da girmamawa,\nAllah Ya ƙara mana ƙauna mai tsafta."]]},
{title:"HABIBATY – MY PRAYER FOR YOU ❤️",sub:"English verses, Hausa chorus",lang:"ENGLISH · HAUSA",parts:[
 ["Verse 1","Every morning, before the sun,\nI whisper your name in my prayers,\nAsking Allah to keep you safe\nAnd wrap your days in His care."],
 ["Chorus","Habibaty, my prayer for you,\nIna addu'a Allah Ya kiyaye ki,\nHabibaty, my heart is true,\nAllah Ya sa mu a cikin alheri."],
 ["Verse 2","When the road is long and the night is deep,\nMay peace come softly to you,\nMay your heart find rest, may your tears be few,\nAnd may every dua come true."],
 ["Verse 3","I do not have much, but I have this prayer,\nA promise made with sincere love,\nTo walk with you in patience and truth,\nWith the help of Allah above."]]},
{title:"MASOYIYATA",sub:"Wakar soyayya mai daɗi",lang:"HAUSA",parts:[
 ["Baiti na 1","Masoyiyata, kin zama haske a raina,\nKin share min damuwa da murmushinki,\nIdan na ji gajiya, sunanki na ba ni ƙarfi,\nKe ce natsuwata a cikin duniya."],
 ["Amsa-amo","Masoyiyata, masoyiyata,\nKe ce abin da zuciyata ke so,\nAllah Ya ƙara mana soyayya,\nYa sa mu zauna lafiya har abada."],
 ["Baiti na 2","Ba zinare nake nema ba, ba kuɗi ba,\nHalinki mai kyau shi ne arzikina,\nTausayinki da hankalinki da kunyarki\nSun sa na gane kin cancanci a ƙaunace ki."]]},
{title:"GIMBIYATA",sub:"Ga sarauniyar zuciyata",lang:"HAUSA",parts:[
 ["Baiti na 1","Gimbiyata, sarauniyar zuciyata,\nKe ce kambin da ke kan raina,\nKo da ba fada, ko da ba sarauta,\nA wurina ke ce mafi girma."],
 ["Amsa-amo","Gimbiya, gimbiya, ke ce tamu,\nA cikin girmamawa da ƙauna,\nZan kula da ke, zan yi miki addu'a,\nHar Allah Ya cika mana buri."],
 ["Baiti na 2","Murmushinki kamar safiyar Juma'a,\nMai ɗauke da albarka da nutsuwa,\nAllah Ya sa kada ki yi kuka sai na farin ciki,\nKuma kowace rana ta zama alheri."]]},
{title:"HAJIYATA",sub:"Addu'ar zuwa ɗakin Allah tare",lang:"HAUSA",parts:[
 ["Baiti na 1","Hajiyata, Allah Ya kai mu Ɗakin Ka'aba,\nMu tsaya tare a Arafa muna addu'a,\nMu yi ɗawafi tare cikin nutsuwa,\nMu roƙi Allah gafara da rahama."],
 ["Amsa-amo","Hajiyata, hajiyata,\nƘaunata cikin addu'a take,\nYa Rabbi, Ka karɓi buƙatunmu,\nKa haɗa mu a Firdausi."],
 ["Baiti na 2","Ba kyauta mafi girma kamar abokiyar rayuwa mai tsoron Allah,\nHaka nake gani a cikinki, Hajiyata,\nAllah Ya sa mu zama masu taimakon juna a kan alheri."]]},
{title:"INA ƘAUNARKI SABODA ALLAH",sub:"Soyayya mai tsafta",lang:"HAUSA",parts:[
 ["Baiti na 1","Ina ƙaunarki saboda Allah,\nBa don kyan fuska kaɗai ba,\nSai don halinki, don imaninki,\nDon tausayinki, don nutsuwarki."],
 ["Amsa-amo","Soyayya mai tsafta, soyayya ta gaskiya,\nTa fara da niyya, ta ƙare da albarka,\nMu ci gaba da addu'a, mu ci gaba da haƙuri,\nAllah ne Mai haɗa zukata."],
 ["Baiti na 2","Duk wata guguwa da za ta zo,\nMu tsaya tare mu ce: “Hasbunallah”,\nDomin wanda ya dogara ga Allah,\nShi Allah Ya isar masa."]]},
{title:"ZUWA GOBE",sub:"Our Love, Our Prayers, Our Future",lang:"HAUSA",parts:[
 ["Baiti na 1","Ba mu san gobe ba, amma mun san Mai gobe,\nShi ne Mai yi mana jagora a tafiyarmu,\nMun ɗauki niyya mai kyau, mun ɗaura damara,\nMu gina rayuwa ta alheri da gaskiya."],
 ["Amsa-amo","Soyayyarmu, addu'o'inmu, makomarmu,\nDuk suna hannun Allah,\nMu yi aiki, mu yi haƙuri, mu yi godiya,\nAllah Ya cika mana burinmu."]]}
];

/* cat: morning | night | missing | thanks | prayer | love | sorry | comfort   to: her | him | both */
const MESSAGES=[
{cat:'morning',to:'her',ha:"Barka da safiya, Habibaty ❤️ Allah Ya sa ranarki ta yi albarka, ta cika da lafiya da farin ciki. Ina tunaninki da addu'a tun da asuba.",en:"Good morning, Habibaty ❤️ May Allah make your day blessed and full of health and joy. You have been in my thoughts and prayers since dawn."},
{cat:'morning',to:'him',ha:"Barka da safiya, Habiby ❤️ Allah Ya ba ka ƙarfi da nasara a yau, Ya kiyaye ka a duk inda ka je. Ina alfahari da kai.",en:"Good morning, Habiby ❤️ May Allah give you strength and success today and keep you safe wherever you go. I am proud of you."},
{cat:'night',to:'her',ha:"Sai da safe, masoyiyata. Allah Ya ba ki barci mai daɗi, Ya kiyaye ki cikin dare. Ki yi mafarki mai kyau.",en:"Good night, my beloved. May Allah grant you peaceful sleep and protect you through the night. Sweet dreams."},
{cat:'night',to:'him',ha:"Sai da safe, Habiby. Ka huta, Allah Ya yi maka albarka a gobe. Na gode da duk abin da kake yi min.",en:"Good night, Habiby. Rest well, and may Allah bless your tomorrow. Thank you for everything you do for me."},
{cat:'missing',to:'her',ha:"Na yi kewarki sosai, Habibaty. Ko da nisa ta raba mu, zuciyata tana tare da ke kullum.",en:"I miss you so much, Habibaty. Even when distance separates us, my heart is always with you."},
{cat:'missing',to:'him',ha:"Na yi kewarka, Habiby. Kowane lokaci da ba ka nan, ina addu'ar Allah Ya sa mu haɗu cikin alheri.",en:"I miss you, Habiby. Every moment you are away, I pray that Allah brings us together in goodness."},
{cat:'thanks',to:'her',ha:"Na gode miki, Khadijah, da haƙuri, da kulawa, da kyakkyawan hali. Allah Ya saka miki da alheri.",en:"Thank you, Khadijah, for your patience, your care and your beautiful character. May Allah reward you with good."},
{cat:'thanks',to:'him',ha:"Na gode maka, Habiby, da kulawa da gaskiya. Allah Ya saka maka da alheri, Ya ƙara maka basira.",en:"Thank you, Habiby, for your care and honesty. May Allah reward you with good and increase you in wisdom."},
{cat:'prayer',to:'her',ha:"Ina roƙon Allah Ya ba ki lafiya, Ya ba ki ilimi mai amfani, Ya ba ki arziki na halal, Ya kiyaye ki daga kowane sharri. Aameen.",en:"I ask Allah to grant you health, beneficial knowledge and lawful provision, and to protect you from every harm. Aameen."},
{cat:'prayer',to:'both',ha:"Ya Allah, Ka haɗa mu a cikin alheri, Ka sa soyayyarmu ta kasance da yardarKa, Ka ba mu makoma mai albarka. Aameen.",en:"O Allah, unite us in goodness, let our love be with Your pleasure, and grant us a blessed future. Aameen."},
{cat:'love',to:'her',ha:"Ke ce gimbiyata, sarauniyar zuciyata. Ina ƙaunarki saboda Allah, saboda halinki da imaninki.",en:"You are my princess, the queen of my heart. I love you for the sake of Allah, for your character and your faith."},
{cat:'love',to:'him',ha:"Kai ne masoyina kuma abokin rayuwata. Allah Ya ƙara mana ƙauna mai tsafta da girmamawa.",en:"You are my beloved and my companion in life. May Allah increase us in pure love and respect."},
{cat:'sorry',to:'her',ha:"Ki yi haƙuri idan na ɓata miki rai. Ina ƙoƙarin zama mafi alheri gare ki, kuma zan ci gaba da koyo.",en:"Please forgive me if I hurt you. I am trying to be better for you, and I will keep learning."},
{cat:'comfort',to:'both',ha:"Kada ki damu, komai zai yi daɗi da izinin Allah. Ina tare da ke a cikin addu'a. Mu yi haƙuri, mu yi addu'a.",en:"Do not worry, everything will be well by Allah's permission. I am with you in prayer. Let us be patient and keep praying."}
];
const MSG_CATS=[['all','All'],['morning','Morning'],['night','Night'],['missing','Missing you'],['thanks','Thank you'],['prayer','Prayer'],['love','Love'],['sorry','Sorry'],['comfort','Comfort']];

/* Words said to a woman (Habibaty). */
const ARABIC=[
["أُحِبُّكِ","Uhibbuki","I love you","Ina son ki"],
["أُحِبُّكِ فِي اللَّهِ","Uhibbuki fillah","I love you for the sake of Allah","Ina ƙaunarki saboda Allah"],
["حَبِيبَتِي","Habibati","My beloved","Masoyiyata"],
["قُرَّةُ عَيْنِي","Qurratu 'ayni","The comfort of my eyes","Sanyin idona"],
["رُوحِي","Ruhi","My soul","Raina"],
["يَا قَلْبِي","Ya qalbi","O my heart","Ya zuciyata"],
["اشْتَقْتُ إِلَيْكِ","Ishtaqtu ilayki","I miss you","Na yi kewarki"],
["صَبَاحُ الْخَيْرِ يَا حَبِيبَتِي","Sabahul khayr ya habibati","Good morning, my beloved","Barka da safiya, masoyiyata"],
["تُصْبِحِينَ عَلَى خَيْرٍ","Tusbihina 'ala khayr","Good night (may you wake up in goodness)","Ki wayi gari lafiya"],
["أَنْتِ نِعْمَةٌ مِنَ اللَّهِ","Anti ni'matun minallah","You are a blessing from Allah","Ke ni'ima ce daga Allah"],
["بَارَكَ اللَّهُ فِيكِ","Barakallahu fiki","May Allah bless you","Allah Ya yi miki albarka"],
["حَفِظَكِ اللَّهُ","Hafizakillah","May Allah protect you","Allah Ya kiyaye ki"],
["أَسْعَدَكِ اللَّهُ","As'adakillah","May Allah make you happy","Allah Ya faranta miki"],
["جَزَاكِ اللَّهُ خَيْرًا","Jazakillahu khayran","May Allah reward you with good","Allah Ya saka miki da alheri"],
["جَمَعَنَا اللَّهُ عَلَى الْخَيْرِ","Jama'anallahu 'alal khayr","May Allah unite us upon goodness","Allah Ya haɗa mu a cikin alheri"]
];

/* cat: protection | health | knowledge | provision | family | general */
const DUAS=[
{cat:'family',ar:"رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ",en:"Our Lord, grant us from among our spouses and offspring comfort to our eyes.",ha:"Ya Allah, Ka ba mu iyalai da zuri'a wadanda za su zama sanyin ido.",src:"Qur’an 25:74"},
{cat:'family',ar:"بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",en:"May Allah bless you, shower blessings upon you, and unite you both in goodness.",ha:"Allah Ya yi maka albarka, Ya yi albarka a kanka, Ya haɗa ku a cikin alheri.",src:"Abu Dawud, Tirmidhi"},
{cat:'protection',ar:"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",en:"In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, the All-Knowing. (Said three times, morning and evening.)",ha:"Da sunan Allah wanda tare da sunansa babu wani abu da zai cuta a ƙasa ko a sama, kuma Shi ne Mai ji, Masani.",src:"Abu Dawud, Tirmidhi"},
{cat:'protection',ar:"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",en:"I seek refuge in the perfect words of Allah from the evil of what He has created.",ha:"Ina neman tsarin kalmomin Allah cikakku daga sharrin abin da Ya halitta.",src:"Muslim"},
{cat:'health',ar:"اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا",en:"O Allah, Lord of mankind, remove the harm and heal; You are the Healer. There is no healing except Your healing, a healing that leaves no illness.",ha:"Ya Allah, Ubangijin mutane, Ka kawar da cuta, Ka warkar; Kai ne Mai warkarwa. Babu waraka sai warakarKa, waraka wadda ba ta bar cuta ba.",src:"Bukhari, Muslim"},
{cat:'health',ar:"اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي",en:"O Allah, grant me well-being in my body, in my hearing and in my sight.",ha:"Ya Allah, Ka ba ni lafiya a jikina, a jina da kuma a ganina.",src:"Abu Dawud"},
{cat:'knowledge',ar:"رَبِّ زِدْنِي عِلْمًا",en:"My Lord, increase me in knowledge.",ha:"Ya Ubangijina, Ka ƙara mini ilimi.",src:"Qur’an 20:114"},
{cat:'knowledge',ar:"اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا",en:"O Allah, benefit me with what You have taught me, teach me what will benefit me, and increase me in knowledge.",ha:"Ya Allah, Ka amfanar da ni da abin da Ka koya mini, Ka koya mini abin da zai amfane ni, Ka ƙara mini ilimi.",src:"Tirmidhi, Ibn Majah"},
{cat:'provision',ar:"اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",en:"O Allah, suffice me with what You have made lawful over what You have forbidden, and enrich me by Your bounty so that I need no one but You.",ha:"Ya Allah, Ka wadata ni da halal ɗinKa daga haram ɗinKa, Ka wadata ni da falalarKa in rabu da wanin Ka.",src:"Tirmidhi"},
{cat:'provision',ar:"اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",en:"O Allah, I ask You for beneficial knowledge, pure provision and accepted deeds.",ha:"Ya Allah, ina roƙonKa ilimi mai amfani, arziki mai kyau da aiki karɓaɓɓe.",src:"Ibn Majah"},
{cat:'provision',ar:"رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ",en:"My Lord, indeed I am in need of whatever good You would send down to me.",ha:"Ya Ubangijina, ni mai bukatar duk wani alheri da Ka saukar zuwa gare ni ne.",src:"Qur’an 28:24"},
{cat:'general',ar:"رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",en:"Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",ha:"Ya Ubangijinmu, Ka ba mu alheri a duniya da alheri a lahira, Ka kare mu daga azabar wuta.",src:"Qur’an 2:201"}
];
const DUA_CATS=[['all','All'],['protection','Protection'],['health','Health'],['knowledge','Knowledge'],['provision','Provision'],['family','Family'],['general','General']];

/* ---- more songs (v9) ---- */
SONGS.push(
{title:"SAFIYAR RANA",sub:"Wakar barka da safiya",lang:"HAUSA",parts:[
 ["Baiti na 1","Da asuba na buɗe ido, sunanki ya zo a raina,\nNa ɗaga hannu na roƙi Allah Ya ba ki ranar alheri,\nRana ta fito, haske ya cika duniya,\nAmma murmushinki ya fi rana haske."],
 ["Amsa-amo","Barka da safiya, Habibaty,\nAllah Ya ba ki rana mai daɗi,\nBarka da safiya, masoyiyata,\nZuciyata na tare da ke."],
 ["Baiti na 2","Idan kin ci abinci, Allah Ya sa ya zama lafiya,\nIdan kin yi aiki, Allah Ya sa ya zama albarka,\nIdan kin yi tafiya, Allah Ya kiyaye ki,\nIna jiran saƙonki kamar mai jiran ruwan sama."]]},
{title:"KEWARKI",sub:"Idan zuciya ta yi nisa",lang:"HAUSA",parts:[
 ["Baiti na 1","Ina zaune ina kallon wayar nan,\nIna jiran sunanki ya bayyana,\nKewarki ta cika ɗakina, ta cika zuciyata,\nAmma na san Allah na kula da ke."],
 ["Amsa-amo","Na yi kewarki, na yi kewarki,\nKowace rana ina tunaninki,\nAllah Ya haɗa mu da wuri,\nA cikin alheri da farin ciki."],
 ["Baiti na 2","Idan dare ya yi, taurari suna haskawa,\nSai in tuna idanunki masu nutsuwa,\nIna yi addu'a kafin barci, ina addu'a bayan tashi,\nSunanki ne farkon da nake ambata."]]},
{title:"ADDU'AR DARE",sub:"Waƙar kwanciya barci",lang:"HAUSA",parts:[
 ["Baiti na 1","Dare ya yi, Habibaty, ki huta,\nAllah Ya ba ki barci mai daɗi,\nKi karanta addu'ar kwanciya, ki rufe idanu,\nMala'iku su tsare ki har asuba."],
 ["Amsa-amo","Sai da safe, masoyiyata,\nAllah Ya kiyaye ki cikin dare,\nKi yi mafarki mai kyau,\nKi tashi lafiya da murmushi."],
 ["Baiti na 2","Duk damuwar yau ta zama jiya,\nGobe sabuwar rana ce ta alheri,\nIna miki addu'a daga nesa,\nZuciyata na tare da ke."]]},
{title:"GODIYA GAREKI",sub:"Waƙar godiya",lang:"HAUSA",parts:[
 ["Baiti na 1","Na gode da haƙurinki, na gode da kulawarki,\nNa gode da kalmominki masu taushi,\nDuk lokacin da na gaji, kina ba ni ƙarfi,\nKe ce kyautar da Allah Ya ba ni."],
 ["Amsa-amo","Godiya, godiya, Habibaty,\nAllah Ya saka miki da alheri,\nYa ƙara miki lafiya da nutsuwa,\nYa cika miki duk wani buri."],
 ["Baiti na 2","Ba na iya biyan alherinki,\nAmma ina yi miki addu'a kowace safiya,\nAllah wanda Ya sa ki a rayuwata\nShi ne zai saka miki fiye da yadda nake iyawa."]]},
{title:"MY QUEEN",sub:"English verses, Hausa line",lang:"ENGLISH · HAUSA",parts:[
 ["Verse 1","You walk into my thoughts like morning light,\nSoft and sure, without a sound,\nI never asked for a crown to give,\nYet my heart already knew where to place it."],
 ["Chorus","My queen, my Habibaty,\nSarauniyata, ke ce zuciyata,\nThrough every season, every prayer,\nI will keep you in my care."],
 ["Verse 2","If the world grows loud and the road grows long,\nI will remember your gentle voice,\nAnd I will whisper to the One above,\n“Keep her safe, and make her smile.”"]]},
{title:"HABIBATY · حَبِيبَتِي",sub:"Kalmomin Larabci da Hausa",lang:"ARABIC · HAUSA",parts:[
 ["Baiti na 1","حَبِيبَتِي، أُحِبُّكِ فِي اللَّهِ\nHabibaty, ina ƙaunarki saboda Allah\nقُرَّةُ عَيْنِي\nKe ce sanyin idona"],
 ["Amsa-amo","يَا حَبِيبَتِي، يَا قَلْبِي\nHabibaty, ya zuciyata\nجَمَعَنَا اللَّهُ عَلَى الْخَيْرِ\nAllah Ya haɗa mu a cikin alheri"],
 ["Baiti na 2","اشْتَقْتُ إِلَيْكِ\nNa yi kewarki\nحَفِظَكِ اللَّهُ\nAllah Ya kiyaye ki"]]}
);
