import test from 'node:test';
import assert from 'node:assert/strict';
import { COUNTRIES } from '../data/countries';
import { COLLEGES } from '../data/colleges';
import { DEFAULT_CHECKLIST } from '../data/content';
import {
  calculateChecklistProgress,
  computeCycleCountdown,
  countWords,
  filterCountries,
  getFlagEmoji,
  getOfflineMentorReply,
} from './uwcLogic';

test('datasets contain exact 199 countries (22 Arab pinned) and 18 unique colleges', () => {
  assert.equal(COUNTRIES.length, 199);
  const countryCodes = new Set(COUNTRIES.map((c) => c.code));
  assert.equal(countryCodes.size, 199);
  assert.equal(COUNTRIES.filter((c) => c.arab).length, 22);
  assert.equal(COUNTRIES[0].code, 'LY');

  assert.equal(COLLEGES.length, 18);
  const collegeIds = new Set(COLLEGES.map((c) => c.id));
  assert.equal(collegeIds.size, 18);
});

test('getFlagEmoji returns regional indicator flag or globe fallback', () => {
  assert.equal(getFlagEmoji('LY'), '🇱🇾');
  assert.equal(getFlagEmoji('gb'), '🇬🇧');
  assert.equal(getFlagEmoji(''), '🌍');
  assert.equal(getFlagEmoji('123'), '🌍');
});

test('filterCountries keeps Libya first and filters by Arab League, status, and Arabic query', () => {
  const arab = filterCountries(COUNTRIES, { region: 'Arab' });
  assert.equal(arab.length, 22);
  assert.equal(arab[0].code, 'LY');

  const libyaByAr = filterCountries(COUNTRIES, { query: 'ليبيا' });
  assert.equal(libyaByAr.length, 1);
  assert.equal(libyaByAr[0].code, 'LY');

  const specialArab = filterCountries(COUNTRIES, { region: 'Arab', status: 'special' });
  assert.ok(specialArab.some((c) => c.code === 'SD'));
  assert.ok(specialArab.some((c) => c.code === 'SY'));
});

test('computeCycleCountdown computes deterministic milestone dates', () => {
  const dec = computeCycleCountdown(new Date('2026-12-25T12:00:00Z'));
  assert.equal(dec.phase, 'peak');
  assert.equal(dec.targetYear, 2027);
  assert.equal(dec.cohortLabel, '2027–2029');
  assert.ok(dec.daysLeft >= 36 && dec.daysLeft <= 38);

  const may = computeCycleCountdown(new Date('2026-05-01T00:00:00Z'));
  assert.equal(may.phase, 'results');
  assert.equal(may.targetYear, 2027);
});

test('calculateChecklistProgress returns accurate rounded percentage', () => {
  assert.deepEqual(calculateChecklistProgress([], []), { completed: 0, total: 0, percent: 0 });
  const res = calculateChecklistProgress(DEFAULT_CHECKLIST, ['chk-1', 'chk-2', 'chk-3']);
  assert.equal(res.completed, 3);
  assert.equal(res.total, 9);
  assert.equal(res.percent, 33);
});

test('countWords handles empty, spaced, and Arabic/English text', () => {
  assert.equal(countWords(''), 0);
  assert.equal(countWords('   '), 0);
  assert.equal(countWords('Hello   world from UWC'), 4);
  assert.equal(countWords('أريد التقديم إلى كليات العالم المتحد'), 6);
});

test('getOfflineMentorReply returns targeted bilingual answers', () => {
  const arReply = getOfflineMentorReply('كيف أقدم من ليبيا؟', 'ar');
  assert.ok(arReply.includes('ليبيا'));

  const enScholarship = getOfflineMentorReply('How do scholarships work?', 'en');
  assert.ok(enScholarship.toLowerCase().includes('need-based'));

  // Founder and platform test in Arabic, French, and Chinese
  const founderAr = getOfflineMentorReply('من هو زناتي عبدالسلام وما هدفه؟', 'ar');
  assert.ok(founderAr.includes('زناتي عبدالسلام'));

  const founderFr = getOfflineMentorReply('Qui a créé la plateforme ?', 'fr');
  assert.ok(founderFr.includes('Zanati Abdulsalam'));

  const founderZh = getOfflineMentorReply('谁创立了这个平台？', 'zh');
  assert.ok(founderZh.includes('Zanati Abdulsalam'));

  const portalQuery = getOfflineMentorReply('أين روابط التقديم والتسجيل؟', 'ar');
  assert.ok(portalQuery.includes('apply.uwc.org'));
});
