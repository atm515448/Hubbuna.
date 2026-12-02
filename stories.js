/* HUBBUNA stories — original Hausa stories written for this app.
   cat: dariya (funny) | soyayya (love) | tausayi (compassion) | ilimi (learning) | fadakarwa (awareness)
   m = darasi (lesson), shown at the end of the story. */

const STORY_CATS=[['all','All'],['dariya','Funny 😂'],['soyayya','Love ❤️'],['tausayi','Compassion 🤍'],['ilimi','Learning 📚'],['fadakarwa','Awareness 💡'],['fav','Saved ♡'],['mine','Mine ✍️']];
const STORY_TAGS={dariya:'Dariya 😂',soyayya:'Soyayya ❤️',tausayi:'Tausayi 🤍',ilimi:'Ilimi 📚',fadakarwa:'Faɗakarwa 💡',mine:'Nawa ✍️'};

const STORIES=[
/* ---------------- DARIYA ---------------- */
{cat:'dariya',title:"Zakara a Aljihun Malam Audu",text:`Malam Audu mutum ne mai son abubuwan zamani, amma bai iya amfani da wayarsa sosai ba. Wata rana ɗansa Bashir ya ɗauki wayar ya canza masa ringtone ba tare da ya sani ba. Ya sa sautin zakara yana cara da dukkan ƙarfinsa.

Ranar Juma'a, Malam Audu ya shiga masallaci da wuri, ya zauna a sahu na farko, daidai kusa da Liman. Kowa yana zaune a natse, ana jiran Liman ya hau mimbari. Kwatsam sai wayar Audu ta fara: “Kukuruku! Kukuruku! Kukuruku!”

Mutane suka juya. Wani tsoho ya ce, “Subhanallah, kaza ce ta shiga masallaci?” Audu ya firgita, ya fara buga aljihunsa kamar yana kashe wuta. Maimakon ya yanke kiran, sai ya danna ɗaga kira. Muryar matarsa ta fito da ƙarfi a lasifika: “Audu! Ka tuna ka sayo albasa idan ka dawo!”

Liman ya yi murmushi ya ce, “Malam Audu, albasar ta fi sallar muhimmanci ne?” Masallaci ya cika da dariya a ɓoye. Audu ya sunkuyar da kai ya ce, “Liman, ba ni na kawo zakaran ba, ɗana ne.”

Bayan sallah, Audu ya nufi gida a fusace. Ya samu Bashir yana kallon TV. “Bashir, wane irin ringtone ne wannan?” Bashir ya ce, “Baba, ina so ka riƙa tashi da asuba ne.” Audu ya yi shiru ya ce, “To, gobe ka cire wa zakaran murya, in ba haka ba zan sayar da shi a kasuwa tare da kai.”

Daga ranar, Audu yana duba wayarsa kafin ya shiga kowane masallaci. Wani lokaci ma yana tambayar mutane, “Kun ji wani zakara?”`},
{cat:'dariya',title:"Lambar Sirri ta Dantala",text:`Dantala ya je ATM da safe zai cire kuɗi. Ya shigar da kati, sai na'urar ta ce, “Shigar da lambar sirri.” Dantala ya tsaya yana tunani. Ya manta lambar.

Ya fara da ranar haihuwarsa: “Kuskure.” Ya gwada ranar haihuwar matarsa: “Kuskure.” Ya gwada 1234, wadda kowa ke gwadawa: “Kuskure.” Layin da ke bayansa ya fara gunaguni. Dantala ya juya ya ce, “Ku yi haƙuri, na'urar nan ce take da girman kai.”

Ya gwada ranar da ya yi aure. “Kuskure.” Mutumin da ke bayansa ya ce, “Ɗan uwa, idan ka sake gwadawa za ta haɗiye maka kati.” Dantala ya ce, “Kai ma ka san lambar nawa ne? Wannan na'urar ba ta son mutum.” Ya sake gwadawa, kuma ba shakka, na'urar ta haɗiye katin.

Dantala ya tsaya yana kallon na'urar kamar ya rasa ɗansa. “Ka dawo min da kati na,” ya roƙa. Na'urar ba ta amsa ba. Ya tafi banki, aka ce ya jira awa uku. Ma'aikaciyar bankin ta tambaye shi, “Sunan mahaifiyarka?” Ya ce, “Hajiya.” Ta ce, “Sunanta na asali nake so.” Ya ce, “Ai ita ma ba ta taɓa gaya min ba!”

Daga ƙarshe aka ba shi sabon kati. Ya fita yana murna, ya ce wa kansa, “Wannan karon zan rubuta lambar a wuri mai tsaro.” Sai ya rubuta ta a bayan katin kansa, ba shakka.`},
{cat:'dariya',title:"Baba Sule da Na'urar Intanet",text:`Baba Sule tsoho ne mai shekara saba'in da biyar. Ɗan ɗan'uwansa ya zo ya kafa Wi-Fi a gidansa. Ya ce, “Baba, wannan ce ke kawo intanet.” Baba Sule ya kalli ƙaramar na'urar mai fitilu masu walƙiya, ya ce, “To, wannan ƙaramar akwatin ce ke ciyar da duniya?”

Washegari, sanyi ya yi yawa. Baba Sule ya ɗauki rigarsa ta sanyi ya naɗe na'urar da ita. “Ba za a bar wanda yake yi mana aiki yana sanyi ba,” ya ce. Bayan ɗan lokaci fitilun suka ɓace saboda na'urar ta yi zafi. Jikansa ya zo ya ga abin, ya ce, “Baba, me ka yi mata?” Baba Sule ya ce, “Na ba ta riga ne, ta fi mu godiya.”

Da dare, Baba Sule ya kira jikansa: “Kana ji? Ta daina magana da ni.” Jikan ya ce, “Baba, ai Wi-Fi ne, ba mutum ba.” Baba Sule ya ce, “Ni dai ina ganin ya yi fushi saboda na ƙi ba shi ruwa.”

Washegari, jikan ya samu Baba Sule ya ajiye kofin ruwa da kuli-kuli kusa da na'urar. “Baba, ka bar shi.” Baba Sule ya ce, “Ai wanda yake ɗauke da duniya, ya cancanci a kula da shi.” Jikan ya yi dariya har ya rasa dariya.

Daga nan, duk lokacin da intanet ya yanke, Baba Sule yana cewa, “Ku ba shi kuli-kuli, ya gaji.”`},
{cat:'dariya',title:"Mahaifina Tela ne",text:`Malamar Hausa ta ba ɗalibai aikin rubuta labari mai taken “Mahaifina”. Auta bai ji daɗin yin aikin ba, don haka ya buɗe wayarsa ya kwafi wani rubutu daga intanet. Ya ɗauka babu laifi a ciki.

Washegari malamar ta fara karanta aikin Auta da ƙarfi: “Mahaifina likita ne, kuma matuƙin jirgin sama. Yana kuma ɗan wasan ƙwallo a Turai. Ya taɓa tsallake teku da hannu ɗaya.” Ajin ya yi shiru, sai wani ya ce, “Auta, ashe mahaifinka ya tsallake teku?” Auta ya ce, “Eh, amma ba ya son ya yi ta alfahari da hakan.”

Malamar ta ce, “Ka kawo mahaifinka gobe.” Washegari Malam Garba ya shigo makaranta da kayan aiki, hannunsa da zare da allura. Malamar ta ce, “Malam, me kake yi?” Ya ce, “Ni tela ne.” Ta ce, “To ɗanka ya rubuta cewa kai likita ne kuma matuƙin jirgin sama.” Malam Garba ya kalli Auta ya ce, “Ban taɓa sanin ina da waɗannan sana'o'i ba, amma gaskiya ina dinka kayan likitoci da na matuƙan jirgi.”

Auta ya sunkuyar da kai. Malam Garba ya ce, “Ɗana, ka yi alfahari da abin da ni nake. Aikina ne ya kawo ka makaranta.” Auta ya sake rubutu da gaskiya, kuma wannan karon ya ci cikakken maki. A ƙarshen aikin ya rubuta: “Mahaifina tela ne, amma yana dinka duk wani buri na.”`},
{cat:'dariya',title:"Girkin Farko na Amarya",text:`Amarya Rabi'a ta fara girki na farko a gidan mijinta, Yusuf. Ta ɗauki lokaci tana shiri, ta yi tuwon shinkafa da miyar taushe. Ta ɗauko su da ƙwazo ta ajiye a gaban Yusuf, tana kallonsa da idanu cike da fata.

Yusuf ya ɗauki loma ta farko. Gishiri ya yi yawa har ya ji kamar teku ta haɗiye shi. Ya kalli Rabi'a, ta yi murmushi. Yusuf ya yi murmushi shi ma, ya ce, “Mai daɗi sosai!” Ya ɗauki loma ta biyu, ya sha ruwa rabin tulu.

Rabi'a ta ɗan ɗanɗana da kanta. Ta yi tari, ta ce, “Yusuf! Wannan gishiri ne ko ruwan teku?” Yusuf ya ɗaga kafaɗa ya ce, “Ni ina ci ne don soyayya, ba don gishiri ba.” Rabi'a ta kasa riƙe dariya, sai ta fara kuka da dariya a lokaci guda.

Yusuf ya ɗauki farantin ya ce, “Ke kin yi girki da ƙauna, ni kuma zan ci da godiya. Gobe mu koyi tare.” Washegari ya shigo kicin ya tsaya kusa da ita, suka yi miya tare suna dariya. Gishiri ya yi daidai. Amma Yusuf ya ce, “Ba kamar na jiya ba.” “Don me?” Rabi'a ta tambaya. “Domin na jiya an yi shi da ƙauna fiye da yadda ya kamata,” ya amsa. Rabi'a ta jefa masa cokali.`},
{cat:'dariya',title:"Network a Kan Bishiya",text:`Ibrahim ɗan birni ne, ya saba da waya, intanet da cajin lantarki. Wata rana ya je ƙauyen kakarsa hutu. Da ya isa, ya fito da wayarsa, ya ga babu network. Ya tambayi kakarsa, “Kaka, ina ake samun network a nan?”

Kakarsa ta ce, “Ɗana, ai a kan bishiyar mangoro ake samun sa. Duk mutanen ƙauyen haka suke yi.” Ibrahim bai yi tunani ba, ya hau mangoron da wayarsa a hannu. Yara suka taru suna kallo. Wani ya ce, “Ga ɗan birni ya hau bishiya don ya nemo network!”

Ibrahim yana a kan rassan, ya ɗaga waya sama. Wata yarinya ta ce, “Kun ga? Ɗan birni ya zama tsuntsu.” Mutane suka fashe da dariya. Wani tsuntsu ya sauka kusa da shi ya yi masa ƙara, Ibrahim ya firgita, wayarsa ta faɗa ƙasa.

Kakarsa ta zo ta ɗauki wayar ta ce, “Ɗana, ina wasa da kai ne. Babu network a ƙauyenmu sai ka yi tafiya zuwa kan tudu.” Ibrahim ya zura mata ido, ya ce, “Kaka! Ni da na hau bishiya fa?” Kaka ta ce, “Ai ka ɗanɗana mangoron ƙauye.” Ibrahim ya sauko da mangoro biyu a hannu. Ya ci ɗaya ya ce, “Wannan ya fi network daɗi.”`},

/* ---------------- SOYAYYA ---------------- */
{cat:'soyayya',title:"Wasiƙun Malam Yusuf",m:"Soyayya mai ɗorewa tana ginuwa da ƙananan kalmomin godiya da neman gafara da wuri.",text:`Malam Yusuf da Hajiya Maryam sun yi aure shekara arba'in. Maƙwabta suna mamaki: yaya aka yi har yanzu suna kallon juna kamar sababbin ma'aurata?

Wata rana wata matashiya, Zainab, ta tambayi Hajiya Maryam, “Hajiya, ko akwai wani sirri?” Hajiya ta yi murmushi ta ɗauko wani akwati daga cikin ɗaki. A ciki akwai wasiƙu masu yawa, kowacce a rubuce da hannun Malam Yusuf. “Duk lokacin da muka yi fushi,” ta ce, “ba ya ɗaga murya. Yana zuwa ya rubuta min wasiƙa ya ajiye a kan matashina.”

Zainab ta ɗauki ɗaya ta karanta: “Maryam, na yi miki laifi yau, kuma na ji kunya. Ina roƙon gafararki. Allah Ya sa mu fi juna haƙuri gobe.” Wata kuma ta ce: “Na gode da kika jure min jiya.”

Hajiya Maryam ta ce, “Ba kyaututtuka masu tsada ne suka sa soyayyarmu ta dore ba. Kalmomi masu tausayi ne, da neman gafara da wuri.”

Zainab ta tafi gida tana tunani. Daga ranar, ta fara rubuta ƙananan wasiƙu ga mijinta. Bayan wata ɗaya, ya ce mata, “Wallahi, kin canza min rayuwa.” Ta yi murmushi ta ce, “Ba ni ba ce, Hajiya Maryam ce ta koya mini.”`},
{cat:'soyayya',title:"Sadakin Sani",m:"Kyakkyawan hali da gaskiya sun fi tsadar kayan biki.",text:`Sani matashi ne mai gaskiya amma talaka. Yana son Rabi'a, 'yar maƙwabcinsu, saboda halinta da tsoron Allah. Bai da kuɗi mai yawa, amma ya yi tanadi kaɗan. Ya tafi wurin mahaifin Rabi'a, Malam Isah, ya ce, “Malam, ina ƙaunar 'yarka, kuma ina neman aurenta. Ba ni da arziki, amma ina da gaskiya da niyya mai kyau.”

Malam Isah ya yi shiru ya ce, “Me za ka kawo a matsayin sadaki?” Sani ya ce, “Wannan kaɗan ne da na ajiye, dubu hamsin, da kuma shirin ci gaba da neman na halal.” Malam Isah ya kalle shi ya ce, “Ɗana, an ce aure mafi albarka shi ne wanda aka fi sauƙaƙa kuɗinsa.”

Sani ya yi mamaki, bai san abin da zai ce ba. Malam Isah ya ci gaba, “Ba na neman gidan ƙarfe ko kayan ɗaki masu tsada. Ina neman namiji mai tsoron Allah wanda zai kula da 'yata. Na ga hakan a gare ka.”

Rabi'a tana saurara daga bayan labule, ta yi murmushi, hawaye na zuba. Bayan wata uku aka ɗaura auren a masallaci, babu hayaniya, babu almubazzaranci. Sun zauna cikin ɗan ƙaramin ɗaki, amma gidansu ya cika da salama. Sani yana cewa, “Allah Ya ba ni abin da ya fi duk kuɗin duniya.”`},
{cat:'soyayya',title:"Addu'ar Asuba",m:"Addu'a a ɓoye ga wanda kake so, kyauta ce da ba ta kama da komai.",text:`Hassan da Aisha sun yi aure shekara uku, kuma a farkon aurensu rayuwa ta yi musu tsauri. Hassan ya rasa aikinsa, kuɗi suka yi wahala, amma ba su taɓa nuna wa juna fushi ba.

Kowace asuba, bayan Hassan ya idar da sallah, yana ɗaga hannuwansa ya yi addu'a. Yana roƙon Allah Ya ba Aisha lafiya, Ya ba ta nutsuwa, Ya biya mata buƙatunta. Yana ambaton sunanta a hankali don kada ya tashe ta. Bai taɓa gaya mata ba.

Wata rana, Aisha ta tashi da wuri fiye da yadda ta saba. Ta ji Hassan yana addu'a, sai ta tsaya a bakin ƙofa tana saurare. Hawaye suka zubo mata. Da ya gama, ta zo ta zauna kusa da shi ta ce, “Hassan, ni ma duk asuba ina yi maka haka. Ina roƙon Allah Ya ba ka aiki, Ya ba ka ƙarfi, Ya sa mu zauna lafiya.”

Hassan ya kalle ta ya yi shiru na wani lokaci. “Mun kasance muna yi wa juna addu'a, kuma kowannenmu bai sani ba,” ya ce a hankali. Suka yi dariya da kuka a lokaci guda.

Bayan wata ɗaya, wani abokin Hassan ya kira shi ya ba shi aiki mai kyau. Hassan ya zo ya faɗa wa Aisha, ta ce, “Ka ga? Addu'armu ta isa.” Hassan ya ce, “Eh, kuma na koyi cewa mafi girman kyautar da mutum zai ba matarsa ita ce ya yi mata addu'a a ɓoye.”`},
{cat:'soyayya',title:"Ɗakin da Ya Yi Sanyi",m:"Fushi ba ya rufe taga; haƙuri ne ke gyara zuciya.",text:`Bello da Zuwaira sun yi fushi da juna saboda ƙaramin abu: wane ne ya manta ya rufe taga a daren da ruwa ya yi ƙarfi, har ruwan ya jiƙa kafet ɗin ɗaki. Kowanne ya ɗora wa ɗayan laifi. “Kai ne ka manta,” Zuwaira ta ce. “A'a, ke ce ta ƙarshe da ta shiga ɗakin,” Bello ya amsa.

Kwana biyu suka yi ba tare da magana ba. A gida, ɗakin ya yi shiru, har ɗansu mai shekara shida, Amir, ya lura. Wata rana ya zo ya tsaya tsakaninsu ya ce, “Baba, Mama, me ya sa gidanmu ya yi sanyi? Ba damina ba ce yanzu.”

Bello da Zuwaira suka kalli juna. Sai Bello ya yi dariya. “Amir yana nufin sanyin zuciya,” ya ce. Zuwaira ta yi murmushi ta ce, “Ni ce na manta rufe tagar. Ka yi haƙuri.” Bello ya ce, “A'a, ni ne ya kamata in duba kafin in kwanta. Ki yi haƙuri.”

Suka tashi su biyu a lokaci guda suka tafi suka rufe tagar, kowanne yana ɗaga kafaɗa. Amir ya yi tafi, ya ce, “Yanzu gida ya yi ɗumi!”

Daga ranar, suka ƙulla ƙa'ida: duk wanda ya fara cewa “ki yi haƙuri” ko “ka yi haƙuri” ya ci kyautar kofin shayi da tsakar dare.`},

/* ---------------- TAUSAYI ---------------- */
{cat:'tausayi',title:"Burodin Safiya",m:"Ƙaramin alheri da aka yi da gaskiya, yana dawowa babba.",text:`Wani yaro maraya mai suna Danladi yana zaune a bakin kasuwa. Shekarunsa goma, babu uba, babu uwa, babu abin da zai ci. Kowace safiya, yakan tsaya a gaban gidan burodin Mama Hauwa yana shaƙar ƙamshin burodi yana haɗiye yawu.

Mama Hauwa ta lura da shi. Wata rana, ba tare da ta ce komai ba, ta ɗauki burodi mai zafi ta miƙa masa. Danladi ya yi mamaki, ya ce, “Ni ba ni da kuɗi, Mama.” Ta ce, “Wa ya ce na nemi kuɗi? Ci, ɗana.” Daga ranar, kowace safiya, burodi yana jiran Danladi a kan wani ƙaramin tebur a bakin ƙofarta.

Danladi ya girma. Mama Hauwa ta taimaka aka sa shi makaranta. Shekaru suka wuce, Danladi ya zama malami. Wata rana ya koma kasuwar, ya ga gidan burodin Mama Hauwa ya koma ƙarami, rufin ya zube, ta tsufa. Kasuwanci ya kasa.

Ya tsaya a bakin ƙofa. Mama Hauwa ta ɗaga kai ta ce, “Baƙo, ina ba ka burodi?” Danladi ya yi murmushi ya ce, “Mama, ni ne Danladi.” Ta tsaya, hawaye suka zubo mata. Danladi ya sayi gari, ya gyara rufin, ya buɗe mata kasuwanci sabo. Duk wanda ya tambaye shi, yana cewa, “Wannan burodin da ta ba ni ne yake biya mata a yau.”`},
{cat:'tausayi',title:"Gyaɗar Tsohuwa",m:"Wani lokaci kyautar da ta fi daraja ita ce ka lura da wanda duniya ba ta lura da shi ba.",text:`Rana tana da tsananin zafi, sai ɗalibai uku suka fito daga makaranta suka ga wata tsohuwa a zaune a bakin titi tana sayar da gyaɗa. Rana ta yi mata zafi, fuskarta ta yi jajir, amma ba ta daina kiran masu wucewa ba. “Ga gyaɗa! Gyaɗa mai daɗi!”

Aminu, ɗaya daga cikin ɗaliban, ya tsaya. “Kaka, nawa ne duk gyaɗar nan?” Ta ƙirga ta ce, “Naira dubu biyu.” Aminu ya ɗauki kuɗi daga aljihunsa, abokansa suka haɗa da nasu, suka biya ta dubu uku. Tsohuwa ta ce, “Wannan ya yi yawa, ɗana.” Aminu ya ce, “Kaka, ki ɗauki ragowar ki sayi ruwa. Sannan ki koma gida ki huta yau.”

Tsohuwa ta yi addu'a mai tsawo, idanunta cike da hawaye. “Allah Ya sa ku zama manyan mutane. Na yi kwana uku ban samu ciniki ba.”

Washegari, ɗaliban suka dawo da wata babbar laima da suka haɗa kuɗi suka saya. Suka kafa mata a bakin titi domin ta samu inuwa. Wani mutum da yake wucewa ya tsaya yana kallo. Ya tambayi Aminu, “Wannan kakarku ce?” Aminu ya ce, “A'a, amma ta cancanci a kula da ita kamar kaka.” Mutumin ya sayi gyaɗa ya ƙara kuɗi mai yawa, ya ce, “Allah Ya saka muku da alheri.”`},
{cat:'tausayi',title:"Maƙwabcin Mai Jinya",m:"Ka duba maƙwabcinka: wani lokaci shirunsa ne kukansa.",text:`Malam Bello tsoho ne da yake zaune shi kaɗai a ƙarshen layi. 'Ya'yansa suna garuruwa masu nisa. Wata rana ya kamu da zazzaɓi mai tsanani. Ya kasa tashi har kwana biyu ba tare da cin abinci ba. Bai ce wa kowa ba, domin yana jin kunyar ya zama nauyi ga mutane.

Ranar ta uku, wani yaro mai suna Sadiq, ɗan maƙwabcinsa, yana wasa a layi sai ya lura cewa ba a ga hayaƙi daga girkin Malam Bello kwana biyu. Ya gaya wa mahaifiyarsa. Ta ce, “Subhanallah! Je ka duba Malam.” Sadiq ya buga ƙofa sau da yawa, babu amsa. Aka kira maƙwabta duka. Aka shiga aka same shi kwance, yana jin ƙishirwa.

Mata suka kawo ruwa da kunu mai ɗumi, maza suka kai shi asibiti. Likita ya ce, “Da kun yi jinkiri, da abin ya yi tsanani.” Malam Bello ya warke bayan kwana huɗu, ya dawo gida, sai ya tarar maƙwabta sun taru suna jiransa da abinci.

Ya yi kuka ya ce, “Na zata babu wanda yake ganina.” Sadiq ya ce, “Malam, mu duka muna ganinka.” Daga ranar, yaran layin suka riƙa kai masa abinci kowace safiya, suna zama su yi masa hira kafin su tafi makaranta.`},
{cat:'tausayi',title:"Rijiyar Alhaji Garba",m:"Abin da kake riƙewa don kanka kaɗai, yana iya ƙarewa; abin da ka bayar kuma yana dawwama.",text:`A wani ƙauye, Alhaji Garba shi kaɗai ne yake da rijiya mai ruwa a lokacin rani. Sauran mutane suna tafiya mai nisa don ɗebo ruwa. Wata rana wata mata mai ɗauke da jariri ta zo ta roƙe shi ruwa. Ya ce, “Ba na ba da ruwa kyauta. Ku biya kuɗi, ko ku tafi.”

Matar ta tafi tana zubar da hawaye. Mutane suka daina zuwa wurinsa, suka haɗa kai suka tona rijiya ta gamayya a gefen ƙauye. Ba da daɗewa ba, rijiyar Alhaji Garba ta fara ƙarewa, ruwa ya ja baya har ya bushe.

Alhaji Garba ya tsaya a bakin rijiyarsa mai bushewa yana kallon ƙasa. Ya ji kunya. Washegari da asuba, ya ɗauki bokiti ya nufi rijiyar jama'a. Ya tsaya a layi, bai yi magana ba. Matar jiya ta gan shi. Ta ce, “Alhaji, zo ka ɗebo kafin mu.” Ya yi shiru, hawaye na zuba. “Ina neman gafararku,” ya ce.

“Allah Ya gafarta,” mutane suka ce. Daga ranar Alhaji Garba ya zama wanda yake bayar da gudunmawa ga rijiyar jama'a, yana kuma ɗaukar nauyin gyaranta. Ya ce, “Na koyi cewa abin da kake riƙewa don kanka kaɗai, yana iya ƙarewa.”`},

/* ---------------- ILIMI ---------------- */
{cat:'ilimi',title:"Fitilar Hajara",m:"Haƙuri da jajircewa suna haskaka hanyar da duhu ya rufe.",text:`Hajara yarinya ce a wani ƙauye da babu wutar lantarki. Ta so zama likita, domin ta ga yadda mahaifiyarta ta rasu saboda rashin asibiti a kusa. Kowace dare, bayan ta gama aikin gida, takan kunna ƙaramar fitila ta zauna ta karanta littattafanta.

Wasu yara suna yi mata dariya. “Hajara, ina za ki da littafi? Ba za ki zama likita ba!” Ta amsa ba tare da fushi ba, “Zan zama, in Allah Ya yarda.” Ta ci gaba da karatu.

Malaminta, Malam Sule, ya lura da ƙwazonta. Ya taimaka mata ta shiga wata makaranta mai kyau a birni. Ta sha wahala, ta yi kuka sau da dama, amma duk lokacin da ta ji ba za ta iya ba, tana tunawa da fitilar ƙauyensu.

Bayan shekaru goma sha biyu, Hajara ta zama likita. Ta koma ƙauyenta ta buɗe ƙaramin asibiti. Ranar buɗe asibitin, ta tsaya a bakin ƙofa tana kallon taron jama'a, sai ta tuna da fitilarta. Ta ce, “Wannan haske ya fara ne daga ƙaramar fitila.” Wasu daga cikin yaran da suka yi mata dariya sun zo neman magani.`},
{cat:'ilimi',title:"Tambaya Rabin Ilimi ce",m:"Kunyar rashin sani ta fi ta tambaya muni. Kada ka ji kunyar neman ilimi.",text:`A wani aji, malami ya koya wa ɗalibai darasin ƙididdiga na 'decimal'. Sa'idu bai fahimta ba, amma ya ji kunyar tambaya. “Idan na tambaya, abokaina za su yi mini dariya,” ya yi tunani a ransa. Ya yi shiru, ya ɗaga kai kamar ya fahimta.

Kusa da shi, Hadiza ta ɗaga hannu ta ce, “Malam, ban fahimci inda ake sa digon ba.” Malam ya yi murmushi ya sake bayani a hankali. Wasu ɗalibai uku suka ɗaga kai suka ce, “Mu ma ba mu gane ba.” Sa'idu ya yi mamaki. Ya gane cewa ba shi kaɗai ba ne.

Washegari aka ba da jarabawa. Sa'idu ya yi rubutu cikin wahala, yawancin amsoshinsa kuskure. Hadiza kuwa ta ci mafi yawan maki. Malam ya kira Sa'idu bayan jarabawa ya ce, “Me ya sa ba ka tambaya ba?” Sa'idu ya ce, “Ina jin kunya.” Malam ya ce, “Kunyar rashin sani ta fi ta tambaya muni. Ana cewa tambaya rabin ilimi ce.”

Daga ranar, Sa'idu ya zama ɗalibin da ya fi kowa yawan tambaya. Malamai suna cewa, “Yaron nan ba ya tsayawa sai ya fahimta.” Bayan wata uku, ya zama na farko a ajinsu.`},
{cat:'ilimi',title:"Tulun Ajiya",m:"Ɗan ƙaramin abu da aka riƙe a kullum, shi ne babban jari.",text:`Dauda da Musa abokai ne tun yara, ɗalibai a aji ɗaya. Kowanne yana samun naira ɗari biyu a kullum daga mahaifinsa don abinci a makaranta.

Dauda yana kashe duka a kullum. Yana sayen alewa, soyayyen kifi, lemun kwalba. “Rayuwa ɗaya ce,” yana cewa. Musa kuwa yana kashe ɗari ɗaya kawai, sauran ɗari yana zuba su a wani ƙaramin tulu a ɗakinsa. Dauda yana yi masa dariya: “Musa, wannan ɗari ɗaya me zai yi maka?”

Bayan wata shida, Musa ya buɗe tulunsa ya ƙirga. Naira dubu goma sha takwas! Ya sayi akuya biyu masu ciki. A cikin shekara ɗaya, akuyoyin suka haifi 'ya'ya, suka zama shida. Ya sayar da biyu, ya ƙara jari, ya fara sayar da kayan makaranta ga ɗalibai.

Dauda ya zo wata rana yana neman aro kuɗi don sayen littattafai. Musa ya ba shi, sannan ya ce, “Dauda, ba fahariya nake yi ba. Ina so ka koya cewa ɗan ƙaramin abu da aka riƙe a kullum, shi ne babban jari.” Dauda ya ɗauki tulu ya fara ajiya daga ranar.`},
{cat:'ilimi',title:"Shafi Ɗaya a Rana",m:"Mafi soyuwar ayyuka ga Allah su ne waɗanda suke dawwama, ko da kaɗan ne.",text:`Fatima 'yar shekara goma sha biyar ce, kuma burinta shi ne ta haddace Alƙur'ani. Amma ganin yawan shafuffukan, sai ta ji ba za ta iya ba. Ta tambayi kawunta, Malam Ibrahim, wanda ya haddace Alƙur'ani tun yana ƙarami, “Kawu, ta yaya zan fara?”

Malam Ibrahim ya ba ta wani ƙaramin kwano mara komai, da ƙananan duwatsu a gefe. Ya ce, “Duk lokacin da kika haddace shafi ɗaya, ki sa dutse ɗaya a cikin kwano. Kada ki damu da yawan da za ki kai. Kawai ki tabbatar ba ki bar rana ba tare da kin sa dutse ba.” Fatima ta yi dariya, amma ta bi shawarar.

Wata rana ta yi rashin lafiya, amma ta haddace layi uku kawai, ta ce, “Wannan ma ya isa.” Wata rana ta yi gajiya, ta karanta rabin shafi. Kullum tana yin wani abu, kaɗan ko da yawa.

Bayan shekara guda, ta ƙirga duwatsun da ke cikin kwano. Dari uku da arba'in! Fatima ta yi mamaki. Ta ce, “Kawu, ban taɓa jin na yi aiki mai yawa ba, amma ga shi na yi abin da ban zata ba.” Malam Ibrahim ya ce, “Annabi (SAW) ya ce mafi soyuwar ayyuka ga Allah su ne waɗanda suke dawwama, ko da kaɗan ne.”`},

/* ---------------- FAƊAKARWA ---------------- */
{cat:'fadakarwa',title:"Kiran Kyautar Miliyan Biyar",m:"Kada ka taɓa ba kowa lambar sirrin katinka ko OTP, ko da ya ce daga banki yake.",text:`Alhaji Musa yana zaune a baranda wata rana, sai wayarsa ta yi ƙara. Wani mai murya mai daɗi ya ce, “Barka da rana, Alhaji. Na kira daga banki. Kun ci kyautar naira miliyan biyar a gasar abokan cinikinmu!” Zuciyar Alhaji ta buga da ƙarfi. “Miliyan biyar? Ni?”

“Eh, Alhaji. Don a tura muku kuɗin, muna buƙatar lambar sirrin katinku da kuma lambar da za mu aiko muku a saƙo yanzu.” Alhaji ya fara hasashen yadda zai gina gida, sai ɗansa Nura, wanda yake zaune kusa, ya ji maganar. Ya ɗauki wayar.

“Baba, kar ka ce komai,” Nura ya rada. Ya ce wa mai kiran, “Malam, wane banki ne? Za mu zo mu karɓa da kanmu.” Kiran ya yanke nan take.

Nura ya ce, “Baba, banki ba ya taɓa neman lambar sirri ko OTP ta waya. Wannan ɓarawo ne.” Alhaji ya yi shiru, sannan ya ce, “Wallahi, ni da na kusa bayar da shi.” Washegari suka je banki, ma'aikaci ya tabbatar da cewa ba a taɓa neman lambar sirri ta waya. Alhaji ya kira maƙwabtansa duka ya gaya musu labarin, don kada wani ya faɗa tarko.`},
{cat:'fadakarwa',title:"Gudu ba Shi ne Zuwa ba",m:"Jinkiri da lafiya ya fi gudu da rauni.",text:`Ɗan achaba Bala yana gaggawa a kullum. “Kowane fasinja da nake ɗauka dole in kai shi da sauri,” yana cewa, domin ya samu ƙarin kuɗi. Ba ya duba hanya sosai, ba ya sa hular kwano, kuma yana yawan magana a waya yana tuƙi.

Wata rana, ya ɗauki wata uwa da ɗanta zuwa asibiti. Ta ce, “Bala, a hankali.” Bala ya ce, “Mama, za mu kai da wuri.” A wani kwana, wata mota ta fito, Bala ya taka birki a firgice, achaba ta kife, suka zube a gefen hanya. Alhamdulillahi, ba wanda ya mutu, amma Bala ya karya hannu, uwar kuma ta ji rauni a ƙafa.

A asibiti, Bala ya kwana goma sha huɗu. Wani tsoho kusa da shi ya ce, “Ɗana, rai ɗaya ne kawai ake da shi.” Bala ya yi shiru. Ya gane kuɗin da yake nema ba shi da amfani idan ya rasa lafiya.

Da ya warke, ya canza. Ya sa hula, ya bi dokokin hanya, kuma ya rubuta a bayan babur ɗinsa: “Jinkiri da lafiya ya fi gudu da rauni.” Fasinjoji suka riƙa son hawa da shi, kuma kasuwancinsa ya ƙaru.`},
{cat:'fadakarwa',title:"Ƙarya ba ta da Ƙafa",m:"Gaskiya tana shiryar da mutum zuwa alheri, kuma ƙarya ba ta daɗewa.",text:`Sagir ɗan shekara tara ne, yana son wasa fiye da komai. Wata rana yana wasa ƙwallo a cikin gida, sai ƙwallon ta bugi wani kyakkyawan flask na mahaifiyarsa, ya faɗi ya fashe. Sagir ya tsorata. Ya ji ƙafafun mahaifiyarsa suna tahowa daga kicin.

“Wa ya fasa wannan?” ta tambaya. Sagir ya yi shiru na ɗan lokaci, sai ya ce, “Kyanwar maƙwabta ce ta shigo ta fasa.” Mahaifiyarsa ta tambaya, “Ina kyanwar yanzu?” Sagir ya ce, “Ta gudu.” “Ta gudu ta ina?” “Ta taga.” Mahaifiyarsa ta ce, “Ai taga a rufe take tun safe.”

Sagir ya sunkuyar da kai. Ƙarya ta riga ta kama shi. Ya fara kuka, ya ce, “Mama, ni ne na fasa. Na ji tsoron ki yi min hukunci.”

Mahaifiyarsa ta zauna kusa da shi. “Sagir, flask na iya sauyawa, amma amana ba ta sauyawa. Da ka faɗi gaskiya tun farko, da na ce ka yi haƙuri kawai. Annabi (SAW) ya ce gaskiya tana shiryar da mutum zuwa alheri.” Sagir ya ce, “Ki yi haƙuri, Mama.” Ta rungume shi.`},
{cat:'fadakarwa',title:"Daren da Wutar Lantarki ta Ɗauke",m:"Waya tana kusantar da wanda yake nesa, amma kada ta nesanta wanda yake kusa.",text:`A gidan Malam Kabiru, kowa yana da waya a hannunsa. Yaransa uku, matarsa, har ma shi kansa. Suna zaune a falo ɗaya, amma kowa yana duba ƙaramin allon wayarsa, ba wanda yake magana.

Wata dare, wutar lantarki ta ɗauke, wayoyi suka ƙare da caji. Falo ya yi duhu. “Me za mu yi yanzu?” Amina, ƙaramar yarinya, ta tambaya. Malam Kabiru ya ce, “Ku zo mu zauna mu yi magana.”

Suka kunna ƙaramin fitila. Malam Kabiru ya fara ba da labarin ƙuruciyarsa. Yara suka yi dariya har ciki ya yi ciwo. Matarsa ta ba da labarin yadda suka haɗu. Suka kwana suna hira, ba a duba waya ko sau ɗaya.

Da safe, Malam Kabiru ya ce, “Ban taɓa jin na kusanci da ku kamar daren jiya ba.” Aka yanke shawara: kowane dare, bayan sallar isha'i, awa ɗaya babu waya a falo. Yara suka yi korafi a farko, amma bayan mako guda suka ce, “Baba, wannan lokacin shi ne mafi daɗi a rana.”`}
];

/* ---------- Labarin soyayyata (Habiby to Habibaty) ---------- */
const LOVE_STORY_HA=`Habibaty,

Ban rubuta wannan don in nuna ƙwarewar rubutu ba. Na rubuta shi ne don in faɗa miki yadda nake ganin ki, da kalmomin da zuciyata za ta iya ɗauka.

Da safe, kafin komai, sunanki yana zuwa a raina. Wani lokaci kafin in tashi daga wurin sallah, na riga na ɗaga hannuwa ina roƙon Allah Ya ba ki lafiya, Ya ba ki ilimi mai amfani, Ya ba ki arziki na halal, Ya kuma kare ki daga kowane sharri. Ba ki sani ba, amma haka kowace rana take farawa a wurina.

Ina da sunaye da yawa a gare ki, domin ɗaya bai isa ba. Habibaty, saboda ke ce masoyiyata. Gimbiyata, saboda halinki yana ɗauke da martaba. Hajiyata, saboda ina roƙon Allah Ya tara mu a mafi alherin wuri. Kaunata da Masoyiyata, saboda kowane suna yana ɗauke da wani ɓangare na abin da nake ji. Sarauniyata, saboda a zuciyata kin hau kujerar sarauta ba tare da kin nema ba.

Ina tunawa da ziyarar da na kawo miki. Na gan ki, na ga yadda kika nuna min ƙauna ba tare da hayaniya ba. Wannan rana ta zauna a zuciyata. Na dawo ina tunani, irin wannan ƙauna ba ta zuwa kowace rana. Dole in kiyaye ta, in kuma gode wa Allah a kanta.

Shi ya sa nake aiko miki saƙonni. Na gode, ina kewarki, barka da safiya, sai da safe. Ƙananan kalmomi ne, amma ina nufinsu da gaske, domin ina so ki san cewa ba ki taɓa zama ke kaɗai ba.

Ina kuma da buri a kanki. Ina so ki kusanci Alƙur'ani, ki haddace shi shafi ɗaya a kowace rana, kuma zan kasance a gefenki da addu'a da shawara. Ba don in ɗora miki nauyi ba, sai don ina so Allah Ya ɗaukaka ki, Ya kuma sa mu cikin waɗanda Ya yi wa rahama.

Na gina wannan app ɗin da hannuna. Ƙarami ne, amma ya ƙunshi addu'a, dariya, waƙoƙi da abubuwan tunawa, domin ki buɗe shi duk lokacin da kika yi kewata. Ba zai iya ɗaukar duk abin da nake ji ba. Babu app da zai iya. Amma shi ne mafi kyawun abin da hannuna zai iya ba ki.

In Allah Ya yarda, ba zan daina addu'a ba: soyayyarmu, addu'o'inmu, makomarmu. Duk su kasance cikin alheri.

Naki har abada, da yardar Allah,
Habiby (Abu Abdullah)`;

const LOVE_STORY_EN=`Habibaty,

I did not write this to show off my writing. I wrote it to tell you how I see you, in the words my heart can carry.

In the morning, before anything else, your name comes to my mind. Sometimes before I have even risen from prayer, my hands are already raised, asking Allah to grant you health, beneficial knowledge and lawful provision, and to protect you from every harm. You do not know it, but this is how each of my days begins.

I have many names for you, because one is never enough. Habibaty, because you are my beloved. Gimbiyata, because your character carries a royal grace. Hajiyata, because I ask Allah to gather us in the best of places. Kaunata and Masoyiyata, because each name holds a different part of what I feel. My Queen, because in my heart you took the throne without ever asking for it.

I remember the visit I made to you. I saw you, and I saw how you showed me love without making any noise about it. That day stayed in my heart. I went home thinking: this kind of love does not come every day. I must guard it, and thank Allah for it.

That is why I send you messages. Thank you, I miss you, good morning, good night. They are small words, but I mean them, because I want you to know you are never alone.

I also have a hope for you. I want you to draw close to the Qur'an and memorise it one page a day, and I will be beside you with prayer and advice. Not to place a burden on you, but because I want Allah to raise you, and to place us among those He has shown mercy.

I built this app with my own hands. It is small, but it holds prayer, laughter, songs and memories, so that you can open it whenever you miss me. It cannot hold all that I feel. No app can. But it is the best my hands can give you.

God willing, I will never stop praying: our love, our prayers, our future. May all of it be in goodness.

Yours, always, by Allah's permission,
Habiby (Abu Abdullah)`;


/* Our story in chapters (Habiby's own voice). Each chapter has a "key" = the most important thing to hold on to. */
const STORY_CHAPTERS=[
{n:'1',
 ha:{t:'Sunayenmu',p:'Sunana Abdussalam Tahir, kunyata Abu Abdullah, kuma ke kina kirana Habiby. Sunanki Khadijah Lawal, kunyarki Ummu Abdullah. Sunayen nan ba kalmomi kawai ba ne a wurina. Kowane suna yana ɗauke da bege, kuma ina kiran su da girmamawa.',k:'Sunan wanda kake so ka riƙe shi da girma. Ka kira shi cikin ladabi, a kowane lokaci.'},
 en:{t:'Our names',p:'My name is Abdussalam Tahir, my kunya is Abu Abdullah, and you call me Habiby. Your name is Khadijah Lawal, your kunya Ummu Abdullah. These names are not just words to me. Each one carries a hope, and I say them with respect.',k:'Hold the name of the one you love with honour. Say it gently, every single time.'}},
{n:'2',
 ha:{t:'Habibaty',p:'Ina da sunaye da yawa a gare ki, domin ɗaya bai ishe ni ba. Habibaty, saboda ke ce masoyiyata, kuma shi ne sunan da kike so fiye da kowanne. Gimbiyata, saboda halinki yana da martaba. Hajiyata, saboda ina roƙon Allah ya tara mu a mafi alherin wuri. Kaunata da Masoyiyata, saboda kowanne yana ɗauke da wani ɓangare na abin da nake ji. My Queen, saboda a zuciyata kin hau sarauta ba tare da kin nema ba.',k:'Sunan ƙauna ƙaramin abu ne, amma yana tuna wa mutum cewa ana tunaninsa. Kar ka daina yi.'},
 en:{t:'Habibaty',p:'I have many names for you, because one is never enough. Habibaty, because you are my beloved, and it is the one you love best. Gimbiyata, because your character carries a royal grace. Hajiyata, because I ask Allah to gather us in the best of places. Kaunata and Masoyiyata, because each holds a different part of what I feel. My Queen, because in my heart you took the throne without ever asking for it.',k:'A pet name is a small thing, yet it tells a person they are thought of. Never stop saying it.'}},
{n:'3',
 ha:{t:'Addu\'ar safiya',p:'Da safe, kafin komai, sunanki yana zuwa a zuciyata. Wani lokaci ma kafin in tashi daga sallah, hannayena suna sama ina roƙon Allah ya ba ki lafiya, ilimi mai amfani da arziki na halal, ya kuma kare ki daga kowane cutarwa. Ba ki sani ba, amma a haka kowace ranata take farawa.',k:'Addu\'a ita ce kyauta ta farko. Kafin in nemi wani abu gare ki, ina roƙon Allah a gare ki.'},
 en:{t:'Morning prayers',p:'In the morning, before anything else, your name comes to my mind. Sometimes before I have even risen from prayer, my hands are already raised, asking Allah to grant you health, beneficial knowledge and lawful provision, and to protect you from every harm. You do not know it, but this is how each of my days begins.',k:'Dua is the first gift. Before I ask anything of you, I ask Allah for you.'}},
{n:'4',
 ha:{t:'Ziyarar da na kawo miki',p:'Ina tuna ziyarar da na kawo miki. Na gan ki, na kuma ga yadda kika nuna mini ƙauna ba tare da hayaniya ba. Wannan rana ta zauna a zuciyata. Na koma gida ina cewa: irin wannan ƙauna ba ta zuwa kowace rana. Dole in kiyaye ta, in kuma gode wa Allah.',k:'Ƙauna ta gaske tana bayyana a hali, ba a surutu ba. Idan ka same ta, ka kiyaye ta ka gode wa Allah.'},
 en:{t:'The day I visited you',p:'I remember the visit I made to you. I saw you, and I saw how you showed me love without making any noise about it. That day stayed in my heart. I went home thinking: this kind of love does not come every day. I must guard it, and thank Allah for it.',k:'Real love shows in conduct, not in noise. When you find it, guard it and thank Allah.'}},
{n:'5',
 ha:{t:'Saƙonnina',p:'Shi ya sa nake aiko miki saƙonni: na gode, ina kewarki, ina kwana lafiya, kwana lafiya. Ƙananan kalmomi ne, amma ina nufin su, domin ina so ki sani ba ki kaɗai ba ce.',k:'Ƙananan kalmomi, idan an maimaita su da gaskiya, su ne ginshiƙin dangantaka.'},
 en:{t:'My messages',p:'That is why I send you messages: thank you, I miss you, good morning, good night. They are small words, but I mean them, because I want you to know you are never alone.',k:'Small words, repeated with sincerity, are the pillars of a relationship.'}},
{n:'6',
 ha:{t:'Alƙur\'ani, shafi ɗaya a rana',p:'Ina da buri a gare ki. Ina so ki kusanci Alƙur\'ani, ki haddace shi shafi ɗaya a rana, ni kuma zan kasance a gefenki da addu\'a da nasiha. Ba don in ɗora miki nauyi ba, sai don ina so Allah ya ɗaukaka ki, ya sa mu cikin waɗanda ya yi wa rahama.',k:'Buri mai kyau yana da sauƙi idan an yi shi a hankali, kuma tare. Ba matsi ba, sai tallafi.'},
 en:{t:'The Qur\'an, a page a day',p:'I also have a hope for you. I want you to draw close to the Qur\'an and memorise it one page a day, and I will be beside you with prayer and advice. Not to place a burden on you, but because I want Allah to raise you, and to place us among those He has shown mercy.',k:'A good goal is light when taken slowly and together. Not pressure, but support.'}},
{n:'7',
 ha:{t:'Abin da muke riƙe',p:'Ƙauna mai ɗorewa tana buƙatar fiye da kalmomi masu daɗi. Tana buƙatar gaskiya, kyakkyawan hali, saurare, haƙuri, rahama da girmamawa, musamman a ranakun da abubuwa suka yi wuya.',k:'Mu faɗa wa juna gaskiya cikin ladabi, mu yi haƙuri, mu yafe. Wannan shi ne garkuwar mu.'},
 en:{t:'What we hold on to',p:'A lasting bond needs more than sweet words. It needs honesty, good character, listening, patience, mercy and respect, especially when days are difficult.',k:'Tell each other the truth with gentleness, be patient, and forgive. This is our shield.'}},
{n:'8',
 ha:{t:'Hubbuna',p:'Na gina wannan app da hannuna. Ƙarami ne, amma yana ɗauke da addu\'a, dariya, waƙoƙi da tunawa, domin ki buɗe shi duk lokacin da kike kewata. Ba zai iya ɗaukar duk abin da nake ji ba. Babu app da zai iya. Amma shi ne mafi kyawun abin da hannuna zai iya ba ki.',k:'Ki yi backup a lokaci-lokaci (Saituna › Backup everything), ki kuma saka PIN domin sirrinmu ya tsira.'},
 en:{t:'Hubbuna',p:'I built this app with my own hands. It is small, but it holds prayer, laughter, songs and memories, so that you can open it whenever you miss me. It cannot hold all that I feel. No app can. But it is the best my hands can give you.',k:'Back up now and then (More › Backup everything) and set a PIN, so our little world stays safe and private.'}},
{n:'9',
 ha:{t:'Gobenmu',p:'Gobe ba abin da app zai iya hasashe ba ne. Buri ne da muke tunkarar shi da niyya mai tsabta, addu\'a, zaɓi mai hikima da dogara ga Allah. In sha Allahu ba zan daina addu\'a ba: ƙaunarmu, addu\'o\'inmu, gobenmu. Allah ya sa duka ya zama alheri.',k:'Mu yi niyya mai kyau, mu yi addu\'a, mu yi aiki, mu bar sauran a hannun Allah.'},
 en:{t:'Our tomorrow',p:'The future is not something this app can predict. It is a hope to approach with sincere intentions, dua, wise choices and trust in Allah. God willing, I will never stop praying: our love, our prayers, our future. May all of it be in goodness.',k:'Make a sincere intention, pray, work, and leave the rest in Allah\'s hands.'}}
];
