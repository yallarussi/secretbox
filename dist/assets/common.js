/* SECRET BOX — shared client helpers */
(function () {
  const S = {
    ar: {
      brand: 'SECRET BOX',
      tagline: 'صندوق أسرارك',
      eyebrow: 'مجهول · بدون حساب',
      h1: 'صندوق أسرارك الخاص',
      lead: 'اعمل صندوق في ثانية، خد لينك، وابعتُه لأي حد. أي حد يفتحه يبعتلك رسالة مجهولة من غير ما يعمل حساب — وهو مش شايف مين بعت.',
      nameLabel: 'اسم الصندوق (اختياري)',
      namePlaceholder: 'مثال: صندوق أحمد',
      create: 'اعمل صندوقي',
      creating: 'ثانية…',
      ageNote: 'للمستخدمين ١٣ سنة أو أكبر. مفيش كشف هوية مقابل فلوس، ومفيش رسائل وهمية.',
      linkLabel: 'لينك صندوقك — ده اللي تبعته للناس:',
      copy: 'انسخ',
      copied: 'اتنسخ',
      openInbox: 'افتح صندوقي (المessages)',
      openInboxAr: 'افتح صندوقي',
      inboxWarn: '⚠️ لينك الصندوق ده هو المفتاح الوحيد للرسائل — احفظه، مش بنبعته لك على إيميل.',
      s1t: '١. اعمل صندوق', s1d: 'اسم اختياري، ولينك جاهز في ثانية.',
      s2t: '٢. ابعت اللينك', s2d: 'واتساب، تليجرام، أو أي مكان — بدون ما حد يعمل حساب.',
      s3t: '٣. اقرا الرسائل', s3d: 'تفتح صندوقك من أي متصفح باللينك الخاص، وتحذف أو تحجب اللي يزعجك.',
      rulesTitle: 'قواعد واضحة',
      r1: 'مفيش كشف هوية المرسل مقابل فلوس — ولا في المستقبل.',
      r2: 'مفيش رسالة واحدة وهمية بنبعتها لك. كل رسالة جاية من حد حقيقي.',
      r3: 'صاحب الصندوق مش بيشوف مين بعت. إحنا بنحتفظ بـ hash من الـ IP ومعرّف المتصفح لمكافحة الإساءة ٣٠ يوم — يعني مش مجهول تمامًا قدامنا.',
      r4: 'إبلاغ وحجب متاحين لصاحب الصندوق من أول يوم، وبوابة عمر ١٣+.',
      sendTitle: 'ابعت رسالة مجهولة',
      sendSub: 'مش هيشوف مين انت. اكتب اللي في دماغك.',
      msgPlaceholder: 'اكتب رسالتك هنا…',
      send: 'ابعت مجهول',
      sending: 'بيبعت…',
      catLabel: 'نوع الرسالة',
      privacyNote: 'صاحب الصندوق مش بيشوف اسمك ولا رقمك. إحنا بنحتفظ بـ hash من الـ IP ومعرّف المتصفح ٣٠ يوم للإساءة والقانون بس.',
      sentTitle: 'اتبعتت',
      sentSub: 'وصلت لصاحب الصندوق من غير ما يعرف مين انت.',
      sendAnother: 'ابعت رسالة كمان',
      makeYours: 'اعمل صندوقك انت كمان',
      cats: { confession: 'اعتراف', crush: 'إعجاب', question: 'سؤال', advice: 'نصيحة', opinion: 'رأي', joke: 'مزحة', random: 'عشوائي' },
      inboxTitle: 'صندوقك',
      yourLink: 'لينك الصندوق',
      noMessages: 'لسه مفيش رسائل',
      emptyHint: 'ابعت اللينك لحد واول رسالة هتظهر هنا.',
      delete: 'حذف',
      report: 'إبلاغ',
      block: 'حجب المرسل',
      reported: 'متبلّغ عنه',
      settings: 'الإعدادات',
      rename: 'اسم الصندوق',
      save: 'حفظ',
      closeBox: 'اقفل الصندوق (مفيش رسائل جديدة)',
      saved: 'اتحفظ',
      deleted: 'اتحذف',
      gateTitle: 'قبل ما تكمل',
      gateText: 'الموقع ده للمستخدمين ١٣ سنة أو أكبر. لو عمرك أقل من ١٣، امتنع عن الاستخدام.',
      gateYes: 'عمري ١٣ سنة أو أكبر',
      gateNo: 'أقل من ١٣',
      gateNoText: 'مش مسموح بالاستخدام تحت ١٣ سنة. اقفل الصفحة.',
      backHome: 'الرئيسية',
      privacy: 'الخصوصية',
      terms: 'الشروط',
      stats: 'صناديق',
      msgCount: 'رسالة',
      closed: 'الصندوق مقفول',
      open: 'مفتوح',
      err: {
        slow_down: 'استنى شوية قبل ما تبعت تاني.',
        closed: 'الصندوق ده مقفول دلوقتي.',
        blocked: 'مش مسموح لك تبعت للصندوق ده.',
        links: 'الرسالة فيها لينك، واللينكات مش مسموحة.',
        threat: 'الرسالة فيها تهديد، ومش هتتبعت.',
        slur: 'الرسالة فيها إساءة، ومش هتتبعت.',
        spam: 'الرسالة شكلها سبام، جرّب تكتبها بشكل تاني.',
        too_long: 'الرسالة طويلة أوي (الحد ٥٠٠ حرف).',
        empty: 'اكتب حاجة الأول.',
        age: 'لازم تأكد عمرك الأول.',
        server: 'حصل خطأ عندنا، جرّب تاني.',
        not_found: 'الصندوق مش موجود.',
        box_full_today: 'الصندوق وصل حده النهارده، جرّب بكرة.',
        denied: 'اللينك الخاص مش صح.',
        network: 'النت قطع، جرّب تاني.'
      }
    },
    en: {
      brand: 'SECRET BOX',
      tagline: 'Your secret box',
      eyebrow: 'Anonymous · no account',
      h1: 'Your own secret box',
      lead: 'Make a box in a second, get a link, share it anywhere. Anyone who opens it sends you an anonymous message with no account — and they never see who wrote it.',
      nameLabel: 'Box name (optional)',
      namePlaceholder: 'e.g. Ahmed’s box',
      create: 'Create my box',
      creating: 'One second…',
      ageNote: 'For users 13 and older. No paid identity reveal, ever, and no fake messages.',
      linkLabel: 'Your box link — this is the one you share:',
      copy: 'Copy',
      copied: 'Copied',
      openInbox: 'Open my inbox',
      openInboxAr: 'Open my inbox',
      inboxWarn: '⚠️ This inbox link is the only key to your messages. Save it — we do not email it to you.',
      s1t: '1. Make a box', s1d: 'Optional name, link ready in a second.',
      s2t: '2. Share the link', s2d: 'WhatsApp, Telegram, anywhere — nobody needs an account.',
      s3t: '3. Read the messages', s3d: 'Open your inbox from any browser with your private link, delete or block what bothers you.',
      rulesTitle: 'Plain rules',
      r1: 'No paid identity reveal — now or ever.',
      r2: 'No fake messages. Every message comes from a real person.',
      r3: 'The box owner never sees who wrote. We keep a hashed IP and a browser id for abuse handling for 30 days — so you are not fully anonymous to the platform.',
      r4: 'Reporting and blocking work from day one, and there is a 13+ age gate.',
      sendTitle: 'Send an anonymous message',
      sendSub: 'They will not see who you are. Say what you mean.',
      msgPlaceholder: 'Write your message…',
      send: 'Send anonymously',
      sending: 'Sending…',
      catLabel: 'Message type',
      privacyNote: 'The owner never sees your name or number. We keep a hashed IP and browser id for 30 days for abuse and legal requests only.',
      sentTitle: 'Sent',
      sentSub: 'It reached the owner without them knowing who you are.',
      sendAnother: 'Send another',
      makeYours: 'Make your own box',
      cats: { confession: 'Confession', crush: 'Crush', question: 'Question', advice: 'Advice', opinion: 'Opinion', joke: 'Joke', random: 'Random' },
      inboxTitle: 'Your inbox',
      yourLink: 'Box link',
      noMessages: 'No messages yet',
      emptyHint: 'Share your link and the first message shows up here.',
      delete: 'Delete',
      report: 'Report',
      block: 'Block sender',
      reported: 'Reported',
      settings: 'Settings',
      rename: 'Box name',
      save: 'Save',
      closeBox: 'Close the box (no new messages)',
      saved: 'Saved',
      deleted: 'Deleted',
      gateTitle: 'Before you continue',
      gateText: 'This site is for users 13 and older. If you are under 13, please do not use it.',
      gateYes: 'I am 13 or older',
      gateNo: 'Under 13',
      gateNoText: 'Use is not allowed under 13. Please close this page.',
      backHome: 'Home',
      privacy: 'Privacy',
      terms: 'Terms',
      stats: 'boxes',
      msgCount: 'messages',
      closed: 'Box closed',
      open: 'Open',
      err: {
        slow_down: 'Too many messages. Wait a bit and try again.',
        closed: 'This box is closed right now.',
        blocked: 'You cannot send to this box.',
        links: 'Links are not allowed in messages.',
        threat: 'That message contains a threat and was not sent.',
        slur: 'That message contains abuse and was not sent.',
        spam: 'That looks like spam. Try writing it differently.',
        too_long: 'Too long (500 characters max).',
        empty: 'Write something first.',
        age: 'Confirm your age first.',
        server: 'Something broke on our side. Try again.',
        not_found: 'That box does not exist.',
        box_full_today: 'This box hit its limit for today. Try tomorrow.',
        denied: 'That private link is not right.',
        network: 'Network failed. Try again.'
      }
    }
  };

  const SB = {
    strings: S,
    lang: (localStorage.getItem('sb_lang') === 'en' ? 'en' : 'ar'),
    t(key) {
      const parts = key.split('.');
      let v = S[this.lang];
      for (const p of parts) v = v && v[p];
      if (v === undefined) { let d = S.ar; for (const p of parts) d = d && d[p]; return d === undefined ? key : d; }
      return v;
    },
    applyLang() {
      const html = document.documentElement;
      html.lang = this.lang;
      html.dir = this.lang === 'ar' ? 'rtl' : 'ltr';
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const v = this.t(el.getAttribute('data-i18n'));
        if (typeof v === 'string') el.textContent = v;
      });
      document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        const v = this.t(el.getAttribute('data-i18n-ph'));
        if (typeof v === 'string') el.setAttribute('placeholder', v);
      });
      const b = document.getElementById('langBtn');
      if (b) b.textContent = this.lang === 'ar' ? 'EN' : 'ع';
      localStorage.setItem('sb_lang', this.lang);
      document.dispatchEvent(new CustomEvent('sb:lang'));
    },
    toggleLang() { this.lang = this.lang === 'ar' ? 'en' : 'ar'; this.applyLang(); },
    esc(s) {
      return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    },
    async api(path, data) {
      const opt = data === undefined
        ? { method: 'GET' }
        : { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) };
      let r;
      try { r = await fetch('/api' + path, opt); } catch { throw new Error('network'); }
      let j = null;
      try { j = await r.json(); } catch { throw new Error('server'); }
      if (!r.ok || j.error) { const e = new Error(j.error || 'server'); e.detail = j; throw e; }
      return j;
    },
    errMsg(e) {
      const code = e && e.message ? e.message : 'server';
      return this.t('err.' + code) === 'err.' + code ? this.t('err.server') : this.t('err.' + code);
    },
    device() {
      let d = localStorage.getItem('sb_device');
      if (!d) {
        const a = new Uint8Array(12); crypto.getRandomValues(a);
        d = [...a].map(b => b.toString(16).padStart(2, '0')).join('');
        localStorage.setItem('sb_device', d);
      }
      return d;
    },
    ageOk() { return localStorage.getItem('sb_age') === '1'; },
    gate(onPass) {
      if (this.ageOk()) { onPass(); return; }
      const m = document.getElementById('gate');
      if (!m) { onPass(); return; }
      m.hidden = false;
      const yes = document.getElementById('gateYes');
      const no = document.getElementById('gateNo');
      yes.onclick = () => { localStorage.setItem('sb_age', '1'); m.hidden = true; onPass(); };
      no.onclick = () => { m.querySelector('.gatebox').innerHTML = '<h2>' + SB.t('gateTitle') + '</h2><p class="muted">' + SB.t('gateNoText') + '</p>'; };
    },
    toast(msg) {
      let t = document.getElementById('toast');
      if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
      t.textContent = msg; t.classList.add('show');
      clearTimeout(this._tt); this._tt = setTimeout(() => t.classList.remove('show'), 2200);
    },
    async copy(text) {
      try { await navigator.clipboard.writeText(text); return true; }
      catch {
        const i = document.createElement('textarea'); i.value = text; document.body.appendChild(i);
        i.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} i.remove(); return ok;
      }
    },
    timeAgo(ts) {
      const s = Math.floor((Date.now() - ts) / 1000);
      const ar = this.lang === 'ar';
      if (s < 60) return ar ? 'الآن' : 'now';
      const m = Math.floor(s / 60);
      if (m < 60) return ar ? `من ${m} د` : `${m}m ago`;
      const h = Math.floor(m / 60);
      if (h < 24) return ar ? `من ${h} س` : `${h}h ago`;
      const d = Math.floor(h / 24);
      if (d < 30) return ar ? `من ${d} يوم` : `${d}d ago`;
      return new Date(ts).toLocaleDateString(ar ? 'ar-EG' : 'en-GB');
    },
    shareLinks(url, text) {
      return {
        wa: 'https://wa.me/?text=' + encodeURIComponent(text + '\n' + url),
        tg: 'https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(text),
        x: 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(url)
      };
    }
  };

  window.SB = SB;
  document.addEventListener('DOMContentLoaded', () => {
    SB.applyLang();
    const b = document.getElementById('langBtn');
    if (b) b.addEventListener('click', () => SB.toggleLang());
  });
})();
