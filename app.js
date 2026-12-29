/* Фінсистема ЦППР — сторінка. Даних і адрес команди тут немає: усе приходить із сервера після входу.
   Версія 1.24.0 — 29.12.2026 (сервер не змінювався): плитки з підсумками («План», «Оплачено», «Внески в ЦППР»…) — кнопки: клік показує, з яких рядків
     складається сума («Місяць» — людина й проєкт, звідти — до рядка нижче; «Рік» і картки — за 12 місяців), ще один клік згортає.
   Версія 1.23.0 — 29.12.2026: «Внески й витрати ЦППР» — податки на зарплату окремим рядком (рядок «Податки ЦППР» у «Виплатах»), зарплата — «на руки»;
     новий рядок «Сайт, хостинг, інше» — решта витрат ЦППР (вид «витрати» в аркуші «Люди», крім офісу та інтернету). Рядок «Зарплата ЦППР» тепер —
     лише «на руки» тих штатних, хто не має свого рядка. Рік без рядка «Податки ЦППР» показується, як раніше.
   Версія 1.22.0 — 29.12.2026 (потрібен сервер 1.22.0): роль «керівник напряму» — люди свого напряму в усіх проєктах, без бюджетів;
     змінює години на поточний і наступні місяці, додає людину в інший проєкт, місяць не підтверджує. У «Розсилці» — лист за командою.
   Версія 1.21.0 — 29.12.2026 (потрібен сервер 1.21.0):
     Залучення понад 100% у «Місяці»: спокійне попередження під людиною, зберегти можна завжди. Хто бачить усі проєкти — бачить відсоток;
     керівник проєкту — лише позначку «понад 100%», після збереження (щоб з відсотка не вираховувалися чужі години). Адмінові — список «Понад 100%».
     Розділ «Розсилка» (вкладку бачать лише адреси з MAIL_EMAILS сервера): лист керівникові проєкту — період, проєкти, експерти, перегляд, надсилання.
     Кнопки «коментар» у минулих місяцях немає в тих, кому ці коментарі не відкрито (me.notesAll).
   Версія 1.19.1 — 26.12.2026: таблиці «рядки × 12 місяців» (у «Році», картці людини й картці проєкту) на широкому екрані
     вміщаються без гортання вбік: щільніші клітинки й трохи менший шрифт (клас m12 в index.html). Цифри не змінювалися.
   Версія 1.19.0 — 26.12.2026: мінус у «Внеску» — усе, що людині сплачено з рахунку ЦППР (зарплата, гонорар, доплата), — так і підписано. Зарплата штатних у мінусі — з податками.
     Доплата штатному понад зарплату ведеться у «Виплатах» окремим рядком проєкту «ЦППР доплата»: у «Внески й витрати ЦППР» вона йде в «Гонорари»,
     а рядок «ЦППР» штатного лишається чистою зарплатою, як у «ЗП-розписі».
   Версія 1.18.0 — 25.12.2026: «Баланс внесків» → «Внески й витрати ЦППР»: проти внесків — усі витрати ЦППР (зарплата з податками за
     «ЗП-розписом», гонорари, офіс та інтернет), а не лише доплати. В усіх інших таблицях зарплата «на руки» — так і підписано. Податки й люди, яких немає у «Виплатах», приходять рядком
     «Зарплата ЦППР», львівський офіс — рядком «Офіс Львів» (обидва — вид «витрати» в аркуші «Люди»). Щороку рахується з нуля.
   Версія 1.17.0 — 25.12.2026: у «Році» — «Баланс внесків у ЦППР»: скільки люди внесли, скільки виплачено з коштів ЦППР тим, у кого
     не було інших доходів, різниця за місяць і наростаючим підсумком; там само — внески за людьми (раніше були в «Передано колегам…»).
   Версія 1.16.0 — 25.12.2026: у «Році» першою — таблиця «Отримано фактично»: скільки людина отримала насправді,
     тобто з іншими періодами, стороннім і доплатами, мінус передане колегам, внески й витрати на ЦППР; те саме число, що в картці
     людини. Під нею згорнуто — «Звідки різниця». Бачать адміни й члени правління.
     Під заголовком кожної таблиці — пояснення: що це за таблиця і з чого складаються цифри (about).
   Версія 1.15.0 — 25.12.2026: «Внесок» — знак як у файлі «Виплати» після зміни 25.12: плюс — внесок людини в ЦППР (віднімається
     від її суми), мінус — гонорар чи доплата з коштів ЦППР (суми людини не змінює: ця виплата вже є в рядку проєкту).
     Окремі плитки «Внески в ЦППР» і «З коштів ЦППР», у «Році» — таблиця внесків із підсумком, поруч — пояснення знаків.
   Версія 1.14.1 — 15.12.2026: транші — окремий рядок із прогнозом: скільки відсотків буде витрачено на кінець найближчих місяців
     (смужка: синє — уже витрачено, далі — прогноз; зелений — умову буде виконано, жовтий — ще ні; риска — потрібний відсоток).
   Версія 1.14.0 — 15.12.2026: транші донора в «Бюджеті проєкту»: скільки отримано й витрачено, який транш наступний
     і чи виконано умову його отримання (частка витраченого з останнього траншу або з усього отриманого).
   Версія 1.13.0 — 04.12.2026: бюджет проєкту за розділами і правилом донора (картка проєкту), картка статті з розрахунком
     і обґрунтуванням, очікувана сума для статей без прогнозу; у «Місяці» — підказка, що зміниться в бюджеті від правки гонорару.
   Версія 1.12.0 — 26.11.2026: коментувати будь-яку виплату можуть усі члени правління; керівники проєктів — у своїх.
   Версія 1.11.0 — 26.11.2026: зарплату штатних (ЗП) підтверджують лише адмін (виконавчий директор) і фінанси; членам правління
     й керівникам проєктів «Підтвердити години» її не рахує, під кнопкою — пояснення.
   Версія 1.10.1 — 25.11.2026: у «Році» таблиця «За проєктами» — останньою (після «Перевищення бюджету»).
   Версія 1.10.0 — 21.11.2026: «Витрати на ЦППР» — гроші з гонорару, витрачені людиною на потреби ЦППР (завжди мінус).
   Версія 1.9.2 — 21.11.2026: «Передано колегам» завжди мінусом; у «Внеску» знак як у файлі (плюс — повернення).
   Версія 1.9.1 — 20.11.2026: у переданому й внесках знак як у файлі (плюс — повернення).
   Версія 1.9.0 — 20.11.2026: «Отримано фактично» — «Передано колегам» і «Внесок» віднімаються від суми людини (лише перегляд,
     ведуться у файлі «Виплати»; бачать адміни й члени правління); звірка доплат із переданим колегам у «Році».
   Версія 1.8.2 — 20.11.2026: «Доплата від колег» — окрема категорія: не через ЦППР, лише сума, без годин; у загальну суму людини
     і в рамки гонорару; окрема плитка й окремий блок у «Році».
   Версія 1.8.1 — 20.11.2026: кнопка «Редагувати суми» — помітна (синя, з олівцем).
   Версія 1.8.0 — 20.11.2026: напрями (експертні, комунікаційний, адміністративний) — фільтр у «Місяці», «Році» і «Людях»,
     напрями в картці людини; бачать лише адміни й члени правління, змінює адмін.
   Версія 1.7.0 — 17.11.2026: правка сум у картці людини й картці проєкту (кнопка «Редагувати суми»): години видно в клітинці,
     неціле число годин — помаранчевим; підсумки, рамки гонорару й залучення перераховуються одразу.
   Версія 1.6.3 — 17.11.2026: у «Році» блок «Перевищення бюджету» — унизу сторінки.
   Версія 1.6.2 — 17.11.2026: коментарі в «Році», картці людини й картці проєкту — позначка в клітинці і перелік під таблицею.
   Версія 1.6.1 — 17.11.2026: коментарі до виплат — видно під рядком (хто й коли), пише кожен, хто вносить години в проєкті.
   Версія 1.6.0 — 17.11.2026: «З інших періодів» — окрема позначка й плитка (входять у суму людини і в «Разом через ЦППР»).
   Версія 1.5.3 — 17.11.2026: пояснення кольорів у списку людей.
   Версія 1.5.2 — 17.11.2026: Офіс, Інтернет — витрати: без ставки, годин і залучення.
   Версія 1.5.1 — 17.11.2026: залучення — від реальної норми годин місяця.
   Версія 1.5.0 — 16.11.2026: сортування таблиць і списків, % залучення, примітка про зарплату.
   Версія 1.4.0 — 16.11.2026: мін/макс гонорару і ставка за проєктами.
   Версія 1.3.0 — 16.11.2026: ролі «член правління» і «керівник проєкту».
   Версія 1.2.0 — 16.11.2026: бюджетні статті й перевищення.
   Версія 1.1.0 — 16.11.2026: фільтри (керівник, проєкт, людина), введення грошима, заробіток на стороні.
   Версія 1.0.0 — 15.11.2026 */
(function () {
  "use strict";

  var API_URL = "https://script.google.com/macros/s/AKfycbxLwHagGGbJyr_Lvd7cvozGJjrjNugkVUT-s6u-Poo6565pp9ywYxMU3r_VMiTMcY3Afw/exec";
  var CLIENT_ID = "480913215993-h8o3gcsismg88cjg7h7e48h9o8gpj45r.apps.googleusercontent.com";
  var TOKEN_KEY = "cplrf_token";
  var MONTHS = ["Січень", "Лютий", "Березень", "Квітень", "Травень", "Червень", "Липень", "Серпень", "Вересень", "Жовтень", "Листопад", "Грудень"];
  var MSHORT = ["січ", "лют", "бер", "кві", "тра", "чер", "лип", "сер", "вер", "жов", "лис", "гру"];
  var ST = { plan: "План", ok: "Підтверджено", paid: "Оплачено" };
  var ST_CLASS = { "План": "plan", "Підтверджено": "ok", "Оплачено": "paid" };
  // Рядок реєстру: [id, рік, місяць, людина, проєкт, ставка, години, сума, статус, дата оплати, оформлення, коментар]
  var NET_NOTE = "Зарплата — це чисті виплати, вже за вирахуванням податків; години для неї — з ЗП-розпису.";
  var R = { id: 0, year: 1, month: 2, person: 3, project: 4, rate: 5, hours: 6, sum: 7, status: 8, paid: 9, kind: 10, note: 11, line: 12, noteBy: 13, noteAt: 14, show: 15 };

  var D = null;            // дані з сервера — лише в пам'яті сторінки
  var S = { sort: {}, listSort: { people: "name", projects: "sum" }, tab: "month", year: 0, month: 0, fLead: "", fProject: "", fPerson: "", fDir: "", dirEdit: false, person: "", project: "", q: "", open: {}, noteOpen: {}, mxOn: false, mxAdd: {}, budPer: {}, budOpen: {}, budLine: "", budTr: {}, mail: null, dirAdd: "", tile: "" };
  var dirty = {}, mx = {};          // dirty: id рядка → {mode: "hours"|"sum", hours, sum, rate}; mx: «рік|місяць|людина|проєкт» → сума з картки
  var busy = false;

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s === null || s === undefined ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function money(n) {
    n = Math.round(n || 0);
    return (n < 0 ? "−" : "") + String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }
  function hrs(n) { return n === null || n === undefined || n === "" ? "" : String(Math.round(n * 100) / 100).replace(".", ","); }
  function sumStr(n) { return n ? String(Math.round(n * 100) / 100).replace(".", ",") : ""; }
  function parseNum(s) { var n = parseFloat(String(s).replace(/\s/g, "").replace(",", ".")); return isFinite(n) ? n : NaN; }
  function round2(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }
  function uk(a, b) { return a.localeCompare(b, "uk"); }

  // ── Вхід ──────────────────────────────────────────────
  function token() { try { return sessionStorage.getItem(TOKEN_KEY) || ""; } catch (e) { return ""; } }
  function setToken(t) { try { t ? sessionStorage.setItem(TOKEN_KEY, t) : sessionStorage.removeItem(TOKEN_KEY); } catch (e) {} }

  function showGate(msg, isErr) {
    D = null; dirty = {}; mx = {};
    $("view").innerHTML = "";
    $("app").hidden = true; $("me").hidden = true; $("gate").hidden = false; $("savebar").hidden = true;
    var m = $("gateMsg");
    m.hidden = !msg; m.textContent = msg || ""; m.className = "msg" + (isErr ? " err" : "");
  }
  function signOut(msg, isErr) {
    setToken("");
    try { if (window.google && google.accounts) google.accounts.id.disableAutoSelect(); } catch (e) {}
    showGate(msg, isErr);
  }
  function initGsi() {
    if (!(window.google && google.accounts && google.accounts.id)) return;
    google.accounts.id.initialize({
      client_id: CLIENT_ID, auto_select: true,
      callback: function (resp) { if (resp && resp.credential) { setToken(resp.credential); load(); } }
    });
    google.accounts.id.renderButton($("gbtn"), { theme: "outline", size: "large", text: "signin_with", locale: "uk" });
  }
  window.onGoogleLibraryLoad = initGsi;

  // ── Сервер ────────────────────────────────────────────
  function api(action, payload) {
    var body = { token: token(), action: action };
    Object.keys(payload || {}).forEach(function (k) { body[k] = payload[k]; });
    return fetch(API_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), redirect: "follow" })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (res && res.error === "AUTH_REQUIRED") {
          signOut(res.denied ? "Цієї адреси немає в списку доступу. Напишіть Миколі Степанову або Інесі Ковальовій." : "Сесія завершилась — увійдіть ще раз.", !!res.denied);
          throw new Error("AUTH");
        }
        return res;
      });
  }
  function errText(res) {
    if (!res) return "Немає зв'язку із сервером";
    if (res.message) return res.message;
    if (res.error === "FORBIDDEN") return "У вас немає права на цю дію";
    return "Не вдалося зберегти. Спробуйте ще раз";
  }

  function load() {
    if (!token()) { showGate(); return; }
    $("gate").hidden = true; $("app").hidden = false; $("loading").hidden = false; $("view").hidden = true; $("error").hidden = true;
    api("getData").then(function (res) {
      if (!res || !res.ok) throw new Error("DATA");
      D = res;
      D.rows.forEach(normRow);
      // «Податки ЦППР» і «Зарплата ЦППР» — не виплата людині з довідника: лише для «Внески й витрати ЦППР», в інших таблицях зарплата «на руки»
      D.payroll = D.rows.filter(function (r) { return isPayroll(r[R.person]); });
      D.rows = D.rows.filter(function (r) { return !isPayroll(r[R.person]); });
      D.people = D.people.filter(function (p) { return !isPayroll(p.name); });
      var t = String(res.today || "").split("-");
      if (!S.year) { S.year = +t[0] || new Date().getFullYear(); S.month = +t[1] || 1; }
      if (!S.filterSet) { S.fLead = res.me.role === "board" && res.me.lead ? res.me.lead : ""; S.filterSet = true; }
      $("meName").textContent = res.me.name + " · " + roleName(res.me.role);
      $("me").hidden = false; $("loading").hidden = true; $("view").hidden = false;
      render();
    }).catch(function (e) {
      if (e && e.message === "AUTH") return;
      $("loading").hidden = true;
      var b = $("error"); b.hidden = false; b.textContent = "Не вдалося завантажити дані. Натисніть «Оновити».";
    });
  }
  function roleName(r) { return { admin: "адмін", finance: "фінанси", board: "член правління", pm: "керівник проєкту", dir: "керівник напряму", viewer: "перегляд" }[r] || r; }

  // ── Права ─────────────────────────────────────────────
  function canAll() { return D.me.role === "admin" || D.me.role === "finance"; }
  function mine() { return (D.me.projects || []); }
  function isMine(code) { return mine().indexOf(code) >= 0; }
  function project(code) { return D.projects.filter(function (p) { return p.code === code; })[0] || { code: code, leads: [], active: false, side: false }; }
  function isSide(code) { return !!project(code).side; }
  // «З інших періодів» — виплати ЦППР за роботу в інших місяцях: як стороннє — без підтвердження й оплати і без годин залучення
  function isPrior(code) { return !!project(code).prior; }
  function isBonus(code) { return !!project(code).bonus; }
  function isOut(code) { return !!project(code).out; }
  var OUT_LABEL = { "передано": "передано колегам", "внесок": "внесок у ЦППР", "витрати": "витрати на ЦППР" };
  function outLabel(code) { return OUT_LABEL[project(code).out] || "внесок у ЦППР"; }   // «передано колегам» / «внесок» — лише перегляд, з файлу «Виплати»
  function seesOutRows() { return D.projects.some(function (p) { return p.out; }); }
  // «Внесок» (1.15.0). Із сервера сума приходить зі знаком як у файлі «Виплати»: плюс — внесок людини в ЦППР,
  // мінус — сплачено людині з рахунку ЦППР (зарплата, гонорар чи доплата; 1.19.0). Після normRow у r[R.sum] — те, що рядок змінює в сумі людини
  // (внесок віднімається; виплата з рахунку ЦППР — 0, бо вона вже є в рядках проєкту «ЦППР»), у r[R.show] — число для показу.
  var CONTRIB_NOTE = "У «Внеску» плюс — внесок людини в ЦППР (віднімається від її суми), мінус — сплачено з рахунку ЦППР за людину: зарплата разом із податками (ПДФО, військовий збір, ЄСВ), гонорар чи доплата (суми людини не змінює: те, що вона отримала «на руки», вже є в рядках проєкту «ЦППР»).";
  // Рядки «Виплат» (1.23.0): податки (ПДФО, військовий збір, ЄСВ) на всю зарплату ЦППР і «на руки» тих штатних, хто не має свого рядка.
  // До 1.23.0 обидва були одним рядком «Зарплата ЦППР»; рік, де «Податків ЦППР» немає, показується по-старому.
  var PAYROLL_TAX = "Податки ЦППР", PAYROLL_REST = "Зарплата ЦППР";
  function isPayroll(name) { return name === PAYROLL_TAX || name === PAYROLL_REST; }
  function isOffice(name) { return /^(Офіс|Інтернет)/.test(name); }
  function isContrib(code) { return project(code).out === "внесок"; }
  // Власні кошти ЦППР: проєкт «ЦППР» і його підрядки («ЦППР доплата» — доплата штатному понад зарплату; 1.19.0)
  function isCppr(code) { code = String(code || ""); return code === "ЦППР" || code.indexOf("ЦППР ") === 0; }
  function normRow(r) {
    if (r && r[R.show] === undefined && isContrib(r[R.project])) { var v = r[R.sum] || 0; r[R.show] = v; r[R.sum] = v > 0 ? -v : 0; }
    return r;
  }
  function shown(r) { return r[R.show] !== undefined ? r[R.show] : (r[R.sum] || 0); }
  function sumShown(rows) { return rows.reduce(function (a, r) { return a + shown(r); }, 0); }
  function moneyPlus(n) { return (Math.round(n || 0) > 0 ? "+" : "") + money(n); }
  function amt(r) { return r[R.show] !== undefined ? moneyPlus(r[R.show]) : money(r[R.sum]); }
  function rowOutLabel(r) { return r[R.show] < 0 ? "сплачено з рахунку ЦППР" : outLabel(r[R.project]); }
  // Керівник напряму (1.22.0): сервер дає йому лише людей його напряму; місяць підтверджує керівник проєкту
  function isDir() { return D.me.role === "dir"; }
  function isLead() { return D.me.role === "board" || D.me.role === "pm"; }
  function canEditProject(code) { if (isOut(code)) return false; return canAll() || (D.me.role === "board" && (isMine(code) || isSide(code))) || (D.me.role === "pm" && isMine(code)) || (isDir() && !isSide(code)); }
  function canEditRow(r) { if (isOut(r[R.project]) || (isDir() && isPastM(r[R.year], r[R.month]))) return false; return canAll() || (canEditProject(r[R.project]) && r[R.status] !== ST.paid); }
  // Зарплату штатних (ЗП) підтверджує виконавчий директор (адмін) або фінанси — не члени правління й не керівники проєктів
  function isSalary(r) { return r[R.kind] === "ЗП"; }
  function canConfirmRow(r) { return !isDir() && canEditRow(r) && (canAll() || !isSalary(r)); }
  // коментар — і до оплаченого: члени правління — до будь-якого рядка, керівник проєкту — у своїх
  function canNote(r) { if (isOut(r[R.project]) || (D.me.notesAll === false && isPastM(r[R.year], r[R.month]))) return false; return canAll() || D.me.role === "board" || canEditProject(r[R.project]); }

  // ── Допоміжне для даних ───────────────────────────────
  function rowsOf(f) { return D.rows.filter(f); }
  function sum(rows) { return rows.reduce(function (a, r) { return a + (r[R.sum] || 0); }, 0); }
  // Виплати ЦППР за статусами; заробіток на стороні й виплати з інших періодів — окремо
  function bucketOf(r) {
    var ot = project(r[R.project]).out;
    return ot === "передано" ? "given" : ot === "витрати" ? "spent" : ot ? "contrib" : isBonus(r[R.project]) ? "bonus" : isPrior(r[R.project]) ? "prior" : isSide(r[R.project]) ? "side" : (ST_CLASS[r[R.status]] || "plan");
  }
  function byStatus(rows) {
    var o = { plan: 0, ok: 0, paid: 0, side: 0, prior: 0, bonus: 0, given: 0, contrib: 0, spent: 0, cin: 0, cout: 0 };
    rows.forEach(function (r) { var k = bucketOf(r); if (k === "contrib") o[shown(r) > 0 ? "cin" : "cout"] += shown(r); o[k] += r[R.sum] || 0; });
    return o;
  }
  function years() {
    var ys = {}; D.rows.forEach(function (r) { ys[r[R.year]] = 1; }); ys[S.year] = 1;
    return Object.keys(ys).map(Number).sort();
  }
  function mergeRows(rows) {
    (rows || []).forEach(function (n) {
      normRow(n);
      var i = -1;
      D.rows.forEach(function (r, k) { if (r[R.id] === n[R.id]) i = k; });
      if (i >= 0) D.rows[i] = n; else D.rows.push(n);
    });
  }
  function isCur(y, m) { var t = String(D.today || "").split("-"); return +t[0] === y && +t[1] === m; }
  function isPastM(y, m) { var t = String(D.today || "").split("-"); return y * 12 + m < +t[0] * 12 + +t[1]; }
  function rowById(id) { return D.rows.filter(function (r) { return r[R.id] === id; })[0]; }

  // ── Бюджетні статті ───────────────────────────────────
  var useCache = {};
  function linesOf(code) { return (D.lines || []).filter(function (l) { return l.project === code; }); }
  // Скільки вже оплачено й заплановано за кожною статтею проєкту (за всі роки) проти бюджету
  function lineUse(code) {
    if (useCache[code]) return useCache[code];
    var m = {}, none = 0, order = [];
    linesOf(code).forEach(function (l) { m[l.code] = { l: l, paid: 0, open: 0, hours: 0, people: {} }; order.push(l.code); });
    D.rows.forEach(function (r) {
      if (r[R.project] !== code) return;
      var s = m[r[R.line]];
      if (!s) { none += r[R.sum] || 0; return; }
      if (r[R.status] === ST.paid) s.paid += r[R.sum] || 0; else s.open += r[R.sum] || 0;
      s.hours += r[R.hours] || 0; s.people[r[R.person]] = 1;
    });
    var list = order.map(function (k) {
      var s = m[k];
      s.budget = s.l.budget * (s.l.rate || 1);
      s.used = s.paid + s.open + (s.l.prior || 0);
      s.left = s.budget - s.used;
      s.over = s.used > s.budget + 1;
      return s;
    });
    var by = {}; list.forEach(function (s) { by[s.l.code] = s; });
    return (useCache[code] = { list: list, by: by, none: none, over: list.filter(function (s) { return s.over; }) });
  }
  function signed(n) { return (n < 0 ? "−" : "") + money(Math.abs(n)); }
  function linesTable(code) {
    var u = lineUse(code);
    if (!u.list.length) return "";
    var cur = u.list[0].l.currency, fx = cur && cur !== "UAH";
    var h = '<div class="block"><h2>Бюджетні статті <small>за весь проєкт, грн' + (fx ? " · бюджет у " + esc(cur) + " перераховано за курсом " + String(u.list[0].l.rate).replace(".", ",") : "") + '</small></h2>' +
      about("Бюджет кожної статті й скільки з нього вже витрачено. «Оплачено» — виплати людям; «Підтв. і план» — ще не оплачені; «Залишок» = бюджет − оплачено − підтверджене й план. «Години» — використано / у бюджеті.") +
      '<div class="tw"><table class="t"><thead><tr><th>Стаття</th><th>Бюджет</th><th>Оплачено</th><th>Підтв. і план</th><th>Залишок</th><th>Години</th></tr></thead><tbody>';
    u.list.forEach(function (s) {
      if (!s.budget && !s.used) return;
      var done = s.paid + (s.l.prior || 0);
      h += '<tr' + (s.over ? ' class="overrow"' : "") + '><td title="' + esc(s.l.name) + '"><b>' + esc(s.l.code) + '</b> ' + esc(s.l.name) + '</td><td>' + money(s.budget) + '</td><td>' + money(done) +
        '</td><td>' + money(s.open) + '</td><td class="' + (s.over ? "over" : "") + '">' + signed(s.left) + '</td><td class="' + (s.l.hours && s.hours > s.l.hours + 0.5 ? "over" : "") + '">' +
        (s.l.hours ? hrs(Math.round(s.hours)) + " / " + hrs(Math.round(s.l.hours)) : "–") + '</td></tr>';
    });
    if (u.none) h += '<tr><td>Без статті</td><td>–</td><td colspan="2">' + money(u.none) + '</td><td>–</td><td>–</td></tr>';
    return h + '</tbody></table></div>' + (fx ? '<p class="legend" style="padding:8px 12px 0">Бюджет у валюті, виплати в гривнях: порівняння приблизне, залежить від курсу в аркуші «Статті».</p>' : "") + '</div>';
  }
  // Перевищення за статтями для набору проєктів
  function overBlock(codes) {
    var items = [];
    codes.forEach(function (c) { if (!hasBud(c)) lineUse(c).over.forEach(function (s) { items.push({ c: c, s: s }); }); });
    if (!items.length) return "";
    items.sort(function (a, b) { return a.s.left - b.s.left; });
    return '<div class="block overblock"><h2>Перевищення бюджету <small>статей: ' + items.length + '</small></h2>' +
      about("Статті, де оплачене й заплановане разом більші за бюджет статті. Рахується за весь строк проєкту, а не лише за цей рік.") +
      '<div class="tw"><table class="t"><thead><tr><th>Проєкт і стаття</th><th>Бюджет</th><th>Оплачено й заплановано</th><th>Перевищення</th><th>Хто</th></tr></thead><tbody>' +
      items.map(function (x) {
        return '<tr><td><button class="plink" type="button" data-act="project" data-v="' + esc(x.c) + '">' + esc(x.c) + '</button> ' + esc(x.s.l.code) + " " + esc(x.s.l.name) + '</td><td>' + money(x.s.budget) +
          '</td><td>' + money(x.s.used) + '</td><td class="over">' + money(-x.s.left) + '</td><td>' + esc(Object.keys(x.s.people).sort(uk).join(", ")) + '</td></tr>';
      }).join("") + '</tbody></table></div></div>';
  }

  // ── Бюджет проєкту і правила донора (1.13) ────────────
  // Бюджет — з файлу бюджету проєкту (аркуш «Бюджет» системи): минулі місяці — факт із файлу, майбутні гонорари —
  // виплати, заплановані в системі, решта статей — прогноз із файлу або внесений тут. Відхилення оцінюється за правилом донора.
  /*BUD-CORE-START*/
  function budYm(r) { return r[R.year] + "-" + (r[R.month] < 10 ? "0" : "") + r[R.month]; }
  function budIx(P) {
    if (P._ix) return P._ix;
    var code = {}, person = {};
    P.lines.forEach(function (l) { code[l.c] = l; (l.people || []).forEach(function (n) { (person[n] = person[n] || []).push(l); }); });
    return (P._ix = { code: code, person: person });
  }
  // До яких статей належить виплата: за кодом статті в рядку; якщо коду немає або стаття «чужа» — за прізвищем у статті
  function budRowLines(P, r) {
    var ix = budIx(P), byP = ix.person[r[R.person]] || [], l = r[R.line] ? ix.code[r[R.line]] : null;
    if (l && (!(l.people || []).length || l.people.indexOf(r[R.person]) >= 0 || !byP.length)) return [{ l: l, w: 1 }];
    if (!byP.length) return [];
    var tb = byP.reduce(function (a, x) { return a + (x.b || 0); }, 0);
    return byP.map(function (x) { return { l: x, w: tb ? (x.b || 0) / tb : 1 / byP.length }; });
  }
  // Виплата (грн, штатним — «на руки») → витрата бюджету у валюті бюджету
  function budCost(P, l, r) { return (r[R.sum] || 0) * (l.k || (r[R.kind] === "ЗП" ? P.staffCoef : 1)) / (P.rate || 1); }
  function budPeriods(P) {
    if (P.period !== "year") return [];
    var ys = {};
    P.lines.forEach(function (l) { Object.keys(l.y || {}).forEach(function (y) { ys[y] = 1; }); });
    return Object.keys(ys).sort();
  }
  // Розрахунок бюджету за період (per: рік «2026» або "" — весь проєкт). rows — рядки реєстру (можна з незбереженими змінами).
  // exp — «люди»-витрати (Офіс, Інтернет): для них прогноз береться з файлу бюджету, а з реєстру — лише місяці, яких у файлі немає.
  function budCore(P, fcs, rows, per, exp) {
    per = per || ""; exp = exp || {};
    var ft = P.fact || "0000-00", tol = P.cur === "UAH" ? 1 : 0.5;
    var inPer = function (ym) { return !per || ym.slice(0, 4) === per; };
    var reg = {}, regAny = {}, regExp = {}, un = 0, out = 0, who = {};
    rows.forEach(function (r) {
      if (r[R.project] !== P.project || !r[R.sum]) return;
      var ym = budYm(r), ls = budRowLines(P, r), raw = (r[R.sum] || 0) * (r[R.kind] === "ЗП" ? P.staffCoef : 1) / (P.rate || 1);
      if ((P.from && ym < P.from) || (P.to && ym > P.to)) { if (ym > ft && (!per || P.period !== "year" || inPer(ym))) out += raw; return; } // поза строком бюджету
      if (!ls.length) { if (ym > ft && inPer(ym)) un += raw; return; }
      ls.forEach(function (x) {
        var isExp = !!exp[r[R.person]];
        if (!isExp) regAny[x.l.c] = 1;
        (who[x.l.c] = who[x.l.c] || {})[r[R.person]] = 1;
        var o = isExp ? (regExp[x.l.c] || (regExp[x.l.c] = {})) : (reg[x.l.c] || (reg[x.l.c] = {}));
        o[ym] = (o[ym] || 0) + budCost(P, x.l, r) * x.w;
      });
    });
    var fc = {};
    (fcs || []).forEach(function (f) { if (f.project === P.project && (f.period || "") === per) fc[f.code] = f; });
    var heads = {}, order = [];
    P.heads.forEach(function (h) { heads[h[0]] = { code: h[0], name: h[1], b: 0, fact: 0, plan: 0, total: 0, dev: 0, noplan: 0, lvl: 0, msg: "", lines: [] }; order.push(h[0]); });
    P.lines.forEach(function (l) {
      var b = per ? ((l.y || {})[per] || 0) : (l.b || 0), fact = 0, plan = 0, byReg = !!regAny[l.c], rg = reg[l.c] || {}, mon = {};
      Object.keys(l.m || {}).forEach(function (ym) {
        if (!inPer(ym)) return;
        var v = l.m[ym];
        if (ym <= ft) { var f0 = v === null ? (rg[ym] || 0) : v; fact += f0; if (f0) mon[ym] = f0; }
        else if (!byReg && v) { plan += v; mon[ym] = v; }
      });
      if (byReg) Object.keys(rg).forEach(function (ym) { if (ym > ft && inPer(ym)) { plan += rg[ym]; mon[ym] = (mon[ym] || 0) + rg[ym]; } });
      else Object.keys(regExp[l.c] || {}).forEach(function (ym) { if (ym > ft && inPer(ym) && !mon[ym]) { plan += regExp[l.c][ym]; mon[ym] = regExp[l.c][ym]; } });
      var f = fc[l.c], src = byReg ? "reg" : "file", cand = false;
      if (f && !byReg) { plan = Math.max(f.amount - fact, 0); src = "manual"; }
      else if (!byReg && !(l.people || []).length && plan < tol && fact < b * 0.999 && (!per || per >= ft.slice(0, 4))) cand = true;
      var x = { l: l, b: b, fact: fact, plan: plan, total: fact + plan, dev: 0, src: src, cand: cand, mon: mon, fc: f || null, who: Object.keys(who[l.c] || {}), lvl: 0, msg: "" };
      var h = heads[l.h] || (heads[l.h] = { code: l.h, name: l.h, b: 0, fact: 0, plan: 0, total: 0, dev: 0, noplan: 0, lvl: 0, msg: "", lines: [] }, order.push(l.h), heads[l.h]);
      h.lines.push(x);
    });
    var list = order.map(function (k) { return heads[k]; }).filter(function (h) { return h.lines.length; });
    var tot = { b: 0, fact: 0, plan: 0, total: 0, dev: 0, noplan: 0 };
    list.forEach(function (h) {
      // Якщо в розділі немає жодного прогнозу з файлу — вважаємо, що бюджет його статей буде витрачено («без прогнозу»).
      // Якщо прогноз у розділі є — порожня стаття означає нуль.
      var filePlan = h.lines.some(function (x) { return x.src === "file" && x.plan > tol; });
      h.lines.forEach(function (x) {
        if (x.cand && !filePlan) { x.plan = x.b - x.fact; x.total = x.b; x.src = "assumed"; h.noplan += x.plan; }
        x.dev = x.total - x.b;
        h.b += x.b; h.fact += x.fact; h.plan += x.plan; h.total += x.total;
      });
      h.dev = h.total - h.b; tot.b += h.b; tot.fact += h.fact; tot.plan += h.plan; tot.total += h.total; tot.noplan += h.noplan;
    });
    tot.dev = tot.total - tot.b;
    var res = { P: P, per: per, heads: list, tot: tot, un: un, out: out, tol: tol, alerts: [], worst: 0, changes: null };
    var up = function (o, lvl, msg) { if (lvl > o.lvl || (lvl === o.lvl && !o.msg)) { o.lvl = lvl; o.msg = msg; } };
    var has = function (arr, k) { return (arr || []).indexOf(k) >= 0; };
    var n0 = function (v) { return String(Math.round(Math.abs(v))).replace(/\B(?=(\d{3})+(?!\d))/g, " "); };
    var pc = function (v, base) { return base ? String(Math.round(v / base * 1000) / 10).replace(".", ",") + "%" : "–"; };
    var sumInc = 0; list.forEach(function (h) { if (h.dev > tol) sumInc += h.dev; });
    list.forEach(function (h) {
      var limit = P.type === "head" ? Math.max(P.pct / 100 * h.b, P.absmin || 0) : 0;
      h.limit = limit;
      if (P.type === "head" || P.type === "approval") {
        if (has(P.noShift, h.code)) { if (h.dev > tol) up(h, 3, "у цей розділ перерозподіляти не можна: +" + n0(h.dev)); }
        else if (P.type === "approval") { if (h.dev > tol) up(h, 2, "збільшення розділу на " + n0(h.dev) + " — лише за письмовою згодою донора"); }
        else if (h.dev > limit + tol) up(h, 3, "понад межу на " + n0(h.dev - limit) + ": +" + n0(h.dev) + " (" + pc(h.dev, h.b) + ") при дозволених " + n0(limit));
        else if (h.dev > tol) up(h, 1, "у межах правила: +" + n0(h.dev) + " (" + pc(h.dev, h.b) + ") із дозволених " + n0(limit));
        else if (P.type === "head" && !P.upOnly && P.pct > 0 && sumInc > tol && -h.dev > limit + tol) up(h, 1, "менше на " + n0(h.dev) + " (" + pc(-h.dev, h.b) + "): переносити з розділу в інші можна до " + n0(limit));
        var consent = has(P.consent, h.code);
        h.lines.forEach(function (x) {
          if (consent && Math.abs(x.dev) > tol && x.src !== "assumed") { up(x, 2, "зміни в цьому розділі — лише з письмової згоди донора"); if (x.dev > tol) up(h, 2, "є збільшення статей — у цьому розділі лише з письмової згоди донора"); }
          else if (x.dev > tol) up(x, 1, P.type === "approval" ? "у межах розділу — уточнити в донора" : "дозволено: перерозподіл у межах розділу");
        });
      } else if (P.type === "line") {
        h.lines.forEach(function (x) {
          var lim = P.pct / 100 * x.b;
          if (has(P.lock, h.code) && x.dev > tol) up(x, 3, "перевитрата за статтею в цьому розділі заборонена: +" + n0(x.dev));
          else if (x.dev > lim + tol) up(x, 2, "понад " + P.pct + "% статті (+" + n0(x.dev) + " при дозволених " + n0(lim) + ") — потрібен письмовий запит донору");
          else if (x.dev > tol) up(x, 1, "у межах " + P.pct + "% статті: +" + n0(x.dev) + " із " + n0(lim));
          if (x.lvl > h.lvl) up(h, x.lvl, x.lvl === 3 ? "є заборонена перевитрата за статтею" : x.lvl === 2 ? "є статті понад " + P.pct + "% — потрібен письмовий запит" : "зміни статей — у межах " + P.pct + "%");
        });
      } else if (P.type === "free") {
        if (has(P.noShift, h.code) && h.dev > tol) up(h, 3, "цей розділ збільшувати не можна: +" + n0(h.dev));
        h.lines.forEach(function (x) { if (x.dev > tol) up(x, 1, "дозволено, якщо компенсовано економією за іншими статтями"); });
      } else if (P.type === "total") {
        h.lines.forEach(function (x) { if (x.dev > tol && x.src !== "assumed") up(x, 1, "збільшення входить у суму змін"); });
      }
    });
    if (P.type === "total") {
      var inc = 0;
      list.forEach(function (h) { h.lines.forEach(function (x) { if (x.dev > tol && x.src !== "assumed") inc += x.dev; }); });
      var ch = 2 * inc, lim5 = P.pct / 100 * tot.b;
      res.changes = { inc: inc, sum: ch, limit: lim5, over: ch > lim5 + tol };
      res.alerts.push({ lvl: ch > lim5 + tol ? 2 : inc > tol ? 1 : 0, text: "Сума змін: " + n0(ch) + " = " + pc(ch, tot.b) + " бюджету (збільшення статей на " + n0(inc) + " і такі самі зменшення); межа " + P.pct + "% = " + n0(lim5) +
        (ch > lim5 + tol ? " — потрібен лист донору" : " — лист не потрібен") });
    }
    res.over = tot.dev > Math.max(tol, tot.b * 0.001);
    if (res.over) res.alerts.push({ lvl: 3, text: "Прогноз перевищує бюджет" + (per ? " " + per + " року" : "") + " на " + n0(tot.dev) + " (" + pc(tot.dev, tot.b) + ")" });
    else if (P.type === "free" && per && tot.dev < -tol && per <= ft.slice(0, 4)) res.alerts.push({ lvl: 2, text: "Невитрачене за " + per + " рік — " + n0(tot.dev) + " — повертається донору" });
    list.forEach(function (h) { if (h.lvl >= 2) res.alerts.push({ lvl: h.lvl, head: h.code, text: "Розділ " + h.code + ": " + h.msg }); h.lines.forEach(function (x) { if (x.lvl >= 2 && P.type === "line") res.alerts.push({ lvl: x.lvl, head: h.code, line: x.l.c, text: "Стаття " + x.l.c + ": " + x.msg }); }); });
    res.alerts.forEach(function (a) { if (a.lvl > res.worst) res.worst = a.lvl; });
    return res;
  }
  // Транші донора. c — розрахунок за ВЕСЬ проєкт (per ""). Витрачено — факт із файлу бюджету (місяці по «факт по»).
  // Умова наступного траншу: витратити не менше pct% останнього траншу (попередні — повністю) або pct% усього отриманого.
  // when — місяць, у якому за фактом і запланованими витратами умову буде виконано (статті «без прогнозу» не враховано).
  // fc — прогноз на кінець кожного наступного місяця (до місяця, коли умову буде виконано, не більше чотирьох): { ym, used %, ok }.
  function budTranches(P, c) {
    var T = P.tranches;
    if (!T || !T.list || !T.list.length || !c) return null;
    var got = T.list.filter(function (t) { return t.d; }).sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; });
    var wait = T.list.filter(function (t) { return !t.d; });
    var recv = got.reduce(function (a, t) { return a + (t.a || 0); }, 0), last = got.length ? got[got.length - 1] : null;
    var ft = P.fact || "0000-00", spent = c.tot.fact, tol = c.tol;
    var res = { got: got, wait: wait, recv: recv, spent: spent, left: recv - spent, fact: P.fact || "", pct: T.pct || 0, base: T.base === "all" ? "all" : "last", next: wait[0] || null, cond: null };
    if (res.pct > 0 && last && wait.length) {
      var all = res.base === "all", prev = recv - (last.a || 0), basis = all ? recv : (last.a || 0);
      var need = all ? res.pct / 100 * recv : prev + res.pct / 100 * (last.a || 0);
      var usedAmt = all ? spent : Math.max(0, spent - prev), met = spent >= need - tol, when = "", fc = [];
      if (!met) {
        var mon = {}, cum = spent;
        c.heads.forEach(function (h) { h.lines.forEach(function (x) { Object.keys(x.mon || {}).forEach(function (ym) { if (ym > ft) mon[ym] = (mon[ym] || 0) + x.mon[ym]; }); }); });
        Object.keys(mon).sort().forEach(function (ym) {
          if (when) return;
          cum += mon[ym];
          if (cum >= need - tol) when = ym;
          if (fc.length < 4) fc.push({ ym: ym, used: basis ? (all ? cum : Math.max(0, cum - prev)) / basis * 100 : 0, ok: cum >= need - tol });
        });
      }
      res.cond = { need: need, used: basis ? usedAmt / basis * 100 : 0, met: met, lack: Math.max(0, need - spent), when: when, fc: fc };
    }
    return res;
  }
  /*BUD-CORE-END*/
  var budCache = {};
  function budExp() { var o = { "Офіс": 1, "Інтернет": 1 }; D.people.forEach(function (p) { if (p.expense) o[p.name] = 1; }); return o; }
  function bud(code) { return D && D.budget ? D.budget.projects.filter(function (p) { return p.project === code; })[0] || null : null; }
  function hasBud(code) { return !!bud(code); }
  function budPer(code) {
    var P = bud(code), ps = budPeriods(P);
    if (!ps.length) return "";
    var s = S.budPer[code];
    if (s === "all") return "";
    if (s && ps.indexOf(s) >= 0) return s;
    var y = String(D.today || "").slice(0, 4);
    return ps.indexOf(y) >= 0 ? y : ps[0];
  }
  function budCalc(code, rows, per) {
    var P = bud(code); if (!P) return null;
    if (per === undefined) per = budPer(code);
    if (rows && rows !== D.rows) return budCore(P, D.budget.forecasts, rows, per, budExp());
    var k = code + "|" + per;
    return budCache[k] || (budCache[k] = budCore(P, D.budget.forecasts, D.rows, per, budExp()));
  }
  // Рядки реєстру з усіма незбереженими змінами (картки й «Місяць»)
  function budLiveRows() {
    var rows = liveRows(), ids = Object.keys(dirty);
    if (!ids.length) return rows;
    return rows.map(function (r) {
      var d = dirty[r[R.id]]; if (!d) return r;
      var v = live(r, d), s = v.sum === "" ? 0 : parseNum(v.sum), c = r.slice();
      c[R.sum] = isFinite(s) ? s : r[R.sum];
      return c;
    });
  }
  function budDirty(code) {
    return Object.keys(mx).some(function (k) { return mxParse(k).project === code; }) || Object.keys(dirty).some(function (id) { var r = rowById(+id); return r && r[R.project] === code; });
  }
  function bm(n) { return money(Math.round(n)); }
  function bsign(n) { return Math.abs(n) < 0.5 ? "0" : (n < 0 ? "−" : "+") + money(Math.abs(Math.round(n))); }
  function bpct(v, base) { return base ? (v < 0 ? "−" : "+") + String(Math.round(Math.abs(v) / base * 1000) / 10).replace(".", ",") + "%" : ""; }
  var BUD_LVL = ["", "info", "warn", "over"];
  function budMonthName(ym) { return MSHORT[+ym.slice(5, 7) - 1] + " " + ym.slice(0, 4); }
  function budCanForecast(code) { return canAll() || ((D.me.role === "board" || D.me.role === "pm") && isMine(code)); }
  function budCurName(P) { return P.cur === "UAH" ? "грн" : P.cur === "EUR" ? "€" : P.cur === "USD" ? "$" : P.cur; }
  // Позначка на блоці проєкту в «Місяці»
  function budTag(code) {
    var c = budCalc(code); if (!c || c.worst < 2) return "";
    return ' <button class="overtag' + (c.worst === 2 ? " warn" : "") + '" type="button" data-act="project" data-v="' + esc(code) + '">' + (c.worst === 3 ? "бюджет: вихід за правило донора" : "бюджет: потрібне погодження") + '</button>';
  }
  // Підпис статті в рядку «Місяця»: стаття й розділ, колір — за правилом донора
  function budChip(r, calc) {
    var P = bud(r[R.project]); calc = calc || budCalc(r[R.project]);
    var ls = budRowLines(P, r);
    if (!ls.length) return ' <span class="linecode none">без статті</span>';
    var l = ls[0].l, h = calc.heads.filter(function (x) { return x.code === l.h; })[0], x = h && h.lines.filter(function (q) { return q.l === l; })[0];
    var lvl = Math.max(h ? h.lvl : 0, x ? x.lvl : 0), msg = (x && x.lvl >= (h ? h.lvl : 0) && x.msg) || (h && h.msg) || "у межах бюджету";
    var tip = "Стаття " + l.c + " " + l.n + ". Розділ " + l.h + (h ? " «" + h.name + "»: бюджет " + bm(h.b) + ", факт і прогноз " + bm(h.total) + " " + budCurName(P) : "") + ". " + msg + "." +
      (r[R.kind] === "ЗП" ? " Зарплата " + money(r[R.sum]) + " грн на руки = " + bm(budCost(P, l, r) * P.rate) + " грн із бюджету (з податками)." : "");
    return ' <button class="linecode bchip ' + BUD_LVL[lvl] + '" type="button" data-act="budgo" data-v="' + esc(r[R.project]) + '" data-h="' + esc(l.h) + '" title="' + esc(tip) + '">ст. ' + esc(ls.map(function (q) { return q.l.c; }).join(" + ")) +
      (lvl >= 2 ? " · " + (lvl === 3 ? "понад правило" : "погодження") : lvl === 1 && h && h.limit && P.type === "head" ? " · " + bpct(h.dev, h.b) + " із " + P.pct + "%" : "") + '</button>';
  }
  // Що зміниться в бюджеті від незбережених правок (під блоком проєкту в «Місяці» й у картці проєкту)
  function budLive(code) {
    if (!hasBud(code) || !budDirty(code)) return "";
    var a = budCalc(code), b = budCalc(code, budLiveRows()), P = a.P, out = [];
    b.heads.forEach(function (h) {
      var h0 = a.heads.filter(function (x) { return x.code === h.code; })[0];
      if (!h0 || Math.abs(h.total - h0.total) < 0.5) return;
      var t = '<b>Розділ ' + esc(h.code) + '</b> ' + esc(h.name) + ': прогноз ' + bm(h0.total) + ' → <b>' + bm(h.total) + '</b> ' + budCurName(P) + ' при бюджеті ' + bm(h.b) + ' (' + bsign(h.dev) + (h.b ? ", " + bpct(h.dev, h.b) : "") + '). ';
      t += P.type === "line" ? (h.lvl >= 2 ? "" : h.lvl ? "Зміни статей — у межах правила." : "У межах бюджету розділу.") : h.lvl ? esc(h.msg.charAt(0).toUpperCase() + h.msg.slice(1)) + "." : "У межах бюджету розділу.";
      if (h.lvl < 3 && P.type === "head" && h.limit && h.dev <= h.limit) t += " До межі ще " + bm(h.limit - Math.max(h.dev, 0)) + ".";
      var bad = h.lines.filter(function (x) { return x.lvl >= 2; });
      if (bad.length && P.type !== "head") t += " " + bad.map(function (x) { return "Ст. " + esc(x.l.c) + (x.who.length ? " (" + esc(x.who.join(", ")) + ")" : "") + ": " + esc(x.msg) + "."; }).join(" ");
      if (h.lvl >= 2 || bad.length) {
        var room = h.lines.filter(function (x) { return x.plan > 0.5 && x.src === "reg"; }).sort(function (p, q) { return q.plan - p.plan; }).slice(0, 4);
        var slack = h.lines.filter(function (x) { return x.dev < -0.5 && x.src !== "assumed"; }).sort(function (p, q) { return p.dev - q.dev; }).slice(0, 4);
        if (slack.length) t += ' <span class="budtip">Запас у розділі: ' + slack.map(function (x) { return "ст. " + esc(x.l.c) + (x.who.length ? " " + esc(x.who.join(", ")) : "") + " (" + bm(-x.dev) + ")"; }).join("; ") + '.</span>';
        if (room.length) t += ' <span class="budtip">Найбільші заплановані суми: ' + room.map(function (x) { return "ст. " + esc(x.l.c) + (x.who.length ? " " + esc(x.who.join(", ")) : "") + " — " + bm(x.plan); }).join("; ") + '.</span>';
      }
      out.push('<div class="budline ' + BUD_LVL[Math.max(h.lvl, bad.length ? 2 : 0)] + '">' + t + '</div>');
    });
    if (b.changes && a.changes && Math.abs(b.changes.sum - a.changes.sum) > 0.5) out.push('<div class="budline ' + (b.changes.over ? "warn" : "info") + '">' + esc(b.alerts[0].text) + '.</div>');
    if (b.over && b.tot.dev - a.tot.dev > 0.5) out.push('<div class="budline over">Увесь бюджет' + (b.per ? " " + b.per + " року" : "") + ': прогноз ' + bm(b.tot.total) + ' при бюджеті ' + bm(b.tot.b) + ' — перевищення ' + bm(b.tot.dev) + ' ' + budCurName(P) + '.</div>');
    if (!out.length) return "";
    return '<div class="budlive" data-p="' + esc(code) + '"><div class="budlivehead">Бюджет із вашими змінами <small>ще не збережено · ' + esc(P.text) + '</small></div>' + out.join("") + '</div>';
  }
  // Транші донора в «Бюджеті проєкту»: отримано, витрачено, наступний транш і умова його отримання
  var MON_IN = ["січні", "лютому", "березні", "квітні", "травні", "червні", "липні", "серпні", "вересні", "жовтні", "листопаді", "грудні"];
  function budDmy(d) { return d ? d.slice(8, 10) + "." + d.slice(5, 7) + "." + d.slice(0, 4) : ""; }
  function budTrBlock(code, rows) {
    var P = bud(code), t = P && P.tranches ? budTranches(P, budCalc(code, rows, "")) : null;
    if (!t) return "";
    var cur = budCurName(P), open = !!S.budTr[code], pc1 = function (v) { return String(Math.round(v)).replace(".", ","); };
    var fm = t.fact ? MONTHS[+t.fact.slice(5, 7) - 1].toLowerCase() + " " + t.fact.slice(0, 4) : "";
    var h = '<div class="budtr"><div class="budtrsum"><b>Транші донора.</b> Отримано ' + (t.got.length ? bm(t.recv) + ' ' + esc(cur) + ' (' + t.got.length + ' із ' + (t.got.length + t.wait.length) + ')' : 'ще нічого') +
      ' · витрачено ' + bm(t.spent) + (fm ? ' <small>(факт по ' + esc(fm) + ')</small>' : ' <small>(факту ще немає)</small>') +
      (t.got.length ? ' · ' + (t.left >= -0.5 ? 'залишок ' + bm(Math.max(t.left, 0)) : 'витрачено понад отримане: ' + bm(-t.left)) : "") + '</div>';
    if (t.cond) {
      var of = t.base === "all" ? "усього отриманого" : "останнього траншу", k = t.cond;
      h += k.met
        ? '<div class="budline info">Умову наступного траншу виконано: витрачено ' + pc1(k.used) + '% ' + of + ', треба не менше ' + pc1(t.pct) + '%.</div>'
        : '<div class="budline warn">Для наступного траншу треба витратити ще ' + bm(k.lack) + ' ' + esc(cur) + ': зараз ' + pc1(k.used) + '% ' + of + ', треба не менше ' + pc1(t.pct) + '%. ' +
          (k.when ? 'За запланованими витратами — у ' + MON_IN[+k.when.slice(5, 7) - 1] + ' ' + k.when.slice(0, 4) + '.' : 'За запланованими витратами цього не станеться.') + '</div>';
      if (!k.met && k.fc.length) {
        var w = function (v) { return Math.max(0, Math.min(100, v)).toFixed(1); }, gen = ["січня", "лютого", "березня", "квітня", "травня", "червня", "липня", "серпня", "вересня", "жовтня", "листопада", "грудня"];
        h += '<div class="budtrfc"><div class="trfchead">Прогноз: скільки буде витрачено з ' + of + ' <small>синє — уже витрачено, далі — заплановані витрати; риска — потрібні ' + pc1(t.pct) + '%</small></div>' + k.fc.map(function (f) {
          return '<div class="trfc ' + (f.ok ? "ok" : "low") + '"><span class="trfcl">на кінець ' + gen[+f.ym.slice(5, 7) - 1] + ' ' + f.ym.slice(0, 4) + '</span><span class="trbar" role="img" aria-label="' + pc1(f.used) + '% із потрібних ' + pc1(t.pct) + '%">' +
            '<i class="p" style="width:' + w(f.used) + '%"></i><i class="f" style="width:' + w(k.used) + '%"></i><i class="need" style="left:' + w(t.pct) + '%"></i></span><b class="trfcv">' + pc1(f.used) + '%</b><small>' + (f.ok ? "умову буде виконано" : "ще мало") + '</small></div>';
        }).join("") + '</div>';
      }
    }
    if (t.next) h += '<div class="budtrnext">Наступний: <b>' + esc(t.next.n) + '</b>' + (t.next.a ? ' — ' + bm(t.next.a) + ' ' + esc(cur) : "") + (t.next.due ? ' · ' + esc(t.next.due) : "") + '</div>';
    else if (t.got.length) h += '<div class="budtrnext">Усі транші отримано.</div>';
    h += '<button class="budtrbtn" type="button" data-act="budtr" aria-expanded="' + open + '">' + (open ? "▾" : "▸") + ' Усі транші</button>';
    if (open) {
      h += '<ul class="budtrlist">' + t.got.concat(t.wait).map(function (x) {
        return '<li class="' + (x.d ? "got" : "wait") + '"><span><b>' + esc(x.n) + '</b> <small>' + (x.d ? 'отримано ' + budDmy(x.d) : 'очікується' + (x.due ? ': ' + esc(x.due) : "")) + '</small>' +
          (x.note ? '<small class="trnote">' + esc(x.note) + '</small>' : "") + '</span><span class="tra">' + (x.a ? bm(x.a) : "") + '</span></li>';
      }).join("") + '</ul>';
    }
    return h + '</div>';
  }
  // Блок «Бюджет проєкту» в картці проєкту
  function budBlock(code, rows) {
    var P = bud(code); if (!P) return "";
    var per = budPer(code), c = budCalc(code, rows, per), ps = budPeriods(P), cur = budCurName(P), isLive = rows && rows !== D.rows;
    var h = '<div class="block budget" id="budget"><h2>Бюджет проєкту <small>' + esc(P.title) + ' · ' + esc(cur) + (P.rate !== 1 ? ' · курс ' + String(P.rate).replace(".", ",") : "") + '</small></h2>' +
      '<div class="budrule"><b>Правило донора.</b> ' + esc(P.text) + (P.source ? ' <small>(' + esc(P.source) + ')</small>' : "") + '</div>';
    if (ps.length) {
      h += '<div class="budper"><div class="seg">' + ps.map(function (y) { return '<button type="button" data-act="budper" data-v="' + esc(y) + '" aria-pressed="' + (per === y) + '">' + esc(y) + '</button>'; }).join("") +
        '<button type="button" data-act="budper" data-v="all" aria-pressed="' + (per === "") + '">увесь проєкт</button></div><small>Донор рахує бюджет за роками.</small></div>';
    }
    c.alerts.forEach(function (a) { if (a.lvl >= 1 && !a.head) h += '<div class="budline ' + BUD_LVL[a.lvl] + '">' + esc(a.text) + '.</div>'; });
    h += budTrBlock(code, rows);
    h += about("Бюджет проєкту за розділами й статтями. «Разом» = факт + прогноз; «Відхилення» = разом − бюджет: плюс — понад бюджет, мінус — економія. Звідки взято факт і прогноз — під таблицею.");
    h += '<div class="tw"><table class="t budt"><thead><tr><th>Розділ і стаття</th><th>Бюджет</th><th>Факт</th><th>Прогноз</th><th>Разом</th><th>Відхилення</th><th>За правилом донора</th></tr></thead><tbody>';
    c.heads.forEach(function (hd) {
      var open = !!S.budOpen[code + "|" + hd.code];
      h += '<tr class="bhead ' + BUD_LVL[hd.lvl] + '"><td><button class="bhbtn" type="button" data-act="budhead" data-v="' + esc(hd.code) + '" aria-expanded="' + open + '">' + (open ? "▾" : "▸") + ' <b>' + esc(hd.code) + '</b> ' + esc(hd.name) + '</button></td><td>' + bm(hd.b) + '</td><td>' + bm(hd.fact) + '</td><td>' + bm(hd.plan) +
        '</td><td><b>' + bm(hd.total) + '</b></td><td class="' + (hd.lvl === 3 ? "over" : "") + '">' + bsign(hd.dev) + (hd.b && Math.abs(hd.dev) > 0.5 ? ' <small>' + bpct(hd.dev, hd.b) + '</small>' : "") + '</td><td class="brule ' + BUD_LVL[hd.lvl] + '">' + esc(hd.msg || (Math.abs(hd.dev) < 0.5 ? "за бюджетом" : hd.dev < 0 ? "економія" : "")) +
        (hd.noplan > 0.5 ? ' <small>без прогнозу: ' + bm(hd.noplan) + '</small>' : "") + '</td></tr>';
      if (!open) return;
      hd.lines.forEach(function (x) {
        var l = x.l, lo = S.budLine === code + "|" + l.c;
        h += '<tr class="bline ' + BUD_LVL[x.lvl] + '"><td title="' + esc(l.c + " " + l.n) + '"><button class="blbtn" type="button" data-act="budline" data-v="' + esc(l.c) + '" aria-expanded="' + lo + '"><b>' + esc(l.c) + '</b> ' + esc(l.n) + '</button></td><td>' + bm(x.b) + '</td><td>' + bm(x.fact) +
          '</td><td>' + bm(x.plan) + (x.src === "assumed" ? ' <small class="bsrc" title="Прогнозу немає — вважаємо, що бюджет статті буде витрачено">без прогнозу</small>' : x.src === "manual" ? ' <small class="bsrc" title="Очікувану суму внесено в системі">внесено</small>' : "") +
          '</td><td>' + bm(x.total) + '</td><td>' + bsign(x.dev) + (x.b && Math.abs(x.dev) > 0.5 ? ' <small>' + bpct(x.dev, x.b) + '</small>' : "") + '</td><td class="brule ' + BUD_LVL[x.lvl] + '">' + esc(x.msg) + '</td></tr>';
        if (lo) h += '<tr class="bcard"><td colspan="7">' + budLineCard(code, c, x) + '</td></tr>';
      });
    });
    h += '<tr class="btot"><td><b>Разом</b></td><td><b>' + bm(c.tot.b) + '</b></td><td>' + bm(c.tot.fact) + '</td><td>' + bm(c.tot.plan) + '</td><td><b>' + bm(c.tot.total) + '</b></td><td class="' + (c.over ? "over" : "") + '">' + bsign(c.tot.dev) +
      (c.tot.b && Math.abs(c.tot.dev) > 0.5 ? ' <small>' + bpct(c.tot.dev, c.tot.b) + '</small>' : "") + '</td><td class="brule">' + (c.over ? "перевищення бюджету" : c.tot.dev < -c.tol ? "залишок " + bm(-c.tot.dev) : "") + '</td></tr></tbody></table></div>';
    var notes = [];
    notes.push("Факт — із файлу бюджету" + (P.fact ? " по " + budMonthName(P.fact) : "") + "; далі — прогноз: гонорари й зарплати з виплат, запланованих у системі" + (isLive ? " (разом із незбереженими змінами)" : "") + ", інші статті — з файлу бюджету.");
    if (c.tot.noplan > 0.5) notes.push("Де в розділі немає жодного прогнозу, для статей «без прогнозу» (" + bm(c.tot.noplan) + " " + cur + ") вважаємо, що бюджет буде витрачено повністю" + (budCanForecast(code) ? "; очікувану суму можна внести — натисніть на статтю" : "") + ".");
    if (c.out > 0.5) notes.push("Виплати поза строком цього бюджету (" + (P.from ? budMonthName(P.from) : "…") + " – " + (P.to ? budMonthName(P.to) : "…") + "): " + bm(c.out) + " " + cur + " — у розрахунок не ввійшли.");
    if (c.un > 0.5) notes.push("Виплати, не прив'язані до статті бюджету: " + bm(c.un) + " " + cur + " — у розрахунок не ввійшли. Статтю призначає Інеса («змінити ставку, статтю, статус» у «Місяці»).");
    notes.push("Зарплата штатних: у виплатах — «на руки», у бюджеті — з податками (× " + String(Math.round(P.staffCoef * 1000) / 1000).replace(".", ",") + ": ЄСВ 22%, ПДФО 18%, військовий збір 5%)." + (P.rate !== 1 ? " Гривні перераховано у " + cur + " за курсом бюджету." : ""));
    if (P.updated) notes.push("Бюджет оновлено " + P.updated.slice(8, 10) + "." + P.updated.slice(5, 7) + "." + P.updated.slice(0, 4) + (P.file ? " з файлу «" + P.file + "»" : "") + ".");
    return h + '<p class="legend budnotes">' + notes.map(esc).join("<br>") + '</p></div>';
  }
  // Картка статті: розрахунок, обґрунтування, місяці, звідки прогноз, внесення очікуваної суми
  function budLineCard(code, c, x) {
    var l = x.l, P = c.P, cur = budCurName(P), bits = [];
    if (l.q !== null && l.q !== undefined) bits.push("кількість: " + hrs(l.q) + (l.u ? " " + l.u : ""));
    else if (l.u) bits.push("одиниця: " + l.u);
    if (l.loe) bits.push("залучення (LOE): " + (l.loe <= 1.5 ? String(Math.round(l.loe * 1000) / 10).replace(".", ",") + "%" : hrs(l.loe)));
    if (l.p) bits.push("ціна за одиницю: " + money(l.p) + (Math.abs(l.p - Math.round(l.p)) > 0.004 ? "," + String(Math.round(l.p * 100) % 100).replace(/^(\d)$/, "0$1") : ""));
    if (l.b0 !== undefined && Math.abs(l.b0 - l.b) > 0.5) bits.push("початковий бюджет: " + bm(l.b0) + " → чинний " + bm(l.b));
    var h = '<div class="bcardin"><div class="bcalc"><b>' + esc(l.c + " " + l.n) + '</b>' + (bits.length ? '<br>' + esc(bits.join(" · ")) : "") + (x.who.length || (l.people || []).length ? '<br>Хто: ' + esc((x.who.length ? x.who : l.people).join(", ")) : "") + '</div>';
    var yms = Object.keys(x.mon).sort();
    if (yms.length) {
      h += '<div class="bmons">' + yms.map(function (ym) { return '<span class="' + (ym <= (P.fact || "") ? "f" : "p") + '">' + esc(budMonthName(ym)) + ' <b>' + bm(x.mon[ym]) + '</b></span>'; }).join("") + '</div>';
    }
    var src = x.src === "reg" ? "Прогноз — виплати, заплановані в системі (вкладка «Місяць» або картка проєкту); змінюєте гонорар — прогноз статті змінюється одразу." :
      x.src === "manual" ? "Очікувану суму за статтею внесено в системі" + (x.fc && x.fc.by ? " (" + x.fc.by + (x.fc.at ? ", " + x.fc.at.slice(8, 10) + "." + x.fc.at.slice(5, 7) : "") + ")" : "") + (x.fc && x.fc.note ? ": " + x.fc.note : "") + "." :
      x.src === "assumed" ? "Прогнозу у файлі бюджету немає — вважаємо, що бюджет статті буде витрачено повністю." : "Прогноз — із файлу бюджету.";
    h += '<div class="bsrcline">' + esc("Факт " + bm(x.fact) + " " + cur + " — із файлу бюджету. " + src) + '</div>';
    if (l.note) h += '<div class="bnote"><b>Обґрунтування.</b> ' + esc(l.note).replace(/\n/g, "<br>") + '</div>';
    if (x.src !== "reg" && budCanForecast(code)) {
      h += '<div class="bfc"><label>Очікувана сума за статтею' + (c.per ? " за " + esc(c.per) + " рік" : "") + ', разом із фактом, ' + esc(cur) + ' <input type="text" inputmode="decimal" autocomplete="off" data-bfc="' + esc(l.c) + '" value="' + (x.fc ? esc(sumStr(x.fc.amount)) : "") + '" placeholder="' + esc(sumStr(Math.round(x.total))) + '"></label>' +
        '<button class="btn primary" type="button" data-act="budfc" data-v="' + esc(l.c) + '">Зберегти</button>' + (x.fc ? ' <button class="linkbtn danger" type="button" data-act="budfcdel" data-v="' + esc(l.c) + '">прибрати</button>' : "") + '</div>';
    }
    return h + '</div>';
  }
  // «Рік»: бюджети, де прогноз виходить за правило донора або потрібне погодження
  function budYearBlock(codes) {
    var items = [];
    codes.forEach(function (code) {
      var P = bud(code); if (!P) return;
      var ps = budPeriods(P);
      (ps.length ? ps : [""]).forEach(function (per) {
        var c = budCalc(code, null, per);
        c.alerts.forEach(function (a) { if (a.lvl >= 2) items.push({ code: code, per: per, a: a }); });
      });
    });
    if (!items.length) return "";
    items.sort(function (a, b) { return b.a.lvl - a.a.lvl; });
    return '<div class="block overblock"><h2>Бюджети: що потребує уваги <small>за правилами донорів</small></h2>' +
      about("Місця, де факт разом із прогнозом перевищує дозволене або де правило самого донора вимагає згоди чи запиту. Натисніть на проєкт — відкриється його бюджет.") + '<div class="budlist">' + items.map(function (x) {
      return '<div class="budline ' + BUD_LVL[x.a.lvl] + '"><button class="plink" type="button" data-act="budgo" data-v="' + esc(x.code) + '" data-h="' + esc(x.a.head || "") + '" data-per="' + esc(x.per) + '">' + esc(x.code) + (x.per ? " " + esc(x.per) : "") + '</button> ' + esc(x.a.text) + '.</div>';
    }).join("") + '</div></div>';
  }

  // ── Фільтри: керівник, проєкт, людина ─────────────────
  function passProject(code) {
    if (S.fProject && code !== S.fProject) return false;
    // заробіток на стороні не має керівника, тому фільтр за керівником його не ховає
    if (S.fLead && !isSide(code) && project(code).leads.indexOf(S.fLead) < 0) return false;
    return true;
  }
  function pass(r) { return passProject(r[R.project]) && (!S.fPerson || r[R.person] === S.fPerson) && passDir(r[R.person]); }
  function filtersOn() { return !!(S.fLead || S.fProject || S.fPerson || (hasDirs() && S.fDir)); }

  // ── Напрями: лише для адмінів і членів правління (іншим сервер їх не віддає) ──
  var DIR_GROUPS = [["експертний", "Експертні напрями", "усі експертні"], ["комунікаційний", "Комунікаційний", "увесь комунікаційний"], ["адміністративний", "Адміністративний", "уся адміністрація"]];
  function hasDirs() { return !!(D && D.directions && D.directions.length); }
  function canDirs() { return hasDirs() && D.me.role === "admin"; }
  function dirsOf(name) { return personInfo(name).dirs || []; }
  function dirType(name) { var d = D.directions.filter(function (x) { return x.name === name; })[0]; return d ? d.type : ""; }
  // Людина в кількох напрямах потрапляє в кожен із них
  function passDir(name) {
    if (!S.fDir || !hasDirs()) return true;
    var ds = dirsOf(name);
    if (S.fDir === "-") return !ds.length;
    if (S.fDir.indexOf("type:") === 0) { var t = S.fDir.slice(5); return ds.some(function (d) { return dirType(d) === t; }); }
    return ds.indexOf(S.fDir) >= 0;
  }
  function dirSelect() {
    if (!hasDirs()) return "";
    function o(v, label) { return '<option value="' + esc(v) + '"' + (S.fDir === v ? " selected" : "") + '>' + esc(label) + '</option>'; }
    return '<select class="pick" id="fDir" aria-label="Напрям">' + o("", "Усі напрями") + DIR_GROUPS.map(function (g) {
      var list = D.directions.filter(function (d) { return d.type === g[0]; });
      if (!list.length) return "";
      return '<optgroup label="' + g[1] + '">' + (list.length > 1 ? o("type:" + g[0], "— " + g[2] + " —") : "") +
        list.map(function (d) { return o(d.name, d.name); }).join("") + '</optgroup>';
    }).join("") + '<optgroup label="Інше">' + o("-", "без напряму") + '</optgroup></select>';
  }
  function dirTags(name) {
    return dirsOf(name).map(function (d) { return '<span class="dirtag ' + (dirType(d) === "експертний" ? "" : dirType(d) === "комунікаційний" ? "com" : "adm") + '">' + esc(d) + '</span>'; }).join("");
  }
  function dirFilterNote() {
    if (!hasDirs() || !S.fDir) return "";
    var label = S.fDir === "-" ? "без напряму" : S.fDir.indexOf("type:") === 0 ? DIR_GROUPS.filter(function (g) { return "type:" + g[0] === S.fDir; }).map(function (g) { return g[1].toLowerCase(); })[0] : S.fDir;
    return '<p class="legend">Напрям: <b>' + esc(label) + '</b> — показано лише людей цього напряму (з усіма їхніми проєктами). Людина з кількома напрямами потрапляє в кожен.</p>';
  }
  function dirCard(name) {
    if (!hasDirs() || isExpense(name) && !dirsOf(name).length && !canDirs()) return "";
    var ds = dirsOf(name);
    if (S.dirEdit && canDirs()) {
      return '<div class="dirbox editing"><b>Напрями</b>' + DIR_GROUPS.map(function (g) {
        var list = D.directions.filter(function (d) { return d.type === g[0]; });
        return list.length ? '<div class="dirgrp"><small>' + g[1] + '</small>' + list.map(function (d) {
          return '<label><input type="checkbox" data-dir="' + esc(d.name) + '"' + (ds.indexOf(d.name) >= 0 ? " checked" : "") + '> ' + esc(d.name) + '</label>';
        }).join("") + '</div>' : "";
      }).join("") + '<div class="dirbtns"><button class="btn primary" type="button" data-act="dirsave">Зберегти напрями</button> <button class="btn" type="button" data-act="dircancel">Скасувати</button></div></div>';
    }
    return '<div class="dirbox"><b>Напрями:</b> ' + (ds.length ? dirTags(name) : '<span class="muted">не визначено</span>') +
      (canDirs() ? ' <button class="linkbtn" type="button" data-act="diredit">змінити</button>' : "") + '</div>';
  }
  function filterBar(rows) {
    var leads = {}, codes = {}, names = {};
    D.projects.forEach(function (p) { p.leads.forEach(function (l) { leads[l] = 1; }); if (p.active) codes[p.code] = 1; });
    rows.forEach(function (r) { codes[r[R.project]] = 1; names[r[R.person]] = 1; });
    if (S.fProject) codes[S.fProject] = 1;
    if (S.fPerson) names[S.fPerson] = 1;
    function sel(id, label, cur, list, allText) {
      return '<select class="pick" id="' + id + '" aria-label="' + label + '"><option value="">' + allText + '</option>' +
        list.map(function (v) { return '<option' + (v === cur ? " selected" : "") + '>' + esc(v) + '</option>'; }).join("") + '</select>';
    }
    var mineLead = D.me.role === "pm" ? "" : (D.me.lead || "");
    return '<div class="filters">' +
      (D.me.role === "pm" ? "" : sel("fLead", "Керівник", S.fLead, Object.keys(leads).sort(uk), "Усі керівники")) +
      sel("fProject", "Проєкт", S.fProject, Object.keys(codes).sort(uk), "Усі проєкти") +
      sel("fPerson", "Людина", S.fPerson, Object.keys(names).sort(uk), "Усі люди") + dirSelect() +
      (mineLead && S.fLead !== mineLead ? '<button class="linkbtn" type="button" data-act="mineonly">лише мої</button>' : "") +
      (filtersOn() ? '<button class="linkbtn" type="button" data-act="nofilter">скинути</button>' : "") + '</div>' + dirFilterNote();
  }

  // ── Спільні шматки розмітки ───────────────────────────
  // Плитки (1.24.0 — кнопки): клік розгортає під ними, з яких рядків складається сума; ще один клік — згортає.
  // withSide: у «Разом» входить і заробіток на стороні (картка людини)
  // by: "month" — рядки місяця; "person" / "project" — таблиця за 12 місяців, згрупована за людьми чи проєктами
  var TILE_NOTE = {
    plan: "Ще не підтверджено.",
    ok: "Години підтверджено, оплати ще не було.",
    paid: "Гроші перераховано.",
    prior: "Виплати ЦППР за роботу в інших місяцях.",
    side: "Зароблене не через ЦППР.",
    bonus: "Скільки людина отримала від колег за допомогу в їхніх проєктах. Для ЦППР це не нова виплата.",
    given: "Частина заробленого, яку людина перерахувала колегам. Віднімається від її суми.",
    cin: "Внески людей на рахунок ЦППР. Віднімаються від суми людини.",
    cout: "Сплачено з рахунку ЦППР за людину: зарплата разом із податками, гонорар чи доплата. Суми людини не змінює.",
    spent: "Гроші з гонорару, які людина витратила на потреби ЦППР чи проєкту. Віднімаються від її суми."
  };
  function tileKey(k) { return [S.tab, S.person, S.project, k].join("|"); }
  function tiles(rows, withSide, by) {
    var st = byStatus(rows), extra = withSide ? st.side + st.bonus + st.given + st.contrib + st.spent : 0;
    var totLabel = withSide && (st.given || st.contrib || st.spent) ? "Отримано фактично, грн" : withSide && (st.side || st.bonus) ? "Разом зі стороннім і доплатами, грн" : "Разом через ЦППР, грн";
    var list = [
      ["plan", "plan", "План", money(st.plan), true],
      ["ok", "ok", "Підтверджено керівником", money(st.ok), true],
      ["paid", "paid", "Оплачено", money(st.paid), true],
      ["prior", "prior", "З інших періодів", money(st.prior), st.prior],
      ["side", "side", "Зароблено на стороні", money(st.side), st.side],
      ["bonus", "bonus", "Доплати від колег", money(st.bonus), st.bonus],
      ["given", "out", "Передано колегам", money(st.given), st.given],
      ["cin", "cin", "Внески в ЦППР", moneyPlus(st.cin), st.cin],
      ["cout", "cpay", "З рахунку ЦППР", money(st.cout), st.cout],
      ["spent", "out", "Витрати на ЦППР", money(st.spent), st.spent],
      ["total", "total", totLabel, money(st.plan + st.ok + st.paid + st.prior + extra), true]
    ].filter(function (t) { return t[4]; });
    var open = list.filter(function (t) { return S.tile === tileKey(t[0]); })[0];
    return '<div class="tiles">' + list.map(function (t) {
      return '<button type="button" class="tile ' + t[1] + '" data-act="tile" data-v="' + t[0] + '" aria-expanded="' + (t === open) + '"' + (t[0] === "cin" || t[0] === "cout" ? ' title="' + esc(CONTRIB_NOTE) + '"' : "") + '><small>' + t[2] + '</small><b>' + t[3] + '</b></button>';
    }).join("") + '</div>' + (open ? tileBox(open, rows, st, withSide, by) : "");
  }
  function tileBox(t, rows, st, withSide, by) {
    var k = t[0], tot = k === "total", contrib = k === "cin" || k === "cout";
    var val = function (r) { return contrib ? shown(r) : (r[R.sum] || 0); };
    var rs = rows.filter(function (r) {
      var b = bucketOf(r);
      if (!val(r)) return false;
      if (tot) return withSide || b === "plan" || b === "ok" || b === "paid" || b === "prior";
      return contrib ? b === "contrib" && (shown(r) > 0) === (k === "cin") : b === k;
    });
    var note = TILE_NOTE[k];
    if (tot) {
      // «внески» у сумі людини — лише плюси «Внеску», зі знаком мінус (st.contrib)
      note = "Складається з: " + [["план", st.plan], ["підтверджено", st.ok], ["оплачено", st.paid], ["з інших періодів", st.prior]].concat(withSide ? [["на стороні", st.side], ["доплати від колег", st.bonus], ["передано колегам", st.given], ["внески в ЦППР", st.contrib], ["витрати на ЦППР", st.spent]] : [])
        .filter(function (x) { return Math.round(x[1]); }).map(function (x) { return x[0] + " " + money(x[1]); }).join("; ") + ".";
      if (!rs.length) note = "";
    }
    var h = '<div class="tilebox ' + t[1] + '"><div class="tbhead"><b>' + t[2] + '</b><span>' + t[3] + '</span><button class="linkbtn" type="button" data-act="tile" data-v="' + k + '">згорнути</button></div>';
    if (!rs.length) return h + '<div class="empty small">Таких записів немає.</div></div>';
    if (by !== "month") {
      var col = by === "project" ? R.project : R.person, names = {};
      rs.forEach(function (r) { names[r[col]] = 1; });
      return h + about(note + " Натисніть на назву — відкриється картка.") +
        matrix(Object.keys(names).sort(uk), function (n) { return rs.filter(function (r) { return r[col] === n; }); }, by === "project" ? "Проєкт" : "Людина", by, by === "project" ? sideTag : null, { net: !contrib, shown: contrib }) + '</div>';
    }
    var hh = rs.some(function (r) { return r[R.hours]; }), one = rs.every(function (r) { return r[R.project] === rs[0][R.project]; }) && (contrib || k === "bonus" || k === "given" || k === "spent" || k === "prior");
    rs.sort(function (a, b) { return uk(a[R.person], b[R.person]) || uk(a[R.project], b[R.project]); });
    var last = tot ? "Стан" : k === "paid" ? "Дата" : "";
    h += about(note + " Натисніть на прізвище — відкриється картка, на " + (one ? "суму" : "проєкт") + " — перейдете до рядка нижче.");
    h += '<div class="tw"><table class="t tilet"><thead><tr><th>Людина</th>' + (one ? "" : '<th class="l">Проєкт</th>') + (hh ? '<th>Години</th>' : "") + '<th>Сума</th>' + (last ? '<th>' + last + '</th>' : "") + '</tr></thead><tbody>' + rs.map(function (r) {
      function go(x) { return '<button class="plink go" type="button" data-act="tilego" data-v="' + r[R.id] + '">' + x + '</button>'; }
      var s = contrib ? moneyPlus(shown(r)) : money(r[R.sum]);
      return '<tr><td><button class="plink" type="button" data-act="person" data-v="' + esc(r[R.person]) + '">' + esc(r[R.person]) + '</button></td>' +
        (one ? "" : '<td class="l">' + go(esc(r[R.project])) + '</td>') + (hh ? '<td>' + (hrs(r[R.hours]) || "–") + '</td>' : "") + '<td>' + (one ? go(s) : s) + '</td>' +
        (tot ? '<td>' + (isSide(r[R.project]) ? "–" : esc(r[R.status])) + '</td>' : last ? '<td>' + (r[R.paid] ? esc(r[R.paid].slice(8, 10) + "." + r[R.paid].slice(5, 7)) : "–") + '</td>' : "") + '</tr>';
    }).join("") + '<tr class="total"><td>Разом</td>' + (one ? "" : '<td></td>') + (hh ? '<td>' + hrs(rs.reduce(function (a, r) { return a + (r[R.hours] || 0); }, 0)) + '</td>' : "") + '<td>' + t[3] + '</td>' + (last ? '<td></td>' : "") + '</tr></tbody></table></div>';
    return h + '</div>';
  }
  // Пояснення таблиці (1.16.0): що це і з чого складаються цифри
  function about(t) { return '<p class="legend about">' + esc(t) + '</p>'; }
  // Пояснення таблиці в картці проєкту чи категорії
  function projAbout(code) {
    var p = project(code);
    if (p.out === "внесок") return CONTRIB_NOTE + " «Разом» — внески мінус виплати з рахунку ЦППР.";
    if (p.out === "передано") return "Частина заробленого, яку людина перерахувала колегам. Віднімається від її суми; у колег це «Доплата».";
    if (p.out === "витрати") return "Гроші з гонорару, які людина витратила на потреби ЦППР чи проєкту. Віднімаються від її суми.";
    if (p.bonus) return "Частина заробленого, яку колеги перерахували людині за допомогу в проєкті. Не через ЦППР, у суми проєктів не входить.";
    if (p.prior) return "Виплати ЦППР за роботу в інших місяцях. Входять у суму людини, у суми проєктів — ні.";
    if (p.side) return "Зароблене не через ЦППР. Входить у суму людини, у суми проєктів — ні.";
    return (isDir() ? "Лише люди Вашої команди. " : "") + "Скільки за цей рік виплачено й заплановано людям у проєкті. Гонорар = години × ставка, зарплата — «на руки», без податків." + (code === "ЦППР" && seesOutRows() ? " Витрати ЦППР з податками — у «Році», «Внески й витрати ЦППР»." : "") + " «Ставка» — остання ставка людини в проєкті, грн за годину. Офіс та Інтернет — витрати, не люди; інших витрат проєкту тут немає.";
  }
  function yearSeg() {
    return '<div class="seg">' + years().map(function (y) {
      return '<button type="button" data-act="year" data-y="' + y + '" aria-pressed="' + (y === S.year) + '">' + y + '</button>';
    }).join("") + '</div>';
  }
  function cell(v, y, m, notes, plus) {
    var c = (v ? "" : "z") + (isCur(y, m) ? " cur" : "") + (notes && notes.length ? " hasnote" : "");
    return '<td class="' + c.trim() + '"' + (notes && notes.length ? ' title="' + esc(notes.join("\n\n")) + '"' : "") + '>' + (v ? (plus ? moneyPlus(v) : money(v)) : "–") + '</td>';
  }
  // Коментарі за рік: перелік під таблицею (на телефоні підказки клітинок не видно). hide — яку назву не повторювати
  function notesBlock(rows, hide) {
    var list = rows.filter(function (r) { return r[R.note]; }).sort(function (a, b) {
      return a[R.month] - b[R.month] || uk(a[R.project], b[R.project]) || uk(a[R.person], b[R.person]);
    });
    if (!list.length) return "";
    return '<div class="block notesblock"><h2>Коментарі <small>' + S.year + ' рік · ' + list.length + '</small></h2><ul class="notes">' + list.map(function (r) {
      var what = [hide === "project" ? "" : r[R.project], hide === "person" ? "" : r[R.person]].filter(String).join(" · ");
      var when = r[R.noteAt] ? String(r[R.noteAt]).slice(8, 10) + "." + String(r[R.noteAt]).slice(5, 7) : "";
      return '<li><span class="nm">' + MSHORT[r[R.month] - 1] + '</span> <b>' + esc(what) + '</b> <span class="nsum">' + amt(r) + '</span>' +
        '<div class="note">' + esc(r[R.note]) + (r[R.noteBy] || when ? '<small> — ' + esc([r[R.noteBy], when].filter(String).join(", ")) + '</small>' : "") + '</div></li>';
    }).join("") + '</ul></div>';
  }
  function noteLabel(r, n) { return [r[R.project], r[R.person]].filter(function (x) { return x !== n; }).join(" · ") + ": " + r[R.note]; }
  function sideTag(code) { var ot = project(code).out; if (ot) return ' <span class="sidetag out">' + outLabel(code) + '</span>'; return isBonus(code) ? ' <span class="sidetag bonus">доплата</span>' : isPrior(code) ? ' <span class="sidetag prior">з інших періодів</span>' : isSide(code) ? ' <span class="sidetag">на стороні</span>' : ""; }
  // Таблиця «рядки × 12 місяців»
  // opt.net — у клітинці те, що рядки змінюють у сумі людини («Отримано фактично»), а не число для показу
  // opt.rate(назва) — ставка, грн/год, окремою колонкою; opt.mark(місяць, сума) — клас для клітинки підсумку
  function matrix(names, pick, firstHead, linkAct, tag, opt) {
    opt = opt || {};
    var ed = opt.edit && S.mxOn ? opt.edit : null;
    var head = '<tr><th>' + esc(firstHead) + '</th>' + (opt.rate ? '<th>Ставка</th>' : "") + MSHORT.map(function (m) { return '<th>' + m + '</th>'; }).join("") + '<th>Разом</th></tr>';
    var tot = new Array(12).fill(0), body = "";
    names.forEach(function (n) {
      // per — що показати в клітинці; eff — що рядок змінює в сумі («Внесок»: показ зі знаком як у файлі, у сумі — див. normRow)
      var rs = pick(n), per = new Array(12).fill(0), eff = new Array(12).fill(0), notes = MSHORT.map(function () { return []; });
      rs.forEach(function (r) { per[r[R.month] - 1] += opt.net ? (r[R.sum] || 0) : shown(r); eff[r[R.month] - 1] += r[R.sum] || 0; if (r[R.note]) notes[r[R.month] - 1].push(noteLabel(r, n)); });
      if (!per.some(Boolean) && !ed) return;
      (opt.shown ? per : eff).forEach(function (v, i) { tot[i] += v; });
      var plus = !opt.net && rs.length > 0 && rs.every(function (r) { return r[R.show] !== undefined; });
      var rt = opt.rate ? opt.rate(n) : null;
      body += '<tr><td>' + (linkAct ? '<button class="plink" type="button" data-act="' + linkAct + '" data-v="' + esc(n) + '">' + esc(n) + '</button>' : esc(n)) + (tag ? tag(n) : "") + '</td>' +
        (opt.rate ? '<td class="rate">' + (rt ? money(rt) : "–") + '</td>' : "") +
        per.map(function (v, i) {
          if (!ed) return cell(v, S.year, i + 1, notes[i], plus);
          var person = ed.person || n, project = ed.project || n;
          return mxCell(person, project, i + 1, rs.filter(function (r) { return r[R.month] === i + 1; })[0]);
        }).join("") + '<td><b>' + (plus ? moneyPlus : money)(per.reduce(function (a, b) { return a + b; }, 0)) + '</b></td></tr>';
    });
    if (!body) return '<div class="empty">За ' + S.year + ' рік записів немає.</div>';
    body += '<tr class="total"><td>Разом</td>' + (opt.rate ? '<td></td>' : "") + tot.map(function (v, i) {
      var c = opt.mark ? opt.mark(i + 1, v) : "";
      return '<td' + (c ? ' class="' + c + '"' : "") + '>' + (v ? (opt.shown ? moneyPlus : money)(v) : "–") + '</td>';
    }).join("") +
      '<td>' + (opt.shown ? moneyPlus : money)(tot.reduce(function (a, b) { return a + b; }, 0)) + '</td></tr>';
    if (opt.after) body += opt.after;
    return '<div class="tw"><table class="t' + (ed ? " mxt" : " m12") + '"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>';
  }

  // ── Вкладка «Місяць» ──────────────────────────────────
  function viewMonth() {
    var y = S.year, m = S.month;
    var all = rowsOf(function (r) { return r[R.year] === y && r[R.month] === m; });
    var shown = all.filter(pass);
    var codes = {};
    shown.forEach(function (r) { codes[r[R.project]] = 1; });
    // порожні блоки — лише там, де людина може щось внести, і якщо не шукають конкретну людину
    if (isDir()) { if (S.dirAdd && !isPastM(y, m)) codes[S.dirAdd] = 1; } // керівник напряму: порожній блок — лише той проєкт, який вибрано внизу
    else if (!S.fPerson && !(hasDirs() && S.fDir)) D.projects.forEach(function (p) { if (p.active && canEditProject(p.code) && passProject(p.code)) codes[p.code] = 1; });
    var list = Object.keys(codes).sort(function (a, b) {
      return (isSide(a) - isSide(b)) || (isMine(b) - isMine(a)) || (project(b).active - project(a).active) || uk(a, b);
    });

    var h = '<div class="bar"><div class="stepper"><button type="button" data-act="prev" aria-label="Попередній місяць">‹</button><b>' +
      MONTHS[m - 1] + " " + y + '</b><button type="button" data-act="next" aria-label="Наступний місяць">›</button></div></div>' +
      filterBar(all) + tiles(shown, false, "month");
    if (isLead() && mine().length) {
      h += '<div class="hint">Впишіть години або гроші — друге порахується само за ставкою. Потім натисніть «Підтвердити години».</div>';
    }
    if (isDir()) {
      var team = (D.me.dirs || []).join(", ");
      h += '<div class="hint">' + (!team ? "Вашого прізвища немає в колонці «Керівник» аркуша «Напрями» — напишіть Миколі Степанову." : isPastM(y, m) ? "Минулий місяць — лише перегляд." :
        "Ваша команда: " + esc(team) + ". Змінюйте години або гроші — друге порахується само за ставкою. Місяць підтверджує керівник проєкту: після Вашої зміни він підтвердить ще раз.") + '</div>';
    }
    var addTo = isDir() && !isPastM(y, m) && (D.me.dirs || []).length ? '<div class="bar"><select class="pick" id="dirAdd" aria-label="Додати людину в інший проєкт"><option value="">+ додати людину в інший проєкт…</option>' +
      D.projects.filter(function (p) { return p.active && canEditProject(p.code) && (!codes[p.code] || p.code === S.dirAdd); }).map(function (p) { return p.code; }).sort(uk).map(function (c) { return '<option' + (c === S.dirAdd ? " selected" : "") + '>' + esc(c) + '</option>'; }).join("") + '</select></div>' : "";
    if (!list.length) return h + '<div class="empty">За цей місяць записів немає.</div>' + addTo;
    h += about("Кожен блок — проєкт: хто працює, скільки годин і яка сума за місяць. Гонорар = години × ставка. Число в заголовку блоку — разом за всіма його людьми." + (isDir() ? " Тут — лише люди Вашої команди." : ""));
    h += loadOverBlock(y, m);
    var hasNet = shown.some(function (r) { return r[R.kind] === "ЗП"; });

    list.forEach(function (code) {
      var p = project(code), rows = shown.filter(function (r) { return r[R.project] === code; })
        .sort(function (a, b) { return uk(a[R.person], b[R.person]); });
      var edit = canEditProject(code) && !(isDir() && (isPastM(y, m) || !p.active));
      h += '<div class="block" data-project="' + esc(code) + '"><h2>' + esc(code) +
        (isMine(code) ? ' <span class="mine">мій</span>' : "") + sideTag(code) +
        (hasBud(code) ? budTag(code) : lineUse(code).over.length ? ' <button class="overtag" type="button" data-act="project" data-v="' + esc(code) + '">перевищення бюджету: ' + lineUse(code).over.length + '</button>' : "") +
        (p.leads.length ? ' <small>керівник: ' + esc(p.leads.join(", ")) + '</small>' : "") +
        '<span class="sum">' + (p.out === "внесок" ? moneyPlus(sumShown(rows)) : money(sum(rows))) + '</span></h2>';
      if (p.out) h += '<div class="sidenote">' + (p.out === "передано" ? "Частина заробленого, яку людина перерахувала колегам (у них це «Доплата»); завжди віднімається." : p.out === "витрати" ? "Гроші з гонорару, які людина сама витратила на потреби ЦППР чи проєкту (реклама, сервіси, обладнання); завжди віднімаються." : "Плюс — внесок людини на рахунок ЦППР (віднімається від її суми). Мінус — сплачено з рахунку ЦППР за людину: зарплата разом із податками (ПДФО, військовий збір, ЄСВ), гонорар чи доплата (суми людини не змінює: те, що вона отримала «на руки», вже є в рядках проєкту «ЦППР»).") + ' Так видно, скільки людина отримала фактично. Ведеться у файлі «Виплати».</div>';
      else if (p.bonus) h += '<div class="sidenote">Частина заробленого колегами в проєктах, яку вони перераховують людині, що допомагала без договору в проєкті. Не через ЦППР; зараховується до загальної виплати людини й у рамки гонорару.</div>';
      else if (p.prior) h += '<div class="sidenote">Виплати за роботу в інших періодах. Зараховуються до загальної виплати людини; підтвердження й оплати тут немає.</div>';
      else if (p.side) h += '<div class="sidenote">Зароблене не через ЦППР. Зараховується до загальної виплати людини.</div>';
      if (!rows.length) h += '<div class="empty small">Ще нікого не внесено.</div>';
      else h += '<div class="rowhead"><span></span><span>години</span><span>гривні</span></div>';
      rows.forEach(function (r) { h += rowHtml(r); });
      if (edit && !S.fPerson) h += addRowHtml(code, all.filter(function (r) { return r[R.project] === code; }));
      if (hasBud(code)) h += '<div class="budlivewrap">' + budLive(code) + '</div>';
      var nPlan = p.side ? 0 : rows.filter(function (r) { return r[R.status] === ST.plan && canConfirmRow(r); }).length;
      var nOk = p.side ? 0 : rows.filter(function (r) { return r[R.status] === ST.ok; }).length;
      var nSal = p.side || isDir() || canAll() ? 0 : rows.filter(function (r) { return r[R.status] === ST.plan && isSalary(r); }).length;
      if ((edit && nPlan) || (canAll() && nOk) || (edit && nSal)) {
        h += '<div class="foot">';
        if (edit && nPlan) h += '<button class="btn primary" type="button" data-act="confirm" data-v="' + esc(code) + '">' + (p.bonus ? "Підтвердити доплати" : "Підтвердити години") + ' (' + nPlan + ')</button>';
        if (canAll() && nOk) h += '<button class="btn good" type="button" data-act="pay" data-v="' + esc(code) + '">Позначити оплаченим (' + nOk + ')</button>';
        if (edit && nSal) h += '<small class="salnote">Зарплату штатних (' + nSal + ') підтверджує виконавчий директор.</small>';
        h += '</div>';
      }
      h += '</div>';
    });
    if (hasNet) h += '<p class="legend">' + NET_NOTE + '</p>';
    return h + addTo;
  }

  // Що показати в полях рядка з урахуванням незбережених змін
  function live(r, d) {
    var rate = d && d.rate !== undefined && d.rate !== "" ? parseNum(d.rate) : r[R.rate];
    var o = { hours: hrs(r[R.hours]), sum: sumStr(r[R.sum]), rate: rate };
    if (!d) return o;
    if (d.mode === "sum") {
      o.sum = d.sum;
      var s = parseNum(d.sum);
      o.hours = d.sum === "" ? "" : (isFinite(s) && rate > 0 ? hrs(round2(s / rate)) : o.hours);
    } else {
      var hv = d.hours !== undefined ? d.hours : o.hours;
      o.hours = hv;
      var n = parseNum(hv);
      if (d.hours !== undefined || d.rate !== undefined) o.sum = hv === "" ? o.sum : (isFinite(n) && rate > 0 ? sumStr(round2(n * rate)) : o.sum);
    }
    return o;
  }

  function rowHtml(r) {
    var id = r[R.id], d = dirty[id], edit = canEditRow(r), side = isSide(r[R.project]), v = live(r, d);
    var bon = isBonus(r[R.project]) || isOut(r[R.project]), ex = isExpense(r[R.person]) || bon;
    var h = '<div class="row" data-id="' + id + '"><div class="who"><b>' + esc(r[R.person]) + '</b><small>' +
      (isOut(r[R.project]) ? rowOutLabel(r) : bon ? "доплата від колег, лише сума" : ex ? "витрати" : r[R.rate] ? money(r[R.rate]) + " грн/год" : "без ставки") + (r[R.kind] === "ЗП" ? ' · <span title="' + esc(NET_NOTE) + '">зарплата, чиста</span>' : "") +
      (side ? "" : ' <span class="st ' + (ST_CLASS[r[R.status]] || "plan") + '">' + esc(r[R.status]) +
        (r[R.paid] ? " " + esc(r[R.paid].slice(8, 10) + "." + r[R.paid].slice(5, 7)) : "") + '</span>') +
      lineNote(r) + '</small></div>';
    if (edit) {
      h += (ex ? '<div class="hh">–</div>' : '<input class="h' + (d ? " dirty" : "") + '" type="text" inputmode="decimal" autocomplete="off" aria-label="Години: ' + esc(r[R.person]) + '" data-f="hours" value="' + esc(v.hours) + '" placeholder="год">') +
        '<input class="s' + (d ? " dirty" : "") + '" type="text" inputmode="decimal" autocomplete="off" aria-label="Гривні: ' + esc(r[R.person]) + '" data-f="sum" value="' + esc(v.sum) + '" placeholder="грн">';
    } else {
      h += '<div class="hh">' + (hrs(r[R.hours]) || "–") + '</div><div class="amt">' + amt(r) + '</div>';
    }
    h += '<div class="ovnote">' + overNote(r) + '</div>' + noteHtml(r);
    if (canAll() && !isOut(r[R.project])) {
      h += '<div class="rowtools">';
      if (S.open[id]) {
        h += (isBonus(r[R.project]) || isExpense(r[R.person]) ? "" : '<label>ставка <input type="text" inputmode="decimal" data-f="rate" value="' + esc(d && d.rate !== undefined ? d.rate : (r[R.rate] || "")) + '"></label>') +
          (optLines(r[R.project]).length ? '<select data-f="line" aria-label="Стаття бюджету">' + lineOptions(r[R.project], r[R.line], "без статті") + '</select>' : "") +
          (side ? "" : '<select data-f="status" aria-label="Статус">' + [ST.plan, ST.ok, ST.paid].map(function (s) {
            return '<option' + (s === r[R.status] ? " selected" : "") + '>' + s + '</option>';
          }).join("") + '</select>') +
          (r[R.status] !== ST.paid || side ? '<button class="linkbtn danger" type="button" data-act="remove">вилучити</button>' : "") +
          '<button class="linkbtn" type="button" data-act="more">згорнути</button>';
      } else {
        h += '<button class="linkbtn" type="button" data-act="more">' + (isBonus(r[R.project]) ? "ще" : side ? "змінити ставку" : "змінити ставку, статтю, статус") + '</button>';
      }
      if (!S.noteOpen[id]) h += noteBtn(r);
      h += '</div>';
    } else if (canNote(r) && !S.noteOpen[id]) {
      h += '<div class="rowtools">' + noteBtn(r) + '</div>';
    }
    return h + '</div>';
  }

  // Коментар під рядком: текст, хто й коли; редагування — членам правління, фінансам, адміну й керівнику свого проєкту
  function noteBtn(r) { return '<button class="linkbtn" type="button" data-act="note">' + (r[R.note] ? "змінити коментар" : "коментар") + '</button>'; }
  function noteHtml(r) {
    var id = r[R.id];
    if (S.noteOpen[id]) {
      return '<div class="noteedit"><textarea data-n="note" maxlength="1000" rows="3" aria-label="Коментар: ' + esc(r[R.person]) + '" placeholder="Коментар до виплати">' + esc(r[R.note] || "") + '</textarea>' +
        '<div><button class="btn primary" type="button" data-act="notesave">Зберегти коментар</button> <button class="linkbtn" type="button" data-act="note">скасувати</button></div></div>';
    }
    if (!r[R.note]) return "";
    var when = r[R.noteAt] ? String(r[R.noteAt]).slice(8, 10) + "." + String(r[R.noteAt]).slice(5, 7) : "";
    return '<div class="note">' + esc(r[R.note]) + (r[R.noteBy] || when ? '<small> — ' + esc([r[R.noteBy], when].filter(String).join(", ")) + '</small>' : "") + '</div>';
  }

  // Підпис статті в рядку; якщо за статтею перевищення — червоним, на скільки
  function lineNote(r) {
    if (hasBud(r[R.project])) return isSide(r[R.project]) ? "" : budChip(r);
    if (isSide(r[R.project]) || !linesOf(r[R.project]).length) return "";
    if (!r[R.line]) return ' <span class="linecode none">без статті</span>';
    var s = lineUse(r[R.project]).by[r[R.line]];
    return ' <span class="linecode' + (s && s.over ? " over" : "") + '">ст. ' + esc(r[R.line]) + (s && s.over ? ": перевищення " + money(-s.left) : "") + '</span>';
  }
  // Статті для вибору: з бюджету проєкту, якщо він є в системі; інакше — зі старого аркуша «Статті»
  function optLines(code) { var P = bud(code); return P ? P.lines.map(function (l) { return { code: l.c, name: l.n }; }) : linesOf(code); }
  function lineOptions(code, cur, first) {
    return '<option value="">' + first + '</option>' + optLines(code).map(function (l) {
      return '<option value="' + esc(l.code) + '"' + (l.code === cur ? " selected" : "") + '>' + esc(l.code + " " + l.name) + '</option>';
    }).join("");
  }

  function addRowHtml(code, rows) {
    var have = {};
    rows.forEach(function (r) { have[r[R.person]] = 1; });
    var opts = D.people.filter(function (p) { return p.active && !have[p.name]; })
      .sort(function (a, b) { return uk(a.name, b.name); })
      .map(function (p) { return '<option>' + esc(p.name) + '</option>'; }).join("");
    if (!opts) return "";
    return '<div class="addrow"><select aria-label="Додати людину"><option value="">+ додати людину…</option>' + opts + '</select>' +
      (optLines(code).length ? '<select data-add="line" aria-label="Стаття бюджету">' + lineOptions(code, "", "стаття: як минулого разу") + '</select>' : "") +
      (isBonus(code) ? '<input type="hidden" data-add="hours" value="">' : '<input type="text" inputmode="decimal" placeholder="год" aria-label="Години" data-add="hours">') +
      '<input type="text" inputmode="decimal" placeholder="' + (isBonus(code) ? "грн" : "або грн") + '" aria-label="Гривні" data-add="sum">' +
      '<button class="btn" type="button" data-act="add">Додати</button></div>';
  }

  // ── Вкладка «Люди» ────────────────────────────────────
  function viewPeople() {
    var yr = rowsOf(function (r) { return r[R.year] === S.year; });
    if (S.person) {
      var pr = (S.mxOn ? liveRows() : D.rows).filter(function (r) { return r[R.year] === S.year && r[R.person] === S.person; });
      var pi = personInfo(S.person), extra = S.mxOn ? S.mxAdd["person|" + S.person] || [] : [];
      if (isExpense(S.person)) {
        var ecodes = {}; pr.forEach(function (r) { ecodes[r[R.project]] = 1; }); extra.forEach(function (c) { ecodes[c] = 1; });
        return '<div class="bar"><button class="btn" type="button" data-act="back">‹ Усі люди</button>' + yearSeg() + '</div>' +
          '<div class="block"><h2>' + esc(S.person) + ' <small>витрати · ' + S.year + ' рік, грн</small></h2>' + dirCard(S.person) + tilesWrap(pr, false, "project") + mxBar("person", ecodes) +
          about("Витрати ЦППР за проєктами, з яких вони оплачуються, і місяцями. Це не виплати людям, тому ставки й годин немає.") +
          matrix(Object.keys(ecodes).sort(uk), function (c) { return pr.filter(function (r) { return r[R.project] === c; }); }, "Проєкт", "project", null, { edit: { person: S.person } }) + '</div>' + notesBlock(pr, "person");
      }
      var codes = {}; pr.forEach(function (r) { codes[r[R.project]] = 1; }); extra.forEach(function (c) { codes[c] = 1; });
      var hoursPer = new Array(12).fill(0), loadPer = new Array(12).fill(0);
      pr.forEach(function (r) { hoursPer[r[R.month] - 1] += r[R.hours] || 0; if (!isSide(r[R.project])) loadPer[r[R.month] - 1] += r[R.hours] || 0; });
      return '<div class="bar"><button class="btn" type="button" data-act="back">‹ Усі люди</button>' + yearSeg() + '</div>' +
        '<div class="block"><h2>' + esc(S.person) + ' <small>' + S.year + ' рік, грн</small>' +
        (mmText(pi) ? '<span class="mm">' + mmText(pi) + '</span>' : "") + '</h2>' + dirCard(S.person) +
        tilesWrap(pr, true, "project") + mxBar("person", codes) +
        about("Усі суми людини за рік: проєкти ЦППР, а нижче — інші періоди, заробіток на стороні, доплати" + (seesOutRows() ? ", передане колегам, внески й витрати" : "") + ", якщо вони є. Гонорар = години × ставка, зарплата — «на руки», без податків. Рядок «Разом» — " + (seesOutRows() ? "отримано фактично: усе отримане мінус передане колегам, внески й витрати на ЦППР." : "усе разом, зі стороннім і доплатами.")) +
        matrix(Object.keys(codes).sort(function (a, b) { return (isSide(a) - isSide(b)) || uk(a, b); }),
          function (c) { return pr.filter(function (r) { return r[R.project] === c; }); }, "Проєкт", "project", sideTag,
          { rate: function (c) { return isSide(c) ? null : rateIn(S.person, c); }, mark: function (m, v) { return mmClass(pi, v); }, edit: { person: S.person },
            after: '<tr class="hours"><td>Годин</td><td></td>' + hoursPer.map(function (v) { return '<td class="' + (v ? "" : "z") + '">' + (v ? hrs(v) : "–") + '</td>'; }).join("") +
              '<td><b>' + hrs(hoursPer.reduce(function (a, b) { return a + b; }, 0)) + '</b></td></tr>' +
              '<tr class="hours"><td>Норма годин</td><td></td>' + hoursPer.map(function (v, i) { return '<td>' + norm(S.year, i + 1) + '</td>'; }).join("") + '<td>' + MSHORT.reduce(function (a, _, i) { return a + norm(S.year, i + 1); }, 0) + '</td></tr>' +
              '<tr class="hours"><td>Залучення</td><td></td>' + loadPer.map(function (v, i) { return loadCell(v, "", S.year, i + 1, S.person); }).join("") + '<td></td></tr>' }) +
        '<p class="legend" style="padding:6px 12px 0">Залучення — години в проєктах ЦППР ÷ норма годин місяця (робочі дні × 8); понад 100% — червоним.' + (D.me.role === "pm" ? " Тут — лише години у Ваших проєктах; червоним — також якщо понад 100% виходить разом з іншими проєктами." : "") + ' ' + (pr.some(function (r) { return r[R.kind] === "ЗП"; }) ? NET_NOTE : "") + '</p>' +
        (pr.some(function (r) { return r[R.show] !== undefined; }) ? '<p class="legend" style="padding:6px 12px 0">' + CONTRIB_NOTE + '</p>' : "") +
        (pi.min || pi.max ? '<p class="legend" style="padding:6px 12px 0"><span class="below">жовтим</span> — місяць нижче мінімального гонорару, <span class="above">червоним</span> — вище максимального. Ураховано заробіток на стороні, доплати від колег і виплати з інших періодів' + (seesOutRows() ? ", мінус передане колегам і внески — тобто отримано фактично" : "") + '.</p>' : "") +
'</div>' + notesBlock(pr, "person");
    }
    var tot = {};
    yr.forEach(function (r) { tot[r[R.person]] = (tot[r[R.person]] || 0) + (r[R.sum] || 0); });
    var q = S.q.toLowerCase(), ls = S.listSort.people;
    var key = function (n) { return ls === "sum" ? monthTotal(n, S.year, S.month) : ls === "load" ? monthHours(n, S.year, S.month) : 0; };
    if (hasDirs()) D.people.forEach(function (p) { if (p.active && !(p.name in tot) && S.fDir && S.fDir !== "-") tot[p.name] = 0; }); // людина напряму без виплат цього року — теж у списку
    var names = Object.keys(tot).filter(function (n) { return (!q || n.toLowerCase().indexOf(q) >= 0) && passDir(n); })
      .sort(function (a, b) { return (isExpense(a) - isExpense(b)) || (key(b) - key(a)) || uk(a, b); });
    return '<div class="bar">' + yearSeg() + listSortSeg("people", [["name", "за прізвищем"], ["sum", "за сумою"], ["load", "за залученням"]]) + '</div>' +
      (hasDirs() ? '<div class="filters">' + dirSelect() + (S.fDir ? '<button class="linkbtn" type="button" data-act="nodir">усі напрями</button>' : "") + '</div>' : "") +
      '<input class="pick" id="q" type="search" autocomplete="off" placeholder="Пошук за прізвищем" value="' + esc(S.q) + '" style="margin-bottom:12px">' +
      (names.length ? '<p class="legend">Сума за ' + MONTHS[S.month - 1].toLowerCase() + ' ' + S.year + ' (' + (seesOutRows() ? "отримано фактично: разом зі стороннім і доплатами, мінус передане колегам і внески" : "разом зі стороннім і доплатами") + '), % залучення (години ÷ ' + norm(S.year, S.month) + ' год норми місяця) і рамки гонорару «мін – макс». Клік — картка людини.</p>' +
        '<p class="legend keys"><span class="below">жовтим</span> — сума за місяць нижча за мінімальний гонорар · <span class="above">червоним</span> — вища за максимальний · <span class="over">червоний %</span> — залучення понад 100% · без кольору — у межах рамок або рамок не задано</p><div class="list">' + names.map(function (n) {
        var p = personInfo(n), v = monthTotal(n, S.year, S.month), c = mmClass(p, v);
        var lp = isExpense(n) ? 0 : loadPct(monthHours(n, S.year, S.month), S.year, S.month);
        return '<button class="item person" type="button" data-act="person" data-v="' + esc(n) + '"><b>' + esc(n) + '</b><span class="' + c + '">' + (v ? money(v) : "–") + '</span>' +
          (lp ? '<em class="' + (lp > 100 || (lp && overFlag(n, S.year, S.month)) ? "over" : "") + '">' + lp + '%</em>' : "") + (isExpense(n) ? '<em>витрати</em>' : "") +
          (p.min || p.max ? '<small>' + (p.min ? money(p.min) : "–") + ' – ' + (p.max ? money(p.max) : "–") + '</small>' : "") +
          (hasDirs() && dirsOf(n).length ? '<span class="dirs">' + dirTags(n) + '</span>' : "") + '</button>';
      }).join("") + '</div>' + (hasDirs() && S.fDir ? '<p class="legend">У напрямі: ' + names.length + '. Сума за місяць — разом з усіма проєктами людини.</p>' : "") : '<div class="empty">Нікого не знайдено.</div>');
  }
  function personInfo(name) { return D.people.filter(function (p) { return p.name === name; })[0] || {}; }
  // Витрати (Офіс, Інтернет) — не люди: без ставки, годин, залучення і рамок гонорару
  function isExpense(name) { var p = personInfo(name); return !!p.expense || name === "Офіс" || name === "Інтернет"; }
  // Остання ставка людини в проєкті (за рік, що відкритий; якщо немає — за будь-який)
  function rateIn(person, code) {
    var best = null, ym = -1;
    D.rows.forEach(function (r) {
      if (r[R.person] !== person || r[R.project] !== code || !r[R.rate]) return;
      var k = (r[R.year] === S.year ? 100000 : 0) + r[R.year] * 12 + r[R.month];
      if (k > ym) { ym = k; best = r[R.rate]; }
    });
    return best;
  }
  // Усе, що людина отримує за місяць, зокрема заробіток на стороні
  function monthTotal(person, y, m) {
    return D.rows.reduce(function (a, r) { return a + (r[R.person] === person && r[R.year] === y && r[R.month] === m ? r[R.sum] || 0 : 0); }, 0);
  }
  // Години людини за місяць у роботі через ЦППР (без заробітку на стороні)
  function monthHours(person, y, m) {
    return D.rows.reduce(function (a, r) { return a + (r[R.person] === person && r[R.year] === y && r[R.month] === m && !isSide(r[R.project]) ? r[R.hours] || 0 : 0); }, 0);
  }
  // Норма годин місяця: з аркуша «Норма годин», інакше робочі дні × 8 (свята під час воєнного стану — робочі)
  function norm(y, m) {
    var n = D.norms && D.norms[y + "-" + m];
    if (n) return n;
    var d = new Date(y, m - 1, 1), c = 0;
    while (d.getMonth() === m - 1) { if (d.getDay() % 6) c++; d.setDate(d.getDate() + 1); }
    return c * 8;
  }
  function loadPct(h, y, m) { return h ? Math.round(h / (m ? norm(y, m) : y) * 100) : 0; }
  function loadCell(h, extra, y, m, person) {
    var p = loadPct(h, y, m), fl = !!(p && person && overFlag(person, y, m));
    return '<td' + (fl ? ' title="Разом з іншими проєктами — понад 100%"' : "") + ' class="' + (!p ? "z" : p > 100 || fl ? "over" : "") + (extra ? " " + extra : "") + '">' + (p ? p + "%" : "–") + '</td>';
  }
  // ── Понад 100% (1.21.0): попередження, а не заборона. Поточний і майбутні місяці ──
  // Керівник проєкту чужих рядків не має: сервер дає йому лише позначку [рік, місяць, людина] без відсотка
  function overFlag(person, y, m) { return (D.over || []).some(function (o) { return o[0] === y && o[1] === m && o[2] === person; }); }
  // Години людини за місяць з урахуванням незбережених змін у «Місяці»
  function monthHoursLive(person, y, m) {
    return D.rows.reduce(function (a, r) {
      if (r[R.person] !== person || r[R.year] !== y || r[R.month] !== m || isSide(r[R.project])) return a;
      var d = dirty[r[R.id]], h = d ? parseNum(live(r, d).hours) : r[R.hours];
      return a + (h > 0 ? h : 0);
    }, 0);
  }
  function overNote(r) {
    var y = r[R.year], m = r[R.month], n = r[R.person];
    if (isPastM(y, m) || isSide(r[R.project]) || isExpense(n)) return "";
    var h = monthHoursLive(n, y, m), p = loadPct(h, y, m), pm = D.me.role === "pm";
    if (!(p > 100) && !(pm && overFlag(n, y, m))) return "";
    return '<b>' + (pm ? "Разом з іншими проєктами — понад 100% робочого часу." : "Разом за всіма проєктами — " + p + "% (" + hrs(h) + " із " + norm(y, m) + " год).") + '</b>' +
      (canEditRow(r) ? " Нічого страшного: вписуйте, скільки потрібно, потім узгодимо й поправимо." : "");
  }
  function overRefresh() {
    Array.prototype.forEach.call(document.querySelectorAll(".row .ovnote"), function (el) {
      var r = rowById(+el.closest(".row").getAttribute("data-id")); if (r) el.innerHTML = overNote(r);
    });
  }
  // Адмінові: хто за цей місяць має понад 100% і в яких проєктах — кого з керівників перепитати
  function loadOverBlock(y, m) {
    if (D.me.role !== "admin" || isPastM(y, m)) return "";
    var names = {}; D.rows.forEach(function (r) { if (r[R.year] === y && r[R.month] === m && !isSide(r[R.project]) && !isExpense(r[R.person]) && (!S.fPerson || r[R.person] === S.fPerson)) names[r[R.person]] = 1; });
    var list = Object.keys(names).map(function (n) { var h = monthHours(n, y, m); return { n: n, h: h, p: loadPct(h, y, m) }; }).filter(function (x) { return x.p > 100; })
      .sort(function (a, b) { return b.p - a.p || uk(a.n, b.n); });
    if (!list.length) return "";
    return '<div class="block ovblock"><h2>Понад 100% <small>' + MONTHS[m - 1].toLowerCase() + " " + y + ' · людей: ' + list.length + ' · за всіма проєктами</small></h2>' +
      about("У кого годин у проєктах ЦППР більше за норму місяця (" + norm(y, m) + " год) — перепитати керівників, де зменшити. Для кожного проєкту — години й керівник. Незбережені зміни не враховано.") +
      '<ul class="ovlist">' + list.map(function (x) {
        var rs = D.rows.filter(function (r) { return r[R.year] === y && r[R.month] === m && r[R.person] === x.n && !isSide(r[R.project]) && r[R.hours] > 0; }).sort(function (a, b) { return b[R.hours] - a[R.hours]; });
        return '<li><button class="plink" type="button" data-act="person" data-v="' + esc(x.n) + '">' + esc(x.n) + '</button> <b class="ovp">' + x.p + '%</b> <small>' + hrs(x.h) + " год, зайвих " + hrs(round2(x.h - norm(y, m))) + '</small><div>' +
          rs.map(function (r) { var l = project(r[R.project]).leads; return esc(r[R.project]) + " — " + hrs(r[R.hours]) + " год" + (l.length ? " (" + esc(l.join(", ")) + ")" : ""); }).join(" · ") + '</div></li>';
      }).join("") + '</ul></div>';
  }
  function mmClass(p, v) {
    if (!v) return "";
    if (p.min && v < p.min) return "below";
    if (p.max && v > p.max) return "above";
    return "";
  }
  // ── Правка сум у картках ──────────────────────────────
  function mxKey(y, m, person, project) { return [y, m, person, project].join("|"); }
  function mxParse(k) { var a = k.split("|"); return { year: +a[0], month: +a[1], person: a[2], project: a.slice(3).join("|") }; }
  function mxRow(p) { return D.rows.filter(function (r) { return r[R.year] === p.year && r[R.month] === p.month && r[R.person] === p.person && r[R.project] === p.project; })[0]; }
  // Рядки з урахуванням незбережених сум (для підсумків, рамок гонорару й залучення в картці)
  function liveRows() {
    if (!Object.keys(mx).length) return D.rows;
    var seen = {}, out = D.rows.map(function (r) {
      var k = mxKey(r[R.year], r[R.month], r[R.person], r[R.project]);
      if (mx[k] === undefined || seen[k]) return r;
      seen[k] = 1;
      var c = r.slice(), v = String(mx[k]).trim() === "" ? 0 : parseNum(mx[k]);
      c[R.sum] = isFinite(v) ? v : 0;
      if (c[R.rate] && isFinite(v)) c[R.hours] = round2(v / c[R.rate]);
      return c;
    });
    var nid = -1;
    Object.keys(mx).forEach(function (k) {
      if (seen[k]) return;
      var p = mxParse(k), v = parseNum(mx[k]);
      if (!(v > 0)) return;
      var rate = isExpense(p.person) || isSide(p.project) ? null : rateIn(p.person, p.project) || personInfo(p.person).rate || null;
      out.push([nid--, p.year, p.month, p.person, p.project, rate, rate ? round2(v / rate) : null, v, ST.plan, "", "", "", "", "", ""]);
    });
    return out;
  }
  function canEditCell(person, project, r, m) { if (isDir() && isPastM(S.year, m)) return false; return r ? (r[R.id] < 0 ? canEditProject(project) : canEditRow(r)) : canEditProject(project); }
  function canMxAny() { return D.me.role !== "viewer" && (canAll() || isDir() || mine().length > 0 || D.me.role === "board"); }
  function mxHoursText(sumV, rate) {
    if (!rate || !(sumV > 0)) return { t: "", frac: false };
    var h = round2(sumV / rate);
    return { t: hrs(h) + " год", frac: Math.abs(h - Math.round(h)) > 0.001 };
  }
  // Клітинка для правки: сума + години під нею (неціле число годин — помаранчевим)
  function mxCell(person, project, m, r) {
    var k = mxKey(S.year, m, person, project);
    if (!canEditCell(person, project, r, m)) {
      return '<td class="ro' + (r && r[R.status] === ST.paid ? " paid" : "") + '" title="' + (r && r[R.status] === ST.paid ? "Оплачено — змінює Інеса" : isDir() ? "Минулий місяць" : "Не ваш проєкт") + '">' + (r && shown(r) ? amt(r) : "–") + '</td>';
    }
    var real = mxRow({ year: S.year, month: m, person: person, project: project });
    var orig = real ? sumStr(real[R.sum]) : "";
    var v = mx[k] !== undefined ? mx[k] : orig;
    var rate = isExpense(person) || isSide(project) ? null : (real && real[R.rate]) || rateIn(person, project) || personInfo(person).rate || null;
    var ht = mxHoursText(parseNum(v), rate);
    return '<td class="ed' + (mx[k] !== undefined ? " dirty" : "") + '"><input class="mx" type="text" inputmode="decimal" autocomplete="off" data-k="' + esc(k) + '" data-o="' + esc(orig) + '" data-rate="' + (rate || "") + '" value="' + esc(v) + '" aria-label="' + esc(person + ", " + project + ", " + MSHORT[m - 1]) + '">' +
      '<small class="mh' + (ht.frac ? " frac" : "") + '"' + (ht.frac ? ' title="Неціле число годин"' : "") + '>' + ht.t + '</small></td>';
  }
  function mxBar(kind, have) {
    if (!canMxAny()) return "";
    return '<div class="mxbar">' + (S.mxOn
      ? '<span>Правка сум: впишіть гривні — години рахуються за ставкою. ' + (canAll() ? "Можна й минулі, й оплачені місяці." : isDir() ? "Поточний і наступні місяці, поки не оплачено." : "Оплачене змінює Інеса.") + '</span>' + mxAddRow(kind, have || {}) + '<button class="btn primary" type="button" data-act="mxoff">✓ Готово</button>'
      : '<button class="btn edit" type="button" data-act="mxon">✎ Редагувати суми</button>') + '</div>';
  }
  function mxAddRow(kind, have) {
    var opts;
    if (kind === "person") opts = D.projects.filter(function (p) { return p.active && canEditProject(p.code) && !have[p.code]; }).map(function (p) { return p.code; });
    else opts = D.people.filter(function (p) { return p.active && !have[p.name]; }).map(function (p) { return p.name; });
    if (kind === "project" && !canEditProject(S.project)) return "";
    if (!opts.length) return "";
    return '<select class="mxadd" data-mxadd="' + kind + '" aria-label="Додати"><option value="">+ ' + (kind === "person" ? "додати проєкт" : "додати людину") + '…</option>' +
      opts.sort(uk).map(function (o) { return '<option>' + esc(o) + '</option>'; }).join("") + '</select>';
  }

  function mmText(p) {
    if (!p.min && !p.max) return "";
    return "гонорар на місяць: мін " + (p.min ? money(p.min) : "–") + " · макс " + (p.max ? money(p.max) : "–");
  }
  function listSortSeg(list, opts) {
    return '<div class="seg">' + opts.map(function (o) {
      return '<button type="button" data-act="lsort" data-l="' + list + '" data-v="' + o[0] + '" aria-pressed="' + (S.listSort[list] === o[0]) + '">' + o[1] + '</button>';
    }).join("") + '</div>';
  }
  function tilesWrap(rows, withSide, by) { return '<div style="padding:10px 12px 0">' + tiles(rows, withSide, by) + '</div>'; }

  // ── Вкладка «Проєкти» ─────────────────────────────────
  function viewProjects() {
    var yr = rowsOf(function (r) { return r[R.year] === S.year; });
    if (S.project) {
      var code = S.project, p = project(code);
      var pr = (S.mxOn ? liveRows() : D.rows).filter(function (r) { return r[R.year] === S.year && r[R.project] === code; });
      var names = {}; pr.forEach(function (r) { names[r[R.person]] = 1; });
      if (S.mxOn) (S.mxAdd["project|" + code] || []).forEach(function (n) { names[n] = 1; });
      var h = '<div class="bar"><button class="btn" type="button" data-act="back">‹ Усі проєкти</button>' + yearSeg() + '</div>' +
        '<div class="block"><h2>' + esc(code) + sideTag(code) + (p.leads.length ? ' <small>керівник: ' + esc(p.leads.join(", ")) + '</small>' : "") +
        ' <small>' + S.year + ' рік, грн</small></h2>' + tilesWrap(pr, true, "person") + (canEditProject(code) || canAll() ? mxBar("project", names) : "") + about(projAbout(code)) +
        matrix(Object.keys(names).sort(uk), function (n) { return pr.filter(function (r) { return r[R.person] === n; }); }, "Людина", "person", null,
          { rate: function (n) { return isSide(code) || isExpense(n) ? null : rateIn(n, code); }, edit: { project: code }, shown: isContrib(code) }) + '</div>' +
        (hasBud(code) ? (S.mxOn ? budLive(code) : "") + budBlock(code, S.mxOn ? liveRows() : D.rows) : "") + notesBlock(pr, "project") + (hasBud(code) ? "" : linesTable(code));
      var bs = D.budgets.filter(function (b) { return b.project === code; });
      if (bs.length) {
        h += '<div class="block"><h2>Бюджет на людину <small>план і факт разом</small></h2>' + about("Скільки людині виділено в проєкті за період і скільки з цього використано (оплачене, підтверджене й план). «Залишок» = бюджет − використано.") + '<div class="tw"><table class="t"><thead><tr><th>Людина</th><th>Період</th><th>Бюджет</th><th>Використано</th><th>Залишок</th></tr></thead><tbody>';
        bs.forEach(function (b) {
          var used = sum(D.rows.filter(function (r) {
            if (r[R.project] !== code || r[R.person] !== b.person) return false;
            var ym = r[R.year] + "-" + (r[R.month] < 10 ? "0" : "") + r[R.month];
            return (!b.from || ym >= b.from) && (!b.to || ym <= b.to);
          }));
          var left = b.budget - used;
          h += '<tr><td>' + esc(b.person) + '</td><td>' + esc(b.from || b.to ? (b.from || "…") + " – " + (b.to || "…") : "весь проєкт") + '</td><td>' + money(b.budget) +
            '</td><td>' + money(used) + '</td><td class="' + (left < 0 ? "over" : "") + '">' + (left < 0 ? "−" : "") + money(Math.abs(left)) + '</td></tr>';
        });
        h += '</tbody></table></div></div>';
      }
      return h;
    }
    var tot = {};
    yr.forEach(function (r) { tot[r[R.project]] = (tot[r[R.project]] || 0) + shown(r); });
    if (D.budget) D.budget.projects.forEach(function (P) { if (tot[P.project] === undefined) tot[P.project] = 0; }); // бюджет є, виплат цього року немає
    var byName = S.listSort.projects === "name";
    var codes = Object.keys(tot).sort(function (a, b) { return (isSide(a) - isSide(b)) || (byName ? uk(a, b) : (isMine(b) - isMine(a)) || (tot[b] - tot[a])); });
    return '<div class="bar">' + yearSeg() + listSortSeg("projects", [["name", "за назвою"], ["sum", "за сумою"]]) + '</div>' + (codes.length ? about("Сума біля проєкту — виплати людям за " + S.year + " рік: оплачене, підтверджене й план; зарплата — «на руки», без податків. Клік — картка проєкту.") + '<div class="list">' + codes.map(function (c) {
      return '<button class="item" type="button" data-act="project" data-v="' + esc(c) + '"><b>' + esc(c) + (isMine(c) ? ' <span class="mine">мій</span>' : "") + sideTag(c) +
        '</b><span>' + (tot[c] || !hasBud(c) ? (isContrib(c) ? moneyPlus : money)(tot[c]) : "бюджет") + '</span></button>';
    }).join("") + '</div>' : '<div class="empty">За ' + S.year + ' рік записів немає.</div>');
  }

  // ── Вкладка «Рік» ─────────────────────────────────────
  function viewYear() {
    var allYear = rowsOf(function (r) { return r[R.year] === S.year; });
    var yr = allYear.filter(pass);
    var own = yr.filter(function (r) { return !isSide(r[R.project]); });
    var side = yr.filter(function (r) { return isSide(r[R.project]) && !isPrior(r[R.project]) && !isBonus(r[R.project]) && !isOut(r[R.project]); }), prior = yr.filter(function (r) { return isPrior(r[R.project]); });
    var bonus = yr.filter(function (r) { return isBonus(r[R.project]); }), bonusNames = {}; bonus.forEach(function (r) { bonusNames[r[R.person]] = 1; });
    var outs = yr.filter(function (r) { return isOut(r[R.project]); });
    var codes = {}; own.forEach(function (r) { codes[r[R.project]] = 1; });
    var sideNames = {}; side.forEach(function (r) { sideNames[r[R.person]] = 1; });
    var priorNames = {}; prior.forEach(function (r) { priorNames[r[R.person]] = 1; });
    var per = { paid: new Array(12).fill(0), ok: new Array(12).fill(0), plan: new Array(12).fill(0) };
    own.forEach(function (r) { per[ST_CLASS[r[R.status]] || "plan"][r[R.month] - 1] += r[R.sum] || 0; });
    function line(label, arr) {
      return '<tr><td>' + label + '</td>' + arr.map(function (v, i) { return cell(v, S.year, i + 1); }).join("") +
        '<td><b>' + money(arr.reduce(function (a, b) { return a + b; }, 0)) + '</b></td></tr>';
    }
    var overCodes = {}; own.forEach(function (r) { overCodes[r[R.project]] = 1; });
    // 25.11.2026 (1.10.1): «За проєктами» — останньою таблицею сторінки (для керівників цікавіше по людях)
    var projBlock = '<div class="block"><h2>За проєктами <small>' + S.year + ' рік, грн</small></h2>' +
      about("Ті самі суми, що в «За людьми», але згруповані за проєктами. Це лише виплати людям, а також офіс та інтернет; інших витрат проєктів тут немає. Зарплата — «на руки», без податків" + (seesOutRows() ? "; витрати ЦППР з податками — у «Внески й витрати ЦППР»." : ".")) +
      matrix(Object.keys(codes).sort(uk), function (c) { return own.filter(function (r) { return r[R.project] === c; }); }, "Проєкт", "project") + '</div>';
    return '<div class="bar">' + yearSeg() + '</div>' + filterBar(allYear) + tiles(yr, false, "person") +
      netBlock(allYear, yr, own) +
      (S.fPerson ? "" : '<div class="block"><h2>За людьми <small>' + S.year + ' рік, грн, через ЦППР</small></h2>' +
        about("Скільки людині нараховано в проєктах ЦППР за місяцями: оплачене, підтверджене й план разом. Гонорар = години × ставка, зарплата — «на руки», без податків. Не входять виплати за інші періоди, заробіток на стороні й доплати від колег." +
          (seesOutRows() ? " Скільки зарплата коштує ЦППР з податками — див. «Внески й витрати ЦППР»." : "") +
          (seesOutRows() ? " Передане колегам і внески тут не відняті — див. «Отримано фактично»." : "") + " Офіс та Інтернет — витрати, не люди." + (S.fLead || S.fProject || D.me.role === "pm" ? " Показано лише " + (S.fLead || S.fProject ? "вибрані" : "ваші") + " проєкти." : "")) +
        matrix(Object.keys(own.reduce(function (o, r) { o[r[R.person]] = 1; return o; }, {})).sort(uk),
          function (n) { return own.filter(function (r) { return r[R.person] === n; }); }, "Людина", "person") + '</div>') +
      balBlock(outs.filter(function (r) { return isContrib(r[R.project]); })) +
      loadBlock(own) +
      (prior.length ? '<div class="block"><h2>З інших періодів <small>виплати ЦППР за роботу в інших місяцях</small></h2>' +
        about("Гроші, які людина отримала цього місяця за роботу в інших місяцях; години за них тут не рахуються. У «За людьми» не входять, у загальну суму людини — входять.") +
        matrix(Object.keys(priorNames).sort(uk), function (n) { return prior.filter(function (r) { return r[R.person] === n; }); }, "Людина", "person") + '</div>' : "") +
      (side.length ? '<div class="block"><h2>Зароблено на стороні <small>не через ЦППР</small></h2>' +
        about("Гонорари за договорами, які людина уклала не з ЦППР («Індивід контракт», «Інші проєкти»). У суми ЦППР не входять, у загальну суму людини — входять.") +
        matrix(Object.keys(sideNames).sort(uk), function (n) { return side.filter(function (r) { return r[R.person] === n; }); }, "Людина", "person") + '</div>' : "") +
      (bonus.length ? '<div class="block"><h2>Доплати від колег <small>частина заробленого в проєктах, яку колеги перераховують; не через ЦППР</small></h2>' +
        about("Скільки людина отримала від колег за допомогу в їхніх проєктах. Для ЦППР це не нова виплата: ці гроші вже є в сумі того, хто їх передав.") +
        matrix(Object.keys(bonusNames).sort(uk), function (n) { return bonus.filter(function (r) { return r[R.person] === n; }); }, "Людина", "person") + '</div>' : "") +
      outBlock(outs, bonus) +
      '<div class="block"><h2>Що оплачено і що попереду</h2>' +
      about("Виплати через ЦППР за станом: «Оплачено» — гроші перераховано; «Підтверджено» — години підтверджено, оплати ще не було; «План» — ще не підтверджено. Три рядки разом — усі виплати в проєктах ЦППР за місяць.") +
      '<div class="tw"><table class="t m12"><thead><tr><th>Статус</th>' +
      MSHORT.map(function (m) { return '<th>' + m + '</th>'; }).join("") + '<th>Разом</th></tr></thead><tbody>' +
      line("Оплачено", per.paid) + line("Підтверджено", per.ok) + line("План", per.plan) + '</tbody></table></div></div>' +
      notesBlock(yr) + budYearBlock((D.budget ? D.budget.projects : []).map(function (P) { return P.project; }).filter(passProject)) + overBlock(Object.keys(overCodes).sort(uk)) + projBlock +
      '<p class="legend">' + NET_NOTE + ' Клітинка з жовтим кутиком — є коментар (наведіть мишку або див. перелік «Коментарі»). Клік по заголовку стовпця — сортування.</p>';
  }

  // Отримано фактично (1.16.0): скільки людина отримала насправді. Те саме число, що в картці людини.
  // Рахується за всіма проєктами людини: фільтри «Керівник» і «Проєкт» лише вибирають, кого показати, —
  // інакше внески й передане колегам віднімалися б від частини заробленого.
  function netBlock(allYear, yr, own) {
    if (!seesOutRows()) return ""; // іншим ролям сервер внесків і переданого не віддає — число було б неправильне
    var names = {}, part = !!(S.fLead || S.fProject);
    (part ? own : yr).forEach(function (r) { if (!isExpense(r[R.person])) names[r[R.person]] = 1; });
    var list = Object.keys(names).sort(uk);
    if (!list.length) return "";
    var of = {}; allYear.forEach(function (r) { if (names[r[R.person]]) (of[r[R.person]] = of[r[R.person]] || []).push(r); });
    var cols = [["prior", "З інших періодів"], ["side", "На стороні"], ["bonus", "Доплати від колег"], ["given", "Передано колегам"], ["contrib", "Внески в ЦППР"], ["spent", "Витрати на ЦППР"]];
    var diff = list.map(function (n) { var o = byStatus(of[n]); o.name = n; o.own = o.plan + o.ok + o.paid; o.net = sum(of[n]); return o; })
      .filter(function (o) { return cols.some(function (c) { return Math.abs(o[c[0]]) > 0.5; }); });
    cols = cols.filter(function (c) { return diff.some(function (o) { return Math.abs(o[c[0]]) > 0.5; }); });
    var td = function (v) { return '<td class="' + (Math.round(v) ? "" : "z") + '">' + (Math.round(v) ? money(v) : "–") + '</td>'; };
    var keys = ["own"].concat(cols.map(function (c) { return c[0]; }));
    return '<div class="block netblock"><h2>Отримано фактично <small>' + S.year + ' рік, грн, скільки людина отримала насправді</small></h2>' +
      about("Скільки грошей лишилося в самої людини. Зарплата — «на руки», без податків. Рахується так: виплати через ЦППР + з інших періодів + зароблене на стороні + доплати від колег − передане колегам − внески в ЦППР − витрати на ЦППР. Місяці, за які ще не заплачено, — за планом." +
        (part ? " Фільтр вибирає людей, а суми — за всіма їхніми проєктами." : "")) +
      matrix(list, function (n) { return of[n]; }, "Людина", "person", null, { net: true }) +
      (diff.length ? '<details class="netdiff"><summary>Звідки різниця з «За людьми» <small>' + diff.length + ' ' + (diff.length % 10 === 1 && diff.length % 100 !== 11 ? "людина" : diff.length % 10 > 1 && diff.length % 10 < 5 && (diff.length % 100 < 12 || diff.length % 100 > 14) ? "людини" : "людей") + '</small></summary>' +
        about("З чого складається річна сума кожної людини, у якої «Отримано фактично» відрізняється від «За людьми». «Через ЦППР» — сума з «За людьми»; далі те, що до неї додається чи (з мінусом) віднімається.") +
        '<div class="tw"><table class="t"><thead><tr><th>Людина</th><th>Через ЦППР</th>' + cols.map(function (c) { return '<th>' + c[1] + '</th>'; }).join("") + '<th>Отримано фактично</th></tr></thead><tbody>' +
        diff.map(function (o) {
          return '<tr><td><button class="plink" type="button" data-act="person" data-v="' + esc(o.name) + '">' + esc(o.name) + '</button></td>' + keys.map(function (k) { return td(o[k]); }).join("") + '<td><b>' + money(o.net) + '</b></td></tr>';
        }).join("") + '<tr class="total"><td>Разом</td>' + keys.concat("net").map(function (k) { return '<td>' + money(diff.reduce(function (a, o) { return a + o[k]; }, 0)) + '</td>'; }).join("") +
        '</tr></tbody></table></div></details>' : "") + '</div>';
  }

  // Внески й витрати ЦППР (1.18.0). Внесено — плюси «Внеску»; витрати — усі виплати проєкту «ЦППР» і його підрядків (1.19.0).
  // Мінуси «Внеску» окремо не віднімаються: ці гроші вже є в рядку проєкту «ЦППР».
  // Податки — рядок «Податки ЦППР» («З бюджету» − «на руки» в «ЗП-розписі»); «на руки» — рядки людей і «Зарплата ЦППР» (1.23.0).
  function cpprCosts(year) {
    var z = function () { return new Array(12).fill(0); }, o = { inn: z(), pay: z(), fee: z(), office: z(), other: z(), taxes: z(), tax: false, split: false }, top = {};
    var rows = D.rows.filter(function (r) { return r[R.year] === year; });
    rows.forEach(function (r) {
      if (!isContrib(r[R.project])) return;
      var v = shown(r), k = r[R.month] - 1;
      if (v > 0) o.inn[k] += v; else top[r[R.person] + "|" + k] = (top[r[R.person] + "|" + k] || 0) - v;
    });
    rows.forEach(function (r) {
      if (!isCppr(r[R.project])) return;
      var v = r[R.sum] || 0, k = r[R.month] - 1, n = r[R.person];
      if (isExpense(n)) o[isOffice(n) ? "office" : "other"][k] += v;
      else if (r[R.project] === "ЦППР" && isSalary(r)) { // зарплата — лише рядок «ЦППР» штатного. Старий запис: доплата всередині цього рядка, а мінус у «Внеску» менший за нього, — тоді мінус і є доплатою
        var t = top[n + "|" + k] || 0; if (t > v - 1) t = 0;
        o.fee[k] += t; o.pay[k] += v - t;
      }
      else o.fee[k] += v;
    });
    D.payroll.forEach(function (r) { if (r[R.year] !== year || !r[R.sum]) return; o.tax = true; if (r[R.person] === PAYROLL_TAX) { o.split = true; o.taxes[r[R.month] - 1] += r[R.sum]; } else o.pay[r[R.month] - 1] += r[R.sum]; });
    return o;
  }
  function balBlock(cons) {
    if (!seesOutRows() || (S.fProject && !cons.length)) return "";
    var o = cpprCosts(S.year), add = function (a, b) { return a + b; }, tot = function (a) { return a.reduce(add, 0); }, neg = function (a) { return a.map(function (v) { return -v; }); };
    var all = o.pay.map(function (v, k) { return v + o.taxes[k] + o.fee[k] + o.office[k] + o.other[k]; }), run = 0;
    var bal = o.inn.map(function (v, k) { return v - all[k]; }), cum = bal.map(function (v) { return run += v; });
    var whole = !S.fPerson && !S.fDir && (tot(o.inn) || tot(all)); // витрати ЦППР на людину чи напрям не діляться
    if (!whole && !cons.length) return "";
    var tr = function (label, arr, last, cls, always) {
      var td = function (v, k) {
        var c = [k !== undefined && isCur(S.year, k + 1) ? "cur" : "", cls && Math.round(v) < 0 && label !== "Разом витрати" ? "neg" : "", !Math.round(v) && !always ? "z" : ""].filter(String).join(" ");
        return '<td' + (c ? ' class="' + c + '"' : "") + '>' + (Math.round(v) || always ? moneyPlus(v) : "–") + '</td>';
      };
      return '<tr class="fix' + (cls ? " " + cls : "") + '"><td>' + label + '</td>' + arr.map(td).join("") + td(last) + '</tr>';
    };
    var names = {}; cons.forEach(function (r) { names[r[R.person]] = 1; });
    var h = '<div class="block balblock"><h2>' + (whole ? "Внески й витрати ЦППР" : "Внески в ЦППР") + ' <small>' + S.year + ' рік, грн</small></h2>';
    if (whole) h += about("Скільки люди внесли в ЦППР і скільки ЦППР витратив зі своїх коштів, а не з проєктів. " + (o.split ? "Зарплата — «на руки», податки (ПДФО, військовий збір, ЄСВ) — окремим рядком, за «ЗП-розписом»; тут уся зарплата, яку платить ЦППР, зокрема штатних, яких немає в «За людьми». " : o.tax ? "Зарплата тут — уся, що її платить ЦППР: «на руки» разом із податками (ПДФО, військовий збір, ЄСВ), за «ЗП-розписом». Тому вона більша, ніж у «За людьми», де зарплата «на руки» й без частини штатних. " : "") + "Гонорари — решта виплат із проєкту «ЦППР», зокрема доплати штатним; офіс — разом зі львівським; «Сайт, хостинг, інше» — обслуговування сайту, хостинг, програми, звʼязок, комісії банку. «За місяць» = внесено − витрати; «Наростаючим» — те саме від початку року. Мінус — не борг: цю частину ЦППР покриває іншими своїми коштами." +
        (tot(o.inn) > 0.5 && tot(all) > 0.5 ? " За рік внески покривають " + Math.round(tot(o.inn) / tot(all) * 100) + "% витрат." : "") + " Місяці, за які ще не заплачено, — за планом.") +
      (o.tax ? "" : '<p class="warnline">Зарплата тут поки «на руки», без податків: у «Виплатах» за ' + S.year + ' рік немає рядка «' + PAYROLL_TAX + '».</p>') +
      '<div class="tw"><table class="t balt"><thead><tr><th>Що</th>' + MSHORT.map(function (m) { return '<th>' + m + '</th>'; }).join("") + '<th>За рік</th></tr></thead><tbody>' +
      tr("Внесено", o.inn, tot(o.inn)) + tr(o.tax && !o.split ? "Зарплата з податками" : "Зарплата «на руки»", neg(o.pay), -tot(o.pay)) + (o.split ? tr("Податки на зарплату", neg(o.taxes), -tot(o.taxes)) : "") + tr("Гонорари", neg(o.fee), -tot(o.fee)) + tr("Офіс та інтернет", neg(o.office), -tot(o.office)) + (tot(o.other) ? tr("Сайт, хостинг, інше", neg(o.other), -tot(o.other)) : "") +
      tr("Разом витрати", neg(all), -tot(all), "total") + tr("За місяць", bal, tot(bal), "total") + tr("Наростаючим", cum, run, "total", true) + '</tbody></table></div>';
    return h + (cons.length ? '<p class="legend about contribnote"><b>Хто вніс і хто отримав.</b> Плюс — людина внесла в ЦППР (віднімається від її суми), мінус — за неї сплачено з рахунку ЦППР: зарплату разом із податками (ПДФО, військовий збір, ЄСВ, за «ЗП-розписом»), гонорар чи доплату. Тому мінус штатного більший за його зарплату «на руки». «Разом» — баланс людини за рік.</p>' +
        matrix(Object.keys(names).sort(uk), function (n) { return cons.filter(function (r) { return r[R.person] === n; }); }, "Людина", "person", null, { shown: true }) : "") + '</div>';
  }

  // Передано колегам і витрати на ЦППР: таблиця по людях і звірка (сума доплат за місяць має дорівнювати переданому колегам)
  function outBlock(outs, bonus) {
    if (!seesOutRows()) return "";
    var lab = {}; // «Людина — що» → рядки (передано колегам, витрати на ЦППР)
    var rest = outs.filter(function (r) { return !isContrib(r[R.project]); });
    rest.forEach(function (r) { var k = r[R.person] + " — " + ({ "передано": "передано", "витрати": "витрати" }[project(r[R.project]).out] || "інше"); (lab[k] = lab[k] || []).push(r); });
    if (!rest.length && !bonus.length) return "";
    var tbl = rest.length ? matrix(Object.keys(lab).sort(uk), function (k) { return lab[k]; }, "Людина — що") : "";
    var miss = [];
    MSHORT.forEach(function (mn, i) {
      var b = bonus.filter(function (r) { return r[R.month] === i + 1; }).reduce(function (a, r) { return a + (r[R.sum] || 0); }, 0);
      var g = -outs.filter(function (r) { return r[R.month] === i + 1 && project(r[R.project]).out === "передано"; }).reduce(function (a, r) { return a + (r[R.sum] || 0); }, 0);
      if (Math.abs(b - g) > 0.5) miss.push(mn + ": доплати " + money(b) + ", передано колегам " + money(g));
    });
    return '<div class="block"><h2>Передано колегам і витрати на ЦППР <small>ведуться у файлі «Виплати»</small></h2>' +
      about("Гроші, які людина отримала, але не залишила собі. «Передано» — частина заробленого, перерахована колегам (у них це «Доплата»); «витрати» — гроші з гонорару, витрачені на потреби ЦППР чи проєкту. Тому вони з мінусом. Внески — у «Балансі внесків у ЦППР».") +
      (miss.length ? '<p class="warnline">Доплати й передане колегам не збігаються — десь записано лише з одного боку. ' + miss.join(" · ") + '</p>' : (bonus.length ? '<p class="legend" style="padding:6px 12px 0">Доплати й передане колегам за кожен місяць збігаються.</p>' : "")) +
      (tbl || '<div class="empty">Переданого колегам і витрат за ' + S.year + ' рік не записано.</div>') + '</div>';
  }

  // Залучення людей за місяцями року
  function loadBlock(own) {
    var names = {}; own.forEach(function (r) { names[r[R.person]] = 1; });
    var list = Object.keys(names).filter(function (n) { return !isExpense(n); }).sort(uk);
    if (!list.length) return "";
    var yearNorm = MSHORT.reduce(function (a, _, i) { return a + norm(S.year, i + 1); }, 0);
    var over = 0, body = list.map(function (n) {
      var per = MSHORT.map(function (_, i) { return monthHours(n, S.year, i + 1); });
      var mx = Math.max.apply(null, per.map(function (h, i) { return loadPct(h, S.year, i + 1); }));
      if (mx > 100) over++;
      return '<tr><td><button class="plink" type="button" data-act="person" data-v="' + esc(n) + '">' + esc(n) + '</button></td>' +
        per.map(function (h, i) { return loadCell(h, isCur(S.year, i + 1) ? "cur" : "", S.year, i + 1, n); }).join("") + loadCell(per.reduce(function (a, b) { return a + b; }, 0), "", yearNorm) + '</tr>';
    }).join("");
    body += '<tr class="hours"><td>Норма годин</td>' + MSHORT.map(function (_, i) { return '<td>' + norm(S.year, i + 1) + '</td>'; }).join("") + '<td>' + yearNorm + '</td></tr>';
    return '<div class="block"><h2>Залучення людей <small>години в проєктах ЦППР ÷ норма годин місяця (робочі дні × 8)' + (over ? ' · понад 100% хоча б раз: ' + over : "") + '</small></h2>' +
      about("Яку частину робочого часу місяця людина зайнята в проєктах ЦППР: 100% — повна зайнятість, понад 100% — червоним. Години гонорару = сума ÷ ставка, години штатних — із ЗП-розпису. Робота на стороні не враховується." + (D.me.role === "pm" ? " Тут — лише години у Ваших проєктах; червоним — також якщо понад 100% виходить разом з іншими проєктами." : "")) +
      '<div class="tw"><table class="t m12"><thead><tr><th>Людина</th>' + MSHORT.map(function (m) { return '<th>' + m + '</th>'; }).join("") + '<th>За рік</th></tr></thead><tbody>' + body + '</tbody></table></div></div>';
  }

  // ── Сортування таблиць: клік по заголовку стовпця ─────
  function cellVal(td) {
    var t = (td ? td.textContent : "").replace(/[\u00A0\s]/g, "").replace("−", "-").replace(/^\+/, "");
    if (t === "–" || t === "") return { n: true, v: -Infinity };
    var m = t.match(/^-?\d+(?:[.,]\d+)?/);
    if (m && /^-?\d+(?:[.,]\d+)?(%|\/.*)?$/.test(t)) return { n: true, v: parseFloat(m[0].replace(",", ".")) };
    return { n: false, v: (td.textContent || "").trim() };
  }
  function tableKey(i) { return S.tab + "|" + (S.person || S.project || "") + "|" + i; }
  function sortTable(tbl, col, dir) {
    var tb = tbl.tBodies[0]; if (!tb) return;
    var rows = Array.prototype.slice.call(tb.rows), fixed = rows.filter(function (r) { return /\b(total|hours|fix)\b/.test(r.className); });
    var data = rows.filter(function (r) { return fixed.indexOf(r) < 0; });
    data.sort(function (a, b) {
      var x = cellVal(a.cells[col]), y = cellVal(b.cells[col]);
      var c = x.n && y.n ? x.v - y.v : String(x.v).localeCompare(String(y.v), "uk");
      return dir * (c || 0);
    });
    data.concat(fixed).forEach(function (r) { tb.appendChild(r); });
    Array.prototype.forEach.call(tbl.tHead.rows[0].cells, function (th, i) { th.setAttribute("data-dir", i === col ? (dir > 0 ? "asc" : "desc") : ""); });
  }
  function applySorts() {
    var i = 0;
    Array.prototype.forEach.call($("view").querySelectorAll("table.t"), function (tbl) {
      // таблиця плитки має свій ключ: розгорнута плитка не зсуває сортування решти таблиць
      var key = tbl.closest(".tilebox") ? "tile|" + S.tile : tableKey(i++);
      if (!tbl.tHead || tbl.classList.contains("mxt")) return; // у правці рядки не переставляємо
      tbl.setAttribute("data-key", key);
      var s = S.sort[key];
      if (s) sortTable(tbl, s.col, s.dir);
    });
  }
  function onHeadClick(th) {
    var tbl = th.closest("table"), key = tbl.getAttribute("data-key"), col = th.cellIndex, cur = S.sort[key];
    if (tbl.classList.contains("mxt")) return;
    // перший клік: числа — від більшого, текст — за абеткою
    var first = cellVal(tbl.tBodies[0] && tbl.tBodies[0].rows[0] && tbl.tBodies[0].rows[0].cells[col]).n ? -1 : 1;
    var dir = cur && cur.col === col ? -cur.dir : first;
    S.sort[key] = { col: col, dir: dir };
    sortTable(tbl, col, dir);
  }

  // ── Малювання ─────────────────────────────────────────
  function render() {
    if (!D) return;
    var tabs = document.querySelectorAll('nav.tabs button[role="tab"]');
    if (S.tab === "mail" && !D.me.mail) S.tab = "month";
    Array.prototype.forEach.call(tabs, function (b) { if (b.getAttribute("data-tab") === "mail") b.hidden = !D.me.mail; b.setAttribute("aria-selected", String(b.getAttribute("data-tab") === S.tab)); });
    useCache = {}; budCache = {};
    var v = $("view");
    v.innerHTML = S.tab === "month" ? viewMonth() : S.tab === "people" ? viewPeople() : S.tab === "projects" ? viewProjects() : S.tab === "mail" ? viewMail() : viewYear();
    applySorts();
    saveBar();
  }
  // ── Вкладка «Розсилка» (1.21.0): лист керівникові проєкту ──
  // Надіслати можна лише той лист, який щойно показано: зміна періоду, проєкту чи експерта прибирає перегляд
  function ymStr(y, m) { return y + "-" + (m < 10 ? "0" : "") + m; }
  function mailInit() {
    var t = String(D.today || "").split("-"), y = +t[0], m = +t[1];
    S.mail = { list: null, asked: false, from: ymStr(y, m), to: m === 12 ? ymStr(y + 1, 1) : ymStr(y, m + 1), trial: true, lead: "", offP: {}, offN: {}, names: [], prev: null, sent: {} };
  }
  function mailLoad() {
    S.mail.asked = true;
    run(api("mailList")).then(function (res) { if (res) S.mail.list = res; else S.mail.asked = false; if (S.tab === "mail") render(); });
  }
  function mailLead() { return ((S.mail.list || {}).leads || []).filter(function (l) { return l.email === S.mail.lead; })[0] || null; }
  function mailReq() {
    var M = S.mail, l = mailLead(), q = { lead: M.lead, from: M.from, to: M.to, trial: M.trial };
    q.projects = l.projects.filter(function (c) { return !M.offP[c]; });
    if (M.names.some(function (n) { return M.offN[n]; })) q.people = M.names.filter(function (n) { return !M.offN[n]; });
    return q;
  }
  function mailShow() {
    var M = S.mail, q = mailReq();
    if (!q.projects.length && !(mailLead().dirs || []).length) { toast("Виберіть хоча б один проєкт", true); return; }
    if (q.people && !q.people.length) { toast("Виберіть хоча б одного експерта", true); return; }
    run(api("mailPreview", q)).then(function (res) {
      if (res) {
        M.prev = { q: q, res: res };
        if (!q.people) { var seen = {}; res.people.forEach(function (b) { b.people.forEach(function (n) { seen[n] = 1; }); }); M.names = Object.keys(seen).sort(uk); }
      }
      if (S.tab === "mail") keepScroll(render);
    });
  }
  function mailSend(toMe) {
    var M = S.mail, p = M.prev, l = mailLead();
    if (!p || !l) return;
    if (!toMe && !confirm("Надіслати лист?\nКому: " + l.name + " <" + p.res.to + ">" + (p.res.cc ? "\nКопія: " + p.res.cc : "") + "\nТема: " + p.res.subject)) return;
    var q = { toMe: !!toMe }; Object.keys(p.q).forEach(function (k) { q[k] = p.q[k]; });
    run(api("mailSend", q), toMe ? "Надіслано Вам" : "Лист надіслано").then(function (res) {
      if (res) { if (!toMe) M.sent[l.email] = true; if (M.list && M.list.quota) M.list.quota = Math.max(0, M.list.quota - (res.cc ? 2 : 1)); }
      if (S.tab === "mail") keepScroll(render);
    });
  }
  function mailMonthSel(id, label, cur) {
    var t = String(D.today || "").split("-"), y = +t[0], m = +t[1], o = "";
    for (var i = -2; i <= 21; i++) { var k = y * 12 + m - 1 + i, yy = Math.floor(k / 12), mm = k % 12 + 1, v = ymStr(yy, mm); o += '<option value="' + v + '"' + (v === cur ? " selected" : "") + '>' + MONTHS[mm - 1].toLowerCase() + " " + yy + '</option>'; }
    return '<label>' + label + ' <select class="pick" id="' + id + '">' + o + '</select></label>';
  }
  function mailChecks(kind, names, off) {
    return '<div class="mailchk">' + names.map(function (n) { return '<label><input type="checkbox" data-mail="' + kind + '" value="' + esc(n) + '"' + (off[n] ? "" : " checked") + '> ' + esc(n) + '</label>'; }).join("") + '</div>';
  }
  function viewMail() {
    if (!S.mail) mailInit();
    var M = S.mail;
    if (!M.list) { if (!M.asked) setTimeout(mailLoad, 0); return '<div class="empty">Завантажую список керівників…</div>'; }
    var l = mailLead();
    var h = '<div class="block"><h2>Розсилка керівникам проєктів <small>бачите лише Ви</small></h2>' +
      about("Лист керівникові про його проєкти: розпис годин і гонорарів експертів, бюджет, транші. Керівникові напряму — розпис його команди, без бюджетів. Спершу перегляд, потім надсилання; сам по собі нічого не йде. Копія — Вам.") +
      '<div class="mailset">' + mailMonthSel("mailFrom", "з", M.from) + mailMonthSel("mailTo", "по", M.to) +
      '<label><input type="checkbox" id="mailTrial"' + (M.trial ? " checked" : "") + '> позначка «пробна розсилка»</label></div>' +
      '<ul class="maillist">' + M.list.leads.map(function (x) {
        return '<li><button type="button" class="mailto" data-act="maillead" data-v="' + esc(x.email) + '" aria-pressed="' + (x.email === M.lead) + '"><b>' + esc(x.name) + '</b> <small>' + esc(x.email) + '</small><span>' + esc(x.dirs ? "команда: " + x.dirs.join(", ") : x.projects.join(", ")) + '</span>' +
          (M.sent[x.email] ? '<em>надіслано</em>' : "") + '</button></li>';
      }).join("") + '</ul>' +
      (M.list.noAccess.length ? '<p class="warnline">Керівники, яких немає в аркуші «Доступ», — листа не отримають: ' + M.list.noAccess.map(function (x) { return esc(x.lead + " (" + x.projects.join(", ") + ")"); }).join("; ") + '.</p>' : "") +
      (M.list.quota !== null && M.list.quota !== undefined ? '<p class="legend" style="padding:8px 12px 0">Сьогодні Google дозволяє надіслати ще листів (адресатів): ' + M.list.quota + '.</p>' : "") + '</div>';
    if (!l) return h;
    h += '<div class="block mailbox"><h2>' + esc(l.name) + ' <small>' + esc(l.email) + '</small></h2><div class="mailopt">' + (l.dirs ? "" : '<b>Проєкти</b>' + mailChecks("p", l.projects, M.offP)) +
      (M.names.length ? '<b>' + (l.dirs ? "Люди" : "Експерти") + '</b>' + mailChecks("n", M.names, M.offN) : "") +
      (M.prev ? "" : '<button class="btn primary" type="button" data-act="mailshow">Показати лист</button>') + '</div>';
    if (M.prev) {
      var r = M.prev.res;
      h += '<div class="mailhead"><div><small>Кому</small> ' + esc(r.to) + '</div>' + (r.cc ? '<div><small>Копія</small> ' + esc(r.cc) + '</div>' : "") + '<div><small>Тема</small> ' + esc(r.subject) + '</div></div>' +
        (r.html.length > 95000 ? '<p class="warnline">Лист завеликий: Gmail покаже його не повністю. Зменште період або зніміть частину проєктів.</p>' : "") +
        '<iframe class="mailview" title="Перегляд листа" sandbox="" srcdoc="' + esc('<!doctype html><meta charset="utf-8"><body style="margin:12px">' + r.html) + '"></iframe>' +
        '<div class="foot"><button class="btn" type="button" data-act="mailme">Надіслати лише мені</button><button class="btn good" type="button" data-act="mailsend">Надіслати керівникові</button>' +
        (M.sent[l.email] ? '<small class="salnote">Лист цій людині вже надіслано.</small>' : "") + '</div>';
    }
    return h + '</div>';
  }

  function keepScroll(fn) { var y = window.scrollY, tw = document.querySelector(".budt") && document.querySelector(".budt").parentNode, x = tw ? tw.scrollLeft : 0; fn(); var tw2 = document.querySelector(".budt") && document.querySelector(".budt").parentNode; if (tw2) tw2.scrollLeft = x; window.scrollTo(0, y); }
  // Після правки в «Місяці» — одразу показати, що зміниться в бюджеті проєкту
  function budRefresh(code) {
    if (!hasBud(code)) return;
    Array.prototype.forEach.call(document.querySelectorAll(".block[data-project]"), function (blk) {
      if (blk.getAttribute("data-project") !== code) return;
      var w = blk.querySelector(".budlivewrap"); if (w) w.innerHTML = budLive(code);
    });
  }
  function nDirty() { return Object.keys(dirty).length + Object.keys(mx).length; }
  function saveBar() {
    var n = nDirty();
    $("savebar").hidden = !n;
    $("saveInfo").textContent = n ? (Object.keys(mx).length && !Object.keys(dirty).length ? "Змінено клітинок: " : "Змінено рядків: ") + n : "";
    $("saveBtn").disabled = busy;
  }
  var toastTimer = 0;
  function toast(msg, isErr) {
    var t = $("toast");
    t.textContent = msg; t.className = "toast" + (isErr ? " err" : ""); t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, isErr ? 6000 : 2600);
  }
  function leaveOk() { return !nDirty() || confirm("Є незбережені зміни. Продовжити без збереження?"); }

  // ── Дії ───────────────────────────────────────────────
  function run(promise, okMsg) {
    busy = true; saveBar();
    return promise.then(function (res) {
      busy = false;
      if (!res || !res.ok) { toast(errText(res), true); saveBar(); return null; }
      if (Array.isArray(res.rows)) mergeRows(res.rows);
      if (res.over) D.over = res.over;
      if (res.removed) D.rows = D.rows.filter(function (r) { return res.removed.indexOf(r[R.id]) < 0; });
      if (okMsg) toast(okMsg);
      return res;
    }).catch(function (e) {
      busy = false; saveBar();
      if (!(e && e.message === "AUTH")) toast("Немає зв'язку із сервером. Спробуйте ще раз", true);
      return null;
    });
  }

  function saveDirty() {
    return saveMonth().then(function (ok) { return ok ? saveMx() : false; });
  }
  // Зміни з картки людини чи проєкту: існуючий рядок — нова сума; порожня клітинка — новий рядок;
  // стерли суму — Інеса й адміни вилучають рядок (якщо не оплачений), інші ставлять 0
  function saveMx() {
    var keys = Object.keys(mx);
    if (!keys.length) return Promise.resolve(true);
    var rows = [], removeIds = [], bad = "";
    keys.forEach(function (k) {
      var p = mxParse(k), r = mxRow(p), v = String(mx[k]).trim(), n = v === "" ? 0 : parseNum(v);
      if (!(n >= 0)) { bad = p.person + ", " + p.project + ", " + MSHORT[p.month - 1] + ": сума має бути числом"; return; }
      if (r) {
        if (!n && canAll() && r[R.status] !== ST.paid) removeIds.push(r[R.id]);
        else rows.push({ id: r[R.id], sum: n });
      } else if (n) rows.push({ year: p.year, month: p.month, person: p.person, project: p.project, sum: n });
    });
    if (bad) { toast(bad, true); return Promise.resolve(false); }
    var chain = rows.length ? run(api("save", { rows: rows })) : Promise.resolve({ ok: true });
    return chain.then(function (res) {
      if (!res) return false;
      return removeIds.length ? run(api("remove", { ids: removeIds })) : res;
    }).then(function (res) {
      if (!res) return false;
      mx = {}; toast("Збережено"); render();
      return true;
    });
  }

  function saveMonth() {
    var ids = Object.keys(dirty);
    if (!ids.length) return Promise.resolve(true);
    var rows = [], bad = "";
    ids.forEach(function (id) {
      var d = dirty[id], r = rowById(+id), o = { id: +id };
      if (!r) return;
      if (d.mode === "sum") { // внесли гроші — години порахує сервер
        if (d.sum === "") o.sum = 0;
        else { o.sum = parseNum(d.sum); if (!(o.sum >= 0)) bad = r[R.person] + ": гривні мають бути числом"; }
      } else if (d.hours !== undefined) {
        if (d.hours === "") o.hours = "";
        else { o.hours = parseNum(d.hours); if (!(o.hours >= 0)) bad = r[R.person] + ": години мають бути числом"; }
      } else if (r[R.hours] !== null) o.hours = r[R.hours];  // змінили лише ставку
      if (d.rate !== undefined && d.rate !== "") { o.rate = parseNum(d.rate); if (!(o.rate > 0)) bad = r[R.person] + ": неправильна ставка"; }
      rows.push(o);
    });
    if (bad) { toast(bad, true); return Promise.resolve(false); }
    return run(api("save", { rows: rows }), Object.keys(mx).length ? "" : "Збережено").then(function (res) {
      if (!res) return false;
      dirty = {}; if (!Object.keys(mx).length) render();
      return true;
    });
  }

  // Ввід у клітинку картки: пам'ятаємо суму, години під клітинкою — одразу
  function mxInput(t) {
    var k = t.getAttribute("data-k"), v = t.value.trim(), o = t.getAttribute("data-o");
    if (v === o) delete mx[k]; else mx[k] = v;
    var ht = mxHoursText(parseNum(v), +t.getAttribute("data-rate") || 0), sm = t.parentNode.querySelector(".mh");
    if (sm) { sm.textContent = ht.t; sm.classList.toggle("frac", ht.frac); sm.title = ht.frac ? "Неціле число годин" : ""; }
    t.parentNode.classList.toggle("dirty", mx[k] !== undefined);
    saveBar();
  }
  // Після виходу з клітинки — перерахувати підсумки, не загубивши курсор і прокрутку
  function mxRerender() {
    setTimeout(function () {
      var a = document.activeElement, k = a && a.classList && a.classList.contains("mx") ? a.getAttribute("data-k") : null;
      var tw = document.querySelector("table.mxt") && document.querySelector("table.mxt").parentNode, sl = tw ? tw.scrollLeft : 0, sy = window.scrollY;
      render();
      var tw2 = document.querySelector("table.mxt") && document.querySelector("table.mxt").parentNode;
      if (tw2) tw2.scrollLeft = sl;
      window.scrollTo(0, sy);
      if (k) Array.prototype.forEach.call(document.querySelectorAll("input.mx"), function (el) { if (el.getAttribute("data-k") === k) { el.focus(); try { el.select(); } catch (x) {} } });
    }, 0);
  }

  function monthRows(code, status) {
    return rowsOf(function (r) { return r[R.year] === S.year && r[R.month] === S.month && r[R.project] === code && r[R.status] === status && pass(r); });
  }

  function onClick(e) {
    var th = e.target.closest("table.t thead th");
    if (th && !e.target.closest("[data-act]")) { onHeadClick(th); return; }
    var b = e.target.closest("[data-act]");
    if (!b || busy) return;
    var act = b.getAttribute("data-act"), v = b.getAttribute("data-v");
    if (act === "prev" || act === "next") {
      var m = S.month + (act === "next" ? 1 : -1), y = S.year;
      if (m < 1) { m = 12; y--; } if (m > 12) { m = 1; y++; }
      if (!leaveOk()) return;
      dirty = {}; mx = {}; S.open = {}; S.noteOpen = {}; S.month = m; S.year = y; render();
    } else if (act === "nofilter" || act === "mineonly") {
      if (!leaveOk()) return;
      dirty = {}; mx = {}; S.fProject = ""; S.fPerson = ""; S.fDir = ""; S.fLead = act === "mineonly" ? (D.me.lead || "") : ""; render();
    }
    else if (act === "maillead") { S.mail.lead = v; S.mail.offP = {}; S.mail.offN = {}; S.mail.names = []; S.mail.prev = null; keepScroll(render); }
    else if (act === "mailshow") mailShow();
    else if (act === "mailsend" || act === "mailme") mailSend(act === "mailme");
    else if (act === "nodir") { S.fDir = ""; render(); }
    else if (act === "diredit") { S.dirEdit = true; render(); }
    else if (act === "dircancel") { S.dirEdit = false; render(); }
    else if (act === "dirsave") {
      var chosen = Array.prototype.map.call(document.querySelectorAll(".dirbox input[data-dir]:checked"), function (el) { return el.getAttribute("data-dir"); });
      var who = S.person;
      run(api("setDirs", { person: who, dirs: chosen }), "Напрями збережено").then(function (res) {
        if (res) { var pi = personInfo(res.person); if (pi.name) pi.dirs = res.dirs; S.dirEdit = false; }
        render();
      });
    }
    else if (act === "year") { if (Object.keys(mx).length && !leaveOk()) return; mx = {}; S.mxAdd = {}; S.year = +b.getAttribute("data-y"); render(); }
    else if (act === "tile") { var tk = tileKey(v); S.tile = S.tile === tk ? "" : tk; keepScroll(render); var tb = document.querySelector('.tile[data-v="' + v + '"]'); if (tb) tb.focus({ preventScroll: true });
      // на телефоні перелік відкривається нижче екрана — підтягнути, щоб його було видно
      var bx = document.querySelector(".tilebox"), bt = bx ? bx.getBoundingClientRect().top : 0; if (bt > window.innerHeight * 0.6) window.scrollBy(0, bt - window.innerHeight * 0.35); }
    else if (act === "tilego") {
      var gr = document.querySelector('.row[data-id="' + v + '"]');
      if (gr) { gr.scrollIntoView({ block: "center" }); gr.classList.remove("flash"); void gr.offsetWidth; gr.classList.add("flash"); }
    }
    else if (act === "lsort") { S.listSort[b.getAttribute("data-l")] = v; render(); }
    else if (act === "person" || act === "project" || act === "back") {
      if (Object.keys(mx).length && !leaveOk()) return;
      mx = {}; S.mxOn = false; S.mxAdd = {};
      S.dirEdit = false;
      if (act === "person") { S.tab = "people"; S.person = v; } else if (act === "project") { S.tab = "projects"; S.project = v; } else { S.person = ""; S.project = ""; }
      render(); if (act !== "back") window.scrollTo(0, 0);
    }
    else if (act === "budper") { S.budPer[S.project] = v; keepScroll(render); }
    else if (act === "budtr") { S.budTr[S.project] = !S.budTr[S.project]; keepScroll(render); }
    else if (act === "budhead") { var hk = S.project + "|" + v; S.budOpen[hk] = !S.budOpen[hk]; keepScroll(render); }
    else if (act === "budline") { var lk = S.project + "|" + v; S.budLine = S.budLine === lk ? "" : lk; keepScroll(render); }
    else if (act === "budfc" || act === "budfcdel") {
      var inp = null;
      Array.prototype.forEach.call(document.querySelectorAll("input[data-bfc]"), function (el) { if (el.getAttribute("data-bfc") === v) inp = el; });
      var amt = act === "budfcdel" ? "" : parseNum(inp ? inp.value : "");
      if (act === "budfc" && !(amt >= 0)) { toast("Впишіть суму", true); return; }
      var fcP = S.project, fcPer = budPer(fcP);
      run(api("setForecast", { project: fcP, code: v, period: fcPer, amount: amt }), act === "budfcdel" ? "Очікувану суму прибрано" : "Очікувану суму збережено").then(function (res) {
        if (res) {
          D.budget.forecasts = D.budget.forecasts.filter(function (f) { return !(f.project === fcP && f.code === v && (f.period || "") === fcPer); });
          if (amt !== "") D.budget.forecasts.push({ project: fcP, code: v, period: fcPer, amount: round2(amt), note: "", by: D.me.name, at: D.today });
        }
        keepScroll(render);
      });
    }
    else if (act === "budgo") {
      if (!leaveOk()) return;
      dirty = {}; mx = {}; S.mxOn = false; S.mxAdd = {}; S.dirEdit = false;
      var gh = b.getAttribute("data-h"), gper = b.getAttribute("data-per");
      S.tab = "projects"; S.project = v; if (gh) S.budOpen[v + "|" + gh] = true; if (gper !== null) S.budPer[v] = gper || "all";
      render(); var be = $("budget"); if (be && be.scrollIntoView) be.scrollIntoView(); else window.scrollTo(0, 0);
    }
    else if (act === "mxon") { S.mxOn = true; render(); }
    else if (act === "mxoff") {
      if (Object.keys(mx).length && !confirm("Є незбережені суми. Вийти з правки без збереження?")) return;
      mx = {}; S.mxOn = false; S.mxAdd = {}; render();
    }
    else if (act === "more") { var id = +b.closest(".row").getAttribute("data-id"); S.open[id] = !S.open[id]; render(); }
    else if (act === "note") { var nid = +b.closest(".row").getAttribute("data-id"); S.noteOpen[nid] = !S.noteOpen[nid]; render(); var ta = document.querySelector('.row[data-id="' + nid + '"] textarea'); if (ta) ta.focus(); }
    else if (act === "notesave") {
      var sid = +b.closest(".row").getAttribute("data-id"), txt = b.closest(".row").querySelector("textarea").value;
      run(api("note", { id: sid, note: txt }), "Коментар збережено").then(function (res) { if (res) delete S.noteOpen[sid]; render(); });
    }
    else if (act === "confirm") {
      saveDirty().then(function (ok) {
        if (!ok) return;
        var ids = monthRows(v, ST.plan).filter(canConfirmRow).map(function (r) { return r[R.id]; });
        if (!ids.length) return;
        run(api("confirm", { ids: ids }), "Години підтверджено").then(render);
      });
    } else if (act === "pay") {
      saveDirty().then(function (ok) {
        if (!ok) return;
        var ids = monthRows(v, ST.ok).map(function (r) { return r[R.id]; });
        if (!ids.length) return;
        var d = prompt("Дата оплати (рррр-мм-дд)", D.today || "");
        if (d === null) return;
        run(api("setStatus", { ids: ids, status: ST.paid, date: d.trim() }), "Позначено оплаченим").then(render);
      });
    } else if (act === "remove") {
      var rid = +b.closest(".row").getAttribute("data-id"), r = rowById(rid);
      if (!r || !confirm("Вилучити рядок: " + r[R.person] + ", " + r[R.project] + "?")) return;
      delete dirty[rid];
      run(api("remove", { ids: [rid] }), "Вилучено").then(render);
    } else if (act === "add") {
      var box = b.closest(".addrow"), person = box.querySelector("select").value;
      var hv = box.querySelector('[data-add="hours"]').value.trim(), sv = box.querySelector('[data-add="sum"]').value.trim();
      var code = b.closest(".block").getAttribute("data-project");
      if (!person) { toast("Виберіть людину", true); return; }
      var row = { year: S.year, month: S.month, person: person, project: code };
      var ls = box.querySelector('[data-add="line"]');
      if (ls && ls.value) row.line = ls.value;
      if (sv !== "" && hv === "") { row.sum = parseNum(sv); if (!(row.sum >= 0)) { toast("Гривні мають бути числом", true); return; } }
      else { row.hours = hv === "" ? "" : parseNum(hv); if (hv !== "" && !(row.hours >= 0)) { toast("Години мають бути числом", true); return; } }
      run(api("save", { rows: [row] }), "Додано").then(render);
    }
  }

  function onInput(e) {
    var t = e.target;
    if (t.classList && t.classList.contains("mx")) { mxInput(t); return; }
    if (t.id === "q") { S.q = t.value; var pos = t.selectionStart; render(); var q = $("q"); if (q) { q.focus(); try { q.setSelectionRange(pos, pos); } catch (x) {} } return; }
    var f = t.getAttribute("data-f"), rowEl = t.closest(".row");
    if (!f || !rowEl || f === "status" || f === "line") return;
    var id = +rowEl.getAttribute("data-id"), r = rowById(id);
    if (!r) return;
    var d = dirty[id] || (dirty[id] = { mode: "hours" });
    var val = t.value.trim();
    if (f === "sum") { d.mode = "sum"; d.sum = val; delete d.hours; }
    else if (f === "hours") { d.mode = "hours"; d.hours = val; delete d.sum; }
    else d.rate = val;
    // якщо все повернули як було — рядок більше не «змінений»
    var same = (d.rate === undefined || d.rate === String(r[R.rate] || "")) &&
      (d.mode === "sum" ? d.sum === sumStr(r[R.sum]) : (d.hours === undefined || d.hours === hrs(r[R.hours])));
    if (same) delete dirty[id];
    var v = live(r, dirty[id]);
    var hi = rowEl.querySelector("input.h"), si = rowEl.querySelector("input.s");
    if (hi && t !== hi) hi.value = v.hours;
    if (si && t !== si) si.value = v.sum;
    if (hi) hi.classList.toggle("dirty", !same);
    if (si) si.classList.toggle("dirty", !same);
    budRefresh(r[R.project]);
    overRefresh();
    saveBar();
  }

  function onChange(e) {
    var t = e.target;
    if (t.classList && t.classList.contains("mx")) { mxRerender(); return; }
    if (S.tab === "mail") {
      var M = S.mail, kd = t.getAttribute("data-mail");
      if (t.id === "mailFrom") { M.from = t.value; if (M.to < M.from) M.to = M.from; }
      else if (t.id === "mailTo") { M.to = t.value; if (M.from > M.to) M.from = M.to; }
      else if (t.id === "mailTrial") M.trial = t.checked;
      else if (kd) (kd === "p" ? M.offP : M.offN)[t.value] = !t.checked;
      else return;
      if (kd !== "n" && t.id !== "mailTrial") { M.names = []; M.offN = {}; } // інший період чи проєкти — інші люди
      M.prev = null; keepScroll(render); return;
    }
    if (t.getAttribute("data-mxadd")) {
      var kk = t.getAttribute("data-mxadd") + "|" + (S.person || S.project);
      if (t.value) { S.mxAdd[kk] = (S.mxAdd[kk] || []).concat(t.value); render(); }
      return;
    }
    if (t.id === "dirAdd") { if (!leaveOk()) { render(); return; } dirty = {}; S.dirAdd = t.value; render(); var ab = S.dirAdd && document.querySelector('.block[data-project="' + S.dirAdd.replace(/["\\]/g, "\\$&") + '"]'); if (ab && ab.scrollIntoView) ab.scrollIntoView({ block: "center" }); return; }
    if (t.id === "fDir") { if (S.tab !== "people" && !leaveOk()) { render(); return; } if (S.tab !== "people") { dirty = {}; mx = {}; } S.fDir = t.value; render(); return; }
    if (t.id === "fLead" || t.id === "fProject" || t.id === "fPerson") {
      if (!leaveOk()) { render(); return; }
      dirty = {}; mx = {};
      S[t.id] = t.value;
      render();
      return;
    }
    if (t.getAttribute("data-f") === "line" && !busy) {
      run(api("save", { rows: [{ id: +t.closest(".row").getAttribute("data-id"), line: t.value }] }), "Статтю змінено").then(render);
      return;
    }
    if (t.getAttribute("data-f") !== "status" || busy) return;
    var id = +t.closest(".row").getAttribute("data-id"), status = t.value, payload = { ids: [id], status: status };
    if (status === ST.paid) {
      var d = prompt("Дата оплати (рррр-мм-дд)", D.today || "");
      if (d === null) { render(); return; }
      payload.date = d.trim();
    }
    run(api("setStatus", payload), "Статус змінено").then(render);
  }

  // ── Запуск ────────────────────────────────────────────
  document.addEventListener("DOMContentLoaded", function () {
    $("view").addEventListener("click", onClick);
    $("view").addEventListener("input", onInput);
    $("view").addEventListener("change", onChange);
    $("view").addEventListener("keydown", function (e) {
      var c = e.target.classList;
      if (e.key === "Enter" && c && (c.contains("h") || c.contains("s"))) { e.preventDefault(); saveDirty(); }
      if (e.key === "Enter" && c && c.contains("mx")) { e.preventDefault(); e.target.blur(); }
    });
    Array.prototype.forEach.call(document.querySelectorAll('nav.tabs button[role="tab"]'), function (b) {
      b.addEventListener("click", function () {
        if (!leaveOk()) return;
        dirty = {}; mx = {}; S.mxOn = false; S.mxAdd = {}; S.tab = b.getAttribute("data-tab"); S.person = ""; S.project = ""; render(); window.scrollTo(0, 0);
      });
    });
    $("saveBtn").addEventListener("click", function () { if (!busy) saveDirty(); });
    $("saveCancel").addEventListener("click", function () { dirty = {}; mx = {}; render(); });
    $("refresh").addEventListener("click", function () {
      if (!leaveOk()) return;
      dirty = {}; mx = {}; load();
    });
    $("logout").addEventListener("click", function () { signOut(); });
    window.addEventListener("beforeunload", function (e) { if (nDirty()) { e.preventDefault(); e.returnValue = ""; } });
    if (window.google && google.accounts) initGsi();
    if (token()) load(); else showGate();
  });
})();
