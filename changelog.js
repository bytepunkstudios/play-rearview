// Game changelog for the Updates page. Text only, newest update first.
// The data lives in changelog.json (tools/add-release.js adds new versions).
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
            statLatest: 'ÚLTIMA VERSIÓN',
            version: 'VERSIÓN',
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
            statLatest: 'LATEST VERSION',
            version: 'VERSION',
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
            statLatest: '最新バージョン',
            version: 'バージョン',
            filterLabel: '変更の種類で絞り込む',
            all: 'すべて',
            index: '目次',
            readFull: 'パッチノート全文を読む',
            empty: 'この種類の変更はありません。',
            types: { added: '新規', improved: '改善', changed: '変更', fixed: '修正' },
            changes: n => `${n}件の変更`
        }
    };

    let releases = [];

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
        root.querySelector('[data-stat="latest"]').textContent = releases[0].version;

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
            a.append(el('small', 'cl-index-version', r.version), el('time', null, fmtDate(r.date, lang, 'short')), el('span', null, r.title[lang]));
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
            meta.append(el('span', 'cl-version', `${t.version} ${r.version}`), time);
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

    const jump = () => { const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (target) target.scrollIntoView({ behavior: 'instant' }); };
    fetch('changelog.json', { cache: 'no-cache' })
        .then(response => { if (!response.ok) throw new Error(response.status); return response.json(); })
        .then(data => {
            releases = data.releases;
            render();
            new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
            if (location.hash) { if (document.readyState === 'complete') jump(); else window.addEventListener('load', jump, { once: true }); }
        })
        .catch(() => { list.replaceChildren(el('p', 'cl-empty', ui[langOf()].empty)); });
})();
