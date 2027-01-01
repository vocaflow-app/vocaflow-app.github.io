const WORDS = [
["Achieve", "başarmak, elde etmek", "uh-CHEEV", "You can achieve your goals.", "Hedeflerine ulaşabilirsin."],
["Advice", "tavsiye", "əd-VAIS", "My teacher gave me good advice.", "Öğretmenim bana iyi bir tavsiye verdi."],
["Although", "-e rağmen", "awl-THOH", "Although it was cold, we went out.", "Hava soğuk olmasına rağmen dışarı çıktık."],
["Borrow", "ödünç almak", "BOR-oh", "Can I borrow your pen?", "Kalemini ödünç alabilir miyim?"],
["Careful", "dikkatli", "KAIR-ful", "Be careful when you cross the road.", "Yolu geçerken dikkatli ol."],
["Choose", "seçmek", "chooz", "You can choose your favorite color.", "En sevdiğin rengi seçebilirsin."],
["Comfortable", "rahat, konforlu", "KUMF-ter-bul", "This chair is very comfortable.", "Bu sandalye çok rahat."],
["Decide", "karar vermek", "di-SIDE", "I need to decide today.", "Bugün karar vermem gerekiyor."],
["Develop", "geliştirmek, gelişmek", "di-VEL-əp", "I want to develop my English.", "İngilizcemi geliştirmek istiyorum."],
["Environment", "çevre, ortam", "in-VAI-ruhn-mənt", "We should protect the environment.", "Çevreyi korumalıyız."],
["Especially", "özellikle", "i-SPESH-ə-lee", "I like fruit, especially apples.", "Meyveyi, özellikle elmaları severim."],
["Experience", "deneyim, tecrübe", "ik-SPEER-ee-əns", "It was a great experience.", "Harika bir deneyimdi."],
["Improve", "geliştirmek, iyileştirmek", "im-PROOV", "Reading can improve your vocabulary.", "Okumak kelime dağarcığını geliştirebilir."],
["Journey", "yolculuk", "JUR-nee", "Our journey was long but fun.", "Yolculuğumuz uzun ama eğlenceliydi."],
["Knowledge", "bilgi", "NOL-ij", "Knowledge is important.", "Bilgi önemlidir."],
["Local", "yerel", "LOH-kəl", "We visited a local market.", "Yerel bir pazarı ziyaret ettik."],
["Necessary", "gerekli, zorunlu", "NES-ə-ser-ee", "Water is necessary for life.", "Su yaşam için gereklidir."],
["Opportunity", "fırsat", "op-er-TOO-ni-tee", "This is a good opportunity.", "Bu iyi bir fırsat."],
["Perhaps", "belki", "per-HAPS", "Perhaps we can meet tomorrow.", "Belki yarın buluşabiliriz."],
["Prepare", "hazırlamak, hazırlanmak", "pri-PAIR", "I need to prepare for the exam.", "Sınava hazırlanmam gerekiyor."],
["Receive", "almak, teslim almak", "ri-SEEV", "Did you receive my message?", "Mesajımı aldın mı?"],
["Remember", "hatırlamak", "ri-MEM-ber", "Remember to call your mother.", "Annene telefon etmeyi hatırla."],
["Suggest", "önermek", "sə-JEST", "Can you suggest a good book?", "İyi bir kitap önerebilir misin?"],
["Through", "içinden, boyunca", "throo", "We walked through the park.", "Parkın içinden yürüdük."],
["Useful", "faydalı, kullanışlı", "YOOS-ful", "This app is very useful.", "Bu uygulama çok faydalı."],
["Usually", "genellikle", "YOO-zhoo-ə-lee", "I usually wake up at seven.", "Genellikle saat yedide uyanırım."],
["Various", "çeşitli", "VAIR-ee-əs", "The shop sells various products.", "Mağaza çeşitli ürünler satıyor."],
["Health", "sağlık", "helth", "Health is more important than money.", "Sağlık paradan daha önemlidir."],
["Wonder", "merak etmek", "WUN-der", "I wonder what happened.", "Ne olduğunu merak ediyorum."],
["Worth", "değer, değmek", "wurth", "This book is worth reading.", "Bu kitap okumaya değer."],
["Accept", "kabul etmek", "ək-SEPT", "Please accept my apology.", "Lütfen özrümü kabul et."],
["Allow", "izin vermek", "ə-LOW", "Phones are not allowed in class.", "Sınıfta telefonlara izin verilmiyor."],
["Arrive", "varmak, ulaşmak", "ə-RIVE", "The train will arrive at noon.", "Tren öğleyin varacak."],
["Avoid", "kaçınmak, sakınmak", "ə-VOID", "I try to avoid fast food.", "Fast food'dan kaçınmaya çalışıyorum."],
["Belong", "ait olmak", "bi-LONG", "Does this jacket belong to you?", "Bu ceket sana mı ait?"],
["Chance", "şans, ihtimal", "CHANS", "Give me one more chance.", "Bana bir şans daha ver."],
["Compare", "karşılaştırmak", "kəm-PAIR", "Compare the two prices first.", "Önce iki fiyatı karşılaştır."],
["Complete", "tamamlamak, tam", "kəm-PLEET", "Did you complete your homework?", "Ödevini tamamladın mı?"],
["Continue", "devam etmek", "kən-TIN-yoo", "Let's continue after lunch.", "Öğle yemeğinden sonra devam edelim."],
["Describe", "tarif etmek, anlatmak", "di-SKRIBE", "Can you describe the man?", "Adamı tarif edebilir misin?"],
["Effort", "çaba, gayret", "EF-ərt", "Success takes real effort.", "Başarı gerçek çaba gerektirir."],
["Explain", "açıklamak", "ik-SPLAIN", "Please explain this rule again.", "Lütfen bu kuralı tekrar açıkla."],
["Famous", "ünlü, meşhur", "FAY-məs", "That cafe is famous for coffee.", "O kafe kahvesiyle ünlüdür."],
["Happen", "olmak, meydana gelmek", "HAP-ən", "What happened yesterday?", "Dün ne oldu?"],
["Invite", "davet etmek", "in-VITE", "We invited them to dinner.", "Onları yemeğe davet ettik."],
["Mention", "bahsetmek, değinmek", "MEN-shən", "She didn't mention the time.", "Saatten bahsetmedi."],
["Notice", "fark etmek", "NOH-tis", "Did you notice the change?", "Değişikliği fark ettin mi?"],
["Promise", "söz vermek", "PROM-is", "I promise I will be on time.", "Zamanında olacağıma söz veriyorum."],
["Reason", "sebep, neden", "REE-zən", "Tell me the reason why.", "Bunun sebebini bana söyle."],
["Support", "desteklemek, destek", "sə-PORT", "Good friends support each other.", "İyi arkadaşlar birbirini destekler."],
["Ability", "yetenek, beceri", "ə-BIL-ə-tee", "She has the ability to learn fast.", "Hızlı öğrenme yeteneğine sahip."],
["Abroad", "yurt dışı", "ə-BRAWD", "He wants to study abroad.", "Yurt dışında eğitim görmek istiyor."],
["Accident", "kaza", "AK-si-dənt", "Drive carefully to avoid an accident.", "Kazadan kaçınmak için dikkatli sür."],
["Account", "hesap", "ə-KOUNT", "I opened a new bank account.", "Yeni bir banka hesabı açtım."],
["Across", "karşıdan karşıya, boyunca", "ə-KRAWS", "We walked across the bridge.", "Köprünün karşı tarafına geçtik."],
["Action", "eylem, hareket", "AK-shən", "It is time to take action.", "Harekete geçme zamanı."],
["Active", "aktif, hareketli", "AK-tiv", "My grandfather is still very active.", "Dedem hâlâ çok aktiftir."],
["Activity", "etkinlik, aktivite", "ak-TIV-ə-tee", "Swimming is my favorite activity.", "Yüzmek en sevdiğim aktivitedir."],
["Actually", "aslında, gerçekte", "AK-choo-ə-lee", "Actually, I don't like coffee.", "Aslında kahve sevmem."],
["Add", "eklemek", "ad", "Add some sugar to your tea.", "Çayına biraz şeker ekle."],
["Address", "adres, hitap etmek", "ə-DRES", "What is your home address?", "Ev adresin nedir?"],
["Admire", "hayran olmak, beğenmek", "ad-MIRE", "I really admire her courage.", "Cesaretine gerçekten hayranım."],
["Admit", "itiraf etmek, kabul etmek", "ad-MIT", "He admitted his mistake.", "Hatasını itiraf etti."],
["Adult", "yetişkin", "ə-DULT", "This movie is for adults only.", "Bu film sadece yetişkinler içindir."],
["Advantage", "avantaj, yarar", "ad-VAN-tij", "Speaking English is a big advantage.", "İngilizce konuşmak büyük bir avantajdır."],
["Adventure", "macera", "ad-VEN-cher", "Life is a great adventure.", "Hayat büyük bir maceradır."],
["Advertise", "reklam yapmak", "AD-ver-tize", "They advertise their products online.", "Ürünlerinin reklamını internette yapıyorlar."],
["Afford", "maddi gücü yetmek", "ə-FORD", "I cannot afford a new car.", "Yeni bir arabaya maddi gücüm yetmiyor."],
["Afraid", "korkmuş", "ə-FRAYD", "Don't be afraid of making mistakes.", "Hata yapmaktan korkma."],
["Against", "karşı, aleyhinde", "ə-GENST", "Are you against this plan?", "Bu plana karşı mısın?"],
["Ahead", "ileride, önde", "ə-HED", "Look straight ahead.", "Dümdüz ileriye bak."],
["Aim", "amaç, hedeflemek", "aym", "Our aim is to finish early.", "Amacımız erken bitirmek."],
["Airline", "hava yolu şirketi", "AIR-line", "Which airline did you fly with?", "Hangi hava yolu şirketiyle uçtun?"],
["Airport", "havaalanı", "AIR-port", "We arrived at the airport early.", "Havaalanına erken vardık."],
["Alarm", "alarm, telaş", "ə-LARM", "Set your alarm for seven o'clock.", "Alarmını saat yediye kur."],
["Alive", "canlı, hayatta", "ə-LIVE", "The fish is still alive.", "Balık hâlâ canlı."],
["Almost", "neredeyse, hemen hemen", "AWL-mohst", "I am almost ready to go.", "Gitmek için neredeyse hazırım."],
["Alone", "yalnız", "ə-LOHN", "She likes living alone.", "Yalnız yaşamayı seviyor."],
["Aloud", "sesli olarak", "ə-LOUD", "Please read the text aloud.", "Lütfen metni sesli oku."],
["Already", "çoktan, zaten", "awl-RED-ee", "I have already eaten lunch.", "Öğle yemeğimi çoktan yedim."],
["Amazing", "şaşırtıcı, harika", "ə-MAY-zing", "The view from here is amazing.", "Buradan manzara harika."],
["Amount", "miktar, tutar", "ə-MOUNT", "A small amount of salt is enough.", "Az miktarda tuz yeterlidir."],
["Ancient", "antik, çok eski", "AYN-shənt", "We visited an ancient city.", "Antik bir şehri ziyaret ettik."],
["Angry", "kızgın, sinirli", "ANG-gree", "Why are you angry with me?", "Bana neden kızgınsın?"],
["Animal", "hayvan", "AN-ə-məl", "Dogs are very loyal animals.", "Köpekler çok sadık hayvanlardır."],
["Announce", "duyurmak, ilan etmek", "ə-NOUNS", "They will announce the winner soon.", "Kazananı yakında duyuracaklar."],
["Another", "başka bir, diğer", "ə-NUTH-er", "Would you like another cup of tea?", "Bir fincan çay daha ister misin?"],
["Anybody", "herhangi biri", "EN-ee-bod-ee", "Is anybody at home?", "Evde kimse var mı?"],
["Anytime", "herhangi bir zaman", "EN-ee-time", "You can call me anytime.", "Beni istediğin zaman arayabilirsin."],
["Anyway", "her neyse, zaten", "EN-ee-way", "Anyway, let's talk about it later.", "Her neyse, bunu sonra konuşalım."],
["Anywhere", "herhangi bir yer", "EN-ee-wair", "I can't find my keys anywhere.", "Anahtarlarımı hiçbir yerde bulamıyorum."],
["Apart", "ayrı, birbirinden uzak", "ə-PART", "The two houses are far apart.", "İki ev birbirinden çok uzakta."],
["Apartment", "daire, apartman dairesi", "ə-PART-mənt", "They rented a small apartment.", "Küçük bir daire kiraladılar."],
["Apologize", "özür dilemek", "ə-POL-ə-jize", "You should apologize to her.", "Ondan özür dilemelisin."],
["Appear", "görünmek, ortaya çıkmak", "ə-PEER", "A rainbow appeared in the sky.", "Gökyüzünde bir gökkuşağı belirdi."],
["Apply", "başvurmak, uygulamak", "ə-PLY", "I want to apply for this job.", "Bu işe başvurmak istiyorum."],
["Appointment", "randevu", "ə-POINT-mənt", "I have a dentist appointment today.", "Bugün dişçi randevum var."],
["Appreciate", "takdir etmek, minnettar olmak", "ə-PREE-shee-ayt", "I really appreciate your help.", "Yardımını gerçekten takdir ediyorum."],
["Area", "alan, bölge", "AIR-ee-ə", "Is this a safe area?", "Burası güvenli bir bölge mi?"],
["Argue", "tartışmak", "AR-gyoo", "They never argue about money.", "Para yüzünden asla tartışmazlar."],
["Army", "ordu", "AR-mee", "He joined the army last year.", "Geçen yıl orduya katıldı."],
["Around", "etrafında, civarında", "ə-ROUND", "There are many trees around the lake.", "Gölün etrafında birçok ağaç var."],
["Arrange", "düzenlemek, ayarlamak", "ə-RAYNJ", "Can you arrange a meeting?", "Bir toplantı ayarlayabilir misin?"],
["Arrest", "tutuklamak", "ə-REST", "The police arrested the thief.", "Polis hırsızı tutukladı."],
["Arrival", "varış, geliş", "ə-RY-vəl", "We are waiting for his arrival.", "Onun gelişini bekliyoruz."],
["Article", "makale, yazı", "AR-ti-kəl", "I read an interesting article today.", "Bugün ilginç bir makale okudum."],
["Artist", "sanatçı", "AR-tist", "She is a very talented artist.", "O çok yetenekli bir sanatçı."],
["Asleep", "uykuda", "ə-SLEEP", "The baby is fast asleep.", "Bebek derin uykuda."],
["Assistant", "asistan, yardımcı", "ə-SIS-tənt", "She works as a shop assistant.", "Satış danışmanı olarak çalışıyor."],
["Attention", "dikkat, ilgi", "ə-TEN-shən", "Pay attention to the teacher.", "Dikkatini öğretmene ver."],
["Attract", "çekmek, cezbetmek", "ə-TRAKT", "Flowers attract bees.", "Çiçekler arıları çeker."],
["Attractive", "çekici, alımlı", "ə-TRAK-tiv", "This is a very attractive offer.", "Bu çok cazip bir teklif."],
["Audience", "seyirci, dinleyici kitlesi", "AW-dee-əns", "The audience clapped loudly.", "Seyirciler yüksek sesle alkışladı."],
["Author", "yazar", "AW-ther", "Who is the author of this book?", "Bu kitabın yazarı kim?"],
["Available", "müsait, mevcut", "ə-VAY-lə-bəl", "Is this seat available?", "Bu koltuk boş mu?"],
["Average", "ortalama", "AV-er-ij", "The average temperature is twenty degrees.", "Ortalama sıcaklık yirmi derecedir."],
["Awake", "uyanık", "ə-WAYK", "Are you still awake?", "Hâlâ uyanık mısın?"],
["Award", "ödül", "ə-WORD", "She won an award for her film.", "Filmi için bir ödül kazandı."],
["Awful", "berbat, korkunç", "AW-ful", "The weather was awful yesterday.", "Dün hava berbattı."],
["Background", "arka plan, geçmiş", "BAK-ground", "Tell me about your background.", "Bana geçmişinden bahset."],
["Backpack", "sırt çantası", "BAK-pak", "Put your books in your backpack.", "Kitaplarını sırt çantana koy."],
["Backwards", "geriye doğru", "BAK-werdz", "Can you walk backwards?", "Geriye doğru yürüyebilir misin?"],
["Bake", "fırında pişirmek", "bayk", "My mother loves to bake cakes.", "Annem kek pişirmeyi çok sever."],
["Balance", "denge, bakiye", "BAL-əns", "It is hard to keep your balance on ice.", "Buzda dengeni korumak zordur."],
["Balcony", "balkon", "BAL-kə-nee", "We had breakfast on the balcony.", "Kahvaltıyı balkonda yaptık."],
["Band", "müzik grubu, bant", "band", "He plays guitar in a rock band.", "Bir rock grubunda gitar çalıyor."],
["Bank", "banka, nehir kıyısı", "bangk", "I need to go to the bank.", "Bankaya gitmem gerekiyor."],
["Barbecue", "mangal, barbekü", "BAR-bi-kyoo", "Let's have a barbecue this weekend.", "Bu hafta sonu mangal yapalım."],
["Bargain", "pazarlık, kelepir", "BAR-gin", "This coat was a real bargain.", "Bu palto tam bir kelepirdi."],
["Basement", "bodrum katı", "BAYS-mənt", "We keep old boxes in the basement.", "Eski kutuları bodrum katında tutuyoruz."],
["Basic", "temel, basit", "BAY-sik", "You need to learn basic words first.", "Önce temel kelimeleri öğrenmelisin."],
["Basket", "sepet", "BAS-kit", "Put the apples in the basket.", "Elmaları sepete koy."],
["Battery", "pil, batarya", "BAT-ə-ree", "My phone battery is very low.", "Telefonumun şarjı çok düşük."],
["Beach", "plaj, sahil", "beech", "Let's go to the beach tomorrow.", "Yarın plaja gidelim."],
["Bean", "fasulye, çekirdek", "been", "I like coffee made from fresh beans.", "Taze çekirdeklerden yapılan kahveyi severim."],
["Bear", "ayı, katlanmak", "bair", "We saw a brown bear in the forest.", "Ormanda boz bir ayı gördük."],
["Beat", "yenmek, vurmak", "beet", "Our team beat them three to one.", "Takımımız onları üçe bir yendi."],
["Beauty", "güzellik", "BYOO-tee", "Everyone admired the beauty of the island.", "Herkes adanın güzelliğine hayran kaldı."],
["Become", "olmak, haline gelmek", "bi-KUM", "She wants to become a doctor.", "Doktor olmak istiyor."],
["Beginner", "acemi, yeni başlayan", "bi-GIN-er", "This class is for beginners.", "Bu sınıf yeni başlayanlar içindir."],
["Behave", "davranmak", "bi-HAYV", "The children behaved very well.", "Çocuklar çok uslu davrandı."],
["Behavior", "davranış", "bi-HAYV-yer", "His behavior surprised everyone.", "Davranışı herkesi şaşırttı."],
["Behind", "arkasında", "bi-HIND", "The park is behind the school.", "Park okulun arkasında."],
["Believe", "inanmak", "bi-LEEV", "I believe you are right.", "Haklı olduğuna inanıyorum."],
["Bell", "zil, çan", "bel", "The school bell rings at eight.", "Okul zili sekizde çalar."],
["Below", "aşağıda, altında", "bi-LOH", "Write your name below the line.", "Adını çizginin altına yaz."],
["Belt", "kemer", "belt", "Fasten your seat belt, please.", "Lütfen emniyet kemerinizi bağlayın."],
["Benefit", "fayda, yarar", "BEN-ə-fit", "Exercise has many health benefits.", "Egzersizin sağlık açısından birçok faydası vardır."],
["Beside", "yanında", "bi-SIDE", "Come and sit beside me.", "Gel ve yanıma otur."],
["Besides", "ayrıca, -den başka", "bi-SIDZ", "Besides English, she speaks French.", "İngilizcenin yanı sıra Fransızca da konuşuyor."],
["Between", "arasında", "bi-TWEEN", "The shop is between the bank and the cafe.", "Dükkan banka ile kafenin arasında."],
["Beyond", "ötesinde", "bi-YOND", "The village is beyond those hills.", "Köy şu tepelerin ötesinde."],
["Bicycle", "bisiklet", "BY-si-kəl", "I ride my bicycle to work.", "İşe bisikletimle giderim."],
["Bill", "fatura, hesap", "bil", "Can we have the bill, please?", "Hesabı alabilir miyiz, lütfen?"],
["Bin", "çöp kutusu", "bin", "Throw the paper in the bin.", "Kağıdı çöp kutusuna at."],
["Biology", "biyoloji", "by-OL-ə-jee", "Biology is my favorite subject.", "Biyoloji en sevdiğim derstir."],
["Birth", "doğum", "burth", "What is your date of birth?", "Doğum tarihiniz nedir?"],
["Bite", "ısırmak", "bite", "Does your dog bite?", "Köpeğin ısırır mı?"],
["Bitter", "acı (tat)", "BIT-er", "This dark chocolate is too bitter.", "Bu bitter çikolata çok acı."],
["Blame", "suçlamak", "blaym", "Don't blame me for your mistake.", "Kendi hatan için beni suçlama."],
["Blank", "boş", "blangk", "Fill in the blank spaces.", "Boş alanları doldurun."],
["Blanket", "battaniye", "BLANG-kit", "It is cold, take another blanket.", "Hava soğuk, bir battaniye daha al."],
["Blind", "kör, görme engelli", "blind", "The dog helps the blind man cross.", "Köpek görme engelli adamın karşıya geçmesine yardım ediyor."],
["Block", "blok, engellemek", "blok", "A fallen tree blocked the road.", "Devrilen bir ağaç yolu kapattı."],
["Blonde", "sarışın", "blond", "She has long blonde hair.", "Uzun sarı saçları var."],
["Blood", "kan", "blud", "Blood is red.", "Kan kırmızıdır."],
["Blow", "esmek, üflemek", "bloh", "The wind is blowing hard today.", "Bugün rüzgar sert esiyor."],
["Board", "tahta, binmek", "bord", "The teacher wrote on the board.", "Öğretmen tahtaya yazdı."],
["Boil", "kaynamak, kaynatmak", "boyl", "Boil the water for five minutes.", "Suyu beş dakika kaynat."],
["Bold", "cesur, kalın", "bohld", "It was a bold decision.", "Cesur bir karardı."],
["Bomb", "bomba", "bom", "They found an old bomb.", "Eski bir bomba buldular."],
["Bone", "kemik", "bohn", "Dogs love to chew on bones.", "Köpekler kemik kemirmeyi sever."],
["Bookshop", "kitapçı", "BOOK-shop", "I bought this novel at the bookshop.", "Bu romanı kitapçıdan aldım."],
["Boot", "bot, çizme", "boot", "Put on your winter boots.", "Kışlık botlarını giy."],
["Border", "sınır", "BOR-der", "We crossed the border at night.", "Sınırı gece geçtik."],
["Bored", "sıkılmış", "bord", "I am bored, let's play a game.", "Sıkıldım, hadi bir oyun oynayalım."],
["Boring", "sıkıcı", "BOR-ing", "That movie was really boring.", "O film gerçekten sıkıcıydı."],
["Born", "doğmuş", "born", "I was born in İzmir.", "İzmir'de doğdum."],
["Boss", "patron", "baws", "My boss is very kind.", "Patronum çok naziktir."],
["Both", "her ikisi de", "bohth", "Both of my parents are teachers.", "Annem de babam da öğretmendir."],
["Bother", "rahatsız etmek, dert etmek", "BOTH-er", "Sorry to bother you.", "Seni rahatsız ettiğim için üzgünüm."],
["Bottle", "şişe", "BOT-əl", "Drink a bottle of water.", "Bir şişe su iç."],
["Bottom", "alt, dip", "BOT-əm", "Sign your name at the bottom.", "Sayfanın altına adını imzala."],
["Bowl", "kase", "bohl", "I had a bowl of soup.", "Bir kase çorba içtim."],
["Brain", "beyin", "brayn", "The brain controls the whole body.", "Beyin tüm vücudu kontrol eder."],
["Branch", "dal, şube", "branch", "A bird is sitting on the branch.", "Dalın üzerinde bir kuş oturuyor."],
["Brave", "cesur", "brayv", "Firefighters are very brave people.", "İtfaiyeciler çok cesur insanlardır."],
["Bread", "ekmek", "bred", "We need to buy some bread.", "Biraz ekmek almamız gerekiyor."],
["Break", "kırmak, mola", "brayk", "Let's take a ten-minute break.", "On dakikalık bir mola verelim."],
["Breakfast", "kahvaltı", "BREK-fəst", "What do you want for breakfast?", "Kahvaltıda ne istersin?"],
["Breath", "nefes", "breth", "Take a deep breath.", "Derin bir nefes al."],
["Breathe", "nefes almak", "breeth", "It is hard to breathe in high mountains.", "Yüksek dağlarda nefes almak zordur."],
["Bridge", "köprü", "brij", "We drove over the new bridge.", "Yeni köprünün üzerinden geçtik."],
["Bright", "parlak, zeki", "brite", "The sun is very bright today.", "Güneş bugün çok parlak."],
["Brilliant", "harika, muhteşem", "BRIL-yənt", "That is a brilliant idea!", "Bu harika bir fikir!"],
["Bring", "getirmek", "bring", "Please bring your laptop tomorrow.", "Lütfen yarın dizüstü bilgisayarını getir."],
["Broad", "geniş", "brawd", "He has very broad shoulders.", "Çok geniş omuzları var."],
["Broken", "kırık, bozuk", "BROH-kən", "My watch is broken.", "Saatim bozuk."],
["Brother", "erkek kardeş", "BRUTH-er", "My younger brother is ten.", "Küçük erkek kardeşim on yaşında."],
["Brush", "fırça, fırçalamak", "brush", "Brush your teeth twice a day.", "Dişlerini günde iki kez fırçala."],
["Bucket", "kova", "BUK-it", "Fill the bucket with water.", "Kovayı suyla doldur."],
["Budget", "bütçe", "BUJ-it", "We are traveling on a tight budget.", "Kısıtlı bir bütçeyle seyahat ediyoruz."],
["Bullet", "kurşun, mermi", "BOOL-it", "The police found a bullet.", "Polis bir kurşun buldu."],
["Bunch", "demet, salkım", "bunch", "He bought a bunch of flowers.", "Bir demet çiçek satın aldı."],
["Burn", "yanmak, yakmak", "burn", "Be careful not to burn the food.", "Yemeği yakmamaya dikkat et."],
["Bury", "gömmek", "BER-ee", "Dogs often bury their bones.", "Köpekler sık sık kemiklerini gömer."],
["Business", "iş, ticaret", "BIZ-nis", "She runs her own business.", "Kendi işini yönetiyor."],
["Busy", "meşgul, kalabalık", "BIZ-ee", "I am very busy this week.", "Bu hafta çok meşgulüm."],
["Butter", "tereyağı", "BUT-er", "Put some butter on the toast.", "Tostun üzerine biraz tereyağı sür."],
["Button", "düğme, buton", "BUT-ən", "Press the green button to start.", "Başlamak için yeşil düğmeye bas."],
["Buyer", "alıcı", "BY-er", "We found a buyer for our house.", "Evimiz için bir alıcı bulduk."],
["Cabbage", "lahana", "KAB-ij", "My grandmother makes great cabbage soup.", "Büyükannem harika lahana çorbası yapar."],
["Cabin", "kabin, kulübe", "KAB-in", "We stayed in a wooden cabin.", "Ahşap bir kulübede kaldık."],
["Cafeteria", "kafeterya", "kaf-ə-TEER-ee-ə", "Let's meet in the school cafeteria.", "Okul kafeteryasında buluşalım."],
["Cage", "kafes", "kayj", "The bird escaped from its cage.", "Kuş kafesinden kaçtı."],
["Calculate", "hesaplamak", "KAL-kyə-layt", "Can you calculate the total cost?", "Toplam maliyeti hesaplayabilir misin?"],
["Calendar", "takvim", "KAL-ən-der", "Check the date on the calendar.", "Takvimden tarihi kontrol et."],
["Calm", "sakin", "kahm", "Stay calm during an emergency.", "Acil bir durumda sakin kal."],
["Camera", "kamera, fotoğraf makinesi", "KAM-er-ə", "Don't forget to bring your camera.", "Kameranı getirmeyi unutma."],
["Camp", "kamp, kamp yapmak", "kamp", "We camped near the river.", "Nehrin yakınında kamp yaptık."],
["Campaign", "kampanya", "kam-PAYN", "They started a clean water campaign.", "Temiz su kampanyası başlattılar."],
["Campus", "kampüs", "KAM-pəs", "The university campus is huge.", "Üniversite kampüsü çok büyük."],
["Cancel", "iptal etmek", "KAN-səl", "They had to cancel the flight.", "Uçuşu iptal etmek zorunda kaldılar."],
["Candidate", "aday", "KAN-di-dayt", "There are five candidates for the job.", "İş için beş aday var."],
["Candle", "mum", "KAN-dəl", "Light a candle when the power goes out.", "Elektrikler kesilince bir mum yak."],
["Candy", "şekerleme", "KAN-dee", "Too much candy is bad for teeth.", "Çok fazla şeker dişler için zararlıdır."],
["Cap", "şapka, kapak", "kap", "He always wears a baseball cap.", "Her zaman beyzbol şapkası takar."],
["Capital", "başkent, sermaye", "KAP-i-təl", "Ankara is the capital of Türkiye.", "Ankara Türkiye'nin başkentidir."],
["Captain", "kaptan", "KAP-tin", "The captain welcomed the passengers.", "Kaptan yolcuları karşıladı."],
["Capture", "yakalamak, ele geçirmek", "KAP-cher", "The photo captures a happy moment.", "Fotoğraf mutlu bir anı yakalıyor."],
["Care", "ilgi, bakım, önemsemek", "kair", "Take good care of yourself.", "Kendine iyi bak."],
["Career", "kariyer", "kə-REER", "She has a successful career.", "Başarılı bir kariyeri var."],
["Carpet", "halı", "KAR-pit", "We bought a new carpet for the living room.", "Oturma odası için yeni bir halı aldık."],
["Carrot", "havuç", "KAR-ət", "Rabbits love eating carrots.", "Tavşanlar havuç yemeyi sever."],
["Carry", "taşımak", "KAR-ee", "Can you help me carry this box?", "Bu kutuyu taşımama yardım edebilir misin?"],
["Cartoon", "çizgi film, karikatür", "kar-TOON", "Kids love watching cartoons.", "Çocuklar çizgi film izlemeyi sever."],
["Case", "durum, dava, kılıf", "kays", "In that case, we should wait.", "Bu durumda beklemeliyiz."],
["Cash", "nakit para", "kash", "Do you want to pay by card or cash?", "Kartla mı yoksa nakit mi ödemek istersiniz?"],
["Castle", "kale, şato", "KAS-əl", "We visited an old castle on the hill.", "Tepedeki eski bir kaleyi ziyaret ettik."],
["Catch", "yakalamak", "kach", "Try to catch the ball.", "Topu yakalamaya çalış."],
["Category", "kategori", "KAT-ə-gor-ee", "Choose a category from the list.", "Listeden bir kategori seçin."],
["Cause", "sebep olmak, neden", "kawz", "Smoking causes serious health problems.", "Sigara ciddi sağlık sorunlarına yol açar."],
["Celebrate", "kutlamak", "SEL-ə-brayt", "How will you celebrate your birthday?", "Doğum gününü nasıl kutlayacaksın?"],
["Celebrity", "ünlü kişi", "sə-LEB-rə-tee", "Many celebrities attended the event.", "Etkinliğe birçok ünlü katıldı."],
["Cell", "hücre", "sel", "The human body has millions of cells.", "İnsan vücudunda milyonlarca hücre vardır."],
["Center", "merkez", "SEN-ter", "The hotel is in the city center.", "Otel şehir merkezinde."],
["Century", "yüzyıl", "SEN-chə-ree", "We live in the twenty-first century.", "Yirmi birinci yüzyılda yaşıyoruz."],
["Ceremony", "tören", "SER-ə-moh-nee", "The wedding ceremony was beautiful.", "Düğün töreni çok güzeldi."],
["Certain", "kesin, emin", "SUR-tən", "Are you certain about this?", "Bundan emin misin?"],
["Chain", "zincir", "chayn", "The bicycle chain is broken.", "Bisikletin zinciri kopmuş."],
["Chair", "sandalye", "chair", "Please have a chair.", "Lütfen bir sandalyeye oturun."],
["Challenge", "meydan okuma, zorluk", "CHAL-inj", "Learning a language is a fun challenge.", "Dil öğrenmek eğlenceli bir zorluktur."],
["Champion", "şampiyon", "CHAM-pee-ən", "He became the world champion.", "Dünya şampiyonu oldu."],
["Channel", "kanal", "CHAN-əl", "Change the TV channel, please.", "Lütfen televizyon kanalını değiştir."],
["Chapter", "bölüm (kitap)", "CHAP-ter", "I just finished the first chapter.", "İlk bölümü az önce bitirdim."],
["Character", "karakter", "KAR-ik-ter", "Who is your favorite character in the book?", "Kitaptaki en sevdiğin karakter kim?"],
["Charge", "ücret, şarj etmek", "charj", "How much do you charge for delivery?", "Teslimat için ne kadar ücret alıyorsunuz?"],
["Charity", "hayır kurumu, yardımseverlik", "CHAR-i-tee", "She donates money to charity.", "Hayır kurumuna para bağışlıyor."],
["Chart", "grafik, çizelge", "chart", "Look at the chart on page ten.", "Onuncu sayfadaki grafiğe bakın."],
["Chat", "sohbet etmek", "chat", "We sat and chatted for hours.", "Oturup saatlerce sohbet ettik."],
["Cheap", "ucuz", "cheep", "The tickets were very cheap.", "Biletler çok ucuzdu."],
["Cheat", "kopya çekmek, hile yapmak", "cheet", "Never cheat in an exam.", "Sınavda asla kopya çekme."],
["Check", "kontrol etmek", "chek", "Check your answers before finishing.", "Bitirmeden önce cevaplarını kontrol et."],
["Cheerful", "neşeli", "CHEER-ful", "She is always cheerful in the morning.", "Sabahları her zaman neşelidir."],
["Cheese", "peynir", "cheez", "I like cheese and olives for breakfast.", "Kahvaltıda peynir ve zeytini severim."],
["Chemical", "kimyasal", "KEM-i-kəl", "Avoid using harsh chemical cleaners.", "Sert kimyasal temizleyiciler kullanmaktan kaçının."],
["Chemistry", "kimya", "KEM-i-stree", "We have a chemistry lab today.", "Bugün kimya laboratuvarımız var."],
["Chest", "göğüs, sandık", "chest", "He felt a pain in his chest.", "Göğsünde bir ağrı hissetti."],
["Chicken", "tavuk", "CHIK-in", "We had grilled chicken for dinner.", "Akşam yemeğinde ızgara tavuk yedik."],
["Childhood", "çocukluk", "CHILD-hood", "I spent my childhood in a small town.", "Çocukluğumu küçük bir kasabada geçirdim."],
["Choice", "seçim, tercih", "choys", "You made the right choice.", "Doğru seçimi yaptın."],
["Citizen", "vatandaş", "SIT-i-zən", "Every citizen has the right to vote.", "Her vatandaşın oy kullanma hakkı vardır."],
["Claim", "iddia etmek, talep etmek", "klaym", "He claims he saw a UFO.", "Bir UFO gördüğünü iddia ediyor."],
["Clear", "açık, net, temizlemek", "kleer", "The instructions are very clear.", "Talimatlar çok net."],
["Climate", "iklim", "KLY-mit", "The climate here is warm and dry.", "Buradaki iklim sıcak ve kuraktır."],
["Climb", "tırmanmak", "klime", "They plan to climb the mountain.", "Dağa tırmanmayı planlıyorlar."],
["Clock", "saat (duvar/masa)", "klok", "Look at the clock on the wall.", "Duvardaki saate bak."],
["Close", "kapatmak, yakın", "klohz", "Please close the window.", "Lütfen pencereyi kapat."],
["Cloth", "kumaş, bez", "klawth", "Wipe the table with a damp cloth.", "Masayı nemli bir bezle sil."],
["Cloud", "bulut", "kloud", "There isn't a single cloud in the sky.", "Gökyüzünde tek bir bulut bile yok."],
["Coach", "antrenör, otobüs", "kohch", "Our football coach is very strict.", "Futbol antrenörümüz çok disiplinlidir."],
["Coast", "sahil, kıyı", "kohst", "We drove along the coast.", "Sahil boyunca araba sürdük."],
["Coin", "madeni para", "koyn", "I found an old coin on the ground.", "Yerde eski bir madeni para buldum."],
["Cold", "soğuk, nezle", "kohld", "Put on a jacket, it is cold outside.", "Ceketini giy, dışarısı soğuk."],
["College", "yüksekokul, üniversite", "KOL-ij", "She is studying art at college.", "Üniversitede sanat okuyor."],
["Colorful", "rengarenk, renkli", "KUL-er-ful", "She wore a colorful dress.", "Rengarenk bir elbise giymişti."],
["Column", "sütun", "KOL-əm", "Read the first column of the article.", "Makalenin ilk sütununu oku."],
["Comedy", "komedi", "KOM-ə-dee", "Let's watch a comedy tonight.", "Bu gece bir komedi izleyelim."],
["Comfort", "rahatlık, teselli", "KUM-fert", "Modern technology brings comfort to life.", "Modern teknoloji hayata rahatlık getiriyor."],
["Command", "emir, komut", "kə-MAND", "The dog obeyed the command.", "Köpek komuta itaat etti."],
["Comment", "yorum", "KOM-ent", "Leave a comment below the video.", "Videonun altına bir yorum bırak."],
["Common", "yaygın, ortak", "KOM-ən", "This is a very common mistake.", "Bu çok yaygın bir hatadır."],
["Communicate", "iletişim kurmak", "kə-MYOO-ni-kayt", "We communicate by email every day.", "Her gün e-posta ile iletişim kuruyoruz."],
["Community", "topluluk, toplum", "kə-MYOO-nə-tee", "The local community organized a festival.", "Yerel topluluk bir festival düzenledi."],
["Company", "şirket, eşlik", "KUM-pə-nee", "She works for an international company.", "Uluslararası bir şirkette çalışıyor."],
["Comparison", "karşılaştırma", "kəm-PAIR-i-sən", "There is no comparison between the two.", "İkisi arasında hiçbir karşılaştırma yapılamaz."],
["Compete", "rekabet etmek, yarışmak", "kəm-PEET", "Athletes from many countries will compete.", "Birçok ülkeden sporcular yarışacak."],
["Competition", "yarışma, rekabet", "kom-pə-TISH-ən", "She won first prize in the competition.", "Yarışmada birincilik ödülünü kazandı."],
["Complain", "şikayet etmek", "kəm-PLAYN", "Customers rarely complain about the service.", "Müşteriler hizmetten nadiren şikayet eder."],
["Complaint", "şikayet", "kəm-PLAYNT", "We received a formal complaint yesterday.", "Dün resmi bir şikayet aldık."],
["Concentrate", "odaklanmak", "KON-sən-trayt", "I cannot concentrate with loud music.", "Yüksek sesli müzikle odaklanamıyorum."],
["Conclusion", "sonuç, yargı", "kən-KLOO-zhən", "We reached a clear conclusion.", "Net bir sonuca vardık."],
["Condition", "durum, koşul", "kən-DISH-ən", "The car is in excellent condition.", "Araba mükemmel durumda."],
["Conference", "konferans", "KON-fer-əns", "He will speak at the annual conference.", "Yıllık konferansta konuşma yapacak."],
["Confidence", "özgüven, güven", "KON-fi-dəns", "Practice builds your confidence.", "Pratik yapmak özgüvenini artırır."],
["Confident", "kendinden emin", "KON-fi-dənt", "She feels confident about her exam.", "Sınavı konusunda kendinden emin hissediyor."],
["Confirm", "onaylamak, doğrulamak", "kən-FURM", "Please confirm your flight reservation.", "Lütfen uçuş rezervasyonunuzu onaylayın."],
["Connect", "bağlamak, bağlanmak", "kə-NEKT", "Connect your phone to the Wi-Fi.", "Telefonunu Wi-Fi ağına bağla."],
["Connection", "bağlantı, ilişki", "kə-NEK-shən", "The internet connection is very fast.", "İnternet bağlantısı çok hızlı."],
["Consider", "düşünmek, göz önünde bulundurmak", "kən-SID-er", "We are considering moving to another city.", "Başka bir şehre taşınmayı düşünüyoruz."],
["Consist", "oluşmak, ibaret olmak", "kən-SIST", "The team consists of twelve players.", "Takım on iki oyuncudan oluşuyor."],
["Contact", "iletişim kurmak, temas", "KON-takt", "Feel free to contact me anytime.", "İstediğin zaman benimle iletişime geçebilirsin."],
["Contain", "içermek, kapsamak", "kən-TAYN", "This box contains old photographs.", "Bu kutu eski fotoğraflar içeriyor."],
["Content", "içerik, memnun", "KON-tent", "The content of the course is practical.", "Kursun içeriği oldukça pratiktir."],
["Context", "bağlam, ortam", "KON-tekst", "Try to guess the word from context.", "Kelimeyi bağlamdan tahmin etmeye çalış."],
["Contract", "sözleşme, kontrat", "KON-trakt", "Read the contract carefully before signing.", "İmzalamadan önce sözleşmeyi dikkatlice oku."],
["Control", "kontrol etmek, denetim", "kən-TROHL", "You must learn to control your stress.", "Stresini kontrol etmeyi öğrenmelisin."],
["Convenient", "uygun, elverişli", "kən-VEEN-yənt", "The station is very convenient for work.", "İstasyon iş yeri için çok elverişli."],
["Conversation", "sohbet, karşılıklı konuşma", "kon-ver-SAY-shən", "We had a long conversation over coffee.", "Kahve içerken uzun bir sohbet ettik."],
["Convince", "ikna etmek", "kən-VINS", "He convinced me to join the trip.", "Beni geziye katılmaya ikna etti."],
["Correct", "doğru, düzeltmek", "kə-REKT", "Please correct any spelling errors.", "Lütfen yazım hatalarını düzeltin."],
["Cost", "maliyet, mal olmak", "kawst", "How much does this jacket cost?", "Bu ceket ne kadara mal oluyor?"],
["Courage", "cesaret", "KUR-ij", "It takes courage to speak in public.", "Topluluk önünde konuşmak cesaret ister."],
["Course", "kurs, ders, rota", "kors", "I am taking an online design course.", "Çevrimiçi bir tasarım kursu alıyorum."],
["Cover", "örtmek, kaplamak, kapak", "KUV-er", "Snow covered the entire mountain.", "Kar tüm dağı kapladı."],
["Creative", "yaratıcı", "kree-AY-tiv", "She always finds creative solutions.", "Her zaman yaratıcı çözümler bulur."],
["Creature", "yaratık, canlı", "KREE-cher", "Dolphins are intelligent sea creatures.", "Yunuslar zeki deniz canlılarıdır."],
["Credit", "kredi, itibar", "KRED-it", "Can I pay by credit card?", "Kredi kartıyla ödeyebilir miyim?"],
["Crime", "suç", "krime", "The police are working to reduce crime.", "Polis suçu azaltmak için çalışıyor."],
["Criminal", "suçlu", "KRIM-ə-nəl", "The criminal was caught quickly.", "Suçlu hızlıca yakalandı."],
["Crisis", "kriz, bunalım", "KRY-sis", "The company survived the economic crisis.", "Şirket ekonomik krizi atlattı."],
["Criticize", "eleştirmek", "KRIT-i-size", "It is easy to criticize others.", "Başkalarını eleştirmek kolaydır."],
["Crop", "mahsul, ekin", "krop", "Rain is essential for the summer crops.", "Yaz mahsulleri için yağmur şarttır."],
["Crowd", "kalabalık", "kroud", "A large crowd gathered in the square.", "Meydanda büyük bir kalabalık toplandı."],
["Crowded", "kalabalık", "KROU-did", "The subway is always crowded at eight.", "Metro saat sekizde her zaman kalabalıktır."],
["Cruel", "zalim, acımasız", "KROO-əl", "Being cruel to animals is unacceptable.", "Hayvanlara karşı acımasız olmak kabul edilemez."],
["Cultural", "kültürel", "KUL-cher-əl", "Istanbul has a rich cultural heritage.", "İstanbul zengin bir kültürel mirasa sahiptir."],
["Culture", "kültür", "KUL-cher", "Traveling helps you understand new cultures.", "Seyahat etmek yeni kültürleri anlamanıza yardımcı olur."],
["Cure", "tedavi etmek, çare", "kyoor", "Doctors are searching for a cure.", "Doktorlar bir tedavi arıyor."],
["Curious", "meraklı", "KYOOR-ee-əs", "Children are naturally curious about everything.", "Çocuklar doğal olarak her şeye meraklıdır."],
["Current", "mevcut, güncel, akıntı", "KUR-ənt", "What is your current job title?", "Mevcut iş unvanınız nedir?"],
["Currently", "şu anda, halen", "KUR-ənt-lee", "She is currently working in Berlin.", "Şu anda Berlin'de çalışıyor."],
["Custom", "gelenek, görenek", "KUS-təm", "Every country has its own customs.", "Her ülkenin kendine özgü gelenekleri vardır."],
["Customer", "müşteri", "KUS-tə-mer", "The customer is always treated politely.", "Müşteriye her zaman nazik davranılır."],
["Damage", "hasar, zarar vermek", "DAM-ij", "The storm caused serious damage.", "Fırtına ciddi hasara yol açtı."],
["Danger", "tehlike", "DAYN-jer", "The sign warns drivers of danger.", "Levha sürücüleri tehlikeye karşı uyarıyor."],
["Dangerous", "tehlikeli", "DAYN-jer-əs", "Swimming alone here can be dangerous.", "Burada yalnız yüzmek tehlikeli olabilir."],
["Data", "veri, bilgiler", "DAY-tə", "We need more data before deciding.", "Karar vermeden önce daha fazla veriye ihtiyacımız var."],
["Deal", "anlaşma, ilgilenmek", "deel", "We made a fair business deal.", "Adil bir iş anlaşması yaptık."],
["Debate", "tartışma, müzakere", "di-BAYT", "There was a lively debate in class.", "Sınıfta canlı bir tartışma oldu."],
["Debt", "borç", "det", "He worked hard to pay off his debt.", "Borcunu ödemek için çok çalıştı."],
["Decade", "on yıl", "DEK-ayd", "The city has changed over the last decade.", "Şehir son on yılda çok değişti."],
["Decision", "karar", "di-SIZH-ən", "Making the right decision takes time.", "Doğru kararı vermek zaman alır."],
["Declare", "ilan etmek, beyan etmek", "di-KLAIR", "They declared the event officially open.", "Etkinliği resmen açık ilan ettiler."],
["Decrease", "azalmak, azaltmak", "di-KREES", "Sales tend to decrease in winter.", "Satışlar kışın azalma eğilimindedir."],
["Deep", "derin", "deep", "The lake is very deep in the middle.", "Göl ortasında çok derindir."],
["Defeat", "yenmek, yenilgi", "di-FEET", "They suffered a narrow defeat.", "Kıl payı bir yenilgi aldılar."],
["Defend", "savunmak", "di-FEND", "Lawyers defend their clients in court.", "Avukatlar müvekkillerini mahkemede savunur."],
["Define", "tanımlamak", "di-FINE", "How would you define true success?", "Gerçek başarıyı nasıl tanımlarsınız?"],
["Definitely", "kesinlikle", "DEF-ə-nit-lee", "I will definitely call you tonight.", "Bu gece seni kesinlikle arayacağım."],
["Degree", "derece, diploma", "di-GREE", "She holds a degree in engineering.", "Mühendislik alanında diploması var."],
["Delay", "gecikme, ertelemek", "di-LAY", "Heavy fog caused a two-hour delay.", "Yoğun sis iki saatlik gecikmeye neden oldu."],
["Deliver", "teslim etmek", "di-LIV-er", "They deliver groceries within an hour.", "Market alışverişini bir saat içinde teslim ediyorlar."],
["Demand", "talep, talep etmek", "di-MAND", "There is high demand for electric cars.", "Elektrikli arabalara yüksek talep var."],
["Demonstrate", "göstermek, kanıtlamak", "DEM-ən-strayt", "Let me demonstrate how this works.", "Bunun nasıl çalıştığını göstereyim."],
["Deny", "inkar etmek, reddetmek", "di-NY", "He denied breaking the window.", "Pencereyi kırdığını inkar etti."],
["Department", "bölüm, departman", "di-PART-mənt", "She manages the marketing department.", "Pazarlama departmanını yönetiyor."],
["Departure", "kalkış, ayrılış", "di-PAR-cher", "Our departure is scheduled for noon.", "Kalkışımız öğlen saatine planlandı."],
["Dependent", "bağımlı", "di-PEN-dənt", "Young birds are dependent on their parents.", "Yavru kuşlar ebeveynlerine bağımlıdır."],
["Deposit", "depozito, para yatırmak", "di-POZ-it", "You must pay a deposit to book.", "Rezervasyon için depozito ödemelisiniz."],
["Depressed", "bunalımlı, morali bozuk", "di-PREST", "He felt depressed after losing his job.", "İşini kaybettikten sonra morali bozuldu."],
["Depth", "derinlik", "depth", "What is the depth of this pool?", "Bu havuzun derinliği nedir?"],
["Description", "açıklama, tarif", "di-SKRIP-shən", "The police asked for a description.", "Polis bir eşkal tarifi istedi."],
["Desert", "çöl, terk etmek", "DEZ-ert", "Camels can survive in the desert.", "Develer çölde hayatta kalabilir."],
["Deserve", "hak etmek", "di-ZURV", "You deserve a long vacation.", "Uzun bir tatili hak ediyorsun."],
["Design", "tasarım, tasarlamak", "di-ZINE", "She designed the company logo.", "Şirket logosunu o tasarladı."],
["Desire", "arzu, istek", "di-ZIRE", "Everyone has a desire for happiness.", "Herkesin mutluluk arzusu vardır."],
["Destination", "varış yeri, hedef", "des-tə-NAY-shən", "Paris is a popular tourist destination.", "Paris popüler bir turizm merkezidir."],
["Destroy", "yok etmek, yıkmak", "di-STROY", "The fire destroyed the old building.", "Yangın eski binayı yok etti."],
["Detail", "ayrıntı, detay", "DEE-tayl", "Tell me every detail of the story.", "Hikayenin her ayrıntısını bana anlat."],
["Determine", "belirlemek, karar vermek", "di-TUR-min", "Your attitude determines your success.", "Tutumun başarını belirler."],
["Development", "gelişim, gelişme", "di-VEL-əp-mənt", "Child development is a fascinating topic.", "Çocuk gelişimi büyüleyici bir konudur."],
["Device", "cihaz, alet", "di-VICE", "Keep your mobile device charged.", "Mobil cihazını şarjlı tut."],
["Diagram", "diyagram, şema", "DY-ə-gram", "Draw a simple diagram to explain it.", "Açıklamak için basit bir şema çiz."],
["Dialogue", "diyalog, karşılıklı konuşma", "DY-ə-log", "Open dialogue solves many problems.", "Açık diyalog birçok sorunu çözer."],
["Diamond", "elmas", "DY-mənd", "A diamond is extremely hard.", "Elmas son derece serttir."],
["Diary", "günlük, ajanda", "DY-ə-ree", "She writes in her diary every night.", "Her gece günlüğüne yazar."],
["Dictionary", "sözlük", "DIK-shə-ner-ee", "Look up new words in a dictionary.", "Yeni kelimelere sözlükten bak."],
["Difference", "fark", "DIF-er-əns", "Can you spot the difference?", "Aradaki farkı görebiliyor musun?"],
["Difficult", "zor", "DIF-i-kult", "Learning grammar can be difficult at first.", "Dil bilgisi öğrenmek başta zor olabilir."],
["Difficulty", "zorluk", "DIF-i-kul-tee", "He solved the problem without difficulty.", "Sorunu zorluk çekmeden çözdü."],
["Digital", "dijital", "DIJ-i-təl", "We live in a digital age.", "Dijital bir çağda yaşıyoruz."],
["Direct", "doğrudan, yönlendirmek", "di-REKT", "Is there a direct flight to Rome?", "Roma'ya direkt uçuş var mı?"],
["Direction", "yön, talimat", "di-REK-shən", "Which direction is the train station?", "Tren istasyonu ne yönde?"],
["Director", "yönetmen, müdür", "di-REK-ter", "The film director won an Oscar.", "Film yönetmeni Oscar kazandı."],
["Disadvantage", "dezavantaj", "dis-ad-VAN-tij", "Living far from work is a disadvantage.", "İşe uzak yaşamak bir dezavantajdır."],
["Disagree", "katılmamak, aynı fikirde olmamak", "dis-ə-GREE", "I respectfully disagree with your opinion.", "Fikrine saygıyla katılmıyorum."],
["Disappear", "gözden kaybolmak", "dis-ə-PEER", "The sun disappeared behind the clouds.", "Güneş bulutların arkasında kayboldu."],
["Disappoint", "hayal kırıklığına uğratmak", "dis-ə-POINT", "I don't want to disappoint my team.", "Takımımı hayal kırıklığına uğratmak istemiyorum."],
["Disappointed", "hayal kırıklığına uğramış", "dis-ə-POIN-tid", "She was disappointed with the result.", "Sonuçtan dolayı hayal kırıklığına uğradı."],
["Disaster", "felaket, afet", "di-ZAS-ter", "The earthquake was a terrible disaster.", "Deprem korkunç bir felaketti."],
["Discount", "indirim", "DIS-kount", "Students get a twenty percent discount.", "Öğrencilere yüzde yirmi indirim yapılıyor."],
["Discover", "keşfetmek", "di-SKUV-er", "Scientists discovered a new planet.", "Bilim insanları yeni bir gezegen keşfetti."],
["Discovery", "keşif", "di-SKUV-er-ee", "This discovery changed modern medicine.", "Bu keşif modern tıbbı değiştirdi."],
["Discuss", "tartışmak, görüşmek", "di-SKUS", "Let's discuss the budget tomorrow.", "Bütçeyi yarın görüşelim."],
["Discussion", "tartışma, görüşme", "di-SKUSH-ən", "We had a productive discussion.", "Verimli bir görüşme yaptık."],
["Disease", "hastalık", "di-ZEEZ", "Clean water prevents many diseases.", "Temiz su birçok hastalığı önler."],
["Dishonest", "dürüst olmayan", "dis-ON-ist", "Never trust a dishonest person.", "Dürüst olmayan birine asla güvenme."],
["Dislike", "hoşlanmamak", "dis-LIKE", "I really dislike waiting in long lines.", "Uzun kuyruklarda beklemekten hiç hoşlanmam."],
["Display", "sergilemek, ekran", "di-SPLAY", "The museum displays ancient coins.", "Müze antik sikkeleri sergiliyor."],
["Distance", "mesafe, uzaklık", "DIS-təns", "What is the distance between the cities?", "Şehirler arasındaki mesafe nedir?"],
["Disturb", "rahatsız etmek", "di-STURB", "Please do not disturb while I study.", "Ders çalışırken lütfen rahatsız etmeyin."],
["Divide", "bölmek", "di-VIDE", "Divide the cake into eight pieces.", "Keki sekiz parçaya böl."],
["Document", "belge, doküman", "DOK-yə-mənt", "Keep your travel documents safe.", "Seyahat belgelerinizi güvende tutun."],
["Donate", "bağışlamak", "DOH-nayt", "Many people donate blood regularly.", "Birçok insan düzenli olarak kan bağışlar."],
["Double", "çift, iki katı", "DUB-əl", "Can I have a double espresso?", "Bir duble espresso alabilir miyim?"],
["Doubt", "şüphe, şüphelenmek", "dout", "I have no doubt about his honesty.", "Dürüstlüğünden hiç şüphem yok."],
["Download", "indirmek (dosya)", "DOUN-lohd", "You can download the app for free.", "Uygulamayı ücretsiz indirebilirsiniz."],
["Downstairs", "alt kat, aşağıya", "doun-STAIRZ", "The kitchen is downstairs.", "Mutfak alt katta."],
["Drama", "dram, tiyatro", "DRAH-mə", "She studies drama at university.", "Üniversitede tiyatro okuyor."],
["Dramatic", "dramatik, çarpıcı", "drə-MAT-ik", "There was a dramatic change in weather.", "Havada çarpıcı bir değişiklik oldu."],
["Dream", "rüya, hayal kurmak", "dreem", "Follow your dreams and work hard.", "Hayallerinin peşinden git ve çok çalış."],
["Dress", "elbise, giyinmek", "dres", "She wore a blue dress to the party.", "Partiye mavi bir elbise giydi."],
["Drop", "düşürmek, damla", "drop", "Be careful not to drop the glass.", "Bardağı düşürmemeye dikkat et."],
["Drug", "ilaç, uyuşturucu", "drug", "This drug relieves headache quickly.", "Bu ilaç baş ağrısını hızla geçirir."],
["Dry", "kuru, kurutmak", "dry", "Make sure your hands are dry.", "Ellerinin kuru olduğundan emin ol."],
["Due", "vadesi gelmiş, -den dolayı", "doo", "The train is due in five minutes.", "Trenin beş dakika içinde gelmesi bekleniyor."],
["During", "sırasında, boyunca", "DYOOR-ing", "Please turn off your phone during class.", "Ders sırasında lütfen telefonunuzu kapatın."],
["Dust", "toz", "dust", "Wipe the dust off the shelves.", "Rafların tozunu al."],
["Duty", "görev, vazife", "DOO-tee", "It is our duty to help neighbors.", "Komşulara yardım etmek görevimizdir."],
["Eager", "istekli, hevesli", "EE-ger", "Students are eager to learn English.", "Öğrenciler İngilizce öğrenmeye hevesli."],
["Earn", "kazanmak (para/hak)", "urn", "She earns a good salary.", "İyi bir maaş kazanıyor."],
["Earth", "Dünya, toprak", "urth", "The Earth orbits around the Sun.", "Dünya Güneş'in etrafında döner."],
["Easily", "kolayca", "EE-zə-lee", "You can easily find the station.", "İstasyonu kolayca bulabilirsin."],
["Eastern", "doğu, doğuya ait", "EE-stern", "We traveled to the eastern region.", "Doğu bölgesine seyahat ettik."],
["Economic", "ekonomik", "ek-ə-NOM-ik", "Economic growth creates new jobs.", "Ekonomik büyüme yeni işler yaratır."],
["Economy", "ekonomi", "i-KON-ə-mee", "Tourism supports the local economy.", "Turizm yerel ekonomiyi destekler."],
["Edge", "kenar, uç", "ej", "Do not stand near the edge.", "Kenara yakın durmayın."],
["Edit", "düzenlemek", "ED-it", "Please edit the text before publishing.", "Yayınlamadan önce lütfen metni düzenleyin."],
["Educate", "eğitmek", "EJ-oo-kayt", "Schools educate young minds.", "Okullar genç zihinleri eğitir."],
["Education", "eğitim", "ej-oo-KAY-shən", "Good education opens many doors.", "İyi bir eğitim birçok kapıyı açar."],
["Effective", "etkili", "i-FEK-tiv", "This is a very effective method.", "Bu çok etkili bir yöntemdir."],
["Efficient", "verimli", "i-FISH-ənt", "Solar panels are clean and efficient.", "Güneş panelleri temiz ve verimlidir."],
["Elder", "yaşça büyük", "EL-der", "Respect your elders.", "Büyüklerine saygı göster."],
["Elderly", "yaşlı", "EL-der-lee", "We should help elderly neighbors.", "Yaşlı komşularımıza yardım etmeliyiz."],
["Elect", "seçmek (oyla)", "i-LEKT", "Citizens elect their leaders.", "Vatandaşlar liderlerini seçer."],
["Election", "seçim", "i-LEK-shən", "The national election takes place in May.", "Ulusal seçim Mayıs ayında yapılacak."],
["Electric", "elektrikli", "i-LEK-trik", "More people are buying electric cars.", "Daha fazla insan elektrikli araba alıyor."],
["Electricity", "elektrik", "i-lek-TRIS-ə-tee", "Turn off lights to save electricity.", "Elektrik tasarrufu için ışıkları kapatın."],
["Electronic", "elektronik", "i-lek-TRON-ik", "Recycle old electronic devices properly.", "Eski elektronik cihazları uygun şekilde geri dönüştürün."],
["Element", "unsur, element", "EL-ə-mənt", "Trust is a key element of friendship.", "Güven arkadaşlığın temel unsurudur."],
["Elevator", "asansör", "EL-ə-vay-ter", "Take the elevator to the fifth floor.", "Beşinci kata çıkmak için asansöre binin."],
["Emergency", "acil durum", "i-MUR-jən-see", "Call this number only in an emergency.", "Bu numarayı sadece acil bir durumda arayın."],
["Emotion", "duygu", "i-MOH-shən", "Music expresses deep human emotions.", "Müzik derin insani duyguları ifade eder."],
["Emotional", "duygusal", "i-MOH-shə-nəl", "It was a very emotional speech.", "Çok duygusal bir konuşmaydı."],
["Emphasis", "vurgu, önem", "EM-fə-sis", "The school puts emphasis on science.", "Okul bilime önem veriyor."],
["Employ", "işe almak, çalıştırmak", "em-PLOY", "The factory employs two hundred workers.", "Fabrika iki yüz işçi çalıştırıyor."],
["Employee", "çalışan, personel", "em-PLOY-ee", "Every employee receives health insurance.", "Her çalışan sağlık sigortası alır."],
["Employer", "işveren", "em-PLOY-er", "A good employer values teamwork.", "İyi bir işveren ekip çalışmasına değer verir."],
["Employment", "istihdam, iş", "em-PLOY-mənt", "She found employment at a bank.", "Bir bankada iş buldu."],
["Empty", "boş, boşaltmak", "EMP-tee", "The bottle is completely empty.", "Şişe tamamen boş."],
["Enable", "olanak sağlamak", "en-AY-bəl", "This app enables offline learning.", "Bu uygulama çevrimdışı öğrenmeye olanak sağlar."],
["Encounter", "karşılaşmak, rastlamak", "en-KOUN-ter", "We encountered some traffic on the way.", "Yolda biraz trafikle karşılaştık."],
["Ending", "son, bitiş", "EN-ding", "The movie had a happy ending.", "Filmin mutlu bir sonu vardı."],
["Enemy", "düşman", "EN-ə-mee", "Lack of sleep is the enemy of focus.", "Uykusuzluk odaklanmanın düşmanıdır."],
["Energy", "enerji", "EN-er-jee", "Healthy food gives you energy.", "Sağlıklı yiyecekler sana enerji verir."],
["Engage", "ilgisini çekmek, meşgul olmak", "en-GAYJ", "Good stories engage the reader.", "İyi hikayeler okuyucunun ilgisini çeker."],
["Engine", "motor", "EN-jin", "The car engine runs very quietly.", "Arabanın motoru çok sessiz çalışıyor."],
["Engineer", "mühendis", "en-jə-NEER", "My sister is a software engineer.", "Kız kardeşim yazılım mühendisidir."],
["Enjoy", "keyif almak, zevk almak", "en-JOY", "I really enjoy reading before bed.", "Yatmadan önce okumaktan gerçekten keyif alıyorum."],
["Enjoyable", "keyifli, eğlenceli", "en-JOY-ə-bəl", "We spent an enjoyable evening together.", "Birlikte keyifli bir akşam geçirdik."],
["Enormous", "devasa, kocaman", "i-NOR-məs", "Whales are enormous ocean animals.", "Balinalar devasa okyanus hayvanlarıdır."],
["Enough", "yeterli, yeterince", "i-NUF", "Do we have enough time?", "Yeterli zamanımız var mı?"],
["Ensure", "garanti altına almak, sağlamak", "en-SHOOR", "Please ensure all doors are locked.", "Lütfen tüm kapıların kilitli olduğundan emin olun."],
["Enter", "girmek", "EN-ter", "Knock before you enter the room.", "Odaya girmeden önce kapıyı çal."],
["Entertain", "eğlendirmek", "en-ter-TAYN", "The musician entertained the guests.", "Müzisyen misafirleri eğlendirdi."],
["Entertainment", "eğlence", "en-ter-TAYN-mənt", "Cinema is a popular form of entertainment.", "Sinema popüler bir eğlence biçimidir."],
["Enthusiasm", "coşku, heves", "en-THOO-zee-az-əm", "She showed great enthusiasm for the project.", "Projeye büyük bir coşku gösterdi."],
["Enthusiastic", "hevesli, coşkulu", "en-thoo-zee-AS-tik", "The audience was very enthusiastic.", "Seyirci çok coşkuluydu."],
["Entire", "tüm, bütün", "en-TIRE", "He read the entire book in two days.", "Bütün kitabı iki günde okudu."],
["Entirely", "tamamen, bütünüyle", "en-TIRE-lee", "I agree with you entirely.", "Sana tamamen katılıyorum."],
["Entrance", "giriş", "EN-trəns", "Meet me at the main entrance.", "Benimle ana girişte buluş."],
["Entry", "giriş, kayıt", "EN-tree", "Entry to the museum is free on Sundays.", "Pazar günleri müzeye giriş ücretsizdir."],
["Environmental", "çevresel", "en-vy-rən-MEN-təl", "We must solve environmental issues.", "Çevresel sorunları çözmeliyiz."],
["Episode", "bölüm (dizi/olay)", "EP-i-sohd", "Did you watch the latest episode?", "Son bölümü izledin mi?"],
["Equal", "eşit", "EE-kwəl", "All people deserve equal rights.", "Tüm insanlar eşit hakları hak eder."],
["Equally", "eşit derecede", "EE-kwə-lee", "Both skills are equally important.", "Her iki beceri de eşit derecede önemlidir."],
["Equipment", "ekipman, donanım", "i-KWIP-mənt", "Check your camping equipment before leaving.", "Yola çıkmadan kamp ekipmanını kontrol et."],
["Error", "hata, yanlışlık", "ER-er", "There is a small error in the calculation.", "Hesaplamada küçük bir hata var."],
["Escape", "kaçmak, kurtulmak", "i-SKAYP", "They escaped from the noisy city.", "Gürültülü şehirden kaçtılar."],
["Essential", "temel, vazgeçilmez", "i-SEN-shəl", "Vitamins are essential for good health.", "Vitaminler sağlık için vazgeçilmezdir."],
["Establish", "kurmak, tesis etmek", "i-STAB-lish", "The university was established in 1923.", "Üniversite 1923 yılında kuruldu."],
["Estate", "mülk, arazi", "i-STAYT", "He works in real estate.", "Emlak sektöründe çalışıyor."],
["Estimate", "tahmin etmek, tahmin", "ES-tə-mayt", "Can you estimate the repair cost?", "Tamir maliyetini tahmin edebilir misin?"],
["Ethical", "etik, ahlaki", "ETH-i-kəl", "Companies must follow ethical standards.", "Şirketler etik standartlara uymalıdır."],
["Evaluate", "değerlendirmek", "i-VAL-yoo-ayt", "Teachers evaluate student progress regularly.", "Öğretmenler öğrenci gelişimini düzenli değerlendirir."],
["Eventually", "sonunda, nihayet", "i-VEN-choo-ə-lee", "Eventually, all our hard work paid off.", "Sonunda tüm sıkı çalışmamızın karşılığını aldık."],
["Evidence", "kanıt, delil", "EV-i-dəns", "There is strong evidence to support this.", "Bunu destekleyen güçlü kanıtlar var."],
["Evil", "kötü, kötülük", "EE-vəl", "Every story has a struggle between good and evil.", "Her hikayede iyi ile kötü arasında bir mücadele vardır."],
["Exact", "tam, kesin", "ig-ZAKT", "Do you know the exact time?", "Tam saati biliyor musun?"],
["Exactly", "kesinlikle, tam olarak", "ig-ZAKT-lee", "That is exactly what I meant.", "Tam olarak demek istediğim buydu."],
["Examine", "incelemek, muayene etmek", "ig-ZAM-in", "The doctor examined the patient carefully.", "Doktor hastayı dikkatlice muayene etti."],
["Excellent", "mükemmel, harika", "EK-sə-lənt", "Your English pronunciation is excellent.", "İngilizce telaffuzun mükemmel."],
["Except", "hariç, dışında", "ik-SEPT", "Everyone came except Tom.", "Tom hariç herkes geldi."],
["Exchange", "değiş tokuş, döviz", "iks-CHAYNJ", "Where can I exchange currency?", "Nerede döviz bozdurabilirim?"],
["Excitement", "heyecan", "ik-SITE-mənt", "The children were full of excitement.", "Çocuklar heyecan doluydu."],
["Exciting", "heyecan verici", "ik-SY-ting", "Starting a new job is exciting.", "Yeni bir işe başlamak heyecan vericidir."],
["Excuse", "bahane, mazur görmek", "ik-SKYOOZ", "There is no excuse for being rude.", "Kaba olmanın hiçbir bahanesi yoktur."],
["Executive", "yönetici", "ig-ZEK-yə-tiv", "She is a senior company executive.", "Üst düzey bir şirket yöneticisidir."],
["Exercise", "egzersiz, alıştırma", "EK-ser-size", "Daily exercise keeps your body strong.", "Günlük egzersiz vücudunu güçlü tutar."],
["Exhibition", "sergi", "ek-sə-BISH-ən", "We visited a modern art exhibition.", "Modern sanat sergisini ziyaret ettik."],
["Exist", "var olmak", "ig-ZIST", "Does life exist on other planets?", "Başka gezegenlerde yaşam var mı?"],
["Existence", "varlık, varoluş", "ig-ZIS-təns", "Many people doubt the existence of ghosts.", "Birçok insan hayaletlerin varlığından şüphe eder."],
["Expand", "genişlemek, büyütmek", "ik-SPAND", "They plan to expand their business.", "İşlerini büyütmeyi planlıyorlar."],
["Expectation", "beklenti", "ek-spek-TAY-shən", "The film exceeded all expectations.", "Film tüm beklentileri aştı."],
["Expense", "masraf, gider", "ik-SPENS", "Travel is our biggest expense.", "Seyahat en büyük masrafımızdır."],
["Expensive", "pahalı", "ik-SPEN-siv", "That restaurant is too expensive.", "O restoran çok pahalı."],
["Experienced", "deneyimli", "ik-SPEER-ee-ənst", "We hired an experienced manager.", "Deneyimli bir yönetici işe aldık."],
["Experiment", "deney, deney yapmak", "ik-SPER-ə-mənt", "Scientists conducted a new experiment.", "Bilim insanları yeni bir deney yaptı."],
["Expert", "uzman", "EK-spurt", "She is an expert in cybersecurity.", "Siber güvenlik konusunda uzmandır."],
["Explanation", "açıklama", "ek-splə-NAY-shən", "Thank you for your clear explanation.", "Net açıklamanız için teşekkür ederim."],
["Explore", "keşfetmek, araştırmak", "ik-SPLOR", "We love exploring old neighborhoods.", "Eski mahalleleri keşfetmeyi severiz."],
["Explosion", "patlama", "ik-SPLOH-zhən", "Everyone heard a loud explosion.", "Herkes yüksek bir patlama sesi duydu."],
["Export", "ihracat, ihraç etmek", "EK-sport", "Türkiye exports fresh fruit to Europe.", "Türkiye Avrupa'ya taze meyve ihraç eder."],
["Expose", "maruz bırakmak, ortaya çıkarmak", "ik-SPOHZ", "Do not expose your skin to too much sun.", "Cildinizi çok fazla güneşe maruz bırakmayın."],
["Express", "ifade etmek", "ik-SPRES", "Art helps people express their feelings.", "Sanat insanların duygularını ifade etmesine yardımcı olur."],
["Expression", "ifade, deyim", "ik-SPRESH-ən", "That is a very common English expression.", "Bu çok yaygın bir İngilizce deyimdir."],
["Extend", "uzatmak, genişletmek", "ik-STEND", "Can we extend the deadline by two days?", "Son teslim tarihini iki gün uzatabilir miyiz?"],
["Extent", "boyut, derece, kapsam", "ik-STENT", "To some extent, I agree with you.", "Bir dereceye kadar sana katılıyorum."],
["External", "dış, harici", "ik-STUR-nəl", "Use an external drive for backups.", "Yedeklemeler için harici bir disk kullanın."],
["Extra", "ekstra, ilave", "EK-strə", "Do you need any extra blankets?", "Ekstra battaniyeye ihtiyacınız var mı?"],
["Extraordinary", "olağanüstü", "ik-STROR-də-ner-ee", "She has an extraordinary memory.", "Olağanüstü bir hafızası var."],
["Extreme", "aşırı, uç", "ik-STREEM", "Extreme heat can be dangerous.", "Aşırı sıcak tehlikeli olabilir."],
["Extremely", "son derece, aşırı", "ik-STREEM-lee", "This puzzle is extremely difficult.", "Bu bulmaca son derece zor."],
["Facility", "tesis, imkan", "fə-SIL-ə-tee", "The hotel has great sports facilities.", "Otelin harika spor tesisleri var."],
["Factor", "faktör, etken", "FAK-ter", "Price is an important factor for buyers.", "Fiyat alıcılar için önemli bir etkendir."],
["Factory", "fabrika", "FAK-tə-ree", "The factory produces electric batteries.", "Fabrika elektrikli bataryalar üretiyor."],
["Failure", "başarısızlık, arıza", "FAYL-yer", "Failure is a stepping stone to success.", "Başarısızlık başarıya giden bir basamaktır."],
["Fair", "adil, fuar", "fair", "The referee made a fair decision.", "Hakem adil bir karar verdi."],
["Fairly", "oldukça, adilce", "FAIR-lee", "The test was fairly easy.", "Test oldukça kolaydı."],
["Faith", "inanç, güven", "fayth", "I have complete faith in your abilities.", "Yeteneklerine tam güvenim var."],
["Familiar", "tanıdık, aşina", "fə-MIL-yer", "Her face looks very familiar to me.", "Yüzü bana çok tanıdık geliyor."],
["Fancy", "süslü, istemek", "FAN-see", "We went to a fancy restaurant.", "Şık bir restorana gittik."],
["Fantastic", "harika, fantastik", "fan-TAS-tik", "You did a fantastic job today!", "Bugün harika bir iş çıkardın!"],
["Fashion", "moda", "FASH-ən", "Fashion trends change every season.", "Moda trendleri her mevsim değişir."],
["Fasten", "bağlamak, tutturmak", "FAS-ən", "Please fasten your seatbelts.", "Lütfen emniyet kemerlerinizi bağlayın."],
["Fault", "hata, kusur", "fawlt", "It was not your fault.", "Senin hatan değildi."],
["Favor", "iyilik, destek", "FAY-ver", "Could you do me a small favor?", "Bana küçük bir iyilik yapabilir misin?"],
["Favorite", "favori, en sevilen", "FAY-ver-it", "Autumn is my favorite season.", "Sonbahar en sevdiğim mevsimdir."],
["Fear", "korku, korkmak", "feer", "He overcame his fear of flying.", "Uçma korkusunu yendi."],
["Feature", "özellik", "FEE-cher", "This phone has a great camera feature.", "Bu telefonun harika bir kamera özelliği var."],
["Federal", "federal", "FED-er-əl", "Federal laws apply across the country.", "Federal yasalar ülke genelinde geçerlidir."],
["Fee", "ücret, harç", "fee", "There is no registration fee.", "Kayıt ücreti yoktur."],
["Feedback", "geri bildirim", "FEED-bak", "Your feedback helps us improve.", "Geri bildirimleriniz gelişmemize yardımcı oluyor."],
["Feeling", "his, duygu", "FEE-ling", "I have a good feeling about today.", "Bugünle ilgili içimde iyi bir his var."],
["Fellow", "arkadaş, meslektaş", "FEL-oh", "She is respected by her fellow workers.", "İş arkadaşları tarafından saygı görür."],
["Female", "kadın, dişi", "FEE-mayl", "Half of the team members are female.", "Takım üyelerinin yarısı kadındır."],
["Fence", "çit", "fens", "They painted the wooden fence white.", "Ahşap çiti beyaza boyadılar."],
["Festival", "festival, şenlik", "FES-tə-vəl", "The music festival lasts three days.", "Müzik festivali üç gün sürüyor."],
["Fever", "ateş (hastalık)", "FEE-ver", "Drink plenty of water if you have a fever.", "Ateşin varsa bol su iç."],
["Fiction", "kurgu, roman", "FIK-shən", "I prefer science fiction novels.", "Bilim kurgu romanlarını tercih ederim."],
["Field", "alan, tarla, saha", "feeld", "She is a leader in her field.", "Kendi alanında bir liderdir."],
["Figure", "rakam, şekil, figür", "FIG-yer", "Look at the sales figures for June.", "Haziran ayı satış rakamlarına bakın."],
["File", "dosya", "file", "Save the file on your desktop.", "Dosyayı masaüstüne kaydet."],
["Fill", "doldurmak", "fil", "Please fill the glass with water.", "Lütfen bardağı suyla doldur."],
["Final", "son, final", "FY-nəl", "This is our final exam.", "Bu bizim final sınavımız."],
["Finally", "nihayet, sonunda", "FY-nə-lee", "We finally arrived at the hotel.", "Nihayet otele vardık."],
["Finance", "finans, maliye", "FY-nans", "He works in corporate finance.", "Kurumsal finans alanında çalışıyor."],
["Financial", "mali, finansal", "fy-NAN-shəl", "Plan your financial goals carefully.", "Mali hedeflerinizi dikkatlice planlayın."],
["Finding", "bulgu, sonuç", "FINE-ding", "The study published interesting findings.", "Araştırma ilginç bulgular yayınladı."],
["Firm", "firma, sert, kararlı", "furm", "She joined a law firm in London.", "Londra'da bir hukuk firmasına katıldı."],
["Flexible", "esnek", "FLEK-sə-bəl", "The company offers flexible working hours.", "Şirket esnek çalışma saatleri sunuyor."],
["Flight", "uçuş", "flite", "Our flight leaves at six in the morning.", "Uçuşumuz sabah altıda kalkıyor."],
["Float", "yüzmek (su yüzeyinde), süzülmek", "floht", "Wood floats on water.", "Tahta suyun üzerinde yüzer."],
["Flood", "sel, su baskını", "flud", "Heavy rain caused a major flood.", "Şiddetli yağmur büyük bir sele yol açtı."],
["Flour", "un", "flour", "We need flour to bake bread.", "Ekmek pişirmek için una ihtiyacımız var."],
["Flow", "akmak, akış", "floh", "The river flows into the sea.", "Nehir denize akar."],
["Focus", "odaklanmak, odak", "FOH-kəs", "Focus on one task at a time.", "Aynı anda tek bir göreve odaklan."],
["Fold", "katlamak", "fohld", "Fold your clothes neatly.", "Kıyafetlerini düzgünce katla."],
["Following", "takip eden, sonraki", "FOL-oh-ing", "We met the following day.", "Ertesi gün buluştuk."],
["Forbid", "yasaklamak", "fer-BID", "Parking is strictly forbidden here.", "Buraya park etmek kesinlikle yasaktır."],
["Force", "güç, zorlamak", "fors", "You cannot force someone to change.", "Birini değişmeye zorlayamazsın."],
["Forecast", "tahmin (hava/ekonomi)", "FOR-kast", "The weather forecast predicts rain.", "Hava tahmini yağmur öngörüyor."],
["Foreign", "yabancı", "FOR-in", "Learning a foreign language is rewarding.", "Yabancı bir dil öğrenmek ödüllendiricidir."],
["Forever", "sonsuza dek", "fer-EV-er", "Nothing lasts forever.", "Hiçbir şey sonsuza dek sürmez."],
["Formal", "resmi", "FOR-məl", "Wear formal clothes to the interview.", "Mülakata resmi kıyafetler giy."],
["Former", "önceki, eski", "FOR-mer", "She is a former Olympic athlete.", "Eski bir Olimpiyat sporcusudur."],
["Formula", "formül", "FOR-myə-lə", "There is no magic formula for success.", "Başarının sihirli bir formülü yoktur."],
["Fortune", "servet, şans", "FOR-chən", "He made a fortune in technology.", "Teknolojide büyük bir servet kazandı."],
["Forward", "ileri, ileriye doğru", "FOR-werd", "Take two steps forward.", "İki adım ileri at."],
["Found", "kurmak", "found", "They founded the company in 2015.", "Şirketi 2015 yılında kurdular."],
["Foundation", "temel, vakıf", "foun-DAY-shən", "Trust is the foundation of a good team.", "Güven iyi bir ekibin temelidir."],
["Freedom", "özgürlük", "FREE-dəm", "Freedom of speech is a basic right.", "İfade özgürlüğü temel bir haktır."],
["Freeze", "donmak, dondurmak", "freez", "Water freezes at zero degrees.", "Su sıfır derecede donar."],
["Frequency", "sıklık, frekans", "FREE-kwən-see", "Bus frequency increases during rush hour.", "Yoğun saatlerde otobüs sıklığı artar."],
["Frequent", "sık sık olan", "FREE-kwənt", "She is a frequent visitor to the library.", "Kütüphanenin sık bir ziyaretçisidir."],
["Frequently", "sık sık", "FREE-kwənt-lee", "We frequently walk along the river.", "Nehir boyunca sık sık yürürüz."],
["Fresh", "taze", "fresh", "I love the smell of fresh bread.", "Taze ekmek kokusunu çok severim."],
["Frighten", "korkutmak", "FRY-tən", "Loud thunder can frighten small pets.", "Yüksek gök gürültüsü küçük evcil hayvanları korkutabilir."],
["Fuel", "yakıt", "FYOO-əl", "Electric cars do not use fossil fuel.", "Elektrikli arabalar fosil yakıt kullanmaz."],
["Function", "işlev, fonksiyon", "FUNGK-shən", "What is the main function of this button?", "Bu düğmenin temel işlevi nedir?"],
["Fund", "fon, finanse etmek", "fund", "The grant will fund new research.", "Hibe yeni araştırmaları finanse edecek."],
["Fundamental", "temel, esas", "fun-də-MEN-təl", "Reading is a fundamental life skill.", "Okuma temel bir yaşam becerisidir."],
["Furniture", "mobilya", "FUR-ni-cher", "We bought new furniture for the office.", "Ofis için yeni mobilyalar aldık."],
["Furthermore", "ayrıca, dahası", "FUR-ther-mor", "Furthermore, the plan saves money.", "Dahası, bu plan para tasarrufu sağlıyor."],
["Gain", "kazanmak, elde etmek", "gayn", "You will gain valuable experience here.", "Burada değerli deneyimler kazanacaksın."],
["Gallery", "galeri", "GAL-ə-ree", "The photo gallery opens at ten.", "Fotoğraf galerisi saat onda açılıyor."],
["Gap", "boşluk, fark", "gap", "Mind the gap between the train and platform.", "Tren ile peron arasındaki boşluğa dikkat edin."],
["Garage", "garaj, tamirhane", "gə-RAHZH", "Park the car inside the garage.", "Arabayı garajın içine park et."],
["Garbage", "çöp", "GAR-bij", "Take out the garbage every evening.", "Her akşam çöpü dışarı çıkar."],
["Gather", "toplamak, toplanmak", "GATH-er", "Friends gathered around the campfire.", "Arkadaşlar kamp ateşinin etrafında toplandı."],
["General", "genel", "JEN-er-əl", "In general, the weather is mild here.", "Genel olarak burada hava ılımandır."],
["Generally", "genellikle", "JEN-er-ə-lee", "People generally prefer simple designs.", "İnsanlar genellikle sade tasarımları tercih eder."],
["Generate", "üretmek, oluşturmak", "JEN-ə-rayt", "Wind turbines generate clean electricity.", "Rüzgar türbinleri temiz elektrik üretir."],
["Generation", "nesil, kuşak", "jen-ə-RAY-shən", "Every generation faces new challenges.", "Her nesil yeni zorluklarla karşılaşır."],
["Generous", "cömert", "JEN-er-əs", "Thank you for your generous donation.", "Cömert bağışınız için teşekkür ederiz."],
["Gentle", "nazik, yumuşak", "JEN-təl", "Be gentle with the newborn puppy.", "Yeni doğan köpek yavrusuna nazik davran."],
["Genuine", "gerçek, samimi", "JEN-yoo-in", "She showed genuine interest in our work.", "Çalışmamıza samimi bir ilgi gösterdi."],
["Geography", "coğrafya", "jee-OG-rə-fee", "We studied European geography today.", "Bugün Avrupa coğrafyasını çalıştık."],
["Giant", "dev, devasa", "JY-ənt", "A giant tree stood in the park.", "Parkta devasa bir ağaç duruyordu."],
["Gift", "hediye, yetenek", "gift", "She received a thoughtful birthday gift.", "Düşünceli bir doğum günü hediyesi aldı."],
["Global", "küresel", "GLOH-bəl", "Climate change is a global issue.", "İklim değişikliği küresel bir sorundur."],
["Goal", "hedef, gol", "gohl", "Set realistic goals for yourself.", "Kendin için gerçekçi hedefler belirle."],
["Government", "hükümet, devlet", "GUV-ern-mənt", "The government announced a new policy.", "Hükümet yeni bir politika açıkladı."],
["Grab", "kapmak, yakalamak", "grab", "Let's grab a quick coffee before class.", "Dersten önce hızlıca bir kahve alalım."],
["Grade", "not, derece, sınıf", "grayd", "She got a high grade in math.", "Matematikten yüksek bir not aldı."],
["Gradually", "yavaş yavaş, kademeli olarak", "GRAJ-oo-ə-lee", "Your vocabulary will grow gradually.", "Kelime dağarcığın yavaş yavaş gelişecek."],
["Graduate", "mezun olmak, mezun", "GRAJ-oo-ayt", "He will graduate from college next June.", "Gelecek Haziran üniversiteden mezun olacak."],
["Grain", "tahıl, tane", "grayn", "Whole grains are very healthy.", "Tam tahıllar çok sağlıklıdır."],
["Grant", "hibe, vermek", "grant", "She won a research grant.", "Bir araştırma hibesi kazandı."],
["Grateful", "minnettar", "GRAYT-ful", "I am truly grateful for your support.", "Desteğiniz için gerçekten minnettarım."],
["Greet", "selamlamak, karşılamak", "greet", "She greeted us with a warm smile.", "Bizi sıcak bir gülümsemeyle karşıladı."],
["Grocery", "bakkal, market alışverişi", "GROH-sə-ree", "I need to buy some groceries today.", "Bugün biraz market alışverişi yapmam gerekiyor."],
["Growth", "büyüme, gelişme", "grohth", "Trees need sunlight for healthy growth.", "Ağaçların sağlıklı büyümesi için güneş ışığına ihtiyacı vardır."],
["Guarantee", "garanti, garanti etmek", "gar-ən-TEE", "The watch comes with a two-year guarantee.", "Saatin iki yıllık garantisi var."],
["Guard", "korumak, nöbetçi", "gard", "Security guards patrol the building.", "Güvenlik görevlileri binada devriye geziyor."],
["Guess", "tahmin etmek", "ges", "Can you guess how old he is?", "Kaç yaşında olduğunu tahmin edebilir misin?"],
["Guest", "misafir, konuk", "gest", "We are expecting dinner guests tonight.", "Bu gece akşam yemeğine misafir bekliyoruz."],
["Guide", "rehber, rehberlik etmek", "gide", "The tour guide spoke four languages.", "Tur rehberi dört dil konuşuyordu."],
["Guilty", "suçlu", "GIL-tee", "He felt guilty about forgetting her birthday.", "Doğum gününü unuttuğu için kendini suçlu hissetti."],
["Abandon", "terk etmek, vazgeçmek", "ə-BAN-dən", "They had to abandon the sinking ship.", "Batan gemiyi terk etmek zorunda kaldılar."],
["Abstract", "soyut, özet", "AB-strakt", "Truth and justice are abstract concepts.", "Doğruluk ve adalet soyut kavramlardır."],
["Abundant", "bol, bereketli", "ə-BUN-dənt", "The region has abundant natural resources.", "Bölge bol doğal kaynaklara sahiptir."],
["Accelerate", "hızlandırmak, hızlanmak", "ak-SEL-ə-rayt", "Technology continues to accelerate change.", "Teknoloji değişimi hızlandırmaya devam ediyor."],
["Accessible", "erişilebilir, ulaşılabilir", "ak-SES-ə-bəl", "The website is accessible on all devices.", "Web sitesi tüm cihazlardan erişilebilir."],
["Accommodate", "yerleştirmek, uyum sağlamak", "ə-KOM-ə-dayt", "The hotel can accommodate five hundred guests.", "Otel beş yüz misafiri ağırlayabilir."],
["Accompany", "eşlik etmek", "ə-KUM-pə-nee", "May I accompany you to the station?", "İstasyona kadar size eşlik edebilir miyim?"],
["Accomplish", "başarmak, tamamlamak", "ə-KOM-plish", "We accomplished all our goals on time.", "Tüm hedeflerimizi zamanında başardık."],
["Accumulate", "biriktirmek, birikmek", "ə-KYOO-myə-layt", "Snow accumulated overnight on the roads.", "Gece boyunca yollarda kar birikti."],
["Accurate", "doğru, kesin, hatasız", "AK-yer-it", "Make sure your measurements are accurate.", "Ölçümlerinizin doğru olduğundan emin olun."],
["Accuse", "suçlamak", "ə-KYOOZ", "Nobody can accuse her of being lazy.", "Kimse onu tembellikle suçlayamaz."],
["Acknowledge", "kabul etmek, onaylamak", "ak-NOL-ij", "He acknowledged that he made a mistake.", "Bir hata yaptığını kabul etti."],
["Acquire", "edinmek, kazanmak", "ə-KWIRE", "Children acquire languages naturally.", "Çocuklar dilleri doğal olarak edinir."],
["Adapt", "uyum sağlamak, uyarlamak", "ə-DAPT", "Animals adapt to their environment.", "Hayvanlar çevrelerine uyum sağlar."],
["Adequate", "yeterli, elverişli", "AD-i-kwət", "The room has adequate lighting for reading.", "Oda okumak için yeterli aydınlatmaya sahip."],
["Adjust", "ayarlamak, alışmak", "ə-JUST", "Adjust the mirror before driving.", "Sürmeden önce aynayı ayarla."],
["Administration", "yönetim, idare", "ad-min-i-STRAY-shən", "The hospital administration improved patient care.", "Hastane yönetimi hasta bakımını iyileştirdi."],
["Adopt", "benimsemek, evlat edinmek", "ə-DOPT", "The company adopted a new strategy.", "Şirket yeni bir strateji benimsedi."],
["Advance", "ilerlemek, gelişme", "ad-VANS", "Medical science continues to advance rapidly.", "Tıp bilimi hızla ilerlemeye devam ediyor."],
["Advocate", "savunmak, desteklemek", "AD-və-kayt", "She advocates for equal education opportunities.", "Eşit eğitim fırsatlarını savunuyor."],
["Affect", "etkilemek", "ə-FEKT", "Lack of sleep can affect your mood.", "Uykusuzluk ruh halinizi etkileyebilir."],
["Allocate", "tahsis etmek, ayırmak", "AL-ə-kayt", "We need to allocate funds for research.", "Araştırma için fon ayırmamız gerekiyor."],
["Alter", "değiştirmek", "AWL-ter", "We cannot alter the past.", "Geçmişi değiştiremeyiz."],
["Alternative", "alternatif, seçenek", "awl-TUR-nə-tiv", "Solar energy is a clean alternative.", "Güneş enerjisi temiz bir alternatiftir."],
["Ambiguous", "belirsiz, muğlak", "am-BIG-yoo-əs", "His answer was deliberately ambiguous.", "Cevabı kasıtlı olarak muğlaktı."],
["Ambition", "hırs, büyük hedef", "am-BISH-ən", "Her ambition is to run her own studio.", "Hedefi kendi stüdyosunu yönetmektir."],
["Amend", "düzeltmek, değiştirmek (yasa/metin)", "ə-MEND", "Parliament voted to amend the law.", "Parlamento yasayı değiştirmek için oy kullandı."],
["Analyze", "analiz etmek", "AN-ə-lize", "We must analyze the survey results carefully.", "Anket sonuçlarını dikkatlice analiz etmeliyiz."],
["Annual", "yıllık", "AN-yoo-əl", "The company holds an annual charity run.", "Şirket yıllık bir yardım koşusu düzenler."],
["Anticipate", "öngörmek, beklemek", "an-TIS-ə-payt", "We anticipate high demand this summer.", "Bu yaz yüksek talep bekliyoruz."],
["Apparent", "açık, görünür", "ə-PAIR-ənt", "It soon became apparent that we were lost.", "Kaybolduğumuz kısa sürede anlaşıldı."],
["Approach", "yaklaşmak, yaklaşım", "ə-PROHCH", "We need a fresh approach to this problem.", "Bu soruna taze bir yaklaşıma ihtiyacımız var."],
["Appropriate", "uygun, yerinde", "ə-PROH-pree-ət", "Wear appropriate shoes for hiking.", "Doğa yürüyüşü için uygun ayakkabılar giyin."],
["Approximate", "yaklaşık", "ə-PROK-sə-mit", "What is the approximate travel time?", "Yaklaşık seyahat süresi nedir?"],
["Arbitrary", "keyfi, rastgele", "AR-bi-trer-ee", "The decision seemed completely arbitrary.", "Karar tamamen keyfi görünüyordu."],
["Aspect", "yön, açı, bakış", "AS-pekt", "Safety is the most important aspect.", "Güvenlik en önemli yöndür."],
["Assemble", "bir araya getirmek, toplamak", "ə-SEM-bəl", "It took an hour to assemble the desk.", "Masayı monte etmek bir saat sürdü."],
["Assert", "ileri sürmek, iddia etmek", "ə-SURT", "She asserted her right to speak.", "Konuşma hakkını savundu."],
["Assess", "değerlendirmek, ölçmek", "ə-SES", "Exams assess what students have learned.", "Sınavlar öğrencilerin öğrendiklerini ölçer."],
["Assign", "atamak, görevlendirmek", "ə-SINE", "The teacher assigned a new reading task.", "Öğretmen yeni bir okuma görevi verdi."],
["Assist", "yardım etmek", "ə-SIST", "Nurses assist doctors during surgery.", "Hemşireler ameliyat sırasında doktorlara yardım eder."],
["Assume", "varsaymak", "ə-SOOM", "Never assume without checking the facts.", "Gerçekleri kontrol etmeden asla varsayımda bulunma."],
["Assure", "temin etmek, garanti vermek", "ə-SHOOR", "I assure you everything will be fine.", "Her şeyin yolunda olacağına sizi temin ederim."],
["Attach", "eklemek, iliştirmek", "ə-TACH", "Please attach your resume to the email.", "Lütfen özgeçmişinizi e-postaya ekleyin."],
["Attain", "ulaşmak, elde etmek", "ə-TAYN", "She attained the highest score in class.", "Sınıftaki en yüksek puana ulaştı."],
["Attribute", "nitelik, atfetmek", "ə-TRIB-yoot", "He attributes his success to hard work.", "Başarısını sıkı çalışmaya bağlıyor."],
["Authentic", "özgün, gerçek, otantik", "aw-THEN-tik", "The restaurant serves authentic local dishes.", "Restoran otantik yerel yemekler sunuyor."],
["Authority", "yetki, otorite", "ə-THOR-ə-tee", "Only managers have the authority to approve.", "Yalnızca yöneticilerin onaylama yetkisi vardır."],
["Automate", "otomatikleştirmek", "AW-tə-mayt", "Software can automate repetitive tasks.", "Yazılım tekrarlayan görevleri otomatikleştirebilir."],
["Beneficial", "faydalı, yararlı", "ben-ə-FISH-əl", "Regular walking is beneficial for the heart.", "Düzenli yürüyüş kalp için faydalıdır."],
["Bias", "önyargı, taraflılık", "BY-əs", "Good journalism avoids personal bias.", "İyi gazetecilik kişisel önyargıdan kaçınır."],
["Capable", "yetenekli, muktedir", "KAY-pə-bəl", "She is capable of handling complex tasks.", "Karmaşık görevlerin üstesinden gelebilir."],
["Capacity", "kapasite, sığa", "kə-PAS-ə-tee", "The stadium has a capacity of fifty thousand.", "Stadyumun elli bin kişilik kapasitesi var."],
["Cease", "durmak, sona ermek", "sees", "The rain finally ceased at midnight.", "Yağmur nihayet gece yarısı dindi."],
["Circumstance", "durum, koşul, şart", "SUR-kəm-stans", "Under no circumstances should you panic.", "Hiçbir koşulda paniğe kapılmamalısınız."],
["Clarify", "netleştirmek, açıklığa kavuşturmak", "KLAIR-ə-fy", "Could you clarify your last point?", "Son noktanızı netleştirebilir misiniz?"],
["Coherent", "tutarlı, mantıklı", "koh-HEER-ənt", "She presented a clear and coherent argument.", "Açık ve tutarlı bir argüman sundu."],
["Coincide", "çakışmak, aynı zamana denk gelmek", "koh-in-SIDE", "The festival coincides with a public holiday.", "Festival resmi bir tatille aynı zamana denk geliyor."],
["Collaborate", "iş birliği yapmak", "kə-LAB-ə-rayt", "Two universities collaborated on the study.", "İki üniversite çalışma üzerinde iş birliği yaptı."],
["Collapse", "çökmek, yıkılmak", "kə-LAPS", "The old bridge collapsed during the storm.", "Eski köprü fırtına sırasında çöktü."],
["Compel", "zorlamak, mecbur etmek", "kəm-PEL", "Bad weather compelled us to stay indoors.", "Kötü hava bizi içeride kalmaya mecbur etti."],
["Compensate", "telafi etmek, tazmin etmek", "KOM-pən-sayt", "Nothing can compensate for lost time.", "Hiçbir şey kaybedilen zamanı telafi edemez."],
["Compile", "derlemek, toplamak", "kəm-PILE", "We compiled a list of useful phrases.", "Faydalı ifadelerden oluşan bir liste derledik."],
["Complement", "tamamlamak, bütünlemek", "KOM-plə-mənt", "Her skills complement mine very well.", "Onun becerileri benimkileri çok iyi tamamlıyor."],
["Complex", "karmaşık", "kəm-PLEKS", "The human brain is an amazingly complex organ.", "İnsan beyni şaşırtıcı derecede karmaşık bir organdır."],
["Comply", "uymak, riayet etmek", "kəm-PLY", "All visitors must comply with safety rules.", "Tüm ziyaretçiler güvenlik kurallarına uymalıdır."],
["Comprehensive", "kapsamlı, etraflı", "kom-pri-HEN-siv", "The book offers a comprehensive guide.", "Kitap kapsamlı bir rehber sunuyor."],
["Comprise", "kapsamak, oluşmak", "kəm-PRIZE", "The course comprises ten practical modules.", "Kurs on pratik modülden oluşuyor."],
["Conceal", "gizlemek, saklamak", "kən-SEEL", "He tried to conceal his disappointment.", "Hayal kırıklığını gizlemeye çalıştı."],
["Conceive", "tasarlamak, kavramak", "kən-SEEV", "They conceived a brilliant marketing plan.", "Harika bir pazarlama planı tasarladılar."],
["Conclude", "sonuçlandırmak, bitirmek", "kən-KLOOD", "Let me conclude with a brief summary.", "Kısa bir özetle bitirmeme izin verin."],
["Concurrent", "eş zamanlı", "kən-KUR-ənt", "Two concurrent sessions are running today.", "Bugün iki eş zamanlı oturum yapılıyor."],
["Conduct", "yürütmek, yönetmek, davranış", "kən-DUKT", "They conducted a nationwide survey.", "Ülke çapında bir anket yürüttüler."],
["Confer", "danışmak, vermek (unvan/ödül)", "kən-FUR", "The committee conferred an honor on her.", "Komite ona bir onur ödülü verdi."],
["Confine", "sınırlamak, hapsetmek", "kən-FINE", "Please confine your remarks to the topic.", "Lütfen açıklamalarınızı konuyla sınırlı tutun."],
["Conflict", "çatışma, anlaşmazlık", "KON-flikt", "Open communication helps resolve conflict.", "Açık iletişim çatışmayı çözmeye yardımcı olur."],
["Conform", "uymak, ayak uydurmak", "kən-FORM", "Products must conform to quality standards.", "Ürünler kalite standartlarına uymalıdır."],
["Confront", "yüzleşmek, karşı karşıya gelmek", "kən-FRUNT", "We must confront our challenges bravely.", "Zorluklarımızla cesurca yüzleşmeliyiz."],
["Consensus", "fikir birliği, uzlaşma", "kən-SEN-səs", "The team finally reached a consensus.", "Ekip nihayet fikir birliğine vardı."],
["Consequence", "sonuç, netice", "KON-si-kwəns", "Every choice has a consequence.", "Her seçimin bir sonucu vardır."],
["Conserve", "korumak, tasarruf etmek", "kən-SURV", "We must conserve water during summer.", "Yaz boyunca su tasarrufu yapmalıyız."],
["Consistent", "tutarlı, istikrarlı", "kən-SIS-tənt", "Consistent practice leads to fluency.", "İstikrarlı pratik akıcılığa götürür."],
["Constitute", "oluşturmak, teşkil etmek", "KON-sti-toot", "Twelve months constitute a calendar year.", "On iki ay bir takvim yılını oluşturur."],
["Constrain", "kısıtlamak, sınırlamak", "kən-STRAYN", "Limited budget constrained our options.", "Sınırlı bütçe seçeneklerimizi kısıtladı."],
["Construct", "inşa etmek, kurmak", "kən-STRUKT", "They constructed a new library downtown.", "Şehir merkezine yeni bir kütüphane inşa ettiler."],
["Consult", "danışmak", "kən-SULT", "Consult a doctor if symptoms continue.", "Belirtiler devam ederse bir doktora danışın."],
["Consume", "tüketmek", "kən-SOOM", "LED bulbs consume very little energy.", "LED ampuller çok az enerji tüketir."],
["Contemporary", "çağdaş, modern", "kən-TEM-pə-rer-ee", "She loves contemporary architecture.", "Çağdaş mimariyi çok seviyor."],
["Contradict", "çelişmek, yalanlamak", "kon-trə-DIKT", "His actions contradict his words.", "Eylemleri sözleriyle çelişiyor."],
["Contrary", "zıt, aksine", "KON-trer-ee", "Contrary to popular belief, bats are not blind.", "Yaygın inanışın aksine yarasalar kör değildir."],
["Contrast", "zıtlık, karşılaştırmak", "KON-trast", "The white snow contrasted with the dark sky.", "Beyaz kar karanlık gökyüzüyle tezat oluşturuyordu."],
["Contribute", "katkıda bulunmak", "kən-TRIB-yoot", "Everyone contributed ideas to the meeting.", "Herkes toplantıya fikirleriyle katkıda bulundu."],
["Controversial", "tartışmalı", "kon-trə-VUR-shəl", "The new rule sparked a controversial debate.", "Yeni kural tartışmalı bir münazara başlattı."],
["Convention", "gelenek, kongre, sözleşme", "kən-VEN-shən", "The medical convention attracts global experts.", "Tıp kongresi küresel uzmanları çekiyor."],
["Conventional", "geleneksel, alışılmış", "kən-VEN-shə-nəl", "They prefer conventional teaching methods.", "Geleneksel öğretim yöntemlerini tercih ediyorlar."],
["Convert", "dönüştürmek", "kən-VURT", "We converted the attic into a study room.", "Çatı katını çalışma odasına dönüştürdük."],
["Convey", "iletmek, aktarmak", "kən-VAY", "Words cannot convey how thankful I am.", "Kelimeler ne kadar minnettar olduğumu anlatamaz."],
["Cooperate", "iş birliği yapmak", "koh-OP-ə-rayt", "Neighbors cooperated to clean the park.", "Komşular parkı temizlemek için iş birliği yaptı."],
["Coordinate", "koordine etmek, düzenlemek", "koh-OR-də-nayt", "She coordinates international events.", "Uluslararası etkinlikleri koordine ediyor."],
["Core", "çekirdek, öz, temel", "kor", "Honesty is at the core of our values.", "Dürüstlük değerlerimizin özünde yer alır."],
["Corporate", "kurumsal", "KOR-pər-it", "Corporate culture shapes employee morale.", "Kurumsal kültür çalışan moralini şekillendirir."],
["Correspond", "yazışmak, karşılık gelmek", "kor-i-SPOND", "The numbers correspond to page titles.", "Rakamlar sayfa başlıklarına karşılık geliyor."],
["Crucial", "çok önemli, kritik", "KROO-shəl", "Sleep is crucial for memory consolidation.", "Uyku hafızanın pekişmesi için çok önemlidir."],
["Cultivate", "yetiştirmek, geliştirmek", "KUL-tə-vayt", "Reading cultivates empathy and imagination.", "Okumak empati ve hayal gücünü geliştirir."],
["Cumulative", "birikimli, kümülatif", "KYOO-myə-lə-tiv", "Small daily efforts have a cumulative effect.", "Küçük günlük çabaların birikimli bir etkisi vardır."],
["Decline", "reddetmek, azalmak, düşüş", "di-KLINE", "He politely declined the invitation.", "Daveti nazikçe reddetti."],
["Dedicate", "adamak", "DED-i-kayt", "She dedicated her life to scientific research.", "Hayatını bilimsel araştırmalara adadı."],
["Deduce", "sonuç çıkarmak", "di-DOOS", "From the clues, we deduced the truth.", "İpuçlarından gerçeği çıkardık."],
["Deficient", "eksik, yetersiz", "di-FISH-ənt", "A diet deficient in iron causes fatigue.", "Demir açısından yetersiz bir diyet yorgunluğa yol açar."],
["Deliberate", "kasıtlı, planlı", "di-LIB-er-it", "It was a deliberate choice to wait.", "Beklemek kasıtlı bir seçimdi."],
["Depict", "tasvir etmek, betimlemek", "di-PIKT", "The painting depicts a quiet winter village.", "Tablo sessiz bir kış köyünü tasvir ediyor."],
["Derive", "türemek, elde etmek", "di-RIVE", "Many English words derive from Latin.", "Birçok İngilizce kelime Latinceden türemiştir."],
["Deteriorate", "kötüleşmek, bozulmak", "di-TEER-ee-ə-rayt", "Air quality can deteriorate in heavy traffic.", "Yoğun trafikte hava kalitesi bozulabilir."],
["Devise", "tasarlamak, icat etmek", "di-VIZE", "They devised a clever way to save fuel.", "Yakıt tasarrufu için akıllıca bir yol tasarladılar."],
["Diminish", "azalmak, eksiltmek", "di-MIN-ish", "Nothing can diminish her achievements.", "Hiçbir şey onun başarılarını küçültemez."],
["Discrete", "ayrı, birbirinden bağımsız", "di-SKREET", "The project has four discrete phases.", "Projenin birbirinden bağımsız dört aşaması var."],
["Discriminate", "ayırt etmek, ayrımcılık yapmak", "di-SKRIM-ə-nayt", "Laws forbid employers to discriminate.", "Yasalar işverenlerin ayrımcılık yapmasını yasaklar."],
["Displace", "yerinden etmek", "dis-PLAYS", "Modern cars displaced horse carriages.", "Modern arabalar at arabalarının yerini aldı."],
["Dispose", "elden çıkarmak, atmak", "di-SPOHZ", "Please dispose of batteries safely.", "Lütfen pilleri güvenli bir şekilde atın."],
["Distinct", "belirgin, farklı", "di-STINGKT", "Each region has a distinct accent.", "Her bölgenin belirgin bir aksanı vardır."],
["Distort", "çarpıtmak, bozmak", "di-STORT", "Loud volume can distort the audio.", "Yüksek ses seviyesi sesi bozabilir."],
["Diverse", "çeşitli, farklı", "di-VURS", "London has a culturally diverse population.", "Londra kültürel açıdan çeşitli bir nüfusa sahiptir."],
["Domain", "alan, saha, etki alanı", "doh-MAYN", "Artificial intelligence is a fast-growing domain.", "Yapay zeka hızla büyüyen bir alandır."],
["Dominate", "hakim olmak, hükmetmek", "DOM-ə-nayt", "One team dominated the entire match.", "Tek bir takım tüm maça hakim oldu."],
["Drastic", "şiddetli, köklü, sert", "DRAS-tik", "The company took drastic cost-cutting measures.", "Şirket sert maliyet düşürme önlemleri aldı."],
["Duration", "süre, müddet", "dyoo-RAY-shən", "Keep your phone silent for the duration of the flight.", "Uçuş süresince telefonunuzu sessizde tutun."],
["Dynamic", "dinamik, hareketli", "dy-NAM-ik", "She thrives in a dynamic work environment.", "Dinamik bir çalışma ortamında başarılı olur."],
["Elaborate", "ayrıntılı, detaylandırmak", "i-LAB-er-it", "Could you elaborate on your proposal?", "Teklifinizi biraz detaylandırabilir misiniz?"],
["Eliminate", "ortadan kaldırmak, elemek", "i-LIM-ə-nayt", "Good habits help eliminate daily stress.", "İyi alışkanlıklar günlük stresi ortadan kaldırmaya yardımcı olur."],
["Emerge", "ortaya çıkmak, belirmek", "i-MURJ", "New opportunities emerge every year.", "Her yıl yeni fırsatlar ortaya çıkıyor."],
["Emphasize", "vurgulamak", "EM-fə-size", "Teachers emphasize the value of daily reading.", "Öğretmenler günlük okumanın değerini vurgular."],
["Empirical", "deneysel, gözleme dayalı", "em-PIR-i-kəl", "The theory is supported by empirical data.", "Teori deneysel verilerle desteklenmektedir."],
["Encompass", "kapsamak, kuşatmak", "en-KUM-pəs", "The study encompasses five European countries.", "Çalışma beş Avrupa ülkesini kapsamaktadır."],
["Enhance", "artırmak, geliştirmek", "en-HANS", "Good lighting enhances the room's atmosphere.", "İyi aydınlatma odanın atmosferini geliştirir."],
["Enlighten", "aydınlatmak, bilgilendirmek", "en-LITE-ən", "Thank you for enlightening us on this issue.", "Bu konuda bizi aydınlattığınız için teşekkürler."],
["Enquiry", "soruşturma, bilgi talebi", "in-KWIRE-ee", "We received an enquiry from a new client.", "Yeni bir müşteriden bilgi talebi aldık."],
["Entail", "gerektirmek, yol açmak", "en-TAYL", "Leadership entails great responsibility.", "Liderlik büyük sorumluluk gerektirir."],
["Entity", "varlık, kuruluş", "EN-tə-tee", "The museum operates as an independent entity.", "Müze bağımsız bir kuruluş olarak faaliyet gösterir."],
["Equilibrium", "denge", "ee-kwə-LIB-ree-əm", "Exercise helps maintain mental equilibrium.", "Egzersiz zihinsel dengeyi korumaya yardımcı olur."],
["Equivalent", "eşdeğer, karşılık", "i-KWIV-ə-lənt", "One mile is equivalent to 1.6 kilometers.", "Bir mil 1,6 kilometreye eşdeğerdir."],
["Erode", "aşındırmak, yıpratmak", "i-ROHD", "Wind and rain slowly erode rocks.", "Rüzgar ve yağmur kayaları yavaşça aşındırır."],
["Aberration", "sapma, anormallik", "ab-ə-RAY-shən", "The warm winter was a weather aberration.", "Ilık geçen kış bir hava anomalisiydi."],
["Abstain", "kaçınmak, çekimser kalmak", "ab-STAYN", "Three members chose to abstain from voting.", "Üç üye oylamada çekimser kalmayı seçti."],
["Acquiesce", "razı olmak, boyun eğmek", "ak-wee-ES", "They reluctantly acquiesced to the new terms.", "Yeni şartlara isteksizce razı oldular."],
["Acumen", "keskin zeka, kavrayış", "AK-yoo-mən", "Her business acumen saved the company.", "İş zekası şirketi kurtardı."],
["Adversity", "zorluk, talihsizlik, sıkıntı", "ad-VUR-sə-tee", "True character shines in times of adversity.", "Gerçek karakter zorluk zamanlarında parlar."],
["Aesthetic", "estetik, sanatsal", "es-THET-ik", "The building has a clean, minimalist aesthetic.", "Bina sade, minimalist bir estetiğe sahip."],
["Alleviate", "hafifletmek, dindirmek", "ə-LEE-vee-ayt", "Warm tea can alleviate a sore throat.", "Sıcak çay boğaz ağrısını hafifletebilir."],
["Altruism", "diğerkamlık, özgecilik", "AL-troo-iz-əm", "Volunteering is an act of pure altruism.", "Gönüllülük saf bir özgecilik eylemidir."],
["Ameliorate", "iyileştirmek, düzeltmek", "ə-MEEL-yə-rayt", "New policies aim to ameliorate living conditions.", "Yeni politikalar yaşam koşullarını iyileştirmeyi amaçlıyor."],
["Amiable", "cana yakın, sevimli", "AY-mee-ə-bəl", "Our new neighbor is remarkably amiable.", "Yeni komşumuz son derece cana yakın."],
["Anachronism", "çağ dışılık, tarih yanılgısı", "ə-NAK-rə-niz-əm", "A typewriter feels like an anachronism today.", "Daktilo bugün çağ dışı bir eşya gibi hissettiriyor."],
["Analogous", "benzer, paralel", "ə-NAL-ə-gəs", "The human heart is analogous to a pump.", "İnsan kalbi bir pompaya benzer."],
["Animosity", "düşmanlık, husumet", "an-ə-MOS-ə-tee", "There was no animosity between the rivals.", "Rakipler arasında hiçbir düşmanlık yoktu."],
["Anomaly", "aykırılık, anormallik", "ə-NOM-ə-lee", "Scientists investigated the data anomaly.", "Bilim insanları verideki anormalliği araştırdı."],
["Antithesis", "karşıtlık, zıtlık", "an-TITH-ə-sis", "Chaos is the antithesis of order.", "Kaos düzenin tam karşıtıdır."],
["Apathy", "ilgisizlik, kayıtsızlık", "AP-ə-thee", "Voter apathy remains a serious concern.", "Seçmen ilgisizliği ciddi bir endişe olmaya devam ediyor."],
["Appease", "yatıştırmak, gönlünü almak", "ə-PEEZ", "They offered a refund to appease the customer.", "Müşteriyi yatıştırmak için para iadesi teklif ettiler."],
["Arbitrate", "hakemlik yapmak", "AR-bi-trayt", "An independent judge will arbitrate the dispute.", "Anlaşmazlıkta bağımsız bir yargıç hakemlik yapacak."],
["Arcane", "gizemli, az bilinen", "ar-KAYN", "Legal documents are often full of arcane terms.", "Hukuki belgeler genellikle az bilinen terimlerle doludur."],
["Arduous", "çetin, zahmetli, yorucu", "AR-joo-əs", "Climbing the peak was an arduous journey.", "Zirveye tırmanmak çetin bir yolculuktu."],
["Articulate", "akıcı ve açık konuşan", "ar-TIK-yə-lit", "She is an articulate and persuasive speaker.", "Akıcı ve ikna edici bir konuşmacıdır."],
["Ascertain", "kesin olarak tespit etmek", "as-er-TAYN", "We must ascertain the cause of the delay.", "Gecikmenin nedenini kesin olarak tespit etmeliyiz."],
["Assiduous", "gayretli, sebatkar", "ə-SIJ-oo-əs", "Assiduous preparation leads to mastery.", "Sebatkar hazırlık ustalığa götürür."],
["Audacious", "cüretkar, gözü pek", "aw-DAY-shəs", "Launching a startup requires an audacious spirit.", "Bir girişim başlatmak gözü pek bir ruh gerektirir."],
["Augment", "artırmak, çoğaltmak", "awg-MENT", "She took a night course to augment her skills.", "Becerilerini artırmak için gece kursuna katıldı."],
["Auspicious", "uğurlu, hayırlı, elverişli", "aw-SPISH-əs", "Sunny skies made an auspicious start to the trip.", "Güneşli gökyüzü geziye elverişli bir başlangıç yaptı."],
["Austere", "sade, gösterişsiz, sert", "aw-STEER", "The monk lived in an austere stone room.", "Keşiş gösterişsiz taş bir odada yaşıyordu."],
["Avarice", "açgözlülük, tamah", "AV-er-is", "Avarice often clouds sound judgment.", "Açgözlülük çoğu zaman sağlıklı muhakemeyi gölgeler."],
["Benevolent", "iyiliksever, hayırsever", "bə-NEV-ə-lənt", "A benevolent donor funded the new library.", "Hayırsever bir bağışçı yeni kütüphaneyi finanse etti."],
["Benign", "iyi huylu, zararsız", "bi-NINE", "Fortunately, the test showed the tumor was benign.", "Neyse ki test tümörün iyi huylu olduğunu gösterdi."],
["Brevity", "kısalık, özlülük", "BREV-ə-tee", "Brevity is the soul of good writing.", "Özlülük iyi yazının ruhudur."],
["Cacophony", "kakofoni, ses uyumsuzluğu", "kə-KOF-ə-nee", "A cacophony of car horns filled the street.", "Araba kornalarının kakofonisi sokağı doldurdu."],
["Candor", "açıksözlülük, içtenlik", "KAN-der", "I appreciate your honesty and candor.", "Dürüstlüğünüzü ve açıksözlülüğünüzü takdir ediyorum."],
["Capricious", "maymun iştahlı, değişken", "kə-PRISH-əs", "Mountain weather is notoriously capricious.", "Dağ havası değişkenliğiyle meşhurdur."],
["Catalyst", "katalizör, hızlandırıcı etken", "KAT-ə-list", "Curiosity is the catalyst for discovery.", "Merak keşfin katalizörüdür."],
["Catharsis", "arınma, duygusal boşalma", "kə-THAR-sis", "Writing poetry gave him emotional catharsis.", "Şiir yazmak ona duygusal bir arınma sağladı."],
["Censure", "kınamak, eleştiri", "SEN-sher", "The board issued a formal censure.", "Yönetim kurulu resmi bir kınama yayınladı."],
["Circumspect", "tedbirli, ihtiyatlı", "SUR-kəm-spekt", "Be circumspect when sharing personal data.", "Kişisel verileri paylaşırken ihtiyatlı olun."],
["Clandestine", "gizli, el altından yapılan", "klan-DES-tin", "They held a clandestine meeting at dawn.", "Şafak vakti gizli bir toplantı yaptılar."],
["Clemency", "merhamet, bağışlama", "KLEM-ən-see", "The prisoner appealed for clemency.", "Mahkum bağışlanma talebinde bulundu."],
["Coalesce", "birleşmek, kaynaşmak", "koh-ə-LES", "Different ideas coalesced into a unified plan.", "Farklı fikirler tek bir planda birleşti."],
["Cogent", "ikna edici, güçlü, tutarlı", "KOH-jənt", "She presented a cogent case for reform.", "Reform için ikna edici bir gerekçe sundu."],
["Commensurate", "orantılı, denk", "kə-MEN-sər-it", "Salary will be commensurate with experience.", "Maaş deneyimle orantılı olacaktır."],
["Complacent", "halinden aşırı memnun, kayıtsız", "kəm-PLAY-sənt", "Success should never make us complacent.", "Başarı bizi asla rehavete sürüklememelidir."],
["Concede", "kabullenmek, teslim etmek", "kən-SEED", "He conceded that his opponent played better.", "Rakibinin daha iyi oynadığını kabullendi."],
["Conciliatory", "uzlaştırıcı, yatıştırıcı", "kən-SIL-ee-ə-tor-ee", "She spoke in a calm, conciliatory tone.", "Sakin ve uzlaştırıcı bir tonda konuştu."],
["Concur", "hemfikir olmak, katılmak", "kən-KUR", "All experts concur on the importance of sleep.", "Tüm uzmanlar uykunun önemi konusunda hemfikirdir."],
["Condone", "göz yummak, hoş görmek", "kən-DOHN", "We cannot condone dishonest behavior.", "Dürüst olmayan davranışlara göz yumamayız."],
["Confluence", "birleşme noktası, kavşak", "KON-floo-əns", "The city sits at the confluence of two rivers.", "Şehir iki nehrin birleşme noktasında yer alır."],
["Conjecture", "tahmin, varsayım", "kən-JEK-cher", "Without evidence, that is pure conjecture.", "Kanıt olmadan bu sadece tahmindir."],
["Conscientious", "vicdanlı, titiz, özenli", "kon-shee-EN-shəs", "She is a conscientious and reliable researcher.", "Titiz ve güvenilir bir araştırmacıdır."],
["Consternation", "şaşkınlık ve dehşet", "kon-ster-NAY-shən", "The sudden announcement caused consternation.", "Ani duyuru büyük şaşkınlık yarattı."],
["Contemplate", "derin düşünmek, tasarlamak", "KON-təm-playt", "He sat quietly to contemplate his future.", "Geleceğini derinlemesine düşünmek için sessizce oturdu."],
["Contempt", "küçümseme, hor görme", "kən-TEMPT", "She looked at the unfair rule with contempt.", "Adaletsiz kurala küçümsemeyle baktı."],
["Contentious", "tartışmalı, çekişmeli", "kən-TEN-shəs", "Tax reform remains a contentious issue.", "Vergi reformu tartışmalı bir konu olmaya devam ediyor."],
["Conundrum", "bilmece, çıkılmaz sorun", "kə-NUN-drəm", "Balancing speed and quality is a classic conundrum.", "Hız ile kaliteyi dengelemek klasik bir ikilemdir."],
["Copious", "bol, çok miktarda", "KOH-pee-əs", "She took copious notes during the lecture.", "Ders sırasında bolca not aldı."],
["Corroborate", "doğrulamak, teyit etmek", "kə-ROB-ə-rayt", "Two witnesses corroborated his account.", "İki tanık onun anlattıklarını doğruladı."],
["Credulous", "saf, çabuk inanan", "KREJ-ə-ləs", "Credulous readers fall for fake headlines.", "Çabuk inanan okuyucular sahte başlıklara kanar."],
["Cryptic", "gizemli, şifreli", "KRIP-tik", "He left a cryptic message on the desk.", "Masanın üzerinde şifreli bir mesaj bıraktı."],
["Culpable", "suçlu, kabahatli", "KUL-pə-bəl", "The investigation found the contractor culpable.", "Soruşturma müteahhidi kusurlu buldu."],
["Cursory", "üstünkörü, baştan savma", "KUR-sə-ree", "A cursory glance showed several typos.", "Üstünkörü bir bakış bile birkaç yazım hatasını gösterdi."],
["Dearth", "kıtlık, azlık, eksiklik", "durth", "There is a dearth of affordable housing.", "Uygun fiyatlı konut sıkıntısı var."],
["Debilitate", "güçten düşürmek, zayıflatmak", "di-BIL-ə-tayt", "Chronic stress can debilitate the immune system.", "Kronik stres bağışıklık sistemini zayıflatabilir."],
["Decorum", "görgü, nezaket, edep", "di-KOR-əm", "Guests behaved with great decorum.", "Misafirler büyük bir nezaketle davrandı."],
["Deference", "saygı, hürmet", "DEF-er-əns", "He bowed slightly in deference to his teacher.", "Öğretmenine saygı gereği hafifçe eğildi."],
["Deleterious", "zararlı, tahrip edici", "del-i-TEER-ee-əs", "Pollution has deleterious effects on marine life.", "Kirliliğin deniz yaşamı üzerinde zararlı etkileri vardır."],
["Delineate", "çizmek, sınırlarını belirlemek", "di-LIN-ee-ayt", "The contract clearly delineates each role.", "Sözleşme her rolü açıkça tanımlar."],
["Demagogue", "halk avcısı, demagog", "DEM-ə-gog", "History warns against the rise of demagogues.", "Tarih demagogların yükselişine karşı uyarır."],
["Denigrate", "kötülemek, karalamak", "DEN-i-grayt", "Never denigrate a colleague's honest effort.", "Bir meslektaşınızın dürüst çabasını asla kötülemeyin."],
["Deplore", "kınamak, esefle karşılamak", "di-PLOR", "Educators deplore the lack of reading habits.", "Eğitimciler okuma alışkanlığı eksikliğini esefle karşılıyor."],
["Deride", "alay etmek, küçümsemek", "di-RIDE", "Critics initially derided the bold invention.", "Eleştirmenler başlangıçta bu cesur icatla alay etti."],
["Despondent", "umutsuz, karamsar", "di-SPON-dənt", "Do not feel despondent after one setback.", "Tek bir aksilikten sonra umutsuzluğa kapılma."],
["Destitute", "yoksul, muhtaç", "DES-ti-toot", "The charity supports destitute families.", "Hayır kurumu yoksul ailelere destek oluyor."],
["Desultory", "gelişigüzel, kopuk, dağınık", "DES-əl-tor-ee", "They had a brief, desultory conversation.", "Kısa ve kopuk bir sohbet ettiler."],
["Dichotomy", "ikilik, ikiye bölünme", "dy-KOT-ə-mee", "There is a sharp dichotomy between theory and practice.", "Teori ile pratik arasında keskin bir ayrım vardır."],
["Didactic", "öğretici, eğitici", "dy-DAK-tik", "Fables often carry a clear didactic message.", "Fabllar genellikle açık bir öğretici mesaj taşır."],
["Diffident", "çekingen, özgüvensiz", "DIF-i-dənt", "He was too diffident to ask a question.", "Soru soramayacak kadar çekingendi."],
["Digress", "konudan sapmak", "dy-GRES", "Let me digress for a moment to share a story.", "Bir hikaye paylaşmak için bir anlığına konudan sapayım."],
["Diligent", "çalışkan, özenli", "DIL-i-jənt", "Diligent students review their notes weekly.", "Çalışkan öğrenciler notlarını haftalık gözden geçirir."],
["Discern", "ayırt etmek, fark etmek", "di-SURN", "It is hard to discern truth from rumor.", "Gerçeği söylentiden ayırt etmek zordur."],
["Discrepancy", "tutarsızlık, uyuşmazlık", "di-SKREP-ən-see", "There was a discrepancy between the two reports.", "İki rapor arasında bir tutarsızlık vardı."],
["Disdain", "küçümseme, hor görme", "dis-DAYN", "She treated the rumor with quiet disdain.", "Söylentiyi sessiz bir küçümsemeyle karşıladı."],
["Disparate", "tamamen farklı, benzemez", "DIS-pər-it", "The book unites disparate historical threads.", "Kitap birbirinden tamamen farklı tarihsel konuları birleştiriyor."],
["Disseminate", "yaymak, dağıtmak", "di-SEM-ə-nayt", "Libraries disseminate knowledge to everyone.", "Kütüphaneler bilgiyi herkese yayar."],
["Dissonance", "uyumsuzluk, ahenksizlik", "DIS-ə-nəns", "Cognitive dissonance arises when beliefs clash.", "İnançlar çatıştığında bilişsel uyumsuzluk ortaya çıkar."],
["Dogmatic", "dogmatik, bağnaz", "dawg-MAT-ik", "Science rejects dogmatic thinking.", "Bilim dogmatik düşünceyi reddeder."],
["Dubious", "şüpheli, kuşkulu", "DOO-bee-əs", "I am dubious about get-rich-quick schemes.", "Hızlı zengin olma planları konusunda şüpheliyim."],
["Eclectic", "seçmeci, çok yönlü", "i-KLEK-tik", "She has an eclectic taste in music.", "Müzikte çok yönlü bir zevki var."],
["Efficacy", "etkililik, tesir", "EF-i-kə-see", "Trials confirmed the vaccine's efficacy.", "Denemeler aşının etkililiğini doğruladı."],
["Egregious", "korkunç, fahiş, göze batan", "i-GREE-jəs", "That was an egregious error in judgment.", "Bu korkunç bir muhakeme hatasıydı."],
["Elucidate", "açıklamak, aydınlatmak", "i-LOO-si-dayt", "Examples help elucidate complex theories.", "Örnekler karmaşık teorileri aydınlatmaya yardımcı olur."],
["Elusive", "ele geçmez, anlaşılması zor", "i-LOO-siv", "A peaceful night's sleep remained elusive.", "Huzurlu bir gece uykusu bir türlü mümkün olmadı."],
["Emulate", "öykünmek, taklit etmek", "EM-yə-layt", "Young athletes try to emulate their heroes.", "Genç sporcular kahramanlarını örnek almaya çalışır."],
["Enervate", "güçten düşürmek, yormak", "EN-er-vayt", "Extreme humidity can enervate anyone.", "Aşırı nem herkesi güçten düşürebilir."],
["Enigma", "bilmece, muamma", "i-NIG-mə", "The ancient monument remains an enigma.", "Antik anıt hâlâ bir muamma olarak kalıyor."],
["Ephemeral", "kısa ömürlü, geçici", "i-FEM-er-əl", "Fame on social media is often ephemeral.", "Sosyal medyadaki şöhret genellikle geçicidir."],
["Equanimity", "soğukkanlılık, sükunet", "ee-kwə-NIM-ə-tee", "She faced the crisis with remarkable equanimity.", "Krizi olağanüstü bir soğukkanlılıkla karşıladı."],
["Equivocal", "iki anlamlı, belirsiz", "i-KWIV-ə-kəl", "Politicians often give equivocal answers.", "Siyasetçiler sık sık iki anlamlı cevaplar verir."],
["Erudite", "bilgili, kültürlü, alim", "ER-yoo-dite", "The professor gave an erudite lecture.", "Profesör son derece bilgili bir ders verdi."],
["Esoteric", "gizli, yalnızca uzmanların anladığı", "es-ə-TER-ik", "Quantum physics seems esoteric to beginners.", "Kuantum fiziği yeni başlayanlara anlaşılması güç görünür."],
["Euphemism", "örtmece, güzel adlandırma", "YOO-fə-miz-əm", "'Let go' is a common euphemism for 'fired'.", "'Yolları ayırmak', 'kovulmak' için yaygın bir örtmecedir."],
["Evanescent", "uçucu, çabuk kaybolan", "ev-ə-NES-ənt", "Morning mist is brief and evanescent.", "Sabah sisi kısa süreli ve çabuk kaybolandır."],
["Exacerbate", "kötüleştirmek, şiddetlendirmek", "ig-ZAS-er-bayt", "Ignoring a problem will only exacerbate it.", "Bir sorunu görmezden gelmek onu yalnızca kötüleştirir."],
["Exonerate", "aklamak, temize çıkarmak", "ig-ZON-ə-rayt", "New evidence completely exonerated him.", "Yeni kanıtlar onu tamamen akladı."],
["Expedient", "uygun, çıkarına uygun, pratik", "ik-SPEE-dee-ənt", "Taking the train was the most expedient option.", "Trene binmek en pratik seçenekti."],
["Fastidious", "titiz, müşkülpesent", "fa-STID-ee-əs", "He is fastidious about keeping his desk tidy.", "Masasını düzenli tutma konusunda çok titizdir."],
["Fatuous", "aptalca, budalaca", "FACH-oo-əs", "That was a fatuous remark during a serious meeting.", "Ciddi bir toplantıda bu budalaca bir sözdü."],
["Fecund", "verimli, doğurgan", "FEE-kənd", "The valley has remarkably fecund soil.", "Vadi son derece verimli topraklara sahiptir."],
["Felicitous", "yerinde, uygun, mutlu", "fə-LIS-i-təs", "She chose a felicitous phrase to end the speech.", "Konuşmayı bitirmek için çok yerinde bir ifade seçti."],
["Fervor", "coşku, hararet, tutku", "FUR-ver", "Fans cheered with incredible fervor.", "Taraftarlar inanılmaz bir coşkuyla tezahürat yaptı."],
["Flagrant", "apaçık, göze batan (kötü)", "FLAY-grənt", "That was a flagrant violation of the rules.", "Bu kuralların apaçık bir ihlaliydi."],
["Forbearance", "sabır, hoşgörü, tahammül", "for-BAIR-əns", "Teaching requires patience and forbearance.", "Öğretmenlik sabır ve hoşgörü gerektirir."],
["Fortuitous", "tesadüfi, şans eseri", "for-TOO-i-təs", "Meeting my mentor at the airport was fortuitous.", "Havaalanında akıl hocamla karşılaşmam şans eseriydi."],
["Fractious", "huysuz, hırçın, geçimsiz", "FRAK-shəs", "Tired children often become fractious.", "Yorgun çocuklar genellikle huysuzlaşır."],
["Garrulous", "geveze, çok konuşan", "GAR-ə-ləs", "Our garrulous host told stories all night.", "Geveze ev sahibimiz bütün gece hikayeler anlattı."],
["Gregarious", "sosyal, arkadaş canlısı", "gri-GAIR-ee-əs", "Dolphins are highly gregarious creatures.", "Yunuslar son derece sosyal canlılardır."],
["Hackneyed", "basmakalıp, klişeleşmiş", "HAK-need", "Avoid hackneyed phrases in your essay.", "Denemenizde basmakalıp ifadelerden kaçının."],
["Harbinger", "haberci, müjdeci, alamet", "HAR-bin-jer", "Robins are often seen as harbingers of spring.", "Kızılgerdanlar genellikle baharın habercisi olarak görülür."],
["Hegemony", "hegemonya, üstünlük", "hi-JEM-ə-nee", "No single company should hold total hegemony.", "Hiçbir şirket mutlak hegemonyaya sahip olmamalıdır."],
["Iconoclast", "gelenek yıkan, tabuları yıkan", "eye-KON-ə-klast", "The artist was a true iconoclast of his era.", "Sanatçı çağının gerçek bir tabu yıkıcısıydı."],
["Idiosyncrasy", "kişiye özgü huy, tuhaflık", "id-ee-oh-SING-krə-see", "Every language has its own grammatical idiosyncrasies.", "Her dilin kendine özgü dil bilgisi tuhaflıkları vardır."],
["Ignominious", "utanç verici, yüz kızartıcı", "ig-nə-MIN-ee-əs", "The champion suffered an ignominious defeat.", "Şampiyon utanç verici bir yenilgi aldı."],
["Immutable", "değişmez, sabit", "i-MYOO-tə-bəl", "The laws of physics are immutable.", "Fizik yasaları değişmezdir."],
["Impecunious", "parasız, yoksul", "im-pi-KYOO-nee-əs", "As an impecunious student, he cooked every meal.", "Parasız bir öğrenci olarak her yemeğini kendi pişirirdi."],
["Impervious", "etkilenmez, geçirmez", "im-PUR-vee-əs", "She seemed impervious to harsh criticism.", "Sert eleştirilerden hiç etkilenmiyor gibiydi."],
["Implacable", "yatıştırılamaz, amansız", "im-PLAK-ə-bəl", "Time is an implacable force.", "Zaman durdurulamaz bir güçtür."],
["Inchoate", "henüz gelişmemiş, başlangıç halinde", "in-KOH-it", "The project is still in an inchoate stage.", "Proje henüz başlangıç aşamasında."],
["Indefatigable", "yorulmak bilmeyen", "in-di-FAT-i-gə-bəl", "She is an indefatigable advocate for literacy.", "Okuryazarlığın yorulmak bilmeyen bir savunucusudur."],
["Ineffable", "tarif edilemez, kelimelere sığmayan", "in-EF-ə-bəl", "Watching the sunrise over the Alps brought ineffable joy.", "Alpler üzerinde gün doğumunu izlemek tarif edilemez bir sevinç verdi."],
["Inexorable", "durdurulamaz, amansız", "in-EK-ser-ə-bəl", "The inexorable march of technology reshapes work.", "Teknolojinin durdurulamaz ilerleyişi iş hayatını yeniden şekillendiriyor."],
["Ingenuous", "saf, içten, yapmacıksız", "in-JEN-yoo-əs", "She asked an ingenuous question with a warm smile.", "Sıcak bir gülümsemeyle içten bir soru sordu."],
["Inherent", "doğasında olan, içkin", "in-HEER-ənt", "Risk is inherent in every new venture.", "Risk her yeni girişimin doğasında vardır."],
["Inimical", "zararlı, düşmanca, aykırı", "i-NIM-i-kəl", "Excessive screen time is inimical to deep sleep.", "Aşırı ekran süresi derin uykuya zararlıdır."],
["Innocuous", "zararsız, masum", "i-NOK-yoo-əs", "It was an innocuous remark meant as a joke.", "Şaka amaçlı söylenmiş masum bir sözdü."],
["Inscrutable", "anlaşılmaz, esrarengiz", "in-SKROO-tə-bəl", "He kept an inscrutable expression during the game.", "Oyun boyunca anlaşılmaz bir yüz ifadesi takındı."],
["Insidious", "sinsi, gizlice zarar veren", "in-SID-ee-əs", "Burnout is an insidious threat to productivity.", "Tükenmişlik üretkenliğe yönelik sinsi bir tehdittir."],
["Insipid", "tatsız, yavan, sıkıcı", "in-SIP-id", "The soup was lukewarm and rather insipid.", "Çorba ılık ve oldukça yavandı."],
["Intransigent", "uzlaşmaz, inatçı", "in-TRAN-zi-jənt", "Both sides remained intransigent during talks.", "Görüşmeler sırasında her iki taraf da uzlaşmaz kaldı."],
["Intrepid", "korkusuz, gözü pek", "in-TREP-id", "Intrepid explorers crossed the frozen tundra.", "Korkusuz kaşifler donmuş tundrayı geçti."],
["Inundate", "su basmak, boğmak (iş/soru)", "IN-ən-dayt", "The office was inundated with applications.", "Ofis başvurularla dolup taştı."],
["Inveterate", "köklü, alışkanlık haline getirmiş", "in-VET-er-it", "He is an inveterate reader of history books.", "O köklü bir tarih kitabı okuyucusudur."],
["Irascible", "çabuk öfkelenen, sinirli", "i-RAS-ə-bəl", "Lack of sleep makes him quite irascible.", "Uykusuzluk onu oldukça çabuk sinirlenen biri yapıyor."],
["Juxtapose", "yan yana koymak, karşılaştırmak", "JUK-stə-pohz", "The exhibition juxtaposes ancient and modern art.", "Sergi antik ve modern sanatı yan yana getiriyor."],
["Laconic", "az ve öz konuşan, kısa", "lə-KON-ik", "His laconic reply summed up the whole issue.", "Az ve öz cevabı tüm konuyu özetledi."],
["Lament", "yas tutmak, hayıflanmak", "lə-MENT", "Locals lament the loss of the old theater.", "Yerel halk eski tiyatronun kaybına hayıflanıyor."],
["Languid", "durgun, halsiz, ağırkanlı", "LANG-gwid", "We spent a languid afternoon by the sea.", "Deniz kenarında sakin ve ağır tempolu bir öğleden sonra geçirdik."],
["Laudable", "övgüye değer, takdire şayan", "LAW-də-bəl", "Her dedication to community service is laudable.", "Toplum hizmetine olan bağlılığı takdire şayandır."],
["Lethargic", "uyuşuk, halsiz, bitkin", "lə-THAR-jik", "Heavy meals can make you feel lethargic.", "Ağır yemekler kendinizi uyuşuk hissetmenize neden olabilir."],
["Lucid", "açık, berrak, anlaşılır", "LOO-sid", "The author gives a lucid explanation of gravity.", "Yazar yerçekiminin anlaşılır bir açıklamasını yapıyor."],
["Magnanimous", "yüce gönüllü, cömert", "mag-NAN-ə-məs", "The winner was magnanimous in praising his rival.", "Kazanan rakibini överken yüce gönüllü davrandı."],
["Malleable", "şekil verilebilir, uyumlu", "MAL-ee-ə-bəl", "Young minds are curious and malleable.", "Genç zihinler meraklı ve şekillenmeye açıktır."],
["Mendacious", "yalancı, aldatıcı", "men-DAY-shəs", "Fact-checkers exposed the mendacious claims.", "Doğruluk kontrolcüleri aldatıcı iddiaları ortaya çıkardı."],
["Mercurial", "değişken, ele avuca sığmaz", "mer-KYOOR-ee-əl", "His mercurial mood kept everyone guessing.", "Değişken ruh hali herkesi merakta bırakıyordu."],
["Meticulous", "titiz, kılı kırk yaran", "mə-TIK-yə-ləs", "Watchmakers do meticulous work.", "Saat ustaları kılı kırk yaran bir iş yapar."],
["Mitigate", "hafifletmek, azaltmak", "MIT-i-gayt", "Trees help mitigate urban heat in summer.", "Ağaçlar yazın kentsel ısıyı azaltmaya yardımcı olur."],
["Mollify", "yatıştırmak, yumuşatmak", "MOL-ə-fy", "A sincere apology helped mollify the customer.", "Samimi bir özür müşteriyi yatıştırmaya yardımcı oldu."],
["Mundane", "sıradan, gündelik, tekdüze", "mun-DAYN", "Automation handles mundane office chores.", "Otomasyon sıradan ofis işlerini halleder."],
["Munificent", "son derece cömert", "myoo-NIF-i-sənt", "A munificent gift funded the scholarship.", "Son derece cömert bir bağış bursu finanse etti."],
["Nebulous", "belirsiz, bulanık, muğlak", "NEB-yə-ləs", "His future plans are still rather nebulous.", "Gelecek planları hâlâ oldukça belirsiz."],
["Nefarious", "kötü niyetli, alçakça", "ni-FAIR-ee-əs", "Security software blocks nefarious websites.", "Güvenlik yazılımı kötü niyetli web sitelerini engeller."],
["Nonchalant", "kayıtsız, umursamaz, soğukkanlı", "non-shə-LAHNT", "She remained nonchalant despite the pressure.", "Baskıya rağmen soğukkanlılığını korudu."],
["Nostalgia", "nostalji, geçmiş özlemi", "no-STAL-jə", "Old songs often bring a wave of nostalgia.", "Eski şarkılar genellikle bir nostalji dalgası getirir."],
["Nuance", "nüans, ince ayrıntı", "NOO-ahns", "Fluent speakers grasp subtle nuances of tone.", "Akıcı konuşanlar tonlamadaki ince nüansları kavrar."],
["Obdurate", "inatçı, dik kafalı, katı", "OB-dyoor-it", "He remained obdurate despite strong evidence.", "Güçlü kanıtlara rağmen inatçı tutumunu sürdürdü."],
["Obfuscate", "kafa karıştırmak, gizlemek", "OB-fəs-kayt", "Jargon often serves to obfuscate simple ideas.", "Jargon çoğu zaman basit fikirleri karmaşıklaştırmaya yarar."],
["Oblivious", "farkında olmayan, habersiz", "ə-BLIV-ee-əs", "He walked on, oblivious to the rain.", "Yağmurun farkında olmadan yürümeye devam etti."],
["Obsolete", "modası geçmiş, kullanılmayan", "ob-sə-LEET", "Floppy disks are completely obsolete today.", "Disketler bugün tamamen kullanım dışı kalmıştır."],
["Obstinate", "inatçı, ayak direyen", "OB-stə-nit", "An obstinate cold kept her home all week.", "İnatçı bir soğuk algınlığı onu bütün hafta evde tuttu."],
["Omnipresent", "her yerde hazır ve nazır", "om-ni-PREZ-ənt", "Smartphones have become omnipresent in modern life.", "Akıllı telefonlar modern yaşamda her yerde bulunur hale geldi."],
["Onerous", "külfetli, ağır, zahmetli", "ON-er-əs", "Completing the tax forms was an onerous task.", "Vergi formlarını doldurmak zahmetli bir işti."],
["Opaque", "opak, saydam olmayan, anlaşılmaz", "oh-PAYK", "The glass was opaque for privacy.", "Mahremiyet için cam opak yapılmıştı."],
["Ostentatious", "gösterişli, şatafatlı", "os-ten-TAY-shəs", "They prefer a simple home over an ostentatious mansion.", "Gösterişli bir malikane yerine sade bir evi tercih ederler."],
["Ostracize", "dışlamak, toplumdan soyutlamak", "OS-trə-size", "Good teams never ostracize newcomers.", "İyi ekipler yeni gelenleri asla dışlamaz."],
["Palpable", "elle tutulur, aşikar, belirgin", "PAL-pə-bəl", "Excitement in the stadium was palpable.", "Stadyumdaki heyecan elle tutulur derecedeydi."],
["Panacea", "her derde deva ilaç/çözüm", "pan-ə-SEE-ə", "Technology alone is not a panacea for education.", "Teknoloji tek başına eğitim için her derde deva değildir."],
["Paradigm", "paradigma, değerler dizisi", "PAR-ə-dime", "Remote work created a new workplace paradigm.", "Uzaktan çalışma yeni bir iş yeri paradigması yarattı."],
["Paradox", "paradoks, çelişki", "PAR-ə-doks", "It is a paradox that standing still can be tiring.", "Hareketsiz durmanın yorucu olabilmesi bir paradokstur."],
["Paragon", "kusursuz örnek, timsal", "PAR-ə-gon", "She is a paragon of patience and kindness.", "O sabır ve nezaketin kusursuz bir örneğidir."],
["Parsimonious", "cimri, aşırı tutumlu", "par-sə-MOH-nee-əs", "A parsimonious budget left little room for error.", "Aşırı sıkı bir bütçe hataya pek yer bırakmadı."],
["Pedantic", "bilgiçlik taslayan, kuralcı", "pə-DAN-tik", "Do not be overly pedantic about minor typos.", "Küçük yazım hataları konusunda aşırı kuralcı olmayın."],
["Pellucid", "berrak, duru, apaçık", "pə-LOO-sid", "The mountain stream was cold and pellucid.", "Dağ deresi soğuk ve berraktı."],
["Penchant", "eğilim, düşkünlük, merak", "PEN-chənt", "She has a penchant for classic mystery novels.", "Klasik polisiye romanlara özel bir düşkünlüğü var."],
["Perfunctory", "baştan savma, üstünkörü", "per-FUNGK-tə-ree", "He gave a perfunctory nod and walked away.", "Baştan savma bir baş selamı verip uzaklaştı."],
["Pernicious", "zararlı, yıkıcı, tehlikeli", "per-NISH-əs", "Misinformation has a pernicious effect on trust.", "Yanlış bilginin güven üzerinde yıkıcı bir etkisi vardır."],
["Perspicacious", "kavrayışlı, keskin görüşlü", "pur-spi-KAY-shəs", "A perspicacious observer noticed the flaw early.", "Keskin görüşlü bir gözlemci hatayı erkenden fark etti."],
["Pertinacious", "inatçı, azimli, kararlı", "pur-tə-NAY-shəs", "Her pertinacious efforts finally paid off.", "Azimli çabaları nihayet karşılığını verdi."],
["Philanthropy", "hayırseverlik, insan sevgisi", "fi-LAN-thrə-pee", "Their philanthropy built three rural schools.", "Hayırseverlikleri kırsalda üç okul inşa edilmesini sağladı."],
["Placate", "yatıştırmak, gönlünü almak", "PLAY-kayt", "They tried to placate angry commuters.", "Öfkeli yolcuları yatıştırmaya çalıştılar."],
["Platitude", "basmakalıp söz, beylik laf", "PLAT-i-tood", "People want real action, not empty platitudes.", "İnsanlar boş beylik laflar değil gerçek eylem istiyor."],
["Plethora", "bolluk, aşırılık, fazlalık", "PLETH-er-ə", "The internet offers a plethora of free courses.", "İnternet çok sayıda ücretsiz kurs sunuyor."],
["Pragmatic", "pragmatik, faydacı, gerçekçi", "prag-MAT-ik", "We need a pragmatic solution to this problem.", "Bu soruna gerçekçi bir çözüme ihtiyacımız var."],
["Precarious", "istikrarsız, tehlikeli, pamuk ipliğine bağlı", "pri-KAIR-ee-əs", "The ladder stood in a precarious position.", "Merdiven tehlikeli bir konumda duruyordu."],
["Precipitate", "hızlandırmak, yol açmak", "pri-SIP-i-tayt", "A single spark can precipitate a forest fire.", "Tek bir kıvılcım orman yangınına yol açabilir."],
["Preclude", "önlemek, olanaksız kılmak", "pri-KLOOD", "Rain does not preclude a pleasant walk.", "Yağmur keyifli bir yürüyüşü imkansız kılmaz."],
["Precocious", "erken gelişmiş, vaktinden önce olgun", "pri-KOH-shəs", "She was a precocious child who read at age four.", "Dört yaşında okuma yazma bilen erken gelişmiş bir çocuktu."],
["Predilection", "eğilim, yatkınlık, tercih", "pred-ə-LEK-shən", "He has a predilection for spicy food.", "Baharatlı yiyeceklere yatkınlığı vardır."],
["Proclivity", "eğilim, meyil", "proh-KLIV-ə-tee", "Humans have a natural proclivity for storytelling.", "İnsanların hikaye anlatmaya doğal bir eğilimi vardır."],
["Prodigious", "muazzam, olağanüstü, devasa", "prə-DIJ-əs", "She possesses a prodigious memory for dates.", "Tarihler konusunda muazzam bir hafızaya sahip."],
["Profligate", "savurgan, müsrif", "PROF-li-git", "Profligate spending quickly drained their savings.", "Savurgan harcamalar birikimlerini hızla tüketti."],
["Prolific", "üretken, verimli", "prə-LIF-ik", "She is a prolific writer of short stories.", "Çok üretken bir kısa öykü yazarıdır."],
["Propensity", "eğilim, yatkınlık", "prə-PEN-sə-tee", "He has a propensity to overthink small details.", "Küçük ayrıntıları fazla düşünme eğilimi var."],
["Prosaic", "sıradan, sıkıcı, yavan", "proh-ZAY-ik", "The report was written in a dry, prosaic style.", "Rapor kuru ve sıradan bir üslupla yazılmıştı."],
["Prudent", "tedbirli, sağduyulu, basiretli", "PROO-dənt", "Saving part of your income is always prudent.", "Gelirinizin bir kısmını biriktirmek her zaman sağduyuludur."],
["Pugnacious", "kavgacı, hırçın", "pug-NAY-shəs", "The stray cat was small but pugnacious.", "Sokak kedisi küçüktü ama kavgacıydı."],
["Quixotic", "hayalperest, gerçek dışı, romantik", "kwik-SOT-ik", "Building a castle alone seemed a quixotic dream.", "Tek başına bir kale inşa etmek hayalperest bir rüya gibi görünüyordu."],
["Recalcitrant", "itaatsiz, dik başlı, inatçı", "ri-KAL-si-trənt", "The recalcitrant mule refused to move.", "İnatçı katır hareket etmeyi reddetti."],
["Recondite", "anlaşılması güç, derin, gizli", "REK-ən-dite", "The book explores recondite philosophical ideas.", "Kitap anlaşılması güç felsefi fikirleri inceliyor."],
["Redundant", "gereksiz, fazlalık", "ri-DUN-dənt", "Remove redundant words to make sentences clear.", "Cümleleri netleştirmek için gereksiz kelimeleri çıkarın."],
["Refute", "çürütmek, yalanlamak", "ri-FYOOT", "The experiment refuted the old hypothesis.", "Deney eski hipotezi çürüttü."],
["Relegate", "alt düzeye indirmek, havale etmek", "REL-ə-gayt", "Old phones were relegated to a drawer.", "Eski telefonlar bir çekmeceye kaldırıldı."],
["Reticent", "ketum, az konuşan, çekingen", "RET-i-sənt", "He is reticent about his personal life.", "Kişisel hayatı konusunda ketumdur."],
["Sagacious", "bilge, akıllı, sağduyulu", "sə-GAY-shəs", "Her sagacious advice guided the young team.", "Bilgece tavsiyeleri genç ekibe yol gösterdi."],
["Salient", "göze çarpan, en önemli, belirgin", "SAY-lee-ənt", "Summarize the salient points of the article.", "Makalenin en önemli noktalarını özetleyin."],
["Sanguine", "iyimser, umutlu", "SANG-gwin", "Despite delays, the team remained sanguine.", "Gecikmelere rağmen ekip iyimserliğini korudu."],
["Scrupulous", "titiz, vicdanlı, dürüst", "SKROO-pyə-ləs", "Scientists must be scrupulous when recording data.", "Bilim insanları verileri kaydederken titiz olmalıdır."],
["Superfluous", "gereksiz, fazla, lüzumsuz", "soo-PUR-floo-əs", "Cut superfluous adjectives from your writing.", "Yazınızdan gereksiz sıfatları çıkarın."],
["Taciturn", "suskun, az konuşan", "TAS-i-turn", "The taciturn guard rarely spoke a word.", "Suskun nöbetçi nadiren tek kelime ederdi."],
["Ubiquitous", "her yerde bulunan, yaygın", "yoo-BIK-wi-təs", "Coffee shops are ubiquitous in big cities.", "Büyük şehirlerde kahve dükkanları her yerdedir."],
["Serendipity", "şans eseri güzel şeyler bulma yeteneği", "seh-ruhn-DIH-puh-tee", "Finding my lost keys in the jacket pocket was pure serendipity.", "Kaybettiğim anahtarları ceket cebinde bulmak tam anlamıyla şanstı."],
["Resilient", "zorlukların üstesinden çabuk gelen, dirençli", "ri-ZIL-yuhnt", "Small businesses must remain resilient during economic downturns.", "Küçük işletmeler ekonomik durgunluklar sırasında dirençli kalmalıdır."],
["Innovative", "yenilikçi, yaratıcı", "IH-nuh-vay-tiv", "The company launched an innovative marketing campaign this year.", "Şirket bu yıl yenilikçi bir pazarlama kampanyası başlattı."],
["Mellifluous", "kulağa hoş gelen, tatlı sesli", "muh-LI-floo-uhs", "She has a mellifluous voice that instantly calms the audience.", "Dinleyicileri anında sakinleştiren kulağa hoş gelen bir sesi var."],
["Vibrant", "canlı, hareketli, rengarenk", "VAI-bruhnt", "The city center is vibrant with street musicians and cafes.", "Şehir merkezi sokak müzisyenleri ve kafelerle canlı."],
["Eloquent", "güzel konuşan, ifade gücü yüksek", "E-luh-kwuhnt", "His eloquent speech inspired everyone in the conference room.", "Onun etkileyici konuşması toplantı odasındaki herkese ilham verdi."],
["Resilience", "dayanıklılık, zorlukların üstesinden gelme yeteneği", "ri-ZI-lyuhns", "Her resilience during the crisis truly amazed all her colleagues.", "Kriz sırasındaki dayanıklılığı gerçekten tüm meslektaşlarını şaşırttı."],
["Pivotal", "çok önemli, hayati", "PIH-vuh-tuhl", "This meeting is pivotal for the future of our company.", "Bu toplantı şirketimizin geleceği için hayati önem taşıyor."],
["Candid", "samimi, içten", "KAN-did", "He gave a candid interview about his past mistakes.", "Geçmişteki hataları hakkında samimi bir röportaj verdi."],
["Tenacious", "azimli, vazgeçmeyen", "tuh-NAY-shuhs", "Her tenacious attitude helped her win the championship.", "Azimli tutumu şampiyonluğu kazanmasına yardımcı oldu."],
["Versatile", "çok yönlü", "VUR-suh-tuhl", "This versatile tool can be used for many different tasks.", "Bu çok yönlü alet birçok farklı iş için kullanılabilir."],
["Pioneering", "öncü, çığır açan", "PAI-ə-nir-ing", "The company is known for its pioneering research in renewable energy.", "Şirket, yenilenebilir enerji alanındaki çığır açan araştırmalarıyla bilinmektedir."],
["Pragmatism", "faydacılık, pratik yaklaşım", "PRAG-mə-ti-zəm", "Her political pragmatism helped resolve the long-standing dispute.", "Onun politikadaki faydacı yaklaşımı uzun süredir devam eden anlaşmazlığın çözülmesine yardımcı oldu."],
["Lucrative", "karlı, kazançlı", "LU-krə-tiv", "He left his secure job to start a highly lucrative tech business.", "Oldukça kazançlı bir teknoloji şirketi kurmak için güvenli işinden ayrıldı."],
["Holistic", "bütüncül", "hō-LIS-tik", "The doctor takes a holistic approach to patient health and wellness.", "Doktor, hastanın sağlığı ve zindeliği için bütüncül bir yaklaşım benimser."],
["Meticulously", "titizlikle, özenle", "mə-TI-kyə-ləs-lē", "Every detail of the event was meticulously planned by the team.", "Etkinliğin her detayı ekip tarafından titizlikle planlandı."],
["Autonomous", "özerk, bağımsız", "ɔ-Tɑ-nə-məs", "The region gained autonomous status after years of negotiation.", "Bölge, yıllar süren müzakerelerin ardından özerk statü kazandı."],
["Incentive", "teşvik, özendirici şey", "in-SEN-tiv", "Tax breaks provide a strong incentive for small businesses to grow.", "Vergi indirimleri, küçük işletmelerin büyümesi için güçlü bir teşvik sağlar."],
["Scarcity", "kıtlık, yokluk", "SKER-sə-ti", "Climate change is causing a severe scarcity of fresh water in the area.", "İklim değişikliği, bölgede ciddi bir tatlı su kıtlığına neden oluyor."],
["Stagnant", "durgun, ilerleme kaydetmeyen", "STAG-nənt", "The local economy has remained stagnant for the past three years.", "Yerel ekonomi son üç yıldır durgunlığını koruyor."],
["Seamless", "kusursuz, kesintisiz", "SIHM-ləs", "The app offers a seamless shopping experience across all devices.", "Uygulama, tüm cihazlarda kusursuz bir alışveriş deneyimi sunuyor."],
["Blueprint", "taslak, plan", "BLOOP-print", "We need a clear blueprint before starting the project.", "Projeye başlamadan önce net bir plana ihtiyacımız var."],
["Momentum", "ivme, hız", "mo-MEN-təm", "The campaign is gaining momentum across the country.", "Kampanya ülke genelinde ivme kazanıyor."],
["Bottleneck", "darboğaz, engelleme", "BOT-əl-nek", "Outdated software is creating a major bottleneck in our workflow.", "Modası geçmiş yazılım, iş akışımızda büyük bir darboğaz yaratıyor."],
["Leverage", "gücünü kullanmak, kaldıraç", "LEV-ər-ij", "You should leverage your network to find new job opportunities.", "Yeni iş fırsatları bulmak için çevreni kullanmalısın."],
["Benchmark", "kriter, kıstas", "BENCH-mahrk", "This company sets the benchmark for customer service.", "Bu şirket müşteri hizmetleri için bir kıstas oluşturuyor."],
["Milestone", "dönüm noktası", "MAYLZ-tohn", "Releasing the new app update is a significant milestone for us.", "Yeni uygulama güncellemesini yayınlamak bizim için önemli bir dönüm noktasıdır."],
["Overhaul", "baştan aşağı yenilemek", "OH-vər-hawl", "The management decided to overhaul the entire marketing strategy.", "Yönetim, tüm pazarlama stratejisini baştan aşağı yenilemeye karar verdi."],
["Synergy", "sinerji, güç birliği", "SIN-ər-jhee", "Teamwork creates synergy that leads to better results.", "Takım çalışması daha iyi sonuçlar veren bir sinerji yaratır."],
["Trajectory", "izlenen yörünge, gidişat", "trə-JEK-tə-ree", "The company is on a positive growth trajectory this year.", "Şirket bu yıl olumlu bir büyüme gidişatına sahip."],
["Friction", "sürtüşme, anlaşmazlık", "FRIK-shən", "There was some friction between the two departments.", "İki departman arasında biraz sürtüşme vardı."],
["Empathy", "empati, duygudaşlık", "EM-puh-thee", "A good leader must show empathy towards the team.", "İyi bir lider ekibine karşı empati göstermelidir."],
["Autonomy", "özerklik, bağımsızlık", "aw-TAH-nuh-mee", "Employees appreciate having autonomy in their projects.", "Çalışanlar projelerinde özerkliğe sahip olmaktan memnuniyet duyarlar."],
["Quintessential", "en tipik, özünü yansıtan, mükemmel örnek", "kwin-tuh-SEN-shuhl", "He is the quintessential British gentleman.", "O, en tipik İngiliz beyefendisidir."],
["Radical", "köklü, radikal, uç", "RA-di-kəl", "The company decided to make radical changes in its management structure.", "Şirket, yönetim yapısında köklü değişiklikler yapmaya karar verdi."],
["Transient", "geçici, kısa süreli", "TRAN-shənt", "Many tourists experience only a transient feeling of connection to the local culture.", "Birçok turist, yerel kültürle yalnızca geçici bir bağ hissi deneyimler."],
["Scrutiny", "dikkatli inceleme, denetim", "SKROO-tə-ni", "The new financial report is under close scrutiny by the board.", "Yeni finansal rapor, yönetim kurulu tarafından yakından inceleniyor."],
["Cohesive", "uyumlu, tutarlı", "ko-HE-siv", "The team worked hard to create a cohesive marketing campaign.", "Ekip, uyumlu bir pazarlama kampanyası oluşturmak için çok çalıştı."],
["Eminent", "seçkin, tanınmış, ünü yüksek", "EM-ə-nənt", "An eminent scientist gave a fascinating lecture on astronomy.", "Seçkin bir bilim insanı astronomi üzerine büyüleyici bir konferans verdi."],
["Impartial", "tarafsız, yansız", "im-PAR-shəl", "A judge must remain impartial throughout the entire trial.", "Bir hakim, tüm duruşma boyunca tarafsız kalmalıdır."],
["Ambivalent", "kararsız, çelişkili duygular içinde olan", "am-BIV-uh-luhnt", "She felt ambivalent about the job offer.", "İş teklifi konusunda kararsız hissediyordu."],
["Gargantuan", "devasa, çok büyük", "gahr-GAN-choo-un", "They faced a gargantuan task to rebuild the city.", "Şehri yeniden inşa etmek için devasa bir görevle karşı karşıya kaldılar."],
["Labyrinth", "labirent, karmaşık yapı", "LAB-uh-rinth", "We got lost in the labyrinth of old streets.", "Eski sokakların labirentinde kaybolduk."],
["Quaint", "şirin, nostaljik ve hoş", "kwaynt", "They stayed in a quaint little village in the mountains.", "Dağlarda şirin küçük bir köyde kaldılar."],
["Tangible", "somut, elle tutulur", "TAN-juh-buhl", "We need tangible results by the end of the month.", "Ay sonuna kadar somut sonuçlara ihtiyacımız var."],
["Zeal", "şevk, coşku, gayret", "zeel", "She approached her new project with great zeal.", "Yeni projesine büyük bir şevkle yaklaştı."],
["Benevolence", "iyilikseverlik, cömertlik", "buh-NEV-uh-luhns", "Her benevolence touched everyone in the community.", "Onun iyilikseverliği topluluktaki herkese dokundu."],
["Candidacy", "adaylık", "KAN-di-duh-see", "He announced his candidacy for the local elections.", "Yerel seçimler için adaylığını açıkladı."],
["Frugal", "tutumlu, savurgan olmayan", "FROO-guhl", "Being frugal helps them save money for the future.", "Tutumlu olmak gelecekte para biriktirmelerine yardımcı olur."],
["Hospitality", "misafirperverlik", "hos-pi-TAL-i-tee", "We appreciated the warm hospitality of the locals.", "Yerli halkın sıcak misafirperverliğini takdir ettik."],
["Jubilant", "sevinçli, coşkulu", "JOO-buh-luhnt", "The fans were jubilant after their team won the championship.", "Taraftarlar, takımları şampiyonluğu kazandıktan sonra coşkuluydu."],
["Kinetic", "hareketli, kinetik", "ki-NET-ik", "The sculpture moves with kinetic energy.", "Heykel kinetik enerjiyle hareket ediyor."],
["Luminous", "ışıklı, parıl parıl parlayan", "LOO-muh-nuhs", "The watch hands glow with luminous paint in the dark.", "Saat ibreleri karanlıkta ışıklı boyayla parlıyor."],
["Optimism", "iyimserlik", "OP-ti-miz-uhm", "Her optimism helped the team through tough times.", "Onun iyimserliği ekibe zor zamanlarda yardımcı oldu."],
["Serenity", "huzur, sükunet", "suh-REN-i-tee", "She found peace and serenity in the quiet garden.", "Sakin bahçede huzur ve sükunet buldu."],
["Whimsical", "ilginç, hayali, kaprisli", "WIM-zi-kuhl", "The artist is known for his whimsical sculptures.", "Sanatçı hayal gücüne dayalı ilginç heykelleriyle tanınır."],
["Zenith", "zirve, en yüksek nokta", "ZEE-nith", "His career reached its zenith in the late nineties.", "Kariyeri doksanların sonlarında zirvesine ulaştı."],
["Bolster", "desteklemek, güçlendirmek", "BOHL-stur", "The government took measures to bolster the economy.", "Hükümet ekonomiyi güçlendirmek için önlemler aldı."],
["Devious", "hilekar, kurnaz", "DEE-vee-uhs", "He used devious methods to get the promotion.", "Terfi etmek için hilekar yöntemler kullandı."],
["Feasible", "yapılabilir, uygulanabilir", "FEE-zuh-buhl", "We need to find a feasible solution to this problem.", "Bu soruna uygulanabilir bir çözüm bulmamız gerekiyor."],
["Gullible", "saf, kolay kanan", "GUL-uh-buhl", "Don't be so gullible to believe every story you hear.", "Duyduğun her hikayeye inanacak kadar saf olma."],
["Hinder", "engellemek, aksatmak", "HIN-dur", "Bad weather can hinder the construction work.", "Kötü hava koşulları inşaat çalışmalarını engelleyebilir."],
["Kinship", "akrabalık, yakınlık hissi", "KIN-ship", "They felt a deep kinship after sharing similar experiences.", "Benzer deneyimleri paylaştıktan sonra derin bir yakınlık hissettiler."],
["Nurture", "beslemek, büyütmek, geliştirmek", "NUR-chur", "Parents try to nurture creativity in their children.", "Ebeveynler çocuklarında yaratıcılığı beslemeye çalışır."],
["Ominous", "uğursuz, kötü habercisi", "OM-uh-nuhs", "Dark, ominous clouds gathered in the sky.", "Gökyüzünde koyu, uğursuz bulutlar toplandı."],
["Querulous", "sızlanan, şikayetçi", "KWER-uh-luhs", "The tired child became querulous during the trip.", "Yorgun çocuk yolculuk sırasında sızlanmaya başladı."],
["Rectify", "düzeltmek, hatayı telafi etmek", "REK-tuh-fy", "We must rectify this accounting error immediately.", "Bu muhasebe hatasını hemen düzeltmeliyiz."],
["Unanimous", "oy birliğiyle alınmış, hemfikir", "yoo-NAN-uh-muhs", "The board reached a unanimous decision on the merger.", "Yönetim kurulu birleşme konusunda oy birliğiyle karar vardı."],
["Wary", "temkinli, tedbirli", "WAI-ree", "Investors are wary of the unstable market conditions.", "Yatırımcılar istikrarsız piyasa koşullarına karşı temkinlidir."],
["Xenon", "kisenon (kimyasal element)", "ZEE-non", "Xenon is a noble gas used in some types of lamps.", "Kisenon, bazı lamba türlerinde kullanılan soy bir gazdır."],
["Yearning", "özlem, büyük arzu", "YUR-ning", "She felt a deep yearning for her hometown.", "Memleketine karşı derin bir özlem hissetti."],
["Baffle", "şaşırtmak, kafasını karıştırmak", "BAF-uhl", "The trick questions continued to baffle the students.", "Jeton düşürmeyen sorular öğrencilerin kafasını karıştırmaya devam etti."],
["Cognitive", "bilişsel, zihinsel", "KOG-ni-tiv", "Reading helps improve cognitive skills in children.", "Okumak çocuklarda bilişsel becerileri geliştirmeye yardımcı olur."],
["Discreet", "ihtiyatlı, göze batmayan, gizli", "di-SKREET", "Please be discreet about this sensitive matter.", "Lütfen bu hassas konu konusunda ihtiyatlı olun."],
["Fiasco", "büyük başarısızlık, fiyasko", "fee-AS-koh", "The outdoor event turned into a fiasco due to rain.", "Açık hava etkinliği yağmur nedeniyle fiyaskoya dönüştü."],
["Gargoyle", "çörten (gargoyl, gotik mimari süsü)", "GAHR-goyl", "Old European cathedrals are often decorated with stone gargoyles.", "Eski Avrupa katedraleri genellikle taştan çörtenlerle süslenmiştir."],
["Heresy", "sapkınlık, dini inançlara aykırılık", "HER-uh-see", "His ideas were considered heresy by traditional scholars.", "Onun fikirleri geleneksel akademisyenler tarafından sapkınlık olarak kabul edildi."],
["Impair", "zayıflatmak, zarar vermek", "im-PAIR", "Lack of sleep can impair your ability to concentrate.", "Uykusuzluk odaklanma yeteneğinizi zayıflatabilir."],
["Jargon", "meslek dili, jargon", "JAHR-guhn", "Try to avoid technical jargon in your presentation.", "Sunumunuzda teknik jargondan kaçınmaya çalışın."],
["Kindle", "ateşlemek, tutuşturmak (ilgi, duygu)", "KIN-duhl", "The teacher managed to kindle a love for reading in her students.", "Öğretmen, öğrencilerinde okuma sevgisini tutuşturmayı başardı."],
["Lethal", "ölümcül", "LEE-thuhl", "Some wild mushrooms can be lethal if eaten.", "Bazı yabani mantarlar yenildiğinde ölümcül olabilir."],
["Malinger", "kaytarmak, hasta süsü yapmak", "muh-LING-gur", "He tried to malinger to avoid the Monday meeting.", "Pazartesi toplantısından kaçınmak için hasta süsü yapmaya çalıştı."],
["Quench", "söndürmek (susuzluk vb.)", "KWENCH", "Cold water is the best way to quench your thirst.", "Soğuk su susuzluğunuzu gidermenin en iyi yoludur."],
["Skeptical", "şüpheci, kuşkucu", "SKEP-ti-kuhl", "I was skeptical about his promises.", "Onun vaatleri konusunda şüpheciydim."],
["Trivial", "önemsiz, uf tefek", "TRIV-ee-uhl", "Let's not argue over such trivial matters.", "Böyle önemsiz meseleler yüzünden tartışmayalım."],
["Unprecedented", "benzeri görülmemiş, eşi benzeri olmayan", "un-PRES-i-den-tid", "The company experienced unprecedented growth last year.", "Şirket geçen yıl eşi benzeri görülmemiş bir büyüme yaşadı."],
["Vacant", "boş, kullanılmayan", "VAY-kuhnt", "Are there any vacant seats on this bus?", "Bu otobüste boş koltuk var mı?"],
["Wicked", "kötü, fena", "WIK-id", "The witch in the story had a wicked plan.", "Hikayedeki cadının kötü bir planı vardı."],
["Xylene", "ksilen (organik çözücü)", "ZY-leen", "Xylene is commonly used as a solvent in industries.", "Ksilen endüstride yaygın olarak bir çözücü olarak kullanılır."],
["Yonder", "şuradaki, ötedeki", "YON-dur", "Look at the small cabin over yonder.", "Şu aşağıdaki küçük kulübeye bakın."],
["Zealous", "gayretli, hırslı", "ZEL-uhs", "She is a zealous supporter of environmental causes.", "O, çevre amaçlarının gayretli bir destekçisidir."],
["Bleak", "kasvetli, umutsuz", "BLEEK", "The weather forecast for the weekend looks bleak.", "Hafta sonu için hava tahmini kasvetli görünüyor."],
["Divergent", "farklılaşan, ayrılan", "duh-VUR-juhnt", "The two brothers took divergent paths in life.", "İki kardeş hayatlarında farklı yollar izledi."],
["Eradicate", "kökünü kazımak, yok etmek", "uh-RAD-i-kayt", "Global health programs aim to eradicate certain diseases.", "Küresel sağlık programları belirli hastalıkların kökünü kazımayı amaçlar."],
["Flourish", "gelişmek, serpilmek", "FLUR-ish", "Plants flourish in warm and sunny weather.", "Bitkiler sıcak ve güneşli havada serpilip gelişir."],
["Gratitude", "minnettarlık, şükran", "GRAT-i-tood", "She expressed her gratitude with a small gift.", "Küçük bir hediye ile minnettarlığını dile getirdi."],
["Hazard", "tehlike, risk", "HAZ-urd", "Icy roads can be a major hazard for drivers.", "Buzlu yollar sürücüler için büyük bir tehlike oluşturabilir."],
["Imminent", "yaklaşan, an meselesi olan", "IM-uh-nuhnt", "Dark clouds suggest that a storm is imminent.", "Koyu bulutlar fırtınanın yakın olduğunu gösteriyor."],
["Judicious", "akıllıca, sağduyulu", "joo-DISH-uhs", "It was a judicious decision to invest in real estate.", "Gayrimenkule yatırım yapmak sağduyulu bir karardı."],
["Keen", "hevesli, düşkün", "KEEN", "He is keen on photography and travels a lot.", "Fotoğrafçılığa meraklıdır ve çok seyahat eder."],
["Lavish", "görkemli, cömertçe yapılan", "LAV-ish", "They threw a lavish party to celebrate their anniversary.", "Yıl dönümlerini kutlamak için görkemli bir parti verdiler."],
["Melancholy", "melankoli, hüzün", "MEL-uhn-kol-ee", "A sense of melancholy filled the empty house.", "Boş evi bir hüzün duygusu doldurdu."],
["Negligent", "ihmalkar, dikkatsiz", "NEG-li-juhnt", "The company was found negligent in safety procedures.", "Şirketin güvenlik prosedürlerinde ihmalkar olduğu bulundu."],
["Pertain", "ilgili olmak, ait olmak", "pur-TAYN", "These rules pertain to all employees.", "Bu kurallar tüm çalışanları ilgilendirir."],
["Reckless", "umursamaz, pervasız", "REK-lis", "Reckless driving can cause serious accidents.", "Pervasız sürüş ciddi kazalara yol açabilir."],
["Usurp", "gasp etmek, hakkı olmadan ele geçirmek", "yoo-SURP", "The rebel leader tried to usurp the throne.", "Asi lider tahtı gasp etmeye çalıştı."],
["Vague", "belirsiz, net olmayan", "VAYG", "His explanation was too vague to be useful.", "Açıklaması faydalı olmak için çok belirsizdi."],
["Warrant", "garanti etmek, haklı çıkarmak", "WOR-uhnt", "This simple problem does not warrant such a big fuss.", "Bu basit sorun böyle büyük bir telaşı haklı çıkarmaz."],
["Yield", "verim, ürün vermek, teslim olmak", "YEELD", "The fertile soil yields a rich harvest every year.", "Verimli toprak her yıl bol ürün verir."],
["Beacon", "deniz feneri, yol gösteren ışık", "BEE-kuhn", "The lighthouse serves as a beacon for ships in the dark.", "Deniz feneri karanlıktaki gemiler için bir rehber ışık görevi görür."],
["Diligence", "çalışkanlık, özen", "DIL-i-juhns", "With great diligence, he completed the complex project.", "Büyük bir özenle karmaşık projeyi tamamladı."],
["Foster", "teşvik etmek, geliştirmek", "FOS-ter", "The teacher tried to foster creativity in the classroom.", "Öğretmen sınıfta yaratıcılığı teşvik etmeye çalıştı."],
["Harmony", "uyum, ahenk", "HAHR-muh-nee", "They lived together in peace and harmony.", "Barış ve uyum içinde birlikte yaşadılar."],
["Initiative", "girişim, inisiyatif", "ih-NISH-uh-tiv", "She took the initiative to organize the charity event.", "Hayır kurumunun etkinliğini organize etmek için inisiyatif aldı."],
["Novice", "acemi, yeni başlayan", "NOV-is", "This yoga class is suitable for both novices and experts.", "Bu yoga dersi hem acemiler hem de uzmanlar için uygundur."],
["Serene", "huzurlu, sakin", "suh-REEN", "The lake surface was completely serene this morning.", "Bu sabah gölün yüzeyi tamamen sakindi."],
["Ample", "bol, yeterli", "AM-puhl", "We have ample time to catch the train.", "Treni yakalamak için bolca vaktimiz var."],
["Brisk", "canlı, dinamik, hızlı", "BRISK", "We took a brisk walk in the morning air.", "Sabah havasında tempolu bir yürüyüş yaptık."],
["Cynical", "alaycı, kuşkucu", "SIN-i-kuhl", "He has a cynical view of politics.", "Siyasete karşı alaycı bir bakış açısı var."],
["Adept", "usta, ehil", "uh-DEPT", "She is adept at handling difficult customers.", "O, zor müşterilerle başa çıkmada usta."],
["Commend", "övgüyle bahsetmek, takdir etmek", "kuh-MEND", "The boss commended her for her hard work.", "Patron onu sıkı çalışmasından ötürü takdir etti."],
["Jovial", "neşe dolu, şen", "JOH-vee-uhl", "He was in a jovial mood at the party.", "Partide neşe dolu bir ruh halindeydi."],
["Jocular", "şakacı, neşeli", "JOK-yuh-ler", "His jocular tone kept everyone relaxed.", "Şakacı tonu herkesin rahat hissetmesini sağladı."],
["Nadir", "en dip nokta, en alt seviye", "NAY-dir", "Losing his job was the nadir of his career.", "İşini kaybetmek kariyerinin en dip noktasıydı."],
["Paucity", "kıtlık, yokluk", "PAW-si-tee", "There was a paucity of reliable data on the subject.", "Konuyla ilgili güvenilir veri kıtlığı vardı."],
["Vacillate", "kararsız kalmak, gidip gelmek", "VAS-uh-layt", "She continued to vacillate between the two career choices.", "İki kariyer seçeneği arasında kararsız kalmaya devam etti."],
["Verbose", "uzun uzadıya, sözü uzatan", "ver-BOHS", "His verbose explanation confused the audience.", "Uzun uzadıya yaptığı açıklama dinleyicilerin kafasını karıştırdı."],
["Bustle", "telaş, hareketlilik", "BUS-əl", "She loves the daily bustle of the city.", "Şehrin günlük hareketliliğini seviyor."],
["Optimize", "en verimli hale getirmek", "OP-tə-mīz", "We need to optimize our workflow to save time.", "Zaman kazanmak için iş akışımızı optimize etmeliyiz."],
["Placid", "sakin, huzurlu", "PLAS-id", "The lake was placid in the early morning.", "Göl sabahın erken saatlerinde pek sakindi."],
["Radiant", "ışıltılı, neşe saçan", "RĀ-dee-ənt", "She looked radiant on her wedding day.", "Düğün gününde etrafa neşe saçıyordu."],
["Dilapidated", "harabe, döküntü", "də-LAP-ə-dāt-id", "They bought a dilapidated house to renovate.", "Renove etmek için harabe bir ev satın aldılar."],
["Harmonious", "uyumlu, ahenkli", "hahr-MOH-nee-əs", "The team worked in a harmonious environment.", "Ekip uyumlu bir ortamda çalıştı."],
["Astute", "kurnaz, zeki, kavrayışlı", "ə-STOOT", "He made an astute observation about the market.", "Piyasa hakkında kavrayışlı bir gözlemde bulundu."],
["Candlelight", "mum ışığı", "KAN-dəl-līt", "They had a romantic candlelight dinner.", "Romantik bir mum ışığında akşam yemeği yediler."],
["Abhor", "tiksinmek, nefret etmek", "ab-HOR", "I abhor violence in any form.", "Şiddetin her türlüsünden tiksinirim."],
["Anomalous", "anormal, kural dışı", "ə-NOM-ə-ləs", "The test results showed an anomalous pattern.", "Test sonuçları anormal bir örüntü gösterdi."],
["Eradication", "kökünü kazıma, yok etme", "ih-rad-i-KAY-shuhn", "The eradication of chronic diseases requires global cooperation.", "Kronik hastalıkların kökünün kazınması küresel işbirliği gerektirir."],
["Sustenance", "besin, geçim, yaşam desteği", "SUHS-tuh-nuhns", "Clean water is essential sustenance for all living creatures.", "Temiz su, tüm canlılar için hayati önem taşıyan bir besindir."],
["Vitality", "canlılık, yaşam enerjisi", "vy-TAL-i-tee", "Regular physical activity restores mental and physical vitality.", "Düzenli fiziksel aktivite zihinsel ve fiziksel canlılığı geri kazandırır."],
["Sanitation", "sağlık koşulları, hijyen", "san-i-TAY-shuhn", "Proper sanitation prevents the spread of dangerous infections.", "Uygun hijyen koşulları tehlikeli enfeksiyonların yayılmasını önler."],
["Etiology", "hastalıkların kökeni bilimi", "ee-tee-OL-uh-jee", "Researchers are still studying the etiology of this rare syndrome.", "Araştırmacılar hala bu nadir sendromun kökenini inceliyorlar."],
["Somnolence", "aşırı uyku hali, uykululuk", "SOM-nuh-luhns", "Daytime somnolence can be a sign of poor sleep quality.", "Gündüz aşırı uyku hali kötü uyku kalitesinin bir göstergesi olabilir."],
["Vulnerability", "savunmasızlık, kırılganlık", "vuhl-ner-uh-BIL-i-tee", "Stress increases the psychological vulnerability of individuals.", "Stres, bireylerin psikolojik savunmasızlığını artırır."],
["Justify", "haklı çıkarmak, doğrulamak", "JUS-tuh-fy", "He tried to justify his actions by blaming the weather.", "Harekete geçişini havayı suçlayarak haklı çıkarmaya çalıştı."],
["Kudos", "tebrik, övgü", "KOO-doz", "Kudos to the entire team for finishing the project on time.", "Projeyi zamanında bitiren tüm ekibe tebrikler."],
["Negotiate", "müzakere etmek, anlaşmaya çalışmak", "nuh-GO-shee-ayt", "We need to negotiate a better price with the supplier.", "Tedarikçiyle daha iyi bir fiyat konusunda müzakere etmeliyiz."],
["Knack", "beceri, yetenek", "nak", "She has a special knack for remembering people's names.", "İnsanların isimlerini hatırda tutma konusunda özel bir yeteneği var."],
["Junction", "kavşak, birleşim noktası", "JUNK-shun", "Turn left at the next traffic junction.", "Bir sonraki trafik kavşağından sola dönün."],
["Knit", "örmek", "nit", "My grandmother likes to knit warm sweaters for winter.", "Büyükannem kış için sıcak kazaklar örmeyi sever."],
["Neutralize", "etkisiz hale getirmek", "NOO-truh-lyz", "They took steps to neutralize the potential threat.", "Olası tehdidi etkisiz hale getirmek için adımlar attılar."],
["Hesitate", "tereddüt etmek", "HEZ-uh-tayt", "Do not hesitate to ask if you have any questions.", "Herhangi bir sorunuz varsa sormaktan tereddüt etmeyin."],
["Hasty", "aceleci", "HAY-stee", "A hasty decision often leads to regrettable mistakes.", "Aceleci bir karar genellikle pişmanlık yaratan hatalara yol açar."],
["Humble", "alçakgönüllü", "HUHM-buhl", "Despite his great success, he remains remarkably humble.", "Büyük başarısına rağmen son derece alçakgönüllü kalmaya devam ediyor."],
["Hurdle", "engel", "HUR-duhl", "Financial difficulties were the biggest hurdle they had to overcome.", "Maddi sıkıntılar üstesinden gelmek zorunda kaldıkları en büyük engeldi."],
["Jeopardize", "tehlikeye atmak", "JEP-ur-dyz", "Do not do anything that might jeopardize your future career.", "Gelecekteki kariyerinizi tehlikeye atabilecek hiçbir şey yapmayın."],
["Jolt", "sarsıntı, şok etmek", "JOHLT", "The sudden news of the merger gave everyone a rude jolt.", "Birleşmeyle ilgili ani haber herkesi sert bir şekilde sarstı."],
["Juncture", "kritik kavşak, an", "JUNK-chur", "At this juncture, we cannot afford to make any mistakes.", "Bu kritik aşamada hiçbir hata yapma lüksümüz yok."],
["Hesitant", "tereddütlü, çekingen", "HEZ-uh-tuhnt", "She was hesitant to sign the new contract.", "Yeni sözleşmeyi imzalamakta tereddüt ediyordu."],
["Hazardous", "tehlikeli, riskli", "HAZ-uh-duhsuhzuu", "Driving in this heavy snow can be hazardous.", "Bu yoğun kar yağışında araba sürmek tehlikeli olabilir."],
["Hypothesis", "hipotez, varsayım", "hy-POTH-uh-sis", "The scientists tested their hypothesis in the lab.", "Bilim insanları laboratuvarda hipotezlerini test ettiler."],
["Hygienic", "hijyenik, temiz", "hy-JEE-nik", "It is important to keep the kitchen clean and hygienic.", "Mutfağı temiz ve hijyenik tutmak önemlidir."],
["Hyperglycemia", "yüksek kan şekeri", "hy-per-gly-SEE-mee-uh", "Severe hyperglycemia requires immediate medical attention.", "Şiddetli hiperglisemi acil tıbbi müdahale gerektirir."],
["Hereditary", "kalıtsal, irsi", "huh-RED-uh-ter-ee", "Some medical conditions are purely hereditary.", "Bazı tıbbi durumlar tamamen kalıtsaldır."],
["Juvenescent", "gençleşen, gençlik kazanan", "joo-vuh-NES-uhnt", "She felt juvenescent after starting her daily yoga routine.", "Günlük yoga rutinine başladıktan sonra kendini gençleşmiş hissetti."],
["Deforestation", "ormansızlaşma", "dee-for-uh-STAY-shun", "Deforestation poses a major threat to global biodiversity.", "Ormansızlaşma, küresel biyolojik çeşitliliğe büyük bir tehdit oluşturmaktadır."],
["Drought", "kuraklık", "drout", "The prolonged drought ruined the crops in the region.", "Uzun süren kuraklık, bölgedeki ekinleri mahvetti."],
["Desertification", "çölleşme", "dih-zur-tuh-fuh-KAY-shun", "Climate change accelerates desertification in dry areas.", "İklim değişikliği kurak bölgelerde çölleşmeyi hızlandırıyor."],
["Dusk", "alacakaranlık", "dusk", "Many nocturnal animals start hunting at dusk.", "Birçok gececi hayvan alacakaranlıkta avlanmaya başlar."],
["Deciduous", "yaprak döken", "dih-SIJ-oo-us", "Deciduous forests look completely different in autumn.", "Yaprak döken ormanlar sonbaharda bambaşka görünür."],
["Fauna", "fauna, bir bölgenin hayvanlar alemi", "FAW-nuh", "The island is home to a unique and fragile fauna.", "Bu ada, benzersiz ve kırılgan bir faunaya ev sahipliği yapmaktadır."],
["Flora", "flora, bir bölgenin bitki örtüsü", "FLOH-ruh", "Spring rains revive the rich flora of the valley.", "Bahar yağmurları vadinin zengin fotosunu canlandırır."],
["Hostility", "Düşmanlık, saldırganlık", "ho-STIL-i-tee", "There was palpable hostility between the two rival colleagues.", "İki rakip meslektaş arasında elle tutulur bir düşmanlık vardı."],
["Bewilderment", "Şaşkınlık, akıl ermezlik", "bih-WIL-der-muhnt", "She stared at the strange modern art piece in utter bewilderment.", "Garip modern sanat eserine tam bir şaşkınlıkla baktı."],
["Deprivation", "Yoksunluk, mahrumiyet", "dep-ri-VAY-shuhn", "Sleep deprivation can severely affect emotional regulation.", "Uyku yoksunluğu duygusal düzenlemeyi ciddi şekilde etkileyebilir."],
["Hubris", "Kibir, aşırı gurur", "HYOO-bris", "His hubris prevented him from acknowledging his own emotional vulnerability.", "Kibiri, kendi duygusal kırılganlığını kabul etmesini engelledi."],
["Bereavement", "Yas, yakınını kaybetme acısı", "buh-REET-vuhnt", "Coping with bereavement requires immense patience and time.", "Yasla başa çıkmak büyük bir sabır ve zaman gerektirir."],
["Dysphoria", "Mutsuzluk, huzursuzluk hali", "dis-FAWR-ee-uh", "Seasonal changes can sometimes trigger mild dysphoria.", "Mevsimsel değişiklikler bazen hafif bir huzursuzluk halini tetikleyebilir."],
["Heartache", "Gönül sızısı, derin üzüntü", "HAHRT-ayk", "The sudden breakup caused him months of quiet heartache.", "Ani ayrılık ona aylar süren sessiz bir gönül sızısı yaşattı."],
["Waver", "tereddüt etmek, kararsız kalmak", "WAY-ver", "He did not waver when making the difficult decision.", "Zor kararı verirken tereddüt etmedi."],
["Wield", "etkili şekilde kullanmak, yönetmek", "weeld", "She knows how to wield her influence for positive change.", "Etkisini olumlu değişim için nasıl etkili bir şekilde kullanacağını biliyor."],
["Wry", "alaycı, mizahi", "ry", "He gave a wry smile after hearing the unexpected news.", "Beklenmedik haberi duyunca alaycı bir gülümseme yansıttı."],
["Insight", "kavrayış, derin içgörü", "IN-syt", "Her comments provided great insight into the project.", "Onun yorumları projeye dair harika bir kavrayış sağladı."],
["Impediment", "engel, zorluk", "im-PED-uh-muhnt", "Language barriers can be a major impediment in daily communication.", "Dil bariyerleri günlük iletişimde büyük bir engel olabilir."],
["Inevitable", "kaçınılmaz", "in-EV-i-tuh-buhl", "Change is an inevitable part of every workplace.", "Değişim, her iş yerinin kaçınılmaz bir parçasıdır."],
["Intricate", "karmaşık, ayrıntılı", "IN-tri-kuht", "They discussed the intricate details of the plan.", "Planın karmaşık detaylarını tartıştılar."],
["Grief", "Derin üzüntü, yas", "grief", "She felt a deep sense of grief after losing her pet.", "Evcil hayvanını kaybettikten sonra derin bir yas hissetti."],
["Guilt", "Suçluluk duygusu", "gilt", "He was overwhelmed by guilt for lying to his friend.", "Arkadaşına yalan söylediği için suçluluk duygusuyla boğuşuyordu."],
["Gloom", "Karamsarlık, kasvet", "gloom", "A sense of gloom filled the room as they heard the bad news.", "Kötü haberi duyduklarında odada bir kasvet havası oluştu."],
["Gratification", "Tatmin, hoşnutluk", "grat-uh-fi-KAY-shuhn", "Instant gratification rarely leads to long-term happiness.", "Anlık tatmin nadiren uzun vadeli mutluluğa yol açar."],
["Grumble", "Söylenmek, şikayet etmek", "gruhm-buhl", "He always finds a reason to grumble about the weather.", "Hava durumu hakkında söylenmek için her zaman bir neden bulur."],
["Giggle", "Kıkırdamak", "gig-uhl", "The children began to giggle during the quiet lecture.", "Çocuklar sessiz ders sırasında kıkırdamaya başladılar."],
["Unsettled", "Huzursuz, kararsız", "uhn-SET-uhld", "She felt unsettled after watching the scary movie.", "Korkunç filmi izledikten sonra kendini huzursuz hissetti."],
["Itinerary", "seyahat programı", "eye-TIN-uh-rer-ee", "We need to update our travel itinerary before tomorrow.", "Yarın öncesinde seyahat programımızı güncellememiz gerekiyor."],
["Nomadic", "göçebe", "noh-MAD-ik", "They lived a nomadic lifestyle, traveling across the steppes.", "Bozkırlar boyunca seyahat ederek göçebe bir yaşam tarzı sürdurdüler."],
["Rugged", "engebeli, sarp", "RUG-id", "The hikers explored the rugged terrain of the mountains.", "Doğa yürüyüşü yapanlar dağların engebeli arazisini keşfettiler."],
["Navigation", "yön bulma, navigasyon", "nav-i-GAY-shuhn", "Good navigation skills are essential for sailing.", "Yelken açmak için iyi yön bulma becerileri esastır."],
["Remote", "uzak, sakin", "ri-MOHT", "They booked a cabin in a remote valley.", "Uzak bir vadide bir kulübe rezervasyonu yaptırdılar."],
["Isolate", "izole etmek, soyutlamak", "EYE-suh-layt", "The small island is isolate from the mainland.", "Küçük ada anakaradan izole durumdadır."],
["Relocate", "yer değiştirmek, taşınmak", "ree-loh-KAYT", "The family decided to relocate to a coastal town.", "Aile sahil kasabasına taşınmaya karar verdi."],
["Masterpiece", "başyapıt", "MAS-ter-pees", "This painting is considered the artist's greatest masterpiece.", "Bu tablo, sanatçının en büyük başyapıtı olarak kabul edilir."],
["Utterance", "söz, ifade", "UT-ər-əns", "Every poetic utterance in the book carries deep emotion.", "Kitaptaki her şiirsel ifade derin bir duygu taşır."],
["Exposition", "sergi, fuar", "ek-spuh-ZISH-un", "The modern art exposition opens downtown tomorrow.", "Modern sanat sergisi yarın şehir merkezinde açılıyor."],
["Unabridged", "kısaltılmamış", "un-uh-BRIJD", "She prefers reading unabridged classical novels.", "O, kısaltılmamış klasik romanları okumayı tercih eder."],
["Monologue", "tek kişilik konuşma, monolog", "MON-uh-log", "The dramatic monologue in the third act was unforgettable.", "Üçüncü perdedeki dramatik monolog unutulmazdı."],
["Utopian", "ütopik", "yoo-TOH-pee-un", "The novel describes a utopian society governed by artists.", "Roman, sanatçılar tarafından yönetilen ütopik bir toplumu anlatır."],
["Elegance", "zariflik, zarafet", "EL-i-gans", "Her writing style is known for its remarkable elegance.", "Yazı tarzı olağanüstü zarafetiyle tanınır."],
["Cybersecurity", "Siber güvenlik", "sahy-ber-si-kyur-i-tee", "Cybersecurity is crucial for protecting sensitive scientific data.", "Siber güvenlik, hassas bilimsel verileri korumak için çok önemlidir."],
["Cryogenics", "Kriyojenik (düşük sıcaklık bilimi)", "krahy-uh-jen-iks", "Cryogenics plays a key role in modern space exploration.", "Kriyojenik, modern uzay araştırmalarında kilit bir rol oynar."],
["Cryptographic", "Şifreleme ile ilgili", "krip-tuh-graf-ik", "The researcher used cryptographic algorithms to secure the network.", "Araştırmacı ağı güvence altına almak için şifreleme algoritmaları kullandı."],
["Kinetics", "Kinetik, hareket bilimi", "ki-net-iks", "Chemical kinetics helps us understand how fast reactions occur.", "Kimyasal kinetik, reaksiyonların ne kadar hızlı gerçekleştiğini anlamamıza yardımcı olur."],
["Decentralized", "Merkeziyetsiz", "dee-sen-truh-lahyzd", "Decentralized networks improve data sharing among scientists.", "Merkeziyetsiz ağlar, bilim insanları arasında veri paylaşımını iyileştirir."],
["Divergence", "Iraksama, ayrışma", "dih-vur-juhns", "The divergence in their theories sparked a major scientific debate.", "Teorilerindeki ayrışma büyük bir bilimsel tartışma başlattı."],
["Karyotype", "Karyotip, kromozom dizilimi", "kar-ee-uh-tahyp", "A karyotype analysis can reveal genetic abnormalities.", "Karyotip analizi genetik anormallikleri ortaya çıkarabilir."],
["Fetter", "Kısıtlamak, pranga vurmak", "FET-ər", "Strict laws can fetter the freedom of speech in some cases.", "Katı yasalar bazı durumlarda ifade özgürlüğünü kısıtlayabilir."],
["Juristic", "Hukuki, hukuksal", "jʊ-RIS-tik", "The agreement was analyzed from a strict juristic perspective.", "Anlaşma katı bir hukuki perspektiften analiz edildi."],
["Bane", "Bela, başa bela olan şey", "bān", "Corruption is often considered the bane of a fair society.", "Yolsuzluk genellikle adil bir toplumun belası olarak kabul edilir."],
["Forfeit", "Hakkını kaybetmek, müsadere etmek", "Fȯr-fət", "Criminals may forfeit their right to vote.", "Suçlular oy verme haklarını kaybedebilirler."],
["Judicature", "Yargı sistemi, adliye", "JOO-di-kə-chər", "The independent judicature ensures the rule of law.", "Bağımsız yargı sistemi hukuk devleti ilkesini garanti eder."],
["Blasphemy", "Kutsala saygısızlık, dine küfür", "BLAS-fə-mē", "The old law against blasphemy was finally abolished.", "Dine saygısızlıkla ilgili eski yasa nihayet yürürlükten kaldırıldı."],
["Furtive", "Gizli, sinsi", "FÉR-tiv", "He made a furtive glance at the confidential documents.", "Gizli belgelere sinsi bir bakış attı."],
["Telemetry", "uzaktan veri iletimi", "tə-LEM-ə-trē", "The rocket sent valuable telemetry data back to the base.", "Roket, merkeze değerli uzaktan veri iletimi verileri gönderdi."],
["Vigilance", "dikkat, uyanıklık", "VIJ-ə-ləns", "Cyber security requires constant vigilance against new threats.", "Siber güvenlik, yeni tehditlere karşı sürekli dikkat gerektirir."],
["Replicate", "kopyalamak, tıpkısını üretmek", "REP-lə-kayt", "Scientists tried to replicate the experiment in another lab.", "Bilim insanları deneyi başka bir laboratuvarda kopyalamaya çalıştı."],
["Transcript", "döküm, yazılı metin", "TRAN-skript", "The software generated a text transcript of the audio recording.", "Yazılım, ses kaydının yazılı metin dökümünü oluşturdu."],
["Validate", "doğrulamak, geçerli kılmak", "VAL-ə-dayt", "Tests were conducted to validate the software algorithm.", "Yazılım algoritmasını doğrulamak için testler yapıldı."],
["Rupture", "patlama, yırtılma", "RUP-chər", "High pressure can cause the pipeline to rupture.", "Yüksek basınç boru hattının patlamasına neden olabilir."],
["Threshold", "eşik", "THRESH-hold", "The sensor triggers an alarm when temperature exceeds the threshold.", "Sıcaklık eşiği aştığında sensör bir alarm tetikler."],
["Sojourn", "geçici kalış, konaklama", "SO-jurn", "Our brief sojourn in the mountain village was refreshing.", "Dağ köyündeki kısa konaklamamız tazeleyiciydi."],
["Sartorial", "giyim kuşamla ilgili", "sar-TOR-ee-ul", "Milan is famous for its sartorial elegance and fashion.", "Milano, giyim kuşam zarafeti ve modasıyla ünlüdür."],
["Bucolic", "kırsal, pastoral", "byoo-KOL-ik", "We enjoyed the bucolic landscape during our train ride.", "Tren yolculuğumuz sırasında kırsal manzaranın tadını çıkardık."],
["Strait", "boğaz (su yolu)", "strayt", "The ship navigated carefully through the narrow strait.", "Gemi dar boğazdan dikkatle geçti."],
["Scenic", "manzaralı, doğa güzelliği olan", "SEE-nik", "We chose the scenic route along the coastal cliffs.", "Kıyı kayalıkları boyunca uzanan manzaralı rotayı seçtik."],
["Basepath", "ana rota, taban yolu", "BAYS-path", "Hikers gathered at the basePath before climbing the peak.", "Yürüyüşçüler zirveye tırmanmadan önce ana rotada toplandı."],
["Submerged", "sular altında kalmış, batık", "sub-MERJD", "The ancient ruins remained submerged beneath the lake.", "Antik kalıntılar gölün altında sulara gömülü kaldı."],
["Cardiovascular", "kalp ve damar sistemi ile ilgili", "kär-dē-ō-vas-kyə-lər", "Regular cardiovascular exercise keeps your heart strong.", "Düzenli kardiyovasküler egzersiz kalbinizi güçlü tutar."],
["Contamination", "kirlenme, bulaşma", "kən-tam-ə-nā-shən", "Pure water prevents bacterial contamination in food preparation.", "Saf su, gıda hazırlığında bakteriyel bulaşmayı önler."],
["Chronic", "kronik, uzun süren", "krän-ik", "Yoga helps many people manage chronic back pain.", "Yoga, birçok insanın kronik sırt ağrısıyla başa çıkmasına yardımcı olur."],
["Calories", "kalori", "kal-ə-rēz", "Burning extra calories through walking is great for wellness.", "Yürüyüş yaparak ekstra kalori yakmak zindelik için harikadır."],
["Convalescence", "iyileşme dönemi, nekahat", "kän-və-les-əns", "Proper nutrition speeds up convalescence after a major surgery.", "Doğru beslenme büyük bir ameliyat sonrası iyileşme dönemini hızlandırır."],
["Cholesterol", "kolesterol", "kə-les-tə-rôl", "Eating oats can help lower unhealthy cholesterol levels.", "Yulaf yemek, sağlıksız kolesterol seviyelerini düşürmeye yardımcı olabilir."],
["Immunity", "bağışıklık", "i-myü-nə-tē", "Vitamin C is known for boosting natural immunity.", "C vitamini doğal bağışıklığı güçlendirmesiyle bilinir."],
["Monolith", "tek parça büyük taş yapı veya anıt", "MA-nuh-lith", "The modernist museum is a stark concrete monolith.", "Modernist müze, sade bir beton monolittir."],
["Minimalism", "sadeliği ve az sayıda unsuru savunan tasarım akımı", "MI-nuh-muh-li-zum", "Minimalism defines the interior design of the apartment.", "Minimalizm, dairenin iç tasarımını tanımlar."],
["Mezzanine", "ara kat, asma kat", "ME-zuh-neen", "The library features a cozy reading area on the mezzanine.", "Kütüphanenin asma katında rahat bir okuma alanı bulunmaktadır."],
["Mullion", "pencere veya cam cephe bölme çubuğu", "MUL-yun", "The historic windows retain their original stone mullions.", "Tarihi pencereler orijinal taş bölme çubuklarını korumaktadır."],
["Modulation", "mimaride biçim veya hacimlerin uyumlu değişimi", "mah-juh-LAY-shun", "The facade has a subtle modulation of light and shadow.", "Cephe, ışık ve gölgenin zarif bir biçimsel değişimine sahiptir."],
["Gable", "üçgen çatı alnı, kalkan duvarı", "GAY-bul", "The traditional cottage has a steeply pitched gable.", "Geleneksel kır evinin dik açılı bir çatı alın duvarı vardır."],
["Grid", "düzenli çizgi ağı, ızgara planı", "GRID", "Urban planners laid out the city on a strict grid.", "Şehir plancıları şehri katı bir ızgara planına göre yerleştirdi."],
["Solipsism", "yalnızca kendi zihninin varlığından emin olabilme felsefi görüşü", "SO-lip-siz-əm", "His philosophical argument dangerously bordered on solipsism.", "Felsefi argümanı tehlikeli bir şekilde solipsizme (tekçiliğe) dayanıyordu."],
["Sentimental", "aşırı duygusal, hatıralara düşkün", "sen-tuh-MEN-tuhl", "She keeps old letters for sentimental reasons.", "Eski mektupları duygusal nedenlerle saklıyor."],
["Stigma", "toplumsal damga, utanç kaynağı", "STIG-muh", "We need to remove the social stigma attached to mental health issues.", "Ruh sağlığı sorunlarına yapıştırılan toplumsal damgayı kaldırmalıyız."],
["Sorrow", "derin keder, üzüntü", "SAR-oh", "She could not hide her deep sorrow after the loss.", "Kayıp sonrası derin kederini saklayamadı."],
["Ebullient", "coşkulu, neşeden kabına sığmayan", "ih-BUL-yuhnt", "The children were ebullient upon hearing the good news.", "Çocuklar güzel haberi duyunca çok coşkuluydular."],
["Somber", "karanlık, kasvetli, ağırbaşlı", "SOM-ber", "A somber mood filled the room as they discussed the trauma.", "Travmayı tartışırken odada kasvetli bir hava hâkimdi."],
["Solace", "teselli, avuntu", "SOL-is", "Art can provide immense solace during hard psychological times.", "Sanat, zor psikolojik zamanlarda büyük bir teselli sağlayabilir."],
["Garnish", "süslemek, garnitür", "GAHR-nish", "She chose to garnish the soup with fresh herbs.", "Çorbayı taze otlarla süslemeyi seçti."],
["Nurturing", "besleyen, gelişimini destekleyen", "NUR-chuh-ring", "A nurturing environment helps children learn faster.", "Destekleyici bir ortam çocukların daha hızlı öğrenmesine yardımcı olur."],
["Gerrymandering", "seçim sınırlarıyla hileli oynamak", "JER-ee-man-der-ing", "The politicians were accused of gerrymandering.", "Politikacılar seçim sınırlarıyla hileli oynamakla suçlandı."],
["Jubilation", "büyük sevinç, coşku", "joo-buh-LAY-shun", "There was great jubilation after the final whistle.", "Son düdükten sonra büyük bir sevinç yaşandı."],
["Glitch", "ufak aksaklık, teknik hata", "glich", "A minor glitch caused the website to crash.", "Ufak bir aksaklık web sitesinin çökmesine neden oldu."],
["Noxious", "zararlı, zehirli", "NOK-shus", "The factory emitted noxious fumes into the air.", "Fabrika havaya zararlı gazlar saldı."],
["Jettison", "elden çıkarmak, fırlatıp atmak", "JET-ih-zun", "The company decided to jettison the failed project.", "Şirket başarısız projeyi elden çıkarmaya karar verdi."],
["Malaise", "Genel bir huzursuzluk veya keyifsizlik hali", "mə-LAYZ", "He could not shake off the unexplained malaise he felt all morning.", "Tüm sabah hissettiği açıklanamayan keyifsizliği üzerinden atamadı."],
["Morose", "Asık suratlı, huysuz, pesimist", "mə-ROHS", "After receiving the bad news, he remained morose and silent in the corner.", "Kötü haberi aldıktan sonra köşe de asık suratlı ve sessiz kaldı."],
["Mirth", "Neşe, şenlik, eğlence", "MERTH", "The room was filled with laughter and innocent mirth.", "Oda kahkaha ve masum bir neşeyle doluydu."],
["Miffed", "Hafifçe alınmış, gücenmiş", "MIFT", "She was slightly miffed because nobody asked for her opinion.", "Kimse onun fikrini sormadığı için hafifçe gücenmişti."],
["Bewilder", "Şaşırtmak, aklını karıştırmak", "bi-WIL-dər", "Complex psychological theories often bewilder beginners in the field.", "Karmaşık psikoloji teorileri genellikle alandaki yeni başlayanların kafasını karıştırır."],
["Blissful", "Mutluluk dolu, huzurlu", "BLIS-fəl", "They spent a blissful weekend away from the stress of city life.", "Şehir hayatının stresinden uzak, mutluluk dolu bir hafta sonu geçirdiler."],
["Buoyant", "Neşeli, hayata olumlu bakan, dirençli", "BOY-ənt", "Despite the setbacks, her buoyant personality helped her stay positive.", "Yaşadığı aksiliklere rağmen neşeli kişiliği pozitif kalmasını sağladı."],
["Cellular", "hücresel", "SEL-yə-lər", "Cellular damage can be repaired by proper nutrition and rest.", "Hücresel hasar, uygun beslenme ve dinlenme ile onarılabilir."],
["Chronicled", "kaydedilmiş, kroniği tutulmuş", "KRON-ih-kəld", "The patient's recovery process was carefully chronicled by her physician.", "Hastanın iyileşme süreci doktoru tarafından dikkatle kaydedildi."],
["Circadian", "sirkadiyen, 24 saatlik biyolojik ritim", "sər-KAY-dEE-ən", "A healthy circadian rhythm improves both sleep quality and overall well-being.", "Sağlıklı bir sirkadiyen ritim, hem uyku kalitesini hem de genel sağlığı iyileştirir."],
["Coagulation", "pıhtılaşma", "koʊ-ag-yə-LAY-shən", "Vitamin K plays a vital role in blood coagulation during an injury.", "K Vitamini, bir yaralanma sırasında kanın pıhtılaşmasında hayati bir rol oynar."],
["Collagen", "kolajen, bağ dokusu proteini", "KOL-ə-jən", "Collagen supplements are widely used to maintain skin elasticity and joint health.", "Kolajen takviyeleri, cilt elastikiyetini ve eklem sağlığını korumak için yaygın olarak kullanılır."],
["Comatose", "komada, bilinci kapalı", "KOM-ə-toʊs", "The injured driver remained comatose for several weeks after the accident.", "Yaralı sürücü kazadan sonra birkaç hafta komada kaldı."],
["Cytokine", "sitokin, bağışıklık sistemi sinyal molekülü", "SY-tə-kyne", "Inflammation occurs when white blood cells release a specific cytokine.", "Akyuvarlar belirli bir sitokin salgıladığında iltihaplanma meydana gelir."],
["Retaliation", "misilleme, öç alma", "rɪ-ˌta-lē-ˈā-shən", "The country launched an attack in retaliation for the border violation.", "Ülke, sınır ihlaline misilleme olarak bir saldırı başlattı."],
["Dissent", "aykırı görüş, muhalefet", "dɪ-ˈsent", "There is growing dissent among citizens regarding the new tax policy.", "Yeni vergi politikasıyla ilgili vatandaşlar arasında artan bir muhalefet var."],
["Grievance", "şikayet, yakınılan durum", "ˈgrē-vən(t)s", "Workers filed a formal grievance against the management.", "İşçiler yönetim aleyhine resmi bir şikayette bulundu."],
["Ratification", "onaylama, tasdik", "ˌra-tə-fə-ˈkā-shən", "The treaty requires the ratification of all member states.", "Anlaşma, tüm üye devletlerin onayını gerektirir."],
["Dispute", "anlaşmazlık, ihtilaf", "dɪ-ˈspyūt", "The land dispute between the two neighbors went to court.", "İki komşu arasındaki arazi anlaşmazlığı mahkemeye intikal etti."],
["Gentrification", "soylulaştırma (eski semtlerin yenilenmesi süreci)", "ˌjen-trə-fə-ˈkā-shən", "Rapid gentrification has forced many local residents to move out.", "Hızlı soylulaştırma, birçok yerli sakinini taşınmaya mecbur bıraktı."],
["Revoke", "iptal etmek, yürürlükten kaldırmak", "rɪ-ˈvōk", "The judge threatened to revoke his driver license.", "Yargıç, onun sürücü belgesini iptal etmekle tehdit etti."],
["Diversification", "çeşitlendirme", "daɪ-vɜːr-sə-fɪ-ˈkeɪ-ʃən", "Diversification of the investment portfolio reduces overall risk.", "Yatırım portföyünün çeşitlendirilmesi genel riski azaltır."],
["Deficit", "açık, bütçe açığı", "ˈdef-ɪ-sɪt", "The company reported a severe budget deficit this quarter.", "Şirket bu çeyrekte ciddi bir bütçe açığı bildirdi."],
["Divestment", "yatırımı geri çekme, elden çıkarma", "daɪ-ˈvest-mənt", "The firm announced the divestment of its non-core assets.", "Firma, ana faaliyete dahil olmayan varlıklarını elden çıkardığını duyurdu."],
["Valuation", "değerleme, kıymet takdiri", "væl-ju-ˈeɪ-ʃən", "An independent valuation of the startup was conducted.", "Girişim için bağımsız bir değerleme yapıldı."],
["Kachunk", "kasa veya ödeme sesi", "kə-ˈtʃʌŋk", "The register made a kachunk sound as the cash drawer opened.", "Para çekmecesi açıldığında yazar kasa bir ses çıkardı."],
["Venture", "girişim, riskli yatırım", "ˈven-tʃər", "They funded a new tech venture in Silicon Valley.", "Silikon Vadisi'nde yeni bir teknoloji girişimini finanse ettiler."],
["Delegation", "yetki devri, heyet", "del-ɪ-ˈɡeɪ-ʃən", "Effective delegation is essential for a busy manager.", "Etkili yetki devri, meşgul bir yönetici için esastır."],
["Haughty", "kibirli, gururlu", "HAW-tee", "His haughty attitude alienated his colleagues.", "Onun kibirli tavrı iş arkadaşlarını uzaklaştırdı."],
["Flustered", "kafası karışmış, telaşlı", "FLUS-tərd", "She became flustered when asked unexpected questions.", "Beklenmedik sorular sorulduğunda kafası karıştı."],
["Wistful", "özlem dolu, hüzünlü", "WIST-fəl", "He cast a wistful glance at his childhood home.", "Çocukluk evine hüzünlü bir bakış attı."],
["Forlorn", "kimsesiz, zavallı, terk edilmiş", "fər-LORN", "The stray dog looked so forlorn in the rain.", "Sokak köpeği yağmurda o kadar zavallı görünüyordu ki."],
["Frenetic", "çılgın, telaşlı, meşakkatli", "frə-NET-ik", "The frenetic pace of city life can cause anxiety.", "Şehir hayatının çılgın temposu kaygıya neden olabilir."],
["Wince", "yüzünü buruşturmak, irkilmek", "WINS", "She let out a wince of pain as the doctor examined her knee.", "Doktor dizini muayene ederken acıyla yüzünü buruşturdu."],
["Hapless", "talihsiz, şanssız", "HAP-ləs", "The hapless tourist lost his wallet on his first day.", "Talihsiz turist ilk gününde cüzdanını kaybetti."],
["Wrought", "işlenmiş, dövülmüş", "rawt", "The balcony features intricate wrought iron railings.", "Balkonda karmaşık desenli ferforje korkuluklar yer alıyor."],
["Niche", "niş, oyuk, özel alan", "neesh", "A small statue was placed inside the wall niche.", "Duvar nişinin içine küçük bir heykeltıraşlık eseri yerleştirilmişti."],
["Warp", "eğrilmek, bükülmek", "wawrp", "Excessive moisture can cause wooden panels to warp over time.", "Aşırı nem, ahşap panellerin zamanla eğrilmesine neden olabilir."],
["Kitsch", "değersiz ve zevksiz sanat eseri", "kich", "The interior design borders on kitsch with its bright plastic furnishings.", "İç mekan tasarımı, parlak plastik mobilyalarıyla kitsch sınırlarında geziniyor."],
["Wainscot", "ahşap duvar kaplaması", "WAYN-skut", "Dark wood wainscot adds warmth to the traditional dining room.", "Koyu ahşap duvar kaplaması geleneksel yemek odasına sıcaklık katıyor."],
["Knot", "odun gözü, düğüm", "not", "Natural wood knots add character to the custom table.", "Doğal ahşap budakları özel yapım masaya karakter katıyor."],
["Nexus", "odak noktası, bağlantı", "NEK-sus", "The central atrium serves as the architectural nexus of the building.", "Merkezi atriyum, binanın mimari odak noktası olarak hizmet veriyor."],
["Vagabond", "başıboş gezgin", "VA-gə-bɒnd", "The vagabond traveled across Europe with only a small backpack.", "Başıboş gezgin, yalnızca küçük bir sırt çantasıyla Avrupa'yı dolaştı."],
["Verdant", "yeşillik, bitki örtüsü zengin", "Vɜːr-dənt", "We hiked through the verdant valleys of the northern region.", "Kuzey bölgesinin yeşillik vadilerinden yürüyerek geçtik."],
["Vicinity", "civar, yakın çevre", "və-SIN-ə-ti", "Are there any good restaurants in the vicinity of the hotel?", "Otelin civarında iyi bir restoran var mı?"],
["Voyage", "uzun deniz veya uzay yolculuğu", "VOI-ɪdʒ", "Their sea voyage across the Atlantic took nearly three weeks.", "Atlantik üzerindeki deniz yolculukları neredeyse üç hafta sürdü."],
["Vortex", "girdap, hortum", "Vɔːr-teks", "The boat was suddenly caught in a powerful river vortex.", "Tekne aniden güçlü bir nehir girdabına kapıldı."],
["Nomad", "göçebe", "NO-mæd", "Desert nomads move constantly to find fresh water for their animals.", "Çöl göçebeleri hayvanları için temiz su bulmak amacıyla sürekli hareket eder."],
["Nook", "bucak, kuytu köşe", "nʊk", "We found a quiet nook on the island to watch the sunset.", "Adada gün batımını izlemek için sessiz bir kuytu köşe bulduk."],
["Reassure", "biri̇ni̇ teselli̇ etmek, güvence vermek", "ri-ə-SHUR", "She tried to reassure him before the interview.", "Görüşmeden önce onu teselli etmeye çalıştı."],
["Routinely", "düzenli olarak, mutat şeKi̇lde", "roo-TEEN-lee", "We routinely check the system for errors.", "Sistemi hatalar için düzenli olarak kontrol ediyoruz."],
["Emphasise", "vurgulamak, üstünde durmak", "EM-fuh-syz", "The teacher will emphasise the main points.", "Öğretmen ana noktaları vurgulayacak."],
["Endorse", "onaylamak, destelemek", "en-DORS", "Many experts endorse this healthy diet plan.", "Birçok uzman bu sağlıklı diyet planını destekliyor."],
["Deter", "caydırmak, vazgeçirmek", "di-TUR", "High prices might deter customers from buying.", "Yüksek fiyatlar müşterileri satın almaktan caydırabilir."],
["Elicit", "ortaya çıKarmak, bilgi almak", "i-LIS-it", "The question helped to elicit honest answers.", "Soru dürüst cevapların ortaya çıkmasına yardımcı oldu."],
["Reconcile", "uzlaştırmak, arayı düzeltmek", "REK-uhn-syl", "They managed to reconcile after a long argument.", "Uzun bir tartışmanın ardından uzlaşmayı başardılar."],
["Proportion", "oran, orantı", "prə-POR-shən", "The proportion of the windows creates a harmonious facade.", "Pencerelerin oranı uyumlu bir cephe oluşturuyor."],
["Piazza", "meydan, piazza", "pee-AT-sə", "A central piazza connects the different commercial zones.", "Merkezi bir meydan farklı ticari bölgeleri birbirine bağlıyor."],
["Perspective", "perspektif, bakış açısı", "pər-SPEK-tiv", "The drawing uses a two-point perspective technique.", "Çizim iki kaçış noktalı perspektif tekniğini kullanıyor."],
["Polychrome", "çok renkli", "PAH-lee-krohm", "The interior features striking polychrome tiles.", "İç mekanda dikkat çekici çok renkli karolar yer alıyor."],
["Portal", "anıtsal kapı, portal", "POR-təl", "The grand stone portal welcomes visitors into the cathedral.", "Görkemli taş portal ziyaretçileri katedralin içine karşılıyor."],
["Urbanization", "kentleşme", "ər-bə-nə-ZAY-shən", "Rapid urbanization is reshaping our modern cities.", "Hızlı kentleşme modern şehirlerimizi yeniden şekillendiriyor."],
["Upholstery", "döşemelik kumaş", "up-HOH-lə-stree", "The designer selected velvet upholstery for the armchairs.", "Tasarımcı koltuklar için kadife döşemelik kumaş seçti."],
["Remuneration", "ücret, maaş", "ri-myü-nə-REY-shən", "The executives negotiated a higher remuneration package for the upcoming year.", "Yöneticiler, gelecek yıl için daha yüksek bir ücret paketi konusunda müzakere etti."],
["Recession", "ekonomik durgunluk, resesyon", "ri-SESH-ən", "Many small businesses struggled to survive during the global recession.", "Birçok küçük işletme küresel durgunluk sırasında hayatta kalmakta zorlandı."],
["Reimbursement", "masraf karşılığı ödeme, geri ödeme", "ree-im-BÙRS-mənt", "Employees must submit their receipts to get a travel expense reimbursement.", "Çalışanlar seyahat masrafı iadesi alabilmek için fişlerini teslim etmelidir."],
["Ration", "pay, tayın, kısıtlı miktar", "RASH-ən", "The company had to ration its office supplies due to budget cuts.", "Şirket bütçe kesintileri nedeniyle ofis malzemelerini kısıtlı kullanmak zorunda kaldı."],
["Redundancy", "işten çıkarma, fazlalık", "ri-DÜN-dən-see", "He received a generous severance pay after the structural redundancy.", "Yapısal işten çıkarmanın ardından kendisine cömert bir kıdem tazminatı ödendi."],
["Rivalry", "rekabet, çekişme", "RĪ-vəl-ree", "Fierce rivalry between the two tech giants led to lower prices for consumers.", "İki teknoloji devi arasındaki kıyasıya rekabet, tüketiciler için daha düşük fiyatlara yol açtı."],
["Rebate", "indirim, iade", "REE-beyt", "Customers can claim a tax rebate on energy-efficient home appliances.", "Müşteriler enerji tasarruflu ev aletlerinde vergi iadesi talep edebilirler."],
["Litigation", "dava açma, yargı yolu", "li-ti-GAY-shuhn", "The company tried to avoid costly litigation.", "Şirket masraflı davalardan kaçınmaya çalıştı."],
["Legislation", "yasama, kanunlar", "lej-isl-AY-shuhn", "New legislation aims to protect consumer rights.", "Yeni mevzuat tüketici haklarını korumayı amaçlamaktadır."],
["Loopholes", "yasal boşluklar", "LOOP-hohlz", "Lawyers found loopholes in the tax system.", "Avukatlar vergi sisteminde yasal boşluklar buldu."],
["Legitimate", "meşru, yasal", "li-JIT-uh-mit", "Citizens have legitimate concerns about privacy.", "Vatandaşların gizlilik konusunda meşru endişeleri var."],
["Vindication", "aklanma, haklı çıkma", "vin-di-KAY-shuhn", "The court ruling brought full vindication for the activist.", "Mahkeme kararı aktivist için tam bir aklanma sağladı."],
["Veto", "veto etmek", "VEE-toh", "The president decided to veto the controversial bill.", "Başkan tartışmalı tasarıyı veto etmeye karar verdi."],
["Vigilante", "kanunsuz adalet arayan kişi", "vij-uh-LAN-tee", "Police warned citizens against taking the law into vigilante hands.", "Polis vatandaşları kendi adaletini aramaya karşı uyardı."],
["Therapeutic", "tedavi edici, iyileştirici", "ther-uh-PYOO-tik", "Yoga has therapeutic benefits for both mind and body.", "Yoga, hem zihin hem de beden için tedavi edici faydalara sahiptir."],
["Sympathetic", "sempatik, anlayışlı", "sim-puh-THET-ik", "She was very sympathetic when I told her about my health issues.", "Sağlık sorunlarımdan bahsettiğimde oldukça anlayışlıydı."],
["Toxicity", "toksisite, zehirlilik", "tok-SIS-i-tee", "Doctors monitored the toxicity levels in the patient's blood.", "Doktorlar hastanın kanındaki toksisite seviyelerini izlediler."],
["Sedative", "sakinleştirici, yatıştırıcı", "SED-uh-tiv", "The doctor gave her a mild sedative before the surgery.", "Doktor ameliyattan önce ona hafif bir sakinleştirici verdi."],
["Stamina", "dayanıklılık, direnç", "STAM-uh-nuh", "Running marathons requires great physical and mental stamina.", "Maraton koşmak büyük bir fiziksel ve zihinsel dayanıklılık gerektirir."],
["Symptom", "belirti, semptom", "SIM-tuhm", "A persistent cough is a common symptom of this illness.", "İnatçı bir öksürük bu hastalığın yaygın bir belirtisidir."],
["Kinesiology", "kineziyoloji, hareket bilimi", "ki-nee-zee-OL-uh-jee", "She studies kinesiology to understand how muscles function.", "Kasların nasıl çalıştığını anlamak için kineziyoloji okuyor."],
["Vexation", "Can sıkıntısı, öfke", "vek-SAY-shun", "He could not hide his vexation at the delay.", "Gecikmedeki can sıkıntısını gizleyemedi."],
["Nostalgic", "Nostaljik, özlem dolu", "nos-TAL-jik", "Old photos always make her feel nostalgic.", "Eski fotoğraflar her zaman ona nostaljik hissettirir."],
["Frenzy", "Aşırı heyecan, çılgınlık hali", "FREN-zee", "The unexpected news threw the office into a frenzy.", "Beklenmeyen haber ofisi tam bir çılgınlık haline soktu."],
["Validation", "Onaylanma, değer görme hissi", "val-i-DAY-shun", "She sought emotional validation from her friends.", "Arkadaşlarından duygusal onay arıyordu."],
["Nihilism", "Hiççilik, hiçbir şeye inanmama durumu", "NY-hil-iz-um", "His teenage poetry reflected a deep sense of nihilism.", "Ergenlik dönemi şiirleri derin bir hiççilik duygusunu yansıtıyordu."],
["Floundering", "Ne yapacağını bilememe, bocalama", "FLOWN-der-ing", "She felt like she was floundering emotionally after the breakup.", "Ayrılıktan sonra duygusal olarak bocaladığını hissediyordu."],
["Neutrality", "Tarafsızlık, duygusuzluk", "noo-TRAL-i-tee", "He maintained emotional neutrality during the argument.", "Tartışma sırasında duygusal tarafsızlığını korudu."],
["Auditing", "hesap denetimi", "AW-di-ting", "The annual auditing of the company finances is mandatory.", "Şirket finansalının yıllık denetimi zorunludur."],
["Arbitrage", "fiyat farkından kâr etme", "AR-bi-trahj", "Arbitrage opportunities in the market disappeared quickly.", "Pazardaki arbitraj fırsatları hızla ortadan kayboldu."],
["Amortization", "borç veya maliyeti zamana yayarak eritme", "a-mor-ti-ZAY-shun", "The amortization schedule outlines the loan payments.", "Amortisman tablosu kredi ödemelerini özetlemektedir."],
["Aggregation", "veri toplama ve birleştirme", "a-gri-GAY-shun", "Data aggregation helps analysts spot market trends.", "Veri toplama, analistlerin piyasa trendlerini fark etmesine yardımcı olur."],
["Allocation", "kaynak tahsisi", "a-lo-KAY-shun", "Budget allocation requires careful planning.", "Bütçe tahsisi dikkatli planlama gerektirir."],
["Appraisal", "değerleme, kıymet biçme", "a-PREY-zul", "A professional appraisal of the property was conducted.", "Mülkün profesyonel bir değerlemesi yapıldı."],
["Recapitalization", "yeniden sermayelendirme", "ree-ka-pi-tuh-li-ZAY-shun", "The struggling firm needed a quick recapitalization.", "Zor durumdaki şirketin acil bir yeniden sermayelendirmeye ihtiyacı vardı."],
["Tantalize", "birini bir şeyle heveslendirip mahrum bırakmak", "TAN-tuh-lyz", "The smell of fresh pastries began to tantalize everyone in the room.", "Taze hamur işlerinin kokusu odadaki herkesi cezbetmeye başladı."],
["Winsome", "tatlı ve sevimli", "WIN-sum", "She won the audience over with her winsome smile.", "Sevimli gülümsemesiyle dinleyicileri kazandı."],
["Impetuous", "düşünmeden yapılan, aceleci", "im-PECH-oo-us", "His impetuous decision to quit his job surprised us all.", "İşinden ayrılma yönündeki aceleci kararı hepimizi şaşırtti."],
["Trenchant", "keskin ve etkili (eleştiri vb.)", "TREN-chuhnt", "The critic wrote a trenchant review of the new movie.", "Eleştirmen yeni film hakkında keskin bir inceleme yazdı."],
["Inept", "beceriksiz, yetersiz", "in-EPT", "His inept handling of the crisis made matters worse.", "Krizi beceriksizce yönetmesi işleri daha da kötüleştirdi."],
["Tenuous", "zayıf, çok ince (bağlantı vb.)", "TEN-yoo-us", "There is only a tenuous link between the two events.", "İki olay arasında yalnızca zayıf bir bağlantı var."],
["Incorporate", "bütünleştirmek, dahil etmek", "in-KOR-puh-rayt", "We should incorporate these suggestions into the plan.", "Bu önerileri plana dahil etmeliyiz."]
].filter((v,i,a)=>a.findIndex(x=>x[0].toLowerCase()===v[0].toLowerCase())===i)
 .map(([english,meaning,pronunciation,example,translation])=>({english,meaning,pronunciation,example,translation}));

const getLearned = () => {
  try { return new Set(JSON.parse(localStorage.getItem("vf-learned") || "[]")); }
  catch { return new Set(); }
};
const getSprintBest = () => {
  const val = Number(localStorage.getItem("vf-sprint-best") || "0");
  return Number.isFinite(val) && val > 0 ? val : 0;
};

const SRS_INTERVALS_MS = [
  6 * 3600 * 1000,       // Seviye 1 -> 6 saat
  24 * 3600 * 1000,      // Seviye 2 -> 1 gün
  3 * 24 * 3600 * 1000,  // Seviye 3 -> 3 gün
  7 * 24 * 3600 * 1000   // Seviye 4 -> 7 gün
];

const getSrs = () => {
  try { return JSON.parse(localStorage.getItem("vf-srs") || "{}"); }
  catch { return {}; }
};
const getMistakes = () => {
  try { return new Set(JSON.parse(localStorage.getItem("vf-mistakes") || "[]")); }
  catch { return new Set(); }
};

let learned = getLearned();
let srsMap = getSrs();
let mistakes = getMistakes();
let quizNo = 0;
let score = 0;
let answered = false;
let currentQuiz = null;
let quizMode = "classic"; // "classic" | "cloze" | "sprint" | "mistakes"
let currentQuestionType = "classic"; // "classic" | "cloze"

// Sprint durumu
let sprintRunning = false;
let sprintTimeLeft = 60;
let sprintTimer = null;
let sprintNextTimer = null;
let sprintScore = 0;
let sprintWrong = 0;
let sprintStreak = 0;
let sprintMaxStreak = 0;
let sprintBest = getSprintBest();
const DAILY_GOAL = 5;

function getDayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getYesterdayKey() {
  const dt = new Date();
  dt.setDate(dt.getDate() - 1);
  return getDayKey(dt);
}

const getActivity = () => {
  try {
    const raw = JSON.parse(localStorage.getItem("vf-activity") || "{}");
    return {
      date: typeof raw.date === "string" ? raw.date : getDayKey(),
      words: Array.isArray(raw.words) ? raw.words : [],
      streak: Number.isFinite(raw.streak) ? raw.streak : 0,
      lastStreakDate: typeof raw.lastStreakDate === "string" ? raw.lastStreakDate : ""
    };
  } catch {
    return { date: getDayKey(), words: [], streak: 0, lastStreakDate: "" };
  }
};

let activity = getActivity();

function syncActivityDay() {
  const today = getDayKey();
  if (activity.date !== today) {
    activity.date = today;
    activity.words = [];
    localStorage.setItem("vf-activity", JSON.stringify(activity));
  }
}

function recordDailyActivity(english) {
  syncActivityDay();
  const today = getDayKey();
  if (english && !activity.words.includes(english)) {
    activity.words.push(english);
  }
  if (activity.words.length >= DAILY_GOAL && activity.lastStreakDate !== today) {
    activity.streak = activity.lastStreakDate === getYesterdayKey() ? activity.streak + 1 : 1;
    activity.lastStreakDate = today;
  }
  localStorage.setItem("vf-activity", JSON.stringify(activity));
  renderDailyGoal();
}

function renderDailyGoal() {
  syncActivityDay();
  const today = getDayKey();
  const yesterday = getYesterdayKey();
  const count = activity.words.length;
  const shownStreak =
    activity.lastStreakDate === today || activity.lastStreakDate === yesterday ? activity.streak : 0;

  const textEl = $("daily-goal-text");
  const barEl = $("daily-goal-bar");
  const streakEl = $("daily-streak-pill");
  const cardEl = $("daily-goal-card");
  if (!textEl || !barEl || !streakEl || !cardEl) return;

  textEl.textContent = count >= DAILY_GOAL
    ? `${count} / ${DAILY_GOAL} kelime • Hedef tamam!`
    : `${count} / ${DAILY_GOAL} farklı kelime`;
  barEl.style.width = `${Math.min(100, (count / DAILY_GOAL) * 100)}%`;
  streakEl.textContent = `🔥 ${shownStreak} gün seri`;
  cardEl.classList.toggle("done", count >= DAILY_GOAL);
}


const $ = id => document.getElementById(id);

const CARDS_PAGE_SIZE = 50;
let cardsLimit = CARDS_PAGE_SIZE;
let cardSearch = "";
let cardLevel = "all"; // "all" | "basic" | "advanced"
let hideLearned = false;

function getWordLevel(word) {
  return WORDS.indexOf(word) < 640 ? "basic" : "advanced";
}

function getFilteredCards() {
  const q = cardSearch.trim().toLowerCase();
  return WORDS.filter(w => {
    if (cardLevel !== "all" && getWordLevel(w) !== cardLevel) return false;
    if (hideLearned && learned.has(w.english)) return false;
    if (q && !w.english.toLowerCase().includes(q) && !w.meaning.toLowerCase().includes(q)) return false;
    return true;
  });
}

function renderWordCards() {
  const filtered = getFilteredCards();
  const visible = filtered.slice(0, cardsLimit);
  $("word-list").replaceChildren(...visible.map(row));

  const countEl = $("cards-count");
  if (countEl) {
    countEl.textContent = filtered.length
      ? `Gösterilen: ${visible.length} / ${filtered.length} kelime`
      : "Aramana uygun kelime bulunamadı.";
  }

  const moreBtn = $("load-more-cards");
  if (moreBtn) {
    const remaining = filtered.length - visible.length;
    moreBtn.classList.toggle("hidden", remaining <= 0);
    if (remaining > 0) {
      moreBtn.textContent = `Daha fazla göster (+${Math.min(CARDS_PAGE_SIZE, remaining)})`;
    }
  }
}

function currentIndex() {
  return Math.floor(Date.now() / 3600000) % WORDS.length;
}

function stopSpeech() {
  if (!("speechSynthesis" in window)) return;
  try {
    if (speechSynthesis.speaking || speechSynthesis.pending) {
      speechSynthesis.cancel();
    }
  } catch {}
}

function speak(text) {
  const clean = String(text || "").trim();
  if (!clean) return;
  if (!("speechSynthesis" in window)) {
    alert("Bu tarayıcı seslendirmeyi desteklemiyor.");
    return;
  }
  stopSpeech();
  try {
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = "en-US";
    u.rate = 0.88;
    u.onerror = () => stopSpeech();
    speechSynthesis.speak(u);
  } catch {}
}

function saveLearningMeta() {
  localStorage.setItem("vf-srs", JSON.stringify(srsMap));
  localStorage.setItem("vf-mistakes", JSON.stringify([...mistakes]));
  updateMistakeBadges();
}

function updateMistakeBadges() {
  const count = mistakes.size;
  const tabCount = $("mistakes-count");
  if (tabCount) tabCount.textContent = String(count);
  const reviewBtn = $("review-mistakes-btn");
  if (reviewBtn) {
    reviewBtn.textContent = `Hatalarımı Çalış (${count})`;
    reviewBtn.classList.toggle("hidden", count === 0);
  }
}

function recordSrsResult(english, isCorrect) {
  const prev = srsMap[english] || { level: 1, nextReview: Date.now() };
  if (isCorrect) {
    const nextLevel = learned.has(english) ? Math.min(4, (prev.level || 0) + 1) : (prev.level || 1);
    srsMap[english] = {
      level: nextLevel,
      nextReview: Date.now() + SRS_INTERVALS_MS[nextLevel - 1]
    };
    mistakes.delete(english);
    recordDailyActivity(english);
  } else {
    srsMap[english] = {
      level: 1,
      nextReview: Date.now()
    };
    mistakes.add(english);
  }
  saveLearningMeta();
}

function formatDueText(entry) {
  if (!entry) return { text: "Yeni • Tekrar zamanı", due: true };
  const diff = entry.nextReview - Date.now();
  if (diff <= 0) return { text: `S${entry.level} • Tekrar zamanı`, due: true };
  const hours = Math.ceil(diff / 3600000);
  if (hours < 24) return { text: `S${entry.level} • ${hours} sa sonra`, due: false };
  const days = Math.ceil(hours / 24);
  return { text: `S${entry.level} • ${days} gün sonra`, due: false };
}

function save() {
  localStorage.setItem("vf-learned", JSON.stringify([...learned]));
  saveLearningMeta();
  renderProgress();
  renderLists();
}
function exportBackup() {
  const payload = {
    app: "VocaFlow",
    version: 1,
    exportedAt: new Date().toISOString(),
    learned: [...learned],
    srs: srsMap,
    mistakes: [...mistakes],
    sprintBest,
    activity
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `vocaflow-yedek-${getDayKey()}.json`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  $("backup-status").textContent = "Yedek dosyası indirildi.";
}

function importBackupFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result || "{}"));
      if (!data || typeof data !== "object" || !Array.isArray(data.learned)) {
        throw new Error("Geçersiz yedek formatı.");
      }

      const validWords = new Set(WORDS.map(w => w.english));
      learned = new Set(data.learned.filter(x => validWords.has(x)));

      const cleanSrs = {};
      if (data.srs && typeof data.srs === "object") {
        for (const [k, v] of Object.entries(data.srs)) {
          if (validWords.has(k) && v && typeof v === "object") {
            cleanSrs[k] = {
              level: Math.min(4, Math.max(1, Number(v.level) || 1)),
              nextReview: Number(v.nextReview) || Date.now()
            };
          }
        }
      }
      srsMap = cleanSrs;

      mistakes = new Set(
        Array.isArray(data.mistakes) ? data.mistakes.filter(x => validWords.has(x)) : []
      );

      const bestVal = Number(data.sprintBest || 0);
      if (Number.isFinite(bestVal) && bestVal >= 0) {
        sprintBest = bestVal;
        localStorage.setItem("vf-sprint-best", String(sprintBest));
      }

      if (data.activity && typeof data.activity === "object") {
        activity = {
          date: typeof data.activity.date === "string" ? data.activity.date : getDayKey(),
          words: Array.isArray(data.activity.words)
            ? data.activity.words.filter(x => validWords.has(x))
            : [],
          streak: Number.isFinite(data.activity.streak) ? data.activity.streak : 0,
          lastStreakDate: typeof data.activity.lastStreakDate === "string" ? data.activity.lastStreakDate : ""
        };
        localStorage.setItem("vf-activity", JSON.stringify(activity));
      }

      save();
            renderDaily();
      renderDailyGoal();
      updateSprintHud();
      $("backup-status").textContent = `Yedek yüklendi: ${learned.size} öğrenilen kelime.`;
    } catch {
      $("backup-status").textContent = "Hata: Geçerli bir VocaFlow yedek (.json) dosyası seç.";
    } finally {
      $("import-backup").value = "";
    }
  };
  reader.readAsText(file);
}

$("export-backup").onclick = exportBackup;
$("import-backup").addEventListener("change", e => importBackupFile(e.target.files?.[0]));

function renderDaily() {
  const w = WORDS[currentIndex()];
  $("hour-label").textContent = new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
  $("daily-word").textContent = w.english;
  $("daily-pron").textContent = w.pronunciation;
  $("daily-meaning").textContent = w.meaning;
  $("daily-example").textContent = w.example;
  $("daily-translation").textContent = w.translation;
  $("learn-btn").disabled = learned.has(w.english);
  $("learn-btn").textContent = learned.has(w.english) ? "✓  Öğrenildi" : "✓  Öğrendim";
}

function renderProgress() {
  $("progress-text").textContent = `${learned.size} / ${WORDS.length}`;
  $("progress-bar").style.width = `${(learned.size / WORDS.length) * 100}%`;
}

function row(w) {
  const el = document.createElement("div");
  el.className = "word-row";
  const info = document.createElement("div");
  info.className = "word-info";
  const b = document.createElement("b");
  b.textContent = w.english;
  const s = document.createElement("small");
  s.textContent = w.meaning;
  info.append(b, s);
  const sound = document.createElement("button");
  sound.className = "icon-btn";
  sound.type = "button";
  sound.textContent = "🔊";
  sound.onclick = () => speak(w.english);
  el.append(info, sound);
  if (learned.has(w.english)) {
    const mark = document.createElement("span");
    mark.className = "learned-mark";
    mark.textContent = "✓";
    el.append(mark);
  }
  return el;
}

function reviewRow(w) {
  const el = document.createElement("div");
  el.className = "word-row";

  const info = document.createElement("div");
  info.className = "word-info";
  const b = document.createElement("b");
  b.textContent = w.english;
  const s = document.createElement("small");
  s.textContent = w.meaning;

  const meta = formatDueText(srsMap[w.english]);
  const badge = document.createElement("span");
  badge.className = `srs-badge${meta.due ? " due" : ""}`;
  badge.textContent = meta.text;

  info.append(b, s, badge);

  const actions = document.createElement("div");
  actions.className = "review-actions";

  const sound = document.createElement("button");
  sound.className = "icon-btn";
  sound.type = "button";
  sound.textContent = "🔊";
  sound.onclick = () => speak(w.english);

  const okBtn = document.createElement("button");
  okBtn.className = "icon-btn good";
  okBtn.type = "button";
  okBtn.title = "Hatırladım";
  okBtn.textContent = "✓";
  okBtn.onclick = () => {
    recordSrsResult(w.english, true);
    renderLists();
  };

  const retryBtn = document.createElement("button");
  retryBtn.className = "icon-btn retry";
  retryBtn.type = "button";
  retryBtn.title = "Tekrar et";
  retryBtn.textContent = "↺";
  retryBtn.onclick = () => {
    recordSrsResult(w.english, false);
    renderLists();
  };

  actions.append(sound, okBtn, retryBtn);
  el.append(info, actions);
  return el;
}

function renderLists() {
  renderWordCards();

  const now = Date.now();
  const learnedWords = WORDS.filter(w => learned.has(w.english)).sort((a, b) => {
    const na = srsMap[a.english]?.nextReview ?? 0;
    const nb = srsMap[b.english]?.nextReview ?? 0;
    return na - nb;
  });

  const dueCount = learnedWords.filter(w => (srsMap[w.english]?.nextReview ?? 0) <= now).length;
  const dueInfo = $("review-due-info");
  if (dueInfo) {
    dueInfo.textContent = learnedWords.length
      ? `Tekrar zamanı gelen: ${dueCount} / ${learnedWords.length} kelime`
      : "Öğrendiğin kelimeleri aralıklı tekrar ile pekiştir.";
  }

  $("review-list").replaceChildren(...learnedWords.map(reviewRow));
  $("empty-review").style.display = learnedWords.length ? "none" : "block";
  updateMistakeBadges();
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeOptionKey(val) {
  return String(val || "").trim().toLowerCase();
}

function editDistance(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function getWordMaskHint(english) {
  return `${english[0]}${"_".repeat(Math.max(1, english.length - 1))} (${english.length} harf)`;
}

function buildUniqueOptions(target, field) {
  const seen = new Set([normalizeOptionKey(target[field])]);
  const distractors = [];
  for (const w of shuffle(WORDS)) {
    if (w === target) continue;
    const key = normalizeOptionKey(w[field]);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    distractors.push(w);
    if (distractors.length === 3) break;
  }
  return shuffle([target, ...distractors]);
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function maskExampleWord(word) {
  const eng = word.english;
  const ex = word.example;
  const patterns = [new RegExp(`\\b${escapeRegExp(eng)}[a-zA-Z]*\\b`, "i")];
  if (eng.length > 3 && /y$/i.test(eng)) {
    const stem = escapeRegExp(eng.slice(0, -1));
    patterns.push(new RegExp(`\\b${stem}(?:ies|ied|ier|iest|ily|ying)\\b`, "i"));
  }
  if (eng.length > 3 && /e$/i.test(eng)) {
    const stem = escapeRegExp(eng.slice(0, -1));
    patterns.push(new RegExp(`\\b${stem}(?:ing|ed|es|er|est|able|ation)\\b`, "i"));
  }
  for (const re of patterns) {
    const match = ex.match(re);
    if (match) {
      const idx = match.index;
      return {
        before: ex.slice(0, idx),
        matched: match[0],
        after: ex.slice(idx + match[0].length)
      };
    }
  }
  return null;
}

function updateSprintHud() {
  $("sprint-time").textContent = String(sprintTimeLeft);
  $("sprint-streak").textContent = String(sprintStreak);
  $("sprint-best").textContent = String(sprintBest);
  $("sprint-time-pill").classList.toggle("danger", sprintRunning && sprintTimeLeft <= 10);
}

function stopSprintTimers() {
  if (sprintTimer !== null) {
    clearInterval(sprintTimer);
    sprintTimer = null;
  }
  if (sprintNextTimer !== null) {
    clearTimeout(sprintNextTimer);
    sprintNextTimer = null;
  }
}

function renderSprintIdle(message = "") {
  $("write-form").classList.add("hidden");
  $("write-input").value = "";
  $("write-input").disabled = true;
  $("write-form").querySelector(".write-submit-btn").disabled = true;
  stopSprintTimers();
  stopSpeech();
  sprintRunning = false;
  sprintTimeLeft = 60;
  sprintScore = 0;
  sprintWrong = 0;
  sprintStreak = 0;
  sprintMaxStreak = 0;
  updateSprintHud();

  $("quiz-mode-label").textContent = "60 SN SPRINT";
  $("quiz-number").textContent = "00";
  $("quiz-word").textContent = "Hazır mısın?";
  $("speak-quiz").classList.add("hidden");
  $("cloze-box").classList.add("hidden");
  $("quiz-question").textContent = "60 saniye içinde olabildiğince çok soruyu doğru yanıtla.";
  $("quiz-options").replaceChildren();
  $("quiz-feedback").textContent = message;
  $("next-question").classList.add("hidden");
  $("sprint-summary").classList.add("hidden");
  $("sprint-start").classList.remove("hidden");
}

function finishSprint() {
  stopSprintTimers();
  stopSpeech();
  sprintRunning = false;
  answered = true;
  if (sprintScore > sprintBest) {
    sprintBest = sprintScore;
    localStorage.setItem("vf-sprint-best", String(sprintBest));
  }
  updateSprintHud();

  $("quiz-options").replaceChildren();
  $("next-question").classList.add("hidden");
  $("sprint-start").classList.add("hidden");
  $("speak-quiz").classList.add("hidden");
  $("cloze-box").classList.add("hidden");
  $("quiz-word").textContent = `${sprintScore} Doğru`;
  $("quiz-question").textContent = "60 saniyelik sprint tamamlandı.";
  $("quiz-feedback").textContent = "";
  $("sprint-summary-text").textContent =
    `Doğru: ${sprintScore} • Yanlış: ${sprintWrong} • En yüksek seri: ${sprintMaxStreak} • Rekor: ${sprintBest}`;
  $("sprint-summary").classList.remove("hidden");
}

function startSprint() {
  stopSprintTimers();
  stopSpeech();
  sprintRunning = true;
  sprintTimeLeft = 60;
  sprintScore = 0;
  sprintWrong = 0;
  sprintStreak = 0;
  sprintMaxStreak = 0;
  quizNo = 0;
  updateSprintHud();

  $("sprint-start").classList.add("hidden");
  $("sprint-summary").classList.add("hidden");
  newQuiz();

  sprintTimer = setInterval(() => {
    sprintTimeLeft -= 1;
    if (sprintTimeLeft <= 0) {
      sprintTimeLeft = 0;
      finishSprint();
      return;
    }
    updateSprintHud();
  }, 1000);
}

function setQuizMode(mode) {
  if (sprintRunning) {
    stopSprintTimers();
    sprintRunning = false;
  }
  stopSpeech();
  quizMode = mode;
  quizNo = 0;

  // Yazılı cevap alanı yalnızca kendi modunda kullanılabilir.
  const writeForm = $("write-form");
  const writeInput = $("write-input");
  const writeSubmit = writeForm.querySelector(".write-submit-btn");
  if (mode !== "write") {
    writeForm.classList.add("hidden");
    writeInput.value = "";
    writeInput.disabled = true;
    writeSubmit.disabled = true;
  } else {
    writeInput.disabled = false;
    writeSubmit.disabled = false;
  }

  document.querySelectorAll(".mode-tab").forEach(tab => {
    const active = tab.dataset.mode === mode;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", active ? "true" : "false");
  });

  $("sprint-hud").classList.toggle("hidden", mode !== "sprint");

  if (mode === "classic") {
    $("quiz-subtitle").textContent = "Doğru Türkçe anlamı bul.";
    $("sprint-start").classList.add("hidden");
    $("sprint-summary").classList.add("hidden");
    newQuiz();
  } else if (mode === "cloze") {
    $("quiz-subtitle").textContent = "Örnek cümledeki boşluğu doğru İngilizce kelimeyle tamamla.";
    $("sprint-start").classList.add("hidden");
    $("sprint-summary").classList.add("hidden");
    newQuiz();
    } else if (mode === "mistakes") {
    $("quiz-subtitle").textContent = "Yanlış yaptığın kelimeleri tekrar ederek temizle.";
    $("sprint-start").classList.add("hidden");
    $("sprint-summary").classList.add("hidden");
    newQuiz();
  } else if (mode === "write") {
    $("quiz-subtitle").textContent = "Türkçe anlamından İngilizce kelimeyi yazarak hatırla.";
    $("sprint-start").classList.add("hidden");
    $("sprint-summary").classList.add("hidden");
    newQuiz();
  } else {
    $("quiz-subtitle").textContent = "Zamana karşı hızlı kelime ve bağlam testi.";
    renderSprintIdle();
  }
}

function newQuiz() {
  if (quizMode === "sprint" && !sprintRunning) {
    renderSprintIdle();
    return;
  }

  stopSpeech();
  answered = false;
  $("write-form").classList.add("hidden");

  let pool = WORDS;
  if (quizMode === "mistakes") {
    pool = WORDS.filter(w => mistakes.has(w.english));
    if (pool.length === 0) {
      $("quiz-mode-label").textContent = "HATALARIM";
      $("quiz-number").textContent = "00";
      $("quiz-word").textContent = "Tebrikler!";
      $("speak-quiz").classList.add("hidden");
      $("cloze-box").classList.add("hidden");
      $("quiz-question").textContent = "Hata defterinde bekleyen kelime kalmadı.";
      $("quiz-options").replaceChildren();
      $("quiz-feedback").textContent = "Yeni hatalar olduğunda burada görünecek.";
      $("next-question").classList.add("hidden");
      return;
    }
  }

  const candidates = pool.length > 1 ? pool.filter(w => w !== currentQuiz) : pool;
  currentQuiz = candidates[Math.floor(Math.random() * candidates.length)];

  if (quizMode === "write") {
    currentQuestionType = "write";
    $("quiz-mode-label").textContent = "YAZARAK CEVAPLA";
    $("quiz-number").textContent = String(quizNo + 1).padStart(2, "0");
    $("quiz-word").textContent = currentQuiz.meaning;
    $("speak-quiz").classList.add("hidden");
    $("cloze-box").classList.add("hidden");
    $("quiz-question").textContent = `İpucu: ${getWordMaskHint(currentQuiz.english)}`;
    $("quiz-options").replaceChildren();
    $("quiz-feedback").textContent = "";
    $("next-question").classList.add("hidden");
    $("sprint-summary").classList.add("hidden");

    const form = $("write-form");
    const input = $("write-input");
    form.classList.remove("hidden");
    input.value = "";
    input.disabled = false;
    input.classList.remove("correct", "wrong");
    form.querySelector(".write-submit-btn").disabled = false;
    setTimeout(() => input.focus(), 50);
    return;
  }

  if (quizMode === "cloze") {
    currentQuestionType = "cloze";
  } else if (quizMode === "sprint") {
    currentQuestionType = quizNo % 2 === 1 ? "cloze" : "classic";
  } else {
    currentQuestionType = "classic";
  }

  const isCloze = currentQuestionType === "cloze";
  const optionField = isCloze ? "english" : "meaning";
  const options = buildUniqueOptions(currentQuiz, optionField);

  $("quiz-number").textContent = String(quizNo + 1).padStart(2, "0");
  $("quiz-feedback").textContent = "";
  $("next-question").classList.add("hidden");
  $("sprint-summary").classList.add("hidden");

  if (isCloze) {
    const masked = maskExampleWord(currentQuiz);
    $("quiz-mode-label").textContent = quizMode === "sprint" ? "SPRINT • BAĞLAM" : "BAĞLAMDA TAMAMLA";
    $("quiz-word").textContent = "Boşluğu doldur";
    $("speak-quiz").classList.add("hidden");
    $("cloze-box").classList.remove("hidden");

    const sentenceEl = $("cloze-sentence");
    sentenceEl.replaceChildren();
    if (masked) {
      const blank = document.createElement("span");
      blank.className = "cloze-blank";
      blank.textContent = "_____";
      sentenceEl.append(document.createTextNode(masked.before), blank, document.createTextNode(masked.after));
    } else {
      sentenceEl.textContent = currentQuiz.example;
    }
    $("cloze-hint").textContent = `İpucu: ${currentQuiz.translation}`;
    $("quiz-question").textContent = "Cümleye uygun İngilizce kelime hangisidir?";
  } else {
    $("quiz-mode-label").textContent =
      quizMode === "sprint" ? "SPRINT • KLASİK" :
      quizMode === "mistakes" ? "HATALARIM" : "KELİME TESTİ";
    $("quiz-word").textContent = currentQuiz.english;
    $("speak-quiz").classList.remove("hidden");
    $("cloze-box").classList.add("hidden");
    $("quiz-question").textContent = "Bu kelimenin Türkçe anlamı nedir?";
  }

  const holder = $("quiz-options");
  holder.replaceChildren();

  options.forEach(w => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.textContent = w[optionField];
    btn.onclick = () => {
      if (answered) return;
      if (quizMode === "sprint" && !sprintRunning) return;
      answered = true;

      const ok = w === currentQuiz;
      if (ok) {
        score++;
        $("score").textContent = score;
      }
      recordSrsResult(currentQuiz.english, ok);

      const correctText = currentQuiz[optionField];
      [...holder.children].forEach(c => {
        c.disabled = true;
        if (normalizeOptionKey(c.textContent) === normalizeOptionKey(correctText)) {
          c.classList.add("correct");
        }
      });
      if (!ok) btn.classList.add("wrong");

      if (isCloze) {
        const blankEl = $("cloze-sentence").querySelector(".cloze-blank");
        if (blankEl) blankEl.textContent = currentQuiz.english;
        $("speak-quiz").classList.remove("hidden");
      }

      if (quizMode === "sprint") {
        if (ok) {
          sprintScore++;
          sprintStreak++;
          if (sprintStreak > sprintMaxStreak) sprintMaxStreak = sprintStreak;
          $("quiz-feedback").textContent = `Doğru! (+1) • Seri: ${sprintStreak}`;
        } else {
          sprintWrong++;
          sprintStreak = 0;
          $("quiz-feedback").textContent = `Yanlış • Doğrusu: ${correctText}`;
        }
        updateSprintHud();
        sprintNextTimer = setTimeout(() => {
          sprintNextTimer = null;
          if (!sprintRunning || quizMode !== "sprint") return;
          quizNo++;
          newQuiz();
        }, 450);
      } else {
        $("quiz-feedback").textContent = ok
          ? `Harika! Doğru cevap.${isCloze ? ` (${currentQuiz.meaning})` : ""}`
          : `Doğru cevap: ${correctText}${isCloze ? ` (${currentQuiz.meaning})` : ""}`;
        $("next-question").classList.remove("hidden");
      }
    };
    holder.append(btn);
  });
}

document.querySelectorAll(".nav-item").forEach(btn =>
  btn.addEventListener("click", () => {
    const targetTab = btn.dataset.tab;
    if (targetTab !== "quiz" && sprintRunning) {
      renderSprintIdle("Sekme değiştirildiği için sprint durduruldu.");
    } else {
      stopSpeech();
    }
    document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("selected", b === btn));
    document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === targetTab));
    if (targetTab === "quiz" && !currentQuiz && quizMode !== "sprint") {
      newQuiz();
    }
  })
);

document.querySelectorAll(".mode-tab").forEach(tab =>
  tab.addEventListener("click", () => setQuizMode(tab.dataset.mode))
);

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopSpeech();
    if (sprintRunning) {
      renderSprintIdle("Sayfa arka plana alındığı için sprint durduruldu.");
    }
  }
});

window.addEventListener("pagehide", () => {
  stopSpeech();
  stopSprintTimers();
});

$("speak-daily").onclick = () => speak(WORDS[currentIndex()].english);
$("speak-quiz").onclick = () => {
  if (!currentQuiz) return;
  if (currentQuestionType === "cloze" || currentQuestionType === "write") {
    if (answered) speak(currentQuiz.example);
  } else {
    speak(currentQuiz.english);
  }
};
$("learn-btn").onclick = () => {
  const w = WORDS[currentIndex()];
  learned.add(w.english);
  if (!srsMap[w.english]) {
    srsMap[w.english] = { level: 1, nextReview: Date.now() + SRS_INTERVALS_MS[0] };
  }
  recordDailyActivity(w.english);
  save();
  renderDaily();
};
$("next-question").onclick = () => {
  quizNo++;
  newQuiz();
};
$("sprint-start").onclick = startSprint;
$("sprint-restart").onclick = startSprint;
$("review-mistakes-btn").onclick = () => {
  document.querySelector('.nav-item[data-tab="quiz"]')?.click();
  setQuizMode("mistakes");
};

$("write-form").addEventListener("submit", e => {
  e.preventDefault();
  if (answered || quizMode !== "write" || !currentQuiz) return;
  const input = $("write-input");
  const guess = normalizeOptionKey(input.value);
  if (!guess) return;

  answered = true;
  const target = normalizeOptionKey(currentQuiz.english);
  const dist = editDistance(guess, target);
  const nearMatch = dist === 1 && target.length >= 5;
  const ok = dist === 0 || nearMatch;

  input.disabled = true;
  $("write-form").querySelector(".write-submit-btn").disabled = true;
  input.classList.add(ok ? "correct" : "wrong");
  $("speak-quiz").classList.remove("hidden");

  if (ok) {
    score++;
    $("score").textContent = score;
  }
  recordSrsResult(currentQuiz.english, ok);

  $("quiz-feedback").textContent = dist === 0
    ? "Harika! Tam doğru yazdın."
    : nearMatch
      ? `Küçük yazım farkıyla doğru kabul edildi: ${currentQuiz.english}`
      : `Doğru yazılış: ${currentQuiz.english}`;
  $("next-question").classList.remove("hidden");
});

$("card-search").addEventListener("input", e => {
  cardSearch = e.target.value;
  cardsLimit = CARDS_PAGE_SIZE;
  renderWordCards();
});

document.querySelectorAll(".filter-chip").forEach(btn =>
  btn.addEventListener("click", () => {
    cardLevel = btn.dataset.level;
    cardsLimit = CARDS_PAGE_SIZE;
    document.querySelectorAll(".filter-chip").forEach(b => b.classList.toggle("active", b === btn));
    renderWordCards();
  })
);

$("hide-learned").addEventListener("change", e => {
  hideLearned = e.target.checked;
  cardsLimit = CARDS_PAGE_SIZE;
  renderWordCards();
});

$("load-more-cards").onclick = () => {
  cardsLimit += CARDS_PAGE_SIZE;
  renderWordCards();
};

function handleDeepLink() {
  const params = new URLSearchParams(location.search);
  const targetWord = (params.get("word") || "").trim();
  const targetTab = (params.get("tab") || "").trim();

  if (targetWord) {
    const match = WORDS.find(w => w.english.toLowerCase() === targetWord.toLowerCase());
    if (match) {
      cardSearch = match.english;
      cardLevel = "all";
      hideLearned = false;
      cardsLimit = CARDS_PAGE_SIZE;
      $("card-search").value = match.english;
      $("hide-learned").checked = false;
      document.querySelectorAll(".filter-chip").forEach(b => b.classList.toggle("active", b.dataset.level === "all"));
      renderWordCards();
      document.querySelector('.nav-item[data-tab="cards"]')?.click();
      return;
    }
  }
  if (targetTab && ["home", "cards", "quiz", "review"].includes(targetTab)) {
    document.querySelector(`.nav-item[data-tab="${targetTab}"]`)?.click();
  }
}


renderDaily();
renderProgress();
renderLists();
renderDailyGoal();
setQuizMode("classic");
handleDeepLink();
setInterval(() => {
  const before = $("daily-word").textContent;
  renderDaily();
  if (before !== $("daily-word").textContent) {
    stopSpeech();
  }
}, 30000);

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
