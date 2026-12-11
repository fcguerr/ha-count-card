import { LitElement, html, css, nothing } from 'lit';

// ─────────────────────────────────────────────────────────────────
// Shared constants
// ─────────────────────────────────────────────────────────────────
const MS_PER_DAY = 86400000;
const PRESET_COLORS = [
  '#C62828', '#EF6C00', '#F9A825', '#2E7D32', '#1565C0', '#6A1B9A',
  '#00838F', '#4E342E',
];
const HA_ICONS = [
  'calendar', 'cake', 'party-popper', 'airplane', 'home', 'car',
  'gift', 'heart', 'ring', 'baby-carriage', 'school', 'briefcase',
  'palm-tree', 'snowflake', 'star', 'trophy', 'music', 'paw',
];
const REC_UNITS = { daily: 'day', weekly: 'week', monthly: 'month', yearly: 'year' };

// Normalise an event's recurrence into { rec, interval }.
// `recurring: true` is legacy for yearly; `interval` defaults to 1.
const getRecurrence = (evt) => {
  const rec = evt.recurring === true ? 'yearly' : (REC_UNITS[evt.recurring] ? evt.recurring : false);
  const n = parseInt(evt.interval, 10);
  return { rec, interval: rec && n > 1 ? n : 1 };
};

// Human label: "Weekly", "Every 2 weeks", …
const recurrenceLabel = (evt) => {
  const { rec, interval } = getRecurrence(evt);
  if (!rec) return '';
  return interval > 1 ? `Every ${interval} ${REC_UNITS[rec]}s` : rec[0].toUpperCase() + rec.slice(1);
};

/** Normalize icon config to a bare MDI name when possible (keeps custom prefixes). */
// Calendar rows count down to the next matching event of a calendar entity.
const CAL_REFRESH_MS = 15 * 60000;
const CAL_HORIZON_DAYS = 400;
const pad2 = (n) => String(n).padStart(2, '0');
const localDate = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;

// First event that has not started yet and whose title contains `match`
// (case-insensitive). All-day events still count on their own day.
const nextCalendarDate = (events, match, now) => {
  const needle = (match || '').trim().toLowerCase();
  const today = localDate(now);
  let best = null;
  for (const ev of events || []) {
    if (needle && !String(ev.summary || '').toLowerCase().includes(needle)) continue;
    const s = ev.start || {};
    let at, date;
    if (s.date) {
      if (s.date < today) continue;
      const [y, m, d] = s.date.split('-').map(Number);
      at = new Date(y, m - 1, d);
      date = s.date;
    } else if (s.dateTime) {
      at = new Date(s.dateTime);
      if (isNaN(at) || at < now) continue;
      date = `${localDate(at)} ${pad2(at.getHours())}:${pad2(at.getMinutes())}`;
    } else continue;
    if (!best || at < best.at) best = { at, date };
  }
  return best ? best.date : null;
};

const normalizeIcon = (icon) => {
  if (!icon || typeof icon !== 'string') return 'calendar';
  const trimmed = icon.trim();
  if (!trimmed) return 'calendar';
  const name = trimmed.replace(/^mdi:/i, '').trim();
  return name || 'calendar';
};

/** Resolve stored icon to a full HA icon id for <ha-icon>. */
const resolveIcon = (icon) => {
  const normalized = normalizeIcon(icon);
  return normalized.includes(':') ? normalized : `mdi:${normalized}`;
};


// ─────────────────────────────────────────────────────────────────
// Shared form rendering mixin (used by both card overlay and editor)
// ─────────────────────────────────────────────────────────────────
const FormMixin = (Base) => class extends Base {

  _resetForm() {
    const n = new Date();
    this._formName = '';
    this._formIcon = 'calendar';
    this._formColor = PRESET_COLORS[0];
    this._formImage = ''; this._formImageId = '';
    this._imageUploadBusy = false; this._imageUploadError = '';
    this._formTextColor = 'auto'; this._formFontFamily = 'inherit';
    this._formTextBackdropOpacity = 38;
    this._formType = 'event';
    this._formRecurring = 'never';
    this._formInterval = 1;
    this._calY = n.getFullYear();
    this._calM = n.getMonth();
    this._calD = n.getDate();
    this._calView = 'days';
    this._formHour = '';
    this._formMinute = '';
    this._formWaze = '';
    this._formCalendar = '';
    this._formMatch = '';
    this._emojiOpen = false;
  }

  _loadEventIntoForm(e) {
    // Calendar rows may have no date of their own.
    const parts = (e.date || localDate(new Date())).split(' ');
    const [y, m, d] = parts[0].split('-').map(Number);
    this._formName = e.name;
    this._formIcon = normalizeIcon(e.icon);
    this._formColor = e.color || PRESET_COLORS[0];
    const savedImage = (this._config?.image_library || this.config?.image_library || []).find(img => img.id === e.background_image_id);
    this._formImageId = savedImage ? savedImage.id : '';
    this._formImage = e.background_image || savedImage?.data || '';
    this._formTextColor = e.text_color || 'auto'; this._formFontFamily = e.font_family || 'inherit';
    this._formTextBackdropOpacity = Math.max(0, Math.min(100, Number(e.text_backdrop_opacity ?? 38)));
    this._formType = e.type || 'event';
    const { rec, interval } = getRecurrence(e);
    this._formRecurring = rec || 'never';
    this._formInterval = interval;
    this._calY = y;
    this._calM = m - 1;
    this._calD = d;
    if (parts[1]) {
      const [hh, mi] = parts[1].split(':');
      this._formHour = hh || '';
      this._formMinute = mi || '';
    } else {
      this._formHour = '';
      this._formMinute = '';
    }
    this._formWaze = e.waze_entity || '';
    this._formCalendar = e.calendar_entity || '';
    this._formMatch = e.match || '';
    this._calView = 'days';
    this._emojiOpen = false;
  }

  _buildEventFromForm() {
    if (!this._formName.trim()) return null;
    const mm = String(this._calM + 1).padStart(2, '0');
    const dd = String(this._calD).padStart(2, '0');
    const hasTime = this._formHour !== '' && this._formMinute !== '';
    const dateStr = hasTime
      ? `${this._calY}-${mm}-${dd} ${String(this._formHour).padStart(2,'0')}:${String(this._formMinute).padStart(2,'0')}`
      : `${this._calY}-${mm}-${dd}`;
    const calendar = (this._formCalendar || '').trim();
    if (calendar) {
      const evt = {
        name: this._formName.trim(),
        calendar_entity: calendar,
        icon: normalizeIcon(this._formIcon),
        color: this._formColor,
        type: this._formType,
      };
      if ((this._formMatch || '').trim()) evt.match = this._formMatch.trim();
      if (this._formWaze && this._formWaze.trim()) evt.waze_entity = this._formWaze.trim();
      if (this._formImageId) evt.background_image_id = this._formImageId; else if (this._formImage) evt.background_image = this._formImage;
      if (this._formTextColor !== 'auto') evt.text_color = this._formTextColor;
      if (this._formFontFamily !== 'inherit') evt.font_family = this._formFontFamily;
      evt.text_backdrop_opacity = Math.max(0, Math.min(100, Number(this._formTextBackdropOpacity ?? 38)));
      return evt;
    }
    const evt = {
      name: this._formName.trim(),
      date: dateStr,
      icon: normalizeIcon(this._formIcon),
      color: this._formColor,
      type: this._formType,
      recurring: this._formRecurring === 'never' ? false : this._formRecurring,
    };
    const interval = parseInt(this._formInterval, 10);
    if (evt.recurring && interval > 1) evt.interval = interval;
    if (this._formWaze && this._formWaze.trim()) evt.waze_entity = this._formWaze.trim();
    if (this._formImageId) evt.background_image_id = this._formImageId; else if (this._formImage) evt.background_image = this._formImage;
    if (this._formTextColor !== 'auto') evt.text_color = this._formTextColor;
    if (this._formFontFamily !== 'inherit') evt.font_family = this._formFontFamily;
    evt.text_backdrop_opacity = Math.max(0, Math.min(100, Number(this._formTextBackdropOpacity ?? 38)));
    return evt;
  }

  // Calendar helpers
  _dim(y, m) { return new Date(y, m + 1, 0).getDate(); }
  _fdw(y, m) { return new Date(y, m, 1).getDay(); }

  _prevM() {
    if (this._calM === 0) { this._calM = 11; this._calY--; } else this._calM--;
    const mx = this._dim(this._calY, this._calM);
    if (this._calD > mx) this._calD = mx;
  }

  _nextM() {
    if (this._calM === 11) { this._calM = 0; this._calY++; } else this._calM++;
    const mx = this._dim(this._calY, this._calM);
    if (this._calD > mx) this._calD = mx;
  }
  _renderDayPicker(today) {
    const y = this._calY, m = this._calM;
    const days = this._dim(y, m);
    const first = this._fdw(y, m);
    const isT = (d) => today.getFullYear() === y && today.getMonth() === m && today.getDate() === d;
    const monthName = new Date(y, m).toLocaleDateString(navigator.language, { month: 'long' });
    const blanks = Array.from({ length: first }, () => null);
    const nums = Array.from({ length: days }, (_, i) => i + 1);
    const cells = [...blanks, ...nums];

    return html`
      <div class="calh">
        <div class="calh-btns">
          <button class="calm-btn" @click=${() => { this._calView = 'months'; }}>${monthName}</button>
          <button class="calm-btn" @click=${() => { this._calView = 'years'; }}>${y}</button>
        </div>
      </div>
      <div class="calw">${['S','M','T','W','T','F','S'].map(d => html`<span>${d}</span>`)}</div>
      <div class="calg">
        ${cells.map(d => d === null
          ? html`<span class="calc"></span>`
          : html`<button class="calc ${d === this._calD ? 'sel' : ''} ${isT(d) ? 'tod' : ''}"
              @click=${() => { this._calD = d; }}>${d}</button>`
        )}
      </div>
    `;
  }

  _renderMonthPicker() {
    const months = Array.from({ length: 12 }, (_, i) =>
      new Date(2000, i).toLocaleDateString(navigator.language, { month: 'short' })
    );
    return html`
      <div class="calh">
        <button class="calm-btn" @click=${() => { this._calView = 'years'; }}>${this._calY}</button>
      </div>
      <div class="month-grid">
        ${months.map((name, i) => html`
          <button class="month-cell ${i === this._calM ? 'sel' : ''}"
                  @click=${() => { this._calM = i; this._calView = 'days';
                    const mx = this._dim(this._calY, this._calM);
                    if (this._calD > mx) this._calD = mx;
                  }}>${name}</button>
        `)}
      </div>
    `;
  }

  _renderYearPicker() {
    const startYear = Math.floor(this._calY / 12) * 12 - 1;
    const years = Array.from({ length: 16 }, (_, i) => startYear + i);
    const thisYear = new Date().getFullYear();
    return html`
      <div class="calh">
        <span class="calm">${startYear + 1} \u2013 ${startYear + 14}</span>
        <div class="caln">
          <button class="calb" @click=${() => { this._calY -= 12; }}>&#8249;</button>
          <button class="calb" @click=${() => { this._calY += 12; }}>&#8250;</button>
        </div>
      </div>
      <div class="year-grid">
        ${years.map(y => html`
          <button class="year-cell ${y === this._calY ? 'sel' : ''} ${y === thisYear ? 'tod' : ''}"
                  @click=${() => { this._calY = y; this._calView = 'months'; }}>${y}</button>
        `)}
      </div>
    `;
  }


  _onIconPicked(e) {
    this._formIcon = normalizeIcon(e.detail?.value);
  }

  _renderIconField() {
    // ha-icon-picker is part of the HA frontend. Its value-changed event does
    // not bubble, so the listener has to sit on the element itself.
    if (customElements.get('ha-icon-picker')) {
      return html`
        <ha-icon-picker
          class="icon-picker"
          label="Icon"
          .value=${resolveIcon(this._formIcon)}
          @value-changed=${this._onIconPicked}
        ></ha-icon-picker>
      `;
    }
    return html`
      <div class="fl">Icon</div>
      <div class="tr icon-custom">
        <ha-icon .icon=${resolveIcon(this._formIcon)}></ha-icon>
        <input type="text" class="ni" aria-label="Icon" placeholder="icon name (e.g. food, rocket, mdi:bike)"
               .value=${this._formIcon}
               @input=${(e) => { this._formIcon = e.target.value; }}
               @blur=${(e) => { this._formIcon = normalizeIcon(e.target.value); }}>
      </div>
    `;
  }

  _imageConfig() { return this._config || this.config || {}; }

  _commitImageLibrary(library) {
    if (this._config) {
      this._config = { ...this._config, image_library: library };
      this._fire?.();
      return;
    }
    const previousEvents = JSON.stringify(this.config?.events || []);
    this.config = { ...this.config, image_library: library };
    this._persistToHA?.(previousEvents);
  }

  _handleImagePicked(ev) {
    const input = ev.currentTarget || ev.target;
    const file = input?.files?.[0];
    if (input) input.value = '';
    if (!file) return;
    if (!file.type?.startsWith('image/')) { this._imageUploadError = 'Please choose a valid image file.'; return; }
    if (file.size > 12 * 1024 * 1024) { this._imageUploadError = 'Image is too large. Maximum size is 12 MB.'; return; }
    this._imageUploadBusy = true;
    this._imageUploadError = '';
    const fail = message => { this._imageUploadBusy = false; this._imageUploadError = message; };
    const reader = new FileReader();
    reader.onerror = () => fail('The image could not be read. Please try another file.');
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => fail('The selected file is not a supported image.');
      img.onload = () => {
        try {
          const scale = Math.min(1, 1400 / img.width, 900 / img.height);
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const context = canvas.getContext('2d');
          if (!context) return fail('Could not process this image in the browser.');
          context.drawImage(img, 0, 0, canvas.width, canvas.height);
          this._formImage = canvas.toDataURL('image/jpeg', 0.82);
          this._formImageId = '';
          this._saveFormImageToLibrary(file.name.replace(/\.[^.]+$/, ''));
          this._imageUploadBusy = false;
          this._imageUploadError = '';
        } catch (error) {
          console.warn('countdown-card: image processing failed', error);
          fail('Could not process this image. Please try another file.');
        }
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  }

  _clearFormImage() { this._formImage = ''; this._formImageId = ''; }

  _selectLibraryImage(id) {
    const image = (this._imageConfig().image_library || []).find(item => item.id === id);
    if (!image?.data) {
      this._formImageId = '';
      this._formImage = '';
      this._imageUploadError = 'This saved image is unavailable. Upload it again.';
      return;
    }
    this._formImageId = image.id;
    this._formImage = image.data;
    this._imageUploadError = '';
  }

  _saveFormImageToLibrary(name) {
    if (!this._formImage) return;
    const library = [...(this._imageConfig().image_library || [])];
    const id = 'img-' + Date.now() + '-' + Math.random().toString(36).slice(2, 9);
    const cleanName = String(name || '').trim().replace(/\.[^.]+$/, '') || this._formName.trim() || ('Image ' + (library.length + 1));
    library.push({ id, name: cleanName, data: this._formImage });
    this._commitImageLibrary(library);
    this._formImageId = id;
  }

  _renameLibraryImage(id, name) {
    const cleanName = String(name || '').trim();
    if (!cleanName) return;
    const library = (this._imageConfig().image_library || []).map(image => image.id === id ? { ...image, name: cleanName } : image);
    this._commitImageLibrary(library);
  }

  _imageUsage(id) {
    return (this._imageConfig().events || []).filter(event => event.background_image_id === id).length;
  }

  _deleteLibraryImage(id) {
    if (this._imageUsage(id) > 0) return;
    this._commitImageLibrary((this._imageConfig().image_library || []).filter(image => image.id !== id));
    if (this._formImageId === id) this._clearFormImage();
  }
  _renderFormBody(isEdit, onSave, onDelete, onClose) {
    const today = new Date();
    const imageLibrary = this._imageConfig().image_library || [];

    return html`
      <div class="fh">
        <button class="ib" @click=${onClose} aria-label="Close">✕</button>
        <span class="ftit">${isEdit ? 'Edit Countdown' : 'New Countdown'}</span>
        <button class="savlnk" @click=${onSave} ?disabled=${!this._formName.trim()}>Save</button>
      </div>

      <div class="fl">Title</div>
      <div class="tr">
        <input type="text" class="ni" placeholder="Name your countdown"
               .value=${this._formName}
               @input=${(e) => { this._formName = e.target.value; }}>
      </div>

      ${this._renderIconField()}
      <div class="icon-grid">
        ${HA_ICONS.map(ic => html`
          <button class="icon-opt ${ic === this._formIcon ? 'sel' : ''}"
                  aria-label=${ic}
                  @click=${() => { this._formIcon = ic; }}>
            <ha-icon .icon=${`mdi:${ic}`}></ha-icon>
          </button>
        `)}
      </div>

      <div class="fl">Calendar <span style="font-weight:400;opacity:.6">(optional)</span></div>
      <div class="tr">
        <ha-icon icon="mdi:calendar-sync" style="--mdc-icon-size:20px;color:var(--t2,var(--secondary-text-color,#888));margin-right:4px"></ha-icon>
        <input type="text" class="ni" placeholder="calendar.home"
               .value=${this._formCalendar || ''}
               @input=${(e) => { this._formCalendar = e.target.value; }}>
        ${this._formCalendar ? html`
          <button class="time-clear" aria-label="Clear" @click=${() => { this._formCalendar = ''; }}>✕</button>
        ` : ''}
      </div>
      ${this._formCalendar ? html`
        <div class="tr" style="margin-top:8px">
          <input type="text" class="ni" placeholder="Only events whose title contains… (optional)"
                 aria-label="Match event title"
                 .value=${this._formMatch || ''}
                 @input=${(e) => { this._formMatch = e.target.value; }}>
        </div>
      ` : ''}

      ${this._formCalendar ? nothing : html`
      <div class="fl">Pick a date</div>
      <div class="cal">
        ${this._calView === 'years' ? this._renderYearPicker()
          : this._calView === 'months' ? this._renderMonthPicker()
          : this._renderDayPicker(today)}
      </div>

      <div class="fl">Time <span style="font-weight:400;opacity:.6">(optional)</span></div>
      <div class="time-row">
        <input type="number" class="time-inp" min="0" max="23" placeholder="HH"
               .value=${this._formHour}
               @input=${(e) => { this._formHour = e.target.value; }}>
        <span class="time-sep">:</span>
        <input type="number" class="time-inp" min="0" max="59" placeholder="MM"
               .value=${this._formMinute}
               @input=${(e) => { this._formMinute = e.target.value; }}>
        ${this._formHour !== '' ? html`
          <button class="time-clear" aria-label="Clear time" @click=${() => { this._formHour = ''; this._formMinute = ''; }}>✕</button>
        ` : ''}
      </div>
      `}

      <div class="fl">Pick a color</div>
      <div class="colr">
        ${PRESET_COLORS.map(c => html`
          <button class="cdot ${c === this._formColor ? 'sel' : ''}"
                  style="background:${c}"
                  aria-label="Select color ${c}"
                  title="${c}"
                  @click=${() => { this._formColor = c; }}></button>
        `)}
        <label class="cdot custom-color" style="background:${this._formColor}"
               title="Choose a custom color" aria-label="Choose a custom color">
          <input type="color" .value=${this._formColor}
                 @input=${(e) => { this._formColor = e.target.value; }}>
          <ha-icon icon="mdi:eyedropper-variant"></ha-icon>
        </label>
      </div>

      <div class="fl">Event background image <span style="font-weight:400;opacity:.6">(optional)</span></div>
      <div class="image-upload">
        <input type="file" accept="image/*" aria-label="Upload event background image"
               ?disabled=${this._imageUploadBusy} @change=${this._handleImagePicked}>
        <div class="image-help">Uploading adds the image to this card library and selects it for this event. Maximum file size: 12 MB.</div>
        ${this._imageUploadBusy ? html`<div class="image-help">Processing image…</div>` : nothing}
        ${this._imageUploadError ? html`<div class="image-error">${this._imageUploadError}</div>` : nothing}
        ${this._formImage ? html`
          <div class="image-preview">
            <img src=${this._formImage} alt="Selected event background preview">
            <div style="display:flex;flex-direction:column;gap:6px">
              <strong>${imageLibrary.find(image => image.id === this._formImageId)?.name || "Selected image"}</strong>
              <button class="time-clear" type="button" aria-label="Remove background image from this event" @click=${this._clearFormImage}>Remove from event</button>
            </div>
          </div>
        ` : html`<div class="image-help">No image selected for this event.</div>`}
      </div>
      ${imageLibrary.length ? html`
        <div class="image-library">
          ${imageLibrary.map(image => {
            const usage = this._imageUsage(image.id);
            return html`
              <div class="image-library-item">
                <img src=${image.data} alt="">
                <div class="image-library-info">
                  <input class="ni image-library-name" aria-label="Image name"
                         .value=${image.name || "Image"}
                         @change=${event => this._renameLibraryImage(image.id, event.target.value)}>
                  <div class="image-library-actions">
                    <button class="time-clear" type="button" @click=${() => this._selectLibraryImage(image.id)}>Use</button>
                    <button class="time-clear" type="button" ?disabled=${usage > 0}
                            title=${usage ? "Used by " + usage + " event(s); remove it from those events first." : "Delete saved image"}
                            @click=${() => this._deleteLibraryImage(image.id)}>Delete</button>
                  </div>
                  <div class="image-help">${usage ? "Used by " + usage + " event(s)" : "Not used by any event"}${this._formImageId === image.id ? " · Selected" : ""}</div>
                </div>
              </div>
            `;
          })}
        </div>
      ` : nothing}
      <div class="fl">Text color</div><div class="tr"><select class="ni" aria-label="Text color" .value=${this._formTextColor || 'auto'} @change=${e => { this._formTextColor = e.target.value; }}><option value="auto">Automatic</option><option value="#FFFFFF">White</option><option value="#000000">Black</option></select><input type="color" aria-label="Custom text color" .value=${this._formTextColor !== 'auto' ? this._formTextColor : '#FFFFFF'} @input=${e => { this._formTextColor = e.target.value; }}></div>
      <div class="fl">Font family</div><div class="tr"><select class="ni" aria-label="Font family" .value=${this._formFontFamily || 'inherit'} @change=${e => { this._formFontFamily = e.target.value; }}><option value="inherit">Default</option><option value="modern">Modern sans-serif</option><option value="rounded">Rounded</option><option value="serif">Classic serif</option><option value="condensed">Condensed</option><option value="mono">Monospace</option></select></div>
      <div class="fl">Text background darkening (${Math.round(this._formTextBackdropOpacity ?? 38)}%)</div>
      <div class="tr" style="display:block"><input class="ni" type="range" min="0" max="100" step="1" aria-label="Text background darkening" .value=${String(this._formTextBackdropOpacity ?? 38)} @input=${e => { this._formTextBackdropOpacity = Math.max(0, Math.min(100, Number(e.target.value))); }}></div>
      <div class="image-help">0% disables the dark backing; 100% makes it fully opaque. This setting applies only to this event.</div>
      ${this._formCalendar ? nothing : html`
      <div class="fl">Repeat</div>
      <div class="tg tg-wrap">
        ${['never','daily','weekly','monthly','yearly'].map(v => html`
          <button class="tb ${this._formRecurring === v ? 'on' : ''}"
                  @click=${() => { this._formRecurring = v; }}>${v[0].toUpperCase() + v.slice(1)}</button>
        `)}
      </div>
      ${this._formRecurring !== 'never' ? html`
        <div class="time-row" style="margin-top:8px">
          <span>Every</span>
          <input type="number" class="time-inp" min="1" max="999" placeholder="1"
                 aria-label="Repeat interval"
                 .value=${String(this._formInterval)}
                 @input=${(e) => { this._formInterval = e.target.value; }}>
          <span>${REC_UNITS[this._formRecurring]}${parseInt(this._formInterval, 10) > 1 ? 's' : ''}</span>
        </div>
      ` : ''}
      `}

      <div class="fl">Waze Travel Time <span style="font-weight:400;opacity:.6">(optional)</span></div>
      <div class="tr">
        <ha-icon icon="mdi:car" style="--mdc-icon-size:20px;color:var(--t2,var(--secondary-text-color,#888));margin-right:4px"></ha-icon>
        <input type="text" class="ni" placeholder="sensor.waze_home_to_work"
               .value=${this._formWaze || ''}
               @input=${(e) => { this._formWaze = e.target.value; }}>
        ${this._formWaze ? html`
          <button class="time-clear" aria-label="Clear" @click=${() => { this._formWaze = ''; }}>✕</button>
        ` : ''}
      </div>

      <button class="savbtn" @click=${onSave} ?disabled=${!this._formName.trim()}>Save</button>

      ${isEdit ? html`
        <button class="delbtn" @click=${onDelete}>Delete this countdown</button>
      ` : nothing}
    `;
  }
};

// Shared form styles used by both card overlay and editor
const FORM_STYLES = css`
  /* Form header */
  .fh {
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 0 12px; position: sticky; top: 0;
    background: var(--bg, var(--card-background-color, #fff)); z-index: 1;
  }
  .ftit { font-weight: 600; font-size: 1.05em; }
  .ib {
    background: none; border: none; cursor: pointer; font-size: 1em;
    padding: 4px 8px; border-radius: 6px; font-family: inherit;
    color: var(--t2, var(--secondary-text-color, #888));
  }
  .ib:hover { background: rgba(0,0,0,.06); }
  .savlnk {
    background: none; border: none; font-size: .95em; font-weight: 600;
    cursor: pointer; padding: 4px 8px; font-family: inherit;
    color: var(--a, var(--primary-color, #1976D2));
  }
  .savlnk:disabled { opacity: .3; cursor: default; }

  .fl {
    font-size: .8em; font-weight: 600;
    color: var(--t2, var(--secondary-text-color, #888));
    margin: 16px 0 8px; text-transform: capitalize;
  }

  /* Title row */
  .tr {
    display: flex; align-items: center; gap: 8px;
    background: var(--sf, var(--secondary-background-color, #f5f5f5));
    border-radius: 12px; padding: 8px 12px;
  }
  .emb { font-size: 1.6em; background: none; border: none; cursor: pointer; padding: 2px; line-height: 1; }

  /* Icon grid */
  .icon-grid {
    display: grid; grid-template-columns: repeat(6, 1fr); gap: 4px;
    margin-top: 8px; padding: 8px;
    background: var(--sf, var(--secondary-background-color, #f5f5f5));
    border-radius: 12px;
  }
  .icon-opt {
    display: flex; align-items: center; justify-content: center;
    background: none; border: 2px solid transparent;
    border-radius: 8px; padding: 8px; cursor: pointer;
    color: var(--t2, var(--secondary-text-color, #888));
    transition: .15s;
  }
  .icon-opt:hover { background: rgba(0,0,0,.06); }
  .icon-opt.sel {
    border-color: var(--a, var(--primary-color, #1976D2));
    color: var(--a, var(--primary-color, #1976D2));
    background: rgba(25,118,210,.08);
  }
  .icon-opt ha-icon { --mdc-icon-size: 20px; }
  .icon-picker {
    display: block;
    width: 100%;
    margin-top: 16px;
  }
  .icon-custom ha-icon {
    --mdc-icon-size: 22px;
    color: var(--a, var(--primary-color, #1976D2));
    flex-shrink: 0;
  }
  .ni {
    flex: 1; border: none; background: transparent; font-size: 1em;
    color: var(--t1, var(--primary-text-color, #333));
    outline: none; font-family: inherit;
  }
  .ni::placeholder { color: var(--t2, var(--secondary-text-color, #aaa)); }



  /* Calendar */
  .cal {
    background: var(--sf, var(--secondary-background-color, #f5f5f5));
    border-radius: 12px; padding: 12px;
  }
  .calh { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
  .calm { font-weight: 600; font-size: .95em; text-transform: capitalize; }
  .caln { display: flex; gap: 8px; }
  .calb {
    background: none; border: none; font-size: 1.3em; cursor: pointer;
    color: var(--a, var(--primary-color, #1976D2)); padding: 0 6px; font-family: inherit;
  }
  .calw {
    display: grid; grid-template-columns: repeat(7, 1fr);
    text-align: center; font-size: .7em; font-weight: 600;
    color: var(--t2, var(--secondary-text-color, #888));
    margin-bottom: 4px; text-transform: uppercase;
  }
  .calg { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; text-align: center; }
  .calc {
    aspect-ratio: 1; display: flex; align-items: center; justify-content: center;
    border: none; background: none; border-radius: 50%;
    font-size: .85em; cursor: pointer;
    color: var(--t1, var(--primary-text-color, #333));
    font-family: inherit; transition: background .1s;
  }
  .calc:hover:not(.empty) { background: rgba(0,0,0,.06); }
  .calc.tod { color: var(--a, var(--primary-color, #1976D2)); font-weight: 700; }
  .calc.sel { background: var(--a, var(--primary-color, #1976D2)); color: #fff; font-weight: 700; }

  /* Month picker */
  .month-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .month-cell {
    padding: 10px 4px; border: none; background: none; border-radius: 8px;
    font-size: .85em; cursor: pointer; text-transform: capitalize;
    color: var(--t1, var(--primary-text-color, #333));
    font-family: inherit; transition: background .1s;
  }
  .month-cell:hover { background: rgba(0,0,0,.06); }
  .month-cell.sel { background: var(--a, var(--primary-color, #1976D2)); color: #fff; font-weight: 600; }

  /* Year picker */
  .year-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
  .year-cell {
    padding: 10px 4px; border: none; background: none; border-radius: 8px;
    font-size: .85em; cursor: pointer;
    color: var(--t1, var(--primary-text-color, #333));
    font-family: inherit; transition: background .1s;
  }
  .year-cell:hover { background: rgba(0,0,0,.06); }
  .year-cell.tod { color: var(--a, var(--primary-color, #1976D2)); font-weight: 700; }
  .year-cell.sel { background: var(--a, var(--primary-color, #1976D2)); color: #fff; font-weight: 600; }

  .calh-btns { display: flex; gap: 4px; }
  .calm-btn {
    background: none; border: none; cursor: pointer; padding: 4px 8px;
    font-weight: 600; font-size: .95em; text-transform: capitalize;
    color: var(--a, var(--primary-color, #1976D2)); font-family: inherit;
    border-radius: 6px;
  }
  .calm-btn:hover { background: rgba(0,0,0,.06); }

  /* Colors */
  .colr { display: flex; gap: 10px; flex-wrap: wrap; }
  .image-upload { display: flex; flex-direction: column; gap: 8px; }
  .image-upload input[type="file"] { width: 100%; font-size: .85em; color: var(--t2); }
  .image-help { font-size: .78em; color: var(--t2); }
  .image-preview { display: flex; align-items: center; gap: 10px; }
  .image-preview img { width: 112px; height: 64px; object-fit: cover; border-radius: 8px; }
  .image-error { font-size: .8em; color: var(--error-color, #C62828); }
  .image-library { display: flex; flex-direction: column; gap: 8px; margin-top: 10px; }
  .image-library-item { display: flex; align-items: center; gap: 10px; padding: 8px; border-radius: 10px; background: var(--sf, var(--secondary-background-color, #f5f5f5)); }
  .image-library-item > img { width: 76px; height: 56px; object-fit: cover; border-radius: 6px; flex-shrink: 0; }
  .image-library-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
  .image-library-name { min-width: 0; font-size: .9em; font-weight: 600; }
  .image-library-actions { display: flex; gap: 8px; align-items: center; }
  .image-library-actions button:disabled { opacity: .35; cursor: not-allowed; }
  .cdot {
    width: 36px; height: 36px; border-radius: 50%;
    border: 3px solid transparent; cursor: pointer; transition: transform .15s;
  }
  .cdot:hover { transform: scale(1.12); }
  .cdot.sel { border-color: var(--t1, var(--primary-text-color, #333)); transform: scale(1.12); }

  /* Toggle groups */
  .tg {
    display: flex;
    background: var(--sf, var(--secondary-background-color, #f0f0f0));
    border-radius: 10px; padding: 3px; overflow: hidden;
  }
  .tb {
    flex: 1; padding: 8px 12px; border: none; background: transparent;
    font-size: .82em; font-weight: 500; cursor: pointer; border-radius: 8px;
    color: var(--t2, var(--secondary-text-color, #888));
    font-family: inherit; transition: .15s;
  }
  .tb.on {
    background: var(--bg, var(--card-background-color, #fff));
    color: var(--t1, var(--primary-text-color, #333));
    box-shadow: 0 1px 4px rgba(0,0,0,.1); font-weight: 600;
  }

  /* Time picker */
  .time-row {
    display: flex; align-items: center; gap: 8px;
    background: var(--sf, var(--secondary-background-color, #f5f5f5));
    border-radius: 12px; padding: 8px 12px;
  }
  .time-inp {
    width: 56px; border: none; background: transparent; font-size: 1.1em;
    text-align: center; color: var(--t1, var(--primary-text-color, #333));
    outline: none; font-family: inherit; -moz-appearance: textfield;
  }
  .time-inp::-webkit-outer-spin-button, .time-inp::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
  .time-inp::placeholder { color: var(--t2, var(--secondary-text-color, #aaa)); }
  .time-sep { font-size: 1.2em; font-weight: 600; color: var(--t2, var(--secondary-text-color, #888)); }
  .time-clear {
    background: none; border: none; cursor: pointer; font-size: .85em;
    color: var(--t2, var(--secondary-text-color, #888)); padding: 4px 8px;
    border-radius: 6px; font-family: inherit;
  }
  .time-clear:hover { background: rgba(0,0,0,.06); }

  /* Save (bottom) */
  .savbtn {
    display: block; width: 100%; margin-top: 20px; padding: 12px;
    border: none; background: var(--a, var(--primary-color, #1976D2)); color: #fff;
    border-radius: 12px; font-size: .9em; font-weight: 600;
    cursor: pointer; font-family: inherit;
  }
  .savbtn:hover { opacity: .88; }
  .savbtn:disabled { opacity: .3; cursor: default; }

  /* Delete */
  .delbtn {
    display: block; width: 100%; margin-top: 20px; padding: 12px;
    border: none; background: #FFEBEE; color: #C62828;
    border-radius: 12px; font-size: .9em; font-weight: 600;
    cursor: pointer; font-family: inherit;
  }
  .delbtn:hover { background: #FFCDD2; }
`;


// ═════════════════════════════════════════════════════════════════
//  MAIN CARD (display + overlay form)
// ═════════════════════════════════════════════════════════════════
class CountdownCard extends FormMixin(LitElement) {

  static get properties() {
    return {
      config: {}, _tick: { state: true }, _activeIndex: { state: true },
      _swipeOffset: { state: true }, _swipeDirection: { state: true }, _swipeAnimation: { state: true },
      _transitionState: { state: true },
      _formats: { state: true },
      _showForm: { state: true }, _editIdx: { state: true },
      _formName: { state: true }, _formIcon: { state: true },
      _formColor: { state: true }, _formImage: { state: true }, _formImageId: { state: true }, _formTextColor: { state: true }, _formFontFamily: { state: true }, _formTextBackdropOpacity: { state: true }, _imageUploadBusy: { state: true }, _imageUploadError: { state: true }, _formType: { state: true },
      _formRecurring: { state: true },
      _formInterval: { state: true },
      _calY: { state: true }, _calM: { state: true }, _calD: { state: true }, _calView: { state: true },
      _emojiOpen: { state: true },
      _formHour: { state: true }, _formMinute: { state: true },
      _formWaze: { state: true },
      _formCalendar: { state: true }, _formMatch: { state: true },
    };
  }

  constructor() {
    super();
    this._formats = this._loadFormats();
    this._activeIndex = 0;
    this._swipeOffset = 0;
    this._swipeDirection = 0;
    this._swipeAnimation = 0;
    this._transitionState = null;
    this._transitionSequence = 0;
    this._transitionTimer = null;
    this._pointerStart = null;
    this._suppressSwipeClick = false;
    this._rotationTimer = null;
    this._calendars = {};
    this._showForm = false;
    this._editIdx = -1;
    this._resetForm();
  }

  static getConfigElement() {
    return document.createElement('ha-countdown-editor');
  }

  static getStubConfig() {
    const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const rel = (days) => { const d = new Date(); d.setDate(d.getDate() + days); return iso(d); };
    const now = new Date();
    const nextMonthFirst = iso(new Date(now.getFullYear(), now.getMonth() + 1, 1));
    return {
      title: 'Countdowns',
      show_past: true,
      events: [
        { name: 'Gym', date: rel(0), icon: 'trophy', color: '#2E7D32', recurring: 'daily' },
        { name: 'Team Meeting', date: rel(2), icon: 'briefcase', color: '#EF6C00', recurring: 'weekly' },
        { name: 'Pay Rent', date: nextMonthFirst, icon: 'home', color: '#6A1B9A', recurring: 'monthly' },
        { name: 'Summer Vacation', date: rel(21), icon: 'airplane', color: '#1565C0' },
        { name: "Sarah's Birthday", date: '1990-03-15', icon: 'cake', color: '#7B1FA2', recurring: 'yearly' },
        { name: 'Got our Dog', date: '2022-06-10', icon: 'paw', color: '#4E342E' },
        { name: 'Bought the House', date: '2019-11-20', icon: 'home', color: '#00838F' },
      ],
    };
  }

  setConfig(config) {
    if (config.events != null && !Array.isArray(config.events)) {
      throw new Error('countdown-card: "events" must be a list');
    }
    const cfg = { ...config, events: config.events || [] };
    // Stable per-card id so persistence targets the right card when several
    // countdown cards share a dashboard. Generated in-memory when absent and
    // written back on the next save.
    if (!cfg.card_id) {
      cfg.card_id = `cc-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    }
    clearTimeout(this._transitionTimer);
    this._transitionTimer = null;
    this._transitionState = null;
    this.config = cfg;
    this._activeIndex = 0;
    this._refreshCalendars();
  }

  set hass(h) {
    const old = this._hass;
    this._hass = h;
    if (!old) { this._refreshCalendars(); this.requestUpdate(); return; }
    // A calendar entity's state changes when its next event does.
    this._refreshCalendars(this._calendarIds().filter(id => old.states[id] !== h.states[id]));
    // Re-render promptly when a referenced Waze entity changes.
    const ents = (this.config?.events || []).map(e => e.waze_entity).filter(Boolean);
    for (const id of ents) {
      if (old.states[id] !== h.states[id]) { this.requestUpdate(); break; }
    }
  }

  // ── Calendar source ─────────────────────────────────────────────
  _calendarIds() {
    return [...new Set((this.config?.events || []).map(e => e.calendar_entity).filter(Boolean))];
  }

  // Fetch stale calendars, plus any in `force`. One request per calendar,
  // shared by every row that uses it.
  _refreshCalendars(force = []) {
    if (!this._hass?.callApi) return;
    const now = Date.now();
    for (const id of this._calendarIds()) {
      const c = this._calendars[id];
      if (c?.pending) continue;
      if (c && now - c.at < CAL_REFRESH_MS && !force.includes(id)) continue;
      this._calendars[id] = { ...(c || { events: [] }), pending: true, at: c?.at || 0 };
      const start = new Date(); start.setHours(0, 0, 0, 0);
      const end = new Date(start.getTime() + CAL_HORIZON_DAYS * MS_PER_DAY);
      this._hass.callApi('GET', `calendars/${id}?start=${encodeURIComponent(start.toISOString())}&end=${encodeURIComponent(end.toISOString())}`)
        .then(events => ({ events: Array.isArray(events) ? events : [] }))
        .catch(err => {
          console.warn(`countdown-card: could not read ${id}`, err);
          return { events: this._calendars[id]?.events || [] };
        })
        .then(({ events }) => {
          this._calendars[id] = { events, at: Date.now(), pending: false };
          this.requestUpdate();
        });
    }
  }

  // ── Waze helper ─────────────────────────────────────────────────
  _getWazeInfo(entityId) {
    if (!entityId || !this._hass) return null;
    const s = this._hass.states[entityId];
    if (!s || s.state === 'unavailable' || s.state === 'unknown') return null;
    const dur = parseFloat(s.state);
    if (isNaN(dur)) return null;
    const mins = Math.round(dur);
    const dist = s.attributes.distance;
    const route = s.attributes.route;
    let label = mins >= 60 ? `${Math.floor(mins/60)}h ${mins%60}m` : `${mins} min`;
    if (dist) label += ` · ${Math.round(dist * 10) / 10} km`;
    return { label, route, mins, dist };
  }

  // ── Lifecycle ───────────────────────────────────────────────────
  connectedCallback() {
    super.connectedCallback();
    this._tick = Date.now();
    this._timer = setInterval(() => { this._tick = Date.now(); this._refreshCalendars(); }, 1000);
    this._syncRotationTimer();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._timer);
    clearInterval(this._rotationTimer);
    this._rotationTimer = null;
    clearTimeout(this._transitionTimer);
    this._transitionTimer = null;
    this._transitionState = null;
  }

  updated(changedProperties) {
    if (changedProperties.has('config')) this._syncRotationTimer();
  }

  _syncRotationTimer() {
    clearInterval(this._rotationTimer);
    this._rotationTimer = null;
    if (!this.isConnected || this.config?.auto_rotate === false) return;
    const seconds = Number(this.config?.rotate_interval ?? 10);
    if (!Number.isFinite(seconds) || seconds <= 0) return;
    const delay = Math.max(1000, Math.min(3600000, seconds * 1000));
    this._rotationTimer = setInterval(() => {
      const count = this._processEvents().length;
      if (count > 1) this._advanceEvent(1, count);
      else this._activeIndex = 0;
    }, delay);
  }

  _prefersReducedMotion() {
    return typeof window !== 'undefined'
      && window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true;
  }

  _advanceEvent(direction, count = this._processEvents().length, dragOffset = 0) {
    if (count < 2 || this._transitionState) return;

    this._swipeDirection = direction < 0 ? -1 : 1;
    this._swipeAnimation++;
    const fromIndex = ((this._activeIndex % count) + count) % count;
    const toIndex = (fromIndex + this._swipeDirection + count) % count;
    this._swipeOffset = 0;

    // Match Simple Swipe Card's two basic effects: instant or a horizontal slide.
    if (this.config?.swipe_effect === 'instant' || this._prefersReducedMotion()) {
      this._activeIndex = toIndex;
      return;
    }

    const axis = this.config?.swipe_direction === 'vertical' ? 'y' : 'x';
    const bounds = this.shadowRoot?.querySelector('.single-swipe')?.getBoundingClientRect();
    const extent = axis === 'y' ? (bounds?.height || 0) : (bounds?.width || 0);
    const startOffset = extent ? Math.max(-extent, Math.min(extent, Number(dragOffset) || 0)) : (Number(dragOffset) || 0);
    const duration = Math.max(100, Math.min(1500, Number(this.config?.transition_duration ?? 300)));
    const token = ++this._transitionSequence;
    this._transitionState = { fromIndex, toIndex, direction: this._swipeDirection, axis, startOffset, duration, token };
    clearTimeout(this._transitionTimer);
    this._transitionTimer = setTimeout(() => this._finishTransition(token), duration + 100);
  }

  _finishTransition(token) {
    const transition = this._transitionState;
    if (!transition || (token != null && transition.token !== token)) return;
    clearTimeout(this._transitionTimer);
    this._transitionTimer = null;
    this._activeIndex = transition.toIndex;
    this._transitionState = null;
    this._swipeOffset = 0;
  }

  _onSwipeAnimationEnd(ev) {
    if (ev.target !== ev.currentTarget) return;
    this._finishTransition();
  }

  _onSwipeStart(ev) {
    if (this._transitionState || this._processEvents().length < 2) return;
    if (ev.pointerType === 'mouse' && ev.button !== 0) return;
    this._pointerStart = {
      id: ev.pointerId, x: ev.clientX, y: ev.clientY,
      lastX: ev.clientX, horizontal: false,
    };
    this._swipeDirection = 0;
    clearInterval(this._rotationTimer);
    this._rotationTimer = null;
    try { ev.currentTarget.setPointerCapture(ev.pointerId); } catch (_) {}
  }

  _onSwipeMove(ev) {
    const p = this._pointerStart;
    if (!p || p.id !== ev.pointerId) return;
    const dx = ev.clientX - p.x;
    const dy = ev.clientY - p.y;
    const vertical = this.config?.swipe_direction === 'vertical';
    const primary = vertical ? dy : dx;
    const secondary = vertical ? dx : dy;
    if (!p.horizontal && Math.abs(primary) > 8 && Math.abs(primary) > Math.abs(secondary) * 1.2) p.horizontal = true;
    if (!p.horizontal) return;
    ev.preventDefault();
    if (vertical) p.lastY = ev.clientY;
    else p.lastX = ev.clientX;
    this._swipeOffset = primary;
  }

  _onSwipeEnd(ev) {
    const p = this._pointerStart;
    if (!p || p.id !== ev.pointerId) return;
    this._pointerStart = null;
    const vertical = this.config?.swipe_direction === 'vertical';
    const delta = vertical ? ev.clientY - p.y : ev.clientX - p.x;
    const bounds = ev.currentTarget.getBoundingClientRect();
    const extent = vertical ? (bounds.height || 1) : (bounds.width || 1);
    const threshold = Math.max(36, Math.min(90, extent * 0.18));
    if (p.horizontal && Math.abs(delta) >= threshold) {
      this._suppressSwipeClick = true;
      this._advanceEvent(delta < 0 ? 1 : -1, undefined, delta);
      setTimeout(() => { this._suppressSwipeClick = false; }, 400);
    }
    this._swipeOffset = 0;
    this._syncRotationTimer();
  }

  _onSwipeCancel(ev) {
    if (!this._pointerStart || this._pointerStart.id !== ev.pointerId) return;
    this._pointerStart = null;
    this._swipeOffset = 0;
    this._syncRotationTimer();
  }

  _onSwipeKeydown(ev) {
    
    const vertical = this.config?.swipe_direction === 'vertical';
    const previousKey = vertical ? 'ArrowUp' : 'ArrowLeft';
    const nextKey = vertical ? 'ArrowDown' : 'ArrowRight';
    if (ev.key !== previousKey && ev.key !== nextKey) return;
    ev.preventDefault();
    this._advanceEvent(ev.key === previousKey ? -1 : 1);
    this._syncRotationTimer();
  }

  _currentEvent(events) {
    if (!events?.length) return null;
    const index = Number.isInteger(this._activeIndex) ? this._activeIndex : 0;
    return events[((index % events.length) + events.length) % events.length];
  }

  // ── All events ──────────────────────────────────────────────────
  // Calendar rows without an upcoming matching event get no date and are
  // left out until one appears.
  _allEvents() {
    const now = new Date();
    return (this.config.events || []).map((e, i) => {
      const image = e.background_image || (this.config.image_library || []).find(img => img.id === e.background_image_id)?.data;
      if (!e.calendar_entity) return { ...e, background_image: image, _idx: i };
      const events = this._calendars?.[e.calendar_entity]?.events;
      return { ...e, background_image: image, _idx: i, date: nextCalendarDate(events, e.match, now) || '', recurring: false, interval: undefined };
    });
  }

  // ── Process events ──────────────────────────────────────────────
  _processEvents() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const t0 = today.getTime();
    const showPast = this.config.show_past !== false;

    const now = new Date();

    const proc = this._allEvents().filter(evt => typeof evt.date === 'string' && evt.date).map(evt => {
      const parts = evt.date.split(' ');
      const [py, pm, pd] = parts[0].split('-').map(Number);
      let origH = 0, origMi = 0;
      if (parts[1]) { const [hh, mi] = parts[1].split(':').map(Number); origH = hh || 0; origMi = mi || 0; }
      const hasTime = !!parts[1];
      const orig = new Date(py, pm - 1, pd, origH, origMi);
      let target = new Date(orig);
      const { rec, interval } = getRecurrence(evt);

      const cmpTime = hasTime ? now.getTime() : t0;

      if (rec) target = this._nextOccurrence(orig, rec, interval, today, cmpTime, origH, origMi);

      let ye = today.getFullYear() - orig.getFullYear();
      const md = today.getMonth() - orig.getMonth();
      if (md < 0 || (md === 0 && today.getDate() < orig.getDate())) ye--;
      // Age reached on the next occurrence (birthdays: "turns N")
      const yat = rec === 'yearly' ? target.getFullYear() - orig.getFullYear() : 0;

      const diffMs = target.getTime() - (hasTime ? now.getTime() : t0);
      const diff = hasTime ? diffMs / MS_PER_DAY : Math.round(diffMs / MS_PER_DAY);
      const isToday = hasTime ? (diffMs >= 0 && diffMs < MS_PER_DAY) : Math.round(diffMs / MS_PER_DAY) === 0;
      return {
        ...evt, icon: evt.icon || 'calendar', originalDate: orig, targetDate: target,
        diff, absDiff: Math.abs(diff), isToday: !hasTime && isToday, isPast: hasTime ? diffMs < 0 : diff < 0,
        hasTime, diffMs, yearsElapsed: ye, yearsAtTarget: yat,
      };
    });

    const out = showPast ? proc : proc.filter(e => !e.isPast);
    if (this.config.sort_mode === 'automatic') out.sort((a, b) => {
      if (a.isToday !== b.isToday) return a.isToday ? -1 : 1;
      if (!a.isPast && !b.isPast) return a.diff - b.diff;
      if (a.isPast && b.isPast) return b.diff - a.diff;
      return a.isPast ? 1 : -1;
    });
    else out.sort((a, b) => (a._idx ?? 0) - (b._idx ?? 0));
    return out;
  }

  // Next occurrence of `orig` repeating every `interval` units that is not
  // before cmpTime. Occurrences are anchored to the original date, so
  // "every 2 weeks" keeps the same week parity as the start date.
  _nextOccurrence(orig, rec, interval, today, cmpTime, h, mi) {
    if (orig.getTime() >= cmpTime) return orig;

    const y = orig.getFullYear(), m = orig.getMonth(), d = orig.getDate();
    let at, elapsed;
    if (rec === 'daily' || rec === 'weekly') {
      const step = rec === 'weekly' ? 7 : 1;
      // Calendar-day difference (DST-safe)
      elapsed = Math.round((Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
        - Date.UTC(y, m, d)) / MS_PER_DAY) / step;
      at = (k) => new Date(y, m, d + k * step, h, mi);
    } else {
      // Months/years: clamp to the last day of short months (31st → 30th/28th)
      const months = rec === 'monthly' ? 1 : 12;
      elapsed = ((today.getFullYear() - y) * 12 + (today.getMonth() - m)) / months;
      at = (k) => {
        const first = new Date(y, m + k * months, 1);
        const dim = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
        return new Date(first.getFullYear(), first.getMonth(), Math.min(d, dim), h, mi);
      };
    }
    const n = Math.floor(elapsed / interval) * interval;
    const target = at(n);
    return target.getTime() < cmpTime ? at(n + interval) : target;
  }

  // ── Progress bar ──────────────────────────────────────────────
  _progressPct(e) {
    if (e.isToday || e.isPast) return 0;
    const now = Date.now();
    const targetMs = e.targetDate.getTime();
    const { rec, interval } = getRecurrence(e);
    let periodMs;
    if (rec === 'daily') periodMs = MS_PER_DAY * interval;
    else if (rec === 'weekly') periodMs = MS_PER_DAY * 7 * interval;
    else if (rec === 'monthly') periodMs = MS_PER_DAY * 30 * interval;
    else if (rec === 'yearly') periodMs = MS_PER_DAY * 365 * interval;
    else periodMs = targetMs - e.originalDate.getTime();
    if (periodMs <= 0) return 0;
    const remaining = targetMs - now;
    return Math.max(0, Math.min(100, (remaining / periodMs) * 100));
  }

  // ── Helpers ─────────────────────────────────────────────────────
  _fmt(d) {
    const fmt = this.config.date_format;
    if (!fmt) {
      return d.toLocaleDateString(navigator.language, {
        weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
      });
    }
    // Custom format: DD/MM/YYYY, MM/DD/YYYY, YYYY-MM-DD, DD.MM.YYYY, D MMM YYYY, etc.
    const day = d.getDate(), mon = d.getMonth() + 1, year = d.getFullYear();
    const pad = (n) => String(n).padStart(2, '0');
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const monthsFull = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const wdays = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const map = {
      YYYY: String(year),
      YY: String(year).slice(-2),
      MMMM: monthsFull[mon - 1],
      MMM: months[mon - 1],
      MM: pad(mon),
      DD: pad(day),
      ddd: wdays[d.getDay()],
      D: String(day),
      M: String(mon),
    };
    // Single pass with longest tokens first so substituted values (e.g. month
    // names containing "D" or "M") are never re-matched.
    return fmt.replace(/YYYY|YY|MMMM|MMM|MM|DD|ddd|D|M/g, (t) => map[t]);
  }

  _color(e) {
    if (e.color) return e.color;
    let h = 0;
    for (let i = 0; i < e.name.length; i++) h = e.name.charCodeAt(i) + ((h << 5) - h);
    return `hsl(${((h % 360) + 360) % 360}, 55%, 45%)`;
  }

  // ── Translation helper ──────────────────────────────────────────
  _t(key, fallback) {
    const custom = this.config?.strings?.[key];
    if (custom != null && custom !== '') return custom;
    const configured = this.config?.language || 'auto';
    const locale = configured === 'auto'
      ? (this._hass?.language || this._hass?.locale?.language || navigator.language || 'en')
      : configured;
    const pt = String(locale).toLowerCase().startsWith('pt');
    const translations = pt ? {
      today: 'Hoje!', left: 'restantes', ago: 'atrás',
      day: 'dia', days: 'dias', weeks: 'semanas',
      month: 'mês', months: 'meses', year: 'ano', years: 'anos',
      turns: 'há', upcoming: 'Próximos', past: 'Passados',
      today_label: 'hoje', hours: 'horas',
    } : {
      today: 'Today!', left: 'left', ago: 'ago',
      day: 'day', days: 'days', weeks: 'weeks',
      month: 'month', months: 'months', year: 'year', years: 'years',
      turns: 'years ago', upcoming: 'Upcoming', past: 'Past',
      today_label: 'today', hours: 'hours',
    };
    return translations[key] ?? fallback;
  }

  // ── Format cycling ──────────────────────────────────────────────
  _FORMATS = ['days', 'weeks', 'months', 'years', 'ym', 'detail'];

  // Calendar rows move to a new date after every event, so key them by source.
  _evtKey(e) {
    const anchor = e.calendar_entity ? `${e.calendar_entity}|${e.match || ''}` : e.date;
    return `${this.config?.card_id || ''}|${e.name}|${anchor}`;
  }

  _loadFormats() {
    try { return JSON.parse(localStorage.getItem('countdown-card-formats') || '{}'); }
    catch { return {}; }
  }

  _saveFormats() {
    try { localStorage.setItem('countdown-card-formats', JSON.stringify(this._formats)); }
    catch { /* ignore */ }
  }

  _getFormat(e) { return this._formats[this._evtKey(e)] || 'days'; }

  _cycleFormat(e, ev) {
    ev.stopPropagation();
    const key = this._evtKey(e);
    const cur = this._formats[key] || 'days';
    const idx = this._FORMATS.indexOf(cur);
    this._formats = { ...this._formats, [key]: this._FORMATS[(idx + 1) % this._FORMATS.length] };
    this._saveFormats();
  }

  _detailedBreakdown(e) {
    const from = e.isPast ? e.targetDate : new Date();
    const to = e.isPast ? new Date() : e.targetDate;

    let years = to.getFullYear() - from.getFullYear();
    let months = to.getMonth() - from.getMonth();
    let days = to.getDate() - from.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(to.getFullYear(), to.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    const parts = [];
    if (years > 0) parts.push(`${years}y`);
    if (months > 0) parts.push(`${months}m`);
    if (days > 0 || parts.length === 0) parts.push(`${days}d`);
    return parts.join(' ');
  }

  _ymBreakdown(e) {
    const from = e.isPast ? e.targetDate : new Date();
    const to = e.isPast ? new Date() : e.targetDate;
    let years = to.getFullYear() - from.getFullYear();
    let months = to.getMonth() - from.getMonth();
    if (to.getDate() < from.getDate()) months--;
    if (months < 0) { years--; months += 12; }
    const parts = [];
    if (years > 0) parts.push(`${years}y`);
    if (months > 0 || parts.length === 0) parts.push(`${months}m`);
    return parts.join(' ');
  }

  _calcWeeks(days) { return Math.round(days / 7 * 10) / 10; }

  _calcMonths(from, to) {
    let months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
    if (to.getDate() < from.getDate()) months--;
    return Math.max(0, months);
  }

  _calcYears(from, to) {
    let years = to.getFullYear() - from.getFullYear();
    const md = to.getMonth() - from.getMonth();
    if (md < 0 || (md === 0 && to.getDate() < from.getDate())) years--;
    return Math.max(0, years);
  }

  _timedCountdown(e) {
    const totalSeconds = Math.max(0, Math.floor(e.diffMs / 1000));
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return {
      days,
      clock: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`,
    };
  }

  _val(e) {
    if (e.isToday) return '';
    // Timed events show whole remaining days; the sub-day remainder is shown below.
    if (e.hasTime && !e.isPast) return this._timedCountdown(e).days;
    const fmt = this._getFormat(e);
    const d = Math.round(e.absDiff);
    const from = e.isPast ? e.targetDate : new Date();
    const to = e.isPast ? new Date() : e.targetDate;
    switch (fmt) {
      case 'weeks': { const w = this._calcWeeks(d); return w % 1 === 0 ? w : w.toFixed(1); }
      case 'months': return this._calcMonths(from, to);
      case 'years': {
        const y = this._calcYears(from, to);
        if (y > 0) return y;
        return this._calcMonths(from, to); // fallback to months when <1 year
      }
      case 'ym': return this._ymBreakdown(e);
      case 'detail': return this._detailedBreakdown(e);
      default: return d;
    }
  }

  _lbl(e) {
    if (e.isToday) return this._t('today', 'Today!');
    if (e.hasTime && !e.isPast) {
      const days = this._timedCountdown(e).days;
      const unit = days === 1 ? this._t('day', 'day') : this._t('days', 'days');
      return `${unit} ${this._t('left', 'left')}`;
    }
    const fmt = this._getFormat(e);
    const suffix = e.isPast ? this._t('ago', 'ago') : this._t('left', 'left');
    switch (fmt) {
      case 'weeks': return `${this._t('weeks', 'weeks')} ${suffix}`;
      case 'months': { const v = this._calcMonths(
        e.isPast ? e.targetDate : new Date(), e.isPast ? new Date() : e.targetDate
      ); return v === 1 ? `${this._t('month', 'month')} ${suffix}` : `${this._t('months', 'months')} ${suffix}`; }
      case 'years': {
        const yv = this._calcYears(
          e.isPast ? e.targetDate : new Date(), e.isPast ? new Date() : e.targetDate
        );
        if (yv > 0) return yv === 1 ? `${this._t('year', 'year')} ${suffix}` : `${this._t('years', 'years')} ${suffix}`;
        const mv = this._calcMonths(
          e.isPast ? e.targetDate : new Date(), e.isPast ? new Date() : e.targetDate
        );
        return mv === 1 ? `${this._t('month', 'month')} ${suffix}` : `${this._t('months', 'months')} ${suffix}`;
      }
      case 'ym': return suffix;
      case 'detail': return suffix;
      default: { const rd = Math.round(e.absDiff); return rd === 1 ? `${this._t('day', 'day')} ${suffix}` : `${this._t('days', 'days')} ${suffix}`; }
    }
  }

  // ── Form actions ────────────────────────────────────────────────
  // ── Persist config to HA dashboard via websocket ─────────────
  _notify(message) {
    this.dispatchEvent(new CustomEvent('hass-notification', {
      detail: { message },
      bubbles: true,
      composed: true,
    }));
  }

  async _persistToHA(prevEventsJson) {
    if (!this._hass) return;

    const path = window.location.pathname;
    const match = path.match(/^\/([^/]+)/);
    let urlPath = match ? match[1] : null;
    if (urlPath === 'lovelace') urlPath = null;

    let dashConfig;
    try {
      dashConfig = await this._hass.callWS({
        type: 'lovelace/config',
        url_path: urlPath,
      });
    } catch (e) {
      // A "config not found" error means the dashboard is in YAML/storage
      // mode where the UI cannot write changes back.
      console.warn('countdown-card: failed to read dashboard config', e);
      this._notify(
        'Countdown card: this dashboard is in YAML mode, so countdowns can’t ' +
        'be saved and will be lost on reload. Switch the dashboard to UI (storage) ' +
        'mode, or edit the card’s YAML directly to add events.'
      );
      return;
    }

    const myId = this.config.card_id;
    const newEvents = [...this.config.events];
    // Recursively find and update *this* countdown card in any layout structure.
    // Match by card_id when the stored node already has one; otherwise fall back
    // to the pre-edit events snapshot, then stamp the id so future edits are
    // unambiguous even with multiple countdown cards on the dashboard.
    const updateCard = (obj) => {
      if (!obj || typeof obj !== 'object') return false;
      if (Array.isArray(obj)) {
        for (let i = 0; i < obj.length; i++) {
          const item = obj[i];
          if (item?.type === 'custom:ha-countdown') {
            if (item.card_id) {
              if (item.card_id === myId) {
                obj[i] = { ...item, events: newEvents, image_library: [...(this.config.image_library || [])] };
                return true;
              }
            } else if (prevEventsJson == null ||
                       JSON.stringify(item.events || []) === prevEventsJson) {
              obj[i] = { ...item, card_id: myId, events: newEvents, image_library: [...(this.config.image_library || [])] };
              return true;
            }
          }
          if (updateCard(item)) return true;
        }
        return false;
      }
      for (const key of Object.keys(obj)) {
        if (updateCard(obj[key])) return true;
      }
      return false;
    };

    if (!updateCard(dashConfig)) {
      console.warn('countdown-card: could not locate card in dashboard config');
      this._notify(
        'Countdown card: couldn’t find this card in the dashboard configuration, ' +
        'so the countdown was not saved.'
      );
      return;
    }

    try {
      await this._hass.callWS({
        type: 'lovelace/config/save',
        url_path: urlPath,
        config: dashConfig,
      });
    } catch (e) {
      console.warn('countdown-card: failed to persist', e);
      this._notify(
        'Countdown card: couldn’t save changes to this dashboard (it may be ' +
        'read-only or in YAML mode). Your countdowns will be lost on reload.'
      );
    }
  }

  // ── Form actions ──────────────────────────────────────────
  _openNew() {
    this._resetForm();
    this._editIdx = -1;
    this._showForm = true;
  }

  _openEdit(e) {
    this._loadEventIntoForm(e);
    this._editIdx = e._idx;
    this._showForm = true;
  }

  _handleSave() {
    const evt = this._buildEventFromForm();
    if (!evt) return;
    const prevEventsJson = JSON.stringify(this.config.events || []);
    const evts = [...(this.config.events || [])];
    if (this._editIdx >= 0) evts[this._editIdx] = evt;
    else evts.push(evt);
    this.config = { ...this.config, events: evts };
    this._showForm = false;
    // Persist after dialog closes so HA reload notification doesn't cover UI
    setTimeout(() => this._persistToHA(prevEventsJson), 100);
  }

  _handleDelete() {
    if (this._editIdx < 0) return;
    const prevEventsJson = JSON.stringify(this.config.events || []);
    const evts = [...(this.config.events || [])];
    evts.splice(this._editIdx, 1);
    this.config = { ...this.config, events: evts };
    this._showForm = false;
    setTimeout(() => this._persistToHA(prevEventsJson), 100);
  }

  _closeForm() { this._showForm = false; }

  // ── Render ──────────────────────────────────────────────────────
  render() {
    if (!this.config) return html``;
    const events = this._processEvents();
    const current = this._currentEvent(events);

    return html`
      <ha-card style="width:${Math.max(50, Math.min(100, Number(this.config.card_width ?? 100)))}%;min-height:${Math.max(0, Math.min(600, Number(this.config.card_height ?? 0)))}px;box-sizing:border-box">
        ${this.config.title !== false
          ? html`<div class="hdr">${this.config.title || 'Countdowns'}</div>` : ''}
        <div class="list ${events.length > 0 ? 'single-event-list' : ''}">
          ${events.length === 0
            ? html`<div class="empty">No events yet — tap + to add one!</div>`
            : html`
              <div class="single-swipe" role="group" tabindex="0" aria-label="Countdown events. Swipe or use arrow keys to change event"
                   @pointerdown=${this._onSwipeStart}
                   @pointermove=${this._onSwipeMove}
                   @pointerup=${this._onSwipeEnd}
                   @pointercancel=${this._onSwipeCancel}
                   @lostpointercapture=${this._onSwipeCancel}
                   @keydown=${this._onSwipeKeydown}>
                ${this._transitionState && events.length > 1 ? (() => {
                  const transition = this._transitionState;
                  const previous = events[transition.fromIndex] || current;
                  const next = events[transition.toIndex] || current;
                  const isNext = transition.direction > 0;
                  const startBase = isNext ? '0%' : '-50%';
                  const axisClass = transition.axis === 'y' ? 'vertical' : 'horizontal';
                  const variant = this._swipeAnimation % 2;
                  const effectClass = isNext ? `swipe-next-${variant}` : `swipe-prev-${variant}`;
                  return html`
                    <div class="single-swipe-track is-transition ${axisClass} ${effectClass}"
                         style="--swipe-start:calc(${startBase} + ${transition.startOffset}px);--swipe-duration:${transition.duration}ms"
                         @animationend=${this._onSwipeAnimationEnd}>
                      ${isNext ? html`
                        <div class="single-swipe-slide">${this._row(previous)}</div>
                        <div class="single-swipe-slide">${this._row(next)}</div>
                      ` : html`
                        <div class="single-swipe-slide">${this._row(next)}</div>
                        <div class="single-swipe-slide">${this._row(previous)}</div>
                      `}
                    </div>
                  `;
                })() : html`
                  <div class="single-swipe-track is-current" style="--swipe-offset:${this._swipeOffset}px">
                    <div class="single-swipe-slide">${this._row(current)}</div>
                  </div>
                `}
              </div>
            `}
        </div>
        ${this.config.show_add !== false && this.config.editable !== false ? html`
        <div class="add-wrap">
          <button class="add-btn" @click=${this._openNew}>
            <span class="add-plus">＋</span> New Countdown
          </button>
        </div>
        ` : ''}

        ${this._showForm ? html`
          <div class="overlay" @click=${this._closeForm}></div>
          <div class="dialog">
            ${this._renderFormBody(
              this._editIdx >= 0,
              () => this._handleSave(),
              () => this._handleDelete(),
              () => this._closeForm(),
            )}
          </div>
        ` : nothing}
      </ha-card>
    `;
  }
  _row(e) {
    const c = this._color(e);
    const rs = this.config.row_style || 'solid';
    const iconId = resolveIcon(e.icon);
    const imageLibrary = this.config.image_library || [];
    const backgroundImage = e.background_image || imageLibrary.find(img => img.id === e.background_image_id)?.data || '';
    const rowStyle = backgroundImage
      ? `background-image:linear-gradient(rgba(0,0,0,.34),rgba(0,0,0,.34)),url("${backgroundImage}");background-size:cover;background-position:center;background-repeat:no-repeat`
      : rs === 'minimal' ? '' : rs === 'soft' ? `background:${c}33` : `background:${c}`;
    const textWhite = rs === 'solid' || !!backgroundImage;
    const textColor = e.text_color || (textWhite ? '#FFFFFF' : 'var(--primary-text-color, #333)');
    const fonts = { modern:'Arial, Helvetica, sans-serif', rounded:'Trebuchet MS, Arial, sans-serif', serif:'Georgia, Times New Roman, serif', condensed:'Arial Narrow, Roboto Condensed, sans-serif', mono:'monospace' };
    const fontFamily = fonts[e.font_family] || 'inherit'; const textStyle = `color:${textColor};font-family:${fontFamily}`;
    const titleFontSize = Number(this.config.title_font_size) || 15;
    const dateFontSize = Number(this.config.date_font_size) || 12;
    const showProgress = this.config.show_progress === true;
    const rawPct = showProgress ? this._progressPct(e) : 0;
    const pct = this.config.progress_mode === 'fill' ? (100 - rawPct) : rawPct;
    const pOpacity = this.config.progress_opacity != null ? this.config.progress_opacity : 0.15;
    return html`
      <div class="row ${e.isPast ? 'past' : ''} ${this.config.editable !== false ? 'editable' : ''} ${e.isToday ? 'today' : ''} ${backgroundImage ? 'has-background-image' : ''} rs-${rs}"
           style="${rowStyle};font-family:${fontFamily};--text-backdrop-opacity:${Math.max(0, Math.min(100, Number(e.text_backdrop_opacity ?? 38))) / 100}"
           @click=${() => { if (!this._suppressSwipeClick && this.config.editable !== false) this._openEdit(e); }}>
        ${showProgress && !e.isPast && !e.isToday ? html`<div class="row-progress" style="width:${pct}%;background:${textWhite ? `rgba(255,255,255,${pOpacity})` : c};opacity:${textWhite ? 1 : pOpacity}"></div>` : ''}
        ${rs === 'minimal' ? html`<div class="accent" style="background:${c}"></div>` : ''}
        <div class="ico" style="color:${textColor}">
          <ha-icon .icon=${iconId}></ha-icon>
        </div>
        <div class="det">
          <div class="nm" style="font-size:${titleFontSize}px;${textStyle}"><span class="text-backdrop">${e.name}</span></div>
          ${this.config.show_date !== false ? html`
            <div class="dt" style="font-size:${dateFontSize}px;${textStyle}"><span class="text-backdrop">${this._fmt(e.originalDate)}</span></div>
            ${e.recurring && (e.yearsAtTarget > 0 || e.yearsElapsed > 0) ? html`
              <div class="dt since" style="${textStyle}"><span class="text-backdrop">${e.yearsAtTarget > 0
                ? `${this._t('turns', 'turns')} ${e.yearsAtTarget}`
                : `${e.yearsElapsed} ${e.yearsElapsed === 1 ? this._t('year', 'year') : this._t('years', 'years')} ${this._t('ago', 'ago')}`}</span></div>
            ` : ''}
          ` : ''}
          ${e.waze_entity ? (() => {
            const w = this._getWazeInfo(e.waze_entity);
            return w ? html`
              <div class="waze-row" style="${textStyle}">
                <span class="text-backdrop"><ha-icon icon="mdi:car" style="--mdc-icon-size:14px"></ha-icon>
                <span class="waze-dur">${w.label}</span>
                ${w.route ? html`<span class="waze-route">via ${w.route}</span>` : ''}</span>
              </div>` : '';
          })() : ''}
        </div>
        <div class="cd ${e.isToday ? 'cd-today' : ''}"
             @click=${(ev) => { if (!e.isToday) this._cycleFormat(e, ev); }}
             title="${e.isToday ? '' : 'Tap to change format'}">
          ${e.isToday ? html`
            <div class="today-ico" style="color:${textColor}">
              <ha-icon .icon=${iconId}></ha-icon>
            </div>
            <div class="cl" style="${textStyle}"><span class="text-backdrop">${this._t('today_label', 'today')}</span></div>
          ` : html`
            ${e.hasTime && !e.isPast ? html`
              <div class="timed-countdown">
                <div class="timed-days">
                  <span class="cv" style="${textStyle}"><span class="text-backdrop">${this._val(e)}</span></span>
                  <span class="timed-days-label" style="${textStyle}"><span class="text-backdrop">${this._lbl(e)}</span></span>
                </div>
                <div class="timed-hours">
                  <span class="timed-clock" style="${textStyle}"><span class="text-backdrop">${this._timedCountdown(e).clock}</span></span>
                  <span class="timed-unit" style="${textStyle}"><span class="text-backdrop">${this._t('hours', 'hours')}</span></span>
                </div>
              </div>
            ` : html`
              <div class="cv ${this._getFormat(e) === 'detail' ? 'detail' : ''}" style="${textStyle}"><span class="text-backdrop">${this._val(e)}</span></div>
              <div class="cl" style="${textStyle}"><span class="text-backdrop">${this._lbl(e)}</span></div>
            `}
          `}
        </div>
      </div>
    `;
  }

  static get styles() {
    return [FORM_STYLES, css`
      :host {
        display: block;
        --a: var(--primary-color, #1976D2);
        --bg: var(--card-background-color, #fff);
        --t1: var(--primary-text-color, #333);
        --t2: var(--secondary-text-color, #888);
        --sf: var(--secondary-background-color, #f5f5f5);
      }
      ha-card { overflow: visible; position: relative; min-height: 100%; display: flex; flex-direction: column; }
      .hdr { padding: 16px 16px 8px; font-size: 1.2em; font-weight: 500; color: var(--t1); }
      .list { padding: 0 16px 8px; display: flex; flex-direction: column; gap: 8px; flex: 1 1 auto; min-height: 0; }
      /* The single-event swipe card uses the full inner width of ha-card. */
      .list.single-event-list { padding: 0; }
      .single-swipe { width: 100%; min-width: 0; flex: 1 1 auto; display: flex; flex-direction: column; min-height: 0; }
      .single-swipe { overflow: hidden; touch-action: pan-y; outline: none; user-select: none; -webkit-user-select: none; }
      .single-swipe-track { display: flex; flex: 1 1 auto; min-height: 0; will-change: transform; }
      .single-swipe-track.is-current { width: 100%; height: 100%; transform: translateX(var(--swipe-offset, 0px)); }
      .single-swipe-track.is-transition {
        width: 200%; height: 100%; animation-duration: var(--swipe-duration, 300ms);
        animation-timing-function: ease-out; animation-fill-mode: both;
      }
      .single-swipe-track.is-transition.swipe-next-0 { animation-name: count-swipe-next-0; }
      .single-swipe-track.is-transition.swipe-next-1 { animation-name: count-swipe-next-1; }
      .single-swipe-track.is-transition.swipe-prev-0 { animation-name: count-swipe-prev-0; }
      .single-swipe-track.is-transition.swipe-prev-1 { animation-name: count-swipe-prev-1; }
      .single-swipe-track.is-transition.vertical { flex-direction: column; width: 100%; height: 200%; flex: 0 0 200%; }
      .single-swipe-slide { flex: 0 0 100%; width: 100%; min-width: 0; min-height: 100%; display: flex; }
      .single-swipe-track.is-transition:not(.vertical) .single-swipe-slide { flex-basis: 50%; width: 50%; }
      .single-swipe-track.is-transition.vertical .single-swipe-slide { flex: 0 0 50%; width: 100%; height: 50%; min-height: 0; }
      @keyframes count-swipe-next-0 { from { transform: translateX(var(--swipe-start, 0px)); } to { transform: translateX(-50%); } }
      @keyframes count-swipe-next-1 { from { transform: translateX(var(--swipe-start, 0px)); } to { transform: translateX(-50%); } }
      @keyframes count-swipe-prev-0 { from { transform: translateX(var(--swipe-start, -50%)); } to { transform: translateX(0); } }
      @keyframes count-swipe-prev-1 { from { transform: translateX(var(--swipe-start, -50%)); } to { transform: translateX(0); } }
      .single-swipe-track.is-transition.vertical.swipe-next-0 { animation-name: count-swipe-y-next-0; }
      .single-swipe-track.is-transition.vertical.swipe-next-1 { animation-name: count-swipe-y-next-1; }
      .single-swipe-track.is-transition.vertical.swipe-prev-0 { animation-name: count-swipe-y-prev-0; }
      .single-swipe-track.is-transition.vertical.swipe-prev-1 { animation-name: count-swipe-y-prev-1; }
      @keyframes count-swipe-y-next-0 { from { transform: translateY(var(--swipe-start, 0px)); } to { transform: translateY(-50%); } }
      @keyframes count-swipe-y-next-1 { from { transform: translateY(var(--swipe-start, 0px)); } to { transform: translateY(-50%); } }
      @keyframes count-swipe-y-prev-0 { from { transform: translateY(var(--swipe-start, -50%)); } to { transform: translateY(0); } }
      @keyframes count-swipe-y-prev-1 { from { transform: translateY(var(--swipe-start, -50%)); } to { transform: translateY(0); } }
      .divider {
        padding: 12px 0 4px; font-size: .75em; font-weight: 600;
        text-transform: uppercase; letter-spacing: 1px; color: var(--t2);
      }
      .row {
        display: flex; align-items: center; flex: 1 1 auto; min-height: 0; padding: 20px 14px;
        border-radius: 12px; gap: 12px; cursor: default; position: relative;
        overflow: hidden;
        transition: box-shadow .15s;
      }
      .row-progress {
        position: absolute; left: 0; top: 0; bottom: 0;
        border-radius: 12px; pointer-events: none;
        transition: width 1s linear;
      }
      .row:hover { box-shadow: 0 2px 8px rgba(0,0,0,.08); }
      .row.editable { cursor: pointer; }
      .row.today { }

      /* Row style: minimal — accent bar */
      .accent {
        position: absolute; left: 0; top: 0; bottom: 0; width: 4px;
        border-radius: 4px 0 0 4px;
      }
      .row.rs-minimal { background: var(--sf); }
      .row.rs-soft { backdrop-filter: none; }



      .ico {
        display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        --mdc-icon-size: 24px;
      }
      .det { flex: 1; min-width: 0; }
      .nm {
        font-weight: 500; font-size: .95em; color: var(--t1);
        white-space: normal; overflow-wrap: anywhere; line-height: 1.2;
      }
      .row.rs-solid .nm { color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,.15); }
      .row.rs-solid .dt { color: rgba(255,255,255,.8); }
      .row.rs-solid .cv { color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,.15); }
      .row.rs-solid .cl, .row.rs-solid .timed-days-label, .row.rs-solid .timed-unit { color: rgba(255,255,255,.8); }
      .row.rs-solid .timed-clock { color: #fff; }
      .dt { font-size: .78em; color: var(--t2); margin-top: 2px; white-space: normal; overflow-wrap: anywhere; line-height: 1.25; }
      .dt.since { font-style: italic; }
      /* Subtle backing follows the text itself, preserving the existing layout. */
      .text-backdrop {
        background: rgba(0, 0, 0, var(--text-backdrop-opacity, .38));
        -webkit-box-decoration-break: clone;
        box-decoration-break: clone;
        border-radius: 3px;
        padding: 1px 3px;
        box-shadow: 0 0 2px rgba(0,0,0,.18);
      }
      .row.has-background-image .nm, .row.has-background-image .dt,
      .row.has-background-image .cv, .row.has-background-image .cl,
      .row.has-background-image .timed-days-label, .row.has-background-image .timed-unit,
      .row.has-background-image .timed-clock, .row.has-background-image .waze-row {
        color: #fff; text-shadow: 0 1px 3px rgba(0,0,0,.55);
      }

      /* Waze travel time */
      .waze-row {
        display: flex; align-items: center; gap: 4px;
        font-size: .75em; margin-top: 3px;
        color: var(--t2); opacity: .9;
      }
      .row.rs-solid .waze-row { color: rgba(255,255,255,.8); }
      .waze-dur { font-weight: 600; }
      .waze-route { opacity: .7; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .cd { text-align: right; flex-shrink: 0; min-width: 64px; cursor: pointer; -webkit-tap-highlight-color: transparent; user-select: none; padding-right: 2px; }
      .timed-countdown { display: flex; flex-direction: column; align-items: flex-end; gap: 3px; white-space: nowrap; }
      .timed-days, .timed-hours { display: flex; align-items: baseline; justify-content: flex-end; gap: 4px; }
      .timed-days .cv { font-size: 1.45em; }
      .timed-days-label, .timed-unit { font-size: .68em; color: var(--t2); }
      .timed-clock { font-size: .95em; font-weight: 600; font-variant-numeric: tabular-nums; }
      .cd:active { opacity: .7; }
      .today-ico { display: flex; align-items: center; justify-content: center; --mdc-icon-size: 32px; }
      .cd-today { cursor: default; }
      .cv { font-size: 1.8em; font-weight: 700; line-height: 1; }
      .cv.detail { font-size: 1.1em; letter-spacing: .5px; }
      .cl { font-size: .7em; color: var(--t2); margin-top: 2px; }
      .row.past { opacity: 1; }
      .empty { padding: 32px; text-align: center; color: var(--t2); font-style: italic; }

      /* Add button */
      .add-wrap { display: flex; justify-content: center; padding: 8px 16px 16px; }
      .add-btn {
        display: flex; align-items: center; gap: 6px; width: 100%;
        justify-content: center;
        background: transparent; color: var(--a);
        border: 1px dashed var(--a); border-radius: 12px;
        padding: 10px 24px; font-size: .9em; font-weight: 500;
        cursor: pointer; font-family: inherit;
        transition: background .15s;
      }
      .add-btn:hover { background: rgba(25,118,210,.06); }
      .add-plus { font-size: 1.1em; }

      /* Overlay + Dialog */
      .overlay { position: fixed; inset: 0; background: rgba(0,0,0,.5); z-index: 1000; }
      .dialog {
        position: fixed; top: 50%; left: 50%;
        transform: translate(-50%, -50%);
        width: 92%; max-width: 420px; max-height: 85vh;
        overflow-y: auto; background: var(--bg);
        border-radius: 20px; z-index: 1001;
        padding: 16px 20px 24px;
        box-shadow: 0 24px 48px rgba(0,0,0,.3);
        color: var(--t1);
      }
    `];
  }

  getCardSize() {
    return 2;
  }
}


// ═════════════════════════════════════════════════════════════════
//  CARD EDITOR (HA edit mode — for YAML events)
// ═════════════════════════════════════════════════════════════════
class CountdownCardEditor extends FormMixin(LitElement) {

  static get properties() {
    return {
      _config: { state: true },
      _showForm: { state: true }, _editIdx: { state: true },
      _formName: { state: true }, _formIcon: { state: true },
      _formColor: { state: true }, _formImage: { state: true }, _formImageId: { state: true }, _formTextColor: { state: true }, _formFontFamily: { state: true }, _formTextBackdropOpacity: { state: true }, _imageUploadBusy: { state: true }, _imageUploadError: { state: true }, _formType: { state: true },
      _formRecurring: { state: true },
      _formInterval: { state: true },
      _calY: { state: true }, _calM: { state: true }, _calD: { state: true }, _calView: { state: true },
      _emojiOpen: { state: true },
      _formHour: { state: true }, _formMinute: { state: true },
      _formWaze: { state: true },
      _formCalendar: { state: true }, _formMatch: { state: true },
    };
  }

  constructor() {
    super();
    this._showForm = false;
    this._editIdx = -1;
    this._resetForm();
  }

  setConfig(config) { this._config = { ...config, events: [...(config.events || [])] }; }
  set hass(h) { this._hass = h; }

  _fire() {
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: this._config }, bubbles: true, composed: true,
    }));
  }

  _eventHasBackgroundImage(event) {
    if (event?.background_image) return true;
    const imageId = event?.background_image_id;
    if (!imageId) return false;
    return (this._config?.image_library || []).some(image => image.id === imageId && !!image.data);
  }

  _openNew() { this._resetForm(); this._editIdx = -1; this._showForm = true; }

  _openEdit(i) {
    const e = this._config.events[i];
    if (!e) return;
    this._loadEventIntoForm(e);
    this._editIdx = i;
    this._showForm = true;
  }

  _save() {
    const evt = this._buildEventFromForm();
    if (!evt) return;
    const evts = [...(this._config.events || [])];
    if (this._editIdx >= 0) evts[this._editIdx] = evt;
    else evts.push(evt);
    this._config = { ...this._config, events: evts };
    this._fire();
    this._showForm = false;
  }

  _del(i) {
    const evts = [...(this._config.events || [])];
    evts.splice(i, 1);
    this._config = { ...this._config, events: evts };
    this._fire();
    this._showForm = false;
  }

  _move(i, dir) {
    const evts = [...(this._config.events || [])];
    const j = i + dir;
    if (j < 0 || j >= evts.length) return;
    [evts[i], evts[j]] = [evts[j], evts[i]];
    this._config = { ...this._config, events: evts };
    this._fire();
  }

  _setTitle(v) { this._config = { ...this._config, title: v || 'Countdowns' }; this._fire(); }

  _togTitle() {
    const showing = this._config.title !== false;
    this._config = { ...this._config, title: showing ? false : 'Countdowns' };
    this._fire();
  }

  _togPast() {
    this._config = { ...this._config, show_past: !(this._config.show_past !== false) };
    this._fire();
  }

  _setOption(key, value) {
    this._config = { ...this._config, [key]: value };
    this._fire();
  }

  _setString(key, value) {
    const strings = { ...(this._config.strings || {}) };
    if (value === '') delete strings[key];
    else strings[key] = value;
    this._setOption('strings', strings);
  }

  render() {
    if (!this._config) return html``;
    const rawEvents = this._config.events || [];
    const evts = rawEvents.map((event, sourceIndex) => ({ ...event, _sourceIndex: sourceIndex }));
    if (this._config.sort_mode === 'automatic') {
      const now = new Date(); const today = new Date(now); today.setHours(0, 0, 0, 0);
      const runtime = customElements.get('ha-countdown')?.prototype;
      const targetFor = event => {
        if (!event.date) return null;
        const parts = event.date.split(' ');
        const [y, m, d] = parts[0].split('-').map(Number);
        const [h = 0, mi = 0] = (parts[1] || '').split(':').map(Number);
        const original = new Date(y, m - 1, d, h, mi);
        const { rec, interval } = getRecurrence(event);
        return rec && runtime?._nextOccurrence
          ? runtime._nextOccurrence(original, rec, interval, today, parts[1] ? now.getTime() : today.getTime(), h, mi)
          : original;
      };
      evts.sort((a, b) => {
        const ta = targetFor(a), tb = targetFor(b);
        if (!ta || !tb) return ta ? -1 : tb ? 1 : 0;
        const aPast = ta < (a.date.includes(' ') ? now : today);
        const bPast = tb < (b.date.includes(' ') ? now : today);
        const aToday = !a.date.includes(' ') && ta.getTime() === today.getTime();
        const bToday = !b.date.includes(' ') && tb.getTime() === today.getTime();
        if (aToday !== bToday) return aToday ? -1 : 1;
        if (aPast !== bPast) return aPast ? 1 : -1;
        return aPast ? tb - ta : ta - tb;
      });
    }

    return html`
      <div class="editor">
        <div class="fld row">
          <label>Show title</label>
          <label class="sw">
            <input type="checkbox" .checked=${this._config.title !== false}
                   @change=${this._togTitle}>
            <span class="sl"></span>
          </label>
        </div>

        ${this._config.title !== false ? html`
        <div class="fld">
          <label>Card Title</label>
          <input type="text" .value=${this._config.title || 'Countdowns'}
                 @input=${(e) => this._setTitle(e.target.value)}>
        </div>
        ` : ''}

        <div class="sec">Card dimensions</div>
        <div class="fld">
          <label>Card width (${this._config.card_width ?? 100}%)</label>
          <input type="range" min="50" max="100" step="5" .value=${String(this._config.card_width ?? 100)}
                 @input=${e => this._setOption('card_width', Number(e.target.value))}>
        </div>
        <div class="fld">
          <label>Minimum card height (${this._config.card_height ?? 0}px)</label>
          <input type="range" min="0" max="600" step="4" .value=${String(this._config.card_height ?? 0)}
                 @input=${e => this._setOption('card_height', Number(e.target.value))}>
        </div>
        <p class="note">Width is a percentage of the available dashboard column. Height sets a minimum; 0 keeps the natural height. The event panel has also been increased by 8 px.</p>

        ${html`
          <div class="fld row">
            <label>Auto-rotate events</label>
            <label class="sw">
              <input type="checkbox" .checked=${this._config.auto_rotate !== false}
                     @change=${() => { this._config = { ...this._config, auto_rotate: this._config.auto_rotate === false }; this._fire(); }}>
              <span class="sl"></span>
            </label>
          </div>
          ${this._config.auto_rotate !== false ? html`
            <div class="fld">
              <label>Rotation interval (seconds)</label>
              <input type="number" min="1" max="3600"
                     .value=${String(this._config.rotate_interval ?? 10)}
                     @change=${(e) => { const n = Number(e.target.value); if (Number.isFinite(n) && n > 0) { this._config = { ...this._config, rotate_interval: Math.min(3600, Math.max(1, n)) }; this._fire(); } }}>
            </div>
          ` : nothing}
        `}

        <div class="fld">
          <label>Transition effect</label>
          <div class="tg tg-wrap">
            <button class="tb ${(this._config.swipe_effect || 'slide') === 'instant' ? 'on' : ''}"
                    @click=${() => { this._config = { ...this._config, swipe_effect: 'instant' }; this._fire(); }}>Immediate</button>
            <button class="tb ${(this._config.swipe_effect || 'slide') === 'slide' ? 'on' : ''}"
                    @click=${() => { this._config = { ...this._config, swipe_effect: 'slide' }; this._fire(); }}>Swipe</button>
          </div>
        </div>
        <div class="fld">
          <label>Swipe direction</label>
          <div class="tg tg-wrap">
            <button class="tb ${(this._config.swipe_direction || 'horizontal') === 'horizontal' ? 'on' : ''}"
                    @click=${() => { this._config = { ...this._config, swipe_direction: 'horizontal' }; this._fire(); }}>Horizontal</button>
            <button class="tb ${this._config.swipe_direction === 'vertical' ? 'on' : ''}"
                    @click=${() => { this._config = { ...this._config, swipe_direction: 'vertical' }; this._fire(); }}>Vertical</button>
          </div>
        </div>
        <div class="fld">
          <label>Transition duration (ms)</label>
          <input type="number" min="100" max="1500" step="50"
                 .value=${String(this._config.transition_duration ?? 300)}
                 @change=${(e) => { const n = Number(e.target.value); if (Number.isFinite(n)) { this._config = { ...this._config, transition_duration: Math.max(100, Math.min(1500, n)) }; this._fire(); } }}>
        </div>

        <div class="fld row">
          <label>Show past events</label>
          <label class="sw">
            <input type="checkbox" .checked=${this._config.show_past !== false}
                   @change=${this._togPast}>
            <span class="sl"></span>
          </label>
        </div>

        <div class="fld row">
          <label>Show date</label>
          <label class="sw">
            <input type="checkbox" .checked=${this._config.show_date !== false}
                   @change=${() => { this._config = { ...this._config, show_date: !(this._config.show_date !== false) }; this._fire(); }}>
            <span class="sl"></span>
          </label>
        </div>

        <div class="fld">
          <label>Event title font size (${this._config.title_font_size ?? 15}px)</label>
          <input type="range" min="11" max="30" step="1"
                 .value=${String(this._config.title_font_size ?? 15)}
                 @input=${(e) => this._setOption('title_font_size', Number(e.target.value))}>
        </div>
        <div class="fld">
          <label>Event date font size (${this._config.date_font_size ?? 12}px)</label>
          <input type="range" min="9" max="22" step="1"
                 .value=${String(this._config.date_font_size ?? 12)}
                 @input=${(e) => this._setOption('date_font_size', Number(e.target.value))}>
        </div>
        <div class="fld row">
          <label>Show add button</label>
          <label class="sw">
            <input type="checkbox" .checked=${this._config.show_add !== false}
                   @change=${() => { this._config = { ...this._config, show_add: !(this._config.show_add !== false) }; this._fire(); }}>
            <span class="sl"></span>
          </label>
        </div>

        <div class="fld row">
          <label>Show progress bar</label>
          <label class="sw">
            <input type="checkbox" .checked=${this._config.show_progress === true}
                   @change=${() => { this._config = { ...this._config, show_progress: !this._config.show_progress }; this._fire(); }}>
            <span class="sl"></span>
          </label>
        </div>

        ${this._config.show_progress ? html`
        <div class="fld">
          <label>Progress bar mode</label>
          <div class="tg tg-wrap">
            ${['drain','fill'].map(v => html`
              <button class="tb ${(this._config.progress_mode || 'drain') === v ? 'on' : ''}"
                      @click=${() => { this._config = { ...this._config, progress_mode: v }; this._fire(); }}>${v === 'drain' ? 'Drain' : 'Fill up'}</button>
            `)}
          </div>
        </div>

        <div class="fld">
          <label>Progress bar opacity (${Math.round((this._config.progress_opacity != null ? this._config.progress_opacity : 0.15) * 100)}%)</label>
          <input type="range" min="0.05" max="0.6" step="0.05"
                 .value=${String(this._config.progress_opacity != null ? this._config.progress_opacity : 0.15)}
                 @input=${(e) => { this._config = { ...this._config, progress_opacity: parseFloat(e.target.value) }; this._fire(); }}
                 style="width:100%">
        </div>
        ` : nothing}

        <div class="fld">
          <label>Row style</label>
          <div class="tg tg-wrap">
            ${['solid','soft','minimal'].map(v => html`
              <button class="tb ${(this._config.row_style || 'solid') === v ? 'on' : ''}"
                      @click=${() => { this._config = { ...this._config, row_style: v }; this._fire(); }}>${v[0].toUpperCase() + v.slice(1)}</button>
            `)}
          </div>
        </div>

        <div class="fld">
          <label>Date format</label>
          <input type="text" .value=${this._config.date_format || ''}
                 placeholder="auto (e.g. DD/MM/YYYY, D MMM YYYY)"
                 @input=${(e) => { this._config = { ...this._config, date_format: e.target.value || undefined }; this._fire(); }}>
        </div>

        <div class="fld row">
          <label>Allow editing events on the card</label>
          <label class="sw">
            <input type="checkbox" .checked=${this._config.editable !== false}
                   @change=${(e) => this._setOption('editable', e.target.checked)}>
            <span class="sl"></span>
          </label>
        </div>

        <div class="sec">Language &amp; labels</div>
        <div class="fld">
          <label>Card language</label>
          <select .value=${this._config.language || 'auto'}
                  @change=${(e) => this._setOption('language', e.target.value)}>
            <option value="auto">Automatic (Home Assistant language)</option>
            <option value="pt">Português</option>
            <option value="en">English</option>
          </select>
        </div>
        <p class="note">Automatic follows Home Assistant's interface language. You can also force Portuguese or English.</p>

        <div class="sec">Events (${evts.length})</div>
        <div class="fld"><button class="tb ${this._config.sort_mode === 'automatic' ? 'on' : ''}" style="width:100%" @click=${() => this._setOption('sort_mode', this._config.sort_mode === 'automatic' ? 'manual' : 'automatic')}>${this._config.sort_mode === 'automatic' ? 'Automatic — ordered by nearest event' : 'Manual order — enable automatic ordering'}</button></div>
        <div class="evl">
          ${evts.map((ev, i) => html`
            <div class="er">
              <div class="ei-dot" style="background:${ev.color || PRESET_COLORS[0]}"></div>
              <div class="einf">
                <span class="en">${ev.name}</span>
                ${this._eventHasBackgroundImage(ev) ? html`<ha-icon class="ei-image" icon="mdi:image-outline" title="Has background image" aria-label="Has background image"></ha-icon>` : nothing}
                <span class="edt">${ev.calendar_entity ? `${ev.calendar_entity}${ev.match ? ` · “${ev.match}”` : ''}` : ev.date}${ev.recurring ? ` · ${recurrenceLabel(ev)}` : ''}${ev.type && ev.type !== 'event' ? ` · ${ev.type}` : ''}</span>
              </div>
              <div class="ea">
                ${this._config.sort_mode !== 'automatic' ? html`<button class="ib" aria-label="Move up" @click=${() => this._move(ev._sourceIndex, -1)} ?disabled=${i === 0}>▲</button><button class="ib" aria-label="Move down" @click=${() => this._move(ev._sourceIndex, 1)} ?disabled=${i === evts.length - 1}>▼</button>` : nothing}
                <button class="ib" aria-label="Edit event" @click=${() => this._openEdit(ev._sourceIndex)}>✏️</button>
                <button class="ib x" aria-label="Delete event" @click=${() => this._del(ev._sourceIndex)}>🗑️</button>
              </div>
            </div>
          `)}
        </div>

        <button class="ab" @click=${this._openNew}>+ Add Event</button>

        ${this._showForm ? html`
          <div class="fp">
            ${this._renderFormBody(
              this._editIdx >= 0,
              () => this._save(),
              () => this._del(this._editIdx),
              () => { this._showForm = false; },
            )}
          </div>
        ` : nothing}
      </div>
    `;
  }

  static get styles() {
    return [FORM_STYLES, css`
      :host {
        display: block;
        --a: var(--primary-color, #1976D2);
        --bg: var(--card-background-color, #fff);
        --t1: var(--primary-text-color, #333);
        --t2: var(--secondary-text-color, #888);
        --sf: var(--secondary-background-color, #f5f5f5);
        --brd: var(--divider-color, #ddd);
      }
      .editor { padding: 0; }
      .fld { margin-bottom: 12px; }
      .fld label { display: block; font-size: .82em; font-weight: 600; color: var(--t2); margin-bottom: 4px; }
      .fld input[type="text"], .fld input[type="number"], .fld input[type="range"] {
        width: 100%; padding: 8px 12px; border: 1px solid var(--brd);
        border-radius: 8px; font-size: .95em; background: var(--sf);
        color: var(--t1); font-family: inherit; box-sizing: border-box;
      }
      .fld.row { display: flex; align-items: center; justify-content: space-between; }
      .fld input[type="range"] { width: 100%; accent-color: var(--a); }
      .fld select {
        width: 100%; padding: 8px 12px; border: 1px solid var(--brd);
        border-radius: 8px; font-size: .95em; background: var(--sf);
        color: var(--t1); font-family: inherit; box-sizing: border-box;
      }
      .note { font-size: .8em; color: var(--t2); margin: 4px 0 12px; }
      .custom-color { position: relative; display: inline-flex; align-items: center; justify-content: center;
        border: 2px solid var(--brd); color: white; cursor: pointer; overflow: hidden; }
      .custom-color ha-icon { filter: drop-shadow(0 1px 2px #000); pointer-events: none; }
      .custom-color input[type="color"] { position: absolute; inset: -8px; width: 52px; height: 52px;
        opacity: 0; cursor: pointer; }

      .sw { position: relative; width: 44px; height: 24px; display: inline-block; }
      .sw input { opacity: 0; width: 0; height: 0; }
      .sl { position: absolute; inset: 0; background: #ccc; border-radius: 24px; cursor: pointer; transition: .3s; }
      .sl::before { content: ''; position: absolute; width: 18px; height: 18px; left: 3px; bottom: 3px; background: #fff; border-radius: 50%; transition: .3s; }
      .sw input:checked + .sl { background: var(--a); }
      .sw input:checked + .sl::before { transform: translateX(20px); }
      .sec { font-size: .82em; font-weight: 600; color: var(--t2); margin: 16px 0 8px; text-transform: uppercase; letter-spacing: .5px; }
      .evl { display: flex; flex-direction: column; gap: 4px; }
      .er { display: flex; align-items: center; gap: 10px; padding: 8px 10px; background: var(--sf); border-radius: 10px; }
      .ei-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
      .einf { flex: 1; min-width: 0; display: flex; flex-direction: column; }
      .en { font-weight: 600; font-size: .9em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .ei-image { --mdc-icon-size: 15px; color: var(--t2); opacity: .8; margin-left: 5px; vertical-align: middle; }
      .edt { font-size: .75em; color: var(--t2); }
      .ea { display: flex; gap: 4px; }
      .ib.x:hover { background: #FFEBEE; }
      .ab {
        display: block; width: 100%; margin-top: 12px; padding: 10px;
        background: var(--a); color: #fff; border: none; border-radius: 10px;
        font-size: .92em; font-weight: 600; cursor: pointer; font-family: inherit;
      }
      .ab:hover { opacity: .88; }
      .fp { margin-top: 16px; padding: 16px; background: var(--sf); border-radius: 14px; max-height: 70vh; overflow-y: auto; }
    `];
  }
}


// ═════════════════════════════════════════════════════════════════
//  Register
// ═════════════════════════════════════════════════════════════════
// Register the HA Countdown card and its visual editor.
customElements.define('ha-countdown', CountdownCard);
customElements.define('ha-countdown-editor', CountdownCardEditor);

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'ha-countdown',
  name: 'HA Countdown',
  description: 'Track important events and dates with automatic single-event rotation',
  preview: true,
});
