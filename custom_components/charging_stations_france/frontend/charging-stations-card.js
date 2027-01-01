/*
 * Charging Stations France cards: the public charging stations around a place, their free points, prices and opening hours.
 * Served by the charging_stations_france integration (https://github.com/juju35/ha-charging-stations-france).
 */
const CHARGING_STATIONS_CARD_VERSION = '1.1.0';

// UI strings, one entry per language (the names of the entities and of their states are Home Assistant's).
const STRINGS = {
  en: { title: 'Charging nearby', none: 'Add the Charging Stations France integration first', loading: 'The national register is being read, it takes a few minutes', no_station: 'No charging station here', free: 'Free', busy: 'In use', out: 'Out of order', unknown: 'Unknown state', ratio: '{a} / {b} free', full: 'Full', until: 'Open until {t}', closed: 'Closed', free_at: 'Free at {d}', none_free: 'None free', sub: '{n} stations · {m} points free', free_of: '{a} free of {b}', connectors: 'Connectors', accessible: 'Accessible', spaces: 'Spaces: {n}', height: 'Max height', go: 'Directions', card: 'bank card', gratis: 'free of charge', reserved: 'reserved access', state_at: 'state read {d}', ed_device: 'Place', ed_stations: 'Stations shown', ed_only_free: 'Only with a free point', expand: 'Show the full card', collapse: 'Back to the compact view', ed_title: 'Title', ed_animations: 'Animations', ed_illustration_theme: 'Illustration', ed_auto: 'Automatic (follows the theme)', ed_day: 'Day', ed_night: 'Night' },
  fr: { title: 'Bornes proches', none: 'Ajoutez d\'abord l\'intégration Charging Stations France', loading: 'Le registre national est en cours de lecture, cela prend quelques minutes', no_station: 'Aucune station de recharge ici', free: 'Libre', busy: 'Occupée', out: 'Hors service', unknown: 'État inconnu', ratio: '{a} / {b} libres', full: 'Complet', until: 'Ouvert jusqu\'à {t}', closed: 'Fermé', free_at: 'Libre à {d}', none_free: 'Rien de libre', sub: '{n} stations · {m} points libres', free_of: '{a} libres sur {b}', connectors: 'Prises', accessible: 'Accès PMR', spaces: 'Places : {n}', height: 'Hauteur max', go: 'Y aller', card: 'carte bancaire', gratis: 'gratuit', reserved: 'accès réservé', state_at: 'état lu {d}', ed_device: 'Lieu', ed_stations: 'Stations affichées', ed_only_free: 'Seulement avec un point libre', expand: 'Afficher la carte complète', collapse: 'Revenir à la vue compacte', ed_title: 'Titre', ed_animations: 'Animations', ed_illustration_theme: 'Illustration', ed_auto: 'Automatique (suit le thème)', ed_day: 'Jour', ed_night: 'Nuit' },
  de: { title: 'Laden in der Nähe', none: 'Fügen Sie zuerst die Integration Charging Stations France hinzu', loading: 'Das nationale Register wird gelesen, das dauert einige Minuten', no_station: 'Hier gibt es keine Ladestation', free: 'Frei', busy: 'Belegt', out: 'Außer Betrieb', unknown: 'Zustand unbekannt', ratio: '{a} / {b} frei', full: 'Voll', until: 'Offen bis {t}', closed: 'Geschlossen', free_at: 'Frei in {d}', none_free: 'Nichts frei', sub: '{n} Stationen · {m} Punkte frei', free_of: '{a} von {b} frei', connectors: 'Anschlüsse', accessible: 'Barrierefrei', spaces: 'Plätze: {n}', height: 'Max. Höhe', go: 'Route', card: 'Bankkarte', gratis: 'kostenlos', reserved: 'reservierter Zugang', state_at: 'Zustand gelesen {d}', ed_device: 'Ort', ed_stations: 'Angezeigte Stationen', ed_only_free: 'Nur mit freiem Punkt', expand: 'Vollständige Karte anzeigen', collapse: 'Zurück zur kompakten Ansicht', ed_title: 'Titel', ed_animations: 'Animationen', ed_illustration_theme: 'Illustration', ed_auto: 'Automatisch (folgt dem Design)', ed_day: 'Tag', ed_night: 'Nacht' },
  es: { title: 'Carga cercana', none: 'Añada primero la integración Charging Stations France', loading: 'Se está leyendo el registro nacional, tarda unos minutos', no_station: 'No hay estaciones de carga aquí', free: 'Libre', busy: 'Ocupado', out: 'Averiado', unknown: 'Estado desconocido', ratio: '{a} / {b} libres', full: 'Completo', until: 'Abierto hasta las {t}', closed: 'Cerrado', free_at: 'Libre a {d}', none_free: 'Nada libre', sub: '{n} estaciones · {m} puntos libres', free_of: '{a} libres de {b}', connectors: 'Conectores', accessible: 'Accesible', spaces: 'Plazas: {n}', height: 'Altura máx.', go: 'Cómo llegar', card: 'tarjeta bancaria', gratis: 'gratis', reserved: 'acceso reservado', state_at: 'estado leído {d}', ed_device: 'Lugar', ed_stations: 'Estaciones mostradas', ed_only_free: 'Solo con un punto libre', expand: 'Mostrar la tarjeta completa', collapse: 'Volver a la vista compacta', ed_title: 'Título', ed_animations: 'Animaciones', ed_illustration_theme: 'Ilustración', ed_auto: 'Automática (sigue el tema)', ed_day: 'Día', ed_night: 'Noche' },
  it: { title: 'Ricarica vicina', none: 'Aggiungi prima l\'integrazione Charging Stations France', loading: 'Il registro nazionale è in lettura, servono alcuni minuti', no_station: 'Nessuna stazione di ricarica qui', free: 'Libero', busy: 'Occupato', out: 'Fuori servizio', unknown: 'Stato sconosciuto', ratio: '{a} / {b} liberi', full: 'Completo', until: 'Aperto fino alle {t}', closed: 'Chiuso', free_at: 'Libero a {d}', none_free: 'Niente di libero', sub: '{n} stazioni · {m} punti liberi', free_of: '{a} liberi su {b}', connectors: 'Connettori', accessible: 'Accessibile', spaces: 'Posti: {n}', height: 'Altezza max', go: 'Indicazioni', card: 'carta bancaria', gratis: 'gratuito', reserved: 'accesso riservato', state_at: 'stato letto {d}', ed_device: 'Luogo', ed_stations: 'Stazioni mostrate', ed_only_free: 'Solo con un punto libero', expand: 'Mostra la scheda completa', collapse: 'Torna alla vista compatta', ed_title: 'Titolo', ed_animations: 'Animazioni', ed_illustration_theme: 'Illustrazione', ed_auto: 'Automatica (segue il tema)', ed_day: 'Giorno', ed_night: 'Notte' },
  nl: { title: 'Laden in de buurt', none: 'Voeg eerst de integratie Charging Stations France toe', loading: 'Het nationale register wordt gelezen, dat duurt enkele minuten', no_station: 'Hier is geen laadstation', free: 'Vrij', busy: 'Bezet', out: 'Buiten dienst', unknown: 'Toestand onbekend', ratio: '{a} / {b} vrij', full: 'Vol', until: 'Open tot {t}', closed: 'Gesloten', free_at: 'Vrij op {d}', none_free: 'Niets vrij', sub: '{n} stations · {m} punten vrij', free_of: '{a} van {b} vrij', connectors: 'Aansluitingen', accessible: 'Toegankelijk', spaces: 'Plaatsen: {n}', height: 'Max. hoogte', go: 'Route', card: 'bankkaart', gratis: 'gratis', reserved: 'gereserveerde toegang', state_at: 'toestand gelezen {d}', ed_device: 'Plaats', ed_stations: 'Getoonde stations', ed_only_free: 'Alleen met een vrij punt', expand: 'Volledige kaart tonen', collapse: 'Terug naar de compacte weergave', ed_title: 'Titel', ed_animations: 'Animaties', ed_illustration_theme: 'Illustratie', ed_auto: 'Automatisch (volgt het thema)', ed_day: 'Dag', ed_night: 'Nacht' },
  pt: { title: 'Carregar por perto', none: 'Adicione primeiro a integração Charging Stations France', loading: 'O registo nacional está a ser lido, demora alguns minutos', no_station: 'Não há postos de carregamento aqui', free: 'Livre', busy: 'Ocupado', out: 'Avariado', unknown: 'Estado desconhecido', ratio: '{a} / {b} livres', full: 'Completo', until: 'Aberto até às {t}', closed: 'Fechado', free_at: 'Livre a {d}', none_free: 'Nada livre', sub: '{n} postos · {m} pontos livres', free_of: '{a} livres de {b}', connectors: 'Conectores', accessible: 'Acessível', spaces: 'Lugares: {n}', height: 'Altura máx.', go: 'Direções', card: 'cartão bancário', gratis: 'gratuito', reserved: 'acesso reservado', state_at: 'estado lido {d}', ed_device: 'Local', ed_stations: 'Postos mostrados', ed_only_free: 'Só com um ponto livre', expand: 'Mostrar o cartão completo', collapse: 'Voltar à vista compacta', ed_title: 'Título', ed_animations: 'Animações', ed_illustration_theme: 'Ilustração', ed_auto: 'Automática (segue o tema)', ed_day: 'Dia', ed_night: 'Noite' },
  pl: { title: 'Ładowanie w pobliżu', none: 'Najpierw dodaj integrację Charging Stations France', loading: 'Trwa odczyt krajowego rejestru, zajmie to kilka minut', no_station: 'Nie ma tu stacji ładowania', free: 'Wolny', busy: 'Zajęty', out: 'Nieczynny', unknown: 'Stan nieznany', ratio: '{a} / {b} wolne', full: 'Pełno', until: 'Otwarte do {t}', closed: 'Zamknięte', free_at: 'Wolne w odległości {d}', none_free: 'Nic wolnego', sub: 'Stacje: {n} · wolne punkty: {m}', free_of: '{a} wolne z {b}', connectors: 'Złącza', accessible: 'Dostępne', spaces: 'Miejsca: {n}', height: 'Maks. wysokość', go: 'Prowadź', card: 'karta płatnicza', gratis: 'bezpłatnie', reserved: 'dostęp zastrzeżony', state_at: 'stan odczytany {d}', ed_device: 'Miejsce', ed_stations: 'Pokazywane stacje', ed_only_free: 'Tylko z wolnym punktem', expand: 'Pokaż pełną kartę', collapse: 'Wróć do widoku kompaktowego', ed_title: 'Tytuł', ed_animations: 'Animacje', ed_illustration_theme: 'Ilustracja', ed_auto: 'Automatycznie (zgodnie z motywem)', ed_day: 'Dzień', ed_night: 'Noc' },
  sr: { title: 'Пуњење у близини', none: 'Прво додајте интеграцију за станице за пуњење', loading: 'Чита се национални регистар, траје неколико минута', no_station: 'Овде нема станице за пуњење', free: 'Слободно', busy: 'Заузето', out: 'Не ради', unknown: 'Стање непознато', ratio: '{a} / {b} слободно', full: 'Пуно', until: 'Отворено до {t}', closed: 'Затворено', free_at: 'Слободно на {d}', none_free: 'Ништа слободно', sub: 'Станица: {n} · слободних места: {m}', free_of: '{a} слободно од {b}', connectors: 'Прикључци', accessible: 'Приступачно', spaces: 'Места: {n}', height: 'Највећа висина', go: 'Путања', card: 'банковна картица', gratis: 'бесплатно', reserved: 'резервисан приступ', state_at: 'стање прочитано {d}', ed_device: 'Место', ed_stations: 'Приказане станице', ed_only_free: 'Само са слободним местом', expand: 'Прикажи целу картицу', collapse: 'Назад на сажети приказ', ed_title: 'Наслов', ed_animations: 'Анимације', ed_illustration_theme: 'Илустрација', ed_auto: 'Аутоматски (прати тему)', ed_day: 'Дан', ed_night: 'Ноћ' },
  ro: { title: 'Încărcare în apropiere', none: 'Adăugați mai întâi integrarea Charging Stations France', loading: 'Registrul național este în curs de citire, durează câteva minute', no_station: 'Nicio stație de încărcare aici', free: 'Liber', busy: 'Ocupat', out: 'Defect', unknown: 'Stare necunoscută', ratio: '{a} / {b} libere', full: 'Complet', until: 'Deschis până la {t}', closed: 'Închis', free_at: 'Liber la {d}', none_free: 'Nimic liber', sub: '{n} stații · {m} puncte libere', free_of: '{a} libere din {b}', connectors: 'Conectori', accessible: 'Accesibil', spaces: 'Locuri: {n}', height: 'Înălțime max.', go: 'Traseu', card: 'card bancar', gratis: 'gratuit', reserved: 'acces rezervat', state_at: 'stare citită {d}', ed_device: 'Loc', ed_stations: 'Stații afișate', ed_only_free: 'Doar cu un punct liber', expand: 'Afișează cardul complet', collapse: 'Înapoi la vederea compactă', ed_title: 'Titlu', ed_animations: 'Animații', ed_illustration_theme: 'Ilustrație', ed_auto: 'Automat (urmează tema)', ed_day: 'Zi', ed_night: 'Noapte' },
  da: { title: 'Opladning i nærheden', none: 'Tilføj først integrationen Charging Stations France', loading: 'Det nationale register læses, det tager nogle minutter', no_station: 'Ingen ladestation her', free: 'Ledig', busy: 'Optaget', out: 'Ude af drift', unknown: 'Ukendt tilstand', ratio: '{a} / {b} ledige', full: 'Fuldt', until: 'Åbent til {t}', closed: 'Lukket', free_at: 'Ledig om {d}', none_free: 'Intet ledigt', sub: '{n} stationer · {m} ledige punkter', free_of: '{a} ledige af {b}', connectors: 'Stik', accessible: 'Tilgængelig', spaces: 'Pladser: {n}', height: 'Maks. højde', go: 'Rute', card: 'betalingskort', gratis: 'gratis', reserved: 'reserveret adgang', state_at: 'tilstand læst {d}', ed_device: 'Sted', ed_stations: 'Viste stationer', ed_only_free: 'Kun med et ledigt punkt', expand: 'Vis hele kortet', collapse: 'Tilbage til den kompakte visning', ed_title: 'Titel', ed_animations: 'Animationer', ed_illustration_theme: 'Illustration', ed_auto: 'Automatisk (følger temaet)', ed_day: 'Dag', ed_night: 'Nat' },
  sv: { title: 'Laddning i närheten', none: 'Lägg först till integrationen Charging Stations France', loading: 'Det nationella registret läses, det tar några minuter', no_station: 'Ingen laddstation här', free: 'Ledig', busy: 'Upptagen', out: 'Ur funktion', unknown: 'Okänt tillstånd', ratio: '{a} / {b} lediga', full: 'Fullt', until: 'Öppet till {t}', closed: 'Stängt', free_at: 'Ledigt på {d}', none_free: 'Inget ledigt', sub: '{n} stationer · {m} lediga punkter', free_of: '{a} lediga av {b}', connectors: 'Kontakter', accessible: 'Tillgänglig', spaces: 'Platser: {n}', height: 'Maxhöjd', go: 'Vägbeskrivning', card: 'bankkort', gratis: 'gratis', reserved: 'reserverat tillträde', state_at: 'tillstånd läst {d}', ed_device: 'Plats', ed_stations: 'Visade stationer', ed_only_free: 'Bara med en ledig punkt', expand: 'Visa hela kortet', collapse: 'Tillbaka till den kompakta vyn', ed_title: 'Titel', ed_animations: 'Animationer', ed_illustration_theme: 'Illustration', ed_auto: 'Automatiskt (följer temat)', ed_day: 'Dag', ed_night: 'Natt' },
  bg: { title: 'Зареждане наблизо', none: 'Първо добавете интеграцията Charging Stations France', loading: 'Националният регистър се чете, отнема няколко минути', no_station: 'Тук няма зарядна станция', free: 'Свободна', busy: 'Заета', out: 'Не работи', unknown: 'Неизвестно състояние', ratio: '{a} / {b} свободни', full: 'Пълно', until: 'Отворено до {t}', closed: 'Затворено', free_at: 'Свободно на {d}', none_free: 'Нищо свободно', sub: '{n} станции · {m} свободни точки', free_of: '{a} свободни от {b}', connectors: 'Конектори', accessible: 'Достъпно', spaces: 'Места: {n}', height: 'Макс. височина', go: 'Маршрут', card: 'банкова карта', gratis: 'безплатно', reserved: 'ограничен достъп', state_at: 'състояние, прочетено {d}', ed_device: 'Място', ed_stations: 'Показани станции', ed_only_free: 'Само със свободна точка', expand: 'Покажи цялата карта', collapse: 'Обратно към компактния изглед', ed_title: 'Заглавие', ed_animations: 'Анимации', ed_illustration_theme: 'Илюстрация', ed_auto: 'Автоматично (според темата)', ed_day: 'Ден', ed_night: 'Нощ' },
  ru: { title: 'Зарядка рядом', none: 'Сначала добавьте интеграцию Charging Stations France', loading: 'Читается национальный реестр, это займёт несколько минут', no_station: 'Здесь нет зарядных станций', free: 'Свободна', busy: 'Занята', out: 'Не работает', unknown: 'Состояние неизвестно', ratio: 'свободно {a} / {b}', full: 'Нет мест', until: 'Открыто до {t}', closed: 'Закрыто', free_at: 'Свободно в {d}', none_free: 'Нет свободных', sub: 'Станций: {n} · свободно точек: {m}', free_of: 'свободно {a} из {b}', connectors: 'Разъёмы', accessible: 'Доступная среда', spaces: 'Мест: {n}', height: 'Макс. высота', go: 'Маршрут', card: 'банковская карта', gratis: 'бесплатно', reserved: 'доступ ограничен', state_at: 'состояние прочитано {d}', ed_device: 'Место', ed_stations: 'Показано станций', ed_only_free: 'Только со свободной точкой', expand: 'Показать полную карточку', collapse: 'Вернуться к компактному виду', ed_title: 'Заголовок', ed_animations: 'Анимации', ed_illustration_theme: 'Иллюстрация', ed_auto: 'Автоматически (по теме)', ed_day: 'День', ed_night: 'Ночь' },
  uk: { title: 'Зарядка поруч', none: 'Спершу додайте інтеграцію Charging Stations France', loading: 'Читається національний реєстр, це триває кілька хвилин', no_station: 'Тут немає зарядних станцій', free: 'Вільна', busy: 'Зайнята', out: 'Не працює', unknown: 'Стан невідомий', ratio: 'вільно {a} / {b}', full: 'Немає місць', until: 'Відчинено до {t}', closed: 'Зачинено', free_at: 'Вільно за {d}', none_free: 'Немає вільних', sub: 'Станцій: {n} · вільних точок: {m}', free_of: 'вільно {a} з {b}', connectors: 'Роз\'єми', accessible: 'Доступність', spaces: 'Місць: {n}', height: 'Макс. висота', go: 'Маршрут', card: 'банківська картка', gratis: 'безкоштовно', reserved: 'обмежений доступ', state_at: 'стан прочитано {d}', ed_device: 'Місце', ed_stations: 'Показано станцій', ed_only_free: 'Лише з вільною точкою', expand: 'Показати повну картку', collapse: 'Повернутися до компактного вигляду', ed_title: 'Заголовок', ed_animations: 'Анімації', ed_illustration_theme: 'Ілюстрація', ed_auto: 'Автоматично (за темою)', ed_day: 'День', ed_night: 'Ніч' },
  hu: { title: 'Töltés a közelben', none: 'Előbb adja hozzá a Charging Stations France integrációt', loading: 'A nemzeti nyilvántartás beolvasása folyik, néhány percig tart', no_station: 'Itt nincs töltőállomás', free: 'Szabad', busy: 'Foglalt', out: 'Nem működik', unknown: 'Ismeretlen állapot', ratio: '{a} / {b} szabad', full: 'Tele', until: 'Nyitva eddig: {t}', closed: 'Zárva', free_at: 'Szabad: {d}', none_free: 'Nincs szabad', sub: '{n} állomás · {m} szabad pont', free_of: '{a} szabad ennyiből: {b}', connectors: 'Csatlakozók', accessible: 'Akadálymentes', spaces: 'Helyek: {n}', height: 'Max. magasság', go: 'Útvonal', card: 'bankkártya', gratis: 'ingyenes', reserved: 'korlátozott hozzáférés', state_at: 'állapot beolvasva {d}', ed_device: 'Hely', ed_stations: 'Megjelenített állomások', ed_only_free: 'Csak szabad ponttal', expand: 'A teljes kártya megjelenítése', collapse: 'Vissza a kompakt nézethez', ed_title: 'Cím', ed_animations: 'Animációk', ed_illustration_theme: 'Illusztráció', ed_auto: 'Automatikus (a témát követi)', ed_day: 'Nappal', ed_night: 'Éjszaka' },
  sk: { title: 'Nabíjanie v okolí', none: 'Najprv pridajte integráciu Charging Stations France', loading: 'Číta sa národný register, trvá to niekoľko minút', no_station: 'Žiadna nabíjacia stanica', free: 'Voľný', busy: 'Obsadený', out: 'Mimo prevádzky', unknown: 'Neznámy stav', ratio: '{a} / {b} voľné', full: 'Plno', until: 'Otvorené do {t}', closed: 'Zatvorené', free_at: 'Voľné na {d}', none_free: 'Nič voľné', sub: 'Stanice: {n} · voľné body: {m}', free_of: '{a} voľné z {b}', connectors: 'Konektory', accessible: 'Bezbariérové', spaces: 'Miesta: {n}', height: 'Max. výška', go: 'Trasa', card: 'platobná karta', gratis: 'zadarmo', reserved: 'vyhradený prístup', state_at: 'stav prečítaný {d}', ed_device: 'Miesto', ed_stations: 'Zobrazené stanice', ed_only_free: 'Len s voľným bodom', expand: 'Zobraziť celú kartu', collapse: 'Späť na kompaktné zobrazenie', ed_title: 'Názov', ed_animations: 'Animácie', ed_illustration_theme: 'Ilustrácia', ed_auto: 'Automaticky (podľa motívu)', ed_day: 'Deň', ed_night: 'Noc' },
  cs: { title: 'Nabíjení v okolí', none: 'Nejprve přidejte integraci Charging Stations France', loading: 'Čte se národní registr, trvá to několik minut', no_station: 'Žádná nabíjecí stanice', free: 'Volný', busy: 'Obsazený', out: 'Mimo provoz', unknown: 'Neznámý stav', ratio: '{a} / {b} volné', full: 'Plno', until: 'Otevřeno do {t}', closed: 'Zavřeno', free_at: 'Volné na {d}', none_free: 'Nic volného', sub: 'Stanice: {n} · volné body: {m}', free_of: '{a} volné z {b}', connectors: 'Konektory', accessible: 'Bezbariérové', spaces: 'Místa: {n}', height: 'Max. výška', go: 'Trasa', card: 'platební karta', gratis: 'zdarma', reserved: 'vyhrazený přístup', state_at: 'stav přečten {d}', ed_device: 'Místo', ed_stations: 'Zobrazené stanice', ed_only_free: 'Jen s volným bodem', expand: 'Zobrazit celou kartu', collapse: 'Zpět na kompaktní zobrazení', ed_title: 'Název', ed_animations: 'Animace', ed_illustration_theme: 'Ilustrace', ed_auto: 'Automaticky (podle motivu)', ed_day: 'Den', ed_night: 'Noc' },
  sl: { title: 'Polnjenje v bližini', none: 'Najprej dodajte integracijo Charging Stations France', loading: 'Bere se nacionalni register, traja nekaj minut', no_station: 'Tu ni polnilne postaje', free: 'Prosto', busy: 'Zasedeno', out: 'Ne deluje', unknown: 'Neznano stanje', ratio: '{a} / {b} prosto', full: 'Polno', until: 'Odprto do {t}', closed: 'Zaprto', free_at: 'Prosto na {d}', none_free: 'Nič prostega', sub: 'Postaje: {n} · prosta mesta: {m}', free_of: '{a} prosto od {b}', connectors: 'Priključki', accessible: 'Dostopno', spaces: 'Mesta: {n}', height: 'Največja višina', go: 'Pot', card: 'bančna kartica', gratis: 'brezplačno', reserved: 'omejen dostop', state_at: 'stanje prebrano {d}', ed_device: 'Kraj', ed_stations: 'Prikazane postaje', ed_only_free: 'Samo s prostim mestom', expand: 'Prikaži celotno kartico', collapse: 'Nazaj na strnjen pogled', ed_title: 'Naslov', ed_animations: 'Animacije', ed_illustration_theme: 'Ilustracija', ed_auto: 'Samodejno (po temi)', ed_day: 'Dan', ed_night: 'Noč' },
  lv: { title: 'Uzlāde tuvumā', none: 'Vispirms pievienojiet integrāciju Charging Stations France', loading: 'Tiek nolasīts valsts reģistrs, tas aizņem dažas minūtes', no_station: 'Šeit nav uzlādes staciju', free: 'Brīvs', busy: 'Aizņemts', out: 'Nedarbojas', unknown: 'Stāvoklis nezināms', ratio: '{a} / {b} brīvi', full: 'Pilns', until: 'Atvērts līdz {t}', closed: 'Slēgts', free_at: 'Brīvs {d} attālumā', none_free: 'Nekā brīva', sub: 'Stacijas: {n} · brīvi punkti: {m}', free_of: '{a} brīvi no {b}', connectors: 'Savienotāji', accessible: 'Pieejams', spaces: 'Vietas: {n}', height: 'Maks. augstums', go: 'Maršruts', card: 'bankas karte', gratis: 'bez maksas', reserved: 'ierobežota piekļuve', state_at: 'stāvoklis nolasīts {d}', ed_device: 'Vieta', ed_stations: 'Rādītās stacijas', ed_only_free: 'Tikai ar brīvu punktu', expand: 'Rādīt pilnu karti', collapse: 'Atpakaļ uz kompakto skatu', ed_title: 'Virsraksts', ed_animations: 'Animācijas', ed_illustration_theme: 'Ilustrācija', ed_auto: 'Automātiski (pēc tēmas)', ed_day: 'Diena', ed_night: 'Nakts' },
  el: { title: 'Φόρτιση κοντά', none: 'Προσθέστε πρώτα την ενσωμάτωση Charging Stations France', loading: 'Διαβάζεται το εθνικό μητρώο, διαρκεί λίγα λεπτά', no_station: 'Κανένας σταθμός φόρτισης εδώ', free: 'Ελεύθερο', busy: 'Σε χρήση', out: 'Εκτός λειτουργίας', unknown: 'Άγνωστη κατάσταση', ratio: '{a} / {b} ελεύθερα', full: 'Πλήρες', until: 'Ανοιχτό έως {t}', closed: 'Κλειστό', free_at: 'Ελεύθερο στα {d}', none_free: 'Τίποτα ελεύθερο', sub: '{n} σταθμοί · {m} ελεύθερα σημεία', free_of: '{a} ελεύθερα από {b}', connectors: 'Βύσματα', accessible: 'Προσβάσιμο', spaces: 'Θέσεις: {n}', height: 'Μέγ. ύψος', go: 'Οδηγίες', card: 'τραπεζική κάρτα', gratis: 'δωρεάν', reserved: 'περιορισμένη πρόσβαση', state_at: 'κατάσταση {d}', ed_device: 'Τόπος', ed_stations: 'Σταθμοί που εμφανίζονται', ed_only_free: 'Μόνο με ελεύθερο σημείο', expand: 'Εμφάνιση πλήρους κάρτας', collapse: 'Επιστροφή στη συμπαγή προβολή', ed_title: 'Τίτλος', ed_animations: 'Κινούμενα σχέδια', ed_illustration_theme: 'Εικονογράφηση', ed_auto: 'Αυτόματα (σύμφωνα με το θέμα)', ed_day: 'Ημέρα', ed_night: 'Νύχτα' },
  'sr-Latn': { title: 'Punjenje u blizini', none: 'Prvo dodajte integraciju za stanice za punjenje', loading: 'Čita se nacionalni registar, traje nekoliko minuta', no_station: 'Ovde nema stanice za punjenje', free: 'Slobodno', busy: 'Zauzeto', out: 'Ne radi', unknown: 'Stanje nepoznato', ratio: '{a} / {b} slobodno', full: 'Puno', until: 'Otvoreno do {t}', closed: 'Zatvoreno', free_at: 'Slobodno na {d}', none_free: 'Ništa slobodno', sub: 'Stanica: {n} · slobodnih mesta: {m}', free_of: '{a} slobodno od {b}', connectors: 'Priključci', accessible: 'Pristupačno', spaces: 'Mesta: {n}', height: 'Najveća visina', go: 'Putanja', card: 'bankovna kartica', gratis: 'besplatno', reserved: 'rezervisan pristup', state_at: 'stanje pročitano {d}', ed_device: 'Mesto', ed_stations: 'Prikazane stanice', ed_only_free: 'Samo sa slobodnim mestom', expand: 'Prikaži celu karticu', collapse: 'Nazad na sažeti prikaz', ed_title: 'Naslov', ed_animations: 'Animacije', ed_illustration_theme: 'Ilustracija', ed_auto: 'Automatski (prati temu)', ed_day: 'Dan', ed_night: 'Noć' },
  'pt-BR': { title: 'Carregar por perto', none: 'Adicione primeiro a integração Charging Stations France', loading: 'O registo nacional está a ser lido, demora alguns minutos', no_station: 'Não há postos de carregamento aqui', free: 'Livre', busy: 'Ocupado', out: 'Avariado', unknown: 'Estado desconhecido', ratio: '{a} / {b} livres', full: 'Completo', until: 'Aberto até às {t}', closed: 'Fechado', free_at: 'Livre a {d}', none_free: 'Nada livre', sub: '{n} postos · {m} pontos livres', free_of: '{a} livres de {b}', connectors: 'Conectores', accessible: 'Acessível', spaces: 'Lugares: {n}', height: 'Altura máx.', go: 'Direções', card: 'cartão bancário', gratis: 'gratuito', reserved: 'acesso reservado', state_at: 'estado lido {d}', ed_device: 'Local', ed_stations: 'Postos mostrados', ed_only_free: 'Só com um ponto livre', expand: 'Mostrar o cartão completo', collapse: 'Voltar à vista compacta', ed_title: 'Título', ed_animations: 'Animações', ed_illustration_theme: 'Ilustração', ed_auto: 'Automática (segue o tema)', ed_day: 'Dia', ed_night: 'Noite' },
};
const DOMAIN = 'charging_stations_france';
const BADGE = 'ev-station';
const LANGUAGES = Object.keys(STRINGS);

function cardLanguage(hass) {
  const language = hass?.locale?.language || hass?.language || 'en';
  const base = language.split('-')[0];
  return STRINGS[language] ? language : LANGUAGES.includes(base) ? base : 'en';
}

function tr(hass, key, vars = {}) {
  const text = STRINGS[cardLanguage(hass)][key] ?? STRINGS.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? '');
}

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

const icon = (name) => `<ha-icon icon="mdi:${name}"></ha-icon>`;

// ── Numbers and dates ────────────────────────────────────────────────────────
// Bare "pt" is Brazilian for Intl, European Portuguese for Home Assistant.
const locale = (hass) => (cardLanguage(hass) === 'pt' ? 'pt-PT' : cardLanguage(hass));

function fmt(hass, value, digits = 0) {
  return new Intl.NumberFormat(locale(hass), { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
}


/** "in 9 days", "yesterday", "2 hours ago". */
function ago(hass, ms) {
  const seconds = Math.round((ms - Date.now()) / 1000);
  const [unit, size] = [['day', 86400], ['hour', 3600], ['minute', 60]].find(([, s]) => Math.abs(seconds) >= s) || ['minute', 60];
  return new Intl.RelativeTimeFormat(locale(hass), { numeric: 'auto' }).format(Math.round(seconds / size), unit);
}

const known = (state) => Boolean(state) && !['unknown', 'unavailable'].includes(state.state);
const numeric = (state) => (known(state) && Number.isFinite(Number(state.state)) ? Number(state.state) : null);

// ── Pieces ───────────────────────────────────────────────────────────────────
const pill = (text, level = 'ok') => `<span class="pl ${level}"><i></i><span>${esc(text)}</span></span>`;
const disc = (name, level = 'na', dot = false) => `<span class="ci ${level}">${icon(name)}${dot ? '<b></b>' : ''}</span>`;
const act = (name, arg = '') => `data-act="${name}" data-arg="${esc(arg)}" data-k="${esc(`${name}-${arg}`)}"`;


// ── What the integration knows ───────────────────────────────────────────────
const DEFAULTS = { illustration_theme: 'auto', animations: true, stations: 5, only_free: false };
const editorFields = () => [
  { name: 'device', selector: { device: { integration: DOMAIN } } },
  { name: 'stations', selector: { number: { min: 1, max: 20, mode: 'box' } } },
  { name: 'only_free', selector: { boolean: {} } },
];
// The connectors, the one a driver looks for first: name and pictogram.
const PLUGS = [['ccs', 'CCS', 'ev-plug-ccs2'], ['chademo', 'CHAdeMO', 'ev-plug-chademo'], ['type_2', 'Type 2', 'ev-plug-type2'], ['ef', 'Type E/F', 'power-socket-fr'], ['other', '—', 'ev-plug-type1']];
const LEVELS = { free: 'ok', busy: 'in', out: 'al', unknown: 'na' };
const mainPlug = (point) => PLUGS.find(([key]) => (point.connectors || []).includes(key)) || PLUGS.at(-1);
const power = (hass, value) => (value ? `${fmt(hass, value, value % 1 ? 1 : 0)} kW` : '');
const away = (hass, km) => (km < 1 ? `${fmt(hass, Math.round(km * 100) * 10)} m` : `${fmt(hass, km, 1)} km`);

function cardModel(hass, config) {
  const places = {};
  for (const e of Object.values(hass.entities || {})) if (e.platform === DOMAIN && e.translation_key && e.device_id) (places[e.device_id] ??= {})[e.translation_key] = e.entity_id;
  const own = places[config.device] || (config.device ? {} : Object.values(places)[0]) || {};
  const points = hass.states?.[own.free_points];
  const a = points?.attributes || {};
  const all = a.stations || [];
  const free = all.filter((s) => s.free && s.open !== false);
  const states = all.flatMap((s) => s.points.map((p) => p.status));
  const shown = (config.only_free ? free : all).slice(0, Math.max(1, Number(config.stations) || DEFAULTS.stations));
  const read = states.some((s) => s !== 'unknown');
  return {
    ids: Object.values(own),
    empty: !own.free_points,
    ready: points?.state !== 'unavailable' && a.ready === true,
    all,
    shown,
    free,
    read: a.states_read,
    level: free.length ? 'ok' : read ? 'wa' : 'na',
    flags: free.length ? ['free'] : read && !states.includes('free') ? ['full'] : [],
    status: free.length ? tr(hass, 'free_at', { d: away(hass, free[0].distance) }) : read ? tr(hass, 'none_free') : tr(hass, 'unknown'),
    // The sensors count every station, the list holds the nearest ones.
    sub: all.length ? tr(hass, 'sub', { n: numeric(hass.states?.[own.stations]) ?? all.length, m: numeric(points) ?? 0 }) : '',
  };
}

/** The points of a station by connector and power: how many, how many free. */
function groups(station) {
  const found = new Map();
  for (const point of station.points) {
    const plug = mainPlug(point);
    const key = `${plug[0]}-${point.power}`;
    if (!found.has(key)) found.set(key, { plug, power: point.power, points: [] });
    found.get(key).points.push(point.status);
  }
  return [...found.values()].sort((x, y) => (y.power || 0) - (x.power || 0));
}

function groupTile(hass, g) {
  const n = (status) => g.points.filter((s) => s === status).length;
  const total = g.points.length;
  const text = n('out') === total ? tr(hass, 'out') : n('unknown') === total ? tr(hass, 'unknown') : tr(hass, 'ratio', { a: n('free'), b: total });
  return `<div class="tl plug ${n('free') ? 'ok tlo' : 'na'}"><span class="row" style="gap:5px">${icon(g.plug[2])}<span class="nm">${esc(g.plug[1])}</span></span><span class="sm">${esc(power(hass, g.power) || '—')}</span><span class="nm ctx">${esc(text)}</span></div>`;
}

const hours = (hass, s) => (s.always_open ? ['24 h / 24', 'ok'] : s.open === false ? [tr(hass, 'closed'), 'al'] : s.closes ? [tr(hass, 'until', { t: s.closes }), 'ok'] : ['', 'na']);

function stationRow(hass, m, s, ui) {
  const open = ui.open === s.id;
  const total = s.points.length;
  const full = !s.free && s.points.some((p) => p.status === 'busy');
  const [text, level] = open && s.points.some((p) => p.status !== 'unknown') ? [tr(hass, 'free_of', { a: s.free, b: total }), s.free ? 'ok' : 'wa'] : full ? [tr(hass, 'full'), 'wa'] : hours(hass, s);
  const pay = [s.gratis ? tr(hass, 'gratis') : s.price, s.card && tr(hass, 'card'), s.reserved && tr(hass, 'reserved')].filter(Boolean).join(' · ');
  return `<section><button class="hd2" ${act('open', s.id)} aria-expanded="${open}">${disc('ev-station')}<span class="col gr"><span class="row sb"><span class="nm big">${esc(s.name)}</span><span class="sm ctx ${level}">${esc(text)}</span></span><span class="sm">${esc([s.operator, away(hass, s.distance)].filter(Boolean).join(' · '))}</span></span><span class="chev">${icon(open ? 'chevron-down' : 'chevron-right')}</span></button>
    ${open ? plan(hass, m, s) : `<div class="g3">${groups(s).map((g) => groupTile(hass, g)).join('')}</div>`}${pay ? `<span class="sm row" style="gap:6px;--mdc-icon-size:16px">${icon('credit-card-outline')}<span>${esc(pay)}</span></span>` : ''}</section>`;
}

const CARS = ['#e2574c', '#dfe5ea', '#4b86c6', '#f0b445'];
const BAY = { free: '#37b24d', busy: '#2b8ae0', out: '#db4437', unknown: '#8d9399' };

/** The station from above: a bay per point, with a car in the busy ones. */
function plan(hass, m, s) {
  const each = 7;
  const sorted = [...s.points].sort((a, b) => (b.power || 0) - (a.power || 0));
  const rows = Math.ceil(sorted.length / each);
  const bays = sorted
    .map((p, i) => {
      const color = BAY[p.status] || BAY.unknown;
      const label = tr(hass, p.status in LEVELS ? p.status : 'unknown');
      let inside = '';
      if (p.status === 'busy') inside = `<path d="M30 18V42" stroke="#37424c" stroke-width="2.5"/><g transform="translate(30 80)"><rect x="-17" y="-38" width="34" height="76" rx="11" fill="${CARS[i % 4]}"/><path d="M-13-18Q0-25 13-18L11-8H-11Z" fill="#23303b"/><path d="M-11 16H11L13 26Q0 31-13 26Z" fill="#23303b"/><rect x="-11" y="-6" width="22" height="20" rx="3" fill="#fff" fill-opacity=".25"/></g>`;
      if (p.status === 'out') inside = `<path d="M18 68L42 92M42 68L18 92" stroke="${color}" stroke-width="5" stroke-linecap="round"/>`;
      if (p.status === 'free') inside = '<path d="M17 81L26 90L44 70" stroke="#37b24d" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
      if (!inside) inside = '<text x="30" y="88" font-size="24" font-weight="700" fill="var(--mu)" text-anchor="middle">?</text>';
      return `<g transform="translate(${8 + (i % each) * 67} ${Math.floor(i / each) * 168})"><title>${esc(`${mainPlug(p)[1]} ${power(hass, p.power)} · ${label}`)}</title><rect y="24" width="60" height="112" rx="6" fill="${color}" fill-opacity=".13"/><path d="M0 136V24M60 136V24" stroke="var(--mu)" stroke-width="2"/><rect x="20" y="4" width="20" height="14" rx="3" fill="${color}"/>${inside}<text x="30" y="153" font-size="12" font-weight="500" fill="var(--tx)" text-anchor="middle">${esc(power(hass, p.power))}</text></g>`;
    })
    .join('');
  const seen = ['free', 'busy', 'out', 'unknown'].filter((status) => s.points.some((p) => p.status === status));
  const fact = (name, value) => (value ? `<div class="tl col"><span class="sm">${esc(name)}</span><span class="nm">${esc(value)}</span></div>` : '');
  const facts = [
    fact(tr(hass, 'connectors'), PLUGS.filter(([key]) => s.points.some((p) => (p.connectors || []).includes(key))).map((p) => p[1]).join(', ')),
    fact(tr(hass, 'accessible'), s.accessible && tr(hass, 'spaces', { n: s.accessible })),
    fact(tr(hass, 'height'), s.max_height && `${fmt(hass, s.max_height, 2)} m`),
  ].filter(Boolean);
  return `<div class="tl" style="padding:10px 6px"><svg class="plan" viewBox="0 0 478 ${rows * 168 - 8}" role="img" aria-label="${esc(tr(hass, 'free_of', { a: s.free, b: s.points.length }))}">${bays}</svg></div>
    <div class="row wrap sm" style="gap:4px 14px">${seen.map((status) => `<span class="row ${LEVELS[status]}" style="gap:5px"><i class="dt"></i>${esc(tr(hass, status))}</span>`).join('')}<span class="gr"></span>${m.read ? `<span>${esc(tr(hass, 'state_at', { d: ago(hass, Date.parse(m.read)) }))}</span>` : ''}</div>
    <div class="g3">${facts.join('')}</div>
    <div class="row wrap"><span class="sm gr">${esc(s.address)}</span><a class="bt ok" href="https://www.openstreetmap.org/directions?to=${Number(s.latitude)},${Number(s.longitude)}" target="_blank" rel="noreferrer">${icon('navigation')}${esc(tr(hass, 'go'))}</a></div>`;
}

function cardBody(hass, m, _config, ui) {
  if (!m.ready || !m.shown.length) return `<div class="bod"><div class="hint">${esc(tr(hass, !m.ready ? 'loading' : m.all.length ? 'none_free' : 'no_station'))}</div></div>`;
  return `<div class="list">${m.shown.map((s) => stationRow(hass, m, s, ui)).join('')}</div>`;
}

function miniBody(hass, m) {
  const s = m.free[0] || m.all[0];
  if (!s) return '';
  const best = groups(s).find((g) => g.points.includes('free')) || groups(s)[0];
  const free = best.points.filter((p) => p === 'free').length;
  return `<div class="mi"><span class="nm gr">${esc(s.name)}</span><span class="sm">${esc([best.plug[1], power(hass, best.power)].join(' '))}</span>${free ? pill(tr(hass, 'ratio', { a: free, b: best.points.length }), 'ok') : pill(tr(hass, best.points.includes('busy') ? 'full' : 'unknown'), best.points.includes('busy') ? 'wa' : 'na')}</div>`;
}

function cardAct() {}

const MORE_STYLES = `
  .list > section { padding: 12px; display: flex; flex-direction: column; gap: 8px; } .list > section + section { border-top: 1px solid var(--dv); }
  .hd2 { all: unset; display: flex; align-items: center; gap: 10px; cursor: pointer; border-radius: 10px; } .big { font-size: 16px; line-height: 20px; }
  .plug { display: flex; flex-direction: column; gap: 2px; --mdc-icon-size: 18px; } .plug .nm { font-size: 13px; } .plug > .nm { font-size: 16px; line-height: 20px; }
  .plan { display: block; width: 100%; }
  .scene .glow { animation: glow 2s ease-in-out infinite; } @keyframes glow { 50% { opacity: .55; } }
  .scene .current { animation: current 1s linear infinite; } @keyframes current { to { stroke-dashoffset: -10; } }
  .scene .spin { animation: spin 4s linear infinite; } @keyframes spin { to { transform: rotate(120deg); } }
`;

// ── Illustration ─────────────────────────────────────────────────────────────
// The city car, seen from the side, its nose to the right: a paint and a path each, from back to front, in a frame of its
// own (x 53 to 490, wheels on y = 288). No gradient, no clip and no id: several pictures share a page safely.
const CS_CITY_CAR = [
  ['#0c1726', 'M138 84L139 84 156 114Q217 111 269 113C304 114 313 126 369 158L374 159 376 161Q413 165 447 173Q468 177 476 190L485 202 488 213 487 218Q491 228 485 244L487 251 490 256 490 258 467 263 454 261C449 277 434 288 415 288Q392 288 382 273L369 269 366 265 338 265 333 266 185 265 162 265 159 270 146 274Q134 288 115 288C95 288 81 276 76 255L69 254Q56 246 54 239L52.5 213 62 206 63 187 61 186 63 181 72 170 82 156 94 147 99 147 114 132 127 123 108 125Q102 121 132 117L154 114Z'],
  ['#34ab4b', 'M295 117 288.6 115.2 282.6 114.1 276.1 113.4 261.5 112.7 246.3 112.4 222.8 112.2 198.4 112.5 181.7 112.9 156 114 153.7 110 151.9 110 154 114 132 117Z'],
  ['#2aa349', 'M305.4 121.1 299.9 118.7 294.3 116.8 291.5 116 139.3 116 124.2 118.1 115.2 119.9 109.5 121.6 108.3 122.1 107.3 123 309.4 123Z'],
  ['#209a47', 'M320.3 129 307.3 122 108.6 122 107.5 122.7 107.1 123.3 107 123.9 107.3 124.4 108 125 127 123 118.3 129Z'],
  ['#169245', 'M330.4 135 318.6 128 119.8 128 114 132 111 135Z'],
  ['#159444', 'M340.3 141 328.7 134 112 134 105 141Z'],
  ['#199a43', 'M350.2 147 338.6 140 106 140 99 147Z'],
  ['#1c9f43', 'M360.4 153 348.5 146 100 146 99 147 94 147 86 153Z'],
  ['#1fa542', 'M369 158 358.6 152 87.3 152 82 156 79.9 159 374 159Z'],
  ['#2baf45', 'M406.1 165 386.5 162.2 376 161 374 159 369 158 80.6 158 75.6 165Z'],
  ['#41be4b', 'M438.1 171 417.3 166.9 399.5 164 76.3 164 71.2 171Z'],
  ['#55cd51', 'M457.9 176 452.7 174.3 449.9 173.6 433.5 170 72 170 66.3 177 460.3 177Z'],
  ['#3fc24b', 'M470 183 466.8 180.5 462.6 178.1 457.9 176 67.1 176 63 181 62.2 183Z'],
  ['#28b745', 'M475.3 189 472 184.8 468.8 182 62.6 182 61 186 63 187 62.9 189Z'],
  ['#18ad41', 'M479.8 195 474.6 188 62.9 188 62.6 195Z'],
  ['#16a841', 'M479 194 62.6 194 62.3 201 484.2 201Z'],
  ['#14a340', 'M485 202 483.5 200 62.3 200 62 206 60.6 207 486.4 207Z'],
  ['#139e40', 'M486.1 206 62 206 52.9 212.7 52.9 213 488 213Z'],
  ['#119940', 'M487 218 488 213 487.7 212 53.9 212 52.9 212.7 53.1 219 487.4 219Z'],
  ['#0f9440', 'M53.2 225 488.5 225 487.9 221 487 218 53 218Z'],
  ['#0e8f3f', 'M53.5 231 488.3 231 488.6 225.9 488.4 224 53.2 224Z'],
  ['#0c8a3f', 'M53.9 237 487.2 237 488 233.3 488.4 230 53.5 230Z'],
  ['#0a853f', 'M54 239 54.8 241 56 243 485.4 243 487.5 236 53.8 236Z'],
  ['#09803f', 'M55.4 242 57.7 245.2 61.8 249 486.4 249 485 244 485.7 242Z'],
  ['#077b3e', 'M60.6 248 65.5 251.7 69 254 76 255 162.1 255 193 253 304.3 255 489.4 255 487 251 486.1 248Z'],
  ['#05763e', 'M76 255 77.6 260.5 177.6 254 69 254ZM360 256 485.9 258.9 490 258 490 256 488.8 254 248.7 254Z'],
  ['#112334', 'M155 117 159 117 157.2 113.9 156 114 139 84 138 84 154 114 153.4 114.1Z'],
  ['#112134', 'M117.5 124 127 123 125.6 124 126 124 102 144 99 147 98.4 147 90 154 116 156 151 126 292 130 297 131.2 303.3 133.5 315.5 139.2 330.8 147.7 342.7 154.7 356 163 369 162 318 130 314.9 128.2 308.5 125 302.2 122.4 299 121.2 292.5 119.4 286.1 118.1 282.8 117.6 276.3 117.1 241.6 116.2 212.6 115.9 185.9 116.3 161.7 117.3 139.7 118.9 120.2 121.2 107.1 123.3 107 123.9 107.1 124Z'],
  ['#a2e779', 'M124.7 119.4 135 118.3 145.7 117.3 168.1 115.8 191.9 114.8 204.3 114.5 230.3 114.3 257.7 114.6 275.9 115.1 279.7 115.3 287.1 116.1 290.7 116.8 297.5 118.5 300.7 119.5 303.9 120.7 307 122.1 310 123.5 312.9 125.1 315.7 126.9 318.5 128.9 370.5 160.9 371.5 159.1 370 158.2 369 158 357.7 151.4 323.7 131 317.2 127.2 311.1 123.9 305.4 121.1 299.9 118.7 294.3 116.8 288.6 115.2 282.6 114.1 276.1 113.4 269 113 257.8 112.6 243.9 112.4 217.1 112.3 204.3 112.5 179.7 113.3 156.5 114.5 141.4 115.7 127.9 117.6 120.8 118.7 115.2 119.9 110.3 121.3Z'],
  ['#24434c', 'M98 148L124 126 146 124 117 149Z'],
  ['#1c3149', 'M124 159L126 153 148 128Q152 123 161 123L266 122Q289 122 306 132L355 164 331 166Z'],
  ['#0c1828', 'M331 167 355.1 165 355.5 164.8 355.9 164.5 356 164 355.9 163.5 355.5 163.2 306.5 131.2 301.5 128.5 296.1 126.2 290.6 124.3 287.7 123.5 281.9 122.3 278.8 121.8 275.7 121.5 269.3 121.1 266 121 161 122 157.3 122.2 154.9 122.7 152.9 123.3 151 124.2 149.4 125.3 147.9 126.6 125.2 152.3 123.1 158.7 123 159.1 123.2 159.6 123.5 159.9 124 160ZM126.9 153.5 149.3 128 151.2 126.4 152.8 125.5 154.5 124.9 156.5 124.4 158.6 124.1 161 124 269.2 123.1 275.5 123.5 278.5 123.8 284.4 124.8 287.3 125.5 292.8 127.1 295.4 128 300.6 130.2 305.5 132.9 352 163.2 331 165 125.4 158Z'],
  ['#172238', 'M126 157L148 130 150 158ZM212 123H240L247 162H218Z'],
  ['#668291', 'M159 157L178 134H193L177 158ZM264 160L284 132 296 135 276 161Z', 0.43],
  ['#91d587', 'M333 165.5 120 158.5 120 159.5 333 166.5Z'],
  ['#a3e672', 'M79 171Q147 168 160 178L182 194Q186 186 203 188L365 195Q421 174 468 203Q452 183 422 181L327 176 115 170Z', 0.5],
  ['#cdf5ac', 'M93.9 171.8 105.1 172.1 119.8 172.8 124.2 173.2 132 174.1 138.8 175.3 141.8 176 142.2 174 135.9 172.7 132.3 172.1 124.4 171.2 115.3 170.5 99.7 169.9 87.9 169.8 75 170 75 172ZM397.3 180.3 414.1 181.7 421.4 182.5 428.1 183.5 434.1 184.5 439.4 185.7 444 186.9 447.8 188.2 451 189.7 453.5 191.1 455.3 192.8 456.7 191.2 454.6 189.5 452 187.9 448.5 186.4 444.5 185 439.8 183.7 434.4 182.6 428.4 181.5 421.7 180.6 414.3 179.7 406.2 179 388 177.8 367 177 367 179 377.8 179.3Z'],
  ['#108643', 'M160 253 161 221 148 202 140.8 198.5 133.8 195.7 127 193.6 120.3 192.2 113.9 191.5 107.6 191.5 101.5 192.2 95.6 193.7 89.9 195.8 84.3 198.6 79 202.2 73.8 206.4 68.8 211.4 64 217 64 250.7 67.4 253ZM468 255 468 226 450 203 442.9 199.2 436 196.2 429.2 194 422.6 192.5 416.1 191.7 409.7 191.7 403.5 192.5 397.4 194 391.5 196.3 385.7 199.3 380.1 203.1 374.6 207.7 369.2 212.9 364 219 364 255Z'],
  ['#115335', 'M120.7 159 119.6 162.2 118.7 165.2 118 168.3 117.4 171.4 117.1 174.4 117 177.5 117.1 180.5 117.4 183.5 117.8 186.4 118.5 189.4 119.4 192.3 120.4 195.2 121.6 194.8 120.5 191.9 119.7 189.1 119.1 186.2 118.6 183.3 118.3 180.4 118.3 177.5 118.4 174.5 118.7 171.6 119.2 168.6 119.9 165.6 120.8 162.5 121.8 159.5 123.1 156.4 124.6 153.3 123.4 152.7 122 155.9ZM235.9 179.7 237.1 190 237.5 195.5 238.1 207.3 238.2 213.6 238.2 227 238 234.1 237.4 249 238.6 249 239.3 234.1 239.5 227 239.5 213.6 239.1 201.2 238.3 189.9 237.8 184.5 236.4 174.7 235.6 170.1 224.6 120.9 223.4 121.1 234.3 170.4ZM362.2 177.4 363.4 182.3 364.2 187.8 364.6 194 364.6 200.9 364.3 208.4 363.5 216.6 362.3 225.4 360.7 234.9 358.8 245.1 356.4 255.9 357.6 256.1 360 245.3 362 235.1 363.5 225.6 364.7 216.7 365.5 208.5 365.9 200.9 365.9 194 365.5 187.7 364.6 182.1 363.4 177.1 361.8 172.7 359.7 168.9 357.3 165.9 354.4 163.5 353.6 164.5 356.4 166.8 358.7 169.7 360.6 173.2Z'],
  ['#1c2a39', 'M164 255L197 245 335 248 360 254 367 264H161Z'],
  ['#455166', 'M174 255L196 249 336 252 352 256Z'],
  ['#1d2735', 'M469 245 467.6 233 463.7 221.6 457.2 211.3 448.7 202.8 438.4 196.3 427 192.4 415 191 403 192.4 391.6 196.3 381.3 202.8 372.8 211.3 366.3 221.6 362.4 233 361 245 361 264 452.9 264 454 261 467 263 469 262.6ZM160.8 267 162 265 169 265 169 245 168.2 232.9 164.7 221.3 158.8 210.8 150.6 201.8 140.7 194.9 129.5 190.4 117.5 188.5 105.4 189.3 93.8 192.8 83.3 198.7 74.3 206.9 67.4 216.8 62.9 228 61 240 61 248.3 63.9 250.6 69 254 76 255 77.2 259.4 78.7 263.4 80.3 267Z'],
  ['#0d1523', 'M464 248 462.8 237.1 459.1 226.7 453.3 217.4 445.6 209.7 436.3 203.9 425.9 200.2 415 199 404.1 200.2 393.7 203.9 384.4 209.7 376.7 217.4 370.9 226.7 367.2 237.1 366 248 366 264 452.9 264 454 261 464 262.5ZM159 270 162 265 164 265 164 248 162.8 237.1 159.1 226.7 153.3 217.4 145.6 209.7 136.3 203.9 125.9 200.2 115 199 104.1 200.2 93.7 203.9 84.4 209.7 76.7 217.4 70.9 226.7 67.2 237.1 66 248 66 252.1 69 254 76 255 77.2 259.4 78.7 263.4 80.4 267.2 82 270Z'],
  ['#75ce6d', 'M376.5 207.8 381 203.7 385.9 200.2 391.2 197.4 397 195.2 403.2 193.7 409.8 192.9 416.9 192.7 424.5 193.2 432.5 194.4 440.9 196.2 449.8 198.7 450.2 197.3 441.3 194.8 432.8 192.9 424.7 191.7 417 191.2 409.8 191.4 402.9 192.2 396.5 193.8 390.6 196 385.1 198.9 380 202.6 375.4 206.8 371.3 211.8 367.6 217.4 364.3 223.7 365.7 224.3 368.9 218.1 372.5 212.7ZM165.2 224.6 163.4 219.6 161.1 215 158.5 210.8 155.4 207 152 203.7 148.2 200.8 143.9 198.3 139.3 196.2 134.3 194.6 128.9 193.4 123.1 192.6 117 192.3 117 193.7 123 194.1 128.7 194.9 133.9 196 138.8 197.6 143.2 199.6 147.3 202 151 204.8 154.3 208 157.3 211.7 159.8 215.7 162 220.2 163.8 225.1 165.2 230.4 166.3 236.1 167.7 235.9 166.7 230.1Z'],
  ['#151d2b', 'M73 187 86 165 104 147 94 147 90 150 77 163 72 170 63 181 61 186 63 187 63 187.8Z'],
  ['#152234', 'M458 181Q476 187 482 201L467 198Z'],
  ['#122230', 'M475 243 485.2 244.8 485 244 487.1 237.4 488 233.3 488.5 229.5 488.5 224.2 487.9 221 487 218 487.2 217 475 217Z'],
  ['#f3faff', 'M483 225 483 233 485 233 485 224 484.9 223.5 484.5 223.1 484 223 478 223 477.5 223.1 477.1 223.5 477 224 477 241 479 241 479 225Z'],
  ['#364451', 'M478.3 260.5 490 258 490 256 487 251 472 251 464 260Z'],
  ['#0b6335', 'M241 182Q255 175 271 183L267 187H246Z'],
  ['#71cd6e', 'M265.8 183.3 266.3 182.8 266.5 182 266.3 181.2 265.8 180.7 265 180.5 247 180.5 246.2 180.7 245.7 181.2 245.5 182 245.7 182.8 246.2 183.3 247 183.5 265 183.5Z'],
  ['#102130', 'M316 167L326 158Q317 145 330 147Q344 149 345 160L361 164 359 169 334 166Z'],
  ['#bcc8ce', 'M323 154Q326 143 341 155Z'],
  ['#ef3a32', 'M63 183L69 175 76 175 71 183ZM75 169L93 150H99L81 169Z'],
  ['#fff5cf', 'M462 184L476 191 481 198 470 195Z'],
  ['#121c2c', 'M75 248a40 40 0 1 0 80 0a40 40 0 1 0 -80 0ZM375 248a40 40 0 1 0 80 0a40 40 0 1 0 -80 0Z'],
  ['#354153', 'M84 248a31 31 0 1 0 62 0a31 31 0 1 0 -62 0ZM384 248a31 31 0 1 0 62 0a31 31 0 1 0 -62 0Z'],
  ['#bcc8ce', 'M85 248a30 30 0 1 0 60 0a30 30 0 1 0 -60 0ZM385 248a30 30 0 1 0 60 0a30 30 0 1 0 -60 0Z'],
  ['#101825', 'M87 248a28 28 0 1 0 56 0a28 28 0 1 0 -56 0ZM387 248a28 28 0 1 0 56 0a28 28 0 1 0 -56 0Z'],
  ['#bcc8ce', 'M114 219 116 219 117 230 113 230ZM125.2 220.8 127 221.6 123.7 232.1 120 230.6ZM134.8 226.8 136.2 228.2 129.1 236.7 126.3 233.9ZM141.4 236 142.2 237.8 132.4 243 130.9 239.3ZM144 247 144 249 133 250 133 246ZM142.2 258.2 141.4 260 130.9 256.7 132.4 253ZM136.2 267.8 134.8 269.2 126.3 262.1 129.1 259.3ZM127 274.4 125.2 275.2 120 265.4 123.7 263.9ZM116 277 114 277 113 266 117 266ZM104.8 275.2 103 274.4 106.3 263.9 110 265.4ZM95.2 269.2 93.8 267.8 100.9 259.3 103.7 262.1ZM88.6 260 87.8 258.2 97.6 253 99.1 256.7ZM86 249 86 247 97 246 97 250ZM87.8 237.8 88.6 236 99.1 239.3 97.6 243ZM93.8 228.2 95.2 226.8 103.7 233.9 100.9 236.7ZM103 221.6 104.8 220.8 110 230.6 106.3 232.1ZM414 219 416 219 417 230 413 230ZM425.2 220.8 427 221.6 423.7 232.1 420 230.6ZM434.8 226.8 436.2 228.2 429.1 236.7 426.3 233.9ZM441.4 236 442.2 237.8 432.4 243 430.9 239.3ZM444 247 444 249 433 250 433 246ZM442.2 258.2 441.4 260 430.9 256.7 432.4 253ZM436.2 267.8 434.8 269.2 426.3 262.1 429.1 259.3ZM427 274.4 425.2 275.2 420 265.4 423.7 263.9ZM416 277 414 277 413 266 417 266ZM404.8 275.2 403 274.4 406.3 263.9 410 265.4ZM395.2 269.2 393.8 267.8 400.9 259.3 403.7 262.1ZM388.6 260 387.8 258.2 397.6 253 399.1 256.7ZM386 249 386 247 397 246 397 250ZM387.8 237.8 388.6 236 399.1 239.3 397.6 243ZM393.8 228.2 395.2 226.8 403.7 233.9 400.9 236.7ZM403 221.6 404.8 220.8 410 230.6 406.3 232.1Z'],
  ['#404e5b', 'M95.5 248a19.5 19.5 0 1 0 39 0a19.5 19.5 0 1 0 -39 0ZM395.5 248a19.5 19.5 0 1 0 39 0a19.5 19.5 0 1 0 -39 0Z'],
  ['#bcc8ce', 'M96.5 248a18.5 18.5 0 1 0 37 0a18.5 18.5 0 1 0 -37 0ZM396.5 248a18.5 18.5 0 1 0 37 0a18.5 18.5 0 1 0 -37 0Z'],
  ['#172333', 'M104 248a11 11 0 1 0 22 0a11 11 0 1 0 -22 0ZM404 248a11 11 0 1 0 22 0a11 11 0 1 0 -22 0Z'],
  ['#a2afb7', 'M107 248a8 8 0 1 0 16 0a8 8 0 1 0 -16 0ZM407 248a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z'],
  ['#132030', 'M110 248a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM410 248a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z'],
  ['#ffffff', 'M115 244l2 4-2 4-2-4ZM115 245.8l-1.1 2.2 1.1 2.2 1.1-2.2ZM415 244l2 4-2 4-2-4ZM415 245.8l-1.1 2.2 1.1 2.2 1.1-2.2Z'],
];
// A green of the bodywork in another colour, as light or as dark; the glass, the wheels and the lights keep theirs.
const csRepaint = (hex, paint) => {
  const rgb = (h) => [1, 3, 5].map((i) => Number.parseInt(h.slice(i, i + 2), 16));
  const [r, g, b] = rgb(hex);
  if (g <= r || g <= b * 1.15) return hex;
  const light = (Math.max(r, g, b) + Math.min(r, g, b)) / 510;
  const share = light > 0.39 ? (light - 0.39) / 0.61 : (0.39 - light) / 0.39;
  return `#${rgb(paint).map((v) => Math.round(v + ((light > 0.39 ? 255 : 0) - v) * share).toString(16).padStart(2, "0")).join("")}`;
};
// Drawing: a rectangle, a path, a line, a disc, and a drawing put at a place and a scale; `more` is any other attribute.
const csNum = (n) => String(Math.round(n * 100) / 100);
const csRect = (x, y, w, h, fill, round = 0, more = '') =>
  `<rect x="${csNum(x)}" y="${csNum(y)}" width="${csNum(w)}" height="${csNum(h)}"${round ? ` rx="${round}"` : ''} fill="${fill}"${more ? ` ${more}` : ''}/>`;
const csPath = (d, fill, more = '') => `<path d="${d}" fill="${fill}"${more ? ` ${more}` : ''}/>`;
const csLine = (d, stroke, width = 1, more = '') => `<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="none" stroke-linecap="round" stroke-linejoin="round"${more ? ` ${more}` : ''}/>`;
const csDisc = (x, y, radius, fill, more = '') => `<circle cx="${csNum(x)}" cy="${csNum(y)}" r="${radius}" fill="${fill}"${more ? ` ${more}` : ''}/>`;
const csAt = (x, y, scale, drawing, more = '') => `<g transform="translate(${csNum(x)} ${csNum(y)}) scale(${scale})"${more ? ` ${more}` : ''}>${drawing}</g>`;
const csCloud = (x, y, k, a, b) =>
  csAt(
    x,
    y,
    k,
    `${csPath('M2 14q-1-6 5-7q1-7 9-6q7-2 10 5q7-1 7 5q3 3-1 5H5q-3 0-3-2Z', a)}${csPath('M2 14q6 1 9-1q5 2 9-.5q5 2 13-1.5q2 3-2 5H5q-3 0-3-2Z', b)}${csPath('M9 6q2-3 6-3q-3 1.5-3.5 4Z', '#fff', 'opacity=".7"')}`,
  );
const csTree = (x, y, k, t) =>
  csAt(
    x,
    y,
    k,
    `${csPath('M-1.6 0Q-.8-8-1.2-14H1.2Q.8-8 1.8 0Z', t[3])}${csLine('M0-9L-3.5-14M0-11L3.5-16', t[3], 1)}${csDisc(-5.5, -16, 5.5, t[0])}${csDisc(5.5, -17, 5.8, t[0])}${csDisc(0, -23, 7, t[0])}${csDisc(-3, -21, 5.5, t[1])}${csDisc(4, -20, 4.8, t[1])}${csDisc(-1.5, -26, 4, t[2])}${csDisc(-6.5, -18, 2.6, t[2])}${csDisc(4.5, -22, 2.2, t[2])}${csLine('M-3-15q1 1.5 2.5 1M4-14q1 1 2.5 .3M1-19q1 1 2 .5', t[3], 0.5, 'opacity=".5"')}`,
  );
const csStars = (xs) => xs.map(([x, y, q]) => csDisc(x, y, q, '#eef3ff')).join('');
// The leaves of the trees from the darkest to the lightest, then the trunk.
const CS_LEAVES = { day: ['#3f8250', '#57a062', '#7fbf78', '#6f4f35'], night: ['#1a3834', '#264b42', '#35604f', '#2c2a2c'] };
// The car, its nose to the left at `x`, `w` wide, its wheels on `y`; `paint`: another colour than its green.
const csCityCar = (x, y, w, night, paint) => {
  const k = w / 437;
  const parts = CS_CITY_CAR.map(([fill, d, opacity]) => `<path d="${d}" fill="${paint ? csRepaint(fill, paint) : fill}"${opacity ? ` opacity="${opacity}"` : ''}/>`).join('');
  return `<ellipse cx="${csNum(x + w / 2)}" cy="${y}" rx="${csNum(w * 0.48)}" ry="${csNum(w * 0.026)}" fill="#000" opacity=".3"/><g transform="translate(${csNum(x + w + 53 * k)} ${csNum(y - 288 * k)}) scale(${(-k).toFixed(4)} ${k.toFixed(4)})"${night ? ' style="filter:brightness(.8)"' : ''}>${parts}</g>`;
};
// The colours of the scene, by day and by night.
const CS_DAY = {
  hill: ['#cfe5c4', '#a8d09f', '#86ba80'],
  town: '#c3d6dd',
  steel: '#8d9aa5',
  steelD: '#65727d',
  steelL: '#cfd8df',
  panel: '#2f6598',
  cell: '#7fb2d8',
  edge: '#22384c',
  road: '#69727a',
  line: '#f2f4f5',
  cab: '#f6f8fa',
  cabS: '#d3dae0',
  cabE: '#aab4bd',
  shop: '#f3eadb',
  shopS: '#d9ccb6',
  glass: '#a9d6e8',
  dark: '#22303b',
};
const CS_NIGHT = {
  hill: ['#1f3844', '#1a303a', '#152830'],
  town: '#223345',
  steel: '#5b6875',
  steelD: '#404b56',
  steelL: '#8795a1',
  panel: '#1d3c60',
  cell: '#416a93',
  edge: '#101c28',
  road: '#343b42',
  line: '#b9c0c6',
  cab: '#c6ced6',
  cabS: '#98a3ad',
  cabE: '#7a8590',
  shop: '#7b7468',
  shopS: '#5f594f',
  glass: '#ffdf95',
  dark: '#141d25',
};
const CS_LIGHTS = { busy: '#2b8ae0', free: '#2fb350', out: '#e03e31', unknown: '#8d9399' };
const csTurbine = (x, y, k, n) =>
  csAt(
    x,
    y,
    k,
    `${csPath('M-1 0L-.5-34H.5L1 0Z', n ? '#6d7f90' : '#fff')}<g transform="translate(0 -34)"><g class="spin">${[0, 120, 240].map((a) => `<path d="M0 0Q1.8-6 0-17Q-1.2-6 0 0Z" fill="${n ? '#8294a5' : '#fff'}" transform="rotate(${a + 12})"/>`).join('')}</g>${csDisc(0, 0, 1.3, n ? '#8fa0b0' : '#e3eaef')}</g>`,
  );
// A charger: its light and its screen say its state, its cable hangs unless it is `plugged` in a car.
const csCharger = (x, y, state, C, n, plugged) => {
  const k = CS_LIGHTS[state];
  const sign =
    state === 'out'
      ? csLine('M-2.2-32.7L2.2-28.3M2.2-32.7L-2.2-28.3', k, 1.3)
      : state === 'free'
        ? csLine('M-2.5-30.5L-.6-28.6L2.7-32.6', k, 1.3)
        : state === 'unknown'
          ? csLine('M-2-30.5H2', k, 1.3)
          : csPath('M.9-33.8L-2.3-29.9H-.2L-.9-27.2L2.3-31.3H.2Z', k);
  return csAt(
    x,
    y,
    1,
    `${(n && state !== 'unknown') || state === 'free' ? `<ellipse cx="0" cy="-22" rx="13" ry="25" fill="${k}" opacity="${n ? 0.18 : 0.13}"${state === 'free' ? ' class="glow"' : ''}/>` : ''}<ellipse cx="0" cy="0" rx="10" ry="1.3" fill="#000" opacity=".25"/>${csRect(-8.5, -2.5, 17, 2.5, C.steelD, 0.6)}${csRect(-7, -42, 14, 40, C.cab, 2.2)}${csPath('M4-42h.800q2.2 0 2.2 2.2V-2H4Z', C.cabS)}<rect x="-7" y="-42" width="14" height="40" rx="2.2" fill="none" stroke="${C.cabE}" stroke-width=".7"/>
 ${csRect(-7, -39.5, 14, 2.2, k)}${csRect(-5.2, -35.3, 9.6, 9.3, C.dark, 1)}${csPath('M-5.2-27V-34.3q0-1 1-1H1Z', '#fff', 'opacity=".1"')}${sign}${csRect(-5.2, -24.5, 4.3, 5, C.dark, 0.6)}${csLine('M-4.3-23.2H-1.8M-4.3-21.8H-1.8', '#8fe3ae', 0.6)}${csRect(0.6, -24.5, 3.8, 2.5, '#fff', 0.4, `stroke="${C.cabE}" stroke-width=".4"`)}${csLine('M1.2-23.2H3.8', '#e8a23a', 0.7)}
 ${csLine('M-5-7H1M-5-5.3H1M-5-3.6H1', C.cabE, 0.6)}${csRect(-5.2, -17.5, 8.6, 8, C.cabS, 0.8)}${csPath('M1.2-17L-3.3-12.8H-1L-2-10L2.5-14H.2Z', k, 'opacity=".75"')}
 ${plugged ? '' : `${csLine('M7-24q6 1 5.5 11q-.5 8-4 7q-2.5-1-1.3-8', C.dark, 1.7)}${csRect(6.3, -18.5, 3, 5.5, C.dark, 0.8)}${csRect(6.8, -20, 2, 2, k, 0.4)}`}`,
  );
};
const csCanopy = (C, n) => {
  let s = n ? csPath('M306 27L300 82H516L504 21Z', '#ffe9b0', 'opacity=".13"') : '';
  for (const x of [318, 488])
    s += `${csPath(`M${x - 2.4} 80L${x - 1.7} 38L${x - 13} 26.5H${x - 9.5}L${x} 35.5L${x + 9.5} 25H${x + 13}L${x + 1.7} 38L${x + 2.4} 80Z`, C.steel)}${csPath(`M${x + 0.4} 80V38L${x + 11} 25H${x + 13}L${x + 1.7} 38L${x + 2.4} 80Z`, C.steelD)}${csRect(x - 4.5, 77.5, 9, 2.5, C.steelD, 0.6)}${csLine(`M${x - 2} 72H${x + 2}M${x - 2} 69H${x + 2}`, '#f2b63c', 1.3)}`;
  s += csPath('M296 21L520 13V18.5L296 27Z', C.edge) + csPath('M296 27L520 18.5V20.5L296 29Z', C.steelL) + csLine('M302 29.2L516 21.2', n ? '#fff3c4' : '#fff', 1.2);
  const Y = (x, o) => csNum(21 - ((x - 296) * 8) / 224 + o);
  for (let i = 0; i < 14; i++) {
    const a = Math.round((298 + i * 15.6) * 10) / 10;
    const b = Math.round((a + 14.4) * 10) / 10;
    s +=
      csPath(`M${a} ${Y(a, 0)}L${csNum(a + 4)} ${Y(a + 4, -8)}H${csNum(b + 4)}L${b} ${Y(b, 0)}Z`, C.panel) +
      csLine(
        `${[3.6, 7.2, 10.8].map((dx) => `M${csNum(a + dx)} ${Y(a + dx, 0)}L${csNum(a + dx + 4)} ${Y(a + dx + 4, -8)}`).join('')}M${csNum(a + 2)} ${Y(a + 2, -4)}H${csNum(b + 2)}`,
        C.cell,
        0.4,
      ) +
      csPath(`M${csNum(a + 3.6)} ${Y(a + 3.6, 0)}L${csNum(a + 7.6)} ${Y(a + 7.6, -8)}h3L${csNum(a + 6.6)} ${Y(a + 6.6, 0)}Z`, '#fff', `opacity="${n ? 0.08 : 0.25}"`) +
      csLine(`M${a} ${Y(a, 0)}L${csNum(a + 4)} ${Y(a + 4, -8)}H${csNum(b + 4)}L${b} ${Y(b, 0)}Z`, C.steelL, 0.6);
  }
  return s;
};
const csTotem = (C, n, point) =>
  `${csRect(-8, -52, 16, 52, C.edge, 1.8)}${csRect(-8, -52, 16, 15, '#2fa35a', 1.8)}${csRect(-8, -40, 16, 3, '#2fa35a')}${csPath('M1.8-50.5L-3.8-43.5H-.6L-1.8-38.8L3.8-46H.6Z', '#fff')}${[CS_LIGHTS[point], CS_LIGHTS.out, CS_LIGHTS.busy].map((k, i) => `${csRect(-6.5, -35 + i * 8.2, 13, 6.8, n ? '#0b141c' : '#101c28', 0.7)}${csDisc(-4.2, -31.6 + i * 8.2, 1.2, k)}${[0, 1, 2].map((j) => csRect(-1.5 + j * 2.7, -33.4 + i * 8.2, 1.9, 3.6, j < 3 - i ? '#fff' : '#46535f', 0.4)).join('')}`).join('')}${csLine('M-5-7.5H5M-5-5H2', C.steel, 0.8)}${csRect(-9.5, -2, 19, 2, C.steelD, 0.5)}`;
const csCone = (x, y) => csAt(x, y, 1, `${csRect(-3.8, -1.3, 7.6, 1.3, '#c9471c', 0.4)}${csPath('M-2.6-1.3L-.6-9H.6L2.6-1.3Z', '#f0682f')}${csPath('M-1.9-4H1.9L1.4-6H-1.4Z', '#fff')}`);
// The header's scene in a 520 × 80 box: a charging station under its solar roof, by day or by night. `state`: `free` when a
// point is, `full` when none is, `unknown` when nothing says it or the station is closed.
const csScene = (night, state) => {
  const point = state === 'full' ? 'busy' : state;
  const C = night ? CS_NIGHT : CS_DAY,
    t = night ? CS_LEAVES.night : CS_LEAVES.day;
  let s = night
    ? csStars([
        [250, 8, 0.6],
        [268, 22, 0.5],
        [284, 6, 0.8],
        [232, 16, 0.5],
        [214, 7, 0.7],
        [308, 5, 0.5],
      ]) +
      csDisc(272, 14, 6.5, '#f4f1dc') +
      csDisc(275, 12, 5.6, '#13223a')
    : `${csDisc(278, 14, 15, '#ffe9a8', 'opacity=".4"')}${csDisc(278, 14, 8, '#ffd45e')}${csCloud(236, 9, 0.75, '#fff', '#dcecf2')}`;
  s +=
    csPath('M190 80Q250 44 330 56T520 46V80Z', C.hill[0]) +
    csTurbine(264, 64, 0.8, night) +
    csTurbine(253, 68, 0.5, night) +
    csPath('M340 66V56h6v-4h5v4h7V49h9v7h6v-9h4v-3h2v3h5v12h8v-6h9v-5h8v8h7v-4h10v9h7v-8h11v-4h8v8h9v12Z', C.town) +
    csPath('M180 80Q250 58 340 65T520 60V80Z', C.hill[1]) +
    csPath('M200 80Q290 68 380 72T520 69V80Z', C.hill[2]);
  // the shop behind
  s += `${csRect(334, 50, 54, 29, C.shop)}${csRect(380, 50, 8, 29, C.shopS)}${csRect(331, 47, 60, 4, '#2fa35a', 0.6)}${csRect(331, 50.2, 60, 1, C.edge)}${csRect(338, 55, 26, 18, C.glass, 0.4)}${csLine('M346.7 55V73M355.3 55V73', '#fff', 0.8)}${csPath('M339 73L348 55H352L343 73Z', '#fff', 'opacity=".35"')}${csRect(368, 55, 9, 24, C.dark, 0.4)}${csRect(369, 56, 7, 21, C.glass, 0.3)}${csRect(340, 66, 5, 7, '#d8674f', 0.4)}${csRect(349, 67, 4.5, 6, '#4c6fb0', 0.4)}${csRect(358, 65.5, 4, 7.5, '#e8a23a', 0.4)}`;
  s +=
    [398, 410, 470, 500].map((x, i) => csTree(x, 79, [0.62, 0.75, 0.7, 0.85][i], t)).join('') +
    csPath('M392 80q0-6 5-6q3-3 6 0q4-3 7 0q4-2 7 1q4-3 8 0q4-2 7 0q4-3 8 0q5-2 7 5Z', t[0]) +
    csPath('M396 80q2-4 5-4q3-2 5 1q4-3 7 0q5-2 7 0q4-2 8 1q3-2 7 0l4 2Z', t[1]);
  s += csCanopy(C, night) + csAt(284, 82, 1, csTotem(C, night, point));
  // bays: painted on the ground
  if (state === 'free') s += `<g class="glow">${csPath('M399 82.5H431L427 89H393Z', '#37b24d', 'opacity=".55"')}</g>${csPath('M414.5 83.5L408.5 86.3H412L410 88.4L417.5 85.3H413.8Z', '#fff')}`;
  else if (state === 'full') s += csCityCar(396, 83, 54, night, '#c9752f');
  s +=
    csCharger(308, 82.5, 'busy', C, night, true) +
    csCityCar(318, 87, 66, night) +
    csLine('M314 60Q323 57 321 68T326 74.5', '#22303b', 1.7) +
    csLine('M314 60Q323 57 321 68T326 74.5', '#6bb7ff', 0.6, 'stroke-dasharray="2 3" class="current"') +
    csCharger(390, 82.5, point, C, night, state === 'full') +
    csCharger(438, 82.5, 'out', C, night) +
    csCone(428, 88) +
    csCharger(455, 82.5, 'busy', C, night, true) +
    csCityCar(464, 87, 55, night, '#2f7fc1') +
    csLine('M461 60Q469 58 467.5 68T471.5 75.5', '#22303b', 1.7) +
    csLine('M461 60Q469 58 467.5 68T471.5 75.5', '#6bb7ff', 0.6, 'stroke-dasharray="2 3" class="current"');
  if (state === 'full') s += csLine('M396 60Q402 59 400.5 67T404 72.5', '#22303b', 1.5);
  return s;
};
// The car park, a strip 10 px high.
const csGround = (night) => {
  const C = night ? CS_NIGHT : CS_DAY;
  let s = csRect(0, 0, 520, 10, C.road) + csRect(0, 0, 520, 1, night ? '#495159' : '#828b93');
  for (let i = 0; i < 8; i++) s += csLine(`M${22 + i * 70} 1L${15 + i * 70} 10`, C.line, 1.5);
  return s;
};

// A drawing is made once: the card asks for the same one at every update.
const csDrawn = new Map();
const sceneSvg = (night, flags) => {
  const state = ['free', 'full'].find((flag) => flags.includes(flag)) || 'unknown';
  const key = `${night}-${state}`;
  if (!csDrawn.has(key)) csDrawn.set(key, csScene(night, state));
  return csDrawn.get(key);
};

// ── Header pill ──────────────────────────────────────────────────────────────
// The status pill's place, decided by measurement after each render and each new width (the same rule on every card): on
// the title row, right after the title, only when the whole title and the pill's whole label fit there; otherwise on its
// own line under the subtitle. When the label is still cut there, or the text leaves the banner, the pill keeps its dot
// alone (its label stays in title and aria-label).
const textWidth = (el) => {
  let w = 0;
  try {
    const range = el.ownerDocument.createRange();
    range.selectNodeContents(el);
    w = range.getBoundingClientRect().width;
  } catch {
    // No range (an old engine): the box's measures below.
  }
  return Math.max(w, el.scrollWidth > el.clientWidth ? el.scrollWidth : el.getBoundingClientRect().width);
};
const placePill = (head, row, ground) => {
  if (!head) return;
  head.removeAttribute('data-wrap');
  head.removeAttribute('data-dot');
  const chip = row.querySelector(':scope > .bpill');
  const text = chip?.querySelector('.bpt');
  if (!text?.getBoundingClientRect || text.getBoundingClientRect().width <= 1) return;
  const name = row.querySelector('.title');
  const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
  const title = name ? textWidth(name) + gap : 0;
  if (title + chip.getBoundingClientRect().width <= row.getBoundingClientRect().width + 0.05) return;
  head.setAttribute('data-wrap', '');
  const box = row.parentElement.getBoundingClientRect();
  const frame = head.getBoundingClientRect();
  const out = ground && (box.bottom > ground.getBoundingClientRect().top + 0.5 || box.top < frame.top - 0.5);
  if (textWidth(text) > text.getBoundingClientRect().width + 0.05 || out) {
    head.removeAttribute('data-wrap');
    head.setAttribute('data-dot', '');
  }
};

// ── In-place redraw ──
// Home Assistant sets `hass` on every state change of the house. Rewriting the card's whole content then (innerHTML)
// replaces every node: <ha-icon> comes back empty until its own update, the animations start over, the scroll of an
// inner list goes back to the top, a hover or a focus is lost. rcMorph brings the nodes in place in line with the new
// markup instead: same node, text and attributes updated; an item is matched by its key (data-id, data-entity,
// data-key, data-area, data-scene, data-k), the rest by position and tag. What the card's script adds itself after
// drawing is kept: the nodes marked data-rc-own, left where it put them.
const rcIsOwn = (n) => n?.nodeType === 1 && n.hasAttribute("data-rc-own");
const RC_KEYS = ["data-id", "data-entity", "data-key", "data-area", "data-scene", "data-k"];
const rcKeyOf = (n) => {
  if (n.nodeType !== 1) return null;
  for (const k of RC_KEYS) {
    const v = n.getAttribute(k);
    if (v != null) return `${k}=${v}`;
  }
  return null;
};

// A listener of a drawn node. The card binds its nodes again after each drawing: a node kept in place first loses the
// listeners of the drawing before (rcUnbind), or one tap would run them all.
const rcOn = (el, type, listener, options) => {
  if (!el) return;
  (el.rcBound ??= []).push([type, listener, options]);
  el.addEventListener(type, listener, options);
};
const rcUnbind = (el) => {
  for (const bound of el.rcBound || []) el.removeEventListener(...bound);
  el.rcBound = undefined;
};

// A form control shows the value of the new markup, but a text being typed is left alone.
const rcSyncControl = (a, b) => {
  if (a.nodeName === "SELECT") {
    if (a.value !== b.value) a.value = b.value;
  } else if (a.nodeName === "INPUT" || a.nodeName === "TEXTAREA") {
    if (a.type === "checkbox" || a.type === "radio") a.checked = b.checked;
    else if (a.value !== b.value && (a.type === "range" || a.getRootNode().activeElement !== a)) a.value = b.value;
  }
};

const rcPatchNode = (a, b) => {
  if (a.nodeType !== 1) {
    if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue;
    return;
  }
  rcUnbind(a);
  for (const { name, value } of b.attributes) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
  for (const { name } of [...a.attributes]) if (!b.hasAttribute(name)) a.removeAttribute(name);
  // A custom element drawn empty fills itself: what it holds is its own.
  if (b.childNodes.length || !a.localName.includes("-")) rcMorphChildren(a, b);
  rcSyncControl(a, b);
};

// A key only counts when it is unique among the siblings (three buttons of one device share its data-entity): the
// others are matched by position and tag.
const rcUniqueKeys = (nodes) => {
  const seen = new Map();
  const name = (n) => {
    const k = rcKeyOf(n);
    return k == null ? null : `${n.nodeName}|${k}`;
  };
  for (const n of nodes) seen.set(name(n), (seen.get(name(n)) ?? 0) + 1);
  return (n) => (seen.get(name(n)) === 1 ? name(n) : null);
};

const rcMorphChildren = (from, to) => {
  const old = [...from.childNodes].filter((n) => !rcIsOwn(n));
  const fresh = [...to.childNodes];
  const oldKey = rcUniqueKeys(old);
  const newKey = rcUniqueKeys(fresh);
  const keyed = new Map(old.map((n) => [oldKey(n), n]));
  const used = new Set();
  let cursor = 0;
  let prev = null;
  for (const n of fresh) {
    const k = newKey(n);
    let match = k == null ? null : keyed.get(k);
    if (k == null) {
      while (cursor < old.length && (used.has(old[cursor]) || oldKey(old[cursor]) != null)) cursor++;
      if (old[cursor]?.nodeName === n.nodeName) match = old[cursor++];
    }
    if (match) {
      used.add(match);
      rcPatchNode(match, n);
    } else match = n;
    // Where it goes: right after the previous node, the card's own nodes staying where they are.
    let ref = prev ? prev.nextSibling : from.firstChild;
    while (rcIsOwn(ref)) ref = ref.nextSibling;
    if (ref !== match) from.insertBefore(match, ref);
    prev = match;
  }
  for (const n of old) if (!used.has(n) && n.parentNode === from) n.remove();
};

// `el`'s content brought in line with `html`, in place (see above); a plain rewrite where there is no DOM to morph.
const rcMorph = (el, html) => {
  const next = document.createElement("template");
  if (!el.childNodes || !next.content) {
    el.innerHTML = html;
    return;
  }
  next.innerHTML = html;
  rcMorphChildren(el, next.content);
};

// ── Card ─────────────────────────────────────────────────────────────────────
class ChargingStationsCard extends HTMLElement {
  static mini = false;

  static getConfigElement() {
    return document.createElement('charging-stations-card-editor');
  }

  static getStubConfig() {
    return {};
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    // What is open in the card: nothing to start with.
    this._ui = {};
    this._onOutside = (event) => {
      if (event.composedPath().includes(this) || (!this._zoomed && !Object.keys(this._ui).length)) return;
      this._fold();
    };
    this._onKey = (event) => {
      if (event.key === 'Escape' && Object.keys(this._ui).length) this._show({});
    };
  }

  setConfig(config) {
    this._config = { ...config };
    this._draw();
  }

  set hass(hass) {
    const before = this._hass;
    this._hass = hass;
    // Home Assistant sends every state of the home: only the ones the card shows are looked at.
    const same = before && this._ids && ['entities', 'devices', 'themes', 'locale', 'language', 'config', 'user'].every((key) => before[key] === hass[key]);
    if (same && this._ids.every((id) => before.states?.[id] === hass.states?.[id])) return;
    this._render();
  }

  getCardSize() {
    return this._compact ? 3 : 9;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: 'auto' };
  }

  connectedCallback() {
    document.addEventListener('click', this._onOutside);
    window.addEventListener?.('keydown', this._onKey);
    // The times shown ("in 9 days", "2 hours ago") move on.
    this._clock = setInterval(() => this._hass && this._render(), 60000);
    // The page's font can come after the first drawing: the title is wider with it, the pill is placed again.
    this._onFonts ??= () => this._fitPill();
    document.fonts?.addEventListener?.('loadingdone', this._onFonts);
    if (typeof ResizeObserver !== 'function') return;
    this._resize ??= new ResizeObserver((entries) => {
      const { width } = entries.at(-1).contentRect;
      if (width === this._width) return;
      this._width = width;
      cancelAnimationFrame(this._frame);
      this._frame = requestAnimationFrame(() => this._fitPill());
    });
    this._resize.observe(this);
  }

  disconnectedCallback() {
    document.removeEventListener('click', this._onOutside);
    window.removeEventListener?.('keydown', this._onKey);
    document.fonts?.removeEventListener?.('loadingdone', this._onFonts);
    clearInterval(this._clock);
    this._resize?.disconnect();
    this._width = undefined;
    this._fold();
  }

  get _compact() {
    return this.constructor.mini && !this._zoomed;
  }

  _fold() {
    this._zoomed = false;
    this._show({});
  }

  /** Opens something in the card (`{}`: nothing). */
  _show(ui) {
    this._ui = ui;
    this._draw();
  }

  _night() {
    const theme = this._config.illustration_theme;
    return theme === 'night' || (theme !== 'day' && Boolean(this._hass.themes?.darkMode));
  }

  // After a drawing: Home Assistant's ha-card draws itself a moment after it is created, nothing has a size before.
  _fitDrawn() {
    const drawn = this.shadowRoot.querySelector?.('ha-card')?.updateComplete;
    if (drawn?.then) drawn.then(() => this._fitPill());
    else this._fitPill();
  }

  _fitPill() {
    for (const banner of this.shadowRoot.querySelectorAll?.('.banner') || []) placePill(banner, banner.querySelector('.trow'), banner.querySelector('.gnd'));
  }

  _draw() {
    this._sig = null;
    this._render();
  }

  // Writes the card in place (see rcMorph): the nodes stay, so the page keeps its scroll position, the card its
  // animations and its focus.
  _fill(html) {
    rcMorph(this.shadowRoot, html);
  }

  _render() {
    // A form being filled is not drawn again under the fingers.
    if (!this._config || !this._hass || (this._ui.form && this._sig)) return;
    const hass = this._hass;
    const model = cardModel(hass, this._config);
    this._ids = model.ids;
    const night = this._night();
    const dark = Boolean(hass.themes?.darkMode);
    const body = this._compact ? miniBody(hass, model, this._config) : model.empty ? `<div class="bod"><div class="hint">${esc(tr(hass, 'none'))}</div></div>` : cardBody(hass, model, this._config, this._ui);
    const html = `<style>${STYLES}</style><ha-card class="${dark ? 'dk' : 'lt'}">${this._banner(model, night)}${body}</ha-card>`;
    if (html === this._sig) return;
    this._sig = html;
    const active = this.shadowRoot.activeElement?.dataset?.k;
    this._fill(html);
    this._bind(active);
    this._fitDrawn();
  }

  _banner(model, night) {
    const hass = this._hass;
    const name = this._config.title || model.title || tr(hass, 'title');
    const label = esc(tr(hass, this._zoomed ? 'collapse' : 'expand'));
    const zoom = this.constructor.mini ? `<button class="zoom" title="${label}" aria-label="${label}" aria-expanded="${Boolean(this._zoomed)}" data-k="zoom">${icon(this._zoomed ? 'arrow-collapse' : 'arrow-expand')}</button>` : '';
    return `<div class="banner ${model.level}${night ? ' night' : ''}${(model.flags || []).map((flag) => ` f-${flag}`).join('')}"><svg class="gnd" viewBox="0 0 520 10" aria-hidden="true">${[0, -520, -1040].map((x) => `<g transform="translate(${x} 0)">${csGround(night)}</g>`).join('')}</svg><svg class="scene" viewBox="0 0 520 80" aria-hidden="true">${sceneSvg(night, model.flags || [])}</svg>
      <div class="head"><div class="badge">${icon(BADGE)}</div><div class="tt"><div class="trow"><div class="title">${esc(name)}</div><span class="bpill" title="${esc(model.status)}" aria-label="${esc(model.status)}"><span class="bdot"></span><span class="bpt">${esc(model.status)}</span></span></div>${model.sub ? `<div class="subt" title="${esc(model.sub)}">${esc(model.sub)}</div>` : ''}</div></div>${zoom}</div>`;
  }

  _bind(active) {
    const root = this.shadowRoot;
    for (const el of root.querySelectorAll?.('[data-act]') || []) rcOn(el, 'click', (event) => this._act(el.dataset.act, el.dataset.arg, el, event));
    rcOn(root.querySelector?.('.zoom'), 'click', () => {
      this._zoomed = !this._zoomed;
      this._show({});
    });
    rcOn(root.querySelector?.('form'), 'submit', (event) => {
      event.preventDefault();
      this._act('submit', event.target.dataset.form, event.target, event);
    });
    if (active) root.querySelector?.(`[data-k="${CSS.escape(active)}"]`)?.focus({ preventScroll: true });
  }

  _act(name, arg, el, event) {
    if (name === 'more') this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: arg } }));
    else if (name === 'back') this._show({});
    else if (name === 'open') this._show(this._ui.open === arg ? {} : { open: arg });
    else cardAct(this, name, arg, el, event);
  }
}

class ChargingStationsMiniCard extends ChargingStationsCard {
  static mini = true;
}

// ── Editor ───────────────────────────────────────────────────────────────────
class ChargingStationsCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = config;
    this._update();
  }

  set hass(hass) {
    this._hass = hass;
    this._update();
  }

  _update() {
    const hass = this._hass;
    if (!hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement('ha-form');
      this._form.computeLabel = (field) => tr(this._hass, `ed_${field.name}`);
      this._form.addEventListener('value-changed', (event) => {
        const config = { ...event.detail.value };
        // A minimal YAML: nothing empty, nothing left at its default.
        for (const [key, value] of Object.entries(config)) if (value === '' || value == null || DEFAULTS[key] === value) delete config[key];
        this.dispatchEvent(new CustomEvent('config-changed', { bubbles: true, composed: true, detail: { config } }));
      });
      this.appendChild(this._form);
    }
    const themes = ['auto', 'day', 'night'].map((value) => ({ value, label: tr(hass, `ed_${value}`) }));
    this._form.hass = hass;
    this._form.schema = [
      ...editorFields(hass),
      { name: 'title', selector: { text: {} } },
      { name: 'illustration_theme', selector: { select: { mode: 'dropdown', options: themes } } },
      { name: 'animations', selector: { boolean: {} } },
    ];
    this._form.data = { ...DEFAULTS, ...this._config };
  }
}

// ── Styles ───────────────────────────────────────────────────────────────────
const STYLES = `
  :host { display: block; min-width: 0; }
  :host::before { content: ""; display: grid; grid-template-columns: minmax(0, 400px); height: 0; }
  ha-card { overflow: hidden; container-type: inline-size; position: relative; --tl: var(--secondary-background-color, #f1f1f1); --tx: var(--primary-text-color, #212121); --mu: var(--secondary-text-color, #5c6166); --dv: var(--divider-color, rgba(127,127,127,.25)); --trk: color-mix(in srgb, var(--tx) 18%, transparent); color: var(--tx); }
  .lt { --okt: #1f6b2c; --wat: #805000; --alt: #a3241b; --int: #0b5c93; } .dk { --okt: #8fd79a; --wat: #ffcb6b; --alt: #ff9c92; --int: #8cc8f5; }
  .ok { --c: #43a047; --ct: var(--okt); } .wa { --c: #f59b00; --ct: var(--wat); } .al { --c: #db4437; --ct: var(--alt); } .in { --c: #1e88e5; --ct: var(--int); } .na { --c: #8d9399; --ct: var(--mu); }
  button { font: inherit; color: inherit; }
  .bod { padding: 12px; display: flex; flex-direction: column; gap: 8px; }
  .row { display: flex; align-items: center; gap: 8px; min-width: 0; } .wrap { flex-wrap: wrap; } .sb { justify-content: space-between; } .end { justify-content: flex-end; }
  .col { display: flex; flex-direction: column; min-width: 0; } .gr { flex: 1 1 auto; }
  .g2, .g3 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; } .g3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .tl { background: var(--tl); border-radius: 10px; padding: 10px; min-width: 0; box-sizing: border-box; }
  button.tl { all: unset; box-sizing: border-box; background: var(--tl); border-radius: 10px; padding: 10px; min-width: 0; cursor: pointer; }
  button.tl.row { display: flex; align-items: center; gap: 10px; width: 100%; }
  button.tl:hover { background: color-mix(in srgb, var(--c, #1e88e5) 10%, var(--tl)); }
  .tlo, button.tlo { box-shadow: inset 0 0 0 1.5px var(--c); background: color-mix(in srgb, var(--c) 9%, var(--tl)); }
  .ci { position: relative; flex: none; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: color-mix(in srgb, var(--c) 17%, transparent); color: var(--ct); --mdc-icon-size: 22px; }
  .ci > b { position: absolute; right: -1px; bottom: -1px; width: 10px; height: 10px; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 2px var(--tl); }
  .nm { font-size: 14px; font-weight: 500; line-height: 18px; overflow-wrap: anywhere; } .sm { font-size: 12px; line-height: 16px; color: var(--mu); overflow-wrap: anywhere; }
  .bg { font-size: 22px; font-weight: 700; line-height: 26px; } .xl { font-size: 38px; font-weight: 700; line-height: 42px; }
  .ctx { color: var(--ct); } .sec { font-size: 12px; font-weight: 500; color: var(--mu); padding: 4px 2px 0; }
  .hint { border-radius: 10px; padding: 10px 12px; background: var(--tl); font-size: 13px; color: var(--mu); }
  .pl { flex: none; display: inline-flex; align-items: center; gap: 5px; box-sizing: border-box; max-width: 100%; padding: 2px 8px; border-radius: 12px; font-size: 11px; font-weight: 500; line-height: 16px; white-space: nowrap; background: color-mix(in srgb, var(--c) 16%, transparent); color: var(--ct); }
  .pl > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; } .pl i, .dt { flex: none; display: block; width: 7px; height: 7px; border-radius: 50%; background: var(--c); }
  .bt { box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center; gap: 6px; border: 1px solid color-mix(in srgb, var(--c) 60%, var(--dv)); background: none; color: var(--ct); border-radius: 18px; padding: 7px 13px; font-size: 13px; font-weight: 500; line-height: 16px; cursor: pointer; text-decoration: none; --mdc-icon-size: 16px; }
  .bt:hover { background: color-mix(in srgb, var(--c) 10%, transparent); }
  .lk { all: unset; display: flex; align-items: center; gap: 6px; cursor: pointer; font-size: 14px; font-weight: 500; --mdc-icon-size: 22px; }
  :is(button, a, input, select):focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 1px; }
  .chev { flex: none; color: var(--mu); --mdc-icon-size: 20px; }
  svg text { font-family: inherit; }
  .mi { padding: 10px 12px; display: flex; align-items: center; gap: 10px; min-width: 0; } .mi:empty { display: none; }
  /* Illustrated header: 90 px, a 10 px strip of ground at the bottom. */
  .banner { position: relative; height: 90px; overflow: hidden; background: linear-gradient(#bfe3f5, #eef8ee); --bt: #10273b; --bs: #33495c; --ic: color-mix(in srgb, var(--c) 80%, #10273b); --sw: 240px; --sc: 1; }
  .banner.night { background: linear-gradient(#0c1730, #24404f); --bt: #fff; --bs: #d5dde6; --ic: color-mix(in srgb, var(--c) 60%, #fff); }
  .scene { position: absolute; right: 0; bottom: 10px; width: 520px; height: 80px; overflow: visible; transform: scale(var(--sc)); transform-origin: 100% 100%; }
  .gnd { position: absolute; right: 0; bottom: 0; width: 520px; height: 10px; overflow: visible; }
  .head { position: relative; z-index: 1; height: 80px; box-sizing: border-box; display: flex; align-items: center; gap: 10px; padding: 0 var(--sw) 0 12px; }
  .badge { flex: none; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; color: var(--ic); background: rgba(255,255,255,.72); box-shadow: inset 0 0 0 1px rgba(0,0,0,.08); --mdc-icon-size: 24px; }
  .night .badge { background: rgba(10,18,32,.5); box-shadow: inset 0 0 0 1px rgba(255,255,255,.18); }
  .tt { flex: 1 1 0; min-width: 5ch; display: flex; flex-direction: column; }
  .trow { display: flex; align-items: center; gap: 8px; min-width: 0; }
  .title { flex: 0 1 auto; min-width: 0; font-size: 16px; font-weight: 500; line-height: 20px; color: var(--bt); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .subt { font-size: 12px; line-height: 16px; color: var(--bs); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .bpill { flex: none; display: inline-flex; align-items: center; gap: 4px; box-sizing: border-box; overflow: hidden; white-space: nowrap; padding: 1px 8px; border-radius: 12px; font-size: 11px; font-weight: 500; line-height: 16px; background: rgba(255,255,255,.8); color: #10273b; }
  .night .bpill { background: rgba(8,18,38,.6); color: #fff; }
  .bdot { width: 7px; height: 7px; border-radius: 50%; background: var(--c); flex: none; }
  .bpt { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  [data-wrap] .trow { display: contents; }
  [data-wrap] .bpill { order: 9; align-self: flex-start; max-width: 100%; margin-top: 3px; }
  [data-dot] .bpill { padding: 0; background: none; }
  [data-dot] .bpt { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .zoom { all: unset; position: absolute; z-index: 2; top: 6px; right: 6px; width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; cursor: pointer; color: #33506b; background: rgba(255,255,255,.78); --mdc-icon-size: 16px; }
  .night .zoom { color: #fff; background: rgba(8,18,38,.6); }
  @container (max-width: 500px) { .banner { --sw: 192px; --sc: .8; } }
  @container (max-width: 400px) { .banner { --sw: 150px; --sc: .62; } .xl { font-size: 30px; line-height: 34px; } }
  @container (max-width: 330px) { .banner { --sw: 104px; --sc: .43; } .g3 { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @container (max-width: 250px) { .banner { --sw: 8px; } .banner > .scene { display: none; } .g2, .g3 { grid-template-columns: minmax(0, 1fr); } }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
${MORE_STYLES}`;

// ── Registration ─────────────────────────────────────────────────────────────
// `animations: false` stops everything that moves in one card: what the system's reduced motion setting does, for that card
// alone. Its style sheet stays on the card's shadow root whatever the card draws in it.
const PL_STILL = `
  :host, *, *::before, *::after { animation: none !important; transition: none !important; }
`;
let plStillSheet = null;
const plStill = (card) => {
  const root = card.shadowRoot;
  if (!root?.adoptedStyleSheets || !!card._plStill === root.adoptedStyleSheets.includes(plStillSheet)) return;
  if (!plStillSheet) {
    plStillSheet = new CSSStyleSheet();
    plStillSheet.replaceSync(PL_STILL);
  }
  const others = root.adoptedStyleSheets.filter((sheet) => sheet !== plStillSheet);
  root.adoptedStyleSheets = card._plStill ? [...others, plStillSheet] : others;
};

// ── Card picker: light previews ──────────────────────────────────────────────
// Home Assistant's card picker builds a live preview of every card registered with `preview: true`, all at once and
// with no lazy loading. A preview here is drawn only once it scrolls into view: the picker calls getStubConfig() right
// before it creates the preview, which marks the next instance of that card; once connected under <hui-card-picker>,
// that instance holds Home Assistant's state (no render, no history, no animation) until it is visible. Anywhere else
// (a dashboard, the card editor) the card behaves as before. Editors and other elements are defined unchanged.
function pickerDefine(tag, Card, options) {
  const isCard = !tag.endsWith('-editor') && (typeof Card.getStubConfig === 'function' || typeof Card.getConfigElement === 'function');
  if (!isCard || typeof IntersectionObserver !== 'function') return customElements.define(tag, Card, options);
  let marks = [];
  const lazy = class extends Card {
    static getStubConfig(...args) {
      marks.push(Date.now());
      return Card.getStubConfig ? Card.getStubConfig(...args) : {};
    }

    constructor() {
      super();
      const now = Date.now();
      marks = marks.filter((t) => now - t < 5000);
      if (marks.length) {
        marks.shift();
        this._plHold = true;
      }
    }

    setConfig(config) {
      this._plStill = config?.animations === false;
      super.setConfig(config);
      plStill(this);
    }

    // For a card that only makes its shadow root on its first drawing.
    attachShadow(init) {
      const root = super.attachShadow(init);
      plStill(this);
      return root;
    }

    set hass(hass) {
      if (this._plHold) this._plHass = hass;
      else super.hass = hass;
    }

    get hass() {
      return this._plHold ? this._plHass : super.hass;
    }

    connectedCallback() {
      if (!this._plHold) return super.connectedCallback?.();
      if (this.getRootNode()?.host?.localName !== 'hui-card-picker') return this._plRelease();
      if (this._plIo) return;
      // A custom element is inline until its styles arrive: a block of a card's height keeps the cells apart, so
      // that only the previews actually on screen intersect.
      this.style.display = 'block';
      this.style.minHeight = '120px';
      this._plIo = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && this._plRelease(), {
        rootMargin: '200px',
      });
      this._plIo.observe(this);
    }

    disconnectedCallback() {
      if (this._plHold) return;
      super.disconnectedCallback?.();
    }

    _plRelease() {
      this._plIo?.disconnect();
      this._plIo = null;
      this._plHold = false;
      this.style.display = '';
      this.style.minHeight = '';
      if (this._plHass !== undefined) super.hass = this._plHass;
      this._plHass = undefined;
      if (this.isConnected) super.connectedCallback?.();
    }
  };
  return customElements.define(tag, lazy, options);
}

function register(type, Card, name, description) {
  if (customElements.get(type)) return;
  pickerDefine(type, Card);
  window.customCards = window.customCards || [];
  window.customCards.push({ type, name, description, preview: true, documentationURL: 'https://github.com/juju35/ha-charging-stations-france' });
}
register('charging-stations-card', ChargingStationsCard, 'Charging Stations France Card', 'The public charging stations around you: free points, power, price and opening hours');
register('charging-stations-mini-card', ChargingStationsMiniCard, 'Charging Stations France Mini Card', 'The nearest station with a free charging point, with a zoom to the full card');
if (!customElements.get('charging-stations-card-editor')) customElements.define('charging-stations-card-editor', ChargingStationsCardEditor);
console.info(`%c CHARGING-STATIONS-CARD %c v${CHARGING_STATIONS_CARD_VERSION} `, 'background:#2e7d32;color:#fff;font-weight:700', '');
