#!/usr/bin/env node
// Builds patch-notes.json (website home + launcher news) from changelog.json.
// Usage: node tools/build-feed.js
const fs = require('fs');
const path = require('path');

const SITE = 'https://bytepunkstudios.github.io/play-rearview/';
const TYPES = {
    es: { added: 'Nuevo', improved: 'Mejora', changed: 'Cambio', fixed: 'Corrección' },
    en: { added: 'New', improved: 'Improved', changed: 'Changed', fixed: 'Fixed' },
    ja: { added: '新規', improved: '改善', changed: '変更', fixed: '修正' }
};
const LOCALES = { es: 'es-ES', en: 'en-US', ja: 'ja-JP' };
const COLUMN = { es: 1, en: 2, ja: 3 };
const IMAGES = ['hero_bg.png', 'arena.png', 'action.png', 'factions.png', 'maps.png'];

const formatDate = (iso, lang) => new Intl.DateTimeFormat(LOCALES[lang], { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(iso + 'T00:00:00Z'));

function body(release, lang) {
    if (release.feedBody) return release.feedBody[lang];
    const groups = release.groups.map(group =>
        (group.heading ? group.heading[lang] + '\n\n' : '') +
        group.items.map(item => `- [${TYPES[lang][item[0]]}] ${item[COLUMN[lang]]}`).join('\n'));
    return [release.summary[lang], ...groups].join('\n\n');
}

function buildFeed(root = path.join(__dirname, '..')) {
    const { releases } = JSON.parse(fs.readFileSync(path.join(root, 'changelog.json'), 'utf8'));
    const items = releases.map((r, n) => {
        const beta = Boolean(r.badge);
        return {
            version: r.version,
            type: beta ? r.badge : 'Actualización', type_en: beta ? r.badge : 'Update', type_ja: beta ? r.badge : 'アップデート',
            title: r.title.es, title_en: r.title.en, title_ja: r.title.ja,
            date: formatDate(r.date, 'es'), date_en: formatDate(r.date, 'en'), date_ja: formatDate(r.date, 'ja'),
            image: SITE + (beta ? 'hero_bg.png' : IMAGES[n % IMAGES.length]),
            url: r.link || 'patch-notes.html#v-' + r.id,
            summary: r.summary.es, summary_en: r.summary.en, summary_ja: r.summary.ja,
            body: body(r, 'es'), body_en: body(r, 'en'), body_ja: body(r, 'ja')
        };
    });
    const feed = { updated_at: releases[0].date, source: SITE + 'patch-notes.html', items };
    fs.writeFileSync(path.join(root, 'patch-notes.json'), JSON.stringify(feed, null, 2) + '\n');
    return items.length;
}

module.exports = { buildFeed, TYPES };
if (require.main === module) console.log(`patch-notes.json: ${buildFeed()} updates`);
