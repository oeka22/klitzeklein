/* Aufgaben der Hauptfiguren, je Gebäude mindestens fünf.
   Zeile: Art : Ding [: Anzahl] | Deutsch | English | Türkçe | Español | العربية
   suche   ein verlorenes Ding steckt irgendwo am Ort
   sammle  mehrere Dinge liegen herum
   bringe  ein Ding zur Figur bringen (ei! = gebraten)
   nutze   Dinge dieser Art antippen
   aus     alle Geräte dieser Art ausschalten
   hole    eine andere Figur herbringen */
const ROH={
'Oma Rosi':`
suche:brille|Ich finde meine Brille nicht mehr. Kannst du sie für mich suchen?|I can't find my glasses. Can you look for them?|Gözlüğümü bulamıyorum. Benim için arar mısın?|No encuentro mis gafas. ¿Las buscas por mí?|لا أجد نظارتي. هل تبحث عنها من أجلي؟
suche:schluessel|Ich habe meinen Hausschlüssel verloren. Hilfst du mir suchen?|I've lost my house key. Will you help me look?|Ev anahtarımı kaybettim. Aramama yardım eder misin?|He perdido la llave de casa. ¿Me ayudas a buscarla?|أضعت مفتاح البيت. هل تساعدني في البحث عنه؟
bringe:apfel|Ich möchte einen Kuchen backen. Bringst du mir einen Apfel?|I want to bake a cake. Will you bring me an apple?|Pasta yapmak istiyorum. Bana bir elma getirir misin?|Quiero hacer un pastel. ¿Me traes una manzana?|أريد أن أخبز كعكة. هل تحضر لي تفاحة؟
nutze:pflanze:3|Meine Pflanzen haben Durst. Gießt du drei davon?|My plants are thirsty. Will you water three of them?|Çiçeklerim susadı. Üç tanesini sular mısın?|Mis plantas tienen sed. ¿Riegas tres?|نباتاتي عطشى. هل تسقي ثلاثًا منها؟
aus:deckenlampe|Hier brennt überall Licht. Machst du alle Deckenlampen aus?|The lights are on everywhere. Will you turn off all the ceiling lamps?|Her yerde ışık yanıyor. Bütün tavan lambalarını kapatır mısın?|Hay luces encendidas por todas partes. ¿Apagas todas las lámparas del techo?|الأضواء مشتعلة في كل مكان. هل تطفئ كل مصابيح السقف؟
bringe:ei!|Ich hätte so gern ein Spiegelei. Brätst du mir eins und bringst es mir?|I'd love a fried egg. Will you fry one and bring it to me?|Canım sahanda yumurta çekti. Pişirip bana getirir misin?|Me apetece un huevo frito. ¿Me fríes uno y me lo traes?|أشتهي بيضة مقلية. هل تقلي واحدة وتحضرها لي؟`,
'Frau Lind':`
sammle:papier:5|Überall liegen Papierkugeln. Sammelst du fünf davon auf?|There are paper balls everywhere. Will you pick up five?|Her yerde kâğıt toplar var. Beş tanesini toplar mısın?|Hay bolas de papel por todas partes. ¿Recoges cinco?|كرات الورق في كل مكان. هل تجمع خمسًا منها؟
suche:buch|Mein Lieblingsbuch ist weg. Suchst du es für mich?|My favourite book is gone. Will you look for it?|En sevdiğim kitap kayboldu. Benim için arar mısın?|Mi libro favorito ha desaparecido. ¿Lo buscas por mí?|ضاع كتابي المفضل. هل تبحث عنه من أجلي؟
hole:Nuri|Nuri träumt wieder vor sich hin. Bringst du ihn zu mir?|Nuri is daydreaming again. Will you bring him to me?|Nuri yine hayallere dalmış. Onu bana getirir misin?|Nuri está otra vez en las nubes. ¿Me lo traes?|نوري شارد الذهن مرة أخرى. هل تحضره إليّ؟
nutze:tafel:1|Die Tafel muss vorbereitet werden. Tippst du sie einmal an?|The blackboard needs getting ready. Will you tap it once?|Tahtanın hazırlanması lazım. Ona bir kez dokunur musun?|Hay que preparar la pizarra. ¿La tocas una vez?|يجب تجهيز السبورة. هل تلمسها مرة واحدة؟
bringe:apfel|Ich habe mein Pausenbrot vergessen. Hast du einen Apfel für mich?|I forgot my lunch. Do you have an apple for me?|Öğle yemeğimi unuttum. Benim için bir elman var mı?|He olvidado mi almuerzo. ¿Tienes una manzana para mí?|نسيت طعام الاستراحة. هل لديك تفاحة لي؟
suche:pfeife|Ohne meine Trillerpfeife gibt es keine Pause. Findest du sie?|No break without my whistle. Can you find it?|Düdüğüm olmadan teneffüs yok. Bulabilir misin?|Sin mi silbato no hay recreo. ¿Lo encuentras?|لا استراحة بدون صافرتي. هل يمكنك إيجادها؟`,
'Theo':`
suche:schluessel|Ich habe den Schlüssel vom Kaufhaus verlegt. Hilfst du mir suchen?|I've misplaced the store key. Will you help me look?|Mağazanın anahtarını kaybettim. Aramama yardım eder misin?|He perdido la llave de la tienda. ¿Me ayudas a buscarla?|أضعت مفتاح المتجر. هل تساعدني في البحث؟
hole:Hilda|Frau Hilda wartet schon lange. Bringst du sie zu mir?|Hilda has been waiting a long time. Will you bring her to me?|Hilda Hanım uzun zamandır bekliyor. Onu bana getirir misin?|Hilda lleva mucho esperando. ¿Me la traes?|السيدة هيلدا تنتظر منذ وقت طويل. هل تحضرينها إليّ؟
sammle:papier:4|Die Kunden haben Kassenzettel verloren. Hebst du vier davon auf?|Customers have dropped their receipts. Will you pick up four?|Müşteriler fişlerini düşürmüş. Dört tanesini toplar mısın?|Los clientes han tirado los tiques. ¿Recoges cuatro?|أسقط الزبائن إيصالاتهم. هل تلتقط أربعة منها؟
bringe:hut|Ein Kunde möchte einen Strohhut. Bringst du mir einen?|A customer wants a straw hat. Will you bring me one?|Bir müşteri hasır şapka istiyor. Bana bir tane getirir misin?|Un cliente quiere un sombrero de paja. ¿Me traes uno?|زبون يريد قبعة قش. هل تحضر لي واحدة؟
nutze:spiegel:1|Ist der Spiegel sauber? Tipp ihn bitte einmal an.|Is the mirror clean? Please tap it once.|Ayna temiz mi? Lütfen bir kez dokun.|¿Está limpio el espejo? Tócalo una vez, por favor.|هل المرآة نظيفة؟ المسها مرة واحدة من فضلك.
suche:uhr|Meine Armbanduhr ist weg, und gleich ist Feierabend. Suchst du sie?|My watch is gone and it's almost closing time. Will you find it?|Saatim kayboldu, mesai de bitmek üzere. Arar mısın?|Mi reloj ha desaparecido y casi es hora de cerrar. ¿Lo buscas?|ضاعت ساعتي ووقت الإغلاق يقترب. هل تبحث عنها؟`,
'Frau Aydin':`
sammle:papier:5|Hier liegen lauter Einkaufszettel. Räumst du fünf davon weg?|There are shopping lists all over. Will you clear away five?|Her yerde alışveriş listeleri var. Beş tanesini kaldırır mısın?|Hay listas de la compra por el suelo. ¿Recoges cinco?|قوائم التسوق مبعثرة هنا. هل ترفع خمسًا منها؟
suche:schluessel|Der Kassenschlüssel ist verschwunden. Kannst du ihn finden?|The till key has vanished. Can you find it?|Kasanın anahtarı kayboldu. Bulabilir misin?|La llave de la caja ha desaparecido. ¿Puedes encontrarla?|اختفى مفتاح الصندوق. هل يمكنك إيجاده؟
hole:Herr Yildiz|Herr Yildiz hat sein Wechselgeld vergessen. Bringst du ihn zu mir?|Mr Yildiz forgot his change. Will you bring him to me?|Yildiz Bey para üstünü unuttu. Onu bana getirir misin?|El señor Yildiz olvidó su cambio. ¿Me lo traes?|نسي السيد يلدز باقي نقوده. هل تحضره إليّ؟
suche:tasche|Eine Kundin hat ihre Tasche liegen lassen. Suchst du sie?|A customer left her bag behind. Will you look for it?|Bir müşteri çantasını unutmuş. Arar mısın?|Una clienta olvidó su bolso. ¿Lo buscas?|نسيت زبونة حقيبتها. هل تبحث عنها؟
nutze:pflanze:2|Die Pflanzen lassen die Köpfe hängen. Gießt du zwei?|The plants are drooping. Will you water two?|Bitkiler boynunu bükmüş. İki tanesini sular mısın?|Las plantas están mustias. ¿Riegas dos?|النباتات ذابلة. هل تسقي اثنتين؟
bringe:tasse|Ich brauche dringend einen Tee. Bringst du mir eine Tasse?|I really need a cup of tea. Will you bring me a cup?|Acilen çay içmem lazım. Bana bir fincan getirir misin?|Necesito un té. ¿Me traes una taza?|أحتاج إلى الشاي بشدة. هل تحضر لي كوبًا؟`,
'Gärtner Hans':`
sammle:blatt:6|So viele Blätter! Sammelst du sechs davon auf?|So many leaves! Will you pick up six?|Ne çok yaprak var! Altı tanesini toplar mısın?|¡Cuántas hojas! ¿Recoges seis?|يا لكثرة الأوراق! هل تجمع ستًا منها؟
nutze:baum:2|Die Bäume brauchen Wasser. Gießt du zwei davon?|The trees need water. Will you water two?|Ağaçların suya ihtiyacı var. İki tanesini sular mısın?|Los árboles necesitan agua. ¿Riegas dos?|الأشجار تحتاج إلى الماء. هل تسقي اثنتين؟
suche:schluessel|Der Schlüssel vom Geräteschuppen ist weg. Findest du ihn?|The key to the tool shed is gone. Can you find it?|Alet kulübesinin anahtarı kayıp. Bulabilir misin?|Falta la llave del cobertizo. ¿La encuentras?|ضاع مفتاح مخزن الأدوات. هل تجده؟
hole:Pia|Pia soll sich mal ausruhen. Bringst du sie zu mir?|Pia should take a rest. Will you bring her to me?|Pia biraz dinlenmeli. Onu bana getirir misin?|Pia debería descansar. ¿Me la traes?|على بيا أن ترتاح قليلًا. هل تحضرها إليّ؟
sammle:blume:4|Ich binde einen Strauß. Pflückst du mir vier Blumen?|I'm making a bouquet. Will you pick four flowers for me?|Buket yapıyorum. Bana dört çiçek toplar mısın?|Hago un ramo. ¿Me recoges cuatro flores?|أصنع باقة. هل تقطف لي أربع زهرات؟
bringe:ball|Die Kinder wollen spielen. Bringst du mir einen Ball?|The children want to play. Will you bring me a ball?|Çocuklar oynamak istiyor. Bana bir top getirir misin?|Los niños quieren jugar. ¿Me traes una pelota?|الأطفال يريدون اللعب. هل تحضر لي كرة؟`,
'Rana':`
nutze:napf:2|Die Näpfe sind leer. Füllst du zwei davon?|The bowls are empty. Will you fill two?|Mama kapları boş. İki tanesini doldurur musun?|Los comederos están vacíos. ¿Llenas dos?|الأوعية فارغة. هل تملأ اثنين منها؟
suche:ball|Das Lieblingsspielzeug vom Hund ist weg. Suchst du den Ball?|The dog's favourite toy is gone. Will you look for the ball?|Köpeğin en sevdiği oyuncak kayıp. Topu arar mısın?|Falta el juguete favorito del perro. ¿Buscas la pelota?|ضاعت لعبة الكلب المفضلة. هل تبحث عن الكرة؟
bringe:moehre|Die Hasen lieben Möhren. Bringst du mir eine?|Rabbits love carrots. Will you bring me one?|Tavşanlar havuca bayılır. Bana bir tane getirir misin?|A los conejos les encantan las zanahorias. ¿Me traes una?|الأرانب تحب الجزر. هل تحضر لي واحدة؟
sammle:papier:4|Jemand hat Verpackungen fallen lassen. Hebst du vier auf?|Someone dropped wrappers. Will you pick up four?|Biri ambalajları düşürmüş. Dört tanesini toplar mısın?|Alguien ha tirado envoltorios. ¿Recoges cuatro?|أسقط أحدهم أغلفة. هل تلتقط أربعة منها؟
suche:schluessel|Der Schlüssel vom Futterschrank fehlt. Findest du ihn?|The key to the food cupboard is missing. Can you find it?|Mama dolabının anahtarı kayıp. Bulabilir misin?|Falta la llave del armario de comida. ¿La encuentras?|مفتاح خزانة الطعام مفقود. هل تجده؟`,
'Trainerin Ayla':`
suche:pfeife|Meine Trillerpfeife ist weg. So kann ich nicht anpfeifen! Suchst du sie?|My whistle is gone. I can't start the match! Will you find it?|Düdüğüm kayboldu. Maçı başlatamam! Arar mısın?|Falta mi silbato. ¡Así no puedo empezar! ¿Lo buscas?|ضاعت صافرتي. لا أستطيع بدء المباراة! هل تبحث عنها؟
nutze:ball:1|Zeig mir einen Schuss! Tippe den Ball an.|Show me a shot! Tap the ball.|Bana bir şut göster! Topa dokun.|¡Enséñame un disparo! Toca la pelota.|أرني تسديدة! المس الكرة.
bringe:banane|Vor dem Spiel brauche ich Kraft. Bringst du mir eine Banane?|I need energy before the match. Will you bring me a banana?|Maçtan önce güce ihtiyacım var. Bana bir muz getirir misin?|Necesito energía antes del partido. ¿Me traes un plátano?|أحتاج إلى الطاقة قبل المباراة. هل تحضر لي موزة؟
sammle:blatt:5|Auf dem Platz liegt Laub. Sammelst du fünf Blätter auf?|There are leaves on the pitch. Will you pick up five?|Sahada yapraklar var. Beş tanesini toplar mısın?|Hay hojas en el campo. ¿Recoges cinco?|توجد أوراق على الملعب. هل تجمع خمسًا منها؟
suche:uhr|Meine Stoppuhr ist verschwunden. Hilfst du mir suchen?|My stopwatch has vanished. Will you help me look?|Kronometrem kayboldu. Aramama yardım eder misin?|Mi cronómetro ha desaparecido. ¿Me ayudas a buscarlo?|اختفت ساعة التوقيت. هل تساعدني في البحث؟`,
'Kaya':`
sammle:pilz:4|Für die Suppe brauche ich Pilze. Sammelst du vier?|I need mushrooms for soup. Will you gather four?|Çorba için mantar lazım. Dört tane toplar mısın?|Necesito setas para la sopa. ¿Recoges cuatro?|أحتاج إلى فطر للحساء. هل تجمع أربعًا؟
suche:lupe|Ohne Lupe finde ich keine Spuren. Suchst du sie?|I can't find tracks without my magnifying glass. Will you look for it?|Büyütecim olmadan iz bulamam. Arar mısın?|Sin mi lupa no veo huellas. ¿La buscas?|لا أجد الآثار بدون العدسة المكبرة. هل تبحث عنها؟
aus:feuer|Das Lagerfeuer muss aus sein, bevor wir gehen. Löschst du es?|The campfire must be out before we leave. Will you put it out?|Gitmeden önce kamp ateşi sönmeli. Söndürür müsün?|Hay que apagar la hoguera antes de irnos. ¿La apagas?|يجب إطفاء نار المخيم قبل أن نغادر. هل تطفئها؟
bringe:wurst!|Eine gegrillte Wurst wäre jetzt toll. Grillst du mir eine?|A grilled sausage would be great now. Will you grill one for me?|Şimdi ızgara sosis harika olurdu. Bana bir tane pişirir misin?|Ahora me apetece una salchicha asada. ¿Me asas una?|النقانق المشوية ستكون رائعة الآن. هل تشوي لي واحدة؟
sammle:papier:5|Jemand hat Müll im Wald gelassen. Sammelst du fünf Teile auf?|Someone left litter in the forest. Will you pick up five pieces?|Biri ormana çöp atmış. Beş parça toplar mısın?|Alguien ha dejado basura en el bosque. ¿Recoges cinco trozos?|ترك أحدهم قمامة في الغابة. هل تجمع خمس قطع؟`,
'Kommissarin Pohl':`
suche:lupe|Ein kniffliger Fall! Zuerst brauche ich meine Lupe. Findest du sie?|A tricky case! First I need my magnifying glass. Can you find it?|Zor bir olay! Önce büyütecime ihtiyacım var. Bulabilir misin?|¡Un caso difícil! Primero necesito mi lupa. ¿La encuentras?|قضية صعبة! أولًا أحتاج إلى عدستي المكبرة. هل تجدها؟
suche:tasche|Jemand hat seine Tasche verloren. Bist du ein guter Detektiv?|Someone has lost a bag. Are you a good detective?|Biri çantasını kaybetmiş. İyi bir dedektif misin?|Alguien ha perdido un bolso. ¿Eres buen detective?|أضاع أحدهم حقيبته. هل أنت محقق جيد؟
suche:schluessel|Der Schlüssel vom Polizeiauto fehlt. Hilfst du mir?|The key to the police car is missing. Will you help me?|Polis arabasının anahtarı kayıp. Bana yardım eder misin?|Falta la llave del coche de policía. ¿Me ayudas?|مفتاح سيارة الشرطة مفقود. هل تساعدني؟
sammle:papier:4|Die Beweise sind durcheinander. Sammelst du vier Zettel ein?|The evidence is all mixed up. Will you collect four notes?|Kanıtlar karışmış. Dört kâğıdı toplar mısın?|Las pruebas están revueltas. ¿Recoges cuatro papeles?|الأدلة مبعثرة. هل تجمع أربع أوراق؟
bringe:tasse|Wer ermittelt, braucht eine Pause. Bringst du mir eine Tasse?|Detectives need a break. Will you bring me a cup?|Soruşturan mola ister. Bana bir fincan getirir misin?|Quien investiga necesita un descanso. ¿Me traes una taza?|من يحقق يحتاج إلى استراحة. هل تحضر لي كوبًا؟
nutze:tafel:1|Zeichnest du den Fall an die Tafel? Tippe sie einmal an.|Will you draw the case on the board? Tap it once.|Olayı tahtaya çizer misin? Bir kez dokun.|¿Dibujas el caso en la pizarra? Tócala una vez.|هل ترسم القضية على السبورة؟ المسها مرة واحدة.`,
'Dr. Sahin':`
suche:brille|Ohne Brille kann ich nichts lesen. Siehst du sie irgendwo?|I can't read without my glasses. Can you see them anywhere?|Gözlüksüz okuyamıyorum. Bir yerde görüyor musun?|Sin gafas no puedo leer. ¿Las ves por algún sitio?|لا أستطيع القراءة بدون نظارتي. هل تراها في مكان ما؟
nutze:waschbecken:1|Vor der Arbeit wäscht man sich die Hände. Machst du das Wasser an?|You wash your hands before work. Will you turn on the water?|İşten önce eller yıkanır. Suyu açar mısın?|Antes de trabajar hay que lavarse las manos. ¿Abres el agua?|قبل العمل نغسل أيدينا. هل تفتح الماء؟
bringe:teddy|Ein kleiner Patient hat Angst. Bringst du mir einen Teddy?|A little patient is scared. Will you bring me a teddy?|Küçük bir hasta korkuyor. Bana bir oyuncak ayı getirir misin?|Un pequeño paciente tiene miedo. ¿Me traes un osito?|مريض صغير خائف. هل تحضر لي دبدوبًا؟
hole:Pfleger Nils|Ich brauche Hilfe im Behandlungszimmer. Bringst du Nils zu mir?|I need help in the treatment room. Will you bring Nils to me?|Muayene odasında yardım lazım. Nils'i bana getirir misin?|Necesito ayuda en la consulta. ¿Me traes a Nils?|أحتاج إلى مساعدة في غرفة العلاج. هل تحضر نيلس إليّ؟
sammle:papier:3|Die Rezepte sind heruntergefallen. Hebst du drei auf?|The prescriptions fell down. Will you pick up three?|Reçeteler düştü. Üç tanesini toplar mısın?|Se han caído las recetas. ¿Recoges tres?|سقطت الوصفات. هل تلتقط ثلاثًا منها؟`,
'Tom':`
suche:pfeife|Ohne Trillerpfeife kann ich nicht aufpassen. Suchst du sie?|I can't keep watch without my whistle. Will you find it?|Düdüğüm olmadan nöbet tutamam. Arar mısın?|Sin silbato no puedo vigilar. ¿Lo buscas?|لا أستطيع المراقبة بدون صافرتي. هل تبحث عنها؟
bringe:ring|Jemand braucht einen Schwimmring. Bringst du mir einen?|Someone needs a swim ring. Will you bring me one?|Birinin can simidine ihtiyacı var. Bana bir tane getirir misin?|Alguien necesita un flotador. ¿Me traes uno?|شخص يحتاج إلى عوامة. هل تحضر لي واحدة؟
sammle:papier:4|Am Beckenrand liegt Müll. Räumst du vier Teile weg?|There's litter by the pool. Will you clear away four pieces?|Havuz kenarında çöp var. Dört parça kaldırır mısın?|Hay basura junto a la piscina. ¿Recoges cuatro trozos?|توجد قمامة بجانب المسبح. هل ترفع أربع قطع؟
bringe:eis|Puh, ist das heiß! Bringst du mir ein Eis?|Phew, it's hot! Will you bring me an ice cream?|Of, çok sıcak! Bana bir dondurma getirir misin?|¡Uf, qué calor! ¿Me traes un helado?|أف، الجو حار! هل تحضر لي مثلجات؟
suche:uhr|Meine wasserdichte Uhr ist weg. Findest du sie?|My waterproof watch is gone. Can you find it?|Su geçirmez saatim kayboldu. Bulabilir misin?|Falta mi reloj sumergible. ¿Lo encuentras?|ضاعت ساعتي المقاومة للماء. هل تجدها؟`,
'Marisol':`
sammle:muschel:5|Ich sammle Muscheln für eine Kette. Findest du fünf?|I'm collecting shells for a necklace. Can you find five?|Kolye için deniz kabuğu topluyorum. Beş tane bulur musun?|Busco conchas para un collar. ¿Encuentras cinco?|أجمع الأصداف لعقد. هل تجد خمسًا؟
suche:brille|Meine Sonnenbrille ist im Sand verschwunden. Suchst du sie?|My sunglasses vanished in the sand. Will you look for them?|Güneş gözlüğüm kumda kayboldu. Arar mısın?|Mis gafas de sol han desaparecido en la arena. ¿Las buscas?|اختفت نظارتي الشمسية في الرمل. هل تبحث عنها؟
bringe:hut|Die Sonne brennt! Bringst du mir einen Strohhut?|The sun is burning! Will you bring me a straw hat?|Güneş yakıyor! Bana bir hasır şapka getirir misin?|¡Cómo quema el sol! ¿Me traes un sombrero de paja?|الشمس حارقة! هل تحضر لي قبعة قش؟
sammle:papier:4|Das Meer soll sauber bleiben. Sammelst du vier Müllteile?|The sea should stay clean. Will you pick up four bits of litter?|Deniz temiz kalsın. Dört çöp toplar mısın?|El mar debe seguir limpio. ¿Recoges cuatro residuos?|يجب أن يبقى البحر نظيفًا. هل تجمع أربع قطع قمامة؟
suche:tasche|Meine Badetasche ist weg. Hilfst du mir suchen?|My beach bag is gone. Will you help me look?|Plaj çantam kayboldu. Aramama yardım eder misin?|Falta mi bolsa de playa. ¿Me ayudas a buscarla?|ضاعت حقيبة الشاطئ. هل تساعدني في البحث؟`,
'Paolo':`
suche:schluessel|Der Schlüssel für Zimmer sieben fehlt. Findest du ihn?|The key to room seven is missing. Can you find it?|Yedi numaralı odanın anahtarı kayıp. Bulabilir misin?|Falta la llave de la habitación siete. ¿La encuentras?|مفتاح الغرفة سبعة مفقود. هل تجده؟
hole:Bruna|Die Gäste loben das Essen. Bringst du Bruna zu mir?|The guests love the food. Will you bring Bruna to me?|Misafirler yemeği çok beğendi. Bruna'yı bana getirir misin?|Los huéspedes alaban la comida. ¿Me traes a Bruna?|الضيوف يمدحون الطعام. هل تحضر برونا إليّ؟
suche:brief|Ein wichtiger Brief für einen Gast ist weg. Suchst du ihn?|An important letter for a guest is gone. Will you find it?|Bir misafirin önemli mektubu kayıp. Arar mısın?|Falta una carta importante para un huésped. ¿La buscas?|ضاعت رسالة مهمة لأحد الضيوف. هل تبحث عنها؟
nutze:pflanze:2|Die Pflanzen in der Lobby brauchen Wasser. Gießt du zwei?|The lobby plants need water. Will you water two?|Lobideki bitkilere su lazım. İki tanesini sular mısın?|Las plantas de la recepción necesitan agua. ¿Riegas dos?|نباتات الردهة تحتاج إلى الماء. هل تسقي اثنتين؟
aus:deckenlampe|Wir sparen Strom. Schaltest du alle Deckenlampen aus?|We're saving power. Will you switch off all the ceiling lamps?|Elektrik tasarrufu yapıyoruz. Bütün tavan lambalarını kapatır mısın?|Ahorramos energía. ¿Apagas todas las lámparas del techo?|نوفر الكهرباء. هل تطفئ كل مصابيح السقف؟
bringe:kuchen|Ein Gast hat Geburtstag. Bringst du mir einen Kuchen?|It's a guest's birthday. Will you bring me a cake?|Bir misafirin doğum günü. Bana bir pasta getirir misin?|Un huésped cumple años. ¿Me traes un pastel?|اليوم عيد ميلاد أحد الضيوف. هل تحضر لي كعكة؟`,
'Greta':`
nutze:kamin:1|Kümmerst du dich um den Kamin? Tippe ihn einmal an.|Will you take care of the fireplace? Tap it once.|Şömineyle ilgilenir misin? Bir kez dokun.|¿Te ocupas de la chimenea? Tócala una vez.|هل تعتني بالمدفأة؟ المسها مرة واحدة.
suche:schluessel|Der Schlüssel vom Skikeller ist weg. Hilfst du mir suchen?|The key to the ski cellar is gone. Will you help me look?|Kayak deposunun anahtarı kayıp. Aramama yardım eder misin?|Falta la llave del cuarto de esquís. ¿Me ayudas a buscarla?|ضاع مفتاح مخزن الزلاجات. هل تساعدني في البحث؟
bringe:brot|Für das Abendessen fehlt noch Brot. Bringst du mir eins?|We still need bread for dinner. Will you bring me some?|Akşam yemeği için ekmek eksik. Bana getirir misin?|Falta pan para la cena. ¿Me traes uno?|ينقصنا الخبز للعشاء. هل تحضر لي خبزًا؟
bringe:ei!|Ein Gast wünscht sich ein Spiegelei. Brätst du eins für mich?|A guest would like a fried egg. Will you fry one for me?|Bir misafir sahanda yumurta istiyor. Benim için pişirir misin?|Un huésped quiere un huevo frito. ¿Me fríes uno?|ضيف يريد بيضة مقلية. هل تقلي لي واحدة؟
suche:muetze|Meine warme Mütze ist verschwunden. Findest du sie?|My warm hat has vanished. Can you find it?|Sıcak berem kayboldu. Bulabilir misin?|Ha desaparecido mi gorro. ¿Lo encuentras?|اختفت قبعتي الدافئة. هل تجدها؟`,
'Carla':`
suche:kamm|Mein Kamm ist weg! Hilfst du mir beim Suchen?|My comb is gone! Will you help me look?|Tarağım kayboldu! Aramama yardım eder misin?|¡Mi peine ha desaparecido! ¿Me ayudas a buscarlo?|مشطي اختفى! هل تساعدني في البحث؟
bringe:shampoo|Gleich kommt eine Kundin. Bringst du mir ein Shampoo?|A customer is coming soon. Will you bring me a shampoo?|Birazdan müşteri gelecek. Bana şampuan getirir misin?|Viene una clienta. ¿Me traes un champú?|زبونة قادمة قريبًا. هل تحضر لي شامبو؟
nutze:haube:2|Die Trockenhauben müssen warm werden. Tippst du beide an?|The dryer hoods need to warm up. Will you tap both?|Kurutma başlıkları ısınmalı. İkisine de dokunur musun?|Los secadores deben calentarse. ¿Tocas los dos?|يجب أن تسخن خوذات التجفيف. هل تلمسهما؟
`,
'Bella':`
suche:schluessel|Ich habe meinen Schlüssel verloren. Siehst du ihn irgendwo?|I lost my key. Can you see it anywhere?|Anahtarımı kaybettim. Bir yerde görüyor musun?|He perdido mi llave. ¿La ves por algún sitio?|أضعت مفتاحي. هل تراه في مكان ما؟
nutze:waschsessel:1|Bitte einmal Haare waschen! Machst du das Wasser an?|A hair wash, please! Will you turn on the water?|Saç yıkama lütfen! Suyu açar mısın?|¡Lavado de pelo, por favor! ¿Abres el agua?|غسل شعر من فضلك! هل تفتح الماء؟
`,
'Enzo':`
bringe:tomate|Für die Pizza fehlt mir eine Tomate. Bringst du sie mir?|I need a tomato for the pizza. Will you bring me one?|Pizza için bir domates eksik. Getirir misin?|Me falta un tomate para la pizza. ¿Me lo traes?|تنقصني طماطم للبيتزا. هل تحضرها لي؟
bringe:kaese|Ohne Käse schmeckt es nicht! Bringst du mir welchen?|It's no good without cheese! Will you bring me some?|Peynirsiz olmaz! Bana biraz getirir misin?|¡Sin queso no sabe bien! ¿Me traes un poco?|لا طعم بدون جبن! هل تحضر لي بعضه؟
nutze:pizzaofen:1|Tippst du bitte den Pizzaofen an?|Will you tap the pizza oven, please?|Pizza fırınına dokunur musun lütfen?|¿Tocas el horno de pizza, por favor?|هل تلمس فرن البيتزا من فضلك؟
`,
'Mina':`
sammle:papier:4|Meine Bestellzettel sind heruntergefallen. Sammelst du vier Zettel auf?|I dropped my order slips. Will you pick up four of them?|Sipariş kâğıtlarım düştü. Dört tanesini toplar mısın?|Se me cayeron las notas de los pedidos. ¿Recoges cuatro?|سقطت مني أوراق الطلبات. هل تجمع أربع ورقات؟
bringe:teller|Der Tisch ist noch nicht gedeckt. Bringst du mir einen Teller?|The table isn't set yet. Will you bring me a plate?|Masa henüz hazır değil. Bana bir tabak getirir misin?|La mesa no está puesta. ¿Me traes un plato?|الطاولة ليست جاهزة. هل تحضر لي طبقًا؟
`,
'Schwester Ines':`
bringe:verband|Ich brauche schnell einen Verband. Bringst du mir einen?|I need a bandage quickly. Will you bring me one?|Hemen sargı bezi lazım. Bana getirir misin?|Necesito una venda rápido. ¿Me traes una?|أحتاج ضمادة بسرعة. هل تحضر لي واحدة؟
suche:uhr|Meine Uhr ist verschwunden. Suchst du sie für mich?|My watch has disappeared. Will you look for it?|Saatim kayboldu. Benim için arar mısın?|Mi reloj ha desaparecido. ¿Lo buscas?|اختفت ساعتي. هل تبحث عنها لي؟
hole:Paul|Paul ist jetzt dran. Bringst du ihn zu mir?|It's Paul's turn now. Will you bring him to me?|Sıra Paul'de. Onu bana getirir misin?|Ahora le toca a Paul. ¿Me lo traes?|حان دور باول. هل تحضره إلي؟
`,
'Dr. Adler':`
suche:brille|Ohne Brille sehe ich nichts! Findest du sie?|I can't see without my glasses! Can you find them?|Gözlüksüz göremiyorum! Bulabilir misin?|¡Sin gafas no veo nada! ¿Las encuentras?|لا أرى بدون نظارتي! هل تجدها؟
nutze:babybett:2|Die Babys möchten ein Schlaflied. Tippst du beide Bettchen an?|The babies want a lullaby. Will you tap both cots?|Bebekler ninni istiyor. İki yatağa da dokunur musun?|Los bebés quieren una nana. ¿Tocas las dos cunas?|الأطفال يريدون تهويدة. هل تلمس السريرين؟
`,
'Mikko':`
sammle:schneeball:5|Ich plane eine Schneeballschlacht! Sammelst du fünf Schneebälle?|I'm planning a snowball fight! Will you collect five snowballs?|Kartopu savaşı yapacağım! Beş kartopu toplar mısın?|¡Quiero hacer una guerra de nieve! ¿Recoges cinco bolas?|أخطط لمعركة كرات ثلج! هل تجمع خمس كرات؟
suche:muetze|Mir sind die Ohren kalt! Suchst du meine Mütze?|My ears are cold! Will you find my hat?|Kulaklarım üşüyor! Beremi arar mısın?|¡Tengo frío en las orejas! ¿Buscas mi gorro?|أذناي باردتان! هل تبحث عن قبعتي؟
bringe:moehre|Mein Schneemann braucht eine neue Nase. Bringst du mir eine Möhre?|My snowman needs a new nose. Will you bring me a carrot?|Kardan adamımın yeni bir burna ihtiyacı var. Bana bir havuç getirir misin?|Mi muñeco de nieve necesita otra nariz. ¿Me traes una zanahoria?|رجل الثلج يحتاج إلى أنف جديد. هل تحضر لي جزرة؟
suche:schluessel|Ich habe den Schlüssel vom Schlittenschuppen verloren. Hilfst du mir?|I lost the key to the sled shed. Will you help me?|Kızak kulübesinin anahtarını kaybettim. Bana yardım eder misin?|He perdido la llave del cobertizo de trineos. ¿Me ayudas?|أضعت مفتاح مخزن المزلجات. هل تساعدني؟
nutze:laterne:2|Es wird bald dunkel. Tippst du zwei Laternen an?|It will be dark soon. Will you tap two lanterns?|Yakında hava kararacak. İki fenere dokunur musun?|Pronto oscurecerá. ¿Tocas dos farolas?|سيحل الظلام قريبًا. هل تلمس فانوسين؟`,
};
const REIHE=['de','en','tr','es','ar'];
export const AUFGABEN=Object.fromEntries(Object.entries(ROH).map(([wer,t])=>[wer,t.trim().split('\n').map(z=>{const s=z.split('|');if(s.length!==6)throw new Error('Aufgabe unvollständig: '+z);const[art,ding,n]=s[0].split(':');return{art,ding:ding.replace('!',''),gar:ding.endsWith('!'),n:+n||1,text:Object.fromEntries(REIHE.map((l,i)=>[l,s[i+1]]))}})]));
