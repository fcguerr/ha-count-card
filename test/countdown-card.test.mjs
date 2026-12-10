import assert from 'node:assert/strict';
import { test } from 'node:test';

process.env.TZ = 'Europe/Lisbon';
globalThis.window = {};
const elements = new Map();
globalThis.customElements = {
  define: (name, element) => elements.set(name, element),
  get: (name) => elements.get(name),
};
await import('../src/countdown-card.js');
const { _processEvents, _nextOccurrence, _onIconPicked, _renderIconField } =
  elements.get('ha-countdown').prototype;

function nextOccurrence(t, now, event) {
  t.mock.timers.enable({ apis: ['Date'], now: new Date(now) });
  const [result] = _processEvents.call({
    config: {},
    _allEvents: () => [event],
    _nextOccurrence,
  });
  return result.targetDate;
}

test('future biweekly event starts on its configured date', (t) => {
  const next = nextOccurrence(t, '2026-12-07T08:00', {
    date: '2026-12-21', recurring: 'weekly', interval: 2,
  });
  assert.deepEqual(next, new Date('2026-12-21T00:00'));
});

test('a timed biweekly event advances a full interval once it has passed', (t) => {
  const next = nextOccurrence(t, '2026-12-07T09:01', {
    date: '2026-12-07 09:00', recurring: 'weekly', interval: 2,
  });
  assert.deepEqual(next, new Date('2026-12-21T09:00'));
});

test('monthly recurrence uses the last day of a short month', (t) => {
  const next = nextOccurrence(t, '2026-02-01T08:00', {
    date: '2026-01-31', recurring: 'monthly',
  });
  assert.deepEqual(next, new Date('2026-02-28T00:00'));
});

test('a recurrence keeps the configured local time after the DST shift', (t) => {
  const next = nextOccurrence(t, '2026-03-30T00:00', {
    date: '2026-03-29 01:30', recurring: 'daily',
  });
  assert.deepEqual(next, new Date('2026-03-30T01:30'));
});

test('the icon field falls back to text and accepts picker selections', () => {
  const form = { _formIcon: 'calendar', _onIconPicked };
  assert.match(_renderIconField.call(form).strings.join(''), /<input type="text"/);

  customElements.define('ha-icon-picker', class {});
  const picker = _renderIconField.call(form);
  assert.match(picker.strings.join(''), /<ha-icon-picker/);
  picker.values[1].call(form, { detail: { value: 'mdi:bike' } });
  assert.equal(_renderIconField.call(form).values[0], 'mdi:bike');

  picker.values[1].call(form, { detail: { value: 'mdi:' } });
  assert.equal(_renderIconField.call(form).values[0], 'mdi:calendar');
});

const card = elements.get('ha-countdown').prototype;

function calendarRows(t, now, rows, events) {
  t.mock.timers.reset();
  t.mock.timers.enable({ apis: ['Date'], now: new Date(now) });
  return card._allEvents.call({
    config: { events: rows },
    _calendars: { 'calendar.home': { events } },
  });
}

const BINS = [
  { summary: 'Garbage', start: { date: '2026-12-07' }, end: { date: '2026-12-08' } },
  { summary: 'Dentist', start: { dateTime: '2026-12-07T15:00:00+00:00' } },
  { summary: 'garbage collection', start: { date: '2026-12-21' } },
  { summary: 'Yoga', start: { dateTime: '2026-12-07T07:00:00+00:00' } },
];

test('a calendar row counts down to the next matching event, all-day today included', (t) => {
  const [row] = calendarRows(t, '2026-12-07T08:00',
    [{ name: 'Bins', calendar_entity: 'calendar.home', match: 'GARBAGE' }], BINS);
  assert.equal(row.date, '2026-12-07');
  assert.equal(row.recurring, false);
});

test('a calendar row skips events that have started and moves to the next one', (t) => {
  const [row] = calendarRows(t, '2026-12-07T08:00',
    [{ name: 'Next', calendar_entity: 'calendar.home', match: 'yoga' }], BINS);
  assert.equal(row.date, '');
  const [any] = calendarRows(t, '2026-12-08T00:00',
    [{ name: 'Next', calendar_entity: 'calendar.home' }], BINS);
  assert.equal(any.date, '2026-12-21');
});

test('a timed calendar event keeps its local time', (t) => {
  const [row] = calendarRows(t, '2026-12-07T08:00',
    [{ name: 'Dentist', calendar_entity: 'calendar.home', match: 'dentist' }], BINS);
  assert.equal(row.date, '2026-12-07 15:00');
});

test('saving a calendar row keeps the calendar and drops the fixed date', () => {
  const form = Object.create(card);
  form._resetForm();
  form._loadEventIntoForm({ name: 'Bins', calendar_entity: 'calendar.home', match: 'Garbage', icon: 'delete' });
  const evt = form._buildEventFromForm();
  assert.equal(evt.calendar_entity, 'calendar.home');
  assert.equal(evt.match, 'Garbage');
  assert.equal(evt.date, undefined);
  assert.equal(evt.recurring, undefined);
});

test('calendars are fetched once per entity and not again while fresh', async () => {
  const calls = [];
  const self = Object.assign(Object.create(card), {
    config: { events: [
      { name: 'A', calendar_entity: 'calendar.home' },
      { name: 'B', calendar_entity: 'calendar.home', match: 'x' },
      { name: 'C', date: '2026-12-25' },
    ] },
    _calendars: {},
    _hass: { callApi: async (method, path) => { calls.push(path); return BINS; } },
    requestUpdate() {},
  });
  self._refreshCalendars();
  self._refreshCalendars();
  await new Promise(r => setTimeout(r, 0));
  self._refreshCalendars();
  assert.equal(calls.length, 1);
  assert.match(calls[0], /^calendars\/calendar\.home\?start=/);
  assert.equal(self._calendars['calendar.home'].events.length, 4);
  self._refreshCalendars(['calendar.home']);
  assert.equal(calls.length, 2);
});

test('a calendar row keeps its display format when it moves to the next event', (t) => {
  const row = { name: 'Bins', calendar_entity: 'calendar.home', match: 'garbage' };
  const [first] = calendarRows(t, '2026-12-07T08:00', [row], BINS);
  const [next] = calendarRows(t, '2026-12-08T08:00', [row], BINS);
  assert.notEqual(first.date, next.date);
  const self = { config: { card_id: 'c1' } };
  assert.equal(card._evtKey.call(self, first), card._evtKey.call(self, next));
});

test('single-event mode selects one event and wraps its index', () => {
  const events = [{ name: 'A' }, { name: 'B' }, { name: 'C' }];
  assert.equal(card._currentEvent.call({ _activeIndex: 0 }, events), events[0]);
  assert.equal(card._currentEvent.call({ _activeIndex: 1 }, events), events[1]);
  assert.equal(card._currentEvent.call({ _activeIndex: 2 }, events), events[2]);
  assert.equal(card._currentEvent.call({ _activeIndex: 3 }, events), events[0]);
});

test('single-event mode handles an empty event collection', () => {
  assert.equal(card._currentEvent.call({ _activeIndex: 0 }, []), null);
  assert.equal(card._currentEvent.call({ _activeIndex: 0 }, null), null);
});

test('slide transition keeps both event indices until the animation finishes', () => {
  const events = [{ name: 'A' }, { name: 'B' }, { name: 'C' }];
  const self = Object.assign(Object.create(card), {
    config: { swipe_effect: 'slide' },
    _activeIndex: 0,
    _swipeDirection: 0,
    _swipeAnimation: 0,
    _swipeOffset: 0,
    _transitionState: null,
    _transitionSequence: 0,
    _processEvents: () => events,
  });

  card._advanceEvent.call(self, 1, events.length, -72);
  assert.equal(self._activeIndex, 0);
  assert.deepEqual(
    {
      fromIndex: self._transitionState.fromIndex,
      toIndex: self._transitionState.toIndex,
      direction: self._transitionState.direction,
      startOffset: self._transitionState.startOffset,
    },
    { fromIndex: 0, toIndex: 1, direction: 1, startOffset: -72 },
  );

  card._finishTransition.call(self, self._transitionState.token);
  assert.equal(self._activeIndex, 1);
  assert.equal(self._transitionState, null);
});

test('slide transition wraps backwards to the last event', () => {
  const self = Object.assign(Object.create(card), {
    config: { swipe_effect: 'slide' },
    _activeIndex: 0,
    _swipeDirection: 0,
    _swipeAnimation: 0,
    _swipeOffset: 0,
    _transitionState: null,
    _transitionSequence: 0,
    _processEvents: () => [{ name: 'A' }, { name: 'B' }, { name: 'C' }],
  });

  card._advanceEvent.call(self, -1, 3, 64);
  assert.equal(self._transitionState.fromIndex, 0);
  assert.equal(self._transitionState.toIndex, 2);
  assert.equal(self._transitionState.startOffset, 64);
  card._finishTransition.call(self, self._transitionState.token);
  assert.equal(self._activeIndex, 2);
});

test('instant transition changes the active event without creating an animation', () => {
  const self = Object.assign(Object.create(card), {
    config: { swipe_effect: 'instant' },
    _activeIndex: 0,
    _swipeDirection: 0,
    _swipeAnimation: 0,
    _swipeOffset: 0,
    _transitionState: null,
    _processEvents: () => [{ name: 'A' }, { name: 'B' }],
  });

  card._advanceEvent.call(self, 1, 2);
  assert.equal(self._activeIndex, 1);
  assert.equal(self._transitionState, null);
});


test('HA Countdown registers the countdown card and editor', () => {
  assert.ok(elements.get('ha-countdown'));
  assert.ok(elements.get('ha-countdown-editor'));
  assert.equal(elements.has('ha-countdown-timer'), false);
  assert.equal(elements.has('ha-countdown-timer-editor'), false);
  assert.equal(elements.has('countdown-card'), false);
  assert.equal(elements.has('countdown-card-editor'), false);
  assert.equal(elements.has('countdown-timer-card'), false);
  assert.equal(elements.has('countdown-timer-card-editor'), false);
});


test('automatic language follows the Home Assistant locale and supports overrides', () => {
  const translate = (language, locale, strings = {}) => card._t.call({
    config: { language, strings },
    _hass: { language: locale, locale: { language: 'en-US' } },
  }, 'days', 'days');
  assert.equal(translate('auto', 'pt-PT'), 'dias');
  assert.equal(translate('auto', 'en-GB'), 'days');
  assert.equal(translate('pt', 'en-GB'), 'dias');
  assert.equal(translate('en', 'pt-PT'), 'days');
  assert.equal(translate('pt', 'pt-PT', { days: 'dias úteis' }), 'dias úteis');
});

test('visual editor updates general options and custom labels without dropping other config', () => {
  const editor = Object.assign(Object.create(elements.get('ha-countdown-editor').prototype), {
    _config: { title: 'Events', events: [{ name: 'A' }], row_style: 'soft' },
    _fire() { this.fired = true; },
  });
  editor._setOption('language', 'pt');
  assert.equal(editor._config.language, 'pt');
  assert.equal(editor._config.row_style, 'soft');
  editor._setString('days', 'dias úteis');
  assert.equal(editor._config.strings.days, 'dias úteis');
  assert.equal(editor._config.events.length, 1);
  editor._setString('days', '');
  assert.equal(editor._config.strings.days, undefined);
  assert.equal(editor.fired, true);
});


test('automatic language prefers the Home Assistant interface language', () => {
  const translate = (hass) => card._t.call({
    config: { language: 'auto', strings: {} },
    _hass: hass,
  }, 'days', 'days');
  assert.equal(translate({ language: 'pt-PT', locale: { language: 'en-US' } }), 'dias');
  assert.equal(translate({ language: 'en-GB', locale: { language: 'pt-PT' } }), 'days');
});

test('visual editor render exposes language and custom label controls', () => {
  const editorClass = elements.get('ha-countdown-editor');
  const editor = Object.assign(Object.create(editorClass.prototype), {
    _config: { events: [], language: 'auto' },
  });
  const template = editor.render();
  const markup = template.strings.join('');
  assert.match(markup, /Card language/);
  assert.match(markup, /Automatic \(Home Assistant language\)/);
  assert.doesNotMatch(markup, /label-grid/);
  assert.match(markup, /Allow editing events on the card/);
});



test('event editor offers a native custom color picker alongside presets', () => {
  const editor = Object.assign(Object.create(elements.get('ha-countdown-editor').prototype), {
    _formName: 'Test', _formIcon: 'calendar', _formColor: '#123456',
    _formCalendar: '', _formMatch: '', _formHour: '', _formMinute: '',
    _formRecurring: 'never', _formInterval: 1, _formWaze: '',
    _calY: 2026, _calM: 0, _calD: 1, _calView: 'years',
  });
  const template = editor._renderFormBody(false, () => {}, () => {}, () => {});
  const markup = template.strings.join('');
  assert.match(markup, /type="color"/);
  assert.match(markup, /Choose a custom color/);
});

test('timed events show whole remaining days and an HH:MM:SS remainder', () => {
  const event = { hasTime: true, isPast: false, diffMs: (11 * 86400 + 10 * 3600 + 3 * 60 + 21) * 1000 };
  const self = Object.assign(Object.create(card), { config: { language: 'pt' } });
  assert.deepEqual(card._timedCountdown.call(self, event), { days: 11, clock: '10:03:21' });
  assert.equal(card._val.call(self, event), 11);
  assert.equal(card._lbl.call(self, event), 'dias restantes');
});

test('timed countdown clock resets its hours after each full day', () => {
  const event = { diffMs: (86400 + 5) * 1000 };
  assert.deepEqual(card._timedCountdown.call(card, event), { days: 1, clock: '00:00:05' });
});


test('event image is preserved when creating and editing an event', () => {
  const form = Object.create(card);
  form._resetForm();
  form._formName = 'Christmas race';
  form._formImage = 'data:image/jpeg;base64,abc';
  form._calY = 2026; form._calM = 11; form._calD = 20;
  const event = form._buildEventFromForm();
  assert.equal(event.background_image, 'data:image/jpeg;base64,abc');
  form._loadEventIntoForm(event);
  assert.equal(form._formImage, 'data:image/jpeg;base64,abc');
});

test('visual editor exposes independent title and date font-size controls', () => {
  const editor = Object.assign(Object.create(elements.get('ha-countdown-editor').prototype), {
    _config: { events: [], language: 'auto' },
  });
  const markup = editor.render().strings.join('');
  assert.match(markup, /Event title font size/);
  assert.match(markup, /Event date font size/);
});

test('event form exposes image upload and removal controls', () => {
  const editor = Object.assign(Object.create(elements.get('ha-countdown-editor').prototype), {
    _formName: 'Test', _formIcon: 'calendar', _formColor: '#123456',
    _formImage: '', _formCalendar: '', _formMatch: '', _formHour: '', _formMinute: '',
    _formRecurring: 'never', _formInterval: 1, _formWaze: '',
    _calY: 2026, _calM: 0, _calD: 1, _calView: 'years',
  });
  const markup = editor._renderFormBody(false, () => {}, () => {}, () => {}).strings.join('');
  assert.match(markup, /type="file"/);
  assert.match(markup, /Upload event background image/);
});


test('event list shows a small image indicator only for events with a background image', () => {
  const editor = Object.assign(Object.create(elements.get('ha-countdown-editor').prototype), {
    _config: { events: [
      { name: 'With image', background_image: 'data:image/jpeg;base64,abc' },
      { name: 'Without image' },
    ] },
  });
  const collectMarkup = (value) => {
    if (Array.isArray(value)) return value.map(collectMarkup).join('');
    if (value && Array.isArray(value.strings)) {
      return value.strings.join('') + (value.values || []).map(collectMarkup).join('');
    }
    return '';
  };
  const markup = collectMarkup(editor.render());
  assert.match(markup, /mdi:image-outline/);
  assert.match(markup, /Has background image/);
});


test('manual order is the default and preserves configured event order', () => {
  const events = [
    { name: 'Later', date: '2027-01-20', _idx: 0 },
    { name: 'Sooner', date: '2026-12-11', _idx: 1 },
  ];
  const result = card._processEvents.call({
    config: { events, show_past: true },
    _allEvents: () => events,
    _nextOccurrence,
  });
  assert.deepEqual(result.map(e => e.name), ['Later', 'Sooner']);
});

test('automatic ordering sorts events by nearest date', () => {
  const events = [
    { name: 'Later', date: '2027-01-20', _idx: 0 },
    { name: 'Sooner', date: '2026-12-11', _idx: 1 },
  ];
  const result = card._processEvents.call({
    config: { events, show_past: true, sort_mode: 'automatic' },
    _allEvents: () => events,
    _nextOccurrence,
  });
  assert.deepEqual(result.map(e => e.name), ['Sooner', 'Later']);
});

test('event editor persists shared image references and per-event typography', () => {
  const form = Object.create(card);
  form._resetForm();
  form._formName = 'Birthday';
  form._formImageId = 'birthday-bg';
  form._formTextColor = '#FFFFFF';
  form._formFontFamily = 'serif';
  form._calY = 2027; form._calM = 2; form._calD = 15;
  const event = form._buildEventFromForm();
  assert.equal(event.background_image_id, 'birthday-bg');
  assert.equal(event.background_image, undefined);
  assert.equal(event.text_color, '#FFFFFF');
  assert.equal(event.font_family, 'serif');
});

test('legacy inline event images remain supported alongside the shared image library', () => {
  const image = 'data:image/jpeg;base64,abc';
  const events = card._allEvents.call({
    config: { events: [{ name: 'Legacy', date: '2026-12-20', background_image: image }] },
  });
  assert.equal(events[0].background_image, image);
  const shared = card._allEvents.call({
    config: {
      events: [{ name: 'Shared', date: '2026-12-20', background_image_id: 'bg-1' }],
      image_library: [{ id: 'bg-1', name: 'Birthday', data: image }],
    },
  });
  assert.equal(shared[0].background_image, image);
});
