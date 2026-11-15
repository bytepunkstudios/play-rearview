document.addEventListener('DOMContentLoaded', () => {
    // Header Scroll Effect
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Reveal Animations on Scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing after reveal
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Target elements for reveal
    const revealElements = document.querySelectorAll('.reveal-text, .reveal-item');
    revealElements.forEach(el => observer.observe(el));

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Parallax effect for hero
    const hero = document.getElementById('hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                hero.style.backgroundPositionY = (scrolled * 0.5) + 'px';
            }
        });
    }

    // Initial reveal for hero content (since it's at the top)
    setTimeout(() => {
        const heroReveals = document.querySelectorAll('#hero .reveal-text');
        heroReveals.forEach(el => el.classList.add('active'));
    }, 100);

    // --- Language Selector Logic ---
    const translations = {
        en: {
            "patch-eyebrow": "Updates",
            "patch-title": "Patch <span class=\"highlight\">Notes</span>",
            "patch-back-home": "Back home",
            "patch-feature-type": "BETA DEVELOPMENT",
            "patch-feature-title": "The beta keeps growing",
            "patch-feature-copy": "New mechanics, gameplay improvements, and content that prepares the ground for future expansions.",
            "patch-feature-date": "May 7, 2026",
            "patch-read-more": "Read more",
            "patch-card1-type": "Map",
            "patch-card1-title": "Summit Valley",
            "patch-card1-copy": "Abandoned suburbs with alternate routes, transport portals, and more dynamic combat.",
            "patch-card1-date": "May 7, 2026",
            "patch-card2-type": "Balance",
            "patch-card2-title": "More agile drivers in combat",
            "patch-card2-copy": "Driving, response, stability, and control improvements during intense combat situations.",
            "patch-card2-date": "May 7, 2026",
            "patch-card3-type": "System",
            "patch-card3-title": "Mini Abilities",
            "patch-card3-copy": "Choose between Shock and Shield to change the outcome of combat depending on the situation.",
            "patch-card3-date": "May 7, 2026",
            "patch-card4-type": "Vehicles",
            "patch-card4-title": "Makoto joins the game",
            "patch-card4-copy": "Visual improvements, driver optimization, and Makoto, the first motorcycle available.",
            "patch-card4-date": "May 7, 2026",
            "label-related": "RELATED DRIVERS",
            "drivers-title": "SELECT YOUR <span class=\"highlight\">DRIVER</span>",
            "drivers-subtitle": "MEET THE DRIVERS OF REARVIEW",
            "filter-btn": "FILTER",
            "filter-role": "BY ROLE",
            "filter-az": "A-Z",
            "filter-za": "Z-A",
            "filter-random": "RANDOM",
            "label-role": "ROLE:",
            "label-origin": "ORIGIN:",
            "label-stats": "DRIVER STATS",
            "detail-back": "Patch notes",
            "detail-hero-title": "The beta keeps growing",
            "detail-hero-copy": "The beta keeps growing and evolving with new mechanics, gameplay improvements, and a lot of new content.",
            "detail-nav-overview": "Overview",
            "detail-nav-balance": "Balance",
            "detail-nav-abilities": "Mini Abilities",
            "detail-nav-vehicles": "Vehicles",
            "detail-overview-p": "This update brings important changes to combat, mobility, and exploration while preparing the ground for everything coming in future expansions.",
            "detail-new-map": "New map",
            "detail-summit-p1": "Welcome to Summit Valley, the rebels' first contact with the outside.",
            "detail-summit-p2": "Set in a huge abandoned suburban area, this new map focuses on wider spaces, alternate routes, and much more intense and dynamic combat.",
            "detail-main-news": "Main additions",
            "detail-summit-li1": "Destructible objects distributed across different areas of the map.",
            "detail-summit-li2": "Transport portals to move quickly between strategic points.",
            "detail-summit-li3": "New environmental elements that make matches more immersive.",
            "detail-summit-li4": "Better combat pacing and conflict zone distribution.",
            "detail-summit-li5": "New elevated points and secondary routes for aggressive or tactical players.",
            "detail-summit-li6": "Lighting and environmental effect adjustments to reinforce the stage's visual identity.",
            "detail-summit-p3": "Summit Valley marks the beginning of a new stage for the game and will be the main setting for upcoming tests and events.",
            "detail-map-quote": "Abandoned suburbs where chaos never rests.",
            "detail-map-p1": "The blocked roads into the city turn Summit Valley into an unpredictable zone where every match can unfold in a completely different way.",
            "detail-map-p2": "The map was designed for both quick fights and long pursuits, letting players use shortcuts, cover, and escape routes at any moment.",
            "detail-map-p3": "New environmental details and interactive structures also make the space feel more alive and dynamic during matches.",
            "detail-balance-p1": "We made multiple improvements to vehicle handling and response to create a smoother, faster, and more satisfying experience.",
            "detail-main-changes": "Main changes",
            "detail-balance-li1": "Better response in tight turns.",
            "detail-balance-li2": "More natural acceleration feel.",
            "detail-balance-li3": "Stability tuning during impacts and collisions.",
            "detail-balance-li4": "Greater vehicle control during intense combat situations.",
            "detail-balance-li5": "Smoother transitions between speed, braking, and drifting.",
            "detail-balance-p2": "The goal is to make every encounter feel smoother and more dynamic.",
            "detail-abilities-p1": "Mini Abilities arrive as a system designed to add more strategic variety to every match.",
            "detail-abilities-p2": "Before the match starts, each player can now choose between two special abilities capable of changing the outcome of a fight depending on the situation.",
            "detail-shock-p": "A short-range electric discharge that temporarily paralyzes nearby enemies, reducing their mobility and leaving them vulnerable for a few seconds.",
            "detail-ideal-for": "Ideal for:",
            "detail-shock-li1": "Ambushes.",
            "detail-shock-li2": "Cutting pursuits.",
            "detail-shock-li3": "Starting aggressive attacks.",
            "detail-shield-p": "Generates a temporary shield that blocks part of the damage received by the vehicle for a short time.",
            "detail-shield-li1": "Escaping dangerous situations.",
            "detail-shield-li2": "Resisting enemy attacks.",
            "detail-shield-li3": "Surviving intense fights.",
            "detail-abilities-p3": "This system will continue expanding in future updates with new abilities and additional improvements.",
            "detail-vehicles-title": "Vehicle update",
            "detail-vehicles-p1": "We also made visual and optimization improvements to several vehicles while adding a new category to the game.",
            "detail-changes-made": "Changes made",
            "detail-vehicles-li1": "Sprayer now has a lighter and more stylized model, improving both its appearance and general performance.",
            "detail-vehicles-li2": "Breakway was replaced by a more optimized version to improve stability and performance during matches.",
            "detail-vehicles-li3": "Makoto was added as the first motorcycle available in the game.",
            "detail-makoto-p": "Makoto introduces a completely different driving style focused on:",
            "detail-makoto-li1": "Higher speed.",
            "detail-makoto-li2": "More aggressive mobility.",
            "detail-makoto-li3": "Superior maneuverability.",
            "detail-makoto-li4": "Greater risk in direct fights.",
            "detail-vehicles-p2": "The arrival of motorcycles opens new possibilities for future mechanics and playstyles.",
            "support-title": "SUPPORT THE <span class=\"highlight\">PROJECT</span>",
            "support-subtitle": "HELP US GROW AND IMPROVE THE GAME",
            "support-p1": "Rearview is a project driven by passion. Your contributions directly help us maintain high-performance servers, improve gameplay mechanics, and develop new content for our community.",
            "support-btn": "Donate with PayPal",
        },
        es: {
            "patch-eyebrow": "Actualizaciones",
            "patch-title": "Notas de <span class=\"highlight\">Parche</span>",
            "patch-back-home": "Volver al inicio",
            "patch-feature-type": "BETA DEVELOPMENT",
            "patch-feature-title": "La beta sigue creciendo",
            "patch-feature-copy": "Nuevas mecanicas, mejoras jugables y contenido para preparar el terreno de futuras expansiones.",
            "patch-feature-date": "7 de mayo de 2026",
            "patch-read-more": "Leer mas",
            "patch-card1-type": "Mapa",
            "patch-card1-title": "Summit Valley",
            "patch-card1-copy": "Suburbios abandonados con rutas alternativas, portales de transporte y combates mas dinamicos.",
            "patch-card1-date": "7 de mayo de 2026",
            "patch-card2-type": "Balance",
            "patch-card2-title": "Pilotos mas agiles en combate",
            "patch-card2-copy": "Mejoras de conduccion, respuesta, estabilidad y control durante situaciones de combate intenso.",
            "patch-card2-date": "7 de mayo de 2026",
            "patch-card3-type": "Sistema",
            "patch-card3-title": "Mini Habilidades",
            "patch-card3-copy": "Elige entre Shock y Shield para cambiar el resultado de un combate segun la situacion.",
            "patch-card3-date": "7 de mayo de 2026",
            "patch-card4-type": "Vehiculos",
            "patch-card4-title": "Makoto llega al juego",
            "patch-card4-copy": "Mejoras visuales, optimizacion de pilotos y Makoto, la primera motocicleta disponible.",
            "patch-card4-date": "7 de mayo de 2026",
            "label-related": "DRIVERS RELACIONADOS",
            "drivers-title": "SELECCIONA TU <span class=\"highlight\">PILOTO</span>",
            "drivers-subtitle": "CONOCE A LOS PILOTOS DE REARVIEW",
            "filter-btn": "FILTRAR",
            "filter-role": "POR ROL",
            "filter-az": "A-Z",
            "filter-za": "Z-A",
            "filter-random": "ALEATORIO",
            "label-role": "ROL:",
            "label-origin": "ORIGEN:",
            "label-stats": "ESTADÍSTICAS",
            "detail-back": "Notas de parche",
            "detail-hero-title": "La beta sigue creciendo",
            "detail-hero-copy": "La beta sigue creciendo y evolucionando con nuevas mecanicas, mejoras jugables y muchisimo contenido nuevo.",
            "detail-nav-overview": "Resumen",
            "detail-nav-balance": "Balance",
            "detail-nav-abilities": "Mini Habilidades",
            "detail-nav-vehicles": "Vehiculos",
            "detail-overview-p": "Esta actualizacion trae cambios importantes en combate, movilidad y exploracion, ademas de preparar el terreno para todo lo que viene en futuras expansiones del juego.",
            "detail-new-map": "Nuevo mapa",
            "detail-summit-p1": "Bienvenido a Summit Valley, el primer contacto de los rebeldes con el exterior.",
            "detail-summit-p2": "Ubicado en una enorme zona suburbana abandonada, este nuevo mapa apuesta por escenarios mas abiertos, rutas alternativas y combates mucho mas intensos y dinamicos.",
            "detail-main-news": "Novedades principales",
            "detail-summit-li1": "Objetos destruibles distribuidos por diferentes zonas del mapa.",
            "detail-summit-li2": "Portales de transporte para moverte rapidamente entre puntos estrategicos.",
            "detail-summit-li3": "Nuevos elementos ambientales que hacen las partidas mas inmersivas.",
            "detail-summit-li4": "Mejor ritmo de combate y distribucion de zonas de conflicto.",
            "detail-summit-li5": "Nuevos puntos elevados y rutas secundarias para jugadores mas agresivos o tacticos.",
            "detail-summit-li6": "Ajustes de iluminacion y efectos ambientales para reforzar la identidad visual del escenario.",
            "detail-summit-p3": "Summit Valley marca el comienzo de una nueva etapa para el juego y sera el escenario principal de las proximas pruebas y eventos.",
            "detail-map-quote": "Suburbios abandonados donde el caos nunca descansa.",
            "detail-map-p1": "Las calles bloqueadas a la ciudad convierten a Summit Valley en una zona impredecible, donde cada partida puede desarrollarse de forma completamente distinta.",
            "detail-map-p2": "El mapa fue disenado para ofrecer tanto enfrentamientos rapidos como persecuciones largas, permitiendo aprovechar atajos, coberturas y rutas de escape en todo momento.",
            "detail-map-p3": "Ademas, se anadieron nuevos detalles ambientales y estructuras interactivas para hacer el entorno mucho mas vivo y dinamico durante las partidas.",
            "detail-balance-p1": "Realizamos multiples mejoras en la conduccion y respuesta de los vehiculos para lograr una experiencia mucho mas fluida, rapida y satisfactoria.",
            "detail-main-changes": "Cambios principales",
            "detail-balance-li1": "Mejor respuesta en curvas cerradas.",
            "detail-balance-li2": "Sensacion de aceleracion mas natural.",
            "detail-balance-li3": "Ajustes de estabilidad durante impactos y colisiones.",
            "detail-balance-li4": "Mayor control del vehiculo en situaciones de combate intenso.",
            "detail-balance-li5": "Transiciones mas suaves entre velocidad, frenado y derrapes.",
            "detail-balance-p2": "El objetivo es que cada enfrentamiento se sienta más fluido y dinámico.",
            "detail-abilities-p1": "Llegan las nuevas Mini Habilidades, un sistema pensado para agregar mas variedad estrategica a cada partida.",
            "detail-abilities-p2": "Ahora, antes de comenzar, cada jugador podra elegir entre dos habilidades especiales capaces de cambiar completamente el resultado de un combate dependiendo de la situacion.",
            "detail-shock-p": "Una descarga electrica de corto alcance que paraliza temporalmente a los enemigos cercanos, reduciendo su movilidad y dejandolos vulnerables durante unos segundos.",
            "detail-ideal-for": "Ideal para:",
            "detail-shock-li1": "Emboscadas.",
            "detail-shock-li2": "Cortar persecuciones.",
            "detail-shock-li3": "Iniciar ataques agresivos.",
            "detail-shield-p": "Genera un escudo temporal que bloquea parte del dano recibido por el vehiculo durante unos instantes.",
            "detail-shield-li1": "Escapar de situaciones peligrosas.",
            "detail-shield-li2": "Resistir ataques enemigos.",
            "detail-shield-li3": "Sobrevivir durante enfrentamientos intensos.",
            "detail-abilities-p3": "Este sistema seguira expandiendose en futuras actualizaciones con nuevas habilidades y mejoras adicionales.",
            "detail-vehicles-title": "Actualizacion de vehiculos",
            "detail-vehicles-p1": "Tambien realizamos mejoras visuales y de optimizacion en distintos vehiculos, ademas de incorporar una nueva categoria al juego.",
            "detail-changes-made": "Cambios realizados",
            "detail-vehicles-li1": "Sprayer ahora cuenta con un modelo mas ligero y estilizado, mejorando tanto su apariencia como su rendimiento general.",
            "detail-vehicles-li2": "Breakway fue reemplazado por una version mas optimizada para mejorar estabilidad y desempeno durante las partidas.",
            "detail-vehicles-li3": "Se anadio Makoto, la primera motocicleta disponible en el juego.",
            "detail-makoto-p": "Makoto introduce un estilo de conduccion completamente diferente, enfocado en:",
            "detail-makoto-li1": "Mayor velocidad.",
            "detail-makoto-li2": "Movilidad mas agresiva.",
            "detail-makoto-li3": "Maniobrabilidad superior.",
            "detail-makoto-li4": "Mayor riesgo en enfrentamientos directos.",
            "detail-vehicles-p2": "La llegada de motocicletas abre nuevas posibilidades para futuras mecanicas y estilos de juego.",
            "support-title": "APOYA EL <span class=\"highlight\">PROYECTO</span>",
            "support-subtitle": "AYÚDANOS A CRECER Y MEJORAR EL JUEGO",
            "support-p1": "Rearview es un proyecto impulsado por la pasión. Tus contribuciones nos ayudan directamente a mantener servidores de alto rendimiento, mejorar las mecánicas de juego y desarrollar nuevo contenido para nuestra comunidad.",
            "support-btn": "Dona con PayPal",
        },
        ja: {
            "patch-eyebrow": "アップデート",
            "patch-title": "パッチ <span class=\"highlight\">ノート</span>",
            "patch-back-home": "ホームに戻る",
            "patch-feature-type": "BETA DEVELOPMENT",
            "patch-feature-title": "進化し続けるベータ",
            "patch-feature-copy": "新しいメカニクス、ゲームプレイの改善、および将来の拡張に向けた土台を作るコンテンツ。",
            "patch-feature-date": "2026年5月7日",
            "patch-read-more": "続きを読む",
            "patch-card1-type": "マップ",
            "patch-card1-title": "サミットバレー",
            "patch-card1-copy": "別ルート、転送ポータル、およびよりダイナミックな戦闘を備えた廃墟の郊外。",
            "patch-card1-date": "2026年5月7日",
            "patch-card2-type": "バランス",
            "patch-card2-title": "戦闘中の機動性が向上",
            "patch-card2-copy": "激しい戦闘状況下でのドライビング、レスポンス、安定性、および制御の改善。",
            "patch-card2-date": "2026年5月7日",
            "patch-card3-type": "システム",
            "patch-card3-title": "ミニアビリティ",
            "patch-card3-copy": "状況に応じてShockとShieldを使い分け、戦闘の結果を変えよう。",
            "patch-card3-date": "2026年5月7日",
            "patch-card4-type": "車両",
            "patch-card4-title": "Makotoが参戦",
            "patch-card4-copy": "ビジュアルの改善、パイロットの最適化、刻々と変化する環境に応じたMakotoの初登場。",
            "patch-card4-date": "2026年5月7日",
            "label-related": "関連ドライバー",
            "drivers-title": "<span class=\"highlight\">ドライバー</span>を選択せよ",
            "drivers-subtitle": "REARVIEWのドライバーを知ろう",
            "filter-btn": "フィルター",
            "filter-role": "ロール別",
            "filter-az": "A-Z順",
            "filter-za": "Z-A順",
            "filter-random": "ランダム",
            "label-role": "ロール:",
            "label-origin": "出身:",
            "label-stats": "ドライバーステータス",
            "detail-back": "パッチノート",
            "detail-hero-title": "進化し続けるベータ",
            "detail-hero-copy": "ベータは新しいメカニクス、ゲームプレイの改善、そして多くの新しいコンテンツとともに成長し、進化し続けています。",
            "detail-nav-overview": "概要",
            "detail-nav-balance": "バランス",
            "detail-nav-abilities": "ミニアビリティ",
            "detail-nav-vehicles": "車両",
            "detail-overview-p": "このアップデートでは、戦闘、機動性、探索に重要な変更を加え、将来の拡張に向けた準備を整えています。",
            "detail-new-map": "新マップ",
            "detail-summit-p1": "サミットバレーへようこそ。反乱軍が外部と接触する最初の拠点です。",
            "detail-summit-p2": "広大な廃墟の郊外を舞台にしたこの新マップは、より広いスペース、代替ルート、そして非常に激しくダイナミックな戦闘に焦点を当てています。",
            "detail-main-news": "主な追加内容",
            "detail-summit-li1": "マップ内の各エリアに配置された破壊可能なオブジェクト。",
            "detail-summit-li2": "戦略的ポイント間を素早く移動できる転送ポータル。",
            "detail-summit-li3": "マッチの没入感を高める新しい環境要素。",
            "detail-summit-li4": "戦闘のペース調整と紛争地帯の配置改善。",
            "detail-summit-li5": "アグレッシブまたはタクティカルなプレイヤー向けの新しい高台とセカンダリルート。",
            "detail-summit-li6": "ステージの視覚的アイデンティティを強化するための照明と環境効果の調整。",
            "detail-summit-p3": "サミットバレーはゲームの新しいステージの始まりであり、今後のテストやイベントのメイン設定となります。",
            "detail-map-quote": "混沌が眠ることのない廃墟の郊外。",
            "detail-map-p1": "都市への封鎖された道路により、サミットバレーはすべてのマッチが完全に異なる方法で展開される予測不能なゾーンとなります。",
            "detail-map-p2": "マップは素早い戦闘 y 長い追跡の両方に対応するように設計されており、プレイヤーはいつでもショートカット、カバー、逃走ルートを利用できます。",
            "detail-map-p3": "新しい環境の詳細とインタラクティブな構造により、マッチ中の空間がより生き生きとダイナミックに感じられるようになりました。",
            "detail-balance-p1": "車両のハンドリングとレスポンスに複数の改善を加え、よりスムーズで速く、満足度の高い体験を実現しました。",
            "detail-main-changes": "主な変更点",
            "detail-balance-li1": "急カーブでのレスポンス向上。",
            "detail-balance-li2": "より自然な加速感。",
            "detail-balance-li3": "衝撃や衝突時の安定性調整。",
            "detail-balance-li4": "激しい戦闘状況での車両制御性の向上。",
            "detail-balance-li5": "スピード、ブレーキ、ドリフト間のよりスムーズな遷移。",
            "detail-balance-p2": "すべての戦闘をよりスムーズでダイナミックにすることが目標です。",
            "detail-abilities-p1": "ミニアビリティは、各マッチに戦略的多様性を加えるために設計されたシステムとして登場します。",
            "detail-abilities-p2": "マッチ開始前に、プレイヤーは状況に応じて戦闘の結果を変えることができる2つの特殊能力から1つを選択できるようになります。",
            "detail-shock-p": "近くの敵を一時的に麻痺させ、機動性を低下させて数秒間無防備にする近距離放電。",
            "detail-ideal-for": "次のような場面に最適です：",
            "detail-shock-li1": "待ち伏せ。",
            "detail-shock-li2": "追跡の阻止。",
            "detail-shock-li3": "アグレッシブな攻撃の開始。",
            "detail-shield-p": "車両が受けるダメージの一部を短時間ブロックする一時的なシールドを生成します。",
            "detail-shield-li1": "危険な状況からの脱出。",
            "detail-shield-li2": "敵の攻撃への抵抗。",
            "detail-shield-li3": "激しい戦闘での生存。",
            "detail-abilities-p3": "このシステムは、今後のアップデートで新しい能力や追加の改善とともに拡張され続けます。",
            "detail-vehicles-title": "車両のアップデート",
            "detail-vehicles-p1": "いくつかの車両に視覚的および最適化の改善を加え、ゲームに新しいカテゴリーを追加しました。",
            "detail-changes-made": "加えられた変更",
            "detail-vehicles-li1": "Sprayerのモデルがより軽くスタイリッシュになり、外観と全体的なパフォーマンスの両方が向上しました。",
            "detail-vehicles-li2": "Breakwayは、マッチ中の安定性とパフォーマンスを向上させるために、より最適化されたバージョンに置き換えられました。",
            "detail-vehicles-li3": "ゲーム初のオートバイとしてMakotoが追加されました。",
            "detail-makoto-p": "Makotoは、以下に焦点を当てた全く異なるドライビングスタイルを導入します：",
            "detail-makoto-li1": "より高いスピード。",
            "detail-makoto-li2": "よりアグレッシブな機動性。",
            "detail-makoto-li3": "優れた操作性。",
            "detail-makoto-li4": "直接戦闘における高いリスク。",
            "detail-vehicles-p2": "オートバイの登場は、将来のメカニクスやプレイスタイルの新しい可能性を切り開きます。",
            "support-title": "プロジェクトを<span class=\"highlight\">サポート</span>する",
            "support-subtitle": "ゲームの成長と改善にご協力ください",
            "support-p1": "Rearviewは情熱によって推進されているプロジェクトです。皆様のご寄付は、高性能サーバーの維持、ゲームプレイメカニクスの向上、およびコミュニティ向けの新しいコンテンツの開発に直接役立てられます。",
            "support-btn": "PayPalで寄付する",
        }
    };

    const langBtn = document.getElementById('lang-btn');
    const langDropdown = document.getElementById('lang-dropdown');
    const currentLangText = document.getElementById('current-lang');
    const langOptions = document.querySelectorAll('.lang-option');

    // Toggle dropdown
    langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle('active');
    });

    // Close dropdown on click outside
    document.addEventListener('click', () => {
        langDropdown.classList.remove('active');
    });

    let activeLang = 'en';

    // --- Filter System Logic ---
    const filterBtn = document.getElementById('filter-btn');
    const filterDropdown = document.getElementById('filter-dropdown');
    const filterOptions = document.querySelectorAll('.filter-option');
    const driversGrid = document.getElementById('drivers-grid');
    // Store original cards to restore them
    let driverCards = [];
    if (driversGrid) {
        driverCards = Array.from(driversGrid.querySelectorAll('.driver-card'));
    }

    if (filterBtn && filterDropdown && driversGrid) {
        // Toggle Dropdown
        filterBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            filterDropdown.classList.toggle('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', () => {
            filterDropdown.classList.remove('active');
        });

        // Sorting Logic
        filterOptions.forEach(option => {
            option.addEventListener('click', () => {
                const sortType = option.dataset.sort;
                sortDrivers(sortType);
                const icon = '<i class="fa-solid fa-filter"></i>';
                // Update button text but keep icon
                filterBtn.innerHTML = `${icon} ${option.innerText}`;
            });
        });

        function sortDrivers(type) {
            // Remove existing separators
            const separators = document.querySelectorAll('.role-separator');
            separators.forEach(sep => sep.remove());

            // Reset grid layout (default 6 columns)
            driversGrid.style.display = 'grid';
            driversGrid.style.gridTemplateColumns = 'repeat(6, 1fr)';
            driversGrid.style.alignContent = 'start';

            let sortedCards = [...driverCards];

            if (type === 'az') {
                sortedCards.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name));
            } else if (type === 'za') {
                sortedCards.sort((a, b) => b.dataset.name.localeCompare(a.dataset.name));
            } else if (type === 'random') {
                sortedCards.sort(() => Math.random() - 0.5);
            } else if (type === 'role') {
                sortByRole();
                return; // Special handling for role
            }

            // Append sorted cards back to grid
            driversGrid.innerHTML = '';
            sortedCards.forEach((card, index) => {
                // Reset animation
                card.style.animationDelay = `${index * 0.1}s`;
                card.classList.remove('reveal-item');
                void card.offsetWidth; // Trigger reflow
                card.classList.add('reveal-item');
                driversGrid.appendChild(card);
            });
        }

        function sortByRole() {
            driversGrid.innerHTML = '';
            // Change grid to 3 columns to allow separators to span nicely and group items
            // Or better: Use 6 columns but use full-width separators

            // Group by Role
            const roles = {
                'DPS': [],
                'Tank': [],
                'Support': []
            };

            driverCards.forEach(card => {
                const role = card.dataset.role;
                if (roles[role]) roles[role].push(card);
            });

            for (const [role, cards] of Object.entries(roles)) {
                const separator = document.createElement('div');
                separator.className = 'role-separator reveal-item';
                separator.innerHTML = `<h2>${role}</h2>`;
                separator.style.gridColumn = '1 / -1';
                driversGrid.appendChild(separator);

                cards.forEach((card, index) => {
                    card.classList.remove('reveal-item');
                    void card.offsetWidth;
                    card.style.animationDelay = `${index * 0.1}s`;
                    card.classList.add('reveal-item');
                    driversGrid.appendChild(card);
                });
            }
        }
    }

    const setLanguage = (lang) => {
        activeLang = translations[lang] ? lang : 'en';
        localStorage.setItem('preferredLang', activeLang);
        if (currentLangText) currentLangText.textContent = activeLang.toUpperCase();

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[activeLang] && translations[activeLang][key]) {
                el.innerHTML = translations[activeLang][key];
            }
        });

        document.documentElement.lang = activeLang;
        renderPatchNotesFeed();
    };

    let patchNotesFeed = null;

    const setText = (root, selector, value) => {
        const element = root.querySelector(selector);
        if (element && value) {
            element.textContent = value;
        }
    };

    const localizePatchNote = (note) => {
        if (activeLang === 'en') {
            return {
                ...note,
                type: note.type_en || note.type,
                title: note.title_en || note.title,
                date: note.date_en || note.date,
                summary: note.summary_en || note.summary
            };
        }
        if (activeLang === 'ja') {
            return {
                ...note,
                type: note.type_ja || note.type,
                title: note.title_ja || note.title,
                date: note.date_ja || note.date,
                summary: note.summary_ja || note.summary
            };
        }
        return note;
    };

    const renderPatchCard = (card, note) => {
        if (!card || !note) return;
        if (note.url) {
            card.dataset.patchUrl = note.url;
        }
        setText(card, '.patch-type', note.type);
        setText(card, 'h3', note.title);
        setText(card, 'p', note.summary);
        setText(card, 'time', note.date);
    };

    function renderPatchNotesFeed() {
        if (!patchNotesFeed || !Array.isArray(patchNotesFeed.items) || patchNotesFeed.items.length === 0) {
            return;
        }

        const items = patchNotesFeed.items.map(localizePatchNote);
        const feature = document.querySelector('.patch-feature');
        if (feature && items[0]) {
            const featureImage = feature.querySelector('.patch-feature-media img');
            if (featureImage && items[0].image) {
                featureImage.src = items[0].image;
            }
            if (items[0].url) {
                feature.dataset.patchUrl = items[0].url;
                const readMore = feature.querySelector('.patch-meta a');
                if (readMore) readMore.href = items[0].url;
            }
            setText(feature, '.patch-type', items[0].type);
            setText(feature, 'h2, h3', items[0].title);
            setText(feature, 'p', items[0].summary);
            setText(feature, '.patch-meta span', items[0].date);
        }

        document.querySelectorAll('#latest-patches .patch-grid').forEach(grid => {
            const cards = Array.from(grid.querySelectorAll('.patch-card'));
            items.slice(1, 4).forEach((note, index) => renderPatchCard(cards[index], note));
        });

        document.querySelectorAll('#patch-notes .patch-grid').forEach(grid => {
            const cards = Array.from(grid.querySelectorAll('.patch-card'));
            items.slice(1, 7).forEach((note, index) => renderPatchCard(cards[index], note));
        });
    }

    document.addEventListener('click', (event) => {
        const patchItem = event.target.closest('[data-patch-url]');
        if (!patchItem || event.target.closest('a')) return;
        window.location.href = patchItem.dataset.patchUrl;
    });

    document.querySelectorAll('[data-patch-url]').forEach(item => {
        item.setAttribute('role', 'link');
        item.tabIndex = 0;
        item.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                window.location.href = item.dataset.patchUrl;
            }
        });
    });

    langOptions.forEach(option => {
        option.addEventListener('click', () => {
            const lang = option.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    const getBestLanguage = () => {
        const saved = localStorage.getItem('preferredLang');
        if (saved) return saved;

        const browserLang = navigator.language.split('-')[0];
        return translations[browserLang] ? browserLang : 'en';
    };

    setLanguage(getBestLanguage());

    if (document.querySelector('#latest-patches, #patch-notes')) {
        fetch('patch-notes.json', { cache: 'no-store' })
            .then(response => response.ok ? response.json() : null)
            .then(data => {
                if (!data) return;
                patchNotesFeed = data;
                renderPatchNotesFeed();
            })
            .catch(() => {
                // Static fallback content remains visible if the feed cannot be loaded.
            });
    }

    // --- Driver Overlay Logic ---
    const driversData = {
        'breakway': {
            realName: "RYLAN",
            alias: "BREAKWAY",
            role: "DPS",
            origin: "?",
            originCode: "",
            bio: "Born in the industrial ruins of NovaTerra, Rylan is a rebel forged among scrap metal and illegal circuits. His life is a frantic race to discover the fate of his parents, who vanished under the shadow of Black Dawn. A clandestine runner and demolition derby pilot, he drives a machine reconstructed from stolen parts—a symbol of resistance roaring against the darkness.",
            bio_es: "Nacido en las ruinas industriales de NovaTerra, Rylan es un rebelde forjado entre chatarra y circuitos ilegales. Su vida es una carrera frenética por descubrir el destino de sus padres, desaparecidos bajo la sombra de Black Dawn. Como corredor clandestino y piloto de demolición, conduce una máquina reconstruida con piezas robadas: un símbolo de resistencia que ruge contra la oscuridad.",
            bio_ja: "NovaTerraの工業地帯で育った反乱者ライランは、Black Dawnの影で失踪した両親の行方を探している。盗んだ部品から組み上げた車は、彼の抵抗の象徴だ。",
            stats: { speed: 95, defense: 40, utility: 60 },
            image: "Breakwayprofile.png",
            related: ['sneaky']
        },
        'sneaky': {
            realName: "ASTRID SOLBERG",
            alias: "SNEAKY",
            role: "DPS",
            origin: "Norway",
            originCode: "no",
            bio: "Exiled to NovaTerra as a child, Astrid grew up in the shadow of a past she never understood. Her only link to her family was a vintage Corvette Stingray her father taught her to rebuild. After his mysterious disappearance—linked to Black Dawn—she accidentally activated a biomechanical parasite that fused with her spine. Now, with the power of invisibility, she hunts the organization that stole her world.",
            bio_es: "Exiliada a NovaTerra siendo niña, Astrid creció bajo la sombra de un pasado que nunca comprendió. Su único vínculo familiar era un Corvette Stingray que su padre le enseñó a reconstruir. Tras su misteriosa desaparición vinculada a Black Dawn, activó por error un parásito biomecánico que se fundió con su médula. Ahora, con el poder de la invisibilidad, caza a la organización que le arrebató su mundo.",
            bio_ja: "幼い頃にNovaTerraへ追放されたアストリッドは、父の失踪後、脊髄に融合する生体機械寄生体を起動してしまう。透明になる力を得た彼女は、Black Dawnを追う。",
            stats: { speed: 90, defense: 30, utility: 80 },
            image: "Sneakyprofile.png",
            related: ['breakway', 'welfare']
        },
        'deadloader': {
            realName: "ROEL HOEKSTRA",
            alias: "DEADLOADER",
            role: "TANK",
            role_ja: "タンク",
            origin: "Netherlands",
            originCode: "nl",
            bio: "Leader of 'The Stompers', Roel commands a band of urban mercenaries hiding their criminality behind security contracts. He embodies the classic rugged biker, but his mount is an engineering aberration: a militarized Front-End Loader. After a brutal betrayal, he turned his beast of steel into an extension of his fury. They say the loader's bucket 'speaks' through the crushed metal of those who sold secrets to Black Dawn.",
            bio_es: "Líder de 'Los Stompers', Roel comanda una banda de mercenarios urbanos que ocultan su criminalidad tras contratos de seguridad. Encarna al rudo motorista clásico, pero su montura es una aberración de ingeniería: un Front-End Loader militarizado. Tras una traición, convirtió a su bestia de acero en una extensión de su furia. Dicen que la pala de su cargadora 'habla' a través del metal retorcido de quienes vendieron secretos a Black Dawn.",
            bio_ja: "都市の傭兵団ストンパーズを率いるロエルは、軍用に改造したフロントエンドローダーを操る。裏切りを経て、彼の鋼鉄の重機は怒りの化身となった。",
            stats: { speed: 50, defense: 98, utility: 40 },
            image: "Deadloaderprofile.png",
            related: ['sprayer', 'breakway']
        },
        'juggernaut': {
            realName: "ISABEL RODRÍGUEZ",
            alias: "JUGGERNAUT",
            role: "TANK",
            role_ja: "タンク",
            origin: "Colombia",
            originCode: "co",
            bio: "Hired by Black Dawn to escort high-value Aureon shipments, Isabel is a Cybrid: an illegal fusion of flesh and metal. Capable of transforming her arms into living weapons, her true power is unleashed behind the wheel of her militarized Semi Truck. Thanks to her implants, she can physically integrate with the vehicle, becoming an impenetrable iron titan. She doesn't just drive a war machine; she IS the machine.",
            bio_es: "Contratada por Black Dawn para escoltar cargamentos de Aureon, Isabel es una Cybrid: una fusión ilegal de carne y metal. Capaz de transformar sus brazos en armas vivas, su verdadera potencia se desata al volante de su Semi Truck militarizado. Gracias a sus implantes, puede integrarse físicamente con el vehículo, convirtiéndose en un titán de hierro impenetrable. Ella no conduce una máquina de guerra; ella ES la máquina.",
            bio_ja: "Black DawnのAureon輸送を護衛するイザベルは、肉体と機械が融合したサイブリッド。軍用セミトラックと一体化し、鉄の巨人となる。",
            stats: { speed: 60, defense: 90, utility: 50 },
            image: "Juggernautprofile.png",
            related: ['deadloader', 'sneaky', 'breakway']
        },
        'sprayer': {
            realName: "HANS WEISS",
            alias: "SPRAYER",
            role: "SUPPORT",
            role_ja: "サポート",
            origin: "Switzerland",
            originCode: "ch",
            bio: "The most sadistic face of Black Dawn. Agent Sprayer is a military scientist whose cruelty is matched only by his genius. To him, life is a simple variable; his labs are graveyards for forbidden experiments. He drives a Porsche Carrera GT—the 'widowmaker'—modified with biotechnical injection systems and chemical weaponry. In his world, medicine doesn't heal: it only perfects destruction.",
            bio_es: "El rostro más sádico de Black Dawn. El Agente Sprayer es un científico militar cuya crueldad solo es igualada por su genio. Para él, la vida es una simple variable; sus laboratorios son cementerios de experimentos prohibidos. Conduce un Porsche Carrera GT —el 'asesino'— modificado con sistemas de inyección biotécnica y armamento químico. En su mundo, la medicina no cura: solo perfecciona la destrucción.",
            bio_ja: "Black Dawnの軍事科学者ハンスは、禁じられた実験に没頭する。生体技術の注入装置と化学兵器を備えたポルシェ・カレラGTを操る。",
            stats: { speed: 70, defense: 60, utility: 95 },
            image: "Sprayerprofile.png",
            related: ['breakway', 'sneaky', 'deadloader', 'juggernaut', 'welfare']
        },
        'welfare': {
            realName: "YUN MING",
            alias: "WELFARE",
            role: "SUPPORT",
            role_ja: "サポート",
            origin: "Singapore",
            originCode: "sg",
            bio: "A reformed Black Dawn agent who abandoned the organization after awakening to the horror of her crimes. She transformed from a cold figure into a compassionate healer. Using Aureon-based technology, she modified a vintage Cadillac into a mobile sanctuary capable of repairing metal and accelerating biological healing. Now she travels the roads as a beacon of hope, hiding from the shadow that still hunts her.",
            bio_es: "Ex-agente de Black Dawn que abandonó la organización tras despertar ante el horror de sus crímenes. Se transformó en una sanadora compasiva, modificando un Cadillac antiguo con tecnología basada en Aureon para crear un santuario móvil capaz de reparar metal y sanar heridas. Ahora recorre las carreteras como un faro de esperanza, ocultándose de la sombra que aún la persigue.",
            bio_ja: "元Black Dawnのエージェント、ユン・ミンは組織を離れ、人々を癒やす道を選んだ。Aureon技術で改造したキャデラックとともに、追跡を逃れながら旅を続ける。",
            stats: { speed: 65, defense: 70, utility: 85 },
            image: "Welfareprofile.png",
            related: ['sneaky']
        }
    };

    const overlay = document.getElementById('driver-overlay');
    const closeBtn = document.querySelector('.close-overlay-btn');
    let previousFocus = null;
    if (overlay) overlay.setAttribute('aria-hidden', 'true');

    // UI Elements
    const oName = document.getElementById('overlay-name');
    const oRealName = document.getElementById('overlay-realname');
    const oRole = document.getElementById('overlay-role');
    const oOrigin = document.getElementById('overlay-origin');
    const oBio = document.getElementById('overlay-bio');
    const oImage = document.getElementById('overlay-image');

    // Stats
    const sSpeed = document.getElementById('stat-speed');
    const sDefense = document.getElementById('stat-defense');
    const sUtility = document.getElementById('stat-utility');

    function openOverlay(driverKey) {
        const data = driversData[driverKey];
        if (!data) return;
        if (!overlay.classList.contains('active')) previousFocus = document.activeElement;

        // Populate Data
        oName.textContent = data.alias;
        oRealName.textContent = data.realName;
        oRole.textContent = (activeLang === 'ja' && data.role_ja) ? data.role_ja : data.role;
        
        // Origin with Flag Image fallback for Windows compatibility
        if (data.originCode) {
            oOrigin.innerHTML = `${data.origin} <img src="https://flagcdn.com/w40/${data.originCode}.png" class="flag-icon" alt="${data.origin}" style="height: 14px; margin-left: 8px; vertical-align: middle;">`;
        } else {
            oOrigin.textContent = data.origin;
        }

        oBio.textContent = data[`bio_${activeLang}`] || data.bio;
        oImage.src = data.image;

        // Set Cinematic Background
        overlay.style.setProperty('--bg-url', `url('${data.image}')`);

        // Populate Related Drivers
        const relatedList = document.getElementById('related-drivers-list');
        relatedList.innerHTML = '';
        if (data.related) {
            data.related.forEach(relKey => {
                const relData = driversData[relKey];
                if (relData) {
                    const item = document.createElement('button');
                    item.type = 'button';
                    item.className = 'related-item';
                    item.innerHTML = `
                        <div class="related-circle">
                            <img src="${relData.image}" alt="${relData.alias}">
                        </div>
                        <span>${relData.alias}</span>
                    `;
                    item.onclick = () => {
                        overlay.scrollTo({ top: 0, behavior: 'smooth' });
                        openOverlay(relKey);
                    };
                    relatedList.appendChild(item);
                }
            });
        }

        // Reset bars for animation
        sSpeed.style.width = '0%';
        sDefense.style.width = '0%';
        sUtility.style.width = '0%';

        // Show Overlay
        overlay.classList.add('active');
        overlay.setAttribute('aria-hidden', 'false');
        if (closeBtn) closeBtn.focus();
        document.body.style.overflow = 'hidden'; // Prevent scrolling

        // Animate Bars
        setTimeout(() => {
            sSpeed.style.width = `${data.stats.speed}%`;
            sDefense.style.width = `${data.stats.defense}%`;
            sUtility.style.width = `${data.stats.utility}%`;
        }, 500);
    }

    function closeOverlay() {
        if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
        if (overlay) { overlay.classList.remove('active'); overlay.setAttribute('aria-hidden', 'true'); }
        document.body.style.overflow = '';
    }

    // Event Delegation for Grid (since grid is dynamic)
    if (driversGrid) {
        driversGrid.addEventListener('click', (e) => {
            const card = e.target.closest('.driver-card');
            if (card && !card.classList.contains('locked')) {
                const driverKey = card.dataset.driver;
                openOverlay(driverKey);
            }
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', closeOverlay);
    }

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay && overlay.classList.contains('active')) {
            closeOverlay();
        }
    });

    // Close on click outside content
    if (overlay) {
        overlay.addEventListener('keydown', (event) => {
            if (event.key !== 'Tab') return;
            const focusable = Array.from(overlay.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')).filter(el => !el.disabled);
            if (!focusable.length) return;
            const first = focusable[0], last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        });
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeOverlay();
        });
    }
});
