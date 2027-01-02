/* Übersetzungen. Schlüssel ist der deutsche Text aus dem Spiel, {} steht für eingesetzte Werte.
   Spalten: Deutsch | English | Türkçe | Español | العربية */
export const SPRACHEN={en:['English','en-US'],de:['Deutsch','de-DE'],tr:['Türkçe','tr-TR'],es:['Español','es-ES'],ar:['العربية','ar-SA']};
const REIHE=['de','en','tr','es','ar'];
const TEXTE=String.raw`
Wohin möchtest du?|Where do you want to go?|Nereye gitmek istersin?|¿Adónde quieres ir?|إلى أين تريد الذهاب؟
Hometown|Hometown|Hometown|Hometown|هوم تاون
Zuhause, Schule, Läden und viel Grün|Home, school, shops and lots of green|Ev, okul, dükkânlar ve bol yeşillik|Casa, escuela, tiendas y mucho verde|البيت والمدرسة والمتاجر والكثير من الخضرة
Sonnenbucht|Sunny Bay|Güneş Koyu|Bahía del Sol|خليج الشمس
Schwimmbad, Strand und Hotel|Pool, beach and hotel|Havuz, plaj ve otel|Piscina, playa y hotel|مسبح وشاطئ وفندق
Schneetal|Snow Valley|Kar Vadisi|Valle Nevado|وادي الثلج
Skihütte, Rodelhang und Eisbahn|Ski lodge, sledding hill and ice rink|Kayak evi, kızak pisti ve buz pateni|Refugio, pista de trineos y de hielo|كوخ التزلج ومنحدر المزلجات وحلبة الجليد
{}. Freischalten:|{}. Unlock:|{}. Kilidi aç:|{}. Desbloquear:|{}. افتح القفل:
Zuhause|Home|Ev|Casa|البيت
Schule|School|Okul|Escuela|المدرسة
Kaufhaus|Department store|Mağaza|Grandes almacenes|المتجر الكبير
Supermarkt|Supermarket|Süpermarket|Supermercado|السوبرماركت
Park|Park|Park|Parque|الحديقة
Wald|Forest|Orman|Bosque|الغابة
Fußballplatz|Soccer field|Futbol sahası|Campo de fútbol|ملعب كرة القدم
Tierladen|Pet shop|Evcil hayvan dükkânı|Tienda de mascotas|متجر الحيوانات
Polizei|Police|Polis|Policía|الشرطة
Arztpraxis|Doctor's office|Doktor muayenehanesi|Consulta médica|عيادة الطبيب
Schwimmbad|Swimming pool|Yüzme havuzu|Piscina|المسبح
Strand|Beach|Plaj|Playa|الشاطئ
Strandhotel|Beach hotel|Plaj oteli|Hotel de playa|فندق الشاطئ
Skihütte|Ski lodge|Kayak evi|Refugio de esquí|كوخ التزلج
Winterplatz|Winter park|Kış parkı|Parque de invierno|ساحة الشتاء
Orte|Places|Yerler|Lugares|الأماكن
Karte|Map|Harita|Mapa|الخريطة
Bauen|Build|İnşa et|Construir|البناء
Figur|Figure|Karakter|Figura|الشخصية
Kiste|Box|Kutu|Caja|الصندوق
Shop|Shop|Mağaza|Tienda|المتجر
Mehr|More|Daha|Más|المزيد
Alles|All|Hepsi|Todo|الكل
Reingehen|Step inside|İçeri gir|Entrar|ادخل
Puppenhaus|Dollhouse|Bebek evi|Casa de muñecas|بيت الدمى
Zum Puppenhaus|To the dollhouse|Bebek evine|A la casa de muñecas|إلى بيت الدمى
Als {} rein|Enter as {}|{} olarak gir|Entrar como {}|ادخل بدور {}
In die Brille|Enter VR|VR'a gir|Entrar en VR|ادخل الواقع الافتراضي
Rückgängig|Undo|Geri al|Deshacer|تراجع
Herholen|Bring closer|Yaklaştır|Acercar|قرّب
Zu|Close|Kapat|Cerrar|إغلاق
Brille beenden|Exit VR|VR'dan çık|Salir de VR|خروج من الواقع الافتراضي
Küche|Kitchen|Mutfak|Cocina|المطبخ
Wohnzimmer|Living room|Oturma odası|Sala de estar|غرفة الجلوس
Treppenhaus|Stairs|Merdiven|Escalera|الدرج
Flur|Hallway|Koridor|Pasillo|الممر
Schlafzimmer|Bedroom|Yatak odası|Dormitorio|غرفة النوم
Badezimmer|Bathroom|Banyo|Baño|الحمّام
Kinderzimmer|Kids' room|Çocuk odası|Cuarto infantil|غرفة الأطفال
Atelier|Art studio|Atölye|Taller de arte|المرسم
Kunstraum|Art room|Resim odası|Sala de arte|غرفة الرسم
Musikzimmer|Music room|Müzik odası|Sala de música|غرفة الموسيقى
Kino|Cinema|Sinema|Cine|السينما
Café|Café|Kafe|Cafetería|المقهى
Klassenzimmer|Classroom|Sınıf|Aula|الفصل
Leseecke|Reading corner|Okuma köşesi|Rincón de lectura|ركن القراءة
Markt|Market|Pazar|Mercado|السوق
Kasse|Checkout|Kasa|Caja|الصندوق
Mode|Fashion|Moda|Moda|الأزياء
Leeres Zimmer|Empty room|Boş oda|Habitación vacía|غرفة فارغة
Lobby|Lobby|Lobi|Recepción|الردهة
Kaminzimmer|Fireplace room|Şömineli oda|Sala con chimenea|غرفة المدفأة
Polizeirevier|Police station|Polis karakolu|Comisaría|مركز الشرطة
Behandlungszimmer|Treatment room|Muayene odası|Sala de consulta|غرفة العلاج
Obst und Gemüse|Fruit and vegetables|Meyve ve sebze|Frutas y verduras|فواكه وخضروات
Regale|Shelves|Raflar|Estanterías|الرفوف
Kassenbereich|Checkout area|Kasa bölümü|Zona de cajas|منطقة الدفع
Spielgeräte|Playground|Oyun alanı|Juegos|ألعاب
Wiese|Meadow|Çayır|Pradera|المرج
Ententeich|Duck pond|Ördek göleti|Estanque de patos|بركة البط
Blumengarten|Flower garden|Çiçek bahçesi|Jardín de flores|حديقة الزهور
Zeltplatz|Campsite|Kamp alanı|Zona de acampada|المخيم
Lichtung|Clearing|Açıklık|Claro|الفسحة
Drachenhöhle|Dragon cave|Ejderha mağarası|Cueva del dragón|كهف التنين
Rutschenbecken|Slide pool|Kaydıraklı havuz|Piscina con tobogán|مسبح الزحليقة
Schwimmbecken|Big pool|Büyük havuz|Piscina grande|المسبح الكبير
Liegewiese|Sunbathing lawn|Güneşlenme alanı|Zona de descanso|ساحة الاستلقاء
Sandstrand|Sandy beach|Kumsal|Playa de arena|شاطئ رملي
Palmenbucht|Palm bay|Palmiye koyu|Bahía de palmeras|خليج النخيل
Rodelhang|Sledding hill|Kızak pisti|Pista de trineos|منحدر المزلجات
Schneewiese|Snowy meadow|Karlı çayır|Pradera nevada|المرج الثلجي
Eisbahn|Ice rink|Buz pisti|Pista de hielo|حلبة الجليد
{}. Stock|Floor {}|{}. kat|Planta {}|الطابق {}
{}. Stock {}|Floor {}, {}|{}. kat {}|Planta {}, {}|الطابق {}، {}
Erdgeschoss {}|Ground floor, {}|Zemin kat {}|Planta baja, {}|الطابق الأرضي، {}
ganz links|far left|en solda|a la izquierda del todo|أقصى اليسار
ganz rechts|far right|en sağda|a la derecha del todo|أقصى اليمين
links|left|solda|a la izquierda|يسار
rechts|right|sağda|a la derecha|يمين
Mitte|middle|ortada|en el centro|الوسط
Treppe|stairs|merdiven|escalera|الدرج
Wand {}|Wall {}|Duvar {}|Pared {}|جدار {}
Boden|Floor|Zemin|Suelo|الأرضية
Fliesen Terrakotta|Terracotta tiles|Kiremit fayans|Baldosas de terracota|بلاط طيني
Dielen hell|Light wood|Açık ahşap|Madera clara|خشب فاتح
Dielen|Wood|Ahşap|Madera|خشب
Fliesen Blau|Blue tiles|Mavi fayans|Baldosas azules|بلاط أزرق
Türkis|Turquoise|Turkuaz|Turquesa|فيروزي
Fliesen Rosa|Pink tiles|Pembe fayans|Baldosas rosas|بلاط وردي
Dunkles Holz|Dark wood|Koyu ahşap|Madera oscura|خشب داكن
Schach|Chessboard|Dama deseni|Ajedrez|رقعة شطرنج
Nein|No|Hayır|No|لا
Du hast 1 Stern. Sterne liegen in Schubladen, Schränken und Truhen.|You have 1 star. Stars are hidden in drawers, cupboards and chests.|1 yıldızın var. Yıldızlar çekmecelerde, dolaplarda ve sandıklarda.|Tienes 1 estrella. Hay estrellas en cajones, armarios y cofres.|لديك نجمة واحدة. النجوم مخبأة في الأدراج والخزائن والصناديق.
Du hast {} Sterne. Sterne liegen in Schubladen, Schränken und Truhen.|You have {} stars. Stars are hidden in drawers, cupboards and chests.|{} yıldızın var. Yıldızlar çekmecelerde, dolaplarda ve sandıklarda.|Tienes {} estrellas. Hay estrellas en cajones, armarios y cofres.|لديك {} نجوم. النجوم مخبأة في الأدراج والخزائن والصناديق.
Tiere kaufen, jedes gibt es nur einmal|Buy pets, there is only one of each|Hayvan satın al, her birinden yalnızca bir tane var|Compra mascotas, solo hay una de cada|اشترِ حيوانات، يوجد واحد فقط من كل نوع
Eigene Figuren|Your own figures|Kendi karakterlerin|Tus figuras|شخصياتك
Platz für die {}. Figur|Slot for figure {}|{}. karakter için yer|Espacio para la figura {}|مكان للشخصية رقم {}
Platz für noch eine|Slot for one more|Bir karakter daha için yer|Espacio para otra más|مكان لشخصية أخرى
Deine Tiere|Your pets|Hayvanların|Tus mascotas|حيواناتك
Deine Tiere: antippen ruft sie herbei|Your pets: tap to call them|Hayvanların: çağırmak için dokun|Tus mascotas: toca para llamarlas|حيواناتك: المس لتناديها
Neue Orte|New places|Yeni yerler|Lugares nuevos|أماكن جديدة
Name für {}|Name for {}|{} için isim|Nombre para {}|اسم لـ {}
{} · {} Sterne|{} · {} stars|{} · {} yıldız|{} · {} estrellas|{} · {} نجوم
{} · {} Münzen|{} · {} coins|{} · {} jeton|{} · {} monedas|{} · {} عملات
{} · 1 Münze|{} · 1 coin|{} · 1 jeton|{} · 1 moneda|{} · عملة واحدة
{} ({} Sterne)|{} ({} stars)|{} ({} yıldız)|{} ({} estrellas)|{} ({} نجوم)
{} · {}|{} · {}|{} · {}|{} · {}|{} · {}
{} Sterne|{} stars|{} yıldız|{} estrellas|{} نجوم
{} Münzen|{} coins|{} jeton|{} monedas|{} عملات
Dir fehlt noch 1 Stern. Schau in Schubladen, Schränken und Truhen nach.|You need 1 more star. Look in drawers, cupboards and chests.|1 yıldız daha gerek. Çekmecelere, dolaplara ve sandıklara bak.|Te falta 1 estrella. Mira en cajones, armarios y cofres.|تنقصك نجمة واحدة. ابحث في الأدراج والخزائن والصناديق.
Dir fehlen noch {} Sterne. Schau in Schubladen, Schränken und Truhen nach.|You need {} more stars. Look in drawers, cupboards and chests.|{} yıldız daha gerek. Çekmecelere, dolaplara ve sandıklara bak.|Te faltan {} estrellas. Mira en cajones, armarios y cofres.|تنقصك {} نجوم. ابحث في الأدراج والخزائن والصناديق.
{} ist jetzt offen!|{} is now open!|{} artık açık!|¡{} ya está abierto!|{} مفتوح الآن!
{} gehört jetzt zu dir!|{} is yours now!|{} artık senin!|¡{} ya es tuyo!|{} أصبح لك الآن!
{} wartet zu Hause im Garten auf dich.|{} is waiting for you in the garden at home.|{} evin bahçesinde seni bekliyor.|{} te espera en el jardín de casa.|{} بانتظارك في حديقة البيت.
{} ist im Rucksack.|{} is in the backpack.|{} sırt çantasında.|{} está en la mochila.|{} في حقيبة الظهر.
{} ist hier: {}.|{} is here: {}.|{} burada: {}.|{} está aquí: {}.|{} هنا: {}.
{} ist unterwegs. Wo soll es hingehen?|{} is on the way. Where to?|{} yolda. Nereye gitsin?|{} está en camino. ¿Adónde vamos?|{} في الطريق. إلى أين نذهب؟
Du kannst jetzt eine weitere eigene Figur erstellen.|You can now create another figure of your own.|Artık bir karakter daha oluşturabilirsin.|Ya puedes crear otra figura propia.|يمكنك الآن إنشاء شخصية أخرى.
Zur Landkarte|To the map|Haritaya|Al mapa|إلى الخريطة
Alles zeigen|Show all|Hepsini göster|Mostrar todo|أظهر الكل
{}: Wohin?|{}: Where to?|{}: Nereye?|{}: ¿Adónde?|{}: إلى أين؟
Andere Orte|Other places|Diğer yerler|Otros lugares|أماكن أخرى
Tippe auf den Boden: Deine Figur läuft hin. Andere Figuren greifen und versetzen. Zimmer antippen: näher heran. Der Pfeil unten führt zurück, die Brille lässt dich hinein.|Tap the floor: your character walks there. Grab other characters to move them. Tap a room to get closer. The arrow below takes you back, the headset lets you in.|Zemine dokun: karakterin oraya yürür. Diğerlerini tutup taşı. Odaya dokun: yakınlaş. Alttaki ok geri götürür, gözlük seni içeri alır.|Toca el suelo: tu personaje va allí. Agarra a los demás para moverlos. Toca una habitación para acercarte. La flecha de abajo te lleva atrás, las gafas te llevan dentro.|المس الأرض: تمشي شخصيتك إلى هناك. أمسك الشخصيات الأخرى لنقلها. المس غرفة للاقتراب. السهم في الأسفل يعيدك، والنظارة تدخلك.
Zurück geht es mit zwei Fingern: zusammenziehen.|To go back, pinch with two fingers.|Geri dönmek için iki parmağını birleştir.|Para volver, junta dos dedos.|للرجوع، قرّب إصبعين من بعضهما.
Zurück geht es mit dem Mausrad: herauszoomen.|To go back, zoom out with the mouse wheel.|Geri dönmek için fare tekerleğiyle uzaklaş.|Para volver, aleja con la rueda del ratón.|للرجوع، صغّر بعجلة الفأرة.
Du steuerst jetzt {}.|You now control {}.|Artık {} karakterini yönetiyorsun.|Ahora controlas a {}.|أنت تتحكم الآن في {}.
Gefunden! Tippe jetzt {} an, dann übergibt deine Figur es.|Found! Now tap {} and your character will hand it over.|Buldun! Şimdi {} üzerine dokun, karakterin teslim etsin.|¡Encontrado! Ahora toca a {} y tu personaje se lo dará.|وجدته! المس {} الآن وستسلّمه شخصيتك.
Du hast alles. Tippe {} an, dann übergibt deine Figur es.|You have everything. Tap {} and your character will hand it over.|Her şey sende. {} üzerine dokun, karakterin teslim etsin.|Lo tienes todo. Toca a {} y tu personaje se lo dará.|لديك كل شيء. المس {} وستسلّمه شخصيتك.
Nimm es in die Hand und komm zu mir.|Take it in your hand and come to me.|Onu eline al ve bana gel.|Cógelo en la mano y ven hasta mí.|خذه في يدك وتعال إليّ.
Tippe es an, wenn du es siehst. Dann tippe mich an.|Tap it when you see it. Then tap me.|Görünce ona dokun. Sonra bana dokun.|Tócalo cuando lo veas. Luego tócame a mí.|المسه عندما تراه، ثم المسني.
Tippe alles an. Dann tippe mich an.|Tap them all. Then tap me.|Hepsine dokun. Sonra bana dokun.|Tócalos todos. Luego tócame a mí.|المسها كلها، ثم المسني.
Zieh die Figur zu mir.|Drag the character to me.|Karakteri bana sürükle.|Arrastra al personaje hasta mí.|اسحب الشخصية إليّ.
Übergeben|Hand over|Teslim et|Entregar|سلّم
Frisur|Hairstyle|Saç modeli|Peinado|تسريحة الشعر
Kurz|Short|Kısa|Corto|قصير
Lang|Long|Uzun|Largo|طويل
Zöpfe|Pigtails|Örgü|Coletas|ضفائر
Locken|Curls|Kıvırcık|Rizos|مجعّد
Dutt|Bun|Topuz|Moño|كعكة
Stacheln|Spiky|Dik|De punta|شائك
Keine|None|Yok|Ninguno|بدون
Haarfarbe|Hair colour|Saç rengi|Color de pelo|لون الشعر
Kleidung|Clothes|Kıyafet|Ropa|الملابس
Shirt|Shirt|Tişört|Camiseta|قميص
Streifen|Stripes|Çizgili|Rayas|مخطط
Kleid|Dress|Elbise|Vestido|فستان
Latzhose|Dungarees|Salopet|Peto|سالوبيت
Farbe oben|Top colour|Üst rengi|Color de arriba|لون الأعلى
Farbe unten|Bottom colour|Alt rengi|Color de abajo|لون الأسفل
Farbe {}|Colour {}|Renk {}|Color {}|لون {}
Haut|Skin|Ten|Piel|البشرة
Augen|Eyes|Gözler|Ojos|العيون
Gesicht|Face|Yüz|Cara|الوجه
Fröhlich|Happy|Mutlu|Alegre|سعيد
Lachend|Laughing|Gülen|Riendo|ضاحك
Staunend|Amazed|Şaşkın|Asombrado|مندهش
Größe|Size|Boy|Tamaño|الحجم
Kind|Child|Çocuk|Niño|طفل
Erwachsen|Adult|Yetişkin|Adulto|بالغ
{} ({}) gehört zum Ort. Umziehen kannst du nur deine eigenen Figuren, bewegen aber alle.|{} ({}) belongs here. You can only dress your own figures, but you can move everyone.|{} ({}) buraya ait. Yalnızca kendi karakterlerini giydirebilirsin ama herkesi hareket ettirebilirsin.|{} ({}) es de aquí. Solo puedes vestir a tus figuras, pero puedes mover a todos.|{} ({}) من أهل المكان. يمكنك تغيير ملابس شخصياتك فقط، لكن يمكنك تحريك الجميع.
Deine Figuren: {} von {} (bis zu 3 möglich)|Your figures: {} of {} (up to 3 possible)|Karakterlerin: {} / {} (en fazla 3)|Tus figuras: {} de {} (hasta 3 posibles)|شخصياتك: {} من {} (حتى 3)
Deine Figuren: {} von {}|Your figures: {} of {}|Karakterlerin: {} / {}|Tus figuras: {} de {}|شخصياتك: {} من {}
Neue Figur|New figure|Yeni karakter|Nueva figura|شخصية جديدة
Zufall|Random|Rastgele|Al azar|عشوائي
Versteckte Puppen: {} von {} gefunden|Hidden dolls: {} of {} found|Gizli bebekler: {} / {} bulundu|Muñecos escondidos: {} de {} encontrados|الدمى المخبأة: وجدت {} من {}
• Jemand {}|• Someone {}|• Biri {}|• Alguien {}|• شخص {}
raschelt im Garten von Zuhause|is rustling in the garden at home|evin bahçesinde hışırdıyor|hace ruido en el jardín de casa|يتحرك في حديقة البيت
spielt Verstecken bei der Schule|is playing hide-and-seek at school|okulda saklambaç oynuyor|juega al escondite en la escuela|يلعب الغميضة عند المدرسة
steckt im Kaufhaus in einem Karton|is in a box at the department store|mağazada bir kutunun içinde|está en una caja en los grandes almacenes|داخل صندوق في المتجر الكبير
sitzt im Park im Gebüsch|is sitting in the bushes in the park|parkta çalıların içinde oturuyor|está entre los arbustos del parque|يجلس بين الشجيرات في الحديقة
wohnt im Wald im hohlen Baum|lives in a hollow tree in the forest|ormanda kovuk bir ağaçta yaşıyor|vive en un árbol hueco del bosque|يسكن شجرة مجوفة في الغابة
hat sich im Schwimmbad versteckt|is hiding at the pool|havuzda saklanıyor|se ha escondido en la piscina|يختبئ في المسبح
ist irgendwo am Strand|is somewhere on the beach|plajda bir yerde|está en algún lugar de la playa|في مكان ما على الشاطئ
steckt im Hotel in einem Karton|is in a box at the hotel|otelde bir kutunun içinde|está en una caja en el hotel|داخل صندوق في الفندق
spielt Verstecken in der Skihütte|is playing hide-and-seek at the ski lodge|kayak evinde saklambaç oynuyor|juega al escondite en el refugio|يلعب الغميضة في كوخ التزلج
friert im Winterland im hohlen Baum|is freezing in a hollow tree in the winter park|kış parkında kovuk ağaçta üşüyor|tiene frío en un árbol hueco del parque de invierno|يشعر بالبرد في شجرة مجوفة في ساحة الشتاء
Hier raschelt nur der Wind.|It's only the wind.|Bu sadece rüzgâr.|Solo es el viento.|إنها الريح فقط.
{} gefunden! {} von {} Puppen.|Found {}! {} of {} dolls.|{} bulundu! {} / {} bebek.|¡Has encontrado a {}! {} de {} muñecos.|وجدت {}! {} من {} دمى.
{} gefunden. Jetzt hast du alle Puppen!|Found {}. Now you have all the dolls!|{} bulundu. Artık bütün bebekler sende!|Has encontrado a {}. ¡Ya tienes todos los muñecos!|وجدت {}. لديك الآن كل الدمى!
Rucksack|Backpack|Sırt çantası|Mochila|حقيبة الظهر
Möbel|Furniture|Mobilya|Muebles|أثاث
Technik|Devices|Cihazlar|Aparatos|أجهزة
Essen|Food|Yiyecek|Comida|طعام
Spielzeug|Toys|Oyuncak|Juguetes|ألعاب
Verkleiden|Dress up|Kostüm|Disfraces|تنكر
Draußen|Outdoors|Dışarısı|Exterior|في الخارج
Garten & Tiere|Garden & pets|Bahçe ve hayvanlar|Jardín y mascotas|الحديقة والحيوانات
Antippen zum Hinstellen|Tap to place|Yerleştirmek için dokun|Toca para colocar|المس للوضع
Antippen nimmt es in die Hand|Tap to take it in your hand|Eline almak için dokun|Toca para cogerlo en la mano|المس لتأخذه في يدك
Der Rucksack ist leer. Tippe eine Figur, ein Tier oder etwas Kleines an und wähle „Einpacken“, um es an einen anderen Ort mitzunehmen.|The backpack is empty. Tap a figure, a pet or something small and choose "Pack" to take it to another place.|Sırt çantası boş. Bir karaktere, hayvana ya da küçük bir şeye dokun ve başka yere götürmek için "Paketle"yi seç.|La mochila está vacía. Toca una figura, una mascota o algo pequeño y elige "Guardar" para llevarlo a otro lugar.|حقيبة الظهر فارغة. المس شخصية أو حيوانًا أو شيئًا صغيرًا واختر «احزم» لتأخذه إلى مكان آخر.
Aussehen der Figuren|Look of the figures|Karakterlerin görünümü|Aspecto de las figuras|مظهر الشخصيات
Anime|Anime|Anime|Anime|أنمي
Puppe|Doll|Bebek|Muñeco|دمية
Tageszeit|Time of day|Günün saati|Momento del día|وقت اليوم
Tag|Day|Gündüz|Día|نهار
Nacht|Night|Gece|Noche|ليل
Ton|Sound|Ses|Sonido|الصوت
An|On|Açık|Sí|تشغيل
Aus|Off|Kapalı|No|إيقاف
Sprache|Language|Dil|Idioma|اللغة
Vorlesen|Read aloud|Sesli oku|Leer en voz alta|القراءة بصوت عالٍ
Spielstand wird auf diesem Gerät automatisch gespeichert.|The game is saved on this device automatically.|Oyun bu cihazda otomatik kaydedilir.|La partida se guarda sola en este dispositivo.|تُحفظ اللعبة تلقائيًا على هذا الجهاز.
Neu anfangen|Start over|Baştan başla|Empezar de nuevo|ابدأ من جديد
Wirklich alles zurücksetzen? Eigene Figuren verschwinden. Rückgängig geht nur, solange das Spiel offen ist.|Really reset everything? Your figures will disappear. Undo only works while the game is open.|Her şey sıfırlansın mı? Karakterlerin kaybolur. Geri alma yalnızca oyun açıkken çalışır.|¿Reiniciar todo? Tus figuras desaparecerán. Solo se puede deshacer mientras el juego esté abierto.|هل تريد إعادة كل شيء؟ ستختفي شخصياتك. التراجع ممكن فقط ما دامت اللعبة مفتوحة.
Ja, neu anfangen|Yes, start over|Evet, baştan başla|Sí, empezar de nuevo|نعم، ابدأ من جديد
Reinschlüpfen|Become this figure|Karaktere gir|Ser esta figura|تقمّص الشخصية
Aufsetzen|Put on|Tak|Ponerse|البس
Folgen|Follow|Takip et|Seguir|اتبعني
Nicht mehr folgen|Stop following|Takibi bırak|Dejar de seguir|توقف عن الاتباع
Anziehen|Dress|Giydir|Vestir|تغيير الملابس
Drehen|Turn|Döndür|Girar|تدوير
Einpacken|Pack|Paketle|Guardar|احزم
Weg|Remove|Kaldır|Quitar|إزالة
Geben|Give|Ver|Dar|أعطِ
In den Wagen|Into the cart|Arabaya koy|Al carrito|إلى العربة
Zurücklegen|Put back|Geri koy|Devolver|أعد إلى الرف
Du bist jetzt {}. Laufen mit WASD, ziehen zum Umschauen.|You are {} now. Walk with WASD, drag to look around.|Artık {} oldun. WASD ile yürü, bakmak için sürükle.|Ahora eres {}. Camina con WASD y arrastra para mirar.|أنت الآن {}. امشِ بأزرار WASD واسحب لتنظر حولك.
Du bist jetzt {}. Links laufen, ziehen zum Umschauen.|You are {} now. Walk on the left, drag to look around.|Artık {} oldun. Solda yürü, bakmak için sürükle.|Ahora eres {}. Camina a la izquierda y arrastra para mirar.|أنت الآن {}. امشِ من اليسار واسحب لتنظر حولك.
{} folgt jetzt {}.|{} now follows {}.|{} artık {} karakterini takip ediyor.|{} ahora sigue a {}.|{} يتبع الآن {}.
Da komme ich nicht hin.|I can't get there.|Oraya gidemiyorum.|No puedo llegar allí.|لا أستطيع الوصول إلى هناك.
Igitt, das ist noch roh!|Yuck, it's still raw!|Iyy, bu hâlâ çiğ!|¡Puaj, todavía está crudo!|يع، ما زال نيئًا!
Hier in der Vorschau ist VR gesperrt. Öffne das Spiel in der Brille über deine eigene Adresse.|VR is blocked in this preview. Open the game in the headset from its own address.|VR bu önizlemede kapalı. Oyunu gözlükte kendi adresinden aç.|La VR está bloqueada en esta vista previa. Abre el juego en las gafas desde su propia dirección.|الواقع الافتراضي محظور في هذه المعاينة. افتح اللعبة في النظارة من عنوانها الخاص.
VR konnte nicht starten: {}|VR could not start: {}|VR başlatılamadı: {}|No se pudo iniciar la VR: {}|تعذّر تشغيل الواقع الافتراضي: {}
Name|Name|İsim|Nombre|الاسم
Oma|Grandma|Büyükanne|Abuela|الجدة
Papa|Dad|Baba|Papá|الأب
Lehrerin|Teacher|Öğretmen|Profesora|معلمة
Musiklehrer|Music teacher|Müzik öğretmeni|Profesor de música|معلم الموسيقى
Schülerin|Student|Öğrenci|Alumna|تلميذة
Schüler|Student|Öğrenci|Alumno|تلميذ
Verkäufer|Shop assistant|Satıcı|Vendedor|بائع
Kassiererin|Cashier|Kasiyer|Cajera|أمينة الصندوق
Kundin|Customer|Müşteri|Clienta|زبونة
Kunde|Customer|Müşteri|Cliente|زبون
Koch|Cook|Aşçı|Cocinero|طباخ
Köchin|Cook|Aşçı|Cocinera|طباخة
spielt gern|loves to play|oyun oynamayı sever|le encanta jugar|يحب اللعب
rodelt gern|loves sledding|kızak kaymayı sever|le encantan los trineos|يحب التزلج
Polizist|Police officer|Polis memuru|Policía|شرطي
Kommissarin|Inspector|Komiser|Inspectora|مفتشة
Gärtner|Gardener|Bahçıvan|Jardinero|بستاني
Förster|Forest ranger|Orman korucusu|Guardabosques|حارس الغابة
Tierpflegerin|Pet keeper|Hayvan bakıcısı|Cuidadora de animales|مربية الحيوانات
Ärztin|Doctor|Doktor|Doctora|طبيبة
Krankenpfleger|Nurse|Hemşire|Enfermero|ممرض
Bademeister|Lifeguard|Cankurtaran|Socorrista|منقذ
Urlauberin|Holidaymaker|Tatilci|Veraneante|سائحة
Hotelchef|Hotel manager|Otel müdürü|Director del hotel|مدير الفندق
Hüttenwirtin|Lodge keeper|Kayak evi işletmecisi|Encargada del refugio|صاحبة الكوخ
Fußballtrainerin|Soccer coach|Futbol antrenörü|Entrenadora de fútbol|مدربة كرة القدم
Wanderin|Hiker|Yürüyüşçü|Excursionista|متنزهة
Badegast|Swimmer|Yüzücü|Bañista|سبّاح
Hotelgast|Hotel guest|Otel misafiri|Huésped|نزيل الفندق
zu Besuch|visiting|ziyarette|de visita|في زيارة
Tisch|Table|Masa|Mesa|طاولة
Schultisch|School desk|Okul sırası|Pupitre|مقعد دراسي
Stuhl|Chair|Sandalye|Silla|كرسي
Hocker|Stool|Tabure|Taburete|كرسي صغير
Sofa|Sofa|Kanepe|Sofá|أريكة
Bett|Bed|Yatak|Cama|سرير
Nachttisch|Nightstand|Komodin|Mesita de noche|منضدة سرير
Lowboard|Sideboard|Konsol|Aparador|خزانة منخفضة
Bücherregal|Bookshelf|Kitaplık|Estantería|رف كتب
Wandbord|Wall shelf|Duvar rafı|Repisa|رف حائط
Teppich|Rug|Halı|Alfombra|سجادة
Pflanze|Plant|Bitki|Planta|نبتة
Parkbank|Bench|Bank|Banco|مقعد حديقة
Küchenschrank|Kitchen cupboard|Mutfak dolabı|Armario de cocina|خزانة مطبخ
Kühlschrank|Fridge|Buzdolabı|Nevera|ثلاجة
Kleiderschrank|Wardrobe|Gardırop|Armario|خزانة ملابس
Herd|Stove|Ocak|Cocina de fuego|موقد
Spüle|Sink|Evye|Fregadero|مغسلة
Waschbecken|Washbasin|Lavabo|Lavabo|حوض غسيل
Badewanne|Bathtub|Küvet|Bañera|حوض استحمام
Klo|Toilet|Tuvalet|Váter|مرحاض
Fernseher|TV|Televizyon|Televisor|تلفاز
Radio|Radio|Radyo|Radio|راديو
Deckenlampe|Ceiling lamp|Tavan lambası|Lámpara de techo|مصباح سقف
Stehlampe|Floor lamp|Ayaklı lamba|Lámpara de pie|مصباح أرضي
Nachtlampe|Night light|Gece lambası|Lámpara de noche|مصباح ليلي
Tafel|Blackboard|Yazı tahtası|Pizarra|سبورة
Topf|Pot|Tencere|Olla|قدر
Pfanne|Pan|Tava|Sartén|مقلاة
Teller|Plate|Tabak|Plato|صحن
Tasse|Cup|Fincan|Taza|كوب
Ei|Egg|Yumurta|Huevo|بيضة
Wurst|Sausage|Sosis|Salchicha|نقانق
Tomate|Tomato|Domates|Tomate|طماطم
Möhre|Carrot|Havuç|Zanahoria|جزرة
Käse|Cheese|Peynir|Queso|جبن
Brot|Bread|Ekmek|Pan|خبز
Apfel|Apple|Elma|Manzana|تفاحة
Banane|Banana|Muz|Plátano|موزة
Orange|Orange|Portakal|Naranja|برتقالة
Kuchen|Cake|Pasta|Pastel|كعكة
Eis|Ice cream|Dondurma|Helado|مثلجات
Milch|Milk|Süt|Leche|حليب
Saft|Juice|Meyve suyu|Zumo|عصير
Kekse|Cookies|Kurabiye|Galletas|بسكويت
Nudeln|Pasta|Makarna|Pasta|معكرونة
Schokolade|Chocolate|Çikolata|Chocolate|شوكولاتة
Joghurt|Yoghurt|Yoğurt|Yogur|زبادي
Ball|Ball|Top|Pelota|كرة
Bauklotz|Building block|Yapı küpü|Bloque|مكعب
Teddy|Teddy bear|Oyuncak ayı|Osito|دبدوب
Badeente|Rubber duck|Banyo ördeği|Patito de goma|بطة مطاطية
Buch|Book|Kitap|Libro|كتاب
Gitarre|Guitar|Gitar|Guitarra|غيتار
Luftballon|Balloon|Balon|Globo|بالون
Geschenk|Present|Hediye|Regalo|هدية
Tannenbaum|Fir tree|Çam ağacı|Abeto|شجرة تنوب
Schatztruhe|Treasure chest|Hazine sandığı|Cofre del tesoro|صندوق كنز
Strohhut|Straw hat|Hasır şapka|Sombrero de paja|قبعة قش
Krone|Crown|Taç|Corona|تاج
Mütze|Beanie|Bere|Gorro|قبعة صوفية
Brille|Glasses|Gözlük|Gafas|نظارة
Hasenohren|Bunny ears|Tavşan kulakları|Orejas de conejo|أذنا أرنب
Polizeimütze|Police cap|Polis şapkası|Gorra de policía|قبعة شرطي
Kochmütze|Chef's hat|Aşçı şapkası|Gorro de cocinero|قبعة طباخ
Rutsche|Slide|Kaydırak|Tobogán|زحليقة
Schaukel|Swing|Salıncak|Columpio|أرجوحة
Karussell|Merry-go-round|Atlıkarınca|Tiovivo|دوّامة
Sandkasten|Sandbox|Kum havuzu|Arenero|صندوق رمل
Baum|Tree|Ağaç|Árbol|شجرة
Eisstand|Ice cream stand|Dondurma tezgâhı|Puesto de helados|كشك مثلجات
Tierkorb|Pet basket|Hayvan sepeti|Cesta de mascota|سلة الحيوان
Tierhütte|Pet house|Hayvan kulübesi|Caseta|بيت الحيوان
Futternapf|Food bowl|Mama kabı|Comedero|وعاء الطعام
Kratzbaum|Cat tree|Kedi ağacı|Rascador|شجرة القطط
Laterne|Lantern|Fener|Farol|فانوس
Staffelei|Easel|Şövale|Caballete|حامل لوحات
Klavier|Piano|Piyano|Piano|بيانو
Trommel|Drum|Davul|Tambor|طبل
Spiegel|Mirror|Ayna|Espejo|مرآة
Kinoleinwand|Cinema screen|Sinema perdesi|Pantalla de cine|شاشة سينما
Baumstumpf|Tree stump|Ağaç kütüğü|Tocón|جذع شجرة
Picknickdecke|Picnic blanket|Piknik örtüsü|Manta de picnic|بطانية نزهة
Fußballtor|Soccer goal|Futbol kalesi|Portería|مرمى
Zelt|Tent|Çadır|Tienda de campaña|خيمة
Lagerfeuer|Campfire|Kamp ateşi|Hoguera|نار المخيم
Busch|Bush|Çalı|Arbusto|شجيرة
Schilf|Reeds|Sazlık|Juncos|قصب
Laubhaufen|Pile of leaves|Yaprak yığını|Montón de hojas|كومة أوراق
Hohler Baum|Hollow tree|Kovuk ağaç|Árbol hueco|شجرة مجوفة
Karton|Cardboard box|Karton kutu|Caja de cartón|صندوق كرتون
Nest|Nest|Yuva|Nido|عش
Sonnenliege|Sun lounger|Şezlong|Tumbona|كرسي شمس
Sonnenschirm|Parasol|Güneş şemsiyesi|Sombrilla|مظلة شمس
Schwimmring|Swim ring|Can simidi|Flotador|عوامة
Palme|Palm tree|Palmiye|Palmera|نخلة
Sandburg|Sandcastle|Kumdan kale|Castillo de arena|قلعة رملية
Sprungturm|Diving tower|Atlama kulesi|Trampolín|برج القفز
Schneemann|Snowman|Kardan adam|Muñeco de nieve|رجل ثلج
Iglu|Igloo|İglo|Iglú|كوخ ثلجي
Schlitten|Sled|Kızak|Trineo|مزلجة
Schneetanne|Snowy fir|Karlı çam|Abeto nevado|شجرة تنوب ثلجية
Kamin|Fireplace|Şömine|Chimenea|مدفأة
Einkaufswagen|Shopping cart|Alışveriş arabası|Carrito|عربة تسوق
Kassenband|Checkout belt|Kasa bandı|Cinta de caja|سير الصندوق
Warenregal|Grocery shelf|Ürün rafı|Estante de productos|رف البضائع
Obststand|Fruit stand|Meyve tezgâhı|Puesto de fruta|كشك الفواكه
Kühlregal|Chilled shelf|Soğutmalı raf|Estante refrigerado|رف مبرّد
Stern|Star|Yıldız|Estrella|نجمة
Schlüssel|Key|Anahtar|Llave|مفتاح
Uhr|Watch|Saat|Reloj|ساعة
Trillerpfeife|Whistle|Düdük|Silbato|صافرة
Brief|Letter|Mektup|Carta|رسالة
Tasche|Bag|Çanta|Bolso|حقيبة
Lupe|Magnifying glass|Büyüteç|Lupa|عدسة مكبرة
Muschel|Shell|Deniz kabuğu|Concha|صدفة
Papierkugel|Paper ball|Kâğıt topu|Bola de papel|كرة ورق
Blatt|Leaf|Yaprak|Hoja|ورقة شجر
Pilz|Mushroom|Mantar|Seta|فطر
Blume|Flower|Çiçek|Flor|زهرة
Schneeball|Snowball|Kartopu|Bola de nieve|كرة ثلج
Katze|Cat|Kedi|Gato|قطة
Hund|Dog|Köpek|Perro|كلب
Hase|Rabbit|Tavşan|Conejo|أرنب
Igel|Hedgehog|Kirpi|Erizo|قنفذ
Fuchs|Fox|Tilki|Zorro|ثعلب
Schildkröte|Turtle|Kaplumbağa|Tortuga|سلحفاة
Küken|Chick|Civciv|Pollito|كتكوت
Papagei|Parrot|Papağan|Loro|ببغاء
Mini-Einhorn|Mini unicorn|Mini tek boynuzlu at|Mini unicornio|وحيد القرن الصغير
Baby-Drache|Baby dragon|Bebek ejderha|Bebé dragón|تنين صغير
Münzen|Coins|Jeton|Monedas|عملات
Sterne tauschen|Swap stars|Yıldız değiştir|Cambiar estrellas|استبدل النجوم
Münzen gibt es für Aufgaben. Du kannst auch Sterne tauschen.|You earn coins by helping people. You can also swap stars.|Görev yaparak jeton kazanırsın. Yıldız da değiştirebilirsin.|Ganas monedas ayudando. También puedes cambiar estrellas.|تكسب العملات بإنجاز المهام. ويمكنك أيضًا استبدال النجوم.
{} Stern gegen {} Münzen|{} star for {} coins|{} yıldıza {} jeton|{} estrella por {} monedas|{} نجمة مقابل {} عملات
{} Sterne gegen {} Münzen|{} stars for {} coins|{} yıldıza {} jeton|{} estrellas por {} monedas|{} نجوم مقابل {} عملات
Dir fehlt noch 1 Münze. Hilf jemandem oder tausche Sterne.|You need 1 more coin. Help someone or swap stars.|1 jeton daha gerek. Birine yardım et ya da yıldız değiştir.|Te falta 1 moneda. Ayuda a alguien o cambia estrellas.|تنقصك عملة واحدة. ساعد أحدًا أو استبدل النجوم.
Dir fehlen noch {} Münzen. Hilf jemandem oder tausche Sterne.|You need {} more coins. Help someone or swap stars.|{} jeton daha gerek. Birine yardım et ya da yıldız değiştir.|Te faltan {} monedas. Ayuda a alguien o cambia estrellas.|تنقصك {} عملات. ساعد أحدًا أو استبدل النجوم.
Bezahlen|Pay|Öde|Pagar|ادفع
Dein Einkauf: {} Teile, zusammen {} Münzen. Du hast {}.|Your shopping: {} items, {} coins in total. You have {}.|Alışverişin: {} ürün, toplam {} jeton. Sende {} var.|Tu compra: {} artículos, {} monedas en total. Tienes {}.|مشترياتك: {} قطع، المجموع {} عملات. لديك {}.
Noch nichts dabei. Nimm Waren in die Hand oder schieb einen Einkaufswagen und leg sie hinein.|Nothing yet. Take goods in your hand, or push a cart and put them in.|Henüz bir şey yok. Ürünleri eline al ya da bir alışveriş arabası itip içine koy.|Todavía no llevas nada. Coge productos con la mano o empuja un carrito y mételos dentro.|لا شيء بعد. خذ البضائع بيدك أو ادفع عربة تسوّق وضعها فيها.
Eingekauft! Alles ist jetzt im Rucksack.|All paid! Everything is in your backpack now.|Alışveriş tamam! Hepsi artık sırt çantanda.|¡Compra hecha! Todo está ahora en la mochila.|تم الشراء! كل شيء الآن في حقيبة الظهر.
Erst an der Kasse bezahlen!|Pay at the checkout first!|Önce kasada öde!|¡Primero paga en la caja!|ادفع عند الصندوق أولًا!
Dein Rabatt: {} Prozent auf den nächsten Kauf|Your discount: {} percent off your next purchase|İndirimin: bir sonraki alışverişte yüzde {}|Tu descuento: {} por ciento en la próxima compra|خصمك: {} بالمئة على الشراء التالي
Code einlösen|Redeem code|Kodu kullan|Canjear código|استخدم الرمز
Code eingeben|Enter code|Kodu gir|Introduce el código|أدخل الرمز
Codes kannst du am Handy oder PC eingeben, nicht in der Brille.|You can enter codes on a phone or PC, not in the headset.|Kodları telefonda ya da bilgisayarda girebilirsin, gözlükte değil.|Los códigos se introducen en el móvil o el PC, no en las gafas.|يمكنك إدخال الرموز على الهاتف أو الحاسوب، وليس في النظارة.
Diesen Code gibt es nicht.|This code doesn't exist.|Böyle bir kod yok.|Ese código no existe.|هذا الرمز غير موجود.
Dieser Code wurde schon benutzt.|This code has already been used.|Bu kod zaten kullanıldı.|Ese código ya se ha usado.|هذا الرمز مستخدم من قبل.
Dieser Code ist abgelaufen.|This code has expired.|Bu kodun süresi doldu.|Ese código ha caducado.|انتهت صلاحية هذا الرمز.
Das hat gerade nicht geklappt. Versuch es später noch einmal.|That didn't work just now. Try again later.|Şu an olmadı. Daha sonra tekrar dene.|Ahora no ha funcionado. Inténtalo más tarde.|لم ينجح ذلك الآن. حاول مرة أخرى لاحقًا.
Code eingelöst: {}|Code redeemed: {}|Kod kullanıldı: {}|Código canjeado: {}|تم استخدام الرمز: {}
{} Prozent Rabatt|{} percent off|Yüzde {} indirim|{} por ciento de descuento|خصم {} بالمئة
Geschenk für dich: {}|A present for you: {}|Sana hediye: {}|Un regalo para ti: {}|هدية لك: {}
Online|Online|Çevrimiçi|En línea|عبر الإنترنت
Online ist an: Spielername, Sterne, Münzen und Spielzeit gehen an den Betreiber. Dafür gibt es Geschenke und Codes.|Online is on: player name, stars, coins and play time are sent to the operator. In return there are presents and codes.|Çevrimiçi açık: oyuncu adı, yıldız, jeton ve oyun süresi işletmeciye gönderilir. Karşılığında hediyeler ve kodlar var.|En línea activado: el nombre, las estrellas, las monedas y el tiempo de juego se envían al operador. A cambio hay regalos y códigos.|الاتصال مفعّل: يُرسل اسم اللاعب والنجوم والعملات ووقت اللعب إلى المشغّل. في المقابل توجد هدايا ورموز.
Online ist aus: Nichts verlässt dieses Gerät. Zum Einschalten bitte einen Erwachsenen fragen.|Online is off: nothing leaves this device. Ask a grown-up before turning it on.|Çevrimiçi kapalı: bu cihazdan hiçbir şey gönderilmez. Açmadan önce bir yetişkine sor.|En línea desactivado: nada sale de este dispositivo. Pregunta a un adulto antes de activarlo.|الاتصال متوقف: لا شيء يغادر هذا الجهاز. اسأل شخصًا بالغًا قبل التشغيل.
Spielername|Player name|Oyuncu adı|Nombre de jugador|اسم اللاعب
Ja, mache ich!|Yes, I'll do it!|Evet, yaparım!|¡Sí, lo hago!|نعم، سأفعل ذلك!
Später|Later|Sonra|Más tarde|لاحقًا
Andere Aufgabe|Another task|Başka görev|Otra tarea|مهمة أخرى
Weiter|Continue|Devam|Seguir|متابعة
Danke!|Thank you!|Teşekkürler!|¡Gracias!|شكرًا!
Geschafft!|You did it!|Başardın!|¡Conseguido!|أحسنت!
Super gemacht!|Great job!|Harika iş!|¡Buen trabajo!|عمل رائع!
Toll geholfen!|What a big help!|Harika yardım ettin!|¡Qué gran ayuda!|مساعدة رائعة!
Extra-Stern!|Extra star!|Ekstra yıldız!|¡Estrella extra!|نجمة إضافية!
Für {}|For {}|{} için|Para {}|من أجل {}
Für {}: {} von {}|For {}: {} of {}|{} için: {} / {}|Para {}: {} de {}|من أجل {}: {} من {}
{} von {}|{} of {}|{} / {}|{} de {}|{} من {}
Hallo! Schön, dass du da bist.|Hello! Nice to see you.|Merhaba! Seni görmek güzel.|¡Hola! Me alegro de verte.|مرحبًا! سعيد برؤيتك.
Was für ein schöner Tag!|What a lovely day!|Ne güzel bir gün!|¡Qué día tan bonito!|يا له من يوم جميل!
Hast du schon einen Stern gefunden?|Have you found a star yet?|Hiç yıldız buldun mu?|¿Ya has encontrado una estrella?|هل وجدت نجمة بعد؟
Ich habe gerade viel zu tun.|I'm quite busy right now.|Şu an çok işim var.|Ahora tengo mucho que hacer.|أنا مشغول الآن.
Schau mal in die Schubladen, da ist manchmal etwas drin.|Check the drawers, sometimes there's something inside.|Çekmecelere bak, bazen içinde bir şey olur.|Mira en los cajones, a veces hay algo dentro.|انظر في الأدراج، أحيانًا يوجد شيء بداخلها.
Bis bald!|See you soon!|Yakında görüşürüz!|¡Hasta pronto!|إلى اللقاء!
Du hilfst gerade {}. Mach das zuerst fertig!|You're helping {} right now. Finish that first!|Şu an {} için çalışıyorsun. Önce onu bitir!|Ahora estás ayudando a {}. ¡Termina eso primero!|أنت تساعد {} الآن. أنجز ذلك أولًا!
Das Spiel lädt …|Loading the game …|Oyun yükleniyor …|Cargando el juego …|جارٍ تحميل اللعبة …
Laufen|Walk|Yürü|Caminar|المشي
Schließen|Close|Kapat|Cerrar|إغلاق
Jedes Tier braucht Futter und Pflege. Überlege gut, wie viele du versorgen kannst.|Every pet needs food and care. Think about how many you can look after.|Her hayvanın mamaya ve bakıma ihtiyacı var. Kaç tanesine bakabileceğini iyi düşün.|Cada mascota necesita comida y cuidados. Piensa bien cuántas puedes atender.|كل حيوان يحتاج إلى الطعام والرعاية. فكر جيدًا كم حيوانًا يمكنك الاعتناء به.
satt {} %, gepflegt {} %|fed {} %, groomed {} %|tokluk %{}, bakım %{}|comida {} %, cuidado {} %|الشبع {}٪، العناية {}٪
Füttern|Feed|Besle|Dar de comer|أطعم
Bürsten|Brush|Tara|Cepillar|مشّط
{} hat Hunger.|{} is hungry.|{} acıktı.|{} tiene hambre.|{} جائع.
{} möchte gebürstet werden.|{} wants to be brushed.|{} taranmak istiyor.|{} quiere que lo cepillen.|{} يريد التمشيط.
{} braucht dringend Hilfe, sonst kommt Rana!|{} needs help urgently, or Rana will come!|{} acil yardım bekliyor, yoksa Rana gelecek!|¡{} necesita ayuda urgente o vendrá Rana!|{} يحتاج إلى مساعدة عاجلة وإلا ستأتي رنا!
{} ist satt.|{} is full.|{} tok.|{} está lleno.|{} شبعان.
{} mag das nicht. Richtig ist: {}.|{} doesn't like that. The right food is: {}.|{} bunu sevmiyor. Doğrusu: {}.|A {} no le gusta eso. Lo correcto es: {}.|{} لا يحب ذلك. الطعام المناسب: {}.
Kein {} da. Im Tierladen kannst du welches kaufen.|No {} here. You can buy some at the pet shop.|{} yok. Evcil hayvan dükkânından alabilirsin.|No hay {}. Puedes comprarlo en la tienda de mascotas.|لا يوجد {}. يمكنك شراؤه من متجر الحيوانات.
{} war zu lange allein und wohnt jetzt bei Rana im Tierladen. Dort kannst du es zurückholen.|{} was alone too long and now lives with Rana at the pet shop. You can bring it back in the shop.|{} çok uzun süre yalnız kaldı ve artık evcil hayvan dükkânında Rana'nın yanında. Mağazadan geri alabilirsin.|{} estuvo solo demasiado tiempo y ahora vive con Rana en la tienda de mascotas. Puedes recuperarlo en la tienda.|بقي {} وحيدًا طويلًا ويعيش الآن مع رنا في متجر الحيوانات. يمكنك استعادته من المتجر.
Bei Rana: Tiere zurückholen|With Rana: bring pets back|Rana'nın yanında: geri al|Con Rana: recuperar mascotas|عند رنا: استعد حيواناتك
Tiere ansehen|See the pets|Hayvanlara bak|Ver mascotas|شاهد الحيوانات
Fleischfutter|Meat food|Etli mama|Comida de carne|طعام اللحم
Grünfutter|Green food|Yeşil yem|Forraje verde|طعام أخضر
Körnerfutter|Seed food|Tahıl yemi|Comida de semillas|طعام الحبوب
Zauberfutter|Magic food|Sihirli mama|Comida mágica|طعام سحري
Futterregal|Pet food shelf|Mama rafı|Estante de comida|رف طعام الحيوانات
Tierfutter|Pet food|Hayvan maması|Comida para mascotas|طعام الحيوانات
1 Stern|1 star|1 yıldız|1 estrella|نجمة واحدة
1 Münze|1 coin|1 jeton|1 moneda|عملة واحدة
+ {} Münzen|+ {} coins|+ {} jeton|+ {} monedas|+ {} عملات
{} + {}|{} + {}|{} + {}|{} + {}|{} + {}
Spielen|Play|Oyna|Jugar|العب
Weiterspielen|Continue|Devam et|Continuar|تابع اللعب
Hallo! Schön, dass du da bist. Tippe auf die Küche und komm herein!|Hello! I'm so glad you're here. Tap the kitchen and come in!|Merhaba! Geldiğine çok sevindim. Mutfağa dokun ve içeri gel!|¡Hola! Qué bien que estés aquí. ¡Toca la cocina y entra!|مرحبًا! يسعدني أنك هنا. المس المطبخ وادخل!
Tippe auf den Boden, dann läuft deine Figur dorthin.|Tap the floor and your character walks there.|Zemine dokun, karakterin oraya yürür.|Toca el suelo y tu personaje irá allí.|المس الأرض فتمشي شخصيتك إلى هناك.
Oje, meine Brille ist weg! Siehst du sie? Tippe sie an.|Oh dear, my glasses are gone! Can you see them? Tap them.|Eyvah, gözlüğüm kayboldu! Görüyor musun? Ona dokun.|¡Ay, no encuentro mis gafas! ¿Las ves? Tócalas.|يا إلهي، ضاعت نظارتي! هل تراها؟ المسها.
Du hast sie! Tippe mich an, dann bringst du sie mir.|You've got them! Tap me and you'll bring them over.|Buldun! Bana dokun, onu bana getir.|¡Las tienes! Tócame y me las traes.|وجدتها! المسني لتحضرها إليّ.
Danke, du bist ein Schatz! Fünf Sterne für dich. Wer ein Ausrufezeichen über dem Kopf hat, braucht auch deine Hilfe.|Thank you, you're a treasure! Five stars for you. Anyone with an exclamation mark needs your help too.|Teşekkürler, bir tanesin! Sana beş yıldız. Başının üstünde ünlem olan herkesin yardımına ihtiyacı var.|¡Gracias, eres un tesoro! Cinco estrellas para ti. Quien tenga un signo de exclamación también necesita tu ayuda.|شكرًا، أنت كنز! خمس نجوم لك. من فوق رأسه علامة تعجب يحتاج أيضًا إلى مساعدتك.
Los geht’s!|Let's go!|Haydi başlayalım!|¡Vamos!|هيا بنا!
Überspringen|Skip|Atla|Saltar|تخطٍّ
Freundebuch|Friends book|Arkadaş defteri|Libro de amigos|دفتر الأصدقاء
Freunde|Friends|Arkadaşlar|Amigos|الأصدقاء
Versteckte Puppen|Hidden dolls|Saklı bebekler|Muñecos escondidos|الدمى المخبأة
Hilf ihnen, dann werdet ihr Freunde. Tippe jemanden an, um ihn zu besuchen.|Help them and you'll become friends. Tap someone to visit them.|Onlara yardım et, arkadaş olun. Ziyaret etmek için birine dokun.|Ayúdalos y os haréis amigos. Toca a alguien para visitarlo.|ساعدهم لتصبحوا أصدقاء. المس أحدهم لزيارته.
{} von {} gesammelt|{} of {} collected|{} / {} toplandı|{} de {} reunidos|تم جمع {} من {}
{}. Dafür gibt es {} Sterne!|{}. That earns {} stars!|{}. Bunun için {} yıldız!|{}. ¡Ganas {} estrellas!|{}. لك {} نجوم!
{}: {}|{}: {}|{}: {}|{}: {}|{}: {}
Von selbst|Automatic|Kendiliğinden|Automática|تلقائي
Musik|Music|Müzik|Música|الموسيقى
Speichern|Save|Kaydet|Guardar|حفظ
Teilen|Share|Paylaş|Compartir|مشاركة
Nochmal|Again|Tekrar|Otra vez|مرة أخرى
Winken|Wave|El salla|Saludar|لوّح
Springen|Jump|Zıpla|Saltar|اقفز
Tanzen|Dance|Dans et|Bailar|ارقص
Fotos|Photos|Fotoğraflar|Fotos|الصور
Foto|Photo|Fotoğraf|Foto|صورة
Film|Film|Film|Película|فيلم
Stopp|Stop|Dur|Parar|إيقاف
Zurück|Back|Geri|Atrás|رجوع
Fertig|Done|Tamam|Listo|تم
Weiß|White|Beyaz|Blanco|أبيض
Herzen|Hearts|Kalpler|Corazones|قلوب
Comic|Comic|Çizgi roman|Cómic|كوميك
Sterne|Stars|Yıldızlar|Estrellas|نجوم
Tiere|Pets|Hayvanlar|Mascotas|الحيوانات
Hoodie|Hoodie|Kapüşonlu|Sudadera|هودي
Fee|Fairy|Peri|Hada|جنية
Superheld|Superhero|Süper kahraman|Superhéroe|بطل خارق
Zopf|Ponytail|At kuyruğu|Coleta|ذيل حصان
Haare|Hair|Saç|Pelo|الشعر
Figuren|Characters|Karakterler|Figuras|الشخصيات
Überraschung|Surprise|Sürpriz|Sorpresa|مفاجأة
Farbe|Colour|Renk|Color|اللون
Tapete|Wallpaper|Duvar kâğıdı|Papel pintado|ورق الجدران
Zimmer|Rooms|Odalar|Habitaciones|الغرف
Such dir etwas aus|Pick something|Bir şey seç|Elige algo|اختر شيئًا
Such dir erst etwas aus|Pick something first|Önce bir şey seç|Primero elige algo|اختر شيئًا أولًا
Such dir etwas aus und tippe dann auf ein Zimmer|Pick something, then tap a room|Bir şey seç, sonra bir odaya dokun|Elige algo y luego toca una habitación|اختر شيئًا ثم المس غرفة
Jetzt auf ein Zimmer tippen|Now tap a room|Şimdi bir odaya dokun|Ahora toca una habitación|المس الآن غرفة
Regenbogen|Rainbow|Gökkuşağı|Arcoíris|قوس قزح
Bonbon|Candy|Şeker|Caramelo|حلوى
Mitternacht|Midnight|Gece yarısı|Medianoche|منتصف الليل
Karo|Checks|Kareli|Cuadros|مربعات
Punkte|Dots|Puantiye|Lunares|نقاط
Mond|Moon|Ay|Luna|قمر
Wolken|Clouds|Bulutlar|Nubes|غيوم
Wellen|Waves|Dalgalar|Olas|أمواج
Blätter|Leaves|Yapraklar|Hojas|أوراق
Noten|Notes|Notalar|Notas|نغمات
Bögen|Arches|Kemerler|Arcos|أقواس
Berge|Mountains|Dağlar|Montañas|جبال
Meer|Sea|Deniz|Mar|بحر
Einfarbig|Plain|Düz renk|Liso|لون واحد
Pizza|Pizza|Pizza|Pizza|بيتزا
Spaghetti|Spaghetti|Spagetti|Espaguetis|سباغيتي
Nudelauflauf|Pasta bake|Fırın makarna|Pasta al horno|معكرونة بالفرن
Gemüsesuppe|Vegetable soup|Sebze çorbası|Sopa de verduras|حساء خضار
Pfannkuchen|Pancakes|Pankek|Tortitas|فطائر
Burger|Burger|Burger|Hamburguesa|برغر
Hotdog|Hot dog|Sosisli|Perrito caliente|هوت دوغ
Käsetoast|Cheese toast|Peynirli tost|Tostada de queso|توست بالجبن
Omelett|Omelette|Omlet|Tortilla|عجة
Obstsalat|Fruit salad|Meyve salatası|Macedonia|سلطة فواكه
Schokotorte|Chocolate cake|Çikolatalı pasta|Tarta de chocolate|كعكة شوكولاتة
Eisbecher|Sundae|Dondurma kupası|Copa de helado|كأس مثلجات
Bananenshake|Banana shake|Muzlu süt|Batido de plátano|مخفوق الموز
Kakao|Hot chocolate|Sıcak çikolata|Chocolate caliente|كاكاو ساخن
Zaubersuppe|Magic soup|Sihirli çorba|Sopa mágica|حساء سحري
Es brutzelt …|Sizzling …|Cızırdıyor …|Se está cocinando …|يُطهى الآن …
Kochen!|Cook!|Pişir!|¡A cocinar!|اطبخ!
Der Topf ist leer. Wirf bis zu drei Zutaten hinein!|The pot is empty. Throw in up to three ingredients!|Tencere boş. En fazla üç malzeme at!|La olla está vacía. ¡Echa hasta tres ingredientes!|القدر فارغ. ارمِ فيه حتى ثلاثة مكونات!
Zutaten|Ingredients|Malzemeler|Ingredientes|المكونات
Dein Kochbuch: {} von {}|Your cookbook: {} of {}|Yemek kitabın: {} / {}|Tu recetario: {} de {}|كتاب وصفاتك: {} من {}
Da ist {} drin. Probier es aus!|It contains {}. Try it out!|İçinde {} var. Dene bakalım!|Lleva {}. ¡Pruébalo!|يحتوي على {}. جرّب!
Neues Rezept: {}|New recipe: {}|Yeni tarif: {}|Receta nueva: {}|وصفة جديدة: {}
Ups, das wurde eine Zaubersuppe!|Oops, that turned into magic soup!|Hoppala, sihirli çorba oldu!|¡Ups, ha salido una sopa mágica!|عفوًا، صار حساءً سحريًا!
{} ist fertig!|{} is ready!|{} hazır!|¡{} está listo!|{} جاهز!
{} + ?|{} + ?|{} + ?|{} + ?|{} + ؟
Wunsch erfüllt!|Wish granted!|Dilek gerçekleşti!|¡Deseo cumplido!|تحققت الأمنية!
Ich wünsche mir: {}!|I wish for: {}!|Şunu istiyorum: {}!|¡Me gustaría: {}!|أتمنى: {}!
Kochen|Cook|Pişir|Cocinar|اطبخ
Etwas anderes|Something else|Başka bir şey|Otra cosa|شيء آخر
Dino|Dino|Dinozor|Dino|ديناصور
Rakete|Rocket|Roket|Cohete|صاروخ
Roboter|Robot|Robot|Robot|روبوت
Schneekugel|Snow globe|Kar küresi|Bola de nieve|كرة ثلجية
Pokal|Trophy|Kupa|Trofeo|كأس
Hallo {}! Ich habe heute an dich gedacht. Komm mich bald besuchen!|Hello {}! I thought of you today. Come and visit me soon!|Merhaba {}! Bugün seni düşündüm. Yakında beni ziyarete gel!|¡Hola, {}! Hoy he pensado en ti. ¡Ven a verme pronto!|مرحبًا {}! فكرت بك اليوم. تعال لزيارتي قريبًا!
Liebe Grüße an {}! Ich habe etwas Tolles für dich eingepackt.|Best wishes to {}! I packed something great for you.|{} için sevgiler! Sana harika bir şey paketledim.|¡Saludos para {}! Te he envuelto algo genial.|تحياتي إلى {}! لقد أعددت لك شيئًا رائعًا.
{}, mit dir macht alles mehr Spaß. Das hier ist für dich!|{}, everything is more fun with you. This is for you!|{}, seninle her şey daha eğlenceli. Bu senin için!|{}, contigo todo es más divertido. ¡Esto es para ti!|{}، كل شيء أكثر متعة معك. هذا لك!
Huhu {}! Weißt du noch, wie lustig es neulich war? Hier kommt eine Überraschung!|Hey {}! Remember how much fun we had? Here comes a surprise!|Hey {}! Geçen gün ne kadar eğlenmiştik, hatırlıyor musun? İşte bir sürpriz!|¡Eh, {}! ¿Recuerdas lo bien que lo pasamos? ¡Aquí va una sorpresa!|أهلًا {}! هل تذكر كم استمتعنا؟ إليك مفاجأة!
Hallo {}! Wollen wir bald zusammen kochen? Bis dahin gibt es das hier.|Hello {}! Shall we cook together soon? Until then, here is this.|Merhaba {}! Yakında birlikte yemek yapalım mı? O zamana kadar bu senin.|¡Hola, {}! ¿Cocinamos juntos pronto? Hasta entonces, toma esto.|مرحبًا {}! هل نطبخ معًا قريبًا؟ حتى ذلك الحين، هذا لك.
Post für dich!|Mail for you!|Sana mektup var!|¡Tienes correo!|لديك رسالة!
Tippen zum Öffnen|Tap to open|Açmak için dokun|Toca para abrir|المس للفتح
Briefmarken|Stamps|Pullar|Sellos|الطوابع
Jeden Tag kommt ein Brief mit einer neuen Marke.|A letter with a new stamp comes every day.|Her gün yeni pullu bir mektup gelir.|Cada día llega una carta con un sello nuevo.|تصل كل يوم رسالة بطابع جديد.
Dein Geschenk liegt im Rucksack.|Your gift is in the backpack.|Hediyen sırt çantanda.|Tu regalo está en la mochila.|هديتك في حقيبة الظهر.
Goldfisch|Goldfish|Japon balığı|Pez dorado|سمكة ذهبية
Blaufisch|Blue fish|Mavi balık|Pez azul|سمكة زرقاء
Clownfisch|Clownfish|Palyaço balığı|Pez payaso|سمكة المهرج
Kugelfisch|Pufferfish|Balon balığı|Pez globo|سمكة منتفخة
Krake|Octopus|Ahtapot|Pulpo|أخطبوط
Alter Stiefel|Old boot|Eski çizme|Bota vieja|حذاء قديم
Fische|Fish|Balıklar|Peces|الأسماك
Tor!|Goal!|Gol!|¡Gol!|هدف!
Gehalten!|Saved!|Kurtardı!|¡Parada!|تصدٍّ!
Daneben!|Missed!|Kaçtı!|¡Fuera!|خارج المرمى!
Wisch den Ball ins Tor!|Swipe the ball into the goal!|Topu kaleye kaydır!|¡Desliza el balón a la portería!|اسحب الكرة نحو المرمى!
Zieh den Haken zu einem Fisch!|Drag the hook to a fish!|Kancayı bir balığa sürükle!|¡Lleva el anzuelo hasta un pez!|اسحب الخطاف نحو سمكة!
Ein Stern!|A star!|Bir yıldız!|¡Una estrella!|نجمة!
Weltklasse!|World class!|Dünya klasında!|¡De primera!|مستوى عالمي!
Gut geschossen!|Good shooting!|İyi vuruş!|¡Buenos tiros!|تسديد جيد!
Das wird noch!|You'll get there!|Olacak, devam!|¡Ya saldrá!|ستنجح قريبًا!
Petri Heil!|Great catch!|Harika av!|¡Gran pesca!|صيد رائع!
Schön geangelt!|Nice fishing!|Güzel balık tuttun!|¡Bien pescado!|صيد جميل!
{} gefangen|{} caught|{} yakalandı|{} capturados|تم صيد {}
Elfmeter schießen|Take penalties|Penaltı at|Tirar penaltis|تسديد ركلات الجزاء
Angeln|Fishing|Balık tut|Pescar|صيد السمك
Kuscheln|Cuddle|Sev|Mimar|دلّل
Streicheln|Stroke|Okşa|Acariciar|مداعبة
Sitz|Sit|Otur|Siéntate|اجلس
Rolle|Roll|Yuvarlan|Rodar|تدحرج
Salto|Flip|Takla|Voltereta|شقلبة
Küsschen|Kiss|Öpücük|Besito|قبلة
Neuer Trick:|New trick:|Yeni numara:|Truco nuevo:|حركة جديدة:
Blitzsauber!|Squeaky clean!|Tertemiz!|¡Reluciente!|نظيف تمامًا!
Streichle|Stroke|Okşa:|Acaricia a|داعب
Kein {} da.|No {} here.|{} yok.|No hay {}.|لا يوجد {}.
Party!|Party!|Parti!|¡Fiesta!|حفلة!
Party feiern|Throw a party|Parti ver|Hacer una fiesta|أقم حفلة
Freunde einladen und tanzen|Invite friends and dance|Arkadaşlarını davet et ve dans et|Invita a tus amigos y baila|ادعُ أصدقاءك وارقص
Das war eine tolle Party!|That was a great party!|Harika bir partiydi!|¡Qué gran fiesta!|كانت حفلة رائعة!
Für eine Party brauchst du {} Münzen.|You need {} coins for a party.|Parti için {} jeton gerekiyor.|Necesitas {} monedas para una fiesta.|تحتاج إلى {} عملات لإقامة حفلة.
Das Foto liegt im Freundebuch.|The photo is in your friends book.|Fotoğraf arkadaş defterinde.|La foto está en el libro de amigos.|الصورة في كتاب الأصدقاء.
Malen|Paint|Boya|Pintar|تلوين
Ich gehe ins Tor|I'll be goalkeeper|Kaleye ben geçiyorum|Yo me pongo de portero|سأقف في المرمى
Ich schieße|I'll shoot|Ben şut atıyorum|Yo tiro|سأسدد
Schwing den Arm: Der Schuh trifft den Ball!|Swing your arm: the shoe hits the ball!|Kolunu salla: ayakkabı topa vurur!|Balancea el brazo: ¡la bota golpea el balón!|أرجح ذراعك: الحذاء يضرب الكرة!
Halte den Ball mit deinen Händen!|Stop the ball with your hands!|Topu ellerinle tut!|¡Para el balón con las manos!|أوقف الكرة بيديك!
Halte den Haken ins Wasser!|Dip the hook into the water!|Kancayı suya sok!|¡Mete el anzuelo en el agua!|ضع الخطاف في الماء!
Zieh hoch!|Pull up!|Yukarı çek!|¡Tira hacia arriba!|اسحب للأعلى!
Schwing den Arm wie ein Bein. Oder ziele mit dem Strahl aufs Tor und drücke ab.|Swing your arm like a leg. Or point the beam at the goal and press.|Kolunu bacak gibi salla. Ya da ışını kaleye tut ve bas.|Balancea el brazo como una pierna. O apunta el rayo a la portería y pulsa.|أرجح ذراعك كأنها ساق. أو وجّه الشعاع نحو المرمى واضغط.
Streck die Hände dahin, wo der Ball ankommt.|Reach out to where the ball arrives.|Ellerini topun geldiği yere uzat.|Lleva las manos adonde llega el balón.|مدّ يديك إلى حيث تصل الكرة.
Senk die Angel, bis der Haken bei einem Fisch ist. Dann hoch damit!|Lower the rod until the hook is near a fish. Then lift it!|Kanca bir balığa gelene kadar oltayı indir. Sonra kaldır!|Baja la caña hasta que el anzuelo esté junto a un pez. ¡Luego súbela!|أنزل الصنارة حتى يقترب الخطاف من سمكة. ثم ارفعها!
Reden|Talk|Konuş|Hablar|تحدّث
Haus|House|Ev|Casa|المنزل
Das gehört hierher und bleibt da.|That belongs here and stays.|Bu buraya ait ve burada kalıyor.|Esto es de aquí y se queda.|هذا ينتمي إلى هنا ويبقى هنا.
Ausbau|Extend|Genişlet|Ampliar|توسيع
Neues Stockwerk|New floor|Yeni kat|Piso nuevo|طابق جديد
{}. Stock: zwei neue Zimmer und ein Treppenhaus|Floor {}: two new rooms and a stairwell|{}. kat: iki yeni oda ve bir merdiven|Piso {}: dos habitaciones nuevas y una escalera|الطابق {}: غرفتان جديدتان ودرج
Welches Zimmer soll nach links?|Which room goes on the left?|Sola hangi oda gelsin?|¿Qué habitación va a la izquierda?|أي غرفة توضع على اليسار؟
Welches Zimmer soll in die Mitte?|Which room goes in the middle?|Ortaya hangi oda gelsin?|¿Qué habitación va en el centro?|أي غرفة توضع في الوسط؟
Abbrechen|Cancel|Vazgeç|Cancelar|إلغاء
Dein Haus hat ein neues Stockwerk!|Your house has a new floor!|Evinin yeni bir katı var!|¡Tu casa tiene un piso nuevo!|صار لبيتك طابق جديد!
Dein Haus ist jetzt ganz oben angekommen. Höher geht es nicht.|Your house has reached the top. It can't go any higher.|Evin en yükseğe ulaştı. Daha yükseğe çıkılamaz.|Tu casa ha llegado a lo más alto. No puede crecer más.|وصل بيتك إلى أقصى ارتفاع. لا يمكن أن يعلو أكثر.
Fahrstuhl am Treppenhaus|Elevator by the stairwell|Merdivenin yanında asansör|Ascensor junto a la escalera|مصعد بجانب الدرج
Fahrstuhl einbauen|Install elevator|Asansör yaptır|Instalar ascensor|تركيب مصعد
Der Fahrstuhl ist da!|The elevator is here!|Asansör geldi!|¡Ya está el ascensor!|وصل المصعد!
Der Fahrstuhl ist eingebaut und fährt in jedes Stockwerk.|The elevator is installed and goes to every floor.|Asansör kuruldu, her kata gidiyor.|El ascensor está instalado y llega a todos los pisos.|تم تركيب المصعد وهو يصل إلى كل طابق.
Rechts neben dem Treppenhaus ist kein Platz.|There is no room to the right of the stairwell.|Merdivenin sağında yer yok.|No hay sitio a la derecha de la escalera.|لا مكان على يمين الدرج.
Wohin fahren?|Where to?|Hangi kata?|¿A qué piso?|إلى أين؟
Erdgeschoss|Ground floor|Zemin kat|Planta baja|الطابق الأرضي
Friseursalon|Hair salon|Kuaför salonu|Peluquería|صالون الحلاقة
Waschen und Färben|Wash and colour|Yıkama ve boyama|Lavado y color|غسل وصبغ
Restaurant|Restaurant|Restoran|Restaurante|المطعم
Gastraum|Dining room|Yemek salonu|Comedor|صالة الطعام
Restaurantküche|Restaurant kitchen|Restoran mutfağı|Cocina del restaurante|مطبخ المطعم
Krankenhaus|Hospital|Hastane|Hospital|المستشفى
Empfang|Reception|Danışma|Recepción|الاستقبال
Krankenzimmer|Ward|Hasta odası|Habitación|غرفة المرضى
Untersuchung|Examination room|Muayene odası|Consulta|غرفة الفحص
Quatsch|Silly stuff|Komik şeyler|Tonterías|أشياء مضحكة
Gummihuhn|Rubber chicken|Lastik tavuk|Pollo de goma|دجاجة مطاطية
Pupskissen|Whoopee cushion|Pırt yastığı|Cojín de pedos|وسادة مضحكة
Froschkönig|Frog king|Kurbağa kral|Rey rana|الملك الضفدع
Tanzkaktus|Dancing cactus|Dans eden kaktüs|Cactus bailarín|الصبار الراقص
Kuckucksuhr|Cuckoo clock|Guguklu saat|Reloj de cuco|ساعة الوقواق
Lavalampe|Lava lamp|Lav lambası|Lámpara de lava|مصباح الحمم
Friseurstuhl|Salon chair|Kuaför koltuğu|Silla de peluquería|كرسي الحلاقة
Frisierspiegel|Styling mirror|Kuaför aynası|Espejo de peluquería|مرآة التصفيف
Waschsessel|Wash chair|Yıkama koltuğu|Lavacabezas|كرسي غسل الشعر
Trockenhaube|Hair dryer hood|Saç kurutma başlığı|Secador de casco|خوذة التجفيف
Shampoo|Shampoo|Şampuan|Champú|شامبو
Föhn|Hair dryer|Fön|Secador|مجفف الشعر
Kamm|Comb|Tarak|Peine|مشط
Esstisch|Dining table|Yemek masası|Mesa de comedor|طاولة الطعام
Pizzaofen|Pizza oven|Pizza fırını|Horno de pizza|فرن البيتزا
Menütafel|Menu board|Menü tahtası|Pizarra del menú|لوحة القائمة
Krankenbett|Hospital bed|Hasta yatağı|Cama de hospital|سرير المستشفى
Babybettchen|Baby cot|Bebek yatağı|Cuna|سرير الطفل
Tropf|Drip|Serum|Suero|المحلول
Röntgengerät|X-ray machine|Röntgen cihazı|Máquina de rayos X|جهاز الأشعة
Rollstuhl|Wheelchair|Tekerlekli sandalye|Silla de ruedas|كرسي متحرك
Empfangstresen|Reception desk|Danışma masası|Mostrador|مكتب الاستقبال
Verband|Bandage|Sargı bezi|Venda|ضمادة
Stethoskop|Stethoscope|Stetoskop|Estetoscopio|سماعة الطبيب
Bitty|Bitty|Bitty|Bitty|بيتي
Bittys|Bittys|Bittyler|Bittys|البيتيز
Bittys: {} von {} gefunden|Bittys: {} of {} found|Bittyler: {} / {} bulundu|Bittys: {} de {} encontrados|البيتيز: وجدت {} من {}
{} gefunden! {} von {} Bittys.|Found {}! {} of {} Bittys.|{} bulundu! {} / {} Bitty.|¡Has encontrado a {}! {} de {} Bittys.|وجدت {}! {} من {} بيتيز.
{} gefunden. Jetzt hast du alle Bittys!|Found {}. Now you have all the Bittys!|{} bulundu. Artık bütün Bittyler sende!|Has encontrado a {}. ¡Ya tienes todos los Bittys!|وجدت {}. لديك الآن كل البيتيز!
• Ein Bitty raschelt im Garten von Zuhause|• A Bitty is rustling in the garden at home|• Bir Bitty evin bahçesinde hışırdıyor|• Un Bitty hace ruido en el jardín de casa|• بيتي يخشخش في حديقة المنزل
• Ein Bitty spielt Verstecken bei der Schule|• A Bitty is playing hide and seek at school|• Bir Bitty okulda saklambaç oynuyor|• Un Bitty juega al escondite en la escuela|• بيتي يلعب الغميضة في المدرسة
• Ein Bitty steckt im Kaufhaus in einem Karton|• A Bitty is hiding in a box at the store|• Bir Bitty mağazada bir kutuda saklanıyor|• Un Bitty está en una caja en los grandes almacenes|• بيتي مختبئ في صندوق بالمتجر
• Ein Bitty sitzt im Park im Gebüsch|• A Bitty is sitting in the bushes at the park|• Bir Bitty parkta çalılıkta oturuyor|• Un Bitty está entre los arbustos del parque|• بيتي يجلس بين شجيرات الحديقة
• Ein Bitty wohnt im Wald im hohlen Baum|• A Bitty lives in a hollow tree in the forest|• Bir Bitty ormanda ağaç kovuğunda yaşıyor|• Un Bitty vive en un árbol hueco del bosque|• بيتي يسكن في شجرة مجوفة بالغابة
• Ein Bitty hat sich im Schwimmbad versteckt|• A Bitty is hiding at the pool|• Bir Bitty havuzda saklanıyor|• Un Bitty se ha escondido en la piscina|• بيتي مختبئ في المسبح
• Ein Bitty ist irgendwo am Strand|• A Bitty is somewhere on the beach|• Bir Bitty plajda bir yerde|• Un Bitty está en algún lugar de la playa|• بيتي في مكان ما على الشاطئ
• Ein Bitty steckt im Hotel in einem Karton|• A Bitty is hiding in a box at the hotel|• Bir Bitty otelde bir kutuda|• Un Bitty está en una caja en el hotel|• بيتي داخل صندوق في الفندق
• Ein Bitty spielt Verstecken in der Skihütte|• A Bitty is playing hide and seek in the ski hut|• Bir Bitty kayak evinde saklambaç oynuyor|• Un Bitty juega al escondite en la cabaña de esquí|• بيتي يلعب الغميضة في كوخ التزلج
• Ein Bitty friert im Winterland im hohlen Baum|• A Bitty is freezing in a hollow tree in winterland|• Bir Bitty kış diyarında ağaç kovuğunda üşüyor|• Un Bitty tiene frío en un árbol hueco del invierno|• بيتي يرتجف في شجرة مجوفة بأرض الشتاء
• Ein Bitty wartet beim Friseur auf eine neue Frisur|• A Bitty is waiting for a new haircut at the salon|• Bir Bitty kuaförde yeni saç modeli bekliyor|• Un Bitty espera un peinado nuevo en la peluquería|• بيتي ينتظر تسريحة جديدة عند الحلاق
• Ein Bitty schnuppert hinter dem Restaurant|• A Bitty is sniffing around the restaurant|• Bir Bitty restoranın arkasında kokluyor|• Un Bitty olfatea detrás del restaurante|• بيتي يشم الروائح خلف المطعم
• Ein Bitty versteckt sich beim Krankenhaus vor der Spritze|• A Bitty is hiding from the injection at the hospital|• Bir Bitty hastanede iğneden saklanıyor|• Un Bitty se esconde de la inyección en el hospital|• بيتي يختبئ من الحقنة عند المستشفى
Friseurin|Hairdresser|Kuaför|Peluquera|مصففة شعر
Kellnerin|Waitress|Garson|Camarera|نادلة
Stammgast|Regular guest|Müdavim|Clienta habitual|زبونة دائمة
Krankenschwester|Nurse|Hemşire|Enfermera|ممرضة
Arzt|Doctor|Doktor|Médico|طبيب
Kinderärztin|Children's doctor|Çocuk doktoru|Pediatra|طبيبة أطفال
Patient|Patient|Hasta|Paciente|مريض
Schwester {}|Nurse {}|Hemşire {}|Enfermera {}|الممرضة {}
Opa {}|Grandpa {}|{} Dede|Abuelo {}|الجد {}
Aushelfen|Help out|Yardım et|Echar una mano|تقديم المساعدة
Du hilfst beim Friseur!|You're helping at the salon!|Kuaförde yardım ediyorsun!|¡Ayudas en la peluquería!|أنت تساعد في صالون الحلاقة!
Du hilfst im Restaurant!|You're helping at the restaurant!|Restoranda yardım ediyorsun!|¡Ayudas en el restaurante!|أنت تساعد في المطعم!
Du hilfst im Krankenhaus!|You're helping at the hospital!|Hastanede yardım ediyorsun!|¡Ayudas en el hospital!|أنت تساعد في المستشفى!
So möchte ich aussehen!|I want to look like this!|Böyle görünmek istiyorum!|¡Quiero verme así!|أريد أن أبدو هكذا!
Das hätte ich gern:|I would like:|Şunları istiyorum:|Me gustaría:|أود أن أطلب:
Mir ist so heiß!|I feel so hot!|Çok sıcakladım!|¡Tengo mucho calor!|أشعر بحر شديد!
Aua, mein Knie!|Ouch, my knee!|Ah, dizim!|¡Ay, mi rodilla!|آه، ركبتي!
Mein Arm tut weh!|My arm hurts!|Kolum acıyor!|¡Me duele el brazo!|ذراعي تؤلمني!
Hicks! Hicks!|Hic! Hic!|Hık! Hık!|¡Hip! ¡Hip!|حُق! حُق!
Mein Bauch grummelt!|My tummy is rumbling!|Karnım gurulduyor!|¡Me ruge la barriga!|بطني يقرقر!
Ich habe grüne Punkte!|I have green spots!|Yeşil beneklerim var!|¡Tengo puntos verdes!|لدي نقاط خضراء!
Waschen|Wash|Yıka|Lavar|غسل
Fieber messen|Take temperature|Ateş ölç|Tomar la fiebre|قياس الحرارة
Pflaster|Plaster|Yara bandı|Tirita|لاصق جروح
Abhören|Listen|Dinle|Auscultar|فحص بالسماعة
Salbe|Cream|Merhem|Pomada|مرهم
Buh!|Boo!|Böö!|¡Bu!|بوو!
Tee|Tea|Çay|Té|شاي
Huch!|Oops!|Hoppala!|¡Uy!|أوه!
Perfekt!|Perfect!|Mükemmel!|¡Perfecto!|رائع!
Super Aushilfe!|Super helper!|Süper yardımcı!|¡Superayudante!|مساعد رائع!
Danke für die Hilfe!|Thanks for helping!|Yardımın için teşekkürler!|¡Gracias por ayudar!|شكرًا على المساعدة!
Zuhause, Schule, Läden, Friseur, Restaurant und Krankenhaus|Home, school, shops, hair salon, restaurant and hospital|Ev, okul, dükkânlar, kuaför, restoran ve hastane|Casa, escuela, tiendas, peluquería, restaurante y hospital|المنزل والمدرسة والمتاجر والحلاق والمطعم والمستشفى
Lange Hose|Trousers|Uzun pantolon|Pantalón largo|بنطال طويل
Kurze Hose|Shorts|Şort|Pantalón corto|بنطال قصير
Rock|Skirt|Etek|Falda|تنورة
Gummistiefel|Wellies|Lastik çizme|Botas de agua|حذاء مطاطي
Nichts|Nothing|Hiçbiri|Nada|لا شيء
Schal|Scarf|Atkı|Bufanda|وشاح
Kette|Necklace|Kolye|Collar|قلادة
Umhang|Cape|Pelerin|Capa|عباءة
Haarschleife|Hair bow|Saç fiyongu|Lazo|ربطة شعر
Baby|Baby|Bebek|Bebé|رضيع
Teenager|Teenager|Genç|Adolescente|مراهق
Großeltern|Grandparent|Büyükanne/Dede|Abuelos|الأجداد
Alter|Age|Yaş|Edad|العمر
Normal|Normal|Normal|Normal|عادي
Glücklich|Happy|Mutlu|Feliz|سعيد
Traurig|Sad|Üzgün|Triste|حزين
Wütend|Angry|Kızgın|Enfadado|غاضب
Verliebt|In love|Âşık|Enamorado|عاشق
Müde|Tired|Yorgun|Cansado|متعب
Überrascht|Surprised|Şaşkın|Sorprendido|متفاجئ
Albern|Silly|Şapşal|Tontorrón|مضحك
Cool|Cool|Havalı|Guay|رائع
Gefühl|Feeling|Duygu|Emoción|شعور
Färben|Paint|Boya|Pintar|تلوين
Wie fühlt sich {}?|How does {} feel?|{} nasıl hissediyor?|¿Cómo se siente {}?|كيف يشعر {}؟
Neue Farbe für|New colour for|Yeni renk:|Color nuevo para|لون جديد لـ
Wie vorher|As before|Eskisi gibi|Como antes|كما كان
Outfit {}|Outfit {}|Kıyafet {}|Conjunto {}|طقم {}
Outfit merken|Save outfit|Kıyafeti kaydet|Guardar conjunto|حفظ الطقم
Outfit löschen|Delete outfit|Kıyafeti sil|Borrar conjunto|حذف الطقم
Outfit gemerkt!|Outfit saved!|Kıyafet kaydedildi!|¡Conjunto guardado!|تم حفظ الطقم!
Dein Kleiderschrank ist voll. Lösche erst ein Outfit.|Your wardrobe is full. Delete an outfit first.|Dolabın dolu. Önce bir kıyafet sil.|Tu armario está lleno. Borra antes un conjunto.|خزانتك ممتلئة. احذف طقمًا أولًا.
Oberteil|Top|Üst|Parte de arriba|القطعة العلوية
Hose und Schuhe|Bottoms and shoes|Alt ve ayakkabı|Pantalón y zapatos|البنطال والحذاء
Schmuck|Accessories|Aksesuar|Accesorios|إكسسوارات
Farbe der Schuhe|Shoe colour|Ayakkabı rengi|Color de los zapatos|لون الحذاء
Farbe vom Schmuck|Accessory colour|Aksesuar rengi|Color del accesorio|لون الإكسسوار
Konfetti|Confetti|Konfeti|Confeti|قصاصات ملونة
Sand|Sand|Kum|Arena|رمل
Lava|Lava|Lav|Lava|حمم
Blumen|Flowers|Çiçekler|Flores|زهور
Rauten|Diamonds|Baklava|Rombos|معينات
Pfoten|Paws|Patiler|Huellas|آثار أقدام
Themen|Themes|Temalar|Temas|مواضيع
Schloss|Castle|Kale|Castillo|قلعة
Weltraum|Space|Uzay|Espacio|الفضاء
Dschungel|Jungle|Orman|Selva|الأدغال
Süßigkeiten|Sweets|Şekerler|Dulces|حلويات
Alle sieben Möbel|All seven pieces|Yedi mobilyanın hepsi|Los siete muebles|كل القطع السبع
Die Möbel gehören jetzt dir!|The furniture is yours now!|Mobilyalar artık senin!|¡Los muebles ya son tuyos!|الأثاث أصبح لك!
Lampe|Lamp|Lamba|Lámpara|مصباح
Regal|Shelf|Raf|Estantería|رف
Garten|Garden|Bahçe|Jardín|حديقة
Planschbecken|Paddling pool|Şişme havuz|Piscina hinchable|حوض سباحة صغير
Blumenbeet|Flower bed|Çiçek tarhı|Parterre de flores|حوض زهور
Gemüsebeet|Vegetable patch|Sebze bahçesi|Huerto|حوض خضروات
Trampolin|Trampoline|Trambolin|Cama elástica|ترامبولين
Gartenzaun|Garden fence|Bahçe çiti|Valla|سياج
Gartenzwerg|Garden gnome|Bahçe cücesi|Enanito de jardín|قزم الحديقة
Flamingo|Flamingo|Flamingo|Flamenco|فلامنغو
Gartenschaukel|Garden swing|Bahçe salıncağı|Balancín|أرجوحة الحديقة
Baumhaus|Tree house|Ağaç ev|Casa del árbol|بيت الشجرة
Gartenteich|Garden pond|Bahçe göleti|Estanque|بركة الحديقة
Wiese im Garten|Garden lawn|Bahçe çimi|Césped del jardín|عشب الحديقة
Gartenplatz|Garden patio|Bahçe alanı|Patio del jardín|ساحة الحديقة
Mein Garten|My garden|Bahçem|Mi jardín|حديقتي
Mein zweites Haus|My second house|İkinci evim|Mi segunda casa|بيتي الثاني
Zimmer links|Left room|Sol oda|Habitación izquierda|الغرفة اليسرى
Zimmer Mitte|Middle room|Orta oda|Habitación central|الغرفة الوسطى
Zimmer oben links|Upper left room|Üst sol oda|Habitación superior izquierda|الغرفة العلوية اليسرى
Zimmer oben|Upper room|Üst oda|Habitación superior|الغرفة العلوية
Ein eigener Garten mit Pool, Trampolin, Baumhaus und Beeten|Your own garden with pool, trampoline, tree house and flower beds|Havuzlu, trambolinli, ağaç evli ve çiçekli kendi bahçen|Tu propio jardín con piscina, cama elástica, casa del árbol y flores|حديقتك الخاصة مع مسبح وترامبولين وبيت شجرة وأحواض زهور
Ein zweites Haus mit vier leeren Zimmern, nur für deine Ideen|A second house with four empty rooms, just for your ideas|Dört boş odalı ikinci bir ev, sadece senin fikirlerin için|Una segunda casa con cuatro habitaciones vacías para tus ideas|بيت ثانٍ بأربع غرف فارغة لأفكارك أنت
Kaufen|Buy|Satın al|Comprar|شراء
Der Garten gehört jetzt dir!|The garden is yours now!|Bahçe artık senin!|¡El jardín ya es tuyo!|الحديقة أصبحت لك!
Das zweite Haus gehört jetzt dir!|The second house is yours now!|İkinci ev artık senin!|¡La segunda casa ya es tuya!|البيت الثاني أصبح لك!
Riesentorte|Giant cake|Dev pasta|Tarta gigante|كعكة عملاقة
Zauberkürbis|Magic pumpkin|Sihirli balkabağı|Calabaza mágica|يقطينة سحرية
Herzballons|Heart balloons|Kalp balonlar|Globos de corazón|بالونات قلوب
Piñata|Piñata|Piñata|Piñata|بينياتا
Discokugel|Disco ball|Disko topu|Bola de discoteca|كرة ديسكو
Goldener Thron|Golden throne|Altın taht|Trono dorado|عرش ذهبي
Etwas Seltsames|Something odd|Tuhaf bir şey|Algo extraño|شيء غريب
Geheimes Labor|Secret laboratory|Gizli laboratuvar|Laboratorio secreto|مختبر سري
Schatzkammer|Treasure chamber|Hazine odası|Cámara del tesoro|غرفة الكنز
Geheime Naschküche|Secret sweet kitchen|Gizli tatlı mutfağı|Cocina secreta de dulces|مطبخ الحلوى السري
Kristallhöhle|Crystal cave|Kristal mağara|Cueva de cristal|كهف البلورات
Heldenzentrale|Hero headquarters|Kahraman merkezi|Central de héroes|مقر الأبطال
In der Schule dreht sich etwas Rundes ganz von allein|Something round at school turns all by itself|Okulda yuvarlak bir şey kendi kendine dönüyor|En la escuela algo redondo gira solo|شيء مستدير في المدرسة يدور وحده
Im Hotel hängt ein Bild ziemlich schief|A picture at the hotel hangs rather crooked|Otelde bir resim epey yamuk duruyor|En el hotel hay un cuadro muy torcido|في الفندق صورة معلقة بشكل مائل
Im Restaurant riecht ein Fass nach Zucker|A barrel at the restaurant smells of sugar|Restoranda bir fıçı şeker kokuyor|En el restaurante un barril huele a azúcar|برميل في المطعم رائحته سكر
In der Skihütte zwinkert jemand mit Geweih|Someone with antlers is winking in the ski hut|Kayak evinde boynuzlu biri göz kırpıyor|En la cabaña alguien con cuernos guiña el ojo|في كوخ التزلج من يغمز وله قرون
Bei der Polizei steht eine verdächtige Schachtel Donuts|There's a suspicious box of doughnuts at the police station|Karakolda şüpheli bir donut kutusu var|En la policía hay una caja de donuts sospechosa|في مركز الشرطة علبة دونات مريبة
Hm, hier hat etwas geklickt …|Hm, something clicked here …|Hm, burada bir şey tıkladı …|Hm, aquí algo ha hecho clic …|همم، شيء ما نقر هنا …
Klick! Gleich passiert etwas …|Click! Something is about to happen …|Klik! Birazdan bir şey olacak …|¡Clic! Va a pasar algo …|نقرة! سيحدث شيء الآن …
Geheimer Raum entdeckt!|Secret room discovered!|Gizli oda bulundu!|¡Sala secreta descubierta!|تم اكتشاف غرفة سرية!
Geheime Räume: {} von {}|Secret rooms: {} of {}|Gizli odalar: {} / {}|Salas secretas: {} de {}|الغرف السرية: {} من {}
Juhu!|Yippee!|Yaşasın!|¡Yupi!|يا هلا!
Heute ist Eventday!|Today is event day!|Bugün etkinlik günü!|¡Hoy es día de evento!|اليوم يوم الفعالية!
Tippen zum Auspacken|Tap to unwrap|Açmak için dokun|Toca para abrir|المس لفتح الهدية
Die ganze Stadt feiert, und du bekommst ein Geschenk:|The whole town is celebrating, and you get a present:|Bütün şehir kutluyor, sana da bir hediye var:|Toda la ciudad está de fiesta y tú recibes un regalo:|المدينة كلها تحتفل، ولك هدية:
Wer willst du sein?|Who do you want to be?|Kim olmak istersin?|¿Quién quieres ser?|من تريد أن تكون؟
Dein Name|Your name|Adın|Tu nombre|اسمك
Vorherige Figur|Previous character|Önceki karakter|Personaje anterior|الشخصية السابقة
Nächste Figur|Next character|Sonraki karakter|Personaje siguiente|الشخصية التالية
In die Hand|Take in hand|Eline al|A la mano|خذ في اليد
In der Hand|In your hand|Elinde|En la mano|في اليد
Ablegen|Put down|Bırak|Dejar|ضعه
Jetzt in der Hand.|Now in your hand.|Şimdi elinde.|Ya lo tienes en la mano.|أصبح في يدك.
Jetzt in der Hand. {} ist im Rucksack.|Now in your hand. In the backpack: {}.|Şimdi elinde. Sırt çantasında: {}.|Ya lo tienes en la mano. En la mochila: {}.|أصبح في يدك. في حقيبة الظهر: {}.
In der Hand! Geh jetzt zu {}.|In your hand! Now go to {}.|Elinde! Şimdi şuna git: {}.|¡En la mano! Ahora ve hasta {}.|في يدك! اذهب الآن إلى {}.
Das hast du im Rucksack! Tippe {} an.|You have it in your backpack! Tap {}.|Bu sırt çantanda var! Şuna dokun: {}.|¡Lo tienes en la mochila! Toca a {}.|إنه في حقيبتك! المس {}.
Das hast du dabei. Geh damit zu {}.|You have it with you. Take it to {}.|Yanında var. Şuna götür: {}.|Lo llevas contigo. Llévaselo a {}.|إنه معك. خذه إلى {}.
{} wünscht sich: {}.|{} would like: {}.|{} şunu istiyor: {}.|{} quiere: {}.|{} يريد: {}.
Nicht mehr merken|Forget it|Unut|Olvidarlo|انسَ الأمر
Klar|Clear|Berrak|Claro|صافٍ
Kulleraugen|Big round eyes|Kocaman gözler|Ojos redondos|عيون مستديرة
Mandelaugen|Almond eyes|Badem gözler|Ojos almendrados|عيون لوزية
Verträumt|Dreamy|Hayalperest|Soñador|حالم
Sanft|Gentle|Nazik|Dulce|لطيف
Knopfaugen|Button eyes|Düğme gözler|Ojos de botón|عيون كالأزرار
Frech|Cheeky|Yaramaz|Travieso|مشاكس
Sommersprossen|Freckles|Çilli|Pecas|نمش
Mund|Mouth|Ağız|Boca|الفم
Grinsend|Grinning|Sırıtan|Sonriente|مبتسم بمكر
Zahnlücke|Tooth gap|Eksik diş|Diente caído|سن ناقصة
Katzenmund|Cat mouth|Kedi ağzı|Boca de gato|فم قطة
Schmollend|Pouting|Somurtkan|Enfurruñado|عابس
Zunge raus|Tongue out|Dil dışarı|Lengua fuera|لسان للخارج
Seitenscheitel|Side parting|Yandan ayrık|Raya al lado|فرق جانبي
Kurzschnitt|Buzz cut|Kısa kesim|Corte rapado|قصة قصيرة
Wuschelkopf|Messy hair|Dağınık saç|Pelo revuelto|شعر منفوش
Tolle|Quiff|Kabarık perçem|Tupé|غرّة مرفوعة
Irokese|Mohawk|Mohikan|Cresta|موهوك
Afro|Afro|Afro|Afro|أفرو
Trikot|Football shirt|Forma|Camiseta de fútbol|قميص كرة قدم
Karohemd|Checked shirt|Kareli gömlek|Camisa de cuadros|قميص كاروهات
Jacke|Jacket|Ceket|Chaqueta|سترة
Dino-Hoodie|Dino hoodie|Dino kapüşonlu|Sudadera de dino|هودي ديناصور
Kappe|Cap|Şapka|Gorra|قبعة رياضية
Bart|Beard|Sakal|Barba|لحية
Mädchen|Girl|Kız|Chica|فتاة
Junge|Boy|Erkek|Chico|فتى
Neue Münzen gibt es hier in {} Min.|New coins here in {} min.|Burada yeni paralar {} dk. sonra.|Nuevas monedas aquí en {} min.|عملات جديدة هنا بعد {} دقيقة.
Spielen kannst du immer!|You can always play!|Her zaman oynayabilirsin!|¡Siempre puedes jugar!|يمكنك اللعب دائمًا!
Wackelpudding|Jelly|Jöle|Gelatina|جيلي
Squishy|Squishy|Squishy|Squishy|سكويشي
Wasserglas|Glass of water|Su bardağı|Vaso de agua|كوب ماء
Handy|Phone|Telefon|Móvil|هاتف
Taschenlampe|Torch|El feneri|Linterna|مصباح يدوي
Monster|Monster|Canavar|Monstruo|وحش
Pirat|Pirate|Korsan|Pirata|قرصان
Zauberer|Wizard|Büyücü|Mago|ساحر
Astronaut|Astronaut|Astronot|Astronauta|رائد فضاء
Ninja|Ninja|Ninja|Ninja|نينجا
Hai|Shark|Köpek balığı|Tiburón|قرش
Kürbis|Pumpkin|Bal kabağı|Calabaza|يقطينة
König|King|Kral|Rey|ملك
Feuerwehr|Firefighter|İtfaiyeci|Bombero|إطفائي
Kellner|Waiter|Garson|Camarero|نادل
Friseur|Hairdresser|Kuaför|Peluquero|حلاق
Rettungsschwimmer|Lifeguard|Cankurtaran|Socorrista|منقذ سباحة
Hotelpage|Bellhop|Otel görevlisi|Botones|عامل فندق
Skianzug|Ski suit|Kayak kıyafeti|Traje de esquí|بدلة تزلج
Tierpflege|Animal care|Hayvan bakıcısı|Cuidador de animales|رعاية الحيوانات
Fußballer|Footballer|Futbolcu|Futbolista|لاعب كرة قدم
Heldenmaske|Hero mask|Kahraman maskesi|Máscara de héroe|قناع البطل
Monsterkapuze|Monster hood|Canavar başlığı|Capucha de monstruo|قلنسوة الوحش
Piratenhut|Pirate hat|Korsan şapkası|Sombrero pirata|قبعة القرصان
Zauberhut|Wizard hat|Büyücü şapkası|Sombrero de mago|قبعة الساحر
Astronautenhelm|Astronaut helmet|Astronot kaskı|Casco de astronauta|خوذة رائد الفضاء
Ninjamaske|Ninja mask|Ninja maskesi|Máscara ninja|قناع النينجا
Roboterhelm|Robot helmet|Robot kaskı|Casco de robot|خوذة الروبوت
Haikapuze|Shark hood|Köpek balığı başlığı|Capucha de tiburón|قلنسوة القرش
Kürbishut|Pumpkin hat|Bal kabağı şapkası|Gorro de calabaza|قبعة اليقطين
Feuerwehrhelm|Fire helmet|İtfaiyeci kaskı|Casco de bombero|خوذة الإطفائي
Stirnspiegel|Head mirror|Alın aynası|Espejo frontal|مرآة الجبين
Sonnenbrille|Sunglasses|Güneş gözlüğü|Gafas de sol|نظارة شمسية
Pagenkappe|Bellhop cap|Otel görevlisi şapkası|Gorra de botones|قبعة عامل الفندق
Skimütze mit Brille|Ski hat with goggles|Gözlüklü kayak beresi|Gorro de esquí con gafas|قبعة تزلج مع نظارة
Katzenohren|Cat ears|Kedi kulakları|Orejas de gato|آذان قطة
Kostüm|Costume|Kostüm|Disfraz|زي
Kostümkiste|Costume chest|Kostüm sandığı|Baúl de disfraces|صندوق الأزياء
Müllcontainer|Dumpster|Çöp konteyneri|Contenedor de basura|حاوية قمامة
Spind|Locker|Dolap|Taquilla|خزانة
Gefunden: {}! Zieh es auf jemanden oder tippe es an.|Found: {}! Drag it onto someone or tap it.|Bulundu: {}! Birinin üstüne sürükle ya da dokun.|¡Encontrado: {}! Arrástralo sobre alguien o tócalo.|وجدت: {}! اسحبه على شخص أو المسه.
Hier ist gerade nichts drin.|Nothing in here right now.|Şu an içi boş.|Ahora no hay nada dentro.|لا شيء هنا الآن.
{} hängt jetzt in deinem Kleiderschrank.|In your wardrobe now: {}.|Artık dolabında: {}.|Ahora en tu armario: {}.|أصبح في خزانتك: {}.
Statist|Extra|Figüran|Extra|كومبارس
Neuer Statist|New extra|Yeni figüran|Nuevo extra|كومبارس جديد
Statisten: {} von {}. Stell sie auf, wo du willst.|Extras: {} of {}. Place them wherever you like.|Figüranlar: {} / {}. İstediğin yere koy.|Extras: {} de {}. Colócalos donde quieras.|الكومبارس: {} من {}. ضعهم حيث تشاء.
Selbst anziehen|Put it on|Kendin giy|Ponérmelo|ارتدِه أنت
Umkleideraum|Dressing room|Giyinme odası|Vestuario|غرفة الملابس
Ausziehen|Take off|Çıkar|Quitar|اخلعه
Kostüm ausziehen|Take off costume|Kostümü çıkar|Quitar disfraz|اخلع الزي
Schau mal, wie ich aussehe!|Look at me!|Bak nasıl görünüyorum!|¡Mira qué pinta tengo!|انظر كيف أبدو!
Steht mir das?|Does it suit me?|Bana yakıştı mı?|¿Me queda bien?|هل يناسبني؟
So wollte ich schon immer aussehen!|I always wanted to look like this!|Hep böyle görünmek istemiştim!|¡Siempre quise verme así!|لطالما أردت أن أبدو هكذا!
Super!|Great!|Harika!|¡Genial!|رائع!
Kostüme im Kleiderschrank|Costumes in your wardrobe|Dolabındaki kostümler|Disfraces en tu armario|الأزياء في خزانتك
Kostüme für deinen Kleiderschrank|Costumes for your wardrobe|Dolabın için kostümler|Disfraces para tu armario|أزياء لخزانتك
Kopfteil ab|Hat off|Başlığı çıkar|Quitar gorro|انزع غطاء الرأس
Wieder ganz du!|Back to being you!|Yine kendin oldun!|¡Otra vez tú!|عدت كما أنت!
Zieh etwas auf die Figur!|Drag something onto the figure!|Karakterin üstüne bir şey sürükle!|¡Arrastra algo sobre la figura!|اسحب شيئًا على الشخصية!
In der Brille ziehst du dich am schönsten im Umkleideraum um.|In the headset, the dressing room is the best place to change.|Gözlükte en güzeli giyinme odasında giyinmek.|Con las gafas, lo mejor es cambiarse en el vestuario.|مع النظارة، غرفة الملابس أفضل مكان لتبديل الثياب.
Spiel-ID: {}|Game ID: {}|Oyun kimliği: {}|ID de juego: {}|معرّف اللعبة: {}
Bei Fragen oder Problemen gib diese ID an. Sie gehört nur zu diesem Gerät.|Give this ID if you need help. It belongs to this device only.|Yardım gerekirse bu kimliği söyle. Yalnızca bu cihaza aittir.|Indica este ID si necesitas ayuda. Es solo de este dispositivo.|اذكر هذا المعرّف عند طلب المساعدة. يخص هذا الجهاز فقط.
Kopieren|Copy|Kopyala|Copiar|نسخ
Kopiert!|Copied!|Kopyalandı!|¡Copiado!|تم النسخ!
Auf ein anderes Gerät umziehen|Move to another device|Başka cihaza taşı|Pasar a otro dispositivo|الانتقال إلى جهاز آخر
Umzugscode holen|Get moving code|Taşıma kodu al|Obtener código|احصل على رمز النقل
Als Datei sichern|Save as file|Dosya olarak kaydet|Guardar como archivo|احفظ كملف
Datei laden|Load file|Dosya yükle|Cargar archivo|تحميل ملف
Dein Umzugscode: {}. Er gilt sieben Tage und genau einmal.|Your moving code: {}. Valid for seven days, one time only.|Taşıma kodun: {}. Yedi gün ve yalnızca bir kez geçerli.|Tu código: {}. Vale siete días y una sola vez.|رمز النقل: {}. صالح سبعة أيام ولمرة واحدة.
Umzugscode eingeben|Enter moving code|Taşıma kodunu gir|Introduce el código|أدخل رمز النقل
Gefunden: {} mit {} Sternen. Dein jetziges Spiel auf diesem Gerät wird ersetzt.|Found: {} with {} stars. Your current game on this device will be replaced.|Bulundu: {}, {} yıldız. Bu cihazdaki oyunun yerine geçecek.|Encontrado: {} con {} estrellas. Reemplazará tu partida en este dispositivo.|وُجد: {} مع {} نجوم. سيحل محل لعبتك على هذا الجهاز.
Ja, umziehen|Yes, move|Evet, taşı|Sí, pasar|نعم، انقل
Umzug geschafft! Dein Spiel ist jetzt hier.|Done! Your game is here now.|Taşındı! Oyunun artık burada.|¡Listo! Tu partida ya está aquí.|تم! لعبتك هنا الآن.
Gerade zu viele Versuche. Probier es später noch einmal.|Too many tries. Please try again later.|Çok fazla deneme. Sonra tekrar dene.|Demasiados intentos. Prueba más tarde.|محاولات كثيرة. حاول لاحقًا.
Diesen Umzugscode gibt es nicht oder nicht mehr.|This code does not exist or was already used.|Bu kod yok ya da kullanılmış.|Este código no existe o ya se usó.|هذا الرمز غير موجود أو مستخدم.
Das hat nicht geklappt. Bitte prüfe das Internet.|That did not work. Please check your internet.|Olmadı. Lütfen interneti kontrol et.|No funcionó. Revisa tu internet.|لم ينجح ذلك. تحقق من الإنترنت.
Dein Umzugscode wird vorbereitet …|Preparing your moving code …|Taşıma kodun hazırlanıyor …|Preparando tu código …|يتم تجهيز رمز النقل …
Das ist kein Spielstand von LiyaVille.|This is not a LiyaVille save.|Bu bir LiyaVille kaydı değil.|Esto no es una partida de LiyaVille.|هذا ليس حفظًا للعبة LiyaVille.
Normale Ansicht|Normal view|Normal görünüm|Vista normal|العرض العادي
Hüte, Mützen und Brillen|Hats, caps and glasses|Şapkalar, bereler ve gözlükler|Sombreros, gorras y gafas|القبعات والنظارات
Hüte und Mützen im Kleiderschrank|Hats and caps in your wardrobe|Dolabındaki şapka ve bereler|Sombreros y gorras en tu armario|القبعات في خزانتك
Das Kostüm ist wieder in seinem Versteck.|The costume is back in its hiding place.|Kostüm yine saklandığı yerde.|El disfraz ha vuelto a su escondite.|عاد الزي إلى مخبئه.
Aussehen|Look|Görünüm|Aspecto|المظهر
Echt|Realistic|Gerçekçi|Realista|واقعي
Abend|Evening|Akşam|Tarde|المساء
Hose oder Rock|Trousers or skirt|Pantolon ya da etek|Pantalón o falda|بنطال أو تنورة
Schuhe|Shoes|Ayakkabılar|Zapatos|الأحذية
Socken|Socks|Çoraplar|Calcetines|الجوارب
Farbe der Socken|Sock colour|Çorap rengi|Color de los calcetines|لون الجوارب
Turnschuhe|Trainers|Spor ayakkabı|Zapatillas|حذاء رياضي
Halbschuhe|Shoes, plain|Düz ayakkabı|Zapatos sencillos|حذاء بسيط
Riemchenschuhe|Strap shoes|Bantlı ayakkabı|Merceditas|حذاء بحزام
Ballerinas|Ballet flats|Babet|Bailarinas|حذاء باليه
Sandalen|Sandals|Sandalet|Sandalias|صندل
Stiefel|Boots|Bot|Botas|حذاء طويل
Hasenschuhe|Bunny slippers|Tavşan terlik|Pantuflas de conejo|خف الأرنب
Barfuß|Barefoot|Yalınayak|Descalzo|حافي القدمين
Keine Socken|No socks|Çorapsız|Sin calcetines|بلا جوارب
Rüschensocken|Frilly socks|Fırfırlı çorap|Calcetines con volantes|جوارب مكشكشة
Ringelsocken|Striped socks|Çizgili çorap|Calcetines a rayas|جوارب مخططة
Kniestrümpfe|Knee socks|Diz çorabı|Calcetines altos|جوارب للركبة
Lange Strümpfe|Long stockings|Uzun çorap|Medias largas|جوارب طويلة
Stulpen|Leg warmers|Tozluk|Calentadores|مدفئات الساق
Rüschenkleid|Frilly dress|Fırfırlı elbise|Vestido con volantes|فستان مكشكش
Merk dir die Bestellung!|Remember the order!|Siparişi aklında tut!|¡Recuerda el pedido!|تذكّر الطلب!
Was war bestellt?|What was ordered?|Ne sipariş edildi?|¿Qué han pedido?|ماذا طُلب؟
Servieren|Serve|Servis yap|Servir|قدّم الطعام
Das habe ich nicht bestellt!|That's not what I ordered!|Ben bunu istemedim!|¡No he pedido esto!|لم أطلب هذا!
Mehr passt nicht auf den Tisch!|No more room on the table!|Masada yer kalmadı!|¡No cabe más en la mesa!|لا مكان على الطاولة!
Zum Aushelfen brauchst du zuerst die Kleidung: {}. Such in den Spinden!|To help out you first need the outfit: {}. Look in the lockers!|Yardım etmek için önce kıyafet gerekli: {}. Dolaplara bak!|Para ayudar necesitas primero la ropa: {}. ¡Busca en las taquillas!|للمساعدة تحتاج أولاً إلى الملابس: {}. ابحث في الخزائن!
Die Kleidung dafür trägt gerade {}. Zieh sie zuerst selbst an.|{} is wearing that outfit right now. Put it on yourself first.|O kıyafeti şu an {} giyiyor. Önce sen giy.|Esa ropa la lleva ahora {}. Póntela tú primero.|هذه الملابس يرتديها الآن {}. ارتدِها أنت أولاً.
Kostüm {} kaufen?|Buy the {} costume?|{} kostümü alınsın mı?|¿Comprar el disfraz de {}?|هل تشتري زي {}؟
{} kaufen?|Buy {}?|{} alınsın mı?|¿Comprar {}?|هل تشتري {}؟
{} freischalten?|Unlock {}?|{} açılsın mı?|¿Desbloquear {}?|هل تفتح {}؟
Platz für noch eine Figur kaufen?|Buy room for one more character?|Bir karakter yeri daha alınsın mı?|¿Comprar sitio para otro personaje?|هل تشتري مكانًا لشخصية أخرى؟
Eine Party feiern?|Throw a party?|Parti yapılsın mı?|¿Hacer una fiesta?|هل تقيم حفلة؟
Deinen Einkauf bezahlen?|Pay for your shopping?|Alışverişin ödensin mi?|¿Pagar tu compra?|هل تدفع ثمن مشترياتك؟
Sterne gegen {} Münzen tauschen?|Swap stars for {} coins?|Yıldızlar {} jetonla değişilsin mi?|¿Cambiar estrellas por {} monedas?|هل تبدّل النجوم بـ {} عملات؟
{} zurückholen?|Bring {} back?|{} geri getirilsin mi?|¿Traer de vuelta a {}?|هل تعيد {}؟
Ein neues Stockwerk bauen?|Build a new floor?|Yeni bir kat yapılsın mı?|¿Construir un piso nuevo?|هل تبني طابقًا جديدًا؟
Einen Fahrstuhl bauen?|Build a lift?|Asansör yapılsın mı?|¿Construir un ascensor?|هل تبني مصعدًا؟
Alle Möbel „{}“ kaufen?|Buy all “{}” furniture?|Tüm “{}” mobilyaları alınsın mı?|¿Comprar todos los muebles «{}»?|هل تشتري كل أثاث «{}»؟
Danach hast du noch {} Sterne.|You will have {} stars left.|Sonra {} yıldızın kalır.|Te quedarán {} estrellas.|سيبقى لديك {} نجوم.
Danach hast du noch 1 Stern.|You will have 1 star left.|Sonra 1 yıldızın kalır.|Te quedará 1 estrella.|ستبقى لديك نجمة واحدة.
Danach hast du noch {} Münzen.|You will have {} coins left.|Sonra {} jetonun kalır.|Te quedarán {} monedas.|سيبقى لديك {} عملات.
Danach hast du noch 1 Münze.|You will have 1 coin left.|Sonra 1 jetonun kalır.|Te quedará 1 moneda.|ستبقى لديك عملة واحدة.
Ja, kaufen|Yes, buy|Evet, al|Sí, comprar|نعم، اشترِ
Ja, freischalten|Yes, unlock|Evet, aç|Sí, desbloquear|نعم، افتح
Ja, feiern|Yes, party!|Evet, kutla|Sí, celebrar|نعم، احتفل
Ja, bezahlen|Yes, pay|Evet, öde|Sí, pagar|نعم، ادفع
Ja, tauschen|Yes, swap|Evet, değiştir|Sí, cambiar|نعم، بدّل
Ja, zurückholen|Yes, bring back|Evet, geri getir|Sí, traer|نعم، أعده
Ja, bauen|Yes, build|Evet, yap|Sí, construir|نعم، ابنِ
Preis|Price|Fiyat|Precio|السعر
Kreide|Chalk|Tebeşir|Tiza|طباشير
Dicke Kreide|Thick chalk|Kalın tebeşir|Tiza gruesa|طباشير عريض
Schwamm|Sponge|Sünger|Esponja|إسفنجة
Buntstift|Coloured pencil|Boya kalemi|Lápiz de color|قلم تلوين
Filzstift|Felt-tip pen|Keçeli kalem|Rotulador|قلم فلوماستر
Pinsel|Paintbrush|Fırça|Pincel|فرشاة
Sprühfarbe|Spray paint|Sprey boya|Pintura en espray|بخاخ ألوان
Farbeimer|Paint bucket|Boya kovası|Cubo de pintura|دلو الألوان
Radiergummi|Rubber|Silgi|Goma de borrar|ممحاة
Herz|Heart|Kalp|Corazón|قلب
Klein|Small|Küçük|Pequeño|صغير
Mittel|Medium|Orta|Mediano|متوسط
Groß|Large|Büyük|Grande|كبير
Neues Blatt|New sheet|Yeni sayfa|Hoja nueva|ورقة جديدة
Laufen: Greif nach vorn, halte den Zeigefinger-Knopf und zieh dich heran. Dinge nimmst du genauso: Knopf drücken zum Nehmen, Y oder B zum Ablegen, X oder A zum Einstecken, mit Schwung zum Werfen. Auch Armschwung und linker Stick gehen.|Walking: Reach forward, hold the trigger and pull yourself along. Pick things up the same way: press to take, Y or B to put down, X or A to put it in your backpack, swing to throw. Swinging your arms and the left stick work too.|Yürümek: Öne uzan, işaret parmağı düğmesini basılı tut ve kendini çek. Eşyaları da böyle alırsın: almak için bas, bırakmak için Y ya da B, çantaya koymak için X ya da A, atmak için salla. Kol sallamak ve sol çubuk da olur.|Caminar: estira la mano, mantén el gatillo y tira de ti hacia delante. Las cosas se cogen igual: pulsa para coger, Y o B para dejar, X o A para guardar en la mochila, con impulso para lanzar. También sirven balancear los brazos y el stick izquierdo.|المشي: مُدّ يدك إلى الأمام، واضغط زر السبابة واسحب نفسك. تأخذ الأشياء بالطريقة نفسها: اضغط لتأخذ، Y أو B لتضع، X أو A لتضعه في الحقيبة، ولوّح لترمي. يمكنك أيضًا تحريك ذراعيك أو استخدام العصا اليسرى.
Merk dir die Reihenfolge!|Remember the order!|Sırayı aklında tut!|¡Recuerda el orden!|تذكّر الترتيب!
Was kommt zuerst?|What comes first?|Önce ne gelir?|¿Qué va primero?|ما الذي يأتي أولًا؟
Skihütte, Rodelbahn, Eisbahn und Bobbahn|Ski lodge, sled run, ice rink and bobsleigh|Kayak evi, kızak pisti, buz pateni ve bob pisti|Refugio, pista de trineos, de hielo y de bobsleigh|كوخ التزلج ومنحدر المزلجات وحلبة الجليد ومسار البوب
Wasserpark, Strand und Hotel|Water park, beach and hotel|Su parkı, plaj ve otel|Parque acuático, playa y hotel|حديقة مائية وشاطئ وفندق
Bobbahn|Bobsleigh run|Bob pisti|Pista de bobsleigh|مسار البوب
Bobstart|Bobsleigh start|Bob başlangıcı|Salida del bobsleigh|انطلاق البوب
Zielwiese|Finish area|Varış alanı|Zona de meta|ساحة الوصول
Blaue Rutsche|Blue slide|Mavi kaydırak|Tobogán azul|المنزلق الأزرق
Rosa Rutsche|Pink slide|Pembe kaydırak|Tobogán rosa|المنزلق الوردي
Gelbe Rutsche|Yellow slide|Sarı kaydırak|Tobogán amarillo|المنزلق الأصفر
Steilrutsche|Steep slide|Dik kaydırak|Tobogán empinado|المنزلق الحاد
Rutschen|Slide|Kay|Deslizarse|انزلاق
Bob fahren|Ride the bobsleigh|Bob kay|Montar en bobsleigh|اركب البوب
Rodeln|Go sledding|Kızak kay|Bajar en trineo|تزلج بالمزلجة
Nimm zuerst einen Schlitten in die Hand!|Pick up a sled first!|Önce eline bir kızak al!|¡Primero coge un trineo!|خذ مزلجة بيدك أولًا!
Was für eine Fahrt!|What a ride!|Ne yolculuktu ama!|¡Menudo viaje!|يا لها من رحلة!
Juhu, gut gefahren!|Yay, great ride!|Yaşasın, iyi sürdün!|¡Yuju, buen viaje!|مرحى، قيادة رائعة!
Das hat gekribbelt!|That tickled!|İçim gıdıklandı!|¡Qué cosquilleo!|كان ذلك مثيرًا!
{} von 5 Perlen|{} of 5 pearls|5 incinin {} tanesi|{} de 5 perlas|{} من 5 لآلئ
Neig den Kopf oder nimm den Stick zum Lenken.|Lean your head or use the stick to steer.|Yön vermek için başını eğ ya da çubuğu kullan.|Inclina la cabeza o usa el stick para girar.|أمِل رأسك أو استخدم العصا للتوجيه.
Eigene Sicht|My view|Benim gözümden|Mi vista|منظوري
Los!|Go!|Haydi!|¡Vamos!|هيا!
Hui!|Whee!|Vuhu!|¡Yuju!|ووو!
Neue Bestzeit!|New best time!|Yeni en iyi süre!|¡Nuevo récord!|أفضل وقت جديد!
Im Ziel!|Finish!|Varış!|¡Meta!|وصلت!
Platsch!|Splash!|Şap!|¡Chof!|طرطشة!
Such dir eine Rutsche aus!|Pick a slide!|Bir kaydırak seç!|¡Elige un tobogán!|اختر منزلقًا!
fährt gern Bob|loves bobsleigh|bob kaymayı sever|le encanta el bobsleigh|يحب ركوب البوب
Bahnwart|Track keeper|Pist görevlisi|Encargado de la pista|حارس المسار
Gleich oben|Skip to the top|Hemen yukarı|Directo arriba|إلى الأعلى مباشرة
{} von {} Sternen|{} of {} stars|{} / {} yıldız|{} de {} estrellas|{} من {} نجوم
{} von {} Sternen, {} Tore|{} of {} stars, {} gates|{} / {} yıldız, {} kapı|{} de {} estrellas, {} puertas|{} من {} نجوم، {} بوابات
Du schiebst jetzt. Geh einfach los!|You are pushing now. Just walk!|Şimdi itiyorsun. Yürümen yeter!|Ahora empujas. ¡Echa a andar!|أنت تدفع الآن. امشِ فقط!
Du ziehst jetzt am Band. Geh einfach los!|You are pulling the rope now. Just walk!|Şimdi ipten çekiyorsun. Yürümen yeter!|Ahora tiras de la cuerda. ¡Echa a andar!|أنت تسحب الحبل الآن. امشِ فقط!
Loslassen|Let go|Bırak|Soltar|اترك
Schieben|Push|İt|Empujar|ادفع
Am Band ziehen|Pull by the rope|İple çek|Tirar de la cuerda|اسحب بالحبل
Nimm zuerst einen Schlitten ans Band!|Take a sled by the rope first!|Önce bir kızağı ipinden tut!|¡Primero coge un trineo por la cuerda!|أمسك أولًا مزلجة من حبلها!
Skihütte, Rodelbahn, Bobbahn und Winterspiele|Ski lodge, sled run, bobsleigh and winter games|Kayak evi, kızak pisti, bob pisti ve kış oyunları|Refugio, trineos, bobsleigh y juegos de invierno|كوخ التزلج ومسار المزلجات والبوب وألعاب الشتاء
Winterspiele|Winter games|Kış oyunları|Juegos de invierno|ألعاب الشتاء
Siegerplatz|Winners' square|Kazananlar alanı|Plaza de campeones|ساحة الفائزين
Skiverleih|Ski rental|Kayak kiralama|Alquiler de esquís|تأجير الزلاجات
Eisfeld|Ice field|Buz alanı|Campo de hielo|ساحة الجليد
Skier|Skis|Kayaklar|Esquís|زلاجات
Snowboard|Snowboard|Snowboard|Snowboard|لوح تزلج
Skistöcke|Ski poles|Kayak sopaları|Bastones de esquí|عصي التزلج
Schlittschuhe|Ice skates|Buz pateni|Patines de hielo|أحذية التزلج على الجليد
Curlingstein|Curling stone|Curling taşı|Piedra de curling|حجر الكيرلنغ
Curlingbesen|Curling broom|Curling süpürgesi|Escoba de curling|مكنسة الكيرلنغ
Trainerin|Coach|Antrenör|Entrenadora|مدربة
übt Curling|practises curling|curling çalışıyor|practica curling|يتدرب على الكيرلنغ
Skispringen|Ski jumping|Kayakla atlama|Salto de esquí|القفز بالزلاجات
Eislauf|Ice skating|Buz pateni|Patinaje sobre hielo|التزلج على الجليد
Curling|Curling|Curling|Curling|الكيرلنغ
Bob|Bobsleigh|Bob|Bobsleigh|البوب
Am längsten in der Luft|Longest in the air|En uzun havada kalan|Más tiempo en el aire|الأطول في الهواء
Gesamt|Total|Toplam|Total|المجموع
Schwung|Swing|Hız|Impulso|الزخم
Arme schwingen!|Swing your arms!|Kollarını salla!|¡Balancea los brazos!|لوّح بذراعيك!
Schnell tippen für Schwung!|Tap fast to build speed!|Hız için hızlı hızlı dokun!|¡Toca rápido para coger impulso!|انقر بسرعة لاكتساب الزخم!
Super Absprung!|Super take-off!|Harika kalkış!|¡Superdespegue!|انطلاق رائع!
Guter Absprung!|Good take-off!|İyi kalkış!|¡Buen despegue!|انطلاق جيد!
Abgehoben!|Lift-off!|Havalandın!|¡Despegue!|أقلعت!
Arme ausbreiten!|Spread your arms!|Kollarını aç!|¡Abre los brazos!|افرد ذراعيك!
Halten und zu den Ringen lenken!|Hold and steer to the rings!|Basılı tut ve halkalara yönel!|¡Mantén y ve hacia los aros!|اضغط مع الاستمرار ووجّه نحو الحلقات!
Neuer Rekord!|New record!|Yeni rekor!|¡Nuevo récord!|رقم قياسي جديد!
Persönliche Bestweite!|Personal best distance!|Kişisel en iyi mesafe!|¡Tu mejor distancia!|أفضل مسافة لك!
Was für ein Sprung!|What a jump!|Ne atlayış ama!|¡Menudo salto!|يا لها من قفزة!
Schön gelandet!|Nice landing!|Güzel iniş!|¡Buen aterrizaje!|هبوط جميل!
Links, rechts, links, rechts!|Left, right, left, right!|Sol, sağ, sol, sağ!|¡Izquierda, derecha!|يسار، يمين، يسار، يمين!
Persönliche Bestzeit!|Personal best time!|Kişisel en iyi süre!|¡Tu mejor tiempo!|أفضل وقت لك!
Erster!|First!|Birinci!|¡Primero!|الأول!
Gut gelaufen!|Well skated!|İyi kaydın!|¡Bien patinado!|تزلج جيد!
Platz {}|Place {}|{}. sıra|Puesto {}|المركز {}
Bogen nach links|Curve left|Sola kavis|Curva a la izquierda|انحناء لليسار
Gerade|Straight|Düz|Recto|مستقيم
Bogen nach rechts|Curve right|Sağa kavis|Curva a la derecha|انحناء لليمين
Wisch vor dem Stein, dann gleitet er weiter!|Sweep in front of the stone to make it glide on!|Taşın önünü süpür, daha uzağa kayar!|¡Barre delante de la piedra y llegará más lejos!|اكنس أمام الحجر لينزلق أبعد!
Schnell hin und her wischen hilft dem Stein!|Swipe back and forth quickly to help the stone!|Hızlıca sağa sola kaydırmak taşa yardım eder!|¡Desliza rápido de lado a lado para ayudar a la piedra!|حرّك إصبعك بسرعة يمينًا ويسارًا لمساعدة الحجر!
Knapp daneben!|Just missed!|Kıl payı!|¡Casi!|كدت تصيب!
Persönlicher Rekord!|Personal record!|Kişisel rekor!|¡Récord personal!|رقمك القياسي!
Ruhige Hand!|Steady hand!|Sakin eller!|¡Buen pulso!|يد ثابتة!
Gut gezielt!|Well aimed!|İyi nişan!|¡Buena puntería!|تصويب جيد!
{} Punkte|{} points|{} puan|{} puntos|{} نقاط
Zieh nach unten und lass los!|Pull down and let go!|Aşağı çek ve bırak!|¡Tira hacia abajo y suelta!|اسحب للأسفل ثم اترك!
Fass den Stein und schieb ihn an!|Grab the stone and push it!|Taşı tut ve it!|¡Coge la piedra y empújala!|أمسك الحجر وادفعه!
Schwing die Arme beim Anlauf. In der Luft: Arme ausbreiten und mit dem Kopf lenken.|Swing your arms on the run-up. In the air: spread your arms and steer with your head.|Hız alırken kollarını salla. Havada kollarını aç ve başınla yön ver.|Balancea los brazos en la rampa. En el aire: abre los brazos y dirige con la cabeza.|لوّح بذراعيك أثناء الانطلاق. في الهواء: افرد ذراعيك ووجّه برأسك.
Schwing die Arme abwechselnd, wie beim Eislaufen.|Swing your arms in turn, like a skater.|Kollarını patenci gibi sırayla salla.|Balancea los brazos por turnos, como un patinador.|لوّح بذراعيك بالتناوب كالمتزلجين.
Fass den Stein, schieb ihn an und lass los.|Grab the stone, push it and let go.|Taşı tut, it ve bırak.|Coge la piedra, empújala y suelta.|أمسك الحجر وادفعه ثم اتركه.
Talstation|Valley station|Alt istasyon|Estación del valle|محطة الوادي
Bergstation|Mountain station|Üst istasyon|Estación de montaña|محطة الجبل
Einstieg|Boarding area|Biniş yeri|Embarque|منطقة الصعود
Ausblick|Lookout|Manzara|Mirador|إطلالة
Gondelbahn|Cable car|Teleferik|Teleférico|التلفريك
Schneller|Faster|Daha hızlı|Más rápido|أسرع
Skihütte, Gondelbahn, Bobbahn und Winterspiele|Ski lodge, cable car, bobsled and winter games|Kayak evi, teleferik, kızak pisti ve kış oyunları|Cabaña, teleférico, bobsleigh y juegos de invierno|كوخ التزلج والتلفريك والزلاجة وألعاب الشتاء
Zwei Hebel … wofür sind die wohl?|Two levers … what could they do?|İki kol … ne işe yarar acaba?|Dos palancas… ¿para qué servirán?|مقبضان … لماذا يا ترى؟
Klick! Und der andere?|Click! And the other one?|Klik! Peki ya diğeri?|¡Clic! ¿Y la otra?|طق! والآخر؟
{} Farben in der richtigen Reihenfolge!|{} colors in the right order!|Doğru sırayla {} renk!|¡{} colores en el orden correcto!|{} ألوان بالترتيب الصحيح!
Das war noch nicht richtig!|Not quite right yet!|Henüz doğru değil!|¡Todavía no es correcto!|ليس صحيحًا بعد!
Ein Geschenk! Pack es aus!|A present! Open it!|Bir hediye! Aç onu!|¡Un regalo! ¡Ábrelo!|هدية! افتحها!
Gut gemerkt!|Well remembered!|İyi hatırladın!|¡Buena memoria!|ذاكرة رائعة!
Du hast bekommen:|You got:|Kazandın:|Has recibido:|حصلت على:
Tipp: Schau dir vor der Fahrt den Schneemann genau an.|Tip: take a close look at the snowman before you ride.|İpucu: Binmeden önce kardan adama iyi bak.|Pista: mira bien el muñeco de nieve antes de subir.|تلميح: انظر جيدًا إلى رجل الثلج قبل الرحلة.
Tipp: Schau dir vor der Fahrt die bunten Laternen genau an.|Tip: take a close look at the colorful lanterns before you ride.|İpucu: Binmeden önce renkli fenerlere iyi bak.|Pista: mira bien los farolillos de colores antes de subir.|تلميح: انظر جيدًا إلى الفوانيس الملونة قبل الرحلة.
Fass die Hebel und zieh sie nach unten.|Grab the levers and pull them down.|Kolları tut ve aşağı çek.|Agarra las palancas y tira hacia abajo.|أمسك المقبضين واسحبهما إلى الأسفل.
fährt gern Gondel|loves the cable car|teleferiğe binmeyi sever|le encanta el teleférico|تحب التلفريك
Seilbahnwart|Cable car operator|Teleferik görevlisi|Encargado del teleférico|مسؤول التلفريك
Nach Hause|Go home|Eve dön|Ir a casa|إلى البيت
Musik aus|Music off|Müziği kapat|Quitar música|إيقاف الموسيقى
Musik an|Music on|Müziği aç|Poner música|تشغيل الموسيقى
Greif nach den Sternen!|Grab the stars!|Yıldızları yakala!|¡Atrapa las estrellas!|أمسك النجوم!
Vogel erwischt!|You caught the bird!|Kuşu yakaladın!|¡Atrapaste el pájaro!|أمسكت بالطائر!
Töne aus|Sounds off|Sesleri kapat|Quitar sonidos|إيقاف الأصوات
Töne an|Sounds on|Sesleri aç|Activar sonidos|تشغيل الأصوات
Töne|Sounds|Sesler|Sonidos|الأصوات
Nach links|To the left|Sola|A la izquierda|إلى اليسار
Nach rechts|To the right|Sağa|A la derecha|إلى اليمين
Skisprungschanze|Ski jump|Kayakla atlama kulesi|Trampolín de esquí|منصة القفز بالزلاجات
Eisstadion|Ice stadium|Buz stadyumu|Estadio de hielo|ملعب الجليد
Curlinghalle|Curling hall|Körling salonu|Sala de curling|صالة الكيرلنغ
Auslauf|Landing area|İniş alanı|Zona de llegada|منطقة الهبوط
Skischule|Ski school|Kayak okulu|Escuela de esquí|مدرسة التزلج
Eislauffläche|Skating rink|Paten pisti|Pista de patinaje|حلبة التزلج
Kufenstube|Skate hut|Paten kulübesi|Caseta de patines|كوخ المزالج
Teestube|Tea house|Çay evi|Casa de té|بيت الشاي
Winterspiele, Gondelbahn, Bobbahn und Skihütte|Winter games, cable car, bobsled and ski lodge|Kış oyunları, teleferik, kızak pisti ve kayak evi|Juegos de invierno, teleférico, bobsleigh y cabaña|ألعاب الشتاء والتلفريك والزلاجة وكوخ التزلج
Sprungtrainer|Jump coach|Atlama antrenörü|Entrenador de saltos|مدرب القفز
läuft gern Schlittschuh|loves ice skating|buz pateni yapmayı sever|le encanta patinar|تحب التزلج على الجليد
Eismeister|Ice master|Buz ustası|Maestro del hielo|خبير الجليد
Bittys 1–50|Bittys 1–50|Bittyler 1–50|Bittys 1–50|البيتي 1–50
Bittys 51–100|Bittys 51–100|Bittyler 51–100|Bittys 51–100|البيتي 51–100
Bitty-Haus|Bitty House|Bitty Evi|Casa Bitty|بيت البيتي
Zum Bitty-Haus|To the Bitty House|Bitty Evi'ne git|A la Casa Bitty|إلى بيت البيتي
Dieser Bitty versteckt sich noch. Jeden Tag kommen neue dazu!|This Bitty is still hiding. New ones appear every day!|Bu Bitty hâlâ saklanıyor. Her gün yenileri gelir!|Este Bitty aún está escondido. ¡Cada día llegan nuevos!|هذا البيتي ما زال مختبئًا. يأتي الجديد كل يوم!
Jeden Tag verstecken sich neue Bittys in Büschen, Kartons und Baumstümpfen.|Every day new Bittys hide in bushes, boxes and tree stumps.|Her gün yeni Bittyler çalılara, kutulara ve kütüklere saklanır.|Cada día nuevos Bittys se esconden en arbustos, cajas y tocones.|كل يوم يختبئ بيتي جديد في الشجيرات والصناديق وجذوع الأشجار.
{} von {} Toren|{} of {} goals|{} / {} gol|{} de {} goles|{} من {} أهداف
{} von {} gehalten|{} of {} saved|{} / {} kurtarış|{} de {} paradas|{} من {} تصديات
{} von {} rundum zufrieden|{} of {} completely happy|{} / {} kişi çok memnun|{} de {} totalmente contentos|{} من {} راضون تمامًا
Meine Outfits: {} von {}|My outfits: {} of {}|Kıyafetlerim: {} / {}|Mis conjuntos: {} de {}|ملابسي: {} من {}
Mehr als {} Statisten gehen nicht.|You can have up to {} extras.|En fazla {} figüran olabilir.|Puedes tener hasta {} extras.|يمكنك الحصول على {} كومبارس كحد أقصى.
Kostüme sind in Kisten, Spinden und Müllcontainern versteckt. Gefundene gibt es danach im Shop.|Costumes are hidden in crates, lockers and bins. Once found, you can buy them in the shop.|Kostümler sandıklarda, dolaplarda ve çöp konteynerlerinde saklı. Bulduklarını sonra mağazadan alabilirsin.|Los disfraces están escondidos en cajas, taquillas y contenedores. Los que encuentres estarán después en la tienda.|الأزياء مخبأة في الصناديق والخزائن وحاويات القمامة. ما تجده يصبح متاحًا في المتجر.
Tierball|Pet ball|Hayvan topu|Pelota para mascotas|كرة الحيوانات
Tierbürste|Pet brush|Hayvan fırçası|Cepillo para mascotas|فرشاة الحيوانات
Für deine Tiere|For your pets|Hayvanların için|Para tus mascotas|لحيواناتك
Kein Ball mehr da. Im Shop gibt es neue, oder du findest einen in Büschen und Kartons.|No ball left. Buy a new one in the shop or find one in bushes and boxes.|Top kalmadı. Mağazadan yenisini al ya da çalılarda ve kutularda bul.|No quedan pelotas. Compra una en la tienda o búscala en arbustos y cajas.|لم تبقَ كرة. اشترِ واحدة من المتجر أو ابحث عنها في الشجيرات والصناديق.
Keine Bürste mehr da. Im Shop gibt es neue, oder du findest eine in Büschen und Kartons.|No brush left. Buy a new one in the shop or find one in bushes and boxes.|Fırça kalmadı. Mağazadan yenisini al ya da çalılarda ve kutularda bul.|No quedan cepillos. Compra uno en la tienda o búscalo en arbustos y cajas.|لم تبقَ فرشاة. اشترِ واحدة من المتجر أو ابحث عنها في الشجيرات والصناديق.
{} liegt jetzt im Rucksack.|{} is now in your backpack.|{} artık sırt çantanda.|{} está ahora en tu mochila.|{} الآن في حقيبتك.
Gefunden: {}! Liegt im Rucksack.|Found: {}! It is in your backpack.|Bulundu: {}! Sırt çantanda.|Encontrado: {}. Está en tu mochila.|وجدت: {}! إنها في حقيبتك.
{} ist schon sauber.|{} is already clean.|{} zaten temiz.|{} ya está limpio.|{} نظيف بالفعل.
Gerade hat kein Tier Hunger.|No pet is hungry right now.|Şu anda hiçbir hayvan aç değil.|Ahora ninguna mascota tiene hambre.|لا يوجد حيوان جائع الآن.
Genug gestreichelt! Neue Herzen gibt es jetzt fürs Füttern, Bürsten und Ballspielen.|Enough petting! Earn new hearts by feeding, brushing and playing ball.|Bu kadar okşamak yeter! Yeni kalpler için besle, fırçala ve top oyna.|¡Basta de caricias! Gana más corazones dando de comer, cepillando y jugando a la pelota.|يكفي مداعبة! اكسب قلوبًا جديدة بالإطعام والتمشيط ولعب الكرة.
Dieses Kostüm musst du zuerst im Spiel finden.|You have to find this costume in the game first.|Bu kostümü önce oyunda bulmalısın.|Primero tienes que encontrar este disfraz en el juego.|عليك أن تجد هذا الزي في اللعبة أولًا.
Gefunden: {}! Ab jetzt gibt es das Kostüm auch im Shop.|Found: {}! You can now buy this costume in the shop too.|Bulundu: {}! Bu kostüm artık mağazada da var.|Encontrado: {}. Ahora este disfraz también está en la tienda.|وجدت: {}! أصبح هذا الزي متاحًا في المتجر أيضًا.
Ein Kostüm ist noch versteckt. Such in Kisten, Spinden und Müllcontainern!|One costume is still hidden. Look in crates, lockers and bins!|Bir kostüm hâlâ saklı. Sandıklara, dolaplara ve çöp konteynerlerine bak!|Queda un disfraz escondido. ¡Busca en cajas, taquillas y contenedores!|لا يزال زي واحد مخبأ. ابحث في الصناديق والخزائن وحاويات القمامة!
Noch {} Kostüme sind versteckt. Was du in Kisten, Spinden und Müllcontainern findest, gibt es danach hier.|{} costumes are still hidden. Whatever you find in crates, lockers and bins will then appear here.|{} kostüm hâlâ saklı. Sandıklarda, dolaplarda ve çöp konteynerlerinde bulduklarını sonra burada görürsün.|Quedan {} disfraces escondidos. Los que encuentres en cajas, taquillas y contenedores aparecerán aquí.|لا يزال {} زيًا مخبأً. ما تجده في الصناديق والخزائن وحاويات القمامة سيظهر هنا.
Merk dir die Frisur!|Remember the hairstyle!|Saç modelini aklında tut!|¡Recuerda el peinado!|تذكر التسريحة!
Weißt du es noch?|Do you still remember?|Hâlâ hatırlıyor musun?|¿Todavía te acuerdas?|هل ما زلت تتذكر؟
Wie war die Frisur?|What was the hairstyle?|Saç modeli nasıldı?|¿Cómo era el peinado?|كيف كانت التسريحة؟
Villa|Villa|Villa|Villa|فيلا
Barockhaus|Baroque house|Barok ev|Casa barroca|بيت باروكي
Wohnhalle|Living hall|Oturma salonu|Gran salón|قاعة المعيشة
Gartenzimmer|Garden room|Bahçe odası|Sala del jardín|غرفة الحديقة
Lichtzimmer|Bright room|Aydınlık oda|Sala luminosa|الغرفة المضيئة
Terrassenzimmer|Terrace room|Teras odası|Sala de la terraza|غرفة الشرفة
Blauer Salon|Blue salon|Mavi salon|Salón azul|الصالون الأزرق
Goldener Saal|Golden hall|Altın salon|Salón dorado|القاعة الذهبية
Rosa Salon|Pink salon|Pembe salon|Salón rosa|الصالون الوردي
Grüner Salon|Green salon|Yeşil salon|Salón verde|الصالون الأخضر
Schlossküche|Castle kitchen|Şato mutfağı|Cocina del castillo|مطبخ القصر
Rittersaal|Knights' hall|Şövalye salonu|Sala de los caballeros|قاعة الفرسان
Thronsaal|Throne room|Taht odası|Sala del trono|قاعة العرش
Bibliothek|Library|Kütüphane|Biblioteca|المكتبة
Gästezimmer|Guest room|Misafir odası|Habitación de invitados|غرفة الضيوف
Festsaal|Ballroom|Balo salonu|Salón de fiestas|قاعة الاحتفالات
Turmzimmer|Tower room|Kule odası|Habitación de la torre|غرفة البرج
Sternenzimmer|Star room|Yıldız odası|Habitación de las estrellas|غرفة النجوم
Königszimmer|Royal room|Kraliyet odası|Habitación real|الغرفة الملكية
Eine moderne Villa mit Pool, Dachterrasse und vier hellen Räumen zum Einrichten|A modern villa with a pool, a roof terrace and four bright rooms to furnish|Havuzlu, çatı teraslı ve döşeyebileceğin dört aydınlık odalı modern bir villa|Una villa moderna con piscina, azotea y cuatro salas luminosas para decorar|فيلا حديثة مع مسبح وشرفة على السطح وأربع غرف مضيئة لتأثيثها
Ein Barockhaus mit Kuppel, goldenem Saal und drei Salons zum Einrichten|A baroque house with a dome, a golden hall and three salons to furnish|Kubbeli, altın salonlu ve döşeyebileceğin üç salonlu bir barok ev|Una casa barroca con cúpula, salón dorado y tres salones para decorar|بيت باروكي بقبة وقاعة ذهبية وثلاثة صالونات لتأثيثها
Ein Schloss mit Türmen, Thronsaal, Festsaal und neun Räumen zum Einrichten|A castle with towers, a throne room, a ballroom and nine rooms to furnish|Kuleleri, taht odası, balo salonu ve döşeyebileceğin dokuz odası olan bir şato|Un castillo con torres, sala del trono, salón de fiestas y nueve salas para decorar|قصر بأبراج وقاعة عرش وقاعة احتفالات وتسع غرف لتأثيثها
Die Villa gehört jetzt dir!|The villa is yours now!|Villa artık senin!|¡La villa ya es tuya!|الفيلا أصبحت لك!
Das Barockhaus gehört jetzt dir!|The baroque house is yours now!|Barok ev artık senin!|¡La casa barroca ya es tuya!|البيت الباروكي أصبح لك!
Das Schloss gehört jetzt dir!|The castle is yours now!|Şato artık senin!|¡El castillo ya es tuyo!|القصر أصبح لك!
Volleyballnetz|Volleyball net|Voleybol filesi|Red de voleibol|شبكة كرة طائرة
Volleyball|Volleyball|Voleybol topu|Balón de voleibol|كرة طائرة
Surfbrett|Surfboard|Sörf tahtası|Tabla de surf|لوح ركوب الأمواج
Surfbrett-Ständer|Surfboard rack|Sörf tahtası standı|Soporte de tablas de surf|حامل ألواح الأمواج
Rettungsturm|Lifeguard tower|Cankurtaran kulesi|Torre de socorrista|برج المنقذ
Tretboot|Pedal boat|Deniz bisikleti|Barco de pedales|قارب بدواسات
Strandkorb|Beach chair with roof|Hasır plaj koltuğu|Sillón de playa|كرسي شاطئ مسقوف
Hängematte|Hammock|Hamak|Hamaca|أرجوحة شبكية
Sandeimer|Sand bucket|Kum kovası|Cubo de playa|دلو رمل
Seestern|Starfish|Deniz yıldızı|Estrella de mar|نجم البحر
Strandbar|Beach bar|Plaj barı|Bar de playa|بار الشاطئ
Barhocker|Bar stool|Bar taburesi|Taburete alto|كرسي مرتفع
Loungesofa|Lounge sofa|Hasır kanepe|Sofá de terraza|أريكة الاسترخاء
DJ-Pult|DJ desk|DJ masası|Mesa de DJ|طاولة الدي جي
Lichterkette|String lights|Işık zinciri|Guirnalda de luces|سلسلة أضواء
Fruchtcocktail|Fruit cocktail|Meyve kokteyli|Cóctel de frutas|كوكتيل فواكه
Kaffeemaschine|Coffee machine|Kahve makinesi|Cafetera|آلة قهوة
Kuchenvitrine|Cake display|Pasta vitrini|Vitrina de pasteles|واجهة عرض الكعك
Bistrotisch|Bistro table|Bistro masası|Mesa de bistró|طاولة مقهى
Kletterwand|Climbing wall|Tırmanma duvarı|Muro de escalada|جدار تسلق
Seilrutsche|Zip line|Zipline|Tirolina|حبل انزلاقي
Hängebrücke|Rope bridge|Asma köprü|Puente colgante|جسر معلق
Kletternetz|Climbing net|Tırmanma ağı|Red de escalada|شبكة تسلق
Steg|Jetty|İskele|Embarcadero|رصيف خشبي
Fischerboot|Fishing boat|Balıkçı teknesi|Barco pesquero|قارب صيد
Leuchtturm|Lighthouse|Deniz feneri|Faro|منارة
Hafenkisten|Harbour crates|Liman kasaları|Cajas del puerto|صناديق الميناء
Fischernetz|Fishing net|Balık ağı|Red de pesca|شبكة صيد
Wellenbucht|Surf cove|Dalga koyu|Cala de las olas|خليج الأمواج
Strandsport|Beach sports|Plaj sporları|Deportes de playa|رياضة الشاطئ
Felsenbucht|Rocky cove|Kayalık koy|Cala de rocas|خليج الصخور
Tanzfläche|Dance floor|Dans pisti|Pista de baile|ساحة الرقص
Lounge am Pool|Poolside lounge|Havuz başı|Terraza de la piscina|استراحة المسبح
Café am Meer|Café by the sea|Deniz kenarı kafe|Cafetería junto al mar|مقهى على البحر
Theke und Backstube|Counter and bakery|Tezgâh ve fırın|Barra y obrador|الركن والمخبز
Seilgarten|Rope garden|İp parkuru|Circuito de cuerdas|حديقة الحبال
Bootshafen|Boat harbour|Tekne limanı|Puerto de barcos|مرسى القوارب
Strandclub|Beach club|Plaj kulübü|Club de playa|نادي الشاطئ
Kletterpark|Climbing park|Tırmanma parkı|Parque de escalada|حديقة التسلق
Hafen|Harbour|Liman|Puerto|الميناء
Strand, Strandclub, Café, Kletterpark und Hafen|Beach, beach club, café, climbing park and harbour|Plaj, plaj kulübü, kafe, tırmanma parkı ve liman|Playa, club de playa, cafetería, parque de escalada y puerto|شاطئ ونادي شاطئ ومقهى وحديقة تسلق وميناء
Rettungsschwimmerin|Lifeguard|Cankurtaran|Socorrista|منقذة
Surfer|Surfer|Sörfçü|Surfista|راكب أمواج
baut gern Sandburgen|loves building sandcastles|kumdan kale yapmayı sever|le gusta hacer castillos de arena|تحب بناء قلاع الرمل
Barista|Barista|Barista|Barista|باريستا
DJ|DJ|DJ|DJ|دي جي
Urlauber|Holidaymaker|Tatilci|Turista|سائح
Klettertrainer|Climbing coach|Tırmanma antrenörü|Monitor de escalada|مدرب تسلق
klettert gern|loves climbing|tırmanmayı sever|le gusta escalar|يحب التسلق
Kapitän|Captain|Kaptan|Capitán|قبطان
angelt gern|loves fishing|balık tutmayı sever|le gusta pescar|تحب الصيد
DJ Malik|DJ Malik|DJ Malik|DJ Malik|دي جي مالك
Kapitän Hein|Captain Hein|Kaptan Hein|Capitán Hein|القبطان هاين
Menü öffnen|Open menu|Menüyü aç|Abrir menú|فتح القائمة
Hohe Zöpfe|High pigtails|Yüksek kuyruklar|Coletas altas|ضفيرتان عاليتان
Puschel|Puffs|Ponponlar|Pompones|كرتا شعر
Nach links drehen|Turn left|Sola döndür|Girar a la izquierda|أدر إلى اليسار
Nach rechts drehen|Turn right|Sağa döndür|Girar a la derecha|أدر إلى اليمين
Zitrone|Lemon|Limon|Limón|ليمونة
Avocado|Avocado|Avokado|Aguacate|أفوكادو
Gurke|Cucumber|Salatalık|Pepino|خيارة
Pflaume|Plum|Erik|Ciruela|برقوقة
Kohlkopf|Cabbage|Lahana|Repollo|ملفوف
Paprika|Bell pepper|Biber|Pimiento|فلفل حلو
Aubergine|Eggplant|Patlıcan|Berenjena|باذنجان
Melone|Watermelon|Karpuz|Sandía|بطيخة
Müsli|Muesli|Müsli|Muesli|موسلي
Reis|Rice|Pirinç|Arroz|أرز
Mehl|Flour|Un|Harina|دقيق
Teepackung|Box of tea|Çay paketi|Caja de té|علبة شاي
Kekspackung|Pack of cookies|Bisküvi paketi|Paquete de galletas|علبة بسكويت
Chips|Chips|Cips|Patatas fritas|رقائق البطاطس
Waffeln|Waffles|Waffle|Gofres|وافل
Kakaopulver|Cocoa powder|Kakao tozu|Cacao en polvo|مسحوق الكاكاو
Maisdose|Can of corn|Mısır konservesi|Lata de maíz|علبة ذرة
Dosentomaten|Canned tomatoes|Domates konservesi|Tomate en lata|طماطم معلبة
Limonade|Lemonade|Limonata|Limonada|ليموناضة
Wasserflasche|Bottle of water|Su şişesi|Botella de agua|زجاجة ماء
Erbsen|Peas|Bezelye|Guisantes|بازلاء
Beeren|Berries|Orman meyveleri|Frutos rojos|توت
Fischstäbchen|Fish sticks|Balık kroket|Palitos de pescado|أصابع السمك
Fisch|Fish|Balık|Pescado|سمك
Tiefkühlpizza|Frozen pizza|Dondurulmuş pizza|Pizza congelada|بيتزا مجمدة
Eispackung|Tub of ice cream|Dondurma kutusu|Tarrina de helado|علبة مثلجات
Obstregal|Fruit stand|Meyve reyonu|Estante de fruta|رف الفاكهة
Kühlwand|Fridge wall|Soğutucu duvarı|Pared de neveras|ثلاجات العرض
Eistruhe|Freezer chest|Dondurma dolabı|Arcón congelador|مجمد المثلجات
Kassentisch|Checkout counter|Kasa tezgahı|Mostrador de caja|طاولة الدفع
Schild|Sign|Tabela|Cartel|لافتة
Lebensmittel|Groceries|Gıda|Alimentos|مواد غذائية
Kühlung|Chilled food|Soğuk ürünler|Refrigerados|المبردات
Kühl und gefroren|Chilled and frozen|Soğuk ve donmuş|Frío y congelados|مبرد ومجمد
Figur löschen|Delete character|Karakteri sil|Eliminar personaje|حذف الشخصية
Diese Figur wirklich löschen?|Really delete this character?|Bu karakter gerçekten silinsin mi?|¿Eliminar de verdad este personaje?|هل تريد حقًا حذف هذه الشخصية؟
Ja, löschen|Yes, delete|Evet, sil|Sí, eliminar|نعم، احذف
Bonbons|Hard candy|Bonbon şekeri|Caramelos|حلوى صلبة
Fruchtgummi|Fruit gummies|Meyveli jelibon|Gominolas de fruta|حلوى جيلاتينية بالفواكه
Kaugummi|Chewing gum|Sakız|Chicle|علكة
Popcorn|Popcorn|Patlamış mısır|Palomitas|فشار
Nüsse|Nuts|Kuruyemiş|Frutos secos|مكسرات
Müsliriegel|Muesli bar|Müsli bar|Barrita de muesli|لوح موسلي
Riegel|Bar|Bar|Barrita|لوح
Honig|Honey|Bal|Miel|عسل
Brötchen|Bread roll|Küçük ekmek|Panecillo|خبز صغير
Croissant|Croissant|Kruvasan|Cruasán|كرواسون
Brezel|Pretzel|Simit kraker|Pretzel|بريتزل
Lolli|Lollipop|Lolipop|Piruleta|مصاصة
Postkarte|Postcard|Kartpostal|Postal|بطاقة بريدية
Zeitschrift|Magazine|Dergi|Revista|مجلة
Zeitschriften|Magazines|Dergiler|Revistas|مجلات
Blumenstrauß|Bouquet|Çiçek buketi|Ramo de flores|باقة زهور
Brotregal|Bread shelf|Ekmek rafı|Estante de pan|رف الخبز
Getränkekisten|Drink crates|İçecek kasaları|Cajas de bebidas|صناديق المشروبات
Getränke|Drinks|İçecekler|Bebidas|مشروبات
Blumenstand|Flower stand|Çiçek standı|Puesto de flores|حامل الزهور
Süßigkeitenständer|Candy stand|Şeker standı|Expositor de dulces|حامل الحلوى
Postkartenständer|Postcard rack|Kartpostal standı|Expositor de postales|حامل البطاقات البريدية
Zeitschriftenregal|Magazine rack|Dergi rafı|Revistero|رف المجلات
Aktionspalette|Special offer pallet|İndirim paleti|Palé de ofertas|منصة العروض
Wühlkorb|Bargain bin|Fırsat sepeti|Cesta de ofertas|سلة العروض
Angebot|Special offer|Fırsat|Oferta|عرض خاص
Frisch gebacken|Freshly baked|Taze pişmiş|Recién horneado|مخبوز طازج
Frühstück|Breakfast|Kahvaltı|Desayuno|فطور
Süßes und Knabbereien|Sweets and snacks|Tatlı ve atıştırmalık|Dulces y aperitivos|حلويات ومقرمشات
Vorrat|Pantry|Kiler|Despensa|مؤن
Milch und Käse|Milk and cheese|Süt ve peynir|Leche y queso|حليب وجبن
Reise|Travel|Seyahat|Viajes|سفر
Sport|Sports|Spor|Deporte|رياضة
Corgi|Corgi|Corgi|Corgi|كورجي
Husky|Husky|Husky|Husky|هاسكي
Schwarze Katze|Black cat|Siyah kedi|Gato negro|قطة سوداء
Meerschweinchen|Guinea pig|Ginepig|Cobaya|خنزير غينيا
Wellensittich|Budgie|Muhabbet kuşu|Periquito|ببغاء صغير
wohnt im Tierladen|lives at the pet shop|evcil hayvan dükkânında yaşıyor|vive en la tienda de mascotas|يعيش في متجر الحيوانات
Hunde und Katzen|Dogs and cats|Köpekler ve kediler|Perros y gatos|كلاب وقطط
Kleintiere und Fische|Small pets and fish|Küçük hayvanlar ve balıklar|Mascotas pequeñas y peces|حيوانات صغيرة وأسماك
Futter und Spielzeug|Food and toys|Mama ve oyuncak|Comida y juguetes|طعام وألعاب
Für Hunde|For dogs|Köpekler için|Para perros|للكلاب
Für Katzen|For cats|Kediler için|Para gatos|للقطط
Kuscheln und Pflegen|Cuddle and care|Rahatlık ve bakım|Mimos y cuidado|راحة وعناية
Kleintiere und Vögel|Small pets and birds|Küçük hayvanlar ve kuşlar|Mascotas pequeñas y aves|حيوانات صغيرة وطيور
Aquarien|Aquariums|Akvaryumlar|Acuarios|أحواض أسماك
Kleines Aquarium|Small aquarium|Küçük akvaryum|Acuario pequeño|حوض أسماك صغير
Gehege|Pen|Hayvan bölmesi|Corral|حظيرة
Käfig|Cage|Kafes|Jaula|قفص
Vogelkäfig|Bird cage|Kuş kafesi|Jaula de pájaros|قفص طيور
Tierregal|Pet shelf|Evcil hayvan rafı|Estante de mascotas|رف مستلزمات الحيوانات
Ballkorb|Ball basket|Top sepeti|Cesta de pelotas|سلة كرات
Hundefutter|Dog food|Köpek maması|Comida para perros|طعام كلاب
Katzenfutter|Cat food|Kedi maması|Comida para gatos|طعام قطط
Nassfutter|Wet food|Yaş mama|Comida húmeda|طعام رطب
Heu|Hay|Saman|Heno|تبن
Leckerli|Treats|Ödül maması|Premios|مكافآت
Kauknochen|Chew bone|Çiğneme kemiği|Hueso masticable|عظمة مضغ
Spielmaus|Toy mouse|Oyuncak fare|Ratón de juguete|فأر لعبة
Tierkissen|Pet cushion|Hayvan minderi|Cojín para mascotas|وسادة حيوانات
Fleisch|Meat|Etli|Carne|لحم
Grünes|Greens|Yeşillik|Verdes|خضار
Körner|Seeds|Tohum|Semillas|حبوب
Zauber|Magic|Sihirli|Magia|سحر
Zurückholen|Bring back|Geri al|Recuperar|استعادة
Gehört dir|Yours|Senin|Es tuyo|لك
Bild|Picture|Resim|Cuadro|صورة
Kratzbäume und Vogelkäfige|Cat trees and bird cages|Kedi ağaçları ve kuş kafesleri|Rascadores y jaulas|أشجار خدش وأقفاص طيور
Kratzbäume und Vögel|Cat trees and birds|Kedi ağaçları ve kuşlar|Rascadores y pájaros|أشجار خدش وطيور
Kleiner Kratzbaum|Small cat tree|Küçük kedi ağacı|Rascador pequeño|شجرة خدش صغيرة
Kratzbaum mit Höhle|Cat tree with den|Yuvalı kedi ağacı|Rascador con cueva|شجرة خدش مع كهف
Großer Kratzbaum|Large cat tree|Büyük kedi ağacı|Rascador grande|شجرة خدش كبيرة
Vogelkäfig mit Vogel|Bird cage with bird|Kuşlu kuş kafesi|Jaula con pájaro|قفص مع طائر
Vogelkäfig auf Ständer|Bird cage on a stand|Ayaklı kuş kafesi|Jaula con pie|قفص طائر على حامل
Ladentisch|Shop table|Mağaza masası|Mesa de tienda|طاولة المتجر
Gekauft! Es liegt jetzt im Rucksack.|Bought! It is in your backpack now.|Satın alındı! Şimdi sırt çantanda.|¡Comprado! Ya está en tu mochila.|تم الشراء! إنه الآن في حقيبتك.
Gasttisch|Dining table|Yemek masası|Mesa del restaurante|طاولة المطعم
Holzstuhl|Wooden chair|Ahşap sandalye|Silla de madera|كرسي خشبي
Bistrostuhl|Bistro chair|Bistro sandalyesi|Silla de bistró|كرسي مقهى
Thekenhocker|Counter stool|Tezgâh taburesi|Taburete de barra|مقعد المنضدة
Theke|Counter|Tezgâh|Mostrador|المنضدة
Großer Herd|Big cooker|Büyük ocak|Cocina grande|موقد كبير
Hängelampe|Hanging lamp|Sarkıt lamba|Lámpara colgante|مصباح معلق
Zimmerpalme|Indoor palm|Salon palmiyesi|Palmera de interior|نخلة منزلية
Hängepflanze|Hanging plant|Asma bitki|Planta colgante|نبتة معلقة
Blumentopf|Flower pot|Saksı|Maceta|أصيص زهور
Offene Küche|Open kitchen|Açık mutfak|Cocina abierta|مطبخ مفتوح
Empore|Gallery|Galeri katı|Altillo|الشرفة الداخلية
Luftraum|Open space above|Üst boşluk|Espacio abierto|فراغ علوي
Fabeltiere|Magical animals|Masal hayvanları|Animales mágicos|حيوانات خيالية
Kleinigkeiten|Little things|Ufak tefek|Cositas|أشياء صغيرة
Tipp|Hint|İpucu|Pista|تلميح
Ortsgeräusche|Place sounds|Ortam sesleri|Sonidos del lugar|أصوات المكان
Ortsgeräusche aus|Place sounds off|Ortam seslerini kapat|Quitar sonidos del lugar|إيقاف أصوات المكان
Ortsgeräusche an|Place sounds on|Ortam seslerini aç|Activar sonidos del lugar|تشغيل أصوات المكان
Schneefestung|Snow fortress|Kar kalesi|Fortaleza de nieve|قلعة الثلج
Schneefestung, Gondelbahn, Bobbahn und Skihütte|Snow fortress, cable car, bobsled and ski lodge|Kar kalesi, teleferik, kızak pisti ve kayak evi|Fortaleza de nieve, teleférico, bobsleigh y cabaña|قلعة الثلج والتلفريك ومسار الزلاجات وكوخ التزلج
Burghof|Castle courtyard|Kale avlusu|Patio del castillo|فناء القلعة
Eisgang|Ice passage|Buz geçidi|Pasadizo de hielo|ممر الجليد
Eisrutsche|Ice slide|Buz kaydırağı|Tobogán de hielo|زحليقة الجليد
Schneeballschlacht|Snowball fight|Kar topu savaşı|Guerra de bolas de nieve|معركة كرات الثلج
Abgewehrt!|Blocked!|Engellendi!|¡Bloqueada!|تم الصد!
Fünf in Folge!|Five in a row!|Üst üste beş!|¡Cinco seguidas!|خمسة على التوالي!
Stern getroffen!|Star hit!|Yıldızı vurdun!|¡Le diste a la estrella!|أصبت النجمة!
Erwischt!|Got you!|Yakalandın!|¡Te dieron!|أصابوك!
Die Burg ist erobert!|The fortress is yours!|Kale fethedildi!|¡La fortaleza es tuya!|القلعة لك!
Das war ein Spaß!|That was fun!|Çok eğlenceliydi!|¡Qué divertido!|كان ذلك ممتعًا!
Knopf halten, ausholen, loslassen!|Hold the button, swing, let go!|Düğmeyi basılı tut, savur, bırak!|¡Mantén el botón, toma impulso y suelta!|اضغط الزر ولوّح ثم اترك!
Tippe auf die Kinder und wirf Schneebälle!|Tap the kids to throw snowballs!|Çocuklara dokun ve kar topu at!|¡Toca a los niños y lanza bolas de nieve!|اضغط على الأطفال وارمِ كرات الثلج!
Bestwert {}|Best {}|En iyi {}|Récord {}|الأفضل {}
Du hast noch kein Tier. Tiere gibt es im Shop und im Tierladen.|You have no pet yet. You can get pets in the shop and at the pet store.|Henüz hayvanın yok. Hayvanları mağazada ve evcil hayvan dükkanında bulabilirsin.|Todavía no tienes mascota. Hay mascotas en la tienda y en la tienda de animales.|ليس لديك حيوان بعد. تجد الحيوانات في المتجر وفي متجر الحيوانات.
Deine Tiere: antippen wählt eins aus|Your pets: tap to choose one|Hayvanların: seçmek için dokun|Tus mascotas: toca para elegir una|حيواناتك: المس لاختيار واحد
Folgt {}|Following {}|{} takip ediliyor|Sigue a {}|يتبع {}
Im Rucksack|In the backpack|Sırt çantasında|En la mochila|في حقيبة الظهر
Ist hier|Is here|Burada|Está aquí|هنا
Ist gerade hier: {}|Is now at: {}|Şu an burada: {}|Ahora está en: {}|موجود الآن في: {}
{} ist da. Zieh das Tier dorthin, wo es stehen soll.|{} is here. Drag the pet to where it should stand.|{} geldi. Hayvanı durmasını istediğin yere sürükle.|{} ya está aquí. Arrastra la mascota a donde quieras.|{} هنا. اسحب الحيوان إلى المكان الذي تريده.
Dorthin gehen|Go there|Oraya git|Ir allí|اذهب إلى هناك
Zu mir holen|Bring to me|Yanıma getir|Traer aquí|أحضره إليّ
Soll mir folgen|Follow me|Beni takip etsin|Que me siga|ليتبعني
Alle zusammen|All together|Hepsi birlikte|Todas juntas|الجميع معًا
Alle sollen mir folgen|All follow me|Hepsi beni takip etsin|Que me sigan todas|ليتبعني الجميع
Keins soll folgen|None should follow|Hiçbiri takip etmesin|Que no me siga ninguna|لا يتبعني أحد
Futter, Bälle und neue Tiere gibt es im Shop.|Food, balls and new pets are in the shop.|Mama, toplar ve yeni hayvanlar mağazada.|Comida, pelotas y mascotas nuevas en la tienda.|الطعام والكرات والحيوانات الجديدة في المتجر.
Zum Shop|To the shop|Mağazaya git|Ir a la tienda|إلى المتجر
Pflege|Care|Bakım|Cuidado|العناية
Nimm zuerst einen Einkaufswagen und schieb ihn.|Take a shopping cart first and push it.|Önce bir alışveriş arabası al ve it.|Primero coge un carrito y empújalo.|خذ عربة تسوّق أولًا وادفعها.
Brille an|Headset view on|Gözlük açık|Visión VR sí|تشغيل النظارة
Brille aus|Headset view off|Gözlük kapalı|Visión VR no|إيقاف النظارة
Menü|Menu|Menü|Menú|القائمة
Karten-Auswahl|Choose a map|Harita seçimi|Elegir mapa|اختيار الخريطة
Freischalten|Unlock|Kilidi aç|Desbloquear|فتح
Neues|New|Yeni|Novedades|جديد
Spielstand|Saved game|Kayıt|Partida|حفظ اللعبة
Ansicht|View|Görünüm|Vista|العرض
Dein Zuhause|Your home|Evin|Tu casa|بيتك
Läden und Essen|Shops and food|Dükkânlar ve yemek|Tiendas y comida|المتاجر والطعام
In der Stadt|In town|Şehirde|En la ciudad|في المدينة
Das musst du zuerst an der Kasse bezahlen.|You have to pay for that at the checkout first.|Önce kasada ödemelisin.|Primero tienes que pagarlo en la caja.|عليك أن تدفع ثمنه عند الصندوق أولًا.
Das passt nicht in den Rucksack.|That doesn't fit in the backpack.|Bu çantaya sığmaz.|Eso no cabe en la mochila.|هذا لا يتسع في الحقيبة.
ist jetzt im Rucksack.|is now in the backpack.|artık çantada.|está ahora en la mochila.|أصبح الآن في الحقيبة.
Fast!|Almost!|Az kaldı!|¡Casi!|تقريبًا!
Versuch es noch mal!|Try again!|Tekrar dene!|¡Inténtalo otra vez!|حاول مرة أخرى!
Merk dir, was hilft!|Remember what helps!|Neyin iyi geldiğini aklında tut!|¡Recuerda qué ayuda!|تذكّر ما الذي يساعد!
Fast! Schau noch mal.|Almost! Take another look.|Az kaldı! Bir daha bak.|¡Casi! Mira otra vez.|تقريبًا! انظر مرة أخرى.
Was hilft?|What helps?|Ne iyi gelir?|¿Qué ayuda?|ما الذي يساعد؟
Waschmittel|Laundry detergent|Deterjan|Detergente|مسحوق غسيل
Klopapier|Toilet paper|Tuvalet kâğıdı|Papel higiénico|ورق حمام
Seife|Soap|Sabun|Jabón|صابون
Zahnpasta|Toothpaste|Diş macunu|Pasta de dientes|معجون أسنان
Taschentücher|Tissues|Mendil|Pañuelos|مناديل
Spülmittel|Washing-up liquid|Bulaşık sabunu|Lavavajillas|سائل الأطباق
Schwämme|Sponges|Süngerler|Esponjas|إسفنج
Buntstifte|Coloured pencils|Boya kalemleri|Lápices de colores|أقلام تلوين
Malblock|Drawing pad|Resim defteri|Bloc de dibujo|دفتر رسم
Kerzen|Candles|Mumlar|Velas|شموع
Batterien|Batteries|Piller|Pilas|بطاريات
Schreibwaren|Stationery|Kırtasiye|Papelería|قرطاسية
Putzen und Waschen|Cleaning and laundry|Temizlik ve çamaşır|Limpieza y lavado|تنظيف وغسيل
Papier|Paper|Kâğıt|Papel|ورق
Haushalt|Household|Ev eşyaları|Hogar|لوازم المنزل
Süßes und Schreibwaren|Sweets and stationery|Şekerleme ve kırtasiye|Dulces y papelería|حلويات وقرطاسية
Haushalt und Pflege|Household and care|Ev ve bakım|Hogar y cuidado|المنزل والعناية
Garage und Hundestaffel|Garage and dog unit|Garaj ve köpek birimi|Garaje y unidad canina|المرآب ووحدة الكلاب
Zellen|Cells|Hücreler|Celdas|الزنزانات
Leitstelle|Control room|Kontrol odası|Sala de control|غرفة التحكم
Spurenlabor|Forensics lab|İz laboratuvarı|Laboratorio de pistas|مختبر الأدلة
Hundestaffel|Dog unit|Köpek birimi|Unidad canina|وحدة الكلاب
Fundbüro|Lost and found|Kayıp eşya|Objetos perdidos|المفقودات
Beweise|Evidence|Kanıtlar|Pruebas|الأدلة
Garage|Garage|Garaj|Garaje|المرآب
Streifenwagen|Police car|Polis arabası|Coche patrulla|سيارة دورية
Polizeimotorrad|Police motorbike|Polis motosikleti|Moto de policía|دراجة الشرطة
Garagentor|Garage door|Garaj kapısı|Puerta del garaje|باب المرآب
Werkzeugwand|Tool wall|Alet panosu|Panel de herramientas|لوحة الأدوات
Reifenstapel|Stack of tyres|Lastik yığını|Pila de neumáticos|كومة إطارات
Platz vom Polizeihund|Police dog's spot|Polis köpeğinin yeri|Sitio del perro policía|مكان كلب الشرطة
Hürde|Hurdle|Engel|Valla|حاجز قفز
Hundetunnel|Dog tunnel|Köpek tüneli|Túnel para perros|نفق الكلاب
Polizeitresen|Police front desk|Polis bankosu|Mostrador de policía|مكتب استقبال الشرطة
Wartebank|Waiting bench|Bekleme bankı|Banco de espera|مقعد انتظار
Getränkeautomat|Drinks machine|İçecek otomatı|Máquina de bebidas|آلة مشروبات
Steckbriefe|Wanted posters|Arananlar panosu|Carteles de búsqueda|ملصقات المطلوبين
Polizeiwappen|Police badge sign|Polis arması|Escudo de policía|شعار الشرطة
Stadtplan|City map|Şehir planı|Plano de la ciudad|خريطة المدينة
Aktenschrank|Filing cabinet|Dosya dolabı|Archivador|خزانة ملفات
Computer|Computer|Bilgisayar|Ordenador|حاسوب
Zelle|Cell|Hücre|Celda|زنزانة
Messwand für Fotos|Height wall for photos|Fotoğraf boy duvarı|Pared de medir para fotos|جدار قياس للصور
Fotokamera|Photo camera|Fotoğraf makinesi|Cámara de fotos|كاميرا تصوير
Schlüsselbrett|Key board|Anahtar panosu|Tablero de llaves|لوحة مفاتيح
Fingerabdruck-Scanner|Fingerprint scanner|Parmak izi tarayıcı|Escáner de huellas|ماسح بصمات
Funkpult|Radio desk|Telsiz masası|Mesa de radio|مكتب اللاسلكي
Donut|Doughnut|Donut|Dónut|دونات
Schachtel Donuts|Box of doughnuts|Donut kutusu|Caja de dónuts|علبة دونات
Labortisch|Lab bench|Laboratuvar masası|Mesa de laboratorio|طاولة مختبر
Ermittlungswand|Case board|Soruşturma panosu|Tablero del caso|لوحة التحقيق
Beweisregal|Evidence shelf|Kanıt rafı|Estante de pruebas|رف الأدلة
Tresor|Safe|Kasa dolabı|Caja fuerte|خزنة
Spurentisch|Clue table|İz masası|Mesa de pistas|طاولة الأدلة
Handschellen|Handcuffs|Kelepçe|Esposas|أصفاد
Funkgerät|Walkie-talkie|Telsiz|Walkie-talkie|جهاز لاسلكي
Polizeikelle|Police signal paddle|Polis işaret levhası|Paleta de policía|لوحة إيقاف الشرطة
Dienstmarke|Police badge|Polis rozeti|Placa de policía|شارة الشرطة
Beweistüte|Evidence bag|Kanıt torbası|Bolsa de pruebas|كيس أدلة
Verkehrshütchen|Traffic cone|Trafik konisi|Cono de tráfico|قمع مروري
Polizistin Nele|Officer Nele|Polis Nele|Agente Nele|الشرطية نيلي
Hundeführer Rico|Dog handler Rico|Köpek eğitmeni Rico|Guía canino Rico|مدرب الكلاب ريكو
Vera vom Labor|Vera from the lab|Laborant Vera|Vera del laboratorio|فيرا من المختبر
Kuchendieb Lutz|Cake thief Lutz|Pasta hırsızı Lutz|Lutz, ladrón de tartas|لوتس لص الكعك
Polizistin|Police officer|Polis|Policía|شرطية
Hundeführer|Dog handler|Köpek eğitmeni|Guía canino|مدرب كلاب
sichert Spuren|secures evidence|iz topluyor|recoge pistas|تجمع الأدلة
hat Kuchen stibitzt|pinched some cake|pasta aşırdı|birló un pastel|سرق كعكة
Lagebild|Situation screens|Durum ekranları|Pantallas de situación|شاشات الموقف
Wanduhr|Wall clock|Duvar saati|Reloj de pared|ساعة حائط
Ausrüstungsregal|Gear shelf|Ekipman rafı|Estante de equipo|رف المعدات
Lehrtafel Spuren|Clue chart|İz tablosu|Lámina de huellas|لوحة الآثار
Strandpraxis|Beach clinic|Sahil kliniği|Clínica de la playa|عيادة الشاطئ
Deine Villa, Läden, Polizei, Restaurant und Wald|Your villa, shops, police, restaurant and forest|Villan, dükkânlar, polis, restoran ve orman|Tu villa, tiendas, policía, restaurante y bosque|فيلتك والمتاجر والشرطة والمطعم والغابة
Im Kaufhaus dreht sich etwas Rundes ganz von allein|Something round in the department store turns all by itself|Mağazada yuvarlak bir şey kendi kendine dönüyor|En los grandes almacenes algo redondo gira solo|شيء مستدير في المتجر الكبير يدور وحده
• Ein Bitty spielt Verstecken beim Supermarkt|• A Bitty is playing hide and seek at the supermarket|• Bir Bitty süpermarkette saklambaç oynuyor|• Un Bitty juega al escondite en el supermercado|• بيتي يلعب الغميضة عند السوبرماركت
• Ein Bitty sitzt am Fußballplatz im Gebüsch|• A Bitty is sitting in the bushes at the football pitch|• Bir Bitty futbol sahasında çalılıkta oturuyor|• Un Bitty está entre los arbustos del campo de fútbol|• بيتي يجلس بين الشجيرات عند ملعب كرة القدم
• Ein Bitty versteckt sich an der Strandpraxis vor der Spritze|• A Bitty is hiding from the injection at the beach clinic|• Bir Bitty sahil kliniğinde iğneden saklanıyor|• Un Bitty se esconde de la inyección en la clínica de la playa|• بيتي يختبئ من الإبرة عند عيادة الشاطئ
Die Stadt ist kleiner geworden. Deine Möbel sind im Rucksack, dein Geld hast du zurück.|The town has become smaller. Your furniture is in your backpack and your money is back.|Kasaba küçüldü. Mobilyaların sırt çantanda, paran da geri verildi.|La ciudad es más pequeña. Tus muebles están en la mochila y has recuperado tu dinero.|أصبحت المدينة أصغر. أثاثك في حقيبة الظهر، وقد استعدت نقودك.
Boho|Boho|Bohem|Boho|بوهو
Neon|Neon|Neon|Neón|نيون
Landhaus|Country House|Kır Evi|Casa de campo|بيت ريفي
Samt und Gold|Velvet and Gold|Kadife ve Altın|Terciopelo y oro|مخمل وذهب
Rattan, Webstoffe und viele Pflanzen|Rattan, woven fabrics and lots of plants|Rattan, dokuma kumaşlar ve bol bitki|Ratán, tejidos y muchas plantas|خيزران وأقمشة منسوجة ونباتات كثيرة
Rattan, Webstoffe und viele Pflanzen.|Rattan, woven fabrics and lots of plants.|Rattan, dokuma kumaşlar ve bol bitki.|Ratán, tejidos y muchas plantas.|خيزران وأقمشة منسوجة ونباتات كثيرة.
Dunkle Möbel mit bunten Lichtern, Gaming-Ecke und Spielautomat|Dark furniture with colourful lights, a gaming corner and an arcade machine|Renkli ışıklı koyu mobilyalar, oyun köşesi ve oyun makinesi|Muebles oscuros con luces de colores, rincón gamer y máquina recreativa|أثاث داكن بأضواء ملونة وركن ألعاب وآلة أركيد
Helles Holz, Rosenstoff, Standuhr und Teetisch|Light wood, rose fabric, a grandfather clock and a tea table|Açık renk ahşap, güllü kumaş, ayaklı saat ve çay masası|Madera clara, tela de rosas, reloj de pie y mesa de té|خشب فاتح وقماش بالورود وساعة كبيرة وطاولة شاي
Samt, Marmor und Gold wie in einem Palast|Velvet, marble and gold like in a palace|Saraydaki gibi kadife, mermer ve altın|Terciopelo, mármol y oro como en un palacio|مخمل ورخام وذهب كما في القصر
Möbelpakete|Furniture sets|Mobilya setleri|Sets de muebles|أطقم الأثاث
Prospektregal|Brochure stand|Broşür standı|Expositor de folletos|حامل الكتيبات
Prospekt|Brochure|Broşür|Folleto|كتيّب
Jedes Paket hat Möbel für alle Zimmer. Gekaufte Möbel darfst du so oft aufstellen, wie du willst.|Each set has furniture for every room. You can place bought furniture as often as you like.|Her sette tüm odalar için mobilya var. Aldığın mobilyaları istediğin kadar koyabilirsin.|Cada set tiene muebles para todas las habitaciones. Puedes colocar los muebles comprados tantas veces como quieras.|في كل طقم أثاث لكل الغرف. يمكنك وضع الأثاث الذي اشتريته كما تشاء.
Weiterblättern|Next page|Sayfayı çevir|Pasar página|الصفحة التالية
Zimmer einrichten|Furnish a room|Oda döşe|Amueblar habitación|تأثيث غرفة
Andere Prospekte|Other brochures|Diğer broşürler|Otros folletos|كتيبات أخرى
Prospekt ansehen|View brochure|Broşüre bak|Ver folleto|عرض الكتيّب
Prospekte ansehen|View brochures|Broşürlere bak|Ver folletos|عرض الكتيبات
{} verschiedene Möbel|{} different pieces|{} farklı mobilya|{} muebles diferentes|{} قطعة أثاث مختلفة
Möbelpaket „{}“ kaufen?|Buy the “{}” furniture set?|“{}” mobilya seti alınsın mı?|¿Comprar el set de muebles «{}»?|هل تشتري طقم الأثاث «{}»؟
Textur „{}“ kaufen?|Buy the “{}” texture?|“{}” dokusu alınsın mı?|¿Comprar la textura «{}»?|هل تشتري النقش «{}»؟
Die Textur gehört jetzt dir!|The texture is now yours!|Doku artık senin!|¡La textura ya es tuya!|النقش أصبح لك!
Zum Kaufhaus|To the department store|Mağazaya git|A los grandes almacenes|إلى المتجر الكبير
Motto|Theme|Tema|Tema|الطابع
Mit einem Möbelpaket richtest du ein ganzes Zimmer mit einem Tipp ein. Die Prospekte liegen im Kaufhaus.|With a furniture set you can furnish a whole room with one tap. The brochures are in the department store.|Bir mobilya setiyle bütün odayı tek dokunuşla döşersin. Broşürler mağazada.|Con un set de muebles amueblas una habitación entera con un toque. Los folletos están en los grandes almacenes.|بطقم أثاث واحد تؤثث غرفة كاملة بلمسة. الكتيبات في المتجر الكبير.
Dieses Zimmer einrichten als|Furnish this room as|Bu odayı şöyle döşe|Amueblar esta habitación como|تأثيث هذه الغرفة كـ
Tippe zuerst ein Zimmer an|Tap a room first|Önce bir odaya dokun|Primero toca una habitación|المس غرفة أولاً
Fertig eingerichtet! Deine alten Möbel sind im Rucksack.|All furnished! Your old furniture is in your backpack.|Oda hazır! Eski mobilyaların sırt çantanda.|¡Listo! Tus muebles antiguos están en la mochila.|تم التأثيث! أثاثك القديم في حقيبتك.
Einrichtungswünsche|Decorating wishes|Dekorasyon istekleri|Deseos de decoración|أمنيات التأثيث
So schön hast du es eingerichtet! Danke!|You decorated it so beautifully! Thank you!|Ne güzel döşemişsin! Teşekkürler!|¡Qué bonito lo has decorado! ¡Gracias!|ما أجمل ما أثثته! شكراً!
Drei Pflanzen in einem Zimmer|Three plants in one room|Bir odada üç bitki|Tres plantas en una habitación|ثلاث نباتات في غرفة واحدة
Drei Lampen in einem Zimmer|Three lamps in one room|Bir odada üç lamba|Tres lámparas en una habitación|ثلاثة مصابيح في غرفة واحدة
Drei Möbel mit Muster in einem Zimmer|Three patterned pieces in one room|Bir odada üç desenli mobilya|Tres muebles con estampado en una habitación|ثلاث قطع منقوشة في غرفة واحدة
Drei Möbel mit neuem Holz in einem Zimmer|Three pieces with new wood in one room|Bir odada yeni ahşaplı üç mobilya|Tres muebles con madera nueva en una habitación|ثلاث قطع بخشب جديد في غرفة واحدة
Drei blaue Möbel in einem Zimmer|Three blue pieces in one room|Bir odada üç mavi mobilya|Tres muebles azules en una habitación|ثلاث قطع زرقاء في غرفة واحدة
Drei rote Möbel in einem Zimmer|Three red pieces in one room|Bir odada üç kırmızı mobilya|Tres muebles rojos en una habitación|ثلاث قطع حمراء في غرفة واحدة
Drei grüne Möbel in einem Zimmer|Three green pieces in one room|Bir odada üç yeşil mobilya|Tres muebles verdes en una habitación|ثلاث قطع خضراء في غرفة واحدة
Fünf Sitzmöbel in einem Zimmer|Five seats in one room|Bir odada beş oturma mobilyası|Cinco asientos en una habitación|خمسة مقاعد في غرفة واحدة
Sechs Möbel aus dem Paket in einem Zimmer|Six pieces from the set in one room|Bir odada setten altı mobilya|Seis muebles del set en una habitación|ست قطع من الطقم في غرفة واحدة
Texturen|Textures|Dokular|Texturas|النقوش
Muster|Pattern|Desen|Estampado|النقش
Holz|Wood|Ahşap|Madera|الخشب
Muster für: {}|Pattern for: {}|Desen: {}|Estampado para: {}|نقش لـ: {}
Holz für: {}|Wood for: {}|Ahşap: {}|Madera para: {}|خشب لـ: {}
Holz anmalen|Paint the wood|Ahşabı boya|Pintar la madera|طلاء الخشب
Neue Texturen kaufen|Buy new textures|Yeni doku al|Comprar texturas nuevas|شراء نقوش جديدة
Muster für Stoff und Flächen|Patterns for fabric and surfaces|Kumaş ve yüzey desenleri|Estampados para telas y superficies|نقوش للأقمشة والأسطح
Holz, Metall und Stein|Wood, metal and stone|Ahşap, metal ve taş|Madera, metal y piedra|خشب ومعدن وحجر
Gehört dir. Tipp zu Hause ein Möbel an und wähl „Färben“.|It’s yours. Tap a piece of furniture at home and choose “Paint”.|Senin. Evde bir mobilyaya dokun ve “Boya”yı seç.|Es tuya. Toca un mueble en casa y elige «Pintar».|هذا لك. المس قطعة أثاث في البيت واختر «تلوين».
Gekaufte Texturen passen auf jedes Möbel, so oft du willst: Möbel antippen, dann „Färben“.|Bought textures fit every piece of furniture, as often as you like: tap the furniture, then “Paint”.|Aldığın dokular her mobilyaya uyar, istediğin kadar: Mobilyaya dokun, sonra “Boya”.|Las texturas compradas valen para cualquier mueble, tantas veces como quieras: toca el mueble y luego «Pintar».|النقوش التي اشتريتها تناسب كل قطعة أثاث كما تشاء: المس الأثاث ثم «تلوين».
Ganze Möbelpakete stehen als Prospekt im Kaufhaus.|Complete furniture sets are shown as brochures in the department store.|Mobilya setlerinin broşürleri mağazada.|Los sets de muebles están como folletos en los grandes almacenes.|أطقم الأثاث الكاملة معروضة ككتيبات في المتجر الكبير.
Vorhänge|Curtains|Perdeler|Cortinas|الستائر
Wanddeko|Wall decor|Duvar süsü|Decoración de pared|زينة الجدار
Tupfen|Dots|Puantiyeli|Lunares|نقاط
Zickzack|Zigzag|Zikzak|Zigzag|متعرج
Blüten|Blossoms|Çiçekler|Flores|أزهار
Strick|Knitted|Örgü|Punto|تريكو
Jeans|Denim|Kot|Vaquero|جينز
Samt|Velvet|Kadife|Terciopelo|مخمل
Leopard|Leopard|Leopar|Leopardo|فهد
Zebra|Zebra|Zebra|Cebra|حمار وحشي
Marmor|Marble|Mermer|Mármol|رخام
Terrazzo|Terrazzo|Terrazzo|Terrazo|تيرازو
Sternenhimmel|Starry sky|Yıldızlı gece|Cielo estrellado|سماء النجوم
Goldmuster|Gold pattern|Altın desen|Motivo dorado|نقش ذهبي
Helle Eiche|Light oak|Açık meşe|Roble claro|بلوط فاتح
Nussbaum|Walnut|Ceviz|Nogal|جوز
Ebenholz|Ebony|Abanoz|Ébano|أبنوس
Kirschholz|Cherry wood|Kiraz ağacı|Cerezo|خشب الكرز
Weißes Holz|White wood|Beyaz ahşap|Madera blanca|خشب أبيض
Bambus|Bamboo|Bambu|Bambú|بامبو
Fischgrät|Herringbone|Balıksırtı|Espiga|متعرج خشبي
Weißer Marmor|White marble|Beyaz mermer|Mármol blanco|رخام أبيض
Kupfer|Copper|Bakır|Cobre|نحاس
Gold|Gold|Altın|Oro|ذهب
Rattansofa|Rattan sofa|Rattan kanepe|Sofá de ratán|أريكة خيزران
Rattantisch|Rattan table|Rattan sehpa|Mesa de ratán|طاولة خيزران
Hängesessel|Hanging chair|Salıncak koltuk|Sillón colgante|كرسي معلّق
Leiterregal|Ladder shelf|Merdiven raf|Estantería escalera|رف سلّم
Makramee|Macramé|Makrome|Macramé|مكرمية
Webteppich|Woven rug|Dokuma halı|Alfombra tejida|سجادة منسوجة
Korblampe|Basket lamp|Hasır lamba|Lámpara de cesta|مصباح سلة
Große Palme im Korb|Big palm in a basket|Sepette büyük palmiye|Palmera grande en cesta|نخلة كبيرة في سلة
Gaming-Tisch|Gaming desk|Oyuncu masası|Mesa gamer|مكتب ألعاب
Gaming-Stuhl|Gaming chair|Oyuncu koltuğu|Silla gamer|كرسي ألعاب
Lounge-Sofa|Lounge sofa|Lounge kanepe|Sofá lounge|أريكة استرخاء
Leuchtwaben|Glowing hexagons|Işıklı petekler|Hexágonos luminosos|سداسيات مضيئة
Neonschild Blitz|Neon lightning sign|Şimşek neon tabela|Letrero de neón rayo|لوحة نيون برق
Würfelregal mit Licht|Lit cube shelf|Işıklı küp raf|Estantería de cubos con luz|رف مكعبات مضيء
Neonteppich|Neon rug|Neon halı|Alfombra de neón|سجادة نيون
Landhaussofa|Country sofa|Kır evi kanepesi|Sofá campestre|أريكة ريفية
Geschirrvitrine|China cabinet|Porselen vitrini|Vitrina de vajilla|خزانة أوانٍ
Standuhr|Grandfather clock|Ayaklı saat|Reloj de pie|ساعة كبيرة
Teetisch mit Spitzendecke|Tea table with lace cloth|Dantel örtülü çay masası|Mesa de té con mantel de encaje|طاولة شاي بمفرش دانتيل
Stofflampe|Fabric lamp|Kumaş lamba|Lámpara de tela|مصباح قماشي
Rosenteppich|Rose rug|Güllü halı|Alfombra de rosas|سجادة ورود
Bilderwand|Picture wall|Resim duvarı|Pared de cuadros|جدار صور
Samtsofa|Velvet sofa|Kadife kanepe|Sofá de terciopelo|أريكة مخملية
Marmortisch|Marble table|Mermer masa|Mesa de mármol|طاولة رخام
Kronleuchter|Chandelier|Avize|Araña de luces|ثريا
Goldspiegel|Gold mirror|Altın ayna|Espejo dorado|مرآة ذهبية
Kommode mit Goldgriffen|Dresser with gold handles|Altın kulplu şifonyer|Cómoda con tiradores dorados|خزانة بمقابض ذهبية
Palastteppich|Palace rug|Saray halısı|Alfombra de palacio|سجادة القصر
Waschtisch|Washstand|Lavabo dolabı|Mueble de lavabo|حوض مع خزانة
Schreibtisch|Desk|Çalışma masası|Escritorio|مكتب
Vorhang|Curtain|Perde|Cortina|ستارة
Kuschelzelt|Cosy tent|Minik çadır|Tienda acogedora|خيمة مريحة
Spielautomat|Arcade machine|Oyun makinesi|Máquina recreativa|آلة أركيد
Puppenhaus-Regal|Dollhouse shelf|Bebek evi rafı|Estantería casa de muñecas|رف بيت الدمى
Schminktisch|Vanity table|Makyaj masası|Tocador|طاولة زينة
Samthocker|Velvet stool|Kadife tabure|Taburete de terciopelo|كرسي مخملي صغير
Sitzkissen|Floor cushion|Yer minderi|Puf|وسادة جلوس
Dunkle Möbel mit bunten Lichtern, Gaming-Ecke und Spielautomat.|Dark furniture with colourful lights, a gaming corner and an arcade machine.|Renkli ışıklı koyu mobilyalar, oyun köşesi ve oyun makinesi.|Muebles oscuros con luces de colores, rincón gamer y máquina recreativa.|أثاث داكن بأضواء ملونة وركن ألعاب وآلة أركيد.
Helles Holz, Rosenstoff, Standuhr und Teetisch.|Light wood, rose fabric, a grandfather clock and a tea table.|Açık renk ahşap, güllü kumaş, ayaklı saat ve çay masası.|Madera clara, tela de rosas, reloj de pie y mesa de té.|خشب فاتح وقماش بالورود وساعة كبيرة وطاولة شاي.
Samt, Marmor und Gold wie in einem Palast.|Velvet, marble and gold like in a palace.|Saraydaki gibi kadife, mermer ve altın.|Terciopelo, mármol y oro como en un palacio.|مخمل ورخام وذهب كما في القصر.
Mit echtem Geld|With real money|Gerçek parayla|Con dinero real|بمال حقيقي
Käufe|Purchases|Satın alımlar|Compras|المشتريات
Käufe wiederherstellen|Restore purchases|Satın alımları geri yükle|Restaurar compras|استعادة المشتريات
Alles zusammen|Everything together|Hepsi birlikte|Todo junto|الكل معًا
Alle diese Orte gehören dazu:|All these places are included:|Bütün bu yerler dahil:|Incluye todos estos lugares:|كل هذه الأماكن مشمولة:
Ein ganzer Ort zum Spielen, für immer.|A whole place to play in, forever.|Oynamak için koca bir yer, sonsuza dek.|Un lugar entero para jugar, para siempre.|مكان كامل للعب، إلى الأبد.
Möbel für alle Zimmer. Du darfst sie so oft aufstellen, wie du willst.|Furniture for every room. Place it as often as you like.|Her oda için mobilya. İstediğin kadar yerleştirebilirsin.|Muebles para todas las habitaciones. Colócalos tantas veces como quieras.|أثاث لكل الغرف. ضعه كما تشاء من المرات.
Alle Orte und alle vier Möbelpakete, für immer.|All places and all four furniture packs, forever.|Bütün yerler ve dört mobilya paketinin hepsi, sonsuza dek.|Todos los lugares y los cuatro paquetes de muebles, para siempre.|كل الأماكن وكل حزم الأثاث الأربع، إلى الأبد.
Kaufen kannst du das in der LiyaVille-App im Meta Store.|You can buy this in the LiyaVille app from the Meta Store.|Bunu Meta Store'daki LiyaVille uygulamasında satın alabilirsin.|Puedes comprarlo en la app LiyaVille de la Meta Store.|يمكنك شراء هذا في تطبيق LiyaVille من متجر Meta.
Das kostet echtes Geld. Bist du noch nicht erwachsen? Dann frag zuerst deine Eltern.|This costs real money. Not an adult yet? Then ask your parents first.|Bu gerçek paraya mal olur. Henüz yetişkin değil misin? Önce ailene sor.|Esto cuesta dinero real. ¿Aún no eres adulto? Pregunta antes a tus padres.|هذا يكلف مالًا حقيقيًا. لست بالغًا بعد؟ اسأل والديك أولًا.
Alles, was dir fehlt, kostet einzeln {}.|Everything you are missing costs {} separately.|Eksik olan her şey tek tek {} tutar.|Todo lo que te falta cuesta {} por separado.|كل ما ينقصك يكلف {} بشكل منفصل.
Oder alles auf einmal:|Or everything at once:|Ya da hepsi birden:|O todo de una vez:|أو الكل دفعة واحدة:
Das Kaufen hat nicht geklappt. Es wurde nichts freigeschaltet.|The purchase did not work. Nothing was unlocked.|Satın alma olmadı. Hiçbir şey açılmadı.|La compra no ha funcionado. No se ha desbloqueado nada.|لم ينجح الشراء. لم يُفتح أي شيء.
Gekauft! Das gehört jetzt für immer dir.|Bought! This is yours forever now.|Satın alındı! Artık sonsuza dek senin.|¡Comprado! Ahora es tuyo para siempre.|تم الشراء! أصبح هذا لك إلى الأبد.
Käufe gibt es nur in der App aus dem Store. Bist du mit dem Internet verbunden?|Purchases are only available in the store app. Are you connected to the internet?|Satın alma yalnızca mağazadaki uygulamada var. İnternete bağlı mısın?|Las compras solo están en la app de la tienda. ¿Tienes conexión a internet?|المشتريات متاحة فقط في تطبيق المتجر. هل أنت متصل بالإنترنت؟
Deine Käufe sind wieder da.|Your purchases are back.|Satın aldıkların geri geldi.|Tus compras han vuelto.|عادت مشترياتك.
Keine früheren Käufe gefunden.|No earlier purchases found.|Önceki satın alım bulunamadı.|No se han encontrado compras anteriores.|لم يُعثر على مشتريات سابقة.
Alles ist offen|Everything is open|Her şey açık|Todo está abierto|كل شيء مفتوح
Noch {}-mal|{} more times|{} kez daha|{} veces más|{} مرات أخرى
Kauftest läuft|Purchase test is on|Satın alma testi açık|Prueba de compra activa|اختبار الشراء يعمل
Kauftest, nur auf diesem Gerät|Purchase test, this device only|Satın alma testi, yalnızca bu cihazda|Prueba de compra, solo en este dispositivo|اختبار الشراء، على هذا الجهاز فقط
Ändern|Change|Değiştir|Cambiar|تغيير
Nur gespielt|Pretend only|Sadece oyun|Solo simulada|تجريبي فقط
Echt kaufen|Real purchase|Gerçek satın alma|Compra real|شراء حقيقي
Die Schlösser sind zu sehen. Käufe kosten nichts und verschwinden nach dem Test.|Locks are shown. Purchases are free and disappear after the test.|Kilitler görünüyor. Satın almalar ücretsizdir ve testten sonra kaybolur.|Se ven los candados. Las compras no cuestan nada y desaparecen tras la prueba.|الأقفال ظاهرة. المشتريات مجانية وتختفي بعد الاختبار.
Die Schlösser sind zu sehen. Käufe kosten wirklich Geld, außer mit einem Testkonto.|Locks are shown. Purchases cost real money, except with a test account.|Kilitler görünüyor. Test hesabı dışında satın almalar gerçek para tutar.|Se ven los candados. Las compras cuestan dinero real, salvo con una cuenta de prueba.|الأقفال ظاهرة. المشتريات تكلف مالاً حقيقياً إلا مع حساب اختبار.
Alles ist so, wie andere Spieler es sehen.|Everything looks the way other players see it.|Her şey diğer oyuncuların gördüğü gibi.|Todo se ve como lo ven los demás jugadores.|كل شيء كما يراه اللاعبون الآخرون.
Suche den Laden der App …|Looking for the app store …|Uygulama mağazası aranıyor …|Buscando la tienda de la app …|جارٍ البحث عن متجر التطبيق …
Laden gefunden. Preise: {} von {}.|Store found. Prices: {} of {}.|Mağaza bulundu. Fiyatlar: {} / {}.|Tienda encontrada. Precios: {} de {}.|تم العثور على المتجر. الأسعار: {} من {}.
Hier gibt es keinen Laden. Das geht nur in der App aus dem Store.|There is no store here. This only works in the app from the store.|Burada mağaza yok. Bu yalnızca mağazadaki uygulamada çalışır.|Aquí no hay tienda. Solo funciona en la app de la tienda.|لا يوجد متجر هنا. يعمل هذا فقط في التطبيق من المتجر.
Zur Karte|To the map|Haritaya|Al mapa|إلى الخريطة
Kostüm finden|Find costume|Kostümü bul|Busca el disfraz|ابحث عن الزي
Oma {}|Grandma {}|{} Nine|Abuela {}|الجدة {}
Frau {}|Ms {}|{} Hanım|Señora {}|السيدة {}
Herr {}|Mr {}|{} Bey|Señor {}|السيد {}
Dr. {}|Dr {}|Dr. {}|Dra. {}|الدكتورة {}
Kommissarin {}|Inspector {}|Komiser {}|Inspectora {}|المفتشة {}
Polizist {}|Officer {}|Polis {}|Agente {}|الشرطي {}
Pfleger {}|Nurse {}|Hemşire {}|Enfermero {}|الممرض {}
Gärtner {}|Gardener {}|Bahçıvan {}|Jardinero {}|البستاني {}
Trainerin {}|Coach {}|Antrenör {}|Entrenadora {}|المدربة {}
`;
const exakt={},muster=[];
for(const z of TEXTE.trim().split('\n')){const s=z.split('|');if(s.length!==5)throw new Error('Übersetzung unvollständig: '+z);if(s[0].includes('{}')){const fest=s[0].replaceAll('{}','').length;muster.push({s,fest,r:new RegExp('^'+s[0].split('{}').map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('(.+?)')+'$')})}else exakt[s[0]]=s}
muster.sort((a,b)=>(b.s[0][0]==='+')-(a.s[0][0]==='+')||b.fest-a.fest);
let sp='de',cache={};export const fehlend=new Set;
export const sprache=()=>sp;
export function setzeSprache(s){sp=SPRACHEN[s]?s:'de';cache={};return sp}
/* L: übersetzt einen fertigen deutschen Text, auch mit eingesetzten Werten */
export function L(t){t=String(t??'');if(sp==='de'||!t)return t;if(t in cache)return cache[t];const n=REIHE.indexOf(sp);let r=exakt[t]?.[n];
  if(r===undefined)for(const m of muster){const x=t.match(m.r);if(x){let i=1;r=m.s[n].replace(/\{\}/g,()=>L(x[i++]));break}}
  if(r===undefined){const x=t.match(/^(.+) (\d+)$/);if(x)r=L(x[1])+' '+x[2]}
  if(r===undefined){r=t;if(t[0]!=='#'&&/[a-zäöüß]{2}/i.test(t))fehlend.add(t)}return cache[t]=r}
export const kennt=t=>!!exakt[t];
