// Audit of the CRM team vault's decisions with the Site__Tool__CRM model (read only; prints ids, tiers and who answered).
// Usage: node audit.mjs <vault clone> <Site__Tool__CRM>/crm/model/crm.mjs   (cl-1.crm.decisions, 1 Dec 2026)
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const root = process.argv[2], model = process.argv[3];
const crm = await import(pathToFileURL(resolve(model)).href);
const files = {};
const walk = (d) => { for (const n of readdirSync(d)) { if (n.startsWith('.')) continue; const p = join(d, n); if (statSync(p).isDirectory()) walk(p); else if (n.endsWith('.json')) files[relative(root, p)] = readFileSync(p, 'utf8'); } };
walk(root);
const v = crm.readVault(files);
const errs = crm.checkCrm(v).filter((e) => /^decision /.test(e));
console.log('decision check errors:', errs.length); errs.slice(0, 10).forEach((e) => console.log('  ', e));
const ds = v.decisions || [];
console.log('decisions:', ds.length, 'answered:', ds.filter((d) => d.answer).length, 'closed field:', ds.filter((d) => d.closed).length);
for (const d of ds.filter((d) => d.answer)) console.log('  answered', d.task ?? d.org, 'by', d.answer.by, d.answer.at, d.answer.source ? 'with source' : '');
const q = crm.decisionQueue(v, Date.now());
console.log('open by queue:', q.length);
q.forEach((r, i) => console.log(String(i + 1).padStart(2), r.id, r.tier, r.hard ? 'hard' : '', 'blocked', r.blocked, r.d.recommendation ? 'rec' : '-', r.d.due || '', r.d.one_way ? 'one-way' : ''));
