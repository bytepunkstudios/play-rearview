#!/usr/bin/env node
// Turns the game's pending changelog into a new version on the Updates page.
//
//   node tools/add-release.js --pending <CHANGELOG-pendiente.json> --version 0.9.31 [--date 2026-11-28] [--clear]
//   node tools/add-release.js --pending <file> --notes      (only prints Spanish release notes, changes nothing)
//   node tools/add-release.js --pending <file> --clear-only (only empties the pending file)
//
// Adds the version on top of changelog.json, rebuilds patch-notes.json and, with --clear,
// empties the pending file. Fails without touching anything if there is nothing to publish.
const fs = require('fs');
const path = require('path');
const { buildFeed, TYPES } = require('./build-feed');

const LANGS = ['es', 'en', 'ja'];
const KINDS = Object.keys(TYPES.es);
const root = path.join(__dirname, '..');

function args() {
    const out = {};
    const list = process.argv.slice(2);
    for (let i = 0; i < list.length; i++) {
        const key = list[i].replace(/^--/, '');
        if (['clear', 'notes', 'clear-only'].includes(key)) out[key] = true;
        else out[key] = list[++i];
    }
    return out;
}

const filled = text => typeof text === 'string' && text.trim() !== '';
const localized = value => value && LANGS.every(l => filled(value[l]));
const fail = message => { console.error('ERROR: ' + message); process.exit(1); };

function clearPending(file, pending) {
    pending.title = { es: '', en: '', ja: '' };
    pending.summary = { es: '', en: '', ja: '' };
    pending.changes = [];
    fs.writeFileSync(file, JSON.stringify(pending, null, 2) + '\n');
}

function readPending(file) {
    const pending = JSON.parse(fs.readFileSync(file, 'utf8').replace(/^﻿/, ''));
    const changes = Array.isArray(pending.changes) ? pending.changes : [];
    changes.forEach((c, i) => {
        const where = `cambio ${i + 1}`;
        if (!KINDS.includes(c.type)) fail(`${where}: "type" debe ser ${KINDS.join(', ')}.`);
        if (!localized(c.group)) fail(`${where}: falta "group" en es/en/ja.`);
        if (!LANGS.every(l => filled(c[l]))) fail(`${where}: falta el texto en es/en/ja.`);
    });
    return { pending, changes };
}

function groupChanges(changes) {
    const groups = [];
    for (const c of changes) {
        let group = groups.find(g => g.heading.es === c.group.es);
        if (!group) groups.push(group = { heading: { es: c.group.es, en: c.group.en, ja: c.group.ja }, items: [] });
        group.items.push([c.type, c.es, c.en, c.ja]);
    }
    return groups;
}

function listJoin(names, lang) {
    if (lang === 'ja') return names.join('、');
    const and = lang === 'es' ? ' y ' : ' and ';
    return names.length < 2 ? names.join('') : names.slice(0, -1).join(', ') + and + names[names.length - 1];
}

function fallbackSummary(groups) {
    const names = lang => groups.map(g => lang === 'en' ? g.heading.en : g.heading[lang]);
    return {
        es: `Cambios en ${listJoin(names('es').map(n => n.toLowerCase()), 'es')}.`,
        en: `Changes to ${listJoin(names('en').map(n => n.toLowerCase()), 'en')}.`,
        ja: `${listJoin(names('ja'), 'ja')}の変更。`
    };
}

function releaseNotes(title, summary, groups) {
    const lines = [`## ${title.es}`, '', summary.es];
    for (const g of groups) {
        lines.push('', `### ${g.heading.es}`, '');
        for (const item of g.items) lines.push(`- **${TYPES.es[item[0]]}:** ${item[1]}`);
    }
    return lines.join('\n') + '\n';
}

const opts = args();
if (!opts.pending) fail('Indica --pending <archivo>.');
const { pending, changes } = readPending(opts.pending);
if (opts['clear-only']) { clearPending(opts.pending, pending); console.log('Registro pendiente vaciado.'); process.exit(0); }
if (!changes.length) fail('No hay cambios pendientes que publicar.');
const groups = groupChanges(changes);
const words = text => text.trim().split(/\s+/).length;
const tooLong = changes.filter(c => words(c.es) > 30);
if (changes.length > 45) console.warn(`AVISO: ${changes.length} cambios; las reglas de Rearview/CLAUDE.md piden 45 como maximo. Conviene consolidarlos antes de publicar.`);
if (tooLong.length) console.warn(`AVISO: ${tooLong.length} cambios pasan de 30 palabras, por ejemplo: "${tooLong[0].es.slice(0, 80)}..."`);
const version = (opts.version || '').replace(/^v/, '');
const title = localized(pending.title) ? pending.title : { es: `Rearview ${version}`, en: `Rearview ${version}`, ja: `Rearview ${version}` };
const summary = localized(pending.summary) ? pending.summary : fallbackSummary(groups);

if (opts.notes) {
    const notes = releaseNotes(title, summary, groups);
    process.stdout.write(localized(pending.title) || version ? notes : notes.replace(/^## .*\n\n/, ''));
    process.exit(0);
}

if (!/^\d+\.\d+\.\d+$/.test(version)) fail('Indica --version como 0.9.31.');
const date = opts.date || new Date().toLocaleDateString('en-CA');
if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) fail('La fecha debe ser AAAA-MM-DD.');

const file = path.join(root, 'changelog.json');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
if (data.releases.some(r => r.id === version)) fail(`La versión ${version} ya está en changelog.json.`);
data.releases.unshift({ id: version, version, date, title, summary, groups });
fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
buildFeed(root);

if (opts.clear) clearPending(opts.pending, pending);
console.log(`Añadida la versión ${version} (${date}): ${changes.length} cambios en ${groups.length} grupos.`);
