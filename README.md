# HA Countdown

[![HACS Custom Repository](https://img.shields.io/badge/HACS-Custom%20Repository-blue.svg)](https://hacs.xyz/)

A native-looking countdown and timer card for Home Assistant. Create and manage events directly from your dashboard, without editing YAML.

## Features

- Countdown and count-up in days, weeks, months, years or detailed format.
- Automatic rotation and manual swipe, with configurable direction and transition.
- Add, edit and delete events directly in the card; changes are saved in the dashboard configuration.
- Daily, weekly, monthly and yearly recurring events.
- Home Assistant calendar events and Waze Travel Time sensors.
- Custom colors, Material Design icons, date formats and Portuguese/English localization.
- Optional progress bar and solid, soft or minimal row styles.
- Separate timer card with presets, custom durations and persistent timers.

## Installation

### HACS

[Open HA Countdown in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=fcguerr&repository=ha-countdown&category=plugin).

Alternatively, add `https://github.com/fcguerr/ha-countdown` under **HACS → ⋮ → Custom repositories**, select **Dashboard**, and install **HA Countdown**.

Both cards are included in the same JavaScript resource:

- Countdown: `custom:ha-countdown`
- Timer: `custom:ha-countdown-timer`
- Resource: `/hacsfiles/ha-countdown/countdown-card.js`

### Manual

1. Download [countdown-card.js](https://raw.githubusercontent.com/fcguerr/ha-countdown/main/countdown-card.js).
2. Copy it to Home Assistant's `config/www/` directory.
3. Add `/local/countdown-card.js` as a **JavaScript Module** under **Settings → Dashboards → Resources**.

## Quick start

```yaml
type: custom:ha-countdown
title: My Events
auto_rotate: true
rotate_interval: 10
swipe_effect: slide
events:
  - name: Summer Vacation
    date: "2027-08-01"
    icon: airplane
    color: "#1565C0"
  - name: Birthday
    date: "1990-03-15"
    icon: cake
    color: "#7B1FA2"
    recurring: yearly
```

Events can also be created and managed directly in the card. The visual editor exposes the main settings, including language, rotation, swipe, transitions, appearance and progress options.

## Card options

| Option | Default | Description |
|---|---|---|
| `title` | `Countdowns` | Header; set to `false` to hide |
| `show_past` | `true` | Show past events |
| `show_add` | `true` | Show the add-event button |
| `show_date` | `true` | Show the event date |
| `editable` | `true` | Allow editing in the card |
| `auto_rotate` | `true` | Rotate events automatically |
| `rotate_interval` | `10` | Seconds between events (1–3600) |
| `swipe_effect` | `slide` | `slide` or `instant` |
| `swipe_direction` | `horizontal` | `horizontal` or `vertical` |
| `transition_duration` | `300` | Transition duration in ms (100–1500) |
| `row_style` | `solid` | `solid`, `soft` or `minimal` |
| `show_progress` | `false` | Show the progress bar |
| `progress_mode` | `drain` | `drain` or `fill` |
| `progress_opacity` | `0.15` | Opacity from 0.05 to 0.6 |
| `date_format` | automatic | Custom date format |
| `language` | `auto` | `auto`, `pt` or `en` |
| `strings` | — | Optional YAML label overrides |
| `events` | required | Events to display |

## Event options

| Field | Description |
|---|---|
| `name` | Event name |
| `date` | `YYYY-MM-DD` or `YYYY-MM-DD HH:MM` |
| `icon` | Material Design Icon name; defaults to `calendar` |
| `color` | Hex color, e.g. `#C62828` |
| `recurring` | `daily`, `weekly`, `monthly` or `yearly` |
| `interval` | Repeat every N periods; defaults to 1 |
| `calendar_entity` | Home Assistant calendar entity |
| `match` | Optional case-insensitive calendar event title filter |
| `waze_entity` | Waze Travel Time sensor entity |

Monthly and yearly recurrence uses the last day of the target month when the original day does not exist (e.g. 31 January becomes 28 February in a non-leap year).

### Calendar events

Use `calendar_entity` instead of a fixed date:

```yaml
- name: Garbage Collection
  calendar_entity: calendar.home
  match: Garbage
  icon: delete
  color: "#2E7D32"
```

The card displays the next matching event that has not started. Recurrence is managed by the calendar; `date`, `recurring` and `interval` are ignored for that row. Calendar data is refreshed on load, on calendar updates and every 15 minutes.

### Waze Travel Time

Add `waze_entity` to an event to show live travel time, distance and route:

```yaml
- name: Go to Work
  date: "2027-04-10 09:00"
  recurring: daily
  waze_entity: sensor.waze_home_to_work
```

Requires the [Waze Travel Time integration](https://www.home-assistant.io/integrations/waze_travel_time/).

## Date formats

Supported tokens: `DD`, `D`, `MM`, `M`, `MMM`, `MMMM`, `YYYY`, `YY` and `ddd`.

Examples: `DD/MM/YYYY`, `D MMM YYYY`, `YYYY-MM-DD`. Leave `date_format` empty to use the browser locale.

## Localization

The card follows Home Assistant's language by default. Set `language: pt` or `language: en` to override it. Custom labels can optionally be defined through the `strings` YAML option.

## Timer card

Add the timer card with:

```yaml
type: custom:ha-countdown-timer
title: Timers
```

Create timers using preset or custom durations. Each timer supports play, pause, reset, color selection and editing. Timers persist across browser reloads.

## Development

```bash
git clone https://github.com/fcguerr/ha-countdown.git
cd ha-countdown
npm install
npm run build
node --test
```

The build output is `dist/countdown-card.js` and includes both cards.

## Credits

The visual style takes inspiration from [Countdown – Day Counter](https://apps.apple.com/us/app/countdown/id1403367428) by Find Appiness LLC. HA Countdown is an independent implementation for Home Assistant.

## License

MIT
