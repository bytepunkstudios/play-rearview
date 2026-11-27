// Text-only changelog for the Updates page. Newest release first.
(() => {
    const ui = {
        es: {
            docTitle: 'Novedades',
            eyebrow: 'REGISTRO DE CAMBIOS',
            title: 'NOVEDADES.',
            intro: 'Todos los añadidos, mejoras y cambios de Rearview, del juego, el sitio web y el launcher, ordenados del más reciente al más antiguo.',
            statReleases: 'ACTUALIZACIONES',
            statChanges: 'CAMBIOS',
            statLatest: 'ÚLTIMA',
            filterLabel: 'Filtrar por área',
            all: 'TODO',
            index: 'ÍNDICE',
            readFull: 'LEER LA NOTA COMPLETA',
            empty: 'No hay cambios en esta área.',
            types: { added: 'NUEVO', improved: 'MEJORA', changed: 'CAMBIO', fixed: 'CORRECCIÓN' },
            areas: { game: 'JUEGO', web: 'SITIO WEB', launcher: 'LAUNCHER' },
            changes: n => `${n} ${n === 1 ? 'cambio' : 'cambios'}`
        },
        en: {
            docTitle: 'Updates',
            eyebrow: 'CHANGELOG',
            title: 'UPDATES.',
            intro: 'Every addition, improvement and change to Rearview across the game, the website and the launcher, from newest to oldest.',
            statReleases: 'UPDATES',
            statChanges: 'CHANGES',
            statLatest: 'LATEST',
            filterLabel: 'Filter by area',
            all: 'ALL',
            index: 'INDEX',
            readFull: 'READ THE FULL NOTE',
            empty: 'No changes in this area.',
            types: { added: 'NEW', improved: 'IMPROVED', changed: 'CHANGED', fixed: 'FIXED' },
            areas: { game: 'GAME', web: 'WEBSITE', launcher: 'LAUNCHER' },
            changes: n => `${n} ${n === 1 ? 'change' : 'changes'}`
        },
        ja: {
            docTitle: '最新情報',
            eyebrow: '更新履歴',
            title: '最新情報。',
            intro: 'ゲーム、ウェブサイト、ランチャーにおけるRearviewの追加・改善・変更をすべて、新しい順にまとめています。',
            statReleases: 'アップデート',
            statChanges: '変更点',
            statLatest: '最新',
            filterLabel: 'カテゴリーで絞り込む',
            all: 'すべて',
            index: '目次',
            readFull: 'パッチノート全文を読む',
            empty: 'このカテゴリーの変更はありません。',
            types: { added: '新規', improved: '改善', changed: '変更', fixed: '修正' },
            areas: { game: 'ゲーム', web: 'ウェブサイト', launcher: 'ランチャー' },
            changes: n => `${n}件の変更`
        }
    };

    // Each item: [type, { es, en, ja }]. Groups may have an optional heading.
    const releases = [
        {
            id: '2026-11-27', date: '2026-11-27', area: 'web',
            title: { es: 'Nuevo registro de cambios', en: 'New changelog', ja: '更新履歴ページを刷新' },
            summary: {
                es: 'La sección de novedades ahora reúne en un solo lugar todo lo que ha cambiado en Rearview.',
                en: 'The updates section now gathers everything that has changed in Rearview in one place.',
                ja: '最新情報セクションで、Rearviewのすべての変更を一か所で確認できるようになりました。'
            },
            groups: [{ items: [
                ['added', { es: 'Historial completo de cambios del juego, el sitio web y el launcher, ordenado del más reciente al más antiguo.', en: 'Full history of changes to the game, website and launcher, ordered from newest to oldest.', ja: 'ゲーム、ウェブサイト、ランチャーの全変更履歴を新しい順に掲載。' }],
                ['added', { es: 'Filtros por área (juego, sitio web y launcher) e índice para saltar a cada actualización.', en: 'Filters by area (game, website and launcher) and an index to jump to each update.', ja: 'カテゴリー（ゲーム、ウェブサイト、ランチャー）での絞り込みと、各アップデートへ移動できる目次を追加。' }],
                ['improved', { es: 'Las notas de parche ahora son solo texto, más rápidas de cargar y más fáciles de leer.', en: 'Patch notes are now text only, faster to load and easier to read.', ja: 'パッチノートをテキストのみにし、読み込みを速く、読みやすくしました。' }],
                ['improved', { es: 'Todo el contenido de novedades está disponible en español, inglés y japonés.', en: 'All update content is available in Spanish, English and Japanese.', ja: '最新情報のすべての内容をスペイン語、英語、日本語で提供。' }]
            ] }]
        },
        {
            id: '2026-11-15', date: '2026-11-15', area: 'web',
            title: { es: 'Renovación del sitio web', en: 'Website refresh', ja: 'ウェブサイトをリニューアル' },
            summary: {
                es: 'Nuevo diseño para todo el sitio, donaciones con PayPal y una navegación más cómoda en móviles.',
                en: 'A new design across the whole site, PayPal donations and easier navigation on mobile.',
                ja: 'サイト全体の新デザイン、PayPalでの寄付、モバイルでより快適なナビゲーション。'
            },
            groups: [
                { heading: { es: 'Inicio', en: 'Home', ja: 'ホーム' }, items: [
                    ['added', { es: 'Nueva página de inicio con las secciones El juego, El mundo (Summit Valley) y Últimas novedades.', en: 'New home page with The game, The world (Summit Valley) and Latest updates sections.', ja: '「ゲーム」「世界（Summit Valley）」「最新情報」セクションを備えた新しいホームページ。' }],
                    ['improved', { es: 'Las últimas novedades del inicio se cargan automáticamente desde las notas de parche.', en: 'Latest updates on the home page now load automatically from the patch notes.', ja: 'ホームの最新情報がパッチノートから自動で読み込まれるようになりました。' }],
                    ['fixed', { es: 'La imagen principal del inicio aparecía vacía; ahora se muestra correctamente.', en: 'The home page hero image appeared blank; it now displays correctly.', ja: 'ホームのメイン画像が表示されない問題を修正。' }]
                ] },
                { heading: { es: 'Apoyar', en: 'Support', ja: 'サポート' }, items: [
                    ['changed', { es: 'Las donaciones ahora se hacen con PayPal en lugar de Ko-fi, con pago seguro.', en: 'Donations now go through PayPal instead of Ko-fi, with secure payment.', ja: '寄付をKo-fiからPayPalに変更し、安全に決済できるようになりました。' }],
                    ['added', { es: 'Sección «A dónde va tu apoyo»: servidores, jugabilidad y contenido.', en: '"Where your support goes" section: servers, gameplay and content.', ja: '「支援の使い道」セクションを追加：サーバー、ゲームプレイ、コンテンツ。' }],
                    ['added', { es: 'Sección «Otras formas de ayudar»: jugar la beta, unirse a Discord, compartir y suscribirse al canal.', en: '"Other ways to help" section: play the beta, join Discord, share and subscribe to the channel.', ja: '「ほかの応援方法」セクションを追加：ベータのプレイ、Discord参加、シェア、チャンネル登録。' }],
                    ['improved', { es: 'Página rediseñada con el mismo estilo que el inicio y la descarga, y nuevas animaciones.', en: 'Redesigned page with the same style as the home and download pages, plus new animations.', ja: 'ホームやダウンロードページと統一したデザインに刷新し、新しいアニメーションを追加。' }]
                ] },
                { heading: { es: 'Descarga', en: 'Download', ja: 'ダウンロード' }, items: [
                    ['improved', { es: 'Página de descarga rediseñada con una guía de tres pasos: descargar, instalar y jugar.', en: 'Redesigned download page with a three-step guide: download, install and play.', ja: 'ダウンロードページを刷新し、「ダウンロード・インストール・プレイ」の3ステップガイドを追加。' }],
                    ['added', { es: 'Acceso directo a la comunidad de Discord para pedir ayuda.', en: 'Direct link to the Discord community for help.', ja: 'サポートを受けられるDiscordコミュニティへの直接リンクを追加。' }]
                ] },
                { heading: { es: 'General', en: 'General', ja: '全般' }, items: [
                    ['added', { es: 'Menú de navegación adaptado a móviles, que también se cierra con la tecla Escape.', en: 'Mobile-friendly navigation menu that also closes with the Escape key.', ja: 'モバイル対応のナビゲーションメニューを追加（Escキーでも閉じられます）。' }],
                    ['added', { es: 'Enlace «Saltar al contenido» y foco visible para navegar con el teclado.', en: '"Skip to content" link and visible focus for keyboard navigation.', ja: '「本文へスキップ」リンクと、キーボード操作時のフォーカス表示を追加。' }],
                    ['added', { es: 'Nuevo pie de página con enlaces a Discord, X y YouTube.', en: 'New footer with links to Discord, X and YouTube.', ja: 'Discord、X、YouTubeへのリンクを備えた新しいフッター。' }],
                    ['improved', { es: 'El menú indica en qué página te encuentras.', en: 'The menu shows which page you are on.', ja: 'メニューで現在のページがわかるようになりました。' }],
                    ['improved', { es: 'Animaciones de aparición más suaves al desplazarse por las páginas.', en: 'Smoother reveal animations while scrolling through pages.', ja: 'スクロール時の表示アニメーションをより滑らかに。' }],
                    ['improved', { es: 'Los textos nuevos están traducidos al español, inglés y japonés.', en: 'All new text is translated into Spanish, English and Japanese.', ja: '新しいテキストをすべてスペイン語、英語、日本語に翻訳。' }],
                    ['changed', { es: 'La sección de pilotos queda oculta temporalmente mientras se actualiza.', en: 'The drivers section is temporarily hidden while it is being updated.', ja: 'ドライバーセクションは更新作業のため一時的に非公開です。' }],
                    ['fixed', { es: 'Una nota de parche enlazaba a una imagen que ya no existía.', en: 'A patch note linked to an image that no longer existed.', ja: '存在しない画像を参照していたパッチノートを修正。' }]
                ] }
            ]
        },
        {
            id: '2026-10-26', date: '2026-10-26', area: 'launcher',
            title: { es: 'Descarga siempre actualizada', en: 'Always up-to-date download', ja: '常に最新版をダウンロード' },
            summary: {
                es: 'El botón de descarga ahora entrega siempre la versión más reciente del launcher.',
                en: 'The download button now always delivers the latest version of the launcher.',
                ja: 'ダウンロードボタンから常に最新版のランチャーを入手できるようになりました。'
            },
            groups: [{ items: [
                ['changed', { es: 'El instalador de Bytepunk Client se descarga desde la última versión publicada en GitHub.', en: 'The Bytepunk Client installer is downloaded from the latest release published on GitHub.', ja: 'Bytepunk ClientのインストーラーをGitHubの最新リリースからダウンロードするように変更。' }]
            ] }]
        },
        {
            id: '2026-05-08', date: '2026-05-08', area: 'web',
            title: { es: 'Descarga del launcher y página de apoyo', en: 'Launcher download and support page', ja: 'ランチャー配布とサポートページ' },
            summary: {
                es: 'Ya puedes descargar Bytepunk Client desde el sitio y apoyar el desarrollo de Rearview.',
                en: 'You can now download Bytepunk Client from the site and support the development of Rearview.',
                ja: 'サイトからBytepunk Clientをダウンロードし、Rearviewの開発を支援できるようになりました。'
            },
            groups: [{ items: [
                ['added', { es: 'Página de descarga de Bytepunk Client para Windows.', en: 'Bytepunk Client download page for Windows.', ja: 'Windows版Bytepunk Clientのダウンロードページを追加。' }],
                ['added', { es: 'El botón de descarga inicia directamente el instalador del launcher.', en: 'The download button starts the launcher installer directly.', ja: 'ダウンロードボタンからランチャーのインストーラーを直接入手できるように。' }],
                ['added', { es: 'Página Apoyar para colaborar con el desarrollo del juego.', en: 'Support page to contribute to the development of the game.', ja: 'ゲーム開発を支援できるサポートページを追加。' }],
                ['added', { es: 'Nuevos retratos para los seis pilotos.', en: 'New portraits for all six drivers.', ja: '6人のドライバーの新しいポートレート。' }],
                ['added', { es: 'Icono de Rearview en la pestaña del navegador.', en: 'Rearview icon in the browser tab.', ja: 'ブラウザのタブにRearviewのアイコンを表示。' }],
                ['improved', { es: 'Página de inicio renovada con nuevas imágenes del juego.', en: 'Refreshed home page with new in-game images.', ja: 'ゲームの新しい画像でホームページを刷新。' }],
                ['improved', { es: 'Página de pilotos rediseñada.', en: 'Redesigned drivers page.', ja: 'ドライバーページのデザインを刷新。' }]
            ] }]
        },
        {
            id: '2026-05-07-beta', date: '2026-05-07', area: 'game',
            badge: 'BETA DEVELOPMENT',
            link: 'patch-beta-development.html',
            title: { es: 'La beta sigue creciendo', en: 'The beta keeps growing', ja: '進化し続けるベータ' },
            summary: {
                es: 'Nuevo mapa, Mini Habilidades, la primera motocicleta y una conducción más ágil en combate.',
                en: 'A new map, Mini Abilities, the first motorcycle and more agile handling in combat.',
                ja: '新マップ、ミニアビリティ、初のオートバイ、そして戦闘中のより機敏なハンドリング。'
            },
            groups: [
                { heading: { es: 'Mapa: Summit Valley', en: 'Map: Summit Valley', ja: 'マップ：サミットバレー' }, items: [
                    ['added', { es: 'Nuevo mapa Summit Valley: una enorme zona suburbana abandonada, el primer contacto de los rebeldes con el exterior.', en: 'New Summit Valley map: a huge abandoned suburban area, the rebels\' first contact with the outside.', ja: '新マップ「サミットバレー」：反乱軍が初めて外の世界と接触する、広大な廃墟の郊外。' }],
                    ['added', { es: 'Objetos destruibles distribuidos por diferentes zonas del mapa.', en: 'Destructible objects spread across different areas of the map.', ja: 'マップ各所に破壊可能なオブジェクトを配置。' }],
                    ['added', { es: 'Portales de transporte para moverte rápidamente entre puntos estratégicos.', en: 'Transport portals to move quickly between strategic points.', ja: '戦略拠点間をすばやく移動できる転送ポータル。' }],
                    ['added', { es: 'Puntos elevados y rutas secundarias para jugadores más agresivos o tácticos.', en: 'Elevated positions and secondary routes for more aggressive or tactical players.', ja: '攻撃的・戦術的なプレイヤー向けの高台とサブルート。' }],
                    ['added', { es: 'Nuevos elementos ambientales y estructuras interactivas.', en: 'New environmental elements and interactive structures.', ja: '新しい環境要素とインタラクティブな構造物。' }],
                    ['improved', { es: 'Mejor ritmo de combate y distribución de las zonas de conflicto.', en: 'Better combat pacing and layout of conflict zones.', ja: '戦闘のテンポと交戦エリアの配置を改善。' }],
                    ['improved', { es: 'Ajustes de iluminación y efectos ambientales para reforzar la identidad del escenario.', en: 'Lighting and environmental effect adjustments to strengthen the map\'s identity.', ja: 'マップの個性を際立たせる照明と環境エフェクトの調整。' }]
                ] },
                { heading: { es: 'Balance: conducción', en: 'Balance: handling', ja: 'バランス：ハンドリング' }, items: [
                    ['improved', { es: 'Mejor respuesta en curvas cerradas.', en: 'Better response in tight turns.', ja: '急カーブでのレスポンスを向上。' }],
                    ['improved', { es: 'Sensación de aceleración más natural.', en: 'More natural acceleration feel.', ja: 'より自然な加速感。' }],
                    ['improved', { es: 'Más estabilidad durante impactos y colisiones.', en: 'More stability during impacts and collisions.', ja: '衝撃や衝突時の安定性を向上。' }],
                    ['improved', { es: 'Mayor control del vehículo en situaciones de combate intenso.', en: 'Greater vehicle control during intense combat.', ja: '激しい戦闘中の車両コントロールを向上。' }],
                    ['improved', { es: 'Transiciones más suaves entre velocidad, frenado y derrapes.', en: 'Smoother transitions between speed, braking and drifting.', ja: '加速、ブレーキ、ドリフト間の切り替えをより滑らかに。' }]
                ] },
                { heading: { es: 'Sistema: Mini Habilidades', en: 'System: Mini Abilities', ja: 'システム：ミニアビリティ' }, items: [
                    ['added', { es: 'Mini Habilidades: antes de cada partida eliges una habilidad especial que puede cambiar el resultado de un combate.', en: 'Mini Abilities: before each match you choose a special ability that can change the outcome of a fight.', ja: 'ミニアビリティ：マッチ開始前に、戦況を変えられる特殊能力を1つ選択できます。' }],
                    ['added', { es: 'Shock: descarga eléctrica de corto alcance que paraliza temporalmente a los enemigos cercanos y reduce su movilidad.', en: 'Shock: a short-range electric discharge that temporarily paralyzes nearby enemies and reduces their mobility.', ja: 'Shock：近くの敵を一時的に麻痺させ、機動力を下げる近距離の放電。' }],
                    ['added', { es: 'Shield: escudo temporal que bloquea parte del daño recibido por el vehículo durante unos instantes.', en: 'Shield: a temporary shield that blocks part of the damage your vehicle takes for a short time.', ja: 'Shield：車両が受けるダメージの一部を短時間ブロックするシールド。' }]
                ] },
                { heading: { es: 'Vehículos', en: 'Vehicles', ja: '車両' }, items: [
                    ['added', { es: 'Makoto, la primera motocicleta del juego: más velocidad, movilidad agresiva y gran maniobrabilidad, a cambio de más riesgo en enfrentamientos directos.', en: 'Makoto, the game\'s first motorcycle: higher speed, aggressive mobility and great maneuverability, at the cost of more risk in direct fights.', ja: 'ゲーム初のオートバイ「Makoto」：高速、攻撃的な機動力、優れた操作性を持つ一方、正面からの戦闘ではリスクが高まります。' }],
                    ['improved', { es: 'Sprayer tiene un modelo más ligero y estilizado, con mejor apariencia y rendimiento.', en: 'Sprayer has a lighter, more stylized model with better looks and performance.', ja: 'Sprayerのモデルをより軽量でスタイリッシュにし、見た目とパフォーマンスを向上。' }],
                    ['changed', { es: 'Breakway fue reemplazado por una versión optimizada con más estabilidad y mejor desempeño en partida.', en: 'Breakway was replaced by an optimized version with more stability and better in-match performance.', ja: 'Breakwayを最適化版に置き換え、試合中の安定性とパフォーマンスを向上。' }]
                ] }
            ]
        },
        {
            id: '2026-05-07-web', date: '2026-05-07', area: 'web',
            title: { es: 'Lanzamiento del sitio web', en: 'Website launch', ja: 'ウェブサイト公開' },
            summary: {
                es: 'Abre el sitio oficial de Rearview con sus pilotos, notas de parche y tres idiomas.',
                en: 'The official Rearview website opens with its drivers, patch notes and three languages.',
                ja: 'ドライバー紹介、パッチノート、3言語に対応したRearview公式サイトを公開。'
            },
            groups: [{ items: [
                ['added', { es: 'Sitio oficial de Rearview con página de inicio.', en: 'Official Rearview website with a home page.', ja: 'ホームページを備えたRearview公式サイト。' }],
                ['added', { es: 'Página de pilotos con Breakway, Sneaky, Deadloader, Juggernaut, Sprayer y Welfare.', en: 'Drivers page featuring Breakway, Sneaky, Deadloader, Juggernaut, Sprayer and Welfare.', ja: 'Breakway、Sneaky、Deadloader、Juggernaut、Sprayer、Welfareを紹介するドライバーページ。' }],
                ['added', { es: 'Ficha de cada piloto con su historia, rol, origen y estadísticas.', en: 'Profile for each driver with their story, role, origin and stats.', ja: '各ドライバーの物語、ロール、出身、ステータスを掲載したプロフィール。' }],
                ['added', { es: 'Filtros de pilotos por rol, A-Z, Z-A y orden aleatorio.', en: 'Driver filters by role, A-Z, Z-A and random order.', ja: 'ロール別、A-Z、Z-A、ランダムでのドライバー並び替え。' }],
                ['added', { es: 'Sección de notas de parche con la nota completa de cada actualización.', en: 'Patch notes section with the full note for each update.', ja: '各アップデートの全文を読めるパッチノートセクション。' }],
                ['added', { es: 'Sitio disponible en español, inglés y japonés.', en: 'Website available in Spanish, English and Japanese.', ja: 'スペイン語、英語、日本語に対応。' }],
                ['added', { es: 'Selector de idioma que recuerda tu elección y detecta el idioma del navegador.', en: 'Language selector that remembers your choice and detects your browser language.', ja: '選択を記憶し、ブラウザの言語を自動検出する言語切り替え。' }],
                ['improved', { es: 'Nuevo logotipo e imagen principal.', en: 'New logo and hero image.', ja: '新しいロゴとメイン画像。' }]
            ] }]
        }
    ];

    const root = document.querySelector('#changelog');
    if (!root) return;
    const list = root.querySelector('.cl-releases');
    const indexList = root.querySelector('.cl-index-list');
    const filters = root.querySelector('.cl-filters');
    let area = 'all';

    const langOf = () => (ui[document.documentElement.lang] ? document.documentElement.lang : 'es');
    const el = (tag, cls, text) => { const node = document.createElement(tag); if (cls) node.className = cls; if (text != null) node.textContent = text; return node; };
    const fmtDate = (iso, lang, style = 'long') => new Intl.DateTimeFormat({ es: 'es-ES', en: 'en-US', ja: 'ja-JP' }[lang], { year: 'numeric', month: style, day: 'numeric', timeZone: 'UTC' }).format(new Date(iso + 'T00:00:00Z'));
    const countItems = release => release.groups.reduce((sum, g) => sum + g.items.length, 0);

    function render() {
        const lang = langOf();
        const t = ui[lang];
        root.querySelectorAll('[data-cl]').forEach(node => { const v = t[node.dataset.cl]; if (typeof v === 'string') node.textContent = v; });
        filters.setAttribute('aria-label', t.filterLabel);
        document.title = `${t.docTitle} | Rearview`;

        const visible = releases.filter(r => area === 'all' || r.area === area);
        const total = visible.reduce((s, r) => s + countItems(r), 0);
        root.querySelector('[data-stat="releases"]').textContent = visible.length;
        root.querySelector('[data-stat="changes"]').textContent = total;
        root.querySelector('[data-stat="latest"]').textContent = visible[0] ? fmtDate(visible[0].date, lang, 'short') : '—';

        filters.replaceChildren(...['all', 'game', 'web', 'launcher'].map(key => {
            const button = el('button', 'cl-filter', key === 'all' ? t.all : t.areas[key]);
            button.type = 'button';
            button.setAttribute('aria-pressed', String(key === area));
            button.addEventListener('click', () => { area = key; render(); });
            return button;
        }));

        indexList.replaceChildren(...visible.map(r => {
            const li = el('li');
            const a = el('a');
            a.href = `#v-${r.id}`;
            a.append(el('time', null, fmtDate(r.date, lang, 'short')), el('span', null, r.title[lang]));
            li.append(a);
            return li;
        }));

        if (!visible.length) { list.replaceChildren(el('p', 'cl-empty', t.empty)); return; }

        list.replaceChildren(...visible.map(r => {
            const article = el('article', 'cl-release');
            article.id = `v-${r.id}`;

            const meta = el('div', 'cl-release-meta');
            const time = el('time', 'cl-date', fmtDate(r.date, lang));
            time.dateTime = r.date;
            meta.append(time, el('span', `cl-area cl-area--${r.area}`, t.areas[r.area]));
            if (r.badge) meta.append(el('span', 'cl-badge', r.badge));
            meta.append(el('span', 'cl-count', t.changes(countItems(r))));

            const head = el('header', 'cl-release-head');
            head.append(meta, el('h2', null, r.title[lang]), el('p', 'cl-summary', r.summary[lang]));
            article.append(head);

            r.groups.forEach(group => {
                const section = el('section', 'cl-group');
                if (group.heading) section.append(el('h3', null, group.heading[lang]));
                const ul = el('ul', 'cl-items');
                group.items.forEach(([type, text]) => {
                    const li = el('li', 'cl-item');
                    li.append(el('span', `cl-tag cl-tag--${type}`, t.types[type]), el('span', 'cl-text', text[lang]));
                    ul.append(li);
                });
                section.append(ul);
                article.append(section);
            });

            if (r.link) {
                const link = el('a', 'rv-link cl-more');
                link.href = r.link;
                const arrow = el('span', null, '↗');
                arrow.setAttribute('aria-hidden', 'true');
                link.append(el('span', null, t.readFull), arrow);
                article.append(link);
            }
            return article;
        }));
    }

    render();
    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    const jump = () => { const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (target) target.scrollIntoView({ behavior: "instant" }); };
    if (location.hash) { if (document.readyState === "complete") jump(); else window.addEventListener("load", jump, { once: true }); }
})();
