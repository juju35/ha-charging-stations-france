/*
 * Charging Stations France cards: the public charging stations around a place, their free points, prices and opening hours.
 * Served by the charging_stations_france integration (https://github.com/juju35/ha-charging-stations-france).
 */
const CHARGING_STATIONS_CARD_VERSION = '1.0.2';

// UI strings, one entry per language (the names of the entities and of their states are Home Assistant's).
const STRINGS = {
  en: { title: 'Charging nearby', none: 'Add the Charging Stations France integration first', loading: 'The national register is being read, it takes a few minutes', no_station: 'No charging station here', free: 'Free', busy: 'In use', out: 'Out of order', unknown: 'Unknown state', ratio: '{a} / {b} free', full: 'Full', until: 'Open until {t}', closed: 'Closed', free_at: 'Free at {d}', none_free: 'None free', sub: '{n} stations · {m} points free', free_of: '{a} free of {b}', connectors: 'Connectors', accessible: 'Accessible', spaces: 'Spaces: {n}', height: 'Max height', go: 'Directions', card: 'bank card', gratis: 'free of charge', reserved: 'reserved access', state_at: 'state read {d}', ed_device: 'Place', ed_stations: 'Stations shown', ed_only_free: 'Only with a free point', expand: 'Show the full card', collapse: 'Back to the compact view', ed_title: 'Title', ed_illustration_theme: 'Illustration', ed_auto: 'Automatic (follows the theme)', ed_day: 'Day', ed_night: 'Night' },
  fr: { title: 'Bornes proches', none: 'Ajoutez d\'abord l\'intégration Charging Stations France', loading: 'Le registre national est en cours de lecture, cela prend quelques minutes', no_station: 'Aucune station de recharge ici', free: 'Libre', busy: 'Occupée', out: 'Hors service', unknown: 'État inconnu', ratio: '{a} / {b} libres', full: 'Complet', until: 'Ouvert jusqu\'à {t}', closed: 'Fermé', free_at: 'Libre à {d}', none_free: 'Rien de libre', sub: '{n} stations · {m} points libres', free_of: '{a} libres sur {b}', connectors: 'Prises', accessible: 'Accès PMR', spaces: 'Places : {n}', height: 'Hauteur max', go: 'Y aller', card: 'carte bancaire', gratis: 'gratuit', reserved: 'accès réservé', state_at: 'état lu {d}', ed_device: 'Lieu', ed_stations: 'Stations affichées', ed_only_free: 'Seulement avec un point libre', expand: 'Afficher la carte complète', collapse: 'Revenir à la vue compacte', ed_title: 'Titre', ed_illustration_theme: 'Illustration', ed_auto: 'Automatique (suit le thème)', ed_day: 'Jour', ed_night: 'Nuit' },
  de: { title: 'Laden in der Nähe', none: 'Fügen Sie zuerst die Integration Charging Stations France hinzu', loading: 'Das nationale Register wird gelesen, das dauert einige Minuten', no_station: 'Hier gibt es keine Ladestation', free: 'Frei', busy: 'Belegt', out: 'Außer Betrieb', unknown: 'Zustand unbekannt', ratio: '{a} / {b} frei', full: 'Voll', until: 'Offen bis {t}', closed: 'Geschlossen', free_at: 'Frei in {d}', none_free: 'Nichts frei', sub: '{n} Stationen · {m} Punkte frei', free_of: '{a} von {b} frei', connectors: 'Anschlüsse', accessible: 'Barrierefrei', spaces: 'Plätze: {n}', height: 'Max. Höhe', go: 'Route', card: 'Bankkarte', gratis: 'kostenlos', reserved: 'reservierter Zugang', state_at: 'Zustand gelesen {d}', ed_device: 'Ort', ed_stations: 'Angezeigte Stationen', ed_only_free: 'Nur mit freiem Punkt', expand: 'Vollständige Karte anzeigen', collapse: 'Zurück zur kompakten Ansicht', ed_title: 'Titel', ed_illustration_theme: 'Illustration', ed_auto: 'Automatisch (folgt dem Design)', ed_day: 'Tag', ed_night: 'Nacht' },
  es: { title: 'Carga cercana', none: 'Añada primero la integración Charging Stations France', loading: 'Se está leyendo el registro nacional, tarda unos minutos', no_station: 'No hay estaciones de carga aquí', free: 'Libre', busy: 'Ocupado', out: 'Averiado', unknown: 'Estado desconocido', ratio: '{a} / {b} libres', full: 'Completo', until: 'Abierto hasta las {t}', closed: 'Cerrado', free_at: 'Libre a {d}', none_free: 'Nada libre', sub: '{n} estaciones · {m} puntos libres', free_of: '{a} libres de {b}', connectors: 'Conectores', accessible: 'Accesible', spaces: 'Plazas: {n}', height: 'Altura máx.', go: 'Cómo llegar', card: 'tarjeta bancaria', gratis: 'gratis', reserved: 'acceso reservado', state_at: 'estado leído {d}', ed_device: 'Lugar', ed_stations: 'Estaciones mostradas', ed_only_free: 'Solo con un punto libre', expand: 'Mostrar la tarjeta completa', collapse: 'Volver a la vista compacta', ed_title: 'Título', ed_illustration_theme: 'Ilustración', ed_auto: 'Automática (sigue el tema)', ed_day: 'Día', ed_night: 'Noche' },
  it: { title: 'Ricarica vicina', none: 'Aggiungi prima l\'integrazione Charging Stations France', loading: 'Il registro nazionale è in lettura, servono alcuni minuti', no_station: 'Nessuna stazione di ricarica qui', free: 'Libero', busy: 'Occupato', out: 'Fuori servizio', unknown: 'Stato sconosciuto', ratio: '{a} / {b} liberi', full: 'Completo', until: 'Aperto fino alle {t}', closed: 'Chiuso', free_at: 'Libero a {d}', none_free: 'Niente di libero', sub: '{n} stazioni · {m} punti liberi', free_of: '{a} liberi su {b}', connectors: 'Connettori', accessible: 'Accessibile', spaces: 'Posti: {n}', height: 'Altezza max', go: 'Indicazioni', card: 'carta bancaria', gratis: 'gratuito', reserved: 'accesso riservato', state_at: 'stato letto {d}', ed_device: 'Luogo', ed_stations: 'Stazioni mostrate', ed_only_free: 'Solo con un punto libero', expand: 'Mostra la scheda completa', collapse: 'Torna alla vista compatta', ed_title: 'Titolo', ed_illustration_theme: 'Illustrazione', ed_auto: 'Automatica (segue il tema)', ed_day: 'Giorno', ed_night: 'Notte' },
  nl: { title: 'Laden in de buurt', none: 'Voeg eerst de integratie Charging Stations France toe', loading: 'Het nationale register wordt gelezen, dat duurt enkele minuten', no_station: 'Hier is geen laadstation', free: 'Vrij', busy: 'Bezet', out: 'Buiten dienst', unknown: 'Toestand onbekend', ratio: '{a} / {b} vrij', full: 'Vol', until: 'Open tot {t}', closed: 'Gesloten', free_at: 'Vrij op {d}', none_free: 'Niets vrij', sub: '{n} stations · {m} punten vrij', free_of: '{a} van {b} vrij', connectors: 'Aansluitingen', accessible: 'Toegankelijk', spaces: 'Plaatsen: {n}', height: 'Max. hoogte', go: 'Route', card: 'bankkaart', gratis: 'gratis', reserved: 'gereserveerde toegang', state_at: 'toestand gelezen {d}', ed_device: 'Plaats', ed_stations: 'Getoonde stations', ed_only_free: 'Alleen met een vrij punt', expand: 'Volledige kaart tonen', collapse: 'Terug naar de compacte weergave', ed_title: 'Titel', ed_illustration_theme: 'Illustratie', ed_auto: 'Automatisch (volgt het thema)', ed_day: 'Dag', ed_night: 'Nacht' },
  pt: { title: 'Carregar por perto', none: 'Adicione primeiro a integração Charging Stations France', loading: 'O registo nacional está a ser lido, demora alguns minutos', no_station: 'Não há postos de carregamento aqui', free: 'Livre', busy: 'Ocupado', out: 'Avariado', unknown: 'Estado desconhecido', ratio: '{a} / {b} livres', full: 'Completo', until: 'Aberto até às {t}', closed: 'Fechado', free_at: 'Livre a {d}', none_free: 'Nada livre', sub: '{n} postos · {m} pontos livres', free_of: '{a} livres de {b}', connectors: 'Conectores', accessible: 'Acessível', spaces: 'Lugares: {n}', height: 'Altura máx.', go: 'Direções', card: 'cartão bancário', gratis: 'gratuito', reserved: 'acesso reservado', state_at: 'estado lido {d}', ed_device: 'Local', ed_stations: 'Postos mostrados', ed_only_free: 'Só com um ponto livre', expand: 'Mostrar o cartão completo', collapse: 'Voltar à vista compacta', ed_title: 'Título', ed_illustration_theme: 'Ilustração', ed_auto: 'Automática (segue o tema)', ed_day: 'Dia', ed_night: 'Noite' },
  pl: { title: 'Ładowanie w pobliżu', none: 'Najpierw dodaj integrację Charging Stations France', loading: 'Trwa odczyt krajowego rejestru, zajmie to kilka minut', no_station: 'Nie ma tu stacji ładowania', free: 'Wolny', busy: 'Zajęty', out: 'Nieczynny', unknown: 'Stan nieznany', ratio: '{a} / {b} wolne', full: 'Pełno', until: 'Otwarte do {t}', closed: 'Zamknięte', free_at: 'Wolne w odległości {d}', none_free: 'Nic wolnego', sub: 'Stacje: {n} · wolne punkty: {m}', free_of: '{a} wolne z {b}', connectors: 'Złącza', accessible: 'Dostępne', spaces: 'Miejsca: {n}', height: 'Maks. wysokość', go: 'Prowadź', card: 'karta płatnicza', gratis: 'bezpłatnie', reserved: 'dostęp zastrzeżony', state_at: 'stan odczytany {d}', ed_device: 'Miejsce', ed_stations: 'Pokazywane stacje', ed_only_free: 'Tylko z wolnym punktem', expand: 'Pokaż pełną kartę', collapse: 'Wróć do widoku kompaktowego', ed_title: 'Tytuł', ed_illustration_theme: 'Ilustracja', ed_auto: 'Automatycznie (zgodnie z motywem)', ed_day: 'Dzień', ed_night: 'Noc' },
  sr: { title: 'Пуњење у близини', none: 'Прво додајте интеграцију за станице за пуњење', loading: 'Чита се национални регистар, траје неколико минута', no_station: 'Овде нема станице за пуњење', free: 'Слободно', busy: 'Заузето', out: 'Не ради', unknown: 'Стање непознато', ratio: '{a} / {b} слободно', full: 'Пуно', until: 'Отворено до {t}', closed: 'Затворено', free_at: 'Слободно на {d}', none_free: 'Ништа слободно', sub: 'Станица: {n} · слободних места: {m}', free_of: '{a} слободно од {b}', connectors: 'Прикључци', accessible: 'Приступачно', spaces: 'Места: {n}', height: 'Највећа висина', go: 'Путања', card: 'банковна картица', gratis: 'бесплатно', reserved: 'резервисан приступ', state_at: 'стање прочитано {d}', ed_device: 'Место', ed_stations: 'Приказане станице', ed_only_free: 'Само са слободним местом', expand: 'Прикажи целу картицу', collapse: 'Назад на сажети приказ', ed_title: 'Наслов', ed_illustration_theme: 'Илустрација', ed_auto: 'Аутоматски (прати тему)', ed_day: 'Дан', ed_night: 'Ноћ' },
  ro: { title: 'Încărcare în apropiere', none: 'Adăugați mai întâi integrarea Charging Stations France', loading: 'Registrul național este în curs de citire, durează câteva minute', no_station: 'Nicio stație de încărcare aici', free: 'Liber', busy: 'Ocupat', out: 'Defect', unknown: 'Stare necunoscută', ratio: '{a} / {b} libere', full: 'Complet', until: 'Deschis până la {t}', closed: 'Închis', free_at: 'Liber la {d}', none_free: 'Nimic liber', sub: '{n} stații · {m} puncte libere', free_of: '{a} libere din {b}', connectors: 'Conectori', accessible: 'Accesibil', spaces: 'Locuri: {n}', height: 'Înălțime max.', go: 'Traseu', card: 'card bancar', gratis: 'gratuit', reserved: 'acces rezervat', state_at: 'stare citită {d}', ed_device: 'Loc', ed_stations: 'Stații afișate', ed_only_free: 'Doar cu un punct liber', expand: 'Afișează cardul complet', collapse: 'Înapoi la vederea compactă', ed_title: 'Titlu', ed_illustration_theme: 'Ilustrație', ed_auto: 'Automat (urmează tema)', ed_day: 'Zi', ed_night: 'Noapte' },
  da: { title: 'Opladning i nærheden', none: 'Tilføj først integrationen Charging Stations France', loading: 'Det nationale register læses, det tager nogle minutter', no_station: 'Ingen ladestation her', free: 'Ledig', busy: 'Optaget', out: 'Ude af drift', unknown: 'Ukendt tilstand', ratio: '{a} / {b} ledige', full: 'Fuldt', until: 'Åbent til {t}', closed: 'Lukket', free_at: 'Ledig om {d}', none_free: 'Intet ledigt', sub: '{n} stationer · {m} ledige punkter', free_of: '{a} ledige af {b}', connectors: 'Stik', accessible: 'Tilgængelig', spaces: 'Pladser: {n}', height: 'Maks. højde', go: 'Rute', card: 'betalingskort', gratis: 'gratis', reserved: 'reserveret adgang', state_at: 'tilstand læst {d}', ed_device: 'Sted', ed_stations: 'Viste stationer', ed_only_free: 'Kun med et ledigt punkt', expand: 'Vis hele kortet', collapse: 'Tilbage til den kompakte visning', ed_title: 'Titel', ed_illustration_theme: 'Illustration', ed_auto: 'Automatisk (følger temaet)', ed_day: 'Dag', ed_night: 'Nat' },
  sv: { title: 'Laddning i närheten', none: 'Lägg först till integrationen Charging Stations France', loading: 'Det nationella registret läses, det tar några minuter', no_station: 'Ingen laddstation här', free: 'Ledig', busy: 'Upptagen', out: 'Ur funktion', unknown: 'Okänt tillstånd', ratio: '{a} / {b} lediga', full: 'Fullt', until: 'Öppet till {t}', closed: 'Stängt', free_at: 'Ledigt på {d}', none_free: 'Inget ledigt', sub: '{n} stationer · {m} lediga punkter', free_of: '{a} lediga av {b}', connectors: 'Kontakter', accessible: 'Tillgänglig', spaces: 'Platser: {n}', height: 'Maxhöjd', go: 'Vägbeskrivning', card: 'bankkort', gratis: 'gratis', reserved: 'reserverat tillträde', state_at: 'tillstånd läst {d}', ed_device: 'Plats', ed_stations: 'Visade stationer', ed_only_free: 'Bara med en ledig punkt', expand: 'Visa hela kortet', collapse: 'Tillbaka till den kompakta vyn', ed_title: 'Titel', ed_illustration_theme: 'Illustration', ed_auto: 'Automatiskt (följer temat)', ed_day: 'Dag', ed_night: 'Natt' },
  bg: { title: 'Зареждане наблизо', none: 'Първо добавете интеграцията Charging Stations France', loading: 'Националният регистър се чете, отнема няколко минути', no_station: 'Тук няма зарядна станция', free: 'Свободна', busy: 'Заета', out: 'Не работи', unknown: 'Неизвестно състояние', ratio: '{a} / {b} свободни', full: 'Пълно', until: 'Отворено до {t}', closed: 'Затворено', free_at: 'Свободно на {d}', none_free: 'Нищо свободно', sub: '{n} станции · {m} свободни точки', free_of: '{a} свободни от {b}', connectors: 'Конектори', accessible: 'Достъпно', spaces: 'Места: {n}', height: 'Макс. височина', go: 'Маршрут', card: 'банкова карта', gratis: 'безплатно', reserved: 'ограничен достъп', state_at: 'състояние, прочетено {d}', ed_device: 'Място', ed_stations: 'Показани станции', ed_only_free: 'Само със свободна точка', expand: 'Покажи цялата карта', collapse: 'Обратно към компактния изглед', ed_title: 'Заглавие', ed_illustration_theme: 'Илюстрация', ed_auto: 'Автоматично (според темата)', ed_day: 'Ден', ed_night: 'Нощ' },
  ru: { title: 'Зарядка рядом', none: 'Сначала добавьте интеграцию Charging Stations France', loading: 'Читается национальный реестр, это займёт несколько минут', no_station: 'Здесь нет зарядных станций', free: 'Свободна', busy: 'Занята', out: 'Не работает', unknown: 'Состояние неизвестно', ratio: 'свободно {a} / {b}', full: 'Нет мест', until: 'Открыто до {t}', closed: 'Закрыто', free_at: 'Свободно в {d}', none_free: 'Нет свободных', sub: 'Станций: {n} · свободно точек: {m}', free_of: 'свободно {a} из {b}', connectors: 'Разъёмы', accessible: 'Доступная среда', spaces: 'Мест: {n}', height: 'Макс. высота', go: 'Маршрут', card: 'банковская карта', gratis: 'бесплатно', reserved: 'доступ ограничен', state_at: 'состояние прочитано {d}', ed_device: 'Место', ed_stations: 'Показано станций', ed_only_free: 'Только со свободной точкой', expand: 'Показать полную карточку', collapse: 'Вернуться к компактному виду', ed_title: 'Заголовок', ed_illustration_theme: 'Иллюстрация', ed_auto: 'Автоматически (по теме)', ed_day: 'День', ed_night: 'Ночь' },
  uk: { title: 'Зарядка поруч', none: 'Спершу додайте інтеграцію Charging Stations France', loading: 'Читається національний реєстр, це триває кілька хвилин', no_station: 'Тут немає зарядних станцій', free: 'Вільна', busy: 'Зайнята', out: 'Не працює', unknown: 'Стан невідомий', ratio: 'вільно {a} / {b}', full: 'Немає місць', until: 'Відчинено до {t}', closed: 'Зачинено', free_at: 'Вільно за {d}', none_free: 'Немає вільних', sub: 'Станцій: {n} · вільних точок: {m}', free_of: 'вільно {a} з {b}', connectors: 'Роз\'єми', accessible: 'Доступність', spaces: 'Місць: {n}', height: 'Макс. висота', go: 'Маршрут', card: 'банківська картка', gratis: 'безкоштовно', reserved: 'обмежений доступ', state_at: 'стан прочитано {d}', ed_device: 'Місце', ed_stations: 'Показано станцій', ed_only_free: 'Лише з вільною точкою', expand: 'Показати повну картку', collapse: 'Повернутися до компактного вигляду', ed_title: 'Заголовок', ed_illustration_theme: 'Ілюстрація', ed_auto: 'Автоматично (за темою)', ed_day: 'День', ed_night: 'Ніч' },
  hu: { title: 'Töltés a közelben', none: 'Előbb adja hozzá a Charging Stations France integrációt', loading: 'A nemzeti nyilvántartás beolvasása folyik, néhány percig tart', no_station: 'Itt nincs töltőállomás', free: 'Szabad', busy: 'Foglalt', out: 'Nem működik', unknown: 'Ismeretlen állapot', ratio: '{a} / {b} szabad', full: 'Tele', until: 'Nyitva eddig: {t}', closed: 'Zárva', free_at: 'Szabad: {d}', none_free: 'Nincs szabad', sub: '{n} állomás · {m} szabad pont', free_of: '{a} szabad ennyiből: {b}', connectors: 'Csatlakozók', accessible: 'Akadálymentes', spaces: 'Helyek: {n}', height: 'Max. magasság', go: 'Útvonal', card: 'bankkártya', gratis: 'ingyenes', reserved: 'korlátozott hozzáférés', state_at: 'állapot beolvasva {d}', ed_device: 'Hely', ed_stations: 'Megjelenített állomások', ed_only_free: 'Csak szabad ponttal', expand: 'A teljes kártya megjelenítése', collapse: 'Vissza a kompakt nézethez', ed_title: 'Cím', ed_illustration_theme: 'Illusztráció', ed_auto: 'Automatikus (a témát követi)', ed_day: 'Nappal', ed_night: 'Éjszaka' },
  sk: { title: 'Nabíjanie v okolí', none: 'Najprv pridajte integráciu Charging Stations France', loading: 'Číta sa národný register, trvá to niekoľko minút', no_station: 'Žiadna nabíjacia stanica', free: 'Voľný', busy: 'Obsadený', out: 'Mimo prevádzky', unknown: 'Neznámy stav', ratio: '{a} / {b} voľné', full: 'Plno', until: 'Otvorené do {t}', closed: 'Zatvorené', free_at: 'Voľné na {d}', none_free: 'Nič voľné', sub: 'Stanice: {n} · voľné body: {m}', free_of: '{a} voľné z {b}', connectors: 'Konektory', accessible: 'Bezbariérové', spaces: 'Miesta: {n}', height: 'Max. výška', go: 'Trasa', card: 'platobná karta', gratis: 'zadarmo', reserved: 'vyhradený prístup', state_at: 'stav prečítaný {d}', ed_device: 'Miesto', ed_stations: 'Zobrazené stanice', ed_only_free: 'Len s voľným bodom', expand: 'Zobraziť celú kartu', collapse: 'Späť na kompaktné zobrazenie', ed_title: 'Názov', ed_illustration_theme: 'Ilustrácia', ed_auto: 'Automaticky (podľa motívu)', ed_day: 'Deň', ed_night: 'Noc' },
  cs: { title: 'Nabíjení v okolí', none: 'Nejprve přidejte integraci Charging Stations France', loading: 'Čte se národní registr, trvá to několik minut', no_station: 'Žádná nabíjecí stanice', free: 'Volný', busy: 'Obsazený', out: 'Mimo provoz', unknown: 'Neznámý stav', ratio: '{a} / {b} volné', full: 'Plno', until: 'Otevřeno do {t}', closed: 'Zavřeno', free_at: 'Volné na {d}', none_free: 'Nic volného', sub: 'Stanice: {n} · volné body: {m}', free_of: '{a} volné z {b}', connectors: 'Konektory', accessible: 'Bezbariérové', spaces: 'Místa: {n}', height: 'Max. výška', go: 'Trasa', card: 'platební karta', gratis: 'zdarma', reserved: 'vyhrazený přístup', state_at: 'stav přečten {d}', ed_device: 'Místo', ed_stations: 'Zobrazené stanice', ed_only_free: 'Jen s volným bodem', expand: 'Zobrazit celou kartu', collapse: 'Zpět na kompaktní zobrazení', ed_title: 'Název', ed_illustration_theme: 'Ilustrace', ed_auto: 'Automaticky (podle motivu)', ed_day: 'Den', ed_night: 'Noc' },
  sl: { title: 'Polnjenje v bližini', none: 'Najprej dodajte integracijo Charging Stations France', loading: 'Bere se nacionalni register, traja nekaj minut', no_station: 'Tu ni polnilne postaje', free: 'Prosto', busy: 'Zasedeno', out: 'Ne deluje', unknown: 'Neznano stanje', ratio: '{a} / {b} prosto', full: 'Polno', until: 'Odprto do {t}', closed: 'Zaprto', free_at: 'Prosto na {d}', none_free: 'Nič prostega', sub: 'Postaje: {n} · prosta mesta: {m}', free_of: '{a} prosto od {b}', connectors: 'Priključki', accessible: 'Dostopno', spaces: 'Mesta: {n}', height: 'Največja višina', go: 'Pot', card: 'bančna kartica', gratis: 'brezplačno', reserved: 'omejen dostop', state_at: 'stanje prebrano {d}', ed_device: 'Kraj', ed_stations: 'Prikazane postaje', ed_only_free: 'Samo s prostim mestom', expand: 'Prikaži celotno kartico', collapse: 'Nazaj na strnjen pogled', ed_title: 'Naslov', ed_illustration_theme: 'Ilustracija', ed_auto: 'Samodejno (po temi)', ed_day: 'Dan', ed_night: 'Noč' },
  lv: { title: 'Uzlāde tuvumā', none: 'Vispirms pievienojiet integrāciju Charging Stations France', loading: 'Tiek nolasīts valsts reģistrs, tas aizņem dažas minūtes', no_station: 'Šeit nav uzlādes staciju', free: 'Brīvs', busy: 'Aizņemts', out: 'Nedarbojas', unknown: 'Stāvoklis nezināms', ratio: '{a} / {b} brīvi', full: 'Pilns', until: 'Atvērts līdz {t}', closed: 'Slēgts', free_at: 'Brīvs {d} attālumā', none_free: 'Nekā brīva', sub: 'Stacijas: {n} · brīvi punkti: {m}', free_of: '{a} brīvi no {b}', connectors: 'Savienotāji', accessible: 'Pieejams', spaces: 'Vietas: {n}', height: 'Maks. augstums', go: 'Maršruts', card: 'bankas karte', gratis: 'bez maksas', reserved: 'ierobežota piekļuve', state_at: 'stāvoklis nolasīts {d}', ed_device: 'Vieta', ed_stations: 'Rādītās stacijas', ed_only_free: 'Tikai ar brīvu punktu', expand: 'Rādīt pilnu karti', collapse: 'Atpakaļ uz kompakto skatu', ed_title: 'Virsraksts', ed_illustration_theme: 'Ilustrācija', ed_auto: 'Automātiski (pēc tēmas)', ed_day: 'Diena', ed_night: 'Nakts' },
  el: { title: 'Φόρτιση κοντά', none: 'Προσθέστε πρώτα την ενσωμάτωση Charging Stations France', loading: 'Διαβάζεται το εθνικό μητρώο, διαρκεί λίγα λεπτά', no_station: 'Κανένας σταθμός φόρτισης εδώ', free: 'Ελεύθερο', busy: 'Σε χρήση', out: 'Εκτός λειτουργίας', unknown: 'Άγνωστη κατάσταση', ratio: '{a} / {b} ελεύθερα', full: 'Πλήρες', until: 'Ανοιχτό έως {t}', closed: 'Κλειστό', free_at: 'Ελεύθερο στα {d}', none_free: 'Τίποτα ελεύθερο', sub: '{n} σταθμοί · {m} ελεύθερα σημεία', free_of: '{a} ελεύθερα από {b}', connectors: 'Βύσματα', accessible: 'Προσβάσιμο', spaces: 'Θέσεις: {n}', height: 'Μέγ. ύψος', go: 'Οδηγίες', card: 'τραπεζική κάρτα', gratis: 'δωρεάν', reserved: 'περιορισμένη πρόσβαση', state_at: 'κατάσταση {d}', ed_device: 'Τόπος', ed_stations: 'Σταθμοί που εμφανίζονται', ed_only_free: 'Μόνο με ελεύθερο σημείο', expand: 'Εμφάνιση πλήρους κάρτας', collapse: 'Επιστροφή στη συμπαγή προβολή', ed_title: 'Τίτλος', ed_illustration_theme: 'Εικονογράφηση', ed_auto: 'Αυτόματα (σύμφωνα με το θέμα)', ed_day: 'Ημέρα', ed_night: 'Νύχτα' },
  'sr-Latn': { title: 'Punjenje u blizini', none: 'Prvo dodajte integraciju za stanice za punjenje', loading: 'Čita se nacionalni registar, traje nekoliko minuta', no_station: 'Ovde nema stanice za punjenje', free: 'Slobodno', busy: 'Zauzeto', out: 'Ne radi', unknown: 'Stanje nepoznato', ratio: '{a} / {b} slobodno', full: 'Puno', until: 'Otvoreno do {t}', closed: 'Zatvoreno', free_at: 'Slobodno na {d}', none_free: 'Ništa slobodno', sub: 'Stanica: {n} · slobodnih mesta: {m}', free_of: '{a} slobodno od {b}', connectors: 'Priključci', accessible: 'Pristupačno', spaces: 'Mesta: {n}', height: 'Najveća visina', go: 'Putanja', card: 'bankovna kartica', gratis: 'besplatno', reserved: 'rezervisan pristup', state_at: 'stanje pročitano {d}', ed_device: 'Mesto', ed_stations: 'Prikazane stanice', ed_only_free: 'Samo sa slobodnim mestom', expand: 'Prikaži celu karticu', collapse: 'Nazad na sažeti prikaz', ed_title: 'Naslov', ed_illustration_theme: 'Ilustracija', ed_auto: 'Automatski (prati temu)', ed_day: 'Dan', ed_night: 'Noć' },
  'pt-BR': { title: 'Carregar por perto', none: 'Adicione primeiro a integração Charging Stations France', loading: 'O registo nacional está a ser lido, demora alguns minutos', no_station: 'Não há postos de carregamento aqui', free: 'Livre', busy: 'Ocupado', out: 'Avariado', unknown: 'Estado desconhecido', ratio: '{a} / {b} livres', full: 'Completo', until: 'Aberto até às {t}', closed: 'Fechado', free_at: 'Livre a {d}', none_free: 'Nada livre', sub: '{n} postos · {m} pontos livres', free_of: '{a} livres de {b}', connectors: 'Conectores', accessible: 'Acessível', spaces: 'Lugares: {n}', height: 'Altura máx.', go: 'Direções', card: 'cartão bancário', gratis: 'gratuito', reserved: 'acesso reservado', state_at: 'estado lido {d}', ed_device: 'Local', ed_stations: 'Postos mostrados', ed_only_free: 'Só com um ponto livre', expand: 'Mostrar o cartão completo', collapse: 'Voltar à vista compacta', ed_title: 'Título', ed_illustration_theme: 'Ilustração', ed_auto: 'Automática (segue o tema)', ed_day: 'Dia', ed_night: 'Noite' },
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
const DEFAULTS = { illustration_theme: 'auto', stations: 5, only_free: false };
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
    flags: free.length ? ['free'] : [],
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
  .scene .free { display: none; } .f-free .scene .free { display: inline; animation: glow 2s ease-in-out infinite; } .f-free .scene .busy { display: none; }
  @keyframes glow { 50% { opacity: .55; } }
`;

// ── Illustration ─────────────────────────────────────────────────────────────
// The header's scene in a 520 × 80 box and its strip of ground; `.n` shows at night only, `.d` by day only, and `.f-…` with
// a flag of the model (MORE_STYLES).
const SCENE = `<g transform="translate(262 6) scale(0.8)" fill="#fff" fill-opacity="0.9"><circle cx="8" cy="9" r="6"/><circle cx="17" cy="6" r="8"/><circle cx="27" cy="9" r="6"/><rect x="6" y="8" width="23" height="7" rx="3.5"/></g><path d="M190 80Q260 56 340 66T520 60V80Z" fill="#b5dbb0"/><g transform="translate(272 80) scale(0.9)"><path d="M-1.5 0L-1-12H1L1.5 0Z" fill="#7a5638"/><circle cx="0" cy="-18" r="9" fill="#4f9a5b"/><circle cx="-6" cy="-13" r="6" fill="#458c51"/><circle cx="6" cy="-14" r="6.5" fill="#5dab69"/></g><g transform="translate(508 80) scale(1)"><path d="M-1.5 0L-1-12H1L1.5 0Z" fill="#7a5638"/><circle cx="0" cy="-18" r="9" fill="#4f9a5b"/><circle cx="-6" cy="-13" r="6" fill="#458c51"/><circle cx="6" cy="-14" r="6.5" fill="#5dab69"/></g><path d="M296 20L500 12V18L296 26Z" fill="#33526b"/><path d="M298 20.0L316 19.3V24.3L298 25.0Z" fill="#3f78a8" stroke="#9cc3de" stroke-width=".6"/><path d="M318 19.22L336 18.52V23.52L318 24.22Z" fill="#3f78a8" stroke="#9cc3de" stroke-width=".6"/><path d="M338 18.44L356 17.740000000000002V22.740000000000002L338 23.44Z" fill="#3f78a8" stroke="#9cc3de" stroke-width=".6"/><path d="M358 17.66L376 16.96V21.96L358 22.66Z" fill="#3f78a8" stroke="#9cc3de" stroke-width=".6"/><path d="M378 16.88L396 16.18V21.18L378 21.88Z" fill="#3f78a8" stroke="#9cc3de" stroke-width=".6"/><path d="M398 16.1L416 15.4V20.4L398 21.1Z" fill="#3f78a8" stroke="#9cc3de" stroke-width=".6"/><path d="M418 15.32L436 14.620000000000001V19.62L418 20.32Z" fill="#3f78a8" stroke="#9cc3de" stroke-width=".6"/><path d="M438 14.54L456 13.84V18.84L438 19.54Z" fill="#3f78a8" stroke="#9cc3de" stroke-width=".6"/><path d="M458 13.76L476 13.06V18.060000000000002L458 18.759999999999998Z" fill="#3f78a8" stroke="#9cc3de" stroke-width=".6"/><path d="M478 12.98L496 12.280000000000001V17.28L478 17.98Z" fill="#3f78a8" stroke="#9cc3de" stroke-width=".6"/><path d="M306 25V80M490 18V80" stroke="#8d9aa5" stroke-width="4"/><g transform="translate(332 80)"><rect x="-7" y="-36" width="14" height="36" rx="3" fill="#f4f6f8" stroke="#b7c0c8"/><rect x="-7" y="-36" width="14" height="4" rx="2" fill="#2b8ae0"/><rect x="-4.500" y="-29" width="9" height="8" rx="1" fill="#22303b"/><path d="M1-28L-2-24.500H.5L-1-22L2-25.500H-.5Z" fill="#2b8ae0"/><path d="M7-20Q14-18 12-8" stroke="#37424c" stroke-width="2" fill="none"/></g><g transform="translate(364 80) scale(0.86 0.86)"><path d="M-23-5Q-24-11-17-12L-12-19Q-10-21-6-21H5Q9-21 12-18L17-12Q24-11 24-6V-4H-23Z" fill="#e08a3c"/><path d="M-10-13L-7-18.500H-1V-13ZM1-13V-18.500H5Q7.500-18.500 9.500-16.500L12.500-13Z" fill="#dff1fb"/><path d="M-23-7H24" stroke="#000" stroke-opacity=".12"/><rect x="20" y="-10.500" width="4" height="2.500" rx="1" fill="#fff3b0"/><rect x="-23.500" y="-10" width="3" height="2.500" rx="1" fill="#d8453a"/><circle cx="-12" cy="-4" r="4.600" fill="#22272c"/><circle cx="13" cy="-4" r="4.600" fill="#22272c"/><circle cx="-12" cy="-4" r="2" fill="#c3c9ce"/><circle cx="13" cy="-4" r="2" fill="#c3c9ce"/></g><g class="free"><g transform="translate(400 80)"><rect x="-7" y="-36" width="14" height="36" rx="3" fill="#f4f6f8" stroke="#b7c0c8"/><rect x="-7" y="-36" width="14" height="4" rx="2" fill="#37b24d"/><rect x="-4.500" y="-29" width="9" height="8" rx="1" fill="#22303b"/><path d="M1-28L-2-24.500H.5L-1-22L2-25.500H-.5Z" fill="#37b24d"/><path d="M7-20Q14-18 12-8" stroke="#37424c" stroke-width="2" fill="none"/></g></g><g class="busy"><g transform="translate(400 80)"><rect x="-7" y="-36" width="14" height="36" rx="3" fill="#f4f6f8" stroke="#b7c0c8"/><rect x="-7" y="-36" width="14" height="4" rx="2" fill="#2b8ae0"/><rect x="-4.500" y="-29" width="9" height="8" rx="1" fill="#22303b"/><path d="M1-28L-2-24.500H.5L-1-22L2-25.500H-.5Z" fill="#2b8ae0"/><path d="M7-20Q14-18 12-8" stroke="#37424c" stroke-width="2" fill="none"/></g></g><g transform="translate(424 80)"><rect x="-7" y="-36" width="14" height="36" rx="3" fill="#f4f6f8" stroke="#b7c0c8"/><rect x="-7" y="-36" width="14" height="4" rx="2" fill="#e03e31"/><rect x="-4.500" y="-29" width="9" height="8" rx="1" fill="#22303b"/><path d="M1-28L-2-24.500H.5L-1-22L2-25.500H-.5Z" fill="#e03e31"/><path d="M7-20Q14-18 12-8" stroke="#37424c" stroke-width="2" fill="none"/></g><g transform="translate(448 80)"><rect x="-7" y="-36" width="14" height="36" rx="3" fill="#f4f6f8" stroke="#b7c0c8"/><rect x="-7" y="-36" width="14" height="4" rx="2" fill="#2b8ae0"/><rect x="-4.500" y="-29" width="9" height="8" rx="1" fill="#22303b"/><path d="M1-28L-2-24.500H.5L-1-22L2-25.500H-.5Z" fill="#2b8ae0"/><path d="M7-20Q14-18 12-8" stroke="#37424c" stroke-width="2" fill="none"/></g><g transform="translate(473 80) scale(0.7 0.7)"><path d="M-23-5Q-24-11-17-12L-12-19Q-10-21-6-21H5Q9-21 12-18L17-12Q24-11 24-6V-4H-23Z" fill="#2f7fc1"/><path d="M-10-13L-7-18.500H-1V-13ZM1-13V-18.500H5Q7.500-18.500 9.500-16.500L12.500-13Z" fill="#dff1fb"/><path d="M-23-7H24" stroke="#000" stroke-opacity=".12"/><rect x="20" y="-10.500" width="4" height="2.500" rx="1" fill="#fff3b0"/><rect x="-23.500" y="-10" width="3" height="2.500" rx="1" fill="#d8453a"/><circle cx="-12" cy="-4" r="4.600" fill="#22272c"/><circle cx="13" cy="-4" r="4.600" fill="#22272c"/><circle cx="-12" cy="-4" r="2" fill="#c3c9ce"/><circle cx="13" cy="-4" r="2" fill="#c3c9ce"/></g>`;
const GROUND = `<rect y="80" width="520" height="10" fill="#6a737b"/><path d="M20 80L14 90" stroke="#f2f4f5" stroke-width="1.700"/><path d="M52 80L46 90" stroke="#f2f4f5" stroke-width="1.700"/><path d="M84 80L78 90" stroke="#f2f4f5" stroke-width="1.700"/><path d="M116 80L110 90" stroke="#f2f4f5" stroke-width="1.700"/><path d="M148 80L142 90" stroke="#f2f4f5" stroke-width="1.700"/><path d="M180 80L174 90" stroke="#f2f4f5" stroke-width="1.700"/><path d="M212 80L206 90" stroke="#f2f4f5" stroke-width="1.700"/><path d="M244 80L238 90" stroke="#f2f4f5" stroke-width="1.700"/><path d="M276 80L270 90" stroke="#f2f4f5" stroke-width="1.700"/><path d="M308 80L302 90" stroke="#f2f4f5" stroke-width="1.700"/><path d="M340 80L334 90" stroke="#f2f4f5" stroke-width="1.700"/><path d="M372 80L366 90" stroke="#f2f4f5" stroke-width="1.700"/><path d="M404 80L398 90" stroke="#f2f4f5" stroke-width="1.700"/><path d="M436 80L430 90" stroke="#f2f4f5" stroke-width="1.700"/><path d="M468 80L462 90" stroke="#f2f4f5" stroke-width="1.700"/><path d="M500 80L494 90" stroke="#f2f4f5" stroke-width="1.700"/>`;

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
    return `<div class="banner ${model.level}${night ? ' night' : ''}${(model.flags || []).map((flag) => ` f-${flag}`).join('')}"><svg class="scene" viewBox="0 0 520 80" aria-hidden="true">${SCENE}</svg><svg class="gnd" viewBox="0 0 520 10" aria-hidden="true">${[0, -520, -1040].map((x) => `<g transform="translate(${x} -80)">${GROUND}</g>`).join('')}</svg>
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
  .banner { position: relative; height: 90px; overflow: hidden; background: linear-gradient(#cfeaf6, #e9f6ee); --bt: #10273b; --bs: #33495c; --ic: color-mix(in srgb, var(--c) 80%, #10273b); --sw: 240px; --sc: 1; }
  .banner.night { background: linear-gradient(#0e1b30, #1d3441); --bt: #fff; --bs: #d5dde6; --ic: color-mix(in srgb, var(--c) 60%, #fff); }
  .scene { position: absolute; right: 0; bottom: 10px; width: 520px; height: 80px; overflow: visible; transform: scale(var(--sc)); transform-origin: 100% 100%; }
  .gnd { position: absolute; right: 0; bottom: 0; width: 520px; height: 10px; overflow: visible; }
  .night :is(.scene, .gnd) { filter: brightness(.62) saturate(.9); }
  .banner .n { display: none; } .night .n { display: inline; } .night .d { display: none; }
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
