/* AI API VND is a separate product. Only public account routes are used here. */
(() => {
  'use strict';
  const PREFIX = '/api/account/ai-api';
  const decimal = value => typeof value === 'string' && /^(0|[1-9]\d*)\.\d{2}$/.test(value);
  const decimal4 = value => typeof value === 'string' && /^(0|[1-9]\d*)\.\d{2,4}$/.test(value);
  const signedDecimal = value => typeof value === 'string' && /^-?(0|[1-9]\d*)\.\d{2}$/.test(value) && value !== '-0.00';
  const cents = value => decimal(value) ? BigInt(value.replace('.', '')) : null;
  const formatVnd = value => signedDecimal(value)
    ? `${value.split('.')[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.')},${value.split('.')[1]} VND` : 'Chưa xác nhận';
  const formatUnitVnd = value => {
    if (decimal(value)) return formatVnd(value);
    if (!decimal4(value)) return 'Chưa xác nhận';
    const [whole, frac] = value.split('.');
    return `${whole.replace(/\B(?=(\d{3})+(?!\d))/g, '.')},${frac} VND`;
  };
  const moneyInRange = (value, minimum, maximum) => [value, minimum, maximum].every(decimal)
    && cents(value) >= cents(minimum) && cents(value) <= cents(maximum);
  const displayTokenPrice = value => {
    const units = cents(value);
    if (units === null) return null;
    const half = (units + 1n) / 2n;
    return `${half / 100n}.${String(half % 100n).padStart(2, '0')}`;
  };
  const imageModel = model => model.tariff?.billing_mode === 'image_request';
  const videoModel = model => model.tariff?.billing_mode === 'video_request';
  const embeddingModel = model => model.tariff?.billing_mode === 'embedding_request' || model.protocols?.includes('embeddings');
  const ttsModel = model => ['audio_speech_char', 'audio_speech_chars'].includes(model.tariff?.billing_mode) || model.protocols?.includes('audio_speech');
  const sttModel = model => ['audio_transcription_second', 'audio_transcription_seconds'].includes(model.tariff?.billing_mode) || model.protocols?.includes('audio_transcriptions');
  const requestPrice = model => !imageModel(model) ? 'N/A' : model.tariff.free === true
    ? 'Miễn phí · 0,00 VND / yêu cầu' : `${formatVnd(model.tariff.request_vnd)} / yêu cầu`;
  const singleModelPrice = model => {
    if (videoModel(model)) {
      if (model.tariff.free === true) return 'Miễn phí';
      const rawEntries = Object.entries(model.tariff.video_prices || {})
        .filter(([key]) => /^(?:[1-9]|[12][0-9]|30):(?:480p|720p|1080p)$/.test(key))
        .sort(([a], [b]) => Number(a.split(':')[0]) - Number(b.split(':')[0])
          || Number(a.split(':')[1].slice(0, -1)) - Number(b.split(':')[1].slice(0, -1)));
      const lines = [];
      if (rawEntries.length > 12) {
        const byRes = new Map();
        for (const [key, price] of rawEntries) {
          const [secStr, res] = key.split(':');
          const sec = Number(secStr);
          if (!byRes.has(res)) byRes.set(res, []);
          byRes.get(res).push({sec, price});
        }
        const sortedRes = [...byRes.keys()].sort((a, b) => Number(a.slice(0, -1)) - Number(b.slice(0, -1)));
        for (const res of sortedRes) {
          const list = byRes.get(res).sort((a, b) => a.sec - b.sec);
          const first = list[0], last = list[list.length - 1];
          const optEntry = Array.isArray(model.video_options)
            ? model.video_options.find(o => o?.resolution === res)
            : model.video_options?.resolutions?.[res];
          const unit = optEntry?.price_per_second_vnd || optEntry?.unit_vnd_per_second;
          const unitNote = decimal(unit) ? ` · ${formatVnd(unit)} / giây` : '';
          lines.push(`${res} (${first.sec}–${last.sec} giây): ${formatVnd(first.price)} – ${formatVnd(last.price)} / video${unitNote}`);
        }
      } else {
        for (const [key, price] of rawEntries) {
          const [seconds, resolution] = key.split(':');
          lines.push(`${seconds} giây · ${resolution}: ${formatVnd(price)} / video`);
        }
      }
      if (decimal(model.tariff.video_second_vnd)) lines.push(`${formatVnd(model.tariff.video_second_vnd)} / giây (khi chưa có giá clip)`);
      return lines.join('\n') || 'Chưa xác nhận giá video';
    }
    if (imageModel(model)) {
      return model.tariff?.free === true
        ? 'Miễn phí'
        : `${formatVnd(model.tariff?.request_vnd)} / yêu cầu (tối đa ${count(model.max_images)} ảnh)`;
    }
    if (embeddingModel(model)) {
      return model.tariff?.free === true
        ? 'Miễn phí'
        : `${formatVnd(model.tariff?.request_vnd)} / yêu cầu`;
    }
    if (ttsModel(model)) {
      if (model.tariff?.free === true) return 'Miễn phí';
      const lines = [];
      const charRate = model.tariff?.character_vnd || model.tariff?.audio_char_vnd;
      if (decimal4(charRate)) lines.push(`${formatUnitVnd(charRate)} / ký tự`);
      if (decimal(model.tariff?.voice_clone_vnd) && cents(model.tariff.voice_clone_vnd) > 0n) {
        lines.push(`Clone giọng: ${formatVnd(model.tariff.voice_clone_vnd)} / lần`);
      }
      return lines.join('\n') || 'Chưa xác nhận giá giọng nói';
    }
    if (sttModel(model)) {
      return model.tariff?.free === true
        ? 'Miễn phí'
        : decimal4(model.tariff?.audio_second_vnd)
          ? `${formatUnitVnd(model.tariff.audio_second_vnd)} / giây âm thanh`
          : 'Chưa xác nhận giá STT';
    }
    return model.tariff?.free === true
      ? 'Miễn phí'
      : `${formatVnd(displayTokenPrice(model.tariff?.input_vnd_per_million))} / 1M token`;
  };
  const modelInfo = model => {
    if (imageModel(model)) {
      const vnd = parseFloat(model.tariff?.request_vnd || 0);
      if (vnd <= 0 || model.tariff?.free) return 'Miễn phí';
      const baseUsd = 0.08;
      const baseVnd = baseUsd * 25400;
      if (vnd >= baseVnd) return 'Giá tốt';
      const pct = Math.min(99, Math.round((1 - vnd / baseVnd) * 100));
      return `-${pct}% (0.08 USD)`;
    }
    if (videoModel(model) && (Array.isArray(model.video_options) || model.video_options?.resolutions)) {
      const entries = Array.isArray(model.video_options)
        ? model.video_options
        : Object.entries(model.video_options.resolutions).map(([resolution, val]) => ({resolution, seconds: val?.seconds || []}));
      const resList = entries.map(e => e.resolution).filter(Boolean).sort((a, b) => Number(a.slice(0, -1)) - Number(b.slice(0, -1)));
      const allSecs = entries.flatMap(e => e.seconds || []);
      if (resList.length && allSecs.length) {
        const minS = Math.min(...allSecs), maxS = Math.max(...allSecs);
        return `${resList.join('/')} · ${minS === maxS ? `${minS}s` : `${minS}–${maxS}s`}`;
      }
    }
    if (ttsModel(model)) return model.protocols?.includes('audio_voices') ? 'TTS · Hỗ trợ clone giọng' : 'Chuyển văn bản thành giọng nói';
    if (sttModel(model)) return 'Nhận diện giọng nói (STT)';
    if (embeddingModel(model)) return 'Vector nhúng (Embedding)';
    return '';
  };
  const modelFamily = model => {
    const id = (model?.model_id || '').toLowerCase();
    if (imageModel(model) || id.startsWith('gpt-image-') || (id.includes('image') && !videoModel(model))) return 'IMAGE';
    if (videoModel(model) || model?.protocols?.includes('videos')) return 'VIDEO';
    if (ttsModel(model) || sttModel(model) || id.startsWith('tts-') || id.startsWith('stt-')) return 'AUDIO';
    if (embeddingModel(model) || id.includes('embedding')) return 'EMBEDDING';
    if (id.startsWith('claude-')) return 'CLAUDE';
    if (id.startsWith('gpt-') || id.startsWith('o1') || id.startsWith('o3')) return 'GPT';
    if (id.startsWith('deepseek-')) return 'DEEPSEEK';
    if (id.startsWith('gemini-')) return 'GEMINI';
    if (id.startsWith('gemma-')) return 'GEMMA';
    if (id.startsWith('glm-')) return 'GLM';
    if (id.startsWith('kimi-')) return 'KIMI';
    if (id.startsWith('qwen-')) return 'QWEN';
    if (id.startsWith('grok-')) return 'GROK';
    return 'KHÁC';
  };
  const FAMILY_ORDER = ['CLAUDE', 'GPT', 'DEEPSEEK', 'GEMINI', 'GEMMA', 'GLM', 'KIMI', 'QWEN', 'GROK', 'IMAGE', 'VIDEO', 'AUDIO', 'EMBEDDING', 'KHÁC'];
  const filterModels = (models, {query = '', family = 'ALL', protocol = 'ALL'} = {}) => {
    const search = String(query).trim().toLowerCase();
    return (models || []).filter(model => (!search || model.model_id.toLowerCase().includes(search))
      && (family === 'ALL' || modelFamily(model) === family)
      && (protocol === 'ALL' || model.protocols?.includes(protocol)));
  };
  const count = value => Number.isSafeInteger(value) && value >= 0 ? String(value) : 'Chưa xác nhận';
  const usageUnits = item => {
    if (item.billing_mode === 'video_request' || item.protocol === 'videos') {
      return [Number.isSafeInteger(item.video_requests) && item.video_requests > 0 ? `${count(item.video_requests)} video` : 'Chưa xác nhận số video',
        Number.isSafeInteger(item.video_seconds) && item.video_seconds > 0 && item.video_seconds <= 30 ? `${count(item.video_seconds)} giây` : 'Chưa xác nhận thời lượng',
        ['480p', '720p', '1080p'].includes(item.video_resolution) ? item.video_resolution : 'Chưa xác nhận độ phân giải'].join(' · ');
    }
    if (item.billing_mode === 'audio_speech_char' || item.billing_mode === 'audio_speech_chars' || item.protocol === 'audio_speech') {
      return Number.isSafeInteger(item.audio_chars) && item.audio_chars > 0 ? `${count(item.audio_chars)} ký tự` : 'Chưa xác nhận ký tự';
    }
    if (item.billing_mode === 'voice_clone_request' || item.protocol === 'audio_voices') {
      return '1 mẫu giọng';
    }
    if (item.billing_mode === 'audio_transcription_second' || item.billing_mode === 'audio_transcription_seconds' || item.protocol === 'audio_transcriptions') {
      return Number.isSafeInteger(item.audio_seconds) && item.audio_seconds > 0 ? `${count(item.audio_seconds)} giây` : 'Chưa xác nhận thời lượng';
    }
    if (item.billing_mode === 'embedding_request' || item.protocol === 'embeddings') {
      return `${count(item.billable_requests || 1)} yêu cầu vector`;
    }
    return ['images_generations', 'images_edits'].includes(item.protocol)
      ? (item.image_count ? `${count(item.image_count)} ảnh` : '1 ảnh')
      : count(item.total_tokens || item.tokens || item.billable_tokens || '—');
  };
  const shopWalletMode = session => session?.billing_mode === 'shop_wallet';
  const reference = value => typeof value === 'string' && /^[A-Za-z0-9._:-]{1,128}$/.test(value);
  const errors = {
    AUTH_REQUIRED: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.',
    CSRF_INVALID: 'Phiên thao tác đã thay đổi. Hãy tải lại trang rồi thử lại.',
    CSRF_FAILED: 'Phiên thao tác đã thay đổi. Hãy làm mới AI API rồi kiểm tra lại thao tác.',
    INSUFFICIENT_FUNDS: 'Số dư ví chưa đủ cho giao dịch này.',
    INSUFFICIENT_BALANCE: 'Số dư chưa đủ cho thao tác này.',
    REFERENCE_CONFLICT: 'Tham chiếu giao dịch không khớp. Vui lòng liên hệ hỗ trợ để đối soát.',
    RECONCILIATION_REQUIRED: 'Giao dịch đang chờ đối soát. Chưa cộng vào số dư khả dụng.',
    VERSION_CONFLICT: 'Key đã thay đổi. Hãy tải lại danh sách trước khi sửa.',
    QUOTE_EXPIRED: 'Báo giá đã hết hạn. Hãy lấy báo giá mới.',
    VALIDATION_ERROR: 'Thông tin chưa hợp lệ. Hãy kiểm tra giới hạn và thử lại.',
    LIMIT_INVALID: 'Hạn mức chưa hợp lệ. Hãy kiểm tra giới hạn và thử lại.',
    BAD_REQUEST: 'Thông tin chưa hợp lệ. Hãy kiểm tra rồi thử lại.',
    INVALID_AMOUNT: 'Số tiền chưa hợp lệ hoặc nằm ngoài giới hạn cho phép.',
    FUNDING_PAUSED: 'Chuyển tiền vào AI API đang tạm dừng. Vui lòng thử lại sau.',
    SHOP_WALLET_ACTIVE: 'AI API đang dùng trực tiếp số dư ví Shop; không cần chuyển tiền sang số dư riêng.',
    ACTIVE_PLAN_EXISTS: 'Bạn đang có gói chu kỳ hoạt động. Hãy đợi hết hạn hoặc hoàn gói chưa dùng trước khi đăng ký gói mới.',
    PLAN_NOT_REFUNDABLE: 'Gói này không còn ở trạng thái đủ điều kiện hoàn tiền.',
    REFUND_WINDOW_EXPIRED: 'Đã quá thời hạn hoàn tiền 24 giờ kể từ lúc đăng ký gói.',
    PLAN_ALREADY_USED: 'Gói đã phát sinh lượt sử dụng nên không thể hoàn tiền.',
    NOT_FOUND: 'Không tìm thấy gói hoặc thông tin tương ứng.',
    OPERATION_CONFLICT: 'Tham chiếu thao tác không khớp. Vui lòng liên hệ hỗ trợ để đối soát.',
    SERVICE_UNAVAILABLE: 'Dịch vụ AI API tạm thời chưa khả dụng. Vui lòng thử lại.',
    STORAGE_UNAVAILABLE: 'Trình duyệt chưa lưu được mã khôi phục. Hãy bật lưu trữ trước khi thao tác.',
    NETWORK: 'Chưa xác nhận được kết quả. Giữ nguyên tham chiếu và kiểm tra lại thao tác.',
    STALE: ''
  };
  const safeError = error => errors[error?.code] ?? 'Chưa thực hiện được thao tác. Vui lòng thử lại hoặc liên hệ ShopDonk.';
  const fail = code => Object.assign(new Error(code), {code});
  const time = value => {
    if (typeof value !== 'string' || !Number.isFinite(Date.parse(value))) return 'Chưa xác nhận';
    return new Date(value).toLocaleString('vi-VN');
  };
  const formatDurationShort = seconds => {
    if (!Number.isFinite(seconds) || seconds <= 0) return 'Sắp làm mới';
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hrs > 0) return `${hrs} giờ ${mins} phút`;
    return `${Math.max(1, mins)} phút`;
  };
  const labels = {ACTIVE: 'Đang hoạt động', SUSPENDED: 'Tạm dừng', REVOKED: 'Đã thu hồi', EXPIRED: 'Đã hết hạn', REFUNDED: 'Đã hoàn tiền',
    SETTLED: 'Đã quyết toán', RELEASED: 'Đã giải phóng giữ chỗ', RESERVED: 'Đang giữ chỗ', RECONCILIATION_REQUIRED: 'Chờ đối soát',
    DEBIT_COMMITTED: 'Đã trừ ví · đang xử lý', CREDIT_PENDING: 'Chờ cộng API · chưa khả dụng', CREDIT_CONFIRMED: 'Đã cộng vào API'};

  function createClient({fetcher = (...args) => fetch(...args), storage = window.localStorage,
    uuid = () => crypto.randomUUID(), onChange = () => {}} = {}) {
    const state = {epoch: 0, account: null, csrf: '', session: null, balance: null, balanceObserved: null,
      models: null, keys: null, usage: null, plans: null, keysCursor: null, usageCursor: null, journal: {operations: [], transfers: []},
      transferStates: [], quote: null, busy: false};
    let sessionSequence = 0;
    const storageKey = account => `shopdonk-ai-api-recovery-v1:${account}`;
    function reset() {
      sessionSequence++; state.epoch++; state.account = null; state.csrf = ''; state.session = null;
      state.balance = null; state.balanceObserved = null; state.models = null; state.keys = null; state.usage = null; state.plans = null;
      state.keysCursor = null; state.usageCursor = null; state.quote = null; state.busy = false;
      state.journal = {operations: [], transfers: []}; state.transferStates = []; onChange();
    }
    function save(journal) {
      try { storage.setItem(storageKey(state.account), JSON.stringify(journal)); }
      catch (_) { throw fail('STORAGE_UNAVAILABLE'); }
      state.journal = journal; onChange();
    }
    async function request(route, body, epoch = state.epoch) {
      const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 12000);
      try {
        const response = await fetcher(PREFIX + route, {method: body ? 'POST' : 'GET', credentials: 'same-origin', cache: 'no-store',
          headers: body ? {'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf} : {},
          ...(body ? {body: JSON.stringify(body)} : {}), signal: controller.signal});
        const envelope = await response.json();
        if (epoch !== state.epoch) throw fail('STALE');
        if (response.status === 401) { reset(); throw fail('AUTH_REQUIRED'); }
        if (!response.ok || envelope.ok !== true) {
          const error = fail(envelope.error?.code || 'SERVICE_UNAVAILABLE');
          error.definitive = response.status >= 400 && response.status < 500;
          if (envelope.data?.observed_at) state.balanceObserved = envelope.data.observed_at;
          throw error;
        }
        return {data: envelope.data, observed: envelope.observed_at};
      } catch (error) {
        if (error.code) throw error;
        throw fail(epoch !== state.epoch ? 'STALE' : 'NETWORK');
      } finally { clearTimeout(timer); }
    }
    async function connect() {
      const sequence = ++sessionSequence;
      const result = await request('/session');
      if (sequence !== sessionSequence) throw fail('STALE');
      const session = result.data;
      if (typeof session.account_ref !== 'string' || !session.csrf_token || session.currency !== 'VND') throw fail('SERVICE_UNAVAILABLE');
      if (state.account !== session.account_ref) {
        reset(); state.account = session.account_ref;
        try {
          const stored = JSON.parse(storage.getItem(storageKey(state.account)) || 'null');
          if (stored && Array.isArray(stored.operations) && Array.isArray(stored.transfers)
              && stored.operations.every(op => reference(op.id) && /^\/(keys\/(create|aik_[A-Za-z0-9_-]+\/(reveal|update|revoke|rotate))|transfers\/commit|plans\/(subscribe|refund))$/.test(op.route)
                && op.body?.client_reference === op.id) && stored.transfers.every(reference)) state.journal = stored;
        } catch (_) { /* A read failure cannot invent a transaction or authorize a write. */ }
      }
      state.session = session; state.csrf = session.csrf_token; onChange();
      return session;
    }
    async function refresh() {
      if (!state.account) return;
      const epoch = state.epoch;
      const results = await Promise.allSettled([
        request('/balance', undefined, epoch), request('/models', undefined, epoch),
        request('/keys?page_size=25', undefined, epoch), request('/usage?page_size=25', undefined, epoch),
        request('/plans', undefined, epoch)]);
      if (epoch !== state.epoch) throw fail('STALE');
      const [balance, models, keys, usage, plans] = results;
      state.balance = balance.status === 'fulfilled' && balance.value.data.availability === 'available' ? balance.value.data : null;
      if (balance.status === 'fulfilled') state.balanceObserved = balance.value.data.observed_at || balance.value.observed;
      state.models = models.status === 'fulfilled' ? models.value.data.items : null;
      state.keys = keys.status === 'fulfilled' ? keys.value.data.items : null;
      state.keysCursor = keys.status === 'fulfilled' ? keys.value.data.next_cursor : null;
      state.usage = usage.status === 'fulfilled' ? usage.value.data.items : null;
      state.usageCursor = usage.status === 'fulfilled' ? usage.value.data.next_cursor : null;
      state.plans = plans.status === 'fulfilled' && Array.isArray(plans.value.data?.plans) ? plans.value.data : null;
      await recoverTransfers(epoch); onChange();
    }
    async function more(kind) {
      if (!['keys', 'usage'].includes(kind) || !state[`${kind}Cursor`]) return;
      const result = await request(`/${kind}?page_size=25&cursor=${encodeURIComponent(state[`${kind}Cursor`])}`);
      state[kind] = [...(state[kind] || []), ...result.data.items]; state[`${kind}Cursor`] = result.data.next_cursor; onChange();
    }
    async function recoverTransfers(epoch = state.epoch) {
      const results = await Promise.allSettled(state.journal.transfers.map(ref => request(`/transfers/${encodeURIComponent(ref)}`, undefined, epoch)));
      if (epoch !== state.epoch) throw fail('STALE');
      state.transferStates = results.map((result, index) => result.status === 'fulfilled'
        ? result.value.data : {transfer_ref: state.journal.transfers[index], state: 'UNKNOWN'}); onChange();
    }
    async function execute(operation) {
      if (state.busy) throw fail('VALIDATION_ERROR');
      state.busy = true; const epoch = state.epoch; onChange();
      try {
        if (operation.route === '/transfers/commit' && shopWalletMode(state.session)) {
          const error = fail('SHOP_WALLET_ACTIVE'); error.definitive = true; throw error;
        }
        const result = await request(operation.route, operation.body, epoch);
        if (epoch !== state.epoch) throw fail('STALE');
        const transfers = [...state.journal.transfers];
        if (operation.route === '/transfers/commit') {
          if (!reference(result.data.transfer_ref)) throw fail('NETWORK');
          if (!transfers.includes(result.data.transfer_ref)) transfers.push(result.data.transfer_ref);
        }
        save({operations: state.journal.operations.filter(op => op.id !== operation.id), transfers});
        return result.data;
      } catch (error) {
        // The facade guarantees these explicit refusals have no side effects.
        const refused = ['BAD_REQUEST', 'LIMIT_INVALID', 'INVALID_AMOUNT', 'QUOTE_EXPIRED', 'INSUFFICIENT_FUNDS',
          'VERSION_CONFLICT', 'UNPRICED_MODEL', 'INVALID_REFERENCE', 'KEY_REVOKED', 'KEY_EXPIRED', 'SHOP_WALLET_ACTIVE',
          'ACTIVE_PLAN_EXISTS', 'PLAN_NOT_REFUNDABLE', 'REFUND_WINDOW_EXPIRED', 'PLAN_ALREADY_USED', 'NOT_FOUND'];
        if (epoch === state.epoch && error.definitive && refused.includes(error.code)) {
          save({...state.journal, operations: state.journal.operations.filter(op => op.id !== operation.id)});
        }
        throw error;
      } finally { if (epoch === state.epoch) { state.busy = false; onChange(); } }
    }
    async function mutate(route, body) {
      if (!state.account || !state.csrf || state.busy || state.journal.operations.length) throw fail('VALIDATION_ERROR');
      if (route === '/transfers/commit' && shopWalletMode(state.session)) throw fail('SHOP_WALLET_ACTIVE');
      const id = uuid(), operation = {id, route, body: {...body, client_reference: id}};
      save({...state.journal, operations: [...state.journal.operations, operation]});
      return execute(operation);
    }
    async function retry(id) {
      const operation = state.journal.operations.find(op => op.id === id);
      if (!operation) throw fail('VALIDATION_ERROR');
      return execute(operation);
    }
    async function quote(amount) {
      state.quote = null; onChange();
      if (shopWalletMode(state.session)) throw fail('SHOP_WALLET_ACTIVE');
      if (!moneyInRange(amount, state.session?.funding_policy?.minimum_vnd, state.session?.funding_policy?.maximum_vnd)
          || !amount.endsWith('.00') || state.journal.operations.length) throw fail('VALIDATION_ERROR');
      const {data} = await request('/transfers/quote', {amount_vnd: amount});
      if (!decimal(data.wallet_debit) || data.wallet_debit !== data.api_credit || data.currency !== 'VND') throw fail('SERVICE_UNAVAILABLE');
      state.quote = data; onChange(); return data;
    }
    async function commit() {
      if (shopWalletMode(state.session)) throw fail('SHOP_WALLET_ACTIVE');
      if (!state.quote || Date.parse(state.quote.expires_at) <= Date.now()) throw fail('QUOTE_EXPIRED');
      const data = await mutate('/transfers/commit', {quote_ref: state.quote.quote_ref});
      state.quote = null; await refresh(); return data;
    }
    async function subscribePlan(planId) {
      if (typeof planId !== 'string' || !planId.trim()) throw fail('VALIDATION_ERROR');
      const data = await mutate('/plans/subscribe', {plan_id: planId.trim()});
      await refresh();
      return data;
    }
    async function refundPlan(subId) {
      if (typeof subId !== 'string' || !subId.trim()) throw fail('VALIDATION_ERROR');
      const data = await mutate('/plans/refund', {sub_id: subId.trim()});
      await refresh();
      return data;
    }
    return {state, connect, reset, refresh, more, quote, commit, subscribePlan, refundPlan, mutate, retry, recoverTransfers};
  }

  function mount(root) {
    const $ = id => document.getElementById(id);
    const text = (id, value) => { $(id).textContent = value; };
    const node = (tag, value, className) => { const el = document.createElement(tag); if (value != null) el.textContent = value; if (className) el.className = className; return el; };
    const button = (title, action, disabled = false) => {
      const el = node('button', title, 'api-btn api-btn--quiet'); el.type = 'button'; el.disabled = disabled;
      el.addEventListener('click', () => run(action)); return el;
    };
    let secretTimer = null, revealed = '', editorRef = null, pendingPlanAction = null, quoteSequence = 0, loading = false, loadQueued = false, renderedAccount = null;
    let introPlayed = false, introMedia = null;
    let poolView = 'overview', usageLoading = false;
    const poolViews = ['overview', 'keys', 'models', 'usage', 'connect'];
    const poolButtons = [...document.querySelectorAll('[data-pool-view]')];
    const poolPanels = [...document.querySelectorAll('[data-pool-panel]')];
    function renderPoolNavigation() {
      for (const panel of poolPanels) {
        const active = panel.dataset.poolPanel === poolView && poolViews.includes(poolView);
        panel.hidden = !active;
        panel.setAttribute('aria-hidden', String(!active));
      }
      for (const item of poolButtons) {
        const enabledView = poolViews.includes(item.dataset.poolView);
        const active = enabledView && item.dataset.poolView === poolView;
        item.hidden = !enabledView;
        item.setAttribute('aria-pressed', String(active));
        item.setAttribute('aria-current', active ? 'page' : 'false');
        item.disabled = !state.account || !enabledView;
      }
    }
    function selectPoolView(view) {
      if (!poolViews.includes(view) || !state.account || $('api-tab-keys')?.disabled) return;
      if (view !== poolView) clearSecret();
      window.ApiDashboard?.selectTab('keys', false, false);
      poolView = view;
      renderPoolNavigation();
    }
    function cleanupIntro() {
      introMedia?.revert?.();
      introMedia = null;
    }
    function playIntro() {
      const gsap = window.gsap;
      const scope = root.closest?.('.api-main') || document;
      if (introPlayed || !gsap?.matchMedia || !scope?.querySelector) return;
      if (root.hidden) return;
      const hero = scope.querySelector('.pool-hero');
      const metrics = root.querySelectorAll?.('.new-api-metrics > article') || [];
      if (!hero && !metrics.length) return;
      introPlayed = true;
      cleanupIntro();
      introMedia = gsap.matchMedia();
      introMedia.add('(prefers-reduced-motion: no-preference)', () => {
        const copy = hero?.querySelector('.pool-hero__copy');
        const action = hero?.querySelector('.pool-hero__action');
        const meta = hero?.querySelectorAll('.pool-hero__meta span') || [];
        const timeline = gsap.timeline({defaults: {duration: 0.55, ease: 'power3.out'}});
        // Keep the workspace readable while motion is queued or throttled.
        if (hero) timeline.from(hero, {y: 20});
        if (copy) timeline.from(copy, {y: 12}, '<0.08');
        if (action) timeline.from(action, {x: 18}, '<0.08');
        if (meta.length) timeline.from(meta, {y: 8, stagger: 0.07}, '<0.08');
        if (metrics.length) timeline.from(metrics, {y: 14, stagger: 0.08}, '<0.06');
        return () => timeline.kill();
      }, scope);
    }
    function clearSecret() {
      clearTimeout(secretTimer); secretTimer = null; revealed = ''; text('new-api-secret', '');
      $('new-api-secret-dialog').close?.();
    }
    function reveal(credential) {
      clearSecret(); if (typeof credential !== 'string' || !credential) return;
      revealed = credential; text('new-api-secret', credential); $('new-api-secret-dialog').showModal();
      secretTimer = setTimeout(clearSecret, 30000);
    }
    const client = createClient({onChange: render});
    const {state} = client;
    function reset() { quoteSequence++; clearSecret(); $('new-api-key-dialog').close?.(); $('new-api-key-form').reset(); client.reset(); }
    function message(value) { text('new-api-status', value); }
    async function run(action) {
      try { return await action(); } catch (error) { if (error.code !== 'STALE') message(safeError(error)); }
    }
    function table(id, rows, empty, columns) {
      const target = $(id); target.replaceChildren();
      if (!rows?.length) { const row = node('tr'), cell = node('td', rows ? empty : 'Chưa tải được dữ liệu. Hãy làm mới.'); cell.colSpan = columns; row.append(cell); target.append(row); return; }
      rows.forEach(values => { const row = node('tr'); values.forEach(value => row.append(node('td', value))); target.append(row); });
    }
    function renderModelsTable(models) {
      const target = $('new-api-models'); target.replaceChildren();
      const filtered = filterModels(models, {
        query: $('new-api-model-search')?.value || '',
        family: $('new-api-family-filter')?.value || 'ALL',
        protocol: $('new-api-protocol-filter')?.value || 'ALL'
      });
      if ($('new-api-model-count-label')) text('new-api-model-count-label', Array.isArray(models)
        ? `${filtered.length} / ${models.length} model` : 'Chưa tải được danh sách model');
      if (!models?.length) {
        const row = node('tr'), cell = node('td', models ? 'Chưa có model khả dụng.' : 'Chưa tải được dữ liệu. Hãy làm mới.');
        cell.colSpan = 4; row.append(cell); target.append(row); return;
      }
      if (!filtered.length) {
        const row = node('tr'), cell = node('td', 'Không có model khớp bộ lọc. Thử tên khác hoặc chọn tất cả.');
        cell.colSpan = 4; row.append(cell); target.append(row); return;
      }
      const groups = new Map();
      filtered.forEach(model => {
        const fam = modelFamily(model);
        if (!groups.has(fam)) groups.set(fam, []);
        groups.get(fam).push(model);
      });
      const appendGroup = (fam, list) => {
        if (!list?.length) return;
        const sorted = [...list].sort((a, b) => (a.model_id || '').localeCompare(b.model_id || ''));
        const headerRow = node('tr', null, 'new-api-group-row');
        const headerCell = node('td', `${fam} (${sorted.length})`);
        headerCell.colSpan = 4;
        headerRow.append(headerCell);
        target.append(headerRow);
        sorted.forEach(model => {
          const row = node('tr');
          const protocolCell = node('td');
          const protocolNames = {
            chat_completions: 'Chat', responses: 'Responses', messages: 'Messages',
            images_generations: 'Images', images_edits: 'Images edit', videos: 'Videos',
            embeddings: 'Embeddings', audio_speech: 'TTS', audio_voices: 'Voice Clone', audio_transcriptions: 'STT'
          };
          for (const protocol of model.protocols || []) {
            const badge = node('span', protocolNames[protocol] || protocol, 'new-api-protocol');
            badge.title = protocol; protocolCell.append(badge);
          }
          const priceCell = node('td');
          const priceText = singleModelPrice(model);
          if (videoModel(model) || priceText.includes('\n')) {
            for (const line of priceText.split('\n')) priceCell.append(node('div', line));
          } else priceCell.append(node('strong', priceText));
          row.append(
            node('td', model.model_id),
            protocolCell,
            priceCell,
            node('td', modelInfo(model))
          );
          target.append(row);
        });
      };
      FAMILY_ORDER.forEach(fam => appendGroup(fam, groups.get(fam)));
      groups.forEach((list, fam) => {
        if (!FAMILY_ORDER.includes(fam)) appendGroup(fam, list);
      });
    }
    function openPlanDialog(action) {
      pendingPlanAction = action;
      const dialog = $('new-api-plan-dialog');
      if (!dialog) return;
      if (action.kind === 'subscribe') {
        text('new-api-plan-dialog-title', `Đăng ký gói ${action.plan.name}`);
        text('new-api-plan-dialog-body', `Trừ ${formatVnd(action.plan.price_vnd)} từ Ví Shop để kích hoạt gói ${action.plan.name} (30 ngày, hạn mức ${formatVnd(action.plan.window_quota_vnd)} mỗi ${count(action.plan.window_hours)} giờ). Dùng vượt chu kỳ tự động trừ Ví Shop. Hoàn 100% trong 24 giờ nếu chưa phát sinh lượt dùng.`);
        text('new-api-plan-dialog-confirm', 'Xác nhận đăng ký');
      } else {
        text('new-api-plan-dialog-title', `Hoàn tiền 100% gói ${action.sub.plan_name}`);
        text('new-api-plan-dialog-body', `Hủy gói ${action.sub.plan_name} (chưa phát sinh lượt sử dụng) và hoàn nguyên ${formatVnd(action.sub.price_vnd)} về Ví Shop ngay lập tức.`);
        text('new-api-plan-dialog-confirm', 'Xác nhận hoàn tiền');
      }
      dialog.showModal();
    }
    function renderPlans(blocked) {
      const data = state.plans;
      const active = data?.active_subscription || null;
      const summaryBanner = $('new-api-plan-summary');
      if (summaryBanner) {
        const hasPlans = Boolean(active) || Boolean(data?.plans?.length);
        summaryBanner.hidden = !hasPlans;
        if (active) {
          text('new-api-plan-summary-title', `Đang dùng gói ${active.plan_name} · Còn ${formatVnd(active.window_remaining_vnd)} / ${formatVnd(active.window_quota_vnd)} chu kỳ ${count(active.window_hours)} giờ`);
          text('new-api-plan-summary-copy', `Hồi hạn mức sau ${formatDurationShort(active.seconds_until_reset)} (${time(active.window_reset_at)}) · Hết hạn gói: ${time(active.expires_at)}.`);
          if ($('new-api-open-plans')) text('new-api-open-plans', 'Quản lý gói chu kỳ ↗');
        } else {
          text('new-api-plan-summary-title', 'Trả theo lượt từ Ví Shop (chưa kích hoạt gói chu kỳ)');
          text('new-api-plan-summary-copy', 'Đăng ký Gói chu kỳ 30 ngày (từ 190.000 VND, hồi hạn mức mỗi 2 giờ / 5 giờ). Dùng vượt chu kỳ tự chuyển sang Ví Shop.');
          if ($('new-api-open-plans')) text('new-api-open-plans', 'Xem gói chu kỳ ↗');
        }
      }
      const activeBox = $('new-api-plan-active');
      if (activeBox) {
        activeBox.replaceChildren();
        activeBox.hidden = !active;
        if (active) {
          const top = node('div', null, 'new-api-plan-active__top');
          top.append(
            node('h4', `Gói đang hoạt động: ${active.plan_name}`),
            node('span', labels[active.status] || 'Đang hoạt động', 'new-api-plan-badge')
          );
          const pct = Math.max(0, Math.min(100, Number(active.window_percent_used) || 0));
          const meter = node('div', null, 'new-api-plan-meter');
          const bar = node('div', null, 'new-api-plan-meter__bar');
          bar.setAttribute('style', `width:${pct}%`);
          meter.append(bar);
          const stats = node('div', null, 'new-api-plan-stats');
          const statItems = [
            ['Hạn mức còn lại chu kỳ này', `${formatVnd(active.window_remaining_vnd)} / ${formatVnd(active.window_quota_vnd)}`],
            ['Hồi chu kỳ tiếp theo', `${formatDurationShort(active.seconds_until_reset)} (${time(active.window_reset_at)})`],
            ['Tổng đã dùng từ gói', formatVnd(active.total_used_vnd)],
            ['Hết hạn gói (30 ngày)', time(active.expires_at)]
          ];
          for (const [label, val] of statItems) {
            const box = node('div', null, 'new-api-plan-stat');
            box.append(node('span', label), node('strong', val));
            stats.append(box);
          }
          const actions = node('div', null, 'new-api-actions');
          if (active.can_refund_24h) {
            actions.append(button(`Hoàn 100% (${formatVnd(active.price_vnd)})`, () => openPlanDialog({kind: 'refund', sub: active}), blocked));
            actions.append(node('small', `Đủ điều kiện hoàn trước ${time(active.refund_deadline_at)} khi chưa phát sinh request.`));
          } else {
            actions.append(node('small', 'Chính sách hoàn 24h áp dụng khi gói chưa phát sinh lượt dùng và còn trong 24 giờ đầu.'));
          }
          activeBox.append(top, meter, stats, actions);
        }
      }
      const grid = $('new-api-plans-grid');
      if (grid) {
        grid.replaceChildren();
        if (!data?.plans?.length) {
          grid.append(node('p', 'Gói chu kỳ đang sẵn sàng khi bật chế độ Ví Shop. Hãy làm mới nếu chưa thấy danh sách gói.'));
        } else {
          data.plans.forEach(plan => {
            const isCurrent = active?.plan_id === plan.plan_id;
            const featured = Boolean(plan.badge) || isCurrent;
            const card = node('article', null, `new-api-plan-card${featured ? ' new-api-plan-card--featured' : ''}`);
            const head = node('div', null, 'new-api-plan-card__head');
            head.append(node('h4', plan.name));
            if (isCurrent) head.append(node('span', 'Đang dùng', 'new-api-plan-badge'));
            else if (plan.badge) head.append(node('span', plan.badge, 'new-api-plan-badge'));
            const price = node('div', null, 'new-api-plan-price');
            price.append(node('strong', formatVnd(plan.price_vnd)), node('small', ` / ${count(plan.duration_days)} ngày`));
            const perks = node('ul', null, 'new-api-plan-perks');
            perks.append(
              node('li', `Hạn mức ${formatVnd(plan.window_quota_vnd)} tự hồi mỗi ${count(plan.window_hours)} giờ`),
              node('li', 'Dùng vượt chu kỳ tự chuyển sang Ví Shop'),
              node('li', `Hoàn 100% trong ${count(plan.refund_window_hours || 24)} giờ nếu chưa dùng`)
            );
            const ctaLabel = isCurrent ? 'Đang hoạt động' : active ? 'Đã có gói đang hoạt động' : 'Đăng ký từ Ví Shop';
            const cta = node('button', ctaLabel, `api-btn ${isCurrent || active ? 'api-btn--quiet' : 'api-btn--primary'}`);
            cta.type = 'button';
            cta.disabled = blocked || Boolean(active);
            cta.addEventListener('click', () => openPlanDialog({kind: 'subscribe', plan}));
            card.append(head, price, node('p', plan.description || ''), perks, cta);
            grid.append(card);
          });
        }
      }
      if ($('new-api-plan-history')) {
        table('new-api-plan-history', data?.history?.map(item => [
          item.plan_name,
          labels[item.status] || item.status,
          formatVnd(item.price_vnd),
          time(item.started_at),
          item.refunded_at ? `Hoàn lúc ${time(item.refunded_at)}` : time(item.expires_at)
        ]), 'Chưa có lịch sử đăng ký gói chu kỳ.', 5);
      }
    }
    function render() {
      if (!root) return;
      if (renderedAccount !== state.account) {
        renderedAccount = state.account; clearSecret(); $('new-api-key-dialog').close?.(); $('new-api-revoke-dialog').close?.();
        $('new-api-key-form').reset(); $('new-api-amount').value = ''; editorRef = null;
        introPlayed = false; cleanupIntro();
        poolView = 'overview';
        if ($('new-api-model-search')) $('new-api-model-search').value = '';
        for (const id of ['new-api-family-filter', 'new-api-protocol-filter']) if ($(id)) $(id).value = 'ALL';
      }
      renderPoolNavigation();
      root.hidden = !state.account;
      if (state.account) playIntro();
      const shared = shopWalletMode(state.session);
      text('new-api-available-label', shared ? 'Số dư ví Shop' : 'Credit còn lại (VND)');
      const debt = signedDecimal(state.balance?.available) && state.balance.available.startsWith('-');
      text('new-api-available-note', debt ? 'Số dư API đang âm. Nạp ví Shop để trả phần còn thiếu và tiếp tục gọi API.' : shared ? 'Dùng trực tiếp để gọi API; phí API được trừ theo sử dụng.' : 'Số dư khả dụng để gọi API');
      text('new-api-reserved-label', shared ? 'Đang giữ chỗ trong ví Shop (VND)' : 'Đang giữ chỗ (VND)');
      text('new-api-reserved-note', shared ? 'Khoản tạm giữ cho yêu cầu đang xử lý, chưa thể dùng lại.' : 'Tiền dành cho yêu cầu đang xử lý');
      text('new-api-wallet-action-title', shared ? 'Dùng trực tiếp số dư ví Shop' : 'Chuyển từ ví Shop sang số dư AI API');
      text('new-api-wallet-action-copy', shared ? 'Dùng trực tiếp số dư ví Shop; phí API được trừ theo sử dụng. Nạp thêm vào ví khi cần.' : 'Ví Shop vẫn dùng để mua hàng và các dịch vụ hiện có. AI API có số dư riêng; chỉ số tiền bạn xác nhận mới được chuyển, không tự động chuyển toàn bộ ví. Tiền đã chuyển dành riêng cho AI API.');
      text('new-api-topup-wallet', shared ? 'Nạp thêm vào ví Shop (VietQR)' : 'Nạp ví Shop (VietQR)');
      for (const [field, name] of [['available', 'available'], ['reserved', 'reserved'], ['charged', 'charged'], ['credited', 'total_credited']]) {
        text(`new-api-${field}`, formatVnd(state.balance?.[name]));
      }
      if ($('new-api-model-count')) text('new-api-model-count', Array.isArray(state.models) ? String(state.models.length) : '—');
      if ($('new-api-key-count')) text('new-api-key-count', Array.isArray(state.keys)
        ? String(state.keys.filter(key => key.status === 'ACTIVE').length) : '—');
      text('new-api-observed', `Ghi nhận: ${time(state.balanceObserved)}${state.balance ? '' : ' · Số dư hiện tại chưa xác nhận'}`);
      const blocked = !state.session || state.busy || Boolean(state.journal.operations.length);
      $('new-api-create').disabled = blocked || !Array.isArray(state.models) || !Array.isArray(state.keys);
      $('new-api-funding-form').hidden = shared;
      $('new-api-quote-button').disabled = blocked || shared;
      $('new-api-amount').disabled = state.busy || Boolean(state.journal.operations.length) || shared;
      if (state.session?.funding_policy) {
        $('new-api-amount').min = state.session.funding_policy.minimum_vnd.split('.')[0];
        $('new-api-amount').max = state.session.funding_policy.maximum_vnd.split('.')[0];
      }
      $('new-api-commit').hidden = shared;
      $('new-api-commit').disabled = shared || blocked || !state.quote;
      text('new-api-quote', shared ? 'Không cần chuyển tiền: phí API được trừ trực tiếp theo sử dụng từ ví Shop.' : state.quote ? `Ví bị trừ: ${formatVnd(state.quote.wallet_debit)} → API nhận: ${formatVnd(state.quote.api_credit)}. Hết hạn: ${time(state.quote.expires_at)}.` : 'Xem báo giá trước khi chuyển tiền từ ví.');
      const recovery = $('new-api-recovery'); recovery.replaceChildren();
      state.journal.operations.forEach(op => {
        const row = node('div', null, 'new-api-recovery-row');
        row.append(node('p', `Thao tác chưa xác nhận · ${op.id}. Giữ nguyên tham chiếu khi thử lại.`), button('Kiểm tra lại thao tác', async () => {
          const data = await client.retry(op.id);
          if (op.route.endsWith('/reveal')) reveal(data.credential);
          await client.refresh();
          if (op.route.endsWith('/rotate')) {
            const revealedKey = await client.mutate(op.route.replace(/\/rotate$/, '/reveal'), {});
            reveal(revealedKey.credential);
          }
          message('Đã kiểm tra kết quả thao tác.');
        }, state.busy)); recovery.append(row);
      });
      state.transferStates.forEach(transfer => {
        recovery.append(node('p', `${labels[transfer.state] || 'Chưa xác nhận giao dịch'} · ${transfer.transfer_ref}${transfer.api_credit ? ` · ${formatVnd(transfer.api_credit)}` : ''} · ${time(transfer.updated_at)}`));
      });
      $('new-api-recover').hidden = !state.journal.transfers.length;
      const keys = $('new-api-keys'); keys.replaceChildren();
      const hasKey = Boolean(state.keys?.some(key => ['ACTIVE', 'SUSPENDED'].includes(key.status)));
      $('new-api-create').hidden = hasKey;
      const heroKey = $('new-api-hero-key');
      const activeKey = state.keys?.find(key => ['ACTIVE', 'SUSPENDED'].includes(key.status));
      if (heroKey) {
        heroKey.hidden = !activeKey;
        if (activeKey) {
          text('new-api-hero-key-status', labels[activeKey.status] || 'Đang hoạt động');
          text('new-api-hero-key-name', activeKey.name || 'Key AI API cố định');
          text('new-api-hero-key-mask', activeKey.masked || '••••••••');
          $('new-api-hero-key-view').disabled = blocked || activeKey.status === 'REVOKED';
        }
      }
      if (!hasKey) keys.append(node('p', state.keys ? 'Chưa có key AI API. Bấm nút Tạo key để nhận key cố định sử dụng ngay.' : 'Chưa tải được danh sách key.'));
      state.keys?.forEach(key => {
        const card = node('article', null, 'new-api-key'); const title = node('h4', key.name || 'Key AI API cố định');
        const mask = node('code', key.masked, 'new-api-mask');
        card.append(title, node('p', labels[key.status] || 'Đang hoạt động'), mask,
          node('p', `Hạn mức: ${formatVnd(key.cap_vnd)} · Đã chi: ${formatVnd(key.used_vnd)}`),
          node('p', `Tốc độ: ${count(key.rpm)} yêu cầu/phút · Đồng thời: ${count(key.concurrency)} · Model được phép: ${(key.allowed_models || []).length}`));
        const actions = node('div', null, 'new-api-actions');
        actions.append(button('Xem key', async () => { const data = await client.mutate(`/keys/${encodeURIComponent(key.key_ref)}/reveal`, {}); reveal(data.credential); }, blocked || key.status === 'REVOKED'),
          button('Sao chép key', async () => {
            const data = await client.mutate(`/keys/${encodeURIComponent(key.key_ref)}/reveal`, {});
            if (data?.credential) {
              await navigator.clipboard.writeText(data.credential);
              message('Đã sao chép key.');
            }
          }, blocked || key.status === 'REVOKED'),
          button('Đổi key mới', () => openRevoke(key), blocked || key.status !== 'ACTIVE'));
        card.append(actions); keys.append(card);
      });
      renderModelsTable(state.models);
      renderPlans(blocked);
      table('new-api-usage', state.usage?.map(item => [
        time(item.occurred_at),
        item.model_id,
        labels[item.status] || 'Chưa xác nhận',
        ['SETTLED', 'RELEASED'].includes(item.status) ? formatVnd(item.charged) : `Chưa quyết toán · ${formatVnd(item.charged)}`,
        usageUnits(item)
      ]), 'Chưa có yêu cầu được ghi nhận.', 5);
      $('new-api-more-keys').hidden = !state.keysCursor;
      $('new-api-more-usage').hidden = !state.usageCursor;
      $('new-api-more-usage').disabled = usageLoading;
    }
    function openEditor(key = null) {
      editorRef = key; const policy = state.session?.key_policy;
      if (!policy) return;
      $('new-api-key-form').reset(); text('new-api-key-title', key ? 'Sửa API key' : 'Tạo API key cố định');
      $('new-api-name').maxLength = policy.max_name_length; $('new-api-name').value = key?.name || 'Key AI API cố định';
      const cap = $('new-api-cap'); cap.min = policy.cap_min_vnd; cap.max = policy.cap_max_vnd; cap.value = key?.cap_vnd || policy.cap_max_vnd;
      for (const name of ['rpm', 'concurrency']) {
        const input = $(`new-api-${name}`);
        if (input) {
          input.min = policy[`${name}_min`];
          input.max = policy[`${name}_max`];
          input.value = key?.[name] || policy[`${name}_max`];
        }
      }
      if ($('new-api-expiry')) {
        $('new-api-expiry').value = key?.expires_at ? new Date(Date.parse(key.expires_at) - new Date(key.expires_at).getTimezoneOffset() * 60000).toISOString().slice(0, 16) : '';
      }
      const options = $('new-api-model-options');
      if (options) {
        options.replaceChildren();
        state.models?.forEach(model => {
          const label = node('label'), input = node('input'); input.type = 'checkbox'; input.name = 'allowed_model'; input.value = model.model_id;
          // Pool Accounts keys follow the Startup setup: every active native
          // model is granted, so replacing only the key remains sufficient.
          input.checked = true; input.disabled = true;
          label.append(input, node('span', model.model_id)); options.append(label);
        });
      }
      text('new-api-key-policy', shopWalletMode(state.session)
        ? 'Key AI API dùng trực tiếp số dư ví Shop. Mặc định: 120 yêu cầu/phút, 5 yêu cầu đồng thời; phí API được trừ theo sử dụng, quyền model, hạn mức và giới hạn tài khoản vẫn áp dụng.'
        : 'Key AI API dùng số dư API đã xác nhận. Mặc định: hạn mức 1.000.000 VND, 120 yêu cầu/phút, 5 yêu cầu đồng thời; áp dụng thêm giới hạn tài khoản và model.');
      text('new-api-key-billing-note', shopWalletMode(state.session) ? '✓ Dùng trực tiếp số dư ví Shop' : '✓ Chỉ dùng số dư AI API đã xác nhận (Không tự chuyển tiền từ ví Shop)');
      $('new-api-key-dialog').showModal();
    }
    function openRevoke(key) {
      editorRef = key; text('new-api-revoke-name', key.name || 'Key AI API cố định'); $('new-api-revoke-dialog').showModal();
    }
    async function load() {
      if (loading) { loadQueued = true; return; }
      loading = true;
      try {
        await client.connect();
        await client.refresh();
          message(state.balance ? (shopWalletMode(state.session) ? 'Đã cập nhật số dư ví Shop (VND).' : 'Đã cập nhật AI API (VND).') : 'Số dư AI API chưa xác nhận. Hãy thử làm mới.');
      }
      catch (error) {
        if (error.code !== 'AUTH_REQUIRED' && error.code !== 'STALE') {
          if ($('api-dashboard')?.dataset.state === 'ready') root.hidden = false;
          message(safeError(error));
        }
      } finally { loading = false; if (loadQueued) { loadQueued = false; run(load); } }
    }
    $('new-api-refresh').addEventListener('click', () => run(load));
    for (const item of poolButtons) {
      item.addEventListener('click', () => selectPoolView(item.dataset.poolView));
      item.addEventListener('keydown', event => {
        if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(event.key)) return;
        const enabled = poolButtons.filter(button => !button.disabled);
        const index = enabled.indexOf(item);
        if (index < 0) return;
        const direction = ['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : -1;
        const next = enabled[(index + direction + enabled.length) % enabled.length];
        event.preventDefault(); next.focus?.(); next.click?.();
      });
    }
    for (const [id, event] of [['new-api-model-search', 'input'], ['new-api-family-filter', 'change'], ['new-api-protocol-filter', 'change']]) {
      $(id)?.addEventListener(event, () => renderModelsTable(state.models));
    }
    $('new-api-create').addEventListener('click', () => openEditor());
    $('new-api-hero-key-view')?.addEventListener('click', () => run(async () => {
      const key = state.keys?.find(item => ['ACTIVE', 'SUSPENDED'].includes(item.status));
      if (!key) return;
      const data = await client.mutate(`/keys/${encodeURIComponent(key.key_ref)}/reveal`, {});
      reveal(data.credential);
    }));
    $('new-api-wallet')?.addEventListener('click', () => $('api-open-wallet')?.click());
    $('new-api-topup-wallet')?.addEventListener('click', () => $('api-open-wallet')?.click());
    $('new-api-key-close').addEventListener('click', () => $('new-api-key-dialog').close());
    $('new-api-secret-close').addEventListener('click', clearSecret);
    $('new-api-secret-dialog').addEventListener('close', clearSecret);
    $('new-api-secret-dialog').addEventListener('cancel', clearSecret);
    $('new-api-secret-copy').addEventListener('click', () => run(async () => {
      if (revealed) { await navigator.clipboard.writeText(revealed); message('Đã sao chép key.'); }
    }));
    $('new-api-revoke-cancel').addEventListener('click', () => $('new-api-revoke-dialog').close());
    $('new-api-revoke-confirm').addEventListener('click', () => run(async () => {
      const key = editorRef; $('new-api-revoke-dialog').close();
      await client.mutate(`/keys/${encodeURIComponent(key.key_ref)}/rotate`, {expected_version: key.version});
      await client.refresh();
      message('Đã đổi key; giữ nguyên quyền, hạn mức và chi phí đã sử dụng.');
      const revealedKey = await client.mutate(`/keys/${encodeURIComponent(key.key_ref)}/reveal`, {});
      reveal(revealedKey.credential);
    }));
    $('new-api-open-plans')?.addEventListener('click', () => selectPoolView('plans'));
    $('new-api-plan-dialog-cancel')?.addEventListener('click', () => { pendingPlanAction = null; $('new-api-plan-dialog')?.close(); });
    $('new-api-plan-dialog-confirm')?.addEventListener('click', () => run(async () => {
      const action = pendingPlanAction;
      pendingPlanAction = null;
      $('new-api-plan-dialog')?.close();
      if (!action) return;
      if (action.kind === 'subscribe') {
        await client.subscribePlan(action.plan.plan_id);
        message(`Đã kích hoạt gói ${action.plan.name} (30 ngày).`);
      } else if (action.kind === 'refund') {
        await client.refundPlan(action.sub.sub_id);
        message(`Đã hoàn tiền 100% gói ${action.sub.plan_name} về Ví Shop.`);
      }
    }));
    for (const copyBtn of document.querySelectorAll('[data-copy-cmd]')) {
      copyBtn.addEventListener('click', () => run(async () => {
        const cmd = copyBtn.dataset?.copyCmd || copyBtn.getAttribute?.('data-copy-cmd');
        if (cmd) { await navigator.clipboard.writeText(cmd); message('Đã sao chép lệnh cài nhanh.'); }
      }));
    }
    $('new-api-key-form').addEventListener('submit', event => { event.preventDefault(); run(async () => {
      const policy = state.session?.key_policy;
      let checkedBoxes = [...($('new-api-model-options')?.querySelectorAll('input:checked') || [])].map(input => input.value);
      const allowed = checkedBoxes.length ? checkedBoxes : (state.models?.map(m => m.model_id) || ['gpt-6.1-sol']);
      if (!allowed.length) throw fail('VALIDATION_ERROR');
      const expiry = $('new-api-expiry')?.value;
      const name = ($('new-api-name')?.value || 'Key AI API cố định').trim();
      const patch = {name, cap_vnd: '1000000.00', allowed_models: allowed,
        rpm: 120, concurrency: 5, expires_at: expiry ? new Date(expiry).toISOString() : null};
      const key = editorRef;
      await client.mutate(key ? `/keys/${encodeURIComponent(key.key_ref)}/update` : '/keys/create', key ? {expected_version: key.version, patch} : patch);
      $('new-api-key-dialog').close();
      $('new-api-key-form').reset(); await client.refresh(); message('Đã lưu API key. Bấm Xem key khi cần sử dụng.');
    }); });
    $('new-api-amount').addEventListener('input', () => { quoteSequence++; state.quote = null; render(); });
    $('new-api-funding-form').addEventListener('submit', event => { event.preventDefault(); run(async () => {
      const sequence = ++quoteSequence, value = $('new-api-amount').value;
      if (!/^[1-9]\d*$/.test(value)) throw fail('VALIDATION_ERROR');
      await client.quote(`${value}.00`); if (sequence !== quoteSequence) { state.quote = null; render(); }
    }); });
    $('new-api-commit').addEventListener('click', () => run(async () => { await client.commit(); message('Đã kiểm tra chuyển tiền. Chỉ số dư đã xác nhận mới dùng được.'); }));
    $('new-api-recover').addEventListener('click', () => run(async () => { await client.recoverTransfers(); await client.refresh(); }));
    $('new-api-more-keys').addEventListener('click', () => run(() => client.more('keys')));
    $('new-api-more-usage').addEventListener('click', () => run(async () => {
      if (usageLoading) return;
      usageLoading = true; $('new-api-more-usage').disabled = true;
      try { await client.more('usage'); }
      finally { usageLoading = false; $('new-api-more-usage').disabled = false; }
    }));
    document.addEventListener('visibilitychange', () => { if (document.hidden) clearSecret(); else run(load); });
    window.addEventListener('pagehide', () => { clearSecret(); cleanupIntro(); });
    root.addEventListener('toggle', () => { if (!root.open) clearSecret(); });
    $('api-logout')?.addEventListener('click', reset);
    for (const id of ['api-login-form', 'api-register-form']) $(id)?.addEventListener('submit', reset);
    const legacy = $('api-dashboard');
    if (legacy && typeof MutationObserver !== 'undefined') new MutationObserver(() => {
      if (['ready', 'error'].includes(legacy.dataset.state)) run(load);
      else if (['guest', 'loading'].includes(legacy.dataset.state)) reset();
    }).observe(legacy, {attributes: true, attributeFilter: ['data-state']});
    render(); run(load);
    return {client, clearSecret, selectPoolView};
  }
  window.NewApiDashboard = {formatVnd, moneyInRange, displayTokenPrice, singleModelPrice, safeError, createClient, mount, modelFamily, FAMILY_ORDER, filterModels};
  const root = document.getElementById('new-api-dashboard');
  if (root) mount(root);
})();
