// Game changelog for the Updates page. Text only, newest update first.
// Each item is [type, es, en, ja]; type is added | improved | changed | fixed.
(() => {
    const ui = {
        es: {
            docTitle: 'Novedades',
            eyebrow: 'REGISTRO DE CAMBIOS DEL JUEGO',
            title: 'NOVEDADES.',
            intro: 'Todos los añadidos, mejoras, cambios y correcciones de Rearview durante su desarrollo, ordenados del más reciente al más antiguo.',
            statReleases: 'ACTUALIZACIONES',
            statChanges: 'CAMBIOS',
            statLatest: 'ÚLTIMA',
            filterLabel: 'Filtrar por tipo de cambio',
            all: 'TODO',
            index: 'ÍNDICE',
            readFull: 'LEER LA NOTA COMPLETA',
            empty: 'No hay cambios de este tipo.',
            types: { added: 'NUEVO', improved: 'MEJORA', changed: 'CAMBIO', fixed: 'CORRECCIÓN' },
            changes: n => `${n} ${n === 1 ? 'cambio' : 'cambios'}`
        },
        en: {
            docTitle: 'Updates',
            eyebrow: 'GAME CHANGELOG',
            title: 'UPDATES.',
            intro: 'Every addition, improvement, change and fix made to Rearview during development, from newest to oldest.',
            statReleases: 'UPDATES',
            statChanges: 'CHANGES',
            statLatest: 'LATEST',
            filterLabel: 'Filter by change type',
            all: 'ALL',
            index: 'INDEX',
            readFull: 'READ THE FULL NOTE',
            empty: 'No changes of this type.',
            types: { added: 'NEW', improved: 'IMPROVED', changed: 'CHANGED', fixed: 'FIXED' },
            changes: n => `${n} ${n === 1 ? 'change' : 'changes'}`
        },
        ja: {
            docTitle: '最新情報',
            eyebrow: 'ゲーム更新履歴',
            title: '最新情報。',
            intro: '開発中のRearviewに加えられた追加・改善・変更・修正をすべて、新しい順にまとめています。',
            statReleases: 'アップデート',
            statChanges: '変更点',
            statLatest: '最新',
            filterLabel: '変更の種類で絞り込む',
            all: 'すべて',
            index: '目次',
            readFull: 'パッチノート全文を読む',
            empty: 'この種類の変更はありません。',
            types: { added: '新規', improved: '改善', changed: '変更', fixed: '修正' },
            changes: n => `${n}件の変更`
        }
    };

    const releases = [
        {
            id: '2026-11-27', date: '2026-11-27',
            title: { es: 'Escenarios destructibles', en: 'Destructible stages', ja: '破壊できるステージ' },
            summary: {
                es: 'Los objetos del escenario ahora se rompen, el texto del juego se adapta a cada idioma y llega una ronda de correcciones.',
                en: 'Stage props now break apart, in-game text adapts to each language, and a round of fixes lands.',
                ja: 'ステージのオブジェクトが壊れるようになり、ゲーム内テキストが各言語に合わせて調整され、多数の修正が入りました。'
            },
            groups: [
                { heading: { es: 'Escenarios', en: 'Stages', ja: 'ステージ' }, items: [
                    ['added', 'Objetos destructibles: los vehículos los atraviesan a toda velocidad y las armas y explosiones los rompen.', 'Destructible props: vehicles plow through them at full speed, and weapons and explosions break them.', '破壊可能なオブジェクト：車両は全速力で突き破り、武器や爆発でも破壊できます。'],
                    ['added', 'Los objetos se rompen en fragmentos reales de su propio modelo, con polvo, astillas y sonido 3D.', 'Props shatter into real fragments of their own model, with dust, splinters and 3D sound.', 'オブジェクトは自身のモデルから生成された破片に砕け、粉塵や木片、3Dサウンドが発生します。'],
                    ['changed', 'Sneaky invisible atraviesa los objetos sin romperlos; si se vuelve visible dentro de uno, lo rompe.', 'An invisible Sneaky passes through props without breaking them; if she reappears inside one, it breaks.', '透明状態のSneakyはオブジェクトを壊さずにすり抜け、内部で姿を現すと破壊します。']
                ] },
                { heading: { es: 'Interfaz', en: 'Interface', ja: 'インターフェース' }, items: [
                    ['improved', 'Unos 120 textos de menús y HUD que estaban fijos ahora se traducen al idioma elegido.', 'About 120 hardcoded menu and HUD texts now follow the selected language.', 'メニューとHUDの固定テキスト約120件が、選択した言語で表示されるようになりました。'],
                    ['improved', 'Los textos que no caben en su espacio se reducen solos, y los títulos cortos se mantienen en una línea.', 'Text that does not fit its box shrinks automatically, and short titles stay on one line.', '枠に収まらないテキストは自動で縮小され、短いタイトルは1行に収まります。'],
                    ['changed', 'Las tarjetas de Minijuegos y Control aparecen en gris como «Próximamente».', 'The Minigames and Control cards are shown in grey as "Coming soon".', 'ミニゲームとコントロールのカードは「近日公開」としてグレー表示になりました。'],
                    ['improved', 'Partida rápida usa la misma estética del menú Online y se cancela al salir de esa pantalla.', 'Quick Play now matches the Online menu look and cancels itself when you leave that screen.', 'クイックプレイがオンラインメニューと同じデザインになり、画面を離れると自動でキャンセルされます。']
                ] },
                { heading: { es: 'Correcciones', en: 'Fixes', ja: '修正' }, items: [
                    ['fixed', 'Paladín ya no aparece en pose T cuando está en reposo.', 'Paladin no longer stands in a T-pose while idle.', '待機中のPaladinがTポーズになる問題を修正。'],
                    ['fixed', 'Storm ya no se queda atascada.', 'Storm no longer gets stuck.', 'Stormが動けなくなる問題を修正。'],
                    ['fixed', 'Vehículos que se quedaban congelados para siempre.', 'Vehicles that stayed frozen forever.', '車両が永久に固まったままになる問題を修正。'],
                    ['fixed', 'Un misil que no llegaba a explotar.', 'A missile that failed to explode.', 'ミサイルが爆発しない問題を修正。'],
                    ['fixed', 'La puerta del tutorial y la aparición de Dust en Todos contra todos.', 'The tutorial door, and Dust appearing in Free for All.', 'チュートリアルの扉と、フリー・フォー・オールにDustが出る問題を修正。']
                ] }
            ]
        },
        {
            id: '2026-11-26', date: '2026-11-26',
            title: { es: 'Paladín y Partida rápida', en: 'Paladin and Quick Play', ja: 'Paladinとクイックプレイ' },
            summary: {
                es: 'Un jefe final gigante para el torneo, emparejamiento online automático y nuevas pinturas legendarias.',
                en: 'A giant final boss for the tournament, automatic online matchmaking and new legendary paints.',
                ja: 'トーナメントの巨大な最終ボス、オンラインの自動マッチング、そして新しいレジェンダリーペイント。'
            },
            groups: [
                { heading: { es: 'Jefe final: Paladín', en: 'Final boss: Paladin', ja: '最終ボス：Paladin' }, items: [
                    ['added', 'Paladín, un guardián de 34 m, es el nuevo jefe final del torneo una vez desbloqueado Rumbler.', 'Paladin, a 34 m guardian, is the tournament\'s new final boss once Rumbler is unlocked.', 'Rumbler解放後、全長34mの守護者Paladinがトーナメントの新たな最終ボスとして登場。'],
                    ['added', 'Combate en su propia arena, Dust, con cinemática de aparición y música exclusiva.', 'The fight takes place in its own arena, Dust, with an emergence cinematic and its own music.', '専用アリーナDustで戦い、登場シネマティックと専用BGMを用意。'],
                    ['added', 'Persigue al jugador, dispara un láser que apunta hacia donde vas e invoca vehículos de apoyo.', 'It chases the player, fires a laser aimed where you are heading and summons support vehicles.', 'プレイヤーを追跡し、進行方向を狙うレーザーを放ち、支援車両を召喚します。'],
                    ['added', 'Los Shocks aturden sus manos: el golpe cancela su ataque y recibe mucho más daño.', 'Shocks stun its hands: a hit cancels the attack and takes far more damage.', 'Shockで両手をスタンさせると攻撃が中断し、大きなダメージを与えられます。'],
                    ['changed', 'Tras un Game Over, la revancha repite la misma fase del torneo.', 'After a Game Over, the rematch retries the same tournament phase.', 'ゲームオーバー後のリマッチは、トーナメントの同じフェーズから再挑戦します。']
                ] },
                { heading: { es: 'Online', en: 'Online', ja: 'オンライン' }, items: [
                    ['added', 'Partida rápida: emparejamiento automático, elección del mejor anfitrión y bots con nombre para completar la sala.', 'Quick Play: automatic matchmaking, best-host selection and named bots to fill the room.', 'クイックプレイ：自動マッチング、最適なホストの選択、名前付きボットによる空き枠の補充。']
                ] },
                { heading: { es: 'Pinturas', en: 'Paints', ja: 'ペイント' }, items: [
                    ['added', 'Obsidian para Juggernaut: pintura legendaria totalmente negra.', 'Obsidian for Juggernaut: an all-black legendary paint.', 'Juggernaut用の全身ブラックのレジェンダリーペイント「Obsidian」。'],
                    ['added', 'Sundae para Mischief: camión blanco con lunares rosas y animatrónico rosa.', 'Sundae for Mischief: a white truck with pink polka dots and a pink animatronic.', 'Mischief用「Sundae」：ピンクの水玉模様の白いトラックとピンクのアニマトロニクス。'],
                    ['improved', 'Las pinturas de Juggernaut y Mischief recolorean todo el vehículo, incluidas manos, escudo y animatrónico.', 'Juggernaut and Mischief paints now recolor the whole vehicle, including hands, shield and animatronic.', 'JuggernautとMischiefのペイントが手、シールド、アニマトロニクスを含む車両全体に反映されるように。'],
                    ['added', 'Sonido al comprar una pintura.', 'A sound when buying a paint.', 'ペイント購入時のサウンドを追加。']
                ] },
                { heading: { es: 'Jugabilidad', en: 'Gameplay', ja: 'ゲームプレイ' }, items: [
                    ['added', 'Los vehículos volcados de lado o sobre el techo se enderezan solos.', 'Vehicles resting on their side or roof now right themselves.', '横転したり屋根を下にした車両が自動で起き上がるように。'],
                    ['fixed', 'Reaparecer flotando después de un BonoRoar.', 'Respawning while floating after a BonoRoar.', 'BonoRoar後に浮いたままリスポーンする問題を修正。'],
                    ['fixed', 'Las ruedas de Juggernaut ahora se ajustan correctamente a su modelo.', 'Juggernaut\'s wheels now fit its model correctly.', 'Juggernautのタイヤがモデルに正しく合うように修正。']
                ] }
            ]
        },
        {
            id: '2026-11-25', date: '2026-11-25',
            title: { es: 'Entrenamiento y tutorial', en: 'Training and tutorial', ja: 'トレーニングとチュートリアル' },
            summary: {
                es: 'Un tutorial completo guiado por Sneaky, un campo de pruebas y una galería de pilotos renovada.',
                en: 'A full tutorial guided by Sneaky, a practice range and a refreshed drivers gallery.',
                ja: 'Sneakyが案内する本格的なチュートリアル、練習場、そしてリニューアルしたドライバーギャラリー。'
            },
            groups: [
                { heading: { es: 'Entrenamiento', en: 'Training', ja: 'トレーニング' }, items: [
                    ['added', 'Nuevo menú Entrenamiento con Tutorial y Campo de pruebas.', 'New Training menu with Tutorial and Practice Range.', 'チュートリアルと練習場を備えた新しいトレーニングメニュー。'],
                    ['added', 'Tutorial de 5 capítulos con lista de objetivos que se comprueban con lo que haces en el juego.', 'A 5-chapter tutorial with an objective checklist checked against what you actually do.', '実際のプレイ内容で達成判定される目標リスト付きの全5章のチュートリアル。'],
                    ['added', 'Cinemática de bienvenida con Sneaky y Breakway, con voces y subtítulos en inglés y español.', 'An opening cinematic with Sneaky and Breakway, fully voiced with English and Spanish subtitles.', 'SneakyとBreakwayによるオープニングシネマティック（フルボイス、英語・スペイン語字幕付き）。'],
                    ['added', 'Lecciones de conducción, derrape, turbo, ítems, Blaze, misiles, habilidades, Shock, Shield, botiquín y Ultra Gun.', 'Lessons on driving, drifting, turbo, items, Blaze, missiles, abilities, Shock, Shield, the health kit and the Ultra Gun.', '運転、ドリフト、ターボ、アイテム、Blaze、ミサイル、アビリティ、Shock、Shield、回復キット、Ultra Gunのレッスン。'],
                    ['added', 'Sección a pie con subfusil, bumerán y granada de impulso, y una batalla de práctica final.', 'An on-foot section with the SMG, boomerang and impulse grenade, plus a final practice battle.', 'SMG、ブーメラン、インパルスグレネードを使う徒歩パートと、最後の練習バトル。'],
                    ['added', 'Explicaciones del HUD paso a paso que pausan el juego y se muestran solo cuando se enseña cada parte.', 'Step-by-step HUD explanations that pause the game and only reveal each part when it is taught.', 'ゲームを一時停止し、教える段階でのみ各要素を表示するHUDのステップ解説。'],
                    ['added', 'Nueva caja de diálogo con retratos expresivos de Breakway y Sneaky.', 'A new dialogue box with expressive portraits of Breakway and Sneaky.', 'BreakwayとSneakyの表情豊かなポートレート付きの新しい会話ウィンドウ。'],
                    ['added', 'La primera vez que pulsas Jugar, Sneaky pregunta si ya has jugado combate de autos y te lleva al tutorial si lo necesitas.', 'The first time you press Play, Sneaky asks whether you have played car combat before and takes you to the tutorial if needed.', '初めてプレイを押すと、Sneakyがカーコンバットの経験を尋ね、必要ならチュートリアルへ案内します。'],
                    ['added', 'Pantalla de TUTORIAL COMPLETADO al terminar.', 'A TUTORIAL COMPLETE screen at the end.', '終了時に「チュートリアル完了」画面を表示。']
                ] },
                { heading: { es: 'Pilotos y garaje', en: 'Drivers and garage', ja: 'ドライバーとガレージ' }, items: [
                    ['added', 'La vista de inspección muestra al piloto de pie junto a su vehículo, con selector AMBOS / VEHÍCULO / PILOTO.', 'The inspect view shows the driver standing beside their vehicle, with a BOTH / VEHICLE / DRIVER switch.', 'インスペクト画面で車両の横に立つドライバーを表示し、「両方 / 車両 / ドライバー」を切り替え可能に。'],
                    ['added', 'Los pilotos en la galería tienen poses de reposo, gestos variados y miran a la cámara.', 'Drivers in the gallery have idle poses, varied gestures and look at the camera.', 'ギャラリーのドライバーに待機ポーズ、多彩なジェスチャー、カメラ目線を追加。'],
                    ['changed', 'La pintura se elige con un desplegable SELECT SKIN en la selección de personaje.', 'Paints are chosen from a SELECT SKIN dropdown in character select.', 'ペイントはキャラクター選択画面の「SELECT SKIN」ドロップダウンから選ぶ方式に。'],
                    ['improved', 'Las luces del garaje proyectan sombras suaves y más nítidas.', 'Garage lights cast softer, sharper shadows.', 'ガレージの照明がより柔らかく精細な影を落とすように。']
                ] },
                { heading: { es: 'Jugabilidad y balance', en: 'Gameplay and balance', ja: 'ゲームプレイとバランス' }, items: [
                    ['changed', 'La marcha atrás funciona como la marcha adelante: misma velocidad, dirección no invertida y turbo igual de rápido.', 'Reverse now mirrors forward driving: same speed, non-inverted steering and an equally fast turbo.', 'バックが前進と同じ挙動に：同じ速度、反転しないハンドル、同等のターボ。'],
                    ['changed', 'Activar el turbo apaga el estado Quemado.', 'Starting a turbo puts out Burning.', 'ターボを使うと炎上状態が消えるように。'],
                    ['improved', 'Breakway pega más fuerte: Blaze, Flame Orbit y los misiles de su ultimate hacen más daño.', 'Breakway hits harder: Blaze, Flame Orbit and his ultimate missiles deal more damage.', 'Breakwayの火力アップ：Blaze、Flame Orbit、アルティメットのミサイルのダメージが増加。'],
                    ['improved', 'Todos los bots usan sus habilidades con más frecuencia según su dificultad, y el turbo en más situaciones.', 'All bots use their abilities more often according to difficulty, and use turbo in more situations.', '全ボットが難易度に応じてアビリティをより頻繁に使い、ターボもより多くの場面で使用。'],
                    ['improved', 'El bot de Juggernaut lleva a sus presas contra la pared más cercana, también online.', 'The Juggernaut bot carries captured enemies into the nearest wall, online too.', 'Juggernautのボットが捕まえた敵を最寄りの壁へ叩きつけるように（オンラインでも）。'],
                    ['added', 'Selector de idioma (English / Español Latino) en Opciones, desde el menú principal y el de pausa.', 'Language selector (English / Latin American Spanish) in Options, from the main and pause menus.', 'オプションに言語選択（英語 / ラテンアメリカスペイン語）を追加（メインメニューとポーズメニュー）。'],
                    ['improved', '42 traducciones al español corregidas en voces, diálogos y biografías.', '42 Spanish translations fixed across voice lines, dialogue and bios.', 'ボイス、会話、プロフィールのスペイン語訳42件を修正。']
                ] },
                { heading: { es: 'Misiones', en: 'Missions', ja: 'ミッション' }, items: [
                    ['improved', 'Las tarjetas de misión se despliegan para explicar cómo completarlas y qué victorias cuentan.', 'Mission cards expand to explain how to complete them and which wins count.', 'ミッションカードを展開すると、達成方法と対象となる勝利条件が確認できます。'],
                    ['fixed', 'Las victorias en Todos contra todos ahora cuentan para las misiones.', 'Free for All wins now count toward missions.', 'フリー・フォー・オールの勝利がミッションにカウントされるように修正。'],
                    ['changed', 'Un desafío perdido vuelve a estar disponible tras la siguiente victoria válida.', 'A lost challenge becomes available again after your next valid win.', '敗れたチャレンジは、次の有効な勝利の後に再挑戦できます。']
                ] },
                { heading: { es: 'Correcciones', en: 'Fixes', ja: '修正' }, items: [
                    ['fixed', 'Bloqueo al recibir un Shock dentro del tornado de Storm.', 'A freeze when shocked inside Storm\'s tornado.', 'Stormの竜巻内でShockを受けると固まる問題を修正。'],
                    ['fixed', 'Una invulnerabilidad que nunca terminaba.', 'An invulnerability that never ended.', '無敵状態が終わらない問題を修正。'],
                    ['fixed', 'El ratón ahora se libera o bloquea correctamente en todos los menús y pantallas.', 'The mouse cursor is now correctly freed or locked across all menus and screens.', 'すべてのメニューと画面でマウスカーソルが正しく解放・固定されるように修正。'],
                    ['fixed', 'Volumen de diálogos, botón de revancha, foto en Duelo por equipos y sonido y humo de las ultimates de Storm y Welfare.', 'Dialogue volume, the Rematch button, the Team Deathmatch photo, and Storm\'s and Welfare\'s ultimate sound and smoke.', '会話音量、リマッチボタン、チームデスマッチの写真、StormとWelfareのアルティメットの音と煙を修正。'],
                    ['fixed', 'Los bots aleatorios ya no eligen personajes bloqueados.', 'Random bots no longer pick locked characters.', 'ランダムボットがロック中のキャラクターを選ばないように修正。']
                ] }
            ]
        },
        {
            id: '2026-11-22', date: '2026-11-22',
            title: { es: 'Misiones, Scrap y Sgt. Briggs', en: 'Missions, Scrap and Sgt. Briggs', ja: 'ミッション、スクラップ、Sgt. Briggs' },
            summary: {
                es: 'Llegan las misiones, una moneda para comprar pinturas, el kit completo de Briggs y mejoras grandes al online.',
                en: 'Missions arrive, along with a currency to buy paints, Briggs\'s full kit and major online improvements.',
                ja: 'ミッション、ペイント購入用の通貨、Briggsの全アビリティ、そしてオンラインの大幅な改善が登場。'
            },
            groups: [
                { heading: { es: 'Misiones', en: 'Missions', ja: 'ミッション' }, items: [
                    ['added', 'Menú de Misiones a pantalla completa, con filtros, contadores y anillos de progreso.', 'A full-screen Missions menu with filters, counters and progress rings.', 'フィルター、カウンター、進行リング付きのフルスクリーンのミッションメニュー。'],
                    ['added', 'Storm y Sgt. Briggs se desbloquean completando misiones y ganando su desafío.', 'Storm and Sgt. Briggs unlock by completing missions and winning their challenge.', 'ミッションを達成しチャレンジに勝利すると、StormとSgt. Briggsが解放されます。'],
                    ['added', 'Al alcanzar una meta aparece un desafío especial tras tu siguiente victoria, con una vida por combate.', 'Reaching a goal triggers a special challenge after your next win, with one life per fight.', '目標達成後、次の勝利で1ライフ制の特別なチャレンジが出現。'],
                    ['changed', 'El contenido bloqueado se muestra como «Contenido secreto» para no revelar sorpresas.', 'Locked content is shown as "Secret content" to avoid spoilers.', 'ロック中のコンテンツはネタバレ防止のため「シークレット」と表示。'],
                    ['added', 'La pantalla de resultados muestra el recuento de puntos animado y las barras de misión llenándose.', 'The results screen shows an animated points tally and filling mission bars.', 'リザルト画面でポイント集計アニメーションとミッションバーの進行を表示。']
                ] },
                { heading: { es: 'Scrap y pinturas', en: 'Scrap and paints', ja: 'スクラップとペイント' }, items: [
                    ['added', 'Scrap: nueva moneda que se gana en cada partida, también en Resistencia.', 'Scrap: a new currency earned in every match, Endurance included.', 'スクラップ：耐久モードを含むすべての試合で獲得できる新通貨。'],
                    ['added', '7 pinturas comprables para cada uno de los 11 pilotos, visibles para todos offline y online.', '7 purchasable paints for each of the 11 drivers, visible to everyone offline and online.', '11人のドライバーそれぞれに購入可能な7種のペイント（オフライン・オンラインで全員に表示）。'],
                    ['added', 'Pinturas especiales con diseños: Inferno con llamas (Breakway), Speedway y Rally con franjas (Sneaky) y Worksite (Deadloader).', 'Special designed paints: Inferno with flames (Breakway), Speedway and Rally with stripes (Sneaky) and Worksite (Deadloader).', '特別デザインのペイント：炎柄のInferno（Breakway）、ストライプのSpeedwayとRally（Sneaky）、Worksite（Deadloader）。'],
                    ['added', 'Pestaña de pinturas en la galería de Pilotos para previsualizar, comprar y equipar.', 'A paints tab in the Drivers gallery to preview, buy and equip.', 'ドライバーギャラリーにプレビュー・購入・装備ができるペイントタブを追加。'],
                    ['changed', 'Resistencia termina como Todos contra todos: cámara lenta, recuento de puntos y recompensa de Scrap.', 'Endurance now ends like Free for All: slow motion, a score tally and a Scrap reward.', '耐久モードの終了演出がフリー・フォー・オールと同じに：スローモーション、スコア集計、スクラップ報酬。']
                ] },
                { heading: { es: 'Sgt. Briggs', en: 'Sgt. Briggs', ja: 'Sgt. Briggs' }, items: [
                    ['added', 'Q – Triple Missile: tres misiles grandes disparados uno tras otro.', 'Q – Triple Missile: three large missiles fired one after another.', 'Q – Triple Missile：大型ミサイルを3発連続で発射。'],
                    ['added', 'E – Orbital Mine: una mina que llama un láser orbital y aturde a los enemigos.', 'E – Orbital Mine: a mine that calls down an orbital laser and stuns enemies.', 'E – Orbital Mine：軌道レーザーを呼び寄せ、敵をスタンさせる地雷。'],
                    ['added', 'R – Predator Strike: en primera persona, abre su tableta con el mapa y lanza un rayo gigante que persigue a los enemigos.', 'R – Predator Strike: in first person, he opens his tablet with the map and sends a giant beam that hunts enemies.', 'R – Predator Strike：一人称視点でタブレットのマップを開き、敵を追尾する巨大ビームを放つ。'],
                    ['added', 'Sonidos propios para sus tres habilidades y un bot que las usa.', 'Dedicated sounds for all three abilities, and a bot that uses them.', '3つのアビリティ専用のサウンドと、それらを使うボット。']
                ] },
                { heading: { es: 'Online', en: 'Online', ja: 'オンライン' }, items: [
                    ['added', 'Se puede entrar a una partida ya empezada, y un jugador desconectado se reconecta solo.', 'Players can join a match in progress, and a dropped player reconnects automatically.', '進行中の試合に途中参加でき、切断したプレイヤーは自動で再接続します。'],
                    ['added', 'Chat de texto en el lobby y en partida, con chat de equipo y soporte para mando.', 'Text chat in the lobby and in matches, with team chat and gamepad support.', 'ロビーと試合中のテキストチャット（チームチャット、ゲームパッド対応）。'],
                    ['improved', 'Las habilidades usan mucho menos ancho de banda.', 'Abilities use much less bandwidth.', 'アビリティの通信量を大幅に削減。']
                ] },
                { heading: { es: 'Sonido', en: 'Audio', ja: 'サウンド' }, items: [
                    ['improved', 'Las voces suenan desde su posición en el mundo y se amortiguan detrás de paredes, con eco según la zona.', 'Voices now come from their position in the world and are muffled behind walls, with reverb by area.', 'ボイスがワールド内の位置から聞こえ、壁越しにこもり、エリアに応じて残響がかかるように。'],
                    ['improved', 'Los sonidos de vehículos, habilidades e impactos también se amortiguan detrás de paredes.', 'Vehicle, ability and impact sounds are also muffled behind walls.', '車両、アビリティ、衝撃の音も壁越しにこもるように。']
                ] },
                { heading: { es: 'Jugabilidad', en: 'Gameplay', ja: 'ゲームプレイ' }, items: [
                    ['added', 'Storm tiene su propio bot, que combina sus habilidades.', 'Storm has her own bot that combines her abilities.', 'Storm専用のボットがアビリティを組み合わせて戦います。'],
                    ['added', 'Se puede escapar de las sierras de Saw Storm: con escudo, saltando o pulsando botones rápidamente.', 'Saw Storm saws can now be escaped: with a shield, by jumping or by mashing buttons.', 'Saw Stormのノコギリから脱出可能に：シールド、ジャンプ、ボタン連打で抜け出せます。'],
                    ['changed', 'Los restos de vehículos destruidos ya no frenan ni bloquean a los demás coches.', 'Wrecks of destroyed vehicles no longer slow down or block other cars.', '破壊された車両の残骸がほかの車を減速・妨害しなくなりました。'],
                    ['changed', 'Durante la ultimate de Juggernaut se pueden usar escudo y embestida en modo conducción.', 'Shield and Ram can be used in drive mode during Juggernaut\'s ultimate.', 'Juggernautのアルティメット中も運転モードでシールドとラムが使えるように。'],
                    ['changed', 'Las habilidades se bloquean durante el READY del torneo.', 'Abilities are blocked during the tournament READY.', 'トーナメントのREADY中はアビリティが使用不可に。'],
                    ['fixed', 'Los misiles disparados hacia atrás persiguen bien al objetivo, y los disparos bajo vehículos altos como Rumbler cuentan como impacto.', 'Missiles fired backward now home in properly, and shots under tall vehicles like Rumbler count as hits.', '後方に撃ったミサイルが正しく追尾し、Rumblerのような背の高い車両の下を通る攻撃も命中扱いに。'],
                    ['fixed', 'Spike Rush de Rumbler atrapa también a vehículos pequeños como Makoto.', 'Rumbler\'s Spike Rush now catches small vehicles like Makoto.', 'RumblerのSpike RushがMakotoのような小型車両も捕まえられるように。'],
                    ['fixed', 'La navegación con mando en Misiones, galería de pilotos y selector de pintura.', 'Gamepad navigation in Missions, the drivers gallery and the paint picker.', 'ミッション、ドライバーギャラリー、ペイント選択でのゲームパッド操作を修正。']
                ] }
            ]
        },
        {
            id: '2026-11-19', date: '2026-11-19',
            title: { es: 'Storm, voces y progreso guardado', en: 'Storm, voices and saved progress', ja: 'Storm、ボイス、進行データの保存' },
            summary: {
                es: 'Storm completa su kit de tormenta, los héroes hablan con subtítulos y tu progreso se guarda con tu cuenta de Steam.',
                en: 'Storm completes her storm kit, heroes speak with subtitles and your progress is saved with your Steam account.',
                ja: 'Stormの嵐のアビリティが完成し、ヒーローが字幕付きで話し、進行状況がSteamアカウントに保存されるように。'
            },
            groups: [
                { heading: { es: 'Storm', en: 'Storm', ja: 'Storm' }, items: [
                    ['added', 'Q – Dash de rayo con 3 cargas: atraviesa enemigos y salta al siguiente cercano.', 'Q – Lightning dash with 3 charges: it passes through enemies and jumps to the next one nearby.', 'Q – 3チャージの稲妻ダッシュ：敵を貫き、近くの次の敵へ連鎖します。'],
                    ['added', 'E – Tres mini tornados que persiguen y levantan a los enemigos.', 'E – Three mini tornadoes that home in and lift enemies.', 'E – 敵を追尾して持ち上げる3つのミニ竜巻。'],
                    ['added', 'R – Tornado: una tormenta eléctrica gigante que atrae hasta 16 enemigos y lanza rayos.', 'R – Tornado: a giant electric storm that pulls in up to 16 enemies and strikes with lightning.', 'R – Tornado：最大16体の敵を吸い込み、雷を落とす巨大な電撃の嵐。'],
                    ['added', 'Sonidos, voces y ambiente de lluvia propios para sus habilidades.', 'Dedicated sounds, voice lines and rain ambience for her abilities.', 'アビリティ専用のサウンド、ボイス、雨の環境音。'],
                    ['improved', 'Su vehículo es más rápido y gira con más agarre.', 'Her vehicle is faster and turns with more grip.', '車両がより速く、よりグリップの効いた旋回に。']
                ] },
                { heading: { es: 'Voces', en: 'Voices', ja: 'ボイス' }, items: [
                    ['added', 'Sistema de voces de héroes: frases al aparecer, eliminar, en rachas, con la ultimate lista y más.', 'Hero voice system: lines on spawn, kills, streaks, ultimate ready and more.', 'ヒーローボイスシステム：出現、撃破、連続キル、アルティメット準備完了などで台詞を再生。'],
                    ['added', 'Voces para Storm, Breakway, Sneaky, Juggernaut y Sprayer, con subtítulos en inglés y español.', 'Voices for Storm, Breakway, Sneaky, Juggernaut and Sprayer, with English and Spanish subtitles.', 'Storm、Breakway、Sneaky、Juggernaut、Sprayerのボイス（英語・スペイン語字幕付き）。'],
                    ['added', 'Etiqueta de quién habla con barras de audio sobre los subtítulos.', 'A speaker tag with audio bars above the subtitles.', '字幕の上に話者名と音声バーを表示。'],
                    ['added', 'Grito al morir para cada uno de los 8 personajes.', 'A death scream for each of the 8 characters.', '8人のキャラクターそれぞれに撃破時の叫び声を追加。']
                ] },
                { heading: { es: 'Progreso y Steam', en: 'Progress and Steam', ja: '進行状況とSteam' }, items: [
                    ['added', 'El progreso se guarda en Documentos\\My Games\\Rearview, ligado a tu cuenta de Steam.', 'Progress is saved in Documents\\My Games\\Rearview, tied to your Steam account.', '進行状況はSteamアカウントに紐づけてDocuments\\My Games\\Rearviewに保存。'],
                    ['added', 'Inicio de sesión automático con tu nombre de Steam.', 'Automatic sign-in with your Steam name.', 'Steamの名前で自動ログイン。'],
                    ['added', 'Tu foto de perfil de Steam aparece en el menú, lobbies, marcador y resultados.', 'Your Steam profile picture shows in the menu, lobbies, scoreboard and results.', 'Steamのプロフィール画像がメニュー、ロビー、スコアボード、リザルトに表示。'],
                    ['added', 'Pestaña DATOS GUARDADOS en Opciones y avisos de guardado en pantalla.', 'A SAVED DATA tab in Options and on-screen save notices.', 'オプションに「セーブデータ」タブと画面上の保存通知を追加。'],
                    ['changed', 'Todos los ajustes se guardan en un archivo junto al progreso.', 'All settings are saved to a file next to your progress.', 'すべての設定が進行データと同じ場所のファイルに保存されるように。'],
                    ['changed', 'La música personalizada se lee desde Documentos\\My Games\\Rearview\\CustomMusic.', 'Custom music is read from Documents\\My Games\\Rearview\\CustomMusic.', 'カスタム音楽をDocuments\\My Games\\Rearview\\CustomMusicから読み込むように。'],
                    ['added', 'Slot anterior y Slot siguiente se pueden reasignar a cualquier tecla, botón o rueda del ratón.', 'Prev Slot and Next Slot can be rebound to any key, button or the mouse wheel.', '前のスロット・次のスロットを任意のキー、ボタン、マウスホイールに割り当て可能に。']
                ] },
                { heading: { es: 'Torneo', en: 'Tournament', ja: 'トーナメント' }, items: [
                    ['added', 'Rumbler se desbloquea al vencer al jefe final del torneo, con una pantalla de «nuevo piloto desbloqueado».', 'Rumbler unlocks by beating the tournament\'s final boss, with a "new driver unlocked" reveal.', 'トーナメントの最終ボスを倒すとRumblerが解放され、「新ドライバー解放」演出が流れます。'],
                    ['changed', 'Los pilotos bloqueados se ocultan en la selección y no los usan los bots.', 'Locked drivers are hidden in character select and not used by bots.', 'ロック中のドライバーは選択画面に表示されず、ボットも使用しません。'],
                    ['improved', 'Nueva barra de vida del jefe y textos de carga «PREPÁRATE PARA EL PRÓXIMO DUELO».', 'A new boss health bar and "GEAR UP FOR THE NEXT SHOWDOWN" loading texts.', '新しいボスの体力バーと「次の決戦に備えよ」のロード画面テキスト。']
                ] },
                { heading: { es: 'Correcciones', en: 'Fixes', ja: '修正' }, items: [
                    ['fixed', 'Sgt. Briggs ya se puede conducir con normalidad.', 'Sgt. Briggs can now be driven normally.', 'Sgt. Briggsが正常に運転できるように修正。'],
                    ['fixed', 'Online: las ruedas, la carrocería y el piloto siguen al vehículo, y Makoto ya no aparece en pose T.', 'Online: wheels, body and driver now follow the vehicle, and Makoto no longer appears in a T-pose.', 'オンライン：タイヤ、車体、ドライバーが車両に追従し、MakotoがTポーズにならないように修正。'],
                    ['fixed', 'La ultimate de Mischief se ve online igual que offline.', 'Mischief\'s ultimate looks the same online as offline.', 'Mischiefのアルティメットがオンラインでもオフラインと同じ表示に。'],
                    ['fixed', 'Bots que se congelaban tras morir atrapados por Storm o Makoto, y controles bloqueados al cambiar de héroe.', 'Bots freezing after dying while caught by Storm or Makoto, and controls locked after swapping heroes.', 'StormやMakotoに捕まって倒れたボットが固まる問題と、ヒーロー変更後に操作できない問題を修正。']
                ] }
            ]
        },
        {
            id: '2026-11-16', date: '2026-11-16',
            title: { es: 'Conducción arcade y Rumbler', en: 'Arcade driving and Rumbler', ja: 'アーケード操作とRumbler' },
            summary: {
                es: 'Todos los vehículos estrenan una conducción arcade nueva, Rumbler recibe su kit y el torneo gana un jefe final.',
                en: 'Every vehicle gets new arcade driving, Rumbler receives her kit and the tournament gains a final boss.',
                ja: '全車両に新しいアーケード操作を導入し、Rumblerのアビリティが揃い、トーナメントに最終ボスが登場。'
            },
            groups: [
                { heading: { es: 'Conducción', en: 'Driving', ja: 'ドライビング' }, items: [
                    ['changed', 'Nueva física de conducción arcade para todos los vehículos, con armas, habilidades y turbo intactos.', 'New arcade driving physics for every vehicle, with weapons, abilities and turbo intact.', '武器、アビリティ、ターボはそのままに、全車両へ新しいアーケード物理を導入。'],
                    ['added', 'Giro en el sitio, derrape con freno de mano (también marcha atrás) y giro en el aire.', 'Spin in place, handbrake drifting (in reverse too) and air steering.', 'その場旋回、ハンドブレーキドリフト（バックでも可）、空中での旋回。'],
                    ['added', 'Los vehículos suben bordillos y escalones de hasta 0,5 m sin frenarse.', 'Vehicles climb curbs and steps up to 0.5 m without slowing down.', '高さ0.5mまでの縁石や段差を減速せずに乗り越えられます。'],
                    ['added', 'La carrocería se inclina con los giros, aceleraciones, aterrizajes, choques e impactos de misiles.', 'The body leans with turns, acceleration, landings, crashes and missile hits.', '車体が旋回、加速、着地、衝突、ミサイル被弾に合わせて傾きます。'],
                    ['improved', 'Makoto se inclina en las curvas como una moto pesada y su manillar gira con la horquilla.', 'Makoto leans into turns like a heavy bike, and its handlebar turns with the fork.', 'Makotoが重量級バイクのようにコーナーで傾き、ハンドルがフォークと連動して動きます。'],
                    ['changed', 'La barra de turbo completa vuelve a durar unos 82 segundos y solo se recarga con el ítem de turbo.', 'A full turbo bar lasts about 82 seconds again and only refills with the turbo item.', 'ターボゲージ満タンで再び約82秒持続し、ターボアイテムでのみ回復。'],
                    ['improved', 'Los bots conducen con la nueva física y apuntan delante del objetivo al embestir.', 'Bots drive with the new physics and aim ahead of their target when ramming.', 'ボットが新しい物理で運転し、体当たり時に目標の進行方向を狙うように。']
                ] },
                { heading: { es: 'Rumbler', en: 'Rumbler', ja: 'Rumbler' }, items: [
                    ['added', 'Q – Spike Rush: embestida con púas que atrapa al enemigo, se sube encima y lo raja.', 'Q – Spike Rush: a spiked charge that grabs the enemy, climbs on top and shreds it.', 'Q – Spike Rush：スパイクで突進して敵を捕らえ、上に乗って切り裂きます。'],
                    ['added', 'E – Bounce Slam: salto con 3 rebotes y ondas expansivas que ralentizan.', 'E – Bounce Slam: a jump with 3 bounces and slowing shockwaves.', 'E – Bounce Slam：3回バウンドするジャンプと、敵を減速させる衝撃波。'],
                    ['added', 'R – Saw Storm: lanza dos sierras gigantes que persiguen y trituran enemigos.', 'R – Saw Storm: throws two giant homing saws that grind enemies.', 'R – Saw Storm：敵を追尾して切り刻む巨大なノコギリを2枚投げます。'],
                    ['added', 'Bot propio que usa sus tres habilidades.', 'Her own bot that uses all three abilities.', '3つのアビリティを使う専用ボット。']
                ] },
                { heading: { es: 'Torneo', en: 'Tournament', ja: 'トーナメント' }, items: [
                    ['added', 'Dificultad BOSS (nivel 10), barra de jefe en el HUD y Rumbler como jefe final en su propio combate.', 'BOSS difficulty (level 10), a boss bar on the HUD and Rumbler as the final boss in a match of her own.', 'BOSS難易度（レベル10）、HUDのボスバー、専用マッチで戦う最終ボスRumbler。'],
                    ['changed', 'En el torneo no se puede cambiar de personaje al morir.', 'You can no longer change character on death in the tournament.', 'トーナメントでは撃破時にキャラクターを変更できなくなりました。']
                ] },
                { heading: { es: 'Efectos', en: 'Effects', ja: 'エフェクト' }, items: [
                    ['added', 'Al explotar un vehículo salen despedidas sus ruedas y hay varias explosiones secundarias.', 'When a vehicle explodes, its wheels fly off and several secondary explosions go off.', '車両が爆発するとタイヤが吹き飛び、複数の二次爆発が発生します。'],
                    ['added', 'Sonidos de explosión variados al morir.', 'Varied explosion sounds on death.', '撃破時の爆発音にバリエーションを追加。'],
                    ['fixed', 'El retrato del HUD queda recortado dentro de su marco.', 'The HUD portrait now stays cropped inside its frame.', 'HUDのポートレートが枠内に収まるように修正。'],
                    ['fixed', 'Puntos brillantes que aparecían sobre la pintura de los vehículos.', 'Bright specks that appeared on vehicle paint.', '車両の塗装に現れる光る点を修正。']
                ] },
                { heading: { es: 'Menú', en: 'Menu', ja: 'メニュー' }, items: [
                    ['added', 'Tarjeta de Minijuegos en el modo Solo (Kart y Zombie Survival, próximamente).', 'A Minigames card in Solo mode (Kart and Zombie Survival, coming soon).', 'ソロモードにミニゲームカードを追加（カート、ゾンビサバイバルは近日公開）。'],
                    ['improved', 'En la selección de personaje los vehículos caen al suelo con un pequeño rebote.', 'In character select, vehicles drop onto the floor with a small bounce.', 'キャラクター選択画面で車両が小さくバウンドしながら着地するように。']
                ] }
            ]
        },
        {
            id: '2026-11-11', date: '2026-11-11',
            title: { es: 'Sixpack y bots más listos', en: 'Sixpack and smarter bots', ja: 'Sixpackと賢くなったボット' },
            summary: {
                es: 'Un nuevo ítem de salvas de cohetes, misiles más espectaculares, una Mischief renovada y bots que piensan mejor.',
                en: 'A new rocket-salvo item, flashier missiles, a reworked Mischief and bots that think better.',
                ja: 'ロケット一斉発射の新アイテム、迫力を増したミサイル、生まれ変わったMischief、そして賢くなったボット。'
            },
            groups: [
                { heading: { es: 'Ítems y misiles', en: 'Items and missiles', ja: 'アイテムとミサイル' }, items: [
                    ['added', 'Nuevo ítem Sixpack: se carga encendiendo 6 luces y lanza dos salvas de 6 cohetes teledirigidos.', 'New Sixpack item: it charges by lighting 6 lamps and fires two salvos of 6 homing rockets.', '新アイテムSixpack：6つのランプを点灯させてチャージし、追尾ロケット6発の一斉射撃を2回行います。'],
                    ['added', 'Barra de carga del Sixpack bajo la retícula.', 'A Sixpack charge bar under the reticle.', '照準の下にSixpackのチャージバーを表示。'],
                    ['improved', 'Todos los misiles dejan estelas de humo de su color, con llama, brillo y brasas.', 'All missiles leave smoke trails in their own color, with flame, glow and embers.', 'すべてのミサイルが固有色の煙を残し、炎、光、火の粉を伴うように。'],
                    ['added', 'Sonidos propios de lanzamiento y de vuelo para cada misil.', 'Dedicated launch and flight sounds for each missile.', 'ミサイルごとに専用の発射音と飛行音を追加。'],
                    ['improved', 'Blaze tiene sonido de lanzamiento y una explosión más potente con temblor de cámara.', 'Blaze has a launch sound and a stronger explosion with camera shake.', 'Blazeに発射音と、カメラが揺れるより強力な爆発を追加。'],
                    ['fixed', 'Los misiles teledirigidos ya no confunden un puente con el suelo.', 'Homing missiles no longer mistake a bridge for the ground.', '追尾ミサイルが橋を地面と誤認しないように修正。']
                ] },
                { heading: { es: 'Héroes', en: 'Heroes', ja: 'ヒーロー' }, items: [
                    ['changed', 'Ultimate de Mischief rediseñada: salta sobre un enemigo, ataca sola desde su techo y su coche es tragado por un portal de tentáculos.', 'Mischief\'s ultimate reworked: she leaps onto an enemy, strikes on her own from the roof, and her car is swallowed by a tentacle portal.', 'Mischiefのアルティメットを刷新：敵に飛び乗り、屋根の上から自動で攻撃し、車両は触手のポータルに飲み込まれます。'],
                    ['improved', 'Bono Roar arrastra con tentáculos hasta 3 vehículos cercanos y hace más daño.', 'Bono Roar drags up to 3 nearby vehicles with tentacles and deals more damage.', 'Bono Roarが触手で近くの車両を最大3台引き寄せ、ダメージも増加。'],
                    ['improved', 'Code Red de Welfare: domo de energía más grande y el doble de daño.', 'Welfare\'s Code Red: a larger energy dome and double damage.', 'WelfareのCode Red：エネルギードームが拡大し、ダメージが2倍に。'],
                    ['improved', 'Deadloader pega más fuerte con el Slam y su ultimate, y aturde durante toda la ultimate.', 'Deadloader hits harder with Slam and his ultimate, and stuns throughout the ultimate.', 'DeadloaderのSlamとアルティメットの威力が上がり、アルティメット中は常にスタンさせます。'],
                    ['fixed', 'La embestida de Juggernaut y la pala de Deadloader agarran bien y ya no atraviesan paredes.', 'Juggernaut\'s Ram and Deadloader\'s shovel now grab properly and no longer push through walls.', 'JuggernautのラムとDeadloaderのショベルが正しく掴み、壁を貫通しないように修正。'],
                    ['fixed', 'La barra de Sneaky se oculta mientras es invisible.', 'Sneaky\'s headbar hides while she is cloaked.', '透明化中はSneakyの頭上バーが非表示に。']
                ] },
                { heading: { es: 'Bots', en: 'Bots', ja: 'ボット' }, items: [
                    ['added', 'Los bots usan Remote Shock, Sixpack y Blaze según la situación.', 'Bots use Remote Shock, Sixpack and Blaze depending on the situation.', 'ボットが状況に応じてRemote Shock、Sixpack、Blazeを使用。'],
                    ['improved', 'Sin enemigos a la vista, los bots exploran el mapa.', 'With no enemies in sight, bots explore the map.', '敵が見えないとき、ボットがマップを探索するように。'],
                    ['improved', 'Eligen ítems con cabeza, no los gastan contra enemigos con escudo y saben huir.', 'They pick items sensibly, don\'t waste them on shielded enemies and know when to escape.', 'アイテムを賢く選び、シールド中の敵に無駄撃ちせず、逃げる判断もできるように。']
                ] },
                { heading: { es: 'HUD y menús', en: 'HUD and menus', ja: 'HUDとメニュー' }, items: [
                    ['added', 'Contador de combos en el HUD.', 'A combo counter on the HUD.', 'HUDにコンボカウンターを追加。'],
                    ['added', 'Aviso de juego en desarrollo con acceso a Discord, y aviso del modo online experimental.', 'An in-development notice with a Discord link, and an experimental online mode notice.', 'Discordリンク付きの開発中のお知らせと、実験的なオンラインモードのお知らせ。'],
                    ['changed', 'En Online solo se muestran Duelo por equipos y Todos contra todos.', 'Online now shows only Team Deathmatch and Free for All.', 'オンラインではチームデスマッチとフリー・フォー・オールのみ表示。'],
                    ['improved', 'El HUD y las habilidades siguen el idioma elegido.', 'The HUD and abilities follow the selected language.', 'HUDとアビリティ名が選択した言語に対応。']
                ] },
                { heading: { es: 'Correcciones', en: 'Fixes', ja: '修正' }, items: [
                    ['fixed', 'Makoto ya no se queda pegado a los restos de vehículos y gira igual que Breakway.', 'Makoto no longer sticks to wrecks and turns as tightly as Breakway.', 'Makotoが残骸に引っかからず、Breakwayと同じ旋回半径になるように修正。'],
                    ['fixed', 'En el torneo ya no se puede cambiar de personaje.', 'You can no longer switch characters in the tournament.', 'トーナメント中にキャラクターを変更できる問題を修正。'],
                    ['fixed', 'La iluminación del suelo ya no cambia al girar la cámara.', 'Ground lighting no longer changes as the camera turns.', 'カメラを回すと地面の明るさが変わる問題を修正。']
                ] }
            ]
        },
        {
            id: '2026-11-05', date: '2026-11-05',
            title: { es: 'Modo Torneo y online renovado', en: 'Tournament mode and online overhaul', ja: 'トーナメントモードとオンライン刷新' },
            summary: {
                es: 'Nuevo modo Torneo, un online mucho más estable con bots y equipos, y más del doble de FPS.',
                en: 'A new Tournament mode, much more stable online with bots and teams, and more than double the FPS.',
                ja: '新しいトーナメントモード、ボットとチームに対応した安定したオンライン、そして2倍以上のFPS。'
            },
            groups: [
                { heading: { es: 'Torneo', en: 'Tournament', ja: 'トーナメント' }, items: [
                    ['added', 'Modo Torneo: elige héroe y enfréntate a fases con cada vez más rivales, hasta 9.', 'Tournament mode: pick a hero and fight phases with more and more rivals, up to 9.', 'トーナメントモード：ヒーローを選び、ライバルが増えていくフェーズ（最大9人）に挑戦。'],
                    ['added', 'Pantalla de rivales antes de cada combate, con anunciador.', 'A rivals screen before each fight, with an announcer.', '各戦闘前にアナウンサー付きのライバル紹介画面。'],
                    ['added', 'Tienes 4 vidas y cada rival 1, con cuenta atrás READY? / GO!', 'You have 4 lives and each rival has 1, with a READY? / GO! countdown.', 'プレイヤーは4ライフ、ライバルは1ライフ。「READY? / GO!」のカウントダウン付き。'],
                    ['added', 'Público que reacciona a golpes fuertes, eliminaciones y multi-kills.', 'A crowd that reacts to big hits, kills and multi-kills.', '強打、撃破、マルチキルに反応する観客。'],
                    ['added', 'Todos empiezan cada combate con misiles y Blaze.', 'Everyone starts each fight with missiles and Blaze.', '全員がミサイルとBlazeを持って各戦闘を開始。'],
                    ['changed', 'Frostline está disponible en Todos contra todos y en el torneo.', 'Frostline is available in Free for All and the tournament.', 'Frostlineがフリー・フォー・オールとトーナメントで使用可能に。']
                ] },
                { heading: { es: 'Online', en: 'Online', ja: 'オンライン' }, items: [
                    ['added', 'Elige equipo Rojo o Azul en el lobby; los modos por equipos son 5 contra 5.', 'Pick Red or Blue team in the lobby; team modes are 5 vs 5.', 'ロビーで赤チームか青チームを選択。チームモードは5対5。'],
                    ['added', 'Bots online para completar los huecos de la sala.', 'Online bots to fill empty room slots.', 'ルームの空き枠を埋めるオンラインボット。'],
                    ['added', 'Opción de usar como anfitrión al jugador con mejor conexión.', 'An option to make the player with the best connection the host.', '最も接続の良いプレイヤーをホストにするオプション。'],
                    ['added', 'Selección de héroe con 18 s compartidos y héroe aleatorio si no eliges.', 'Hero select with a shared 18 s timer and a random hero if you don\'t pick.', '18秒の共通制限時間でヒーローを選択し、未選択ならランダムに決定。'],
                    ['improved', 'Compensación de lag en la ametralladora y predicción de habilidades, proyectiles y efectos.', 'Machine gun lag compensation and prediction for abilities, projectiles and effects.', 'マシンガンのラグ補正と、アビリティ・弾・エフェクトの予測処理。'],
                    ['improved', 'El combate a pie, Ultra Gun, Remote Shock, Sixpack y el auto-volteo funcionan online.', 'On-foot combat, the Ultra Gun, Remote Shock, Sixpack and auto-flip work online.', '徒歩戦闘、Ultra Gun、Remote Shock、Sixpack、自動起き上がりがオンラインで動作。'],
                    ['fixed', 'Desconexiones de Steam en partidas de 4 jugadores y problemas con ping alto.', 'Steam disconnects in 4-player matches and high-ping issues.', '4人対戦でのSteam切断と高Ping時の問題を修正。']
                ] },
                { heading: { es: 'Controles', en: 'Controls', ja: '操作' }, items: [
                    ['added', 'Tecla de marcador (Tab) reasignable, y Rearview y Rear Attack en la lista de controles.', 'A rebindable Scoreboard key (Tab), and Rearview and Rear Attack in the controls list.', '割り当て変更可能なスコアボードキー（Tab）と、操作一覧にRearviewとRear Attackを追加。'],
                    ['changed', 'El agarre depende del peso sobre cada rueda: a baja velocidad en paredes el vehículo resbala y cae.', 'Grip depends on the weight on each wheel: at low speed on walls the vehicle slides and falls.', '各タイヤにかかる荷重でグリップが決まり、低速で壁を走ると滑り落ちるように。']
                ] },
                { heading: { es: 'Rendimiento y visuales', en: 'Performance and visuals', ja: 'パフォーマンスとビジュアル' }, items: [
                    ['improved', 'Con 10 jugadores el juego pasa de unos 24 FPS a unos 60.', 'With 10 players the game goes from about 24 FPS to about 60.', '10人プレイ時のフレームレートが約24FPSから約60FPSに向上。'],
                    ['improved', 'Sombras del sol más estables y sin cortes.', 'More stable sun shadows without gaps.', '太陽の影がより安定し、途切れなくなりました。'],
                    ['added', 'Torreta trasera animada para Blaze y las armas del vehículo.', 'An animated rear turret for Blaze and vehicle weapons.', 'Blazeと車両武器用のアニメーション付きリアタレット。'],
                    ['improved', 'Remote Shock reposa sobre el suelo y se inclina con la pendiente.', 'Remote Shock rests on the ground and tilts with the slope.', 'Remote Shockが地面に設置され、傾斜に合わせて傾くように。'],
                    ['improved', 'La flecha sobre cada piloto y los paneles del torneo usan el color de cada personaje.', 'The arrow above each driver and the tournament panels use each character\'s color.', 'ドライバー頭上の矢印とトーナメントのパネルにキャラクター固有色を使用。'],
                    ['added', 'La ultimate de Mischief se puede cancelar volviendo a pulsar la tecla.', 'Mischief\'s ultimate can be cancelled by pressing the key again.', 'Mischiefのアルティメットはキーを再度押すとキャンセル可能に。']
                ] }
            ]
        },
        {
            id: '2026-10-09', date: '2026-10-09',
            title: { es: 'Mischief y Sunsprings', en: 'Mischief and Sunsprings', ja: 'MischiefとSunsprings' },
            summary: {
                es: 'Un nuevo héroe, un nuevo escenario y nuevas habilidades de piloto.',
                en: 'A new hero, a new stage and new driver abilities.',
                ja: '新ヒーロー、新ステージ、新しいドライバーアビリティ。'
            },
            groups: [{ items: [
                ['added', 'Nuevo héroe: Mischief.', 'New hero: Mischief.', '新ヒーロー：Mischief。'],
                ['added', 'Nuevo escenario: Sunsprings.', 'New stage: Sunsprings.', '新ステージ：Sunsprings。'],
                ['added', 'Nuevas habilidades de piloto y Mini Habilidades.', 'New driver abilities and Mini Abilities.', '新しいドライバーアビリティとミニアビリティ。'],
                ['added', 'Nuevas animaciones de personajes.', 'New character animations.', 'キャラクターの新しいアニメーション。'],
                ['added', 'Integración con Discord.', 'Discord integration.', 'Discord連携。'],
                ['improved', 'Mejoras generales de jugabilidad.', 'General gameplay improvements.', 'ゲームプレイ全般の改善。']
            ] }]
        },
        {
            id: '2026-09-29', date: '2026-09-29',
            title: { es: 'Pantalla dividida', en: 'Split-screen', ja: '画面分割' },
            summary: {
                es: 'Ya se puede jugar con un amigo en la misma pantalla.',
                en: 'You can now play with a friend on the same screen.',
                ja: '同じ画面で友達と一緒に遊べるようになりました。'
            },
            groups: [{ items: [
                ['added', 'Modo de pantalla dividida para dos jugadores.', 'Two-player split-screen mode.', '2人用の画面分割モード。'],
                ['improved', 'Mejoras de jugabilidad, personajes y escenarios.', 'Gameplay, character and stage improvements.', 'ゲームプレイ、キャラクター、ステージの改善。']
            ] }]
        },
        {
            id: '2026-08-27', date: '2026-08-27',
            title: { es: 'Nuevos modelos de personajes', en: 'New character models', ja: 'キャラクターモデルを一新' },
            summary: {
                es: 'Todos los pilotos estrenan modelo 3D.',
                en: 'Every driver gets a new 3D model.',
                ja: '全ドライバーの3Dモデルを一新。'
            },
            groups: [{ items: [
                ['added', 'Nuevos modelos para Sneaky, Breakway y Juggernaut.', 'New models for Sneaky, Breakway and Juggernaut.', 'Sneaky、Breakway、Juggernautの新モデル。'],
                ['added', 'Nuevos modelos para el resto de pilotos.', 'New models for the rest of the drivers.', '残りのドライバーの新モデル。']
            ] }]
        },
        {
            id: '2026-07-27', date: '2026-07-27',
            title: { es: 'Habilidades de héroe e interacciones', en: 'Hero abilities and interactions', ja: 'ヒーローアビリティと掛け合い' },
            summary: {
                es: 'Breakway y Juggernaut estrenan habilidades y los personajes empiezan a hablar entre ellos.',
                en: 'Breakway and Juggernaut get their abilities and characters start talking to each other.',
                ja: 'BreakwayとJuggernautのアビリティが登場し、キャラクター同士が会話を始めます。'
            },
            groups: [{ items: [
                ['added', 'Kit completo de Breakway: dos habilidades y su ultimate.', 'Breakway\'s full kit: two abilities and his ultimate.', 'Breakwayの全アビリティ：2つのスキルとアルティメット。'],
                ['added', 'Primera habilidad de Juggernaut: Ram.', 'Juggernaut\'s first ability: Ram.', 'Juggernautの最初のアビリティ：Ram。'],
                ['added', 'Sistema de interacciones entre personajes, con voces.', 'A character interaction system with voice lines.', 'ボイス付きのキャラクター掛け合いシステム。'],
                ['added', 'Nuevo sistema de colisiones.', 'A new collision system.', '新しい衝突システム。'],
                ['added', 'Nuevo gestor de audio.', 'A new audio manager.', '新しいオーディオマネージャー。'],
                ['fixed', 'Pantalla de Game Over.', 'The Game Over screen.', 'ゲームオーバー画面を修正。']
            ] }]
        },
        {
            id: '2026-06-30', date: '2026-06-30',
            title: { es: 'Nueva base de red e ítems', en: 'New network base and items', ja: '新ネットワーク基盤とアイテム' },
            summary: {
                es: 'El juego cambia de motor de red y renueva su sistema de ítems.',
                en: 'The game switches network engines and renews its item system.',
                ja: 'ネットワークエンジンを移行し、アイテムシステムを刷新しました。'
            },
            groups: [{ items: [
                ['changed', 'Migración a un nuevo sistema de red (PurrNet).', 'Migration to a new network system (PurrNet).', '新しいネットワークシステム（PurrNet）へ移行。'],
                ['improved', 'Sistema de ítems optimizado e inventario funcional.', 'An optimized item system and a working inventory.', 'アイテムシステムの最適化とインベントリの実装。'],
                ['added', 'Nuevo ítem de curación.', 'A new health pickup.', '新しい回復アイテム。'],
                ['added', 'Nuevas notificaciones en pantalla.', 'New on-screen notifications.', '新しい画面通知。'],
                ['added', 'Nuevos sonidos de interfaz y pantalla de carga mejorada.', 'New UI sounds and an improved loading screen.', '新しいUIサウンドと改善されたロード画面。'],
                ['added', 'Escena de créditos.', 'A credits scene.', 'クレジット画面。'],
                ['fixed', 'Detector de enemigos, barra de vida y menú.', 'Enemy detector, health bar and menu.', '敵検知、体力バー、メニューを修正。']
            ] }]
        },
        {
            id: '2026-05-07', date: '2026-05-07',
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
                    ['added', 'Nuevo mapa Summit Valley: una enorme zona suburbana abandonada, el primer contacto de los rebeldes con el exterior.', 'New Summit Valley map: a huge abandoned suburban area, the rebels\' first contact with the outside.', '新マップ「サミットバレー」：反乱軍が初めて外の世界と接触する、広大な廃墟の郊外。'],
                    ['added', 'Objetos destruibles distribuidos por diferentes zonas del mapa.', 'Destructible objects spread across different areas of the map.', 'マップ各所に破壊可能なオブジェクトを配置。'],
                    ['added', 'Portales de transporte para moverte rápidamente entre puntos estratégicos.', 'Transport portals to move quickly between strategic points.', '戦略拠点間をすばやく移動できる転送ポータル。'],
                    ['added', 'Puntos elevados y rutas secundarias para jugadores más agresivos o tácticos.', 'Elevated positions and secondary routes for more aggressive or tactical players.', '攻撃的・戦術的なプレイヤー向けの高台とサブルート。'],
                    ['improved', 'Mejor ritmo de combate, iluminación y efectos ambientales.', 'Better combat pacing, lighting and environmental effects.', '戦闘のテンポ、照明、環境エフェクトを改善。']
                ] },
                { heading: { es: 'Balance: conducción', en: 'Balance: handling', ja: 'バランス：ハンドリング' }, items: [
                    ['improved', 'Mejor respuesta en curvas cerradas y aceleración más natural.', 'Better response in tight turns and a more natural acceleration feel.', '急カーブでのレスポンス向上と、より自然な加速感。'],
                    ['improved', 'Más estabilidad y control durante impactos, colisiones y combate intenso.', 'More stability and control during impacts, collisions and intense combat.', '衝撃、衝突、激しい戦闘中の安定性と操作性を向上。'],
                    ['improved', 'Transiciones más suaves entre velocidad, frenado y derrapes.', 'Smoother transitions between speed, braking and drifting.', '加速、ブレーキ、ドリフト間の切り替えをより滑らかに。']
                ] },
                { heading: { es: 'Sistema: Mini Habilidades', en: 'System: Mini Abilities', ja: 'システム：ミニアビリティ' }, items: [
                    ['added', 'Shock: descarga eléctrica de corto alcance que paraliza temporalmente a los enemigos cercanos.', 'Shock: a short-range electric discharge that temporarily paralyzes nearby enemies.', 'Shock：近くの敵を一時的に麻痺させる近距離の放電。'],
                    ['added', 'Shield: escudo temporal que bloquea parte del daño recibido.', 'Shield: a temporary shield that blocks part of the damage taken.', 'Shield：受けるダメージの一部を短時間ブロックするシールド。']
                ] },
                { heading: { es: 'Vehículos', en: 'Vehicles', ja: '車両' }, items: [
                    ['added', 'Makoto, la primera motocicleta del juego.', 'Makoto, the game\'s first motorcycle.', 'ゲーム初のオートバイ「Makoto」。'],
                    ['improved', 'Sprayer tiene un modelo más ligero y estilizado.', 'Sprayer has a lighter, more stylized model.', 'Sprayerのモデルをより軽量でスタイリッシュに。'],
                    ['changed', 'Breakway fue reemplazado por una versión optimizada.', 'Breakway was replaced by an optimized version.', 'Breakwayを最適化版に置き換え。']
                ] }
            ]
        }
    ];

    const root = document.querySelector('#changelog');
    if (!root) return;
    const list = root.querySelector('.cl-releases');
    const indexList = root.querySelector('.cl-index-list');
    const filters = root.querySelector('.cl-filters');
    const langIndex = { es: 1, en: 2, ja: 3 };
    let typeFilter = 'all';

    const langOf = () => (ui[document.documentElement.lang] ? document.documentElement.lang : 'es');
    const el = (tag, cls, text) => { const node = document.createElement(tag); if (cls) node.className = cls; if (text != null) node.textContent = text; return node; };
    const fmtDate = (iso, lang, style = 'long') => new Intl.DateTimeFormat({ es: 'es-ES', en: 'en-US', ja: 'ja-JP' }[lang], { year: 'numeric', month: style, day: 'numeric', timeZone: 'UTC' }).format(new Date(iso + 'T00:00:00Z'));
    const keep = item => typeFilter === 'all' || item[0] === typeFilter;
    const visibleGroups = release => release.groups.map(g => ({ ...g, items: g.items.filter(keep) })).filter(g => g.items.length);
    const countItems = groups => groups.reduce((sum, g) => sum + g.items.length, 0);

    function render() {
        const lang = langOf();
        const t = ui[lang];
        root.querySelectorAll('[data-cl]').forEach(node => { const v = t[node.dataset.cl]; if (typeof v === 'string') node.textContent = v; });
        filters.setAttribute('aria-label', t.filterLabel);
        document.title = `${t.docTitle} | Rearview`;

        const visible = releases.map(r => ({ ...r, shown: visibleGroups(r) })).filter(r => r.shown.length);
        root.querySelector('[data-stat="releases"]').textContent = visible.length;
        root.querySelector('[data-stat="changes"]').textContent = visible.reduce((s, r) => s + countItems(r.shown), 0);
        root.querySelector('[data-stat="latest"]').textContent = visible[0] ? fmtDate(visible[0].date, lang, 'short') : '—';

        filters.replaceChildren(...['all', 'added', 'improved', 'changed', 'fixed'].map(key => {
            const button = el('button', 'cl-filter', key === 'all' ? t.all : t.types[key]);
            button.type = 'button';
            button.setAttribute('aria-pressed', String(key === typeFilter));
            button.addEventListener('click', () => { typeFilter = key; render(); });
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
            meta.append(time);
            if (r.badge) meta.append(el('span', 'cl-badge', r.badge));
            meta.append(el('span', 'cl-count', t.changes(countItems(r.shown))));

            const head = el('header', 'cl-release-head');
            head.append(meta, el('h2', null, r.title[lang]), el('p', 'cl-summary', r.summary[lang]));
            article.append(head);

            r.shown.forEach(group => {
                const section = el('section', 'cl-group');
                if (group.heading) section.append(el('h3', null, group.heading[lang]));
                const ul = el('ul', 'cl-items');
                group.items.forEach(item => {
                    const li = el('li', 'cl-item');
                    li.append(el('span', `cl-tag cl-tag--${item[0]}`, t.types[item[0]]), el('span', 'cl-text', item[langIndex[lang]]));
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
    const jump = () => { const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (target) target.scrollIntoView({ behavior: 'instant' }); };
    if (location.hash) { if (document.readyState === 'complete') jump(); else window.addEventListener('load', jump, { once: true }); }
})();
