(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver((e) => {
    for (let t of e)
      if (t.type === `childList`) for (let e of t.addedNodes) e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(e) {
    let t = {};
    return (
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      (t.credentials =
        e.crossOrigin === `use-credentials` ? `include` : e.crossOrigin === `anonymous` ? `omit` : `same-origin`),
      t
    );
  }
  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n);
  }
})();
var e = {
    ru: {
      eyebrow: `ЭЖД · МЭШ`,
      hero1: `Электронный дневник`,
      hero2: `собран заранее.`,
      next: `Далее`,
      back: `Назад`,
      continue: `Продолжить`,
      trial: `Пробная подписка на 3 дня`,
      free: `Бесплатно`,
      pickTier: `Выберите тариф — здесь появится, что в него входит.`,
      confirmTitle: `Подтверждение`,
      confirmOk: `Подтвердить`,
      cancel: `Отмена`,
      "slide.cdz.title": `Все ЦДЗ рядом`,
      "slide.cdz.text": `Цифровые задания от новых к уже сданным.`,
      "slide.hw.title": `Домашка по предметам`,
      "slide.hw.text": `Сначала то, что на завтра, потом остальные дни.`,
      "slide.ai.title": `Снимок — и решение`,
      "slide.ai.text": `Фото страницы, текст задания и ответ в одном окне.`,
      "slide.set.title": `Вход и оформление`,
      "slide.set.text": `МЭШ, язык, тема и цвет кнопки.`,
      "tab.cdz": `ЦДЗ`,
      "tab.raffle": `Розыгрыш`,
      "tab.hw": `ДЗ`,
      "tab.ai": `Нейронка`,
      "tab.set": `Настройки`,
      "filter.all": `Все`,
      "filter.important": `Важные`,
      "filter.auto": `Авторешение`,
      "cdz.search": `Поиск ЦДЗ`,
      "cdz.notFound": `Ничего не найдено`,
      "cdz.loading": `Загружаю ЦДЗ…`,
      "cdz.retry": `Не удалось загрузить ЦДЗ. Пробую ещё раз.`,
      "cdz.retryBtn": `Повторить`,
      demo: `Демо-данные`,
      "status.open": `К сроку`,
      "status.overdue": `Просрочено`,
      "status.done": `Сдано`,
      dueTomorrow: `Задание на завтра`,
      dueLater: `Позже`,
      "filter.today": `Сегодняшние`,
      "filter.progress": `В процессе ⚙️`,
      "filter.past": `Прошедшие`,
      dueYesterday: `Задание на вчера`,
      dueToday: `Сегодня`,
      "weekday.1": `Понедельник`,
      "weekday.2": `Вторник`,
      "weekday.3": `Среда`,
      "weekday.4": `Четверг`,
      "weekday.5": `Пятница`,
      "weekday.6": `Суббота`,
      "weekday.7": `Воскресенье`,
      "month.1": `Январь`,
      "month.2": `Февраль`,
      "month.3": `Март`,
      "month.4": `Апрель`,
      "month.5": `Май`,
      "month.6": `Июнь`,
      "month.7": `Июль`,
      "month.8": `Август`,
      "month.9": `Сентябрь`,
      "month.10": `Октябрь`,
      "month.11": `Ноябрь`,
      "month.12": `Декабрь`,
      "cdz.clear": `Очистить`,
      "job.empty": `Сейчас ничего не решается. Открой любое ЦДЗ и нажми «Решить» — процесс появится здесь.`,
      "job.solved": `Решено {x} из {y}`,
      "job.eta": `Осталось ~{t}`,
      "job.almost": `Почти готово`,
      "job.target": `Цель: {p}% • {x} из {y} заданий`,
      "job.score": `{p}% • {x} из {y} заданий`,
      "job.running": `Решается…`,
      "job.queued": `В очереди`,
      "job.done": `Готово`,
      "job.error": `Ошибка`,
      "job.q": `Задание {n}`,
      "job.qRunning": `В процессе…`,
      "job.qQueued": `В очереди`,
      "job.questions": `Задания ▾`,
      "job.questionsOpen": `Задания ▴`,
      "job.current": `Сейчас`,
      "job.notFound": `Данные этого решения не найдены — нажми «Попробовать снова»`,
      "job.min": `{n} мин`,
      "job.sec": `{n} сек`,
      "job.minSec": `{m} мин {s} сек`,
      "solve.needSub": `Решение ЦДЗ доступно с подпиской`,
      "solve.pickSub": `Выбрать подписку`,
      "solve.acc": `Точность (% правильности)`,
      "solve.time": `Время решения`,
      "solve.mode": `Режим`,
      "solve.submit": `Сдать в МЭШ`,
      "solve.answers": `Только ответы`,
      "solve.start": `Начать решение`,
      "solve.close": `Закрыть`,
      "solve.retry": `Попробовать снова`,
      "solve.reopen": `Переоткрыть из бота`,
      "solve.mesh": `Обновить вход в МЭШ`,
      "solve.loading": `Загружаю тест и решаю вопросы…`,
      "solve.fail": `Не удалось решить ЦДЗ. Попробуй позже.`,
      "solve.session": `Сессия устарела. Открой мини-приложение заново из бота — и всё заработает.`,
      "solve.submitted": `Тест сдан в МЭШ`,
      "solve.meshHint": `Чтобы сдать тест, обнови вход в МЭШ — это займёт одно нажатие.`,
      "solve.stats": `Решено: {x}/{y} · Цель: {p}%`,
      "solve.again": `Решить повторно`,
      "result.view": `Посмотреть результат`,
      "result.loading": `Загружаю результат…`,
      "result.fail": `Не удалось загрузить результат. Попробуй позже.`,
      "result.score": `{x} из {y} · {p}%`,
      "result.time": `Время решения: {m} мин {s} сек`,
      "result.finished": `Сдано: {t}`,
      "result.target": `Заказано: {p}%`,
      "result.attempts": `Попыток: {n}`,
      "result.q": `№ {n}`,
      "result.redo": `Пересдача {n} из {m}`,
      "result.redoOnly": `Пересдача {n}`,
      "auto.title": `Авторешение ЦДЗ`,
      "auto.loading": `Загрузка настроек…`,
      "auto.offline": `Сейчас нет связи с сервером. Настройки авторешения появятся, когда соединение восстановится.`,
      "auto.retry": `Повторить`,
      "auto.locked": `Автоматическое решение ЦДЗ доступно в тарифе Про.`,
      "auto.locked.delay": `Задержка после появления задания`,
      "auto.locked.acc": `Процент правильности`,
      "auto.locked.time": `Время решения`,
      "auto.openPro": `Открыть тариф Про`,
      "auto.delay": `Задержка после появления ЦДЗ`,
      "auto.saved": `Сохранено`,
      "auto.saveFail": `Не удалось сохранить`,
      "auto.forbidden": `Авторешение недоступно на текущем тарифе`,
      "auto.noServer": `Нет связи с сервером`,
      "opt.now": `Сразу`,
      "opt.real": `Реалистично`,
      "opt.min": `{n} мин`,
      "opt.hour": `1 час`,
      "opt.hours": `{n} часа`,
      "set.langTitle": `Язык / Language`,
      "set.noNick": `нет ника`,
      "set.stars": `Потрачено звёзд в боте: {n}`,
      "set.inviteFallback": "✨ Помощник в МЭШ: ЦДЗ, домашка на завтра и профиль в одном боте!\n\n🤖 Бот сам решает задания ЦДЗ — ты выбираешь нужную точность и время решения.\n📚 Домашка на завтра всегда под рукой, а свой профиль и подписку можно открыть там же.\n\nЗагляни, что умеет Xvigay 👉",
      "set.friends": `Друзей: {n} · бонус {d} дн. Лайт`,
      "set.invite": `Пригласить друга (+3 дня Лайт)`,
      "set.inviteSend": `Отправить другу`,
      "set.inviteCopy": `Скопировать ссылку`,
      "set.inviteCopied": `Ссылка скопирована`,
      "set.offlineHint": `Нет связи с сервером — открой приложение из последнего сообщения бота`,
      "set.logout": `Выйти из аккаунта`,
      "set.changeSub": `Сменить подписку`,
      "set.buySub": `Оформить подписку`,
      "set.forever": `навсегда`,
      "set.subLine": `Подписка: {name} до {until}`,
      "set.admin": `Админка`,
      "set.usersCount": `Пользователей: {n}`,
      "set.botStars": `Звёзды бота: {n}`,
      "set.users": `Пользователи`,
      "plan.trial": `Пробная`,
      "plan.lite": `Лайт`,
      "plan.pro": `Про`,
      "acc.unnamed": `Без имени`,

      empty: `Пока пусто`,
      solve: `Решить`,
      attachments: `Вложения`,
      topics: `Выберите тему`,
      random: `Случайная тема`,
      "ai.placeholder": `Текст задания или вопрос`,
      "ai.send": `Отправить`,
      "ai.attach": `Фото или файл`,
      "ai.offline": `AI не подключён`,
      "ai.recognized": `Распознанный текст`,
      "ai.answer": `Ответ`,
      "set.mesh": `Подключить МЭШ`,
      "set.lang": `Язык`,
      "set.theme": `Тема`,
      "set.dark": `Тёмная`,
      "set.light": `Светлая`,
      "set.shimmer": `Перелив кнопки`,
      "set.static": `Статичные кнопки`,
      "set.sub": `Подписка`,
      "set.id": `Telegram ID`,
      "set.guest": `Гость`,
      "set.guestHint": `Откройте дневник из Telegram, чтобы увидеть имя и id.`,
      "mesh.help": `Откройте school.mos.ru, войдите и в инструментах разработчика скопируйте заголовок Auth-Token у запроса к /api/family/.`,
      "mesh.token": `Auth-Token`,
      "mesh.save": `Сохранить токен`,
      "mesh.needApi": `Сервер API не указан в адресе витрины.`,
      "period.1": `1 месяц`,
      "period.3": `3 месяца`,
      "period.6": `6 месяцев`,
      "period.12": `12 месяцев`,
      "period.note.12": `год`,
      "tier.light": `Лайт`,
      "tier.pro": `Про`,
      "feat.light": `Решение ЦДЗ|ДЗ на завтра|1 аккаунт МЭШ`,
      "feat.pro": `Всё из Лайт|До 3 аккаунтов МЭШ с быстрым переключением|Автоматическое решение ЦДЗ — настройка задержки, % правильности и времени решения|Нейронка — помощник по учёбе`,
      "set.section.sub": `Подписка`,
      "set.section.account": `Аккаунт`,
      "set.section.general": `Общее`,
      "set.section.mesh": `МЭШ`,
      "set.none": `Нет подписки`,
      "set.until": `до`,
      "set.left": `осталось`,
      "set.days": `дн.`,
      "set.color": `Цвет переливания`,
      "set.colorDone": `Готово`,
      "set.notes": `Уведомления`,
      "set.connected": `Подключено`,
      "set.disconnected": `Не подключено`,
      "set.apiDown": `Сервер недоступен, работаю через чат`,
      "set.accountsChat": `Аккаунты в чате`,
      "pay.chat": `Открываю в чате с ботом…`,
      hello: `Привет, давай начнём общение`,
      "ai.field": `Введите сообщение...`,
      "ai.reason": `Рассуждение`,
      "ai.search": `Поиск`,
      "pay.stars": `Оплатить звёздами`,
      "pay.rub": `Оплатить ₽`,
      "pay.soon": `Скоро`,
      "pay.cheaper": `Дешевле`,
      "pay.needTelegram": `Счёт открывается внутри Telegram.`,
    },
    en: {
      eyebrow: `EZD · MESH`,
      hero1: `School diary`,
      hero2: `ready before class.`,
      next: `Next`,
      back: `Back`,
      continue: `Continue`,
      trial: `3-day trial`,
      free: `Free`,
      pickTier: `Choose a plan to see what is included.`,
      confirmTitle: `Confirm`,
      confirmOk: `Confirm`,
      cancel: `Cancel`,
      "slide.cdz.title": `Every digital task`,
      "slide.cdz.text": `Newest digital homework first, overdue last.`,
      "slide.hw.title": `Homework by subject`,
      "slide.hw.text": `Tomorrow comes first, later dates after.`,
      "slide.ai.title": `Photo to answer`,
      "slide.ai.text": `A page photo, the task text, and a written answer.`,
      "slide.set.title": `Sign-in and look`,
      "slide.set.text": `MESH, language, theme, and button color.`,
      "tab.cdz": `Tasks`,
      "tab.raffle": `Raffle`,
      "tab.hw": `HW`,
      "tab.ai": `AI`,
      "tab.set": `Settings`,
      "filter.all": `All`,
      "filter.important": `Important`,
      "filter.auto": `Auto-solve`,
      "cdz.search": `Search tasks`,
      "cdz.notFound": `Nothing found`,
      "cdz.loading": `Loading tasks…`,
      "cdz.retry": `Could not load tasks. Trying again.`,
      "cdz.retryBtn": `Retry`,
      demo: `Demo data`,
      "status.open": `Due`,
      "status.overdue": `Overdue`,
      "status.done": `Done`,
      dueTomorrow: `Due tomorrow`,
      dueLater: `Later`,
      "filter.today": `Today`,
      "filter.progress": `In progress ⚙️`,
      "filter.past": `Past`,
      dueYesterday: `Due yesterday`,
      dueToday: `Today`,
      "weekday.1": `Monday`,
      "weekday.2": `Tuesday`,
      "weekday.3": `Wednesday`,
      "weekday.4": `Thursday`,
      "weekday.5": `Friday`,
      "weekday.6": `Saturday`,
      "weekday.7": `Sunday`,
      "month.1": `January`,
      "month.2": `February`,
      "month.3": `March`,
      "month.4": `April`,
      "month.5": `May`,
      "month.6": `June`,
      "month.7": `July`,
      "month.8": `August`,
      "month.9": `September`,
      "month.10": `October`,
      "month.11": `November`,
      "month.12": `December`,
      "cdz.clear": `Clear`,
      "job.empty": `Nothing is being solved right now. Open any task and tap Solve — progress will show up here.`,
      "job.solved": `Solved {x} of {y}`,
      "job.eta": `~{t} left`,
      "job.almost": `Almost done`,
      "job.target": `Target: {p}% • {x} of {y} tasks`,
      "job.score": `{p}% • {x} of {y} tasks`,
      "job.running": `Solving…`,
      "job.queued": `Queued`,
      "job.done": `Done`,
      "job.error": `Error`,
      "job.q": `Task {n}`,
      "job.qRunning": `In progress…`,
      "job.qQueued": `Queued`,
      "job.questions": `Questions ▾`,
      "job.questionsOpen": `Questions ▴`,
      "job.current": `Now`,
      "job.notFound": `This solution data was not found — tap “Try again”`,
      "job.min": `{n}m`,
      "job.sec": `{n}s`,
      "job.minSec": `{m}m {s}s`,
      "solve.needSub": `Solving tasks requires a subscription`,
      "solve.pickSub": `Choose a plan`,
      "solve.acc": `Accuracy (% correct)`,
      "solve.time": `Solve time`,
      "solve.mode": `Mode`,
      "solve.submit": `Submit to MESH`,
      "solve.answers": `Answers only`,
      "solve.start": `Start solving`,
      "solve.close": `Close`,
      "solve.retry": `Try again`,
      "solve.reopen": `Reopen from the bot`,
      "solve.mesh": `Refresh MESH sign-in`,
      "solve.loading": `Loading the test and solving questions…`,
      "solve.fail": `Could not solve this task. Try again later.`,
      "solve.session": `Session expired. Reopen the Mini App from the bot and it will work again.`,
      "solve.submitted": `Test submitted to MESH`,
      "solve.meshHint": `To submit the test, refresh MESH sign-in — it takes one tap.`,
      "solve.stats": `Solved: {x}/{y} · Target: {p}%`,
      "solve.again": `Solve again`,
      "result.view": `View result`,
      "result.loading": `Loading the result…`,
      "result.fail": `Could not load the result. Try again later.`,
      "result.score": `{x} of {y} · {p}%`,
      "result.time": `Solve time: {m} min {s} sec`,
      "result.finished": `Finished: {t}`,
      "result.target": `Requested: {p}%`,
      "result.attempts": `Attempts: {n}`,
      "result.q": `No. {n}`,
      "result.redo": `Retake {n} of {m}`,
      "result.redoOnly": `Retake {n}`,
      "auto.title": `Auto-solve tasks`,
      "auto.loading": `Loading settings…`,
      "auto.offline": `No server connection right now. Auto-solve settings will appear when the connection is back.`,
      "auto.retry": `Retry`,
      "auto.locked": `Automatic task solving is available in Pro.`,
      "auto.locked.delay": `Delay after a task appears`,
      "auto.locked.acc": `Accuracy percent`,
      "auto.locked.time": `Solve time`,
      "auto.openPro": `Open Pro plan`,
      "auto.delay": `Delay after a task appears`,
      "auto.saved": `Saved`,
      "auto.saveFail": `Could not save`,
      "auto.forbidden": `Auto-solve is not available on the current plan`,
      "auto.noServer": `No server connection`,
      "opt.now": `Now`,
      "opt.real": `Realistic`,
      "opt.min": `{n} min`,
      "opt.hour": `1 hour`,
      "opt.hours": `{n} hours`,
      "set.langTitle": `Язык / Language`,
      "set.noNick": `no username`,
      "set.stars": `Stars spent in the bot: {n}`,
      "set.inviteFallback": `MESH helper: tasks, tomorrow's homework, and profile in one bot 👉`,
      "set.friends": `Friends: {n} · bonus {d} d Lite`,
      "set.invite": `Invite a friend (+3 days Lite)`,
      "set.inviteSend": `Send to a friend`,
      "set.inviteCopy": `Copy link`,
      "set.inviteCopied": `Link copied`,
      "set.offlineHint": `No server connection — open the app from the latest bot message`,
      "set.logout": `Sign out`,
      "set.changeSub": `Change plan`,
      "set.buySub": `Get a plan`,
      "set.forever": `forever`,
      "set.subLine": `Plan: {name} until {until}`,
      "set.admin": `Admin`,
      "set.usersCount": `Users: {n}`,
      "set.botStars": `Bot stars: {n}`,
      "set.users": `Users`,
      "plan.trial": `Trial`,
      "plan.lite": `Lite`,
      "plan.pro": `Pro`,
      "acc.unnamed": `Unnamed`,

      empty: `Nothing here yet`,
      solve: `Solve`,
      attachments: `Files`,
      topics: `Pick a topic`,
      random: `Random topic`,
      "ai.placeholder": `Task text or a question`,
      "ai.send": `Send`,
      "ai.attach": `Photo or file`,
      "ai.offline": `AI is not connected`,
      "ai.recognized": `Recognized text`,
      "ai.answer": `Answer`,
      "set.mesh": `Sign in to MESH`,
      "set.lang": `Language`,
      "set.theme": `Theme`,
      "set.dark": `Dark`,
      "set.light": `Light`,
      "set.shimmer": `Button shimmer`,
      "set.static": `Static buttons`,
      "set.sub": `Subscription`,
      "set.id": `Telegram ID`,
      "set.guest": `Guest`,
      "set.guestHint": `Open the diary from Telegram to see your name and id.`,
      "mesh.help": `Open school.mos.ru, sign in, then copy the Auth-Token header from a request to /api/family/.`,
      "mesh.token": `Auth-Token`,
      "mesh.save": `Save token`,
      "mesh.needApi": `The page URL has no api= server address.`,
      "period.1": `1 month`,
      "period.3": `3 months`,
      "period.6": `6 months`,
      "period.12": `12 months`,
      "period.note.12": `year`,
      "tier.light": `Lite`,
      "tier.pro": `Pro`,
      "feat.light": `Solve digital homework|Tomorrow's homework|1 MESH account`,
      "feat.pro": `Everything in Lite|Up to 3 MESH accounts with quick switching|Automatic digital homework solving — delay, accuracy %, and solve-time settings|Neuronka — a study helper`,
      "set.section.sub": `Subscription`,
      "set.section.account": `Account`,
      "set.section.general": `General`,
      "set.section.mesh": `MESH`,
      "set.none": `No subscription`,
      "set.until": `until`,
      "set.left": `left`,
      "set.days": `d`,
      "set.color": `Shimmer color`,
      "set.colorDone": `Done`,
      "set.notes": `Notifications`,
      "set.connected": `Connected`,
      "set.disconnected": `Not connected`,
      "set.apiDown": `Server is unreachable, continuing in the chat`,
      "set.accountsChat": `Accounts in chat`,
      "pay.chat": `Opening the bot chat…`,
      hello: `Hi, let's start talking`,
      "ai.field": `Enter a message...`,
      "ai.reason": `Reasoning`,
      "ai.search": `Search`,
      "pay.stars": `Pay with Stars`,
      "pay.rub": `Pay ₽`,
      "pay.soon": `Soon`,
      "pay.cheaper": `Cheaper`,
      "pay.needTelegram": `The invoice opens inside Telegram.`,
    },
  },
  t = `ru`,
  n = new Set();
function r() {
  return t;
}
function i(n) {
  return e[t][n] ?? e.ru[n] ?? n;
}
function xvT(n, r) {
  let a = i(n);
  return r
    ? a.replace(/\{(\w+)\}/g, (e, t) => (r[t] == null ? `` : String(r[t])))
    : a;
}
function xvMsg(n, r) {
  return xvT(n, r);
}
function a(e) {
  return i(`feat.${e}`).split(`|`);
}
function o(e) {
  (t = e), (document.documentElement.lang = e === `en` ? `en` : `ru`), n.forEach((e) => e());
}
function s(e) {
  n.add(e);
}
var c = `xvigay.settings`,
  l = `xvigay.subscription`,
  u = `xvigay.pass`,
  d = `xvigay.api`,
  f = `xvigay.api.good`,
  ee = `#ffffff`,
  te = new Set([`#d3212f`, `#de2636`]),
  ne = [`#ffffff`, `#d3212f`, `#9b1b30`, `#c45c26`, `#2f6fed`, `#1f8a4c`];
function re() {
  return ne;
}
function xvHex6(e) {
  let t = (e || ``).trim().toLowerCase();
  return /^#[0-9a-f]{6}$/.test(t) ? t : `#ffffff`;
}
function xvHsv(e) {
  let t = xvHex6(e).slice(1),
    n = parseInt(t.slice(0, 2), 16) / 255,
    r = parseInt(t.slice(2, 4), 16) / 255,
    i = parseInt(t.slice(4, 6), 16) / 255,
    a = Math.max(n, r, i),
    o = Math.min(n, r, i),
    s = a - o,
    c = 0;
  s &&
    ((c = a === n ? ((r - i) / s) % 6 : a === r ? (i - n) / s + 2 : (n - r) / s + 4), (c *= 60), c < 0 && (c += 360));
  return { h: c, s: a ? s / a : 0, v: a };
}
function xvFromHsv(e, t, n) {
  e = ((e % 360) + 360) % 360;
  let r = n * t,
    i = r * (1 - Math.abs(((e / 60) % 2) - 1)),
    a = n - r,
    o = 0,
    s = 0,
    c = 0;
  e < 60
    ? ((o = r), (s = i))
    : e < 120
      ? ((o = i), (s = r))
      : e < 180
        ? ((s = r), (c = i))
        : e < 240
          ? ((s = i), (c = r))
          : e < 300
            ? ((o = i), (c = r))
            : ((o = r), (c = i));
  let l = (e) =>
    Math.round((e + a) * 255)
      .toString(16)
      .padStart(2, `0`);
  return `#${l(o)}${l(s)}${l(c)}`;
}
function xvPalHtml() {
  if (!xvPal) return ``;
  let e = xvHex6(P.accent);
  return `<div class="color-palette" data-color-palette style="--cp-h:${xvHue}"><div class="cp-sv" data-cp-sv><i class="cp-sv-cur" data-cp-sv-cur style="left:${xvSat * 100}%;top:${(1 - xvVal) * 100}%"></i></div><div class="cp-hue" data-cp-hue><i class="cp-hue-cur" data-cp-hue-cur style="left:${(xvHue / 360) * 100}%"></i></div><div class="cp-bar"><span class="cp-preview" data-cp-preview style="background:${e}"></span><span class="cp-hex" data-cp-hex>${e}</span><button type="button" class="cp-done" data-cp-done>${i(`set.colorDone`)}</button></div></div>`;
}
function xvPaintPal() {
  let e = W(),
    t = xvFromHsv(xvHue, xvSat, xvVal);
  (P = { ...P, accent: t, shimmer: !0 }), ce(P);
  let n = e?.querySelector(`[data-color-open] .set-value`);
  n && (n.textContent = P.accent),
    e
      ?.querySelectorAll(`.swatch[data-color]`)
      .forEach((e) => e.classList.toggle(`is-on`, e.dataset.color === P.accent)),
    e?.querySelector(`.swatch-picker`)?.classList.toggle(`is-on`, !re().includes(P.accent));
  let r = e?.querySelector(`[data-color-palette]`);
  if (!r) return;
  r.style.setProperty(`--cp-h`, String(xvHue));
  let i = r.querySelector(`[data-cp-sv-cur]`);
  i && ((i.style.left = `${xvSat * 100}%`), (i.style.top = `${(1 - xvVal) * 100}%`));
  let a = r.querySelector(`[data-cp-hue-cur]`);
  a && (a.style.left = `${(xvHue / 360) * 100}%`);
  let o = r.querySelector(`[data-cp-preview]`);
  o && (o.style.background = P.accent);
  let s = r.querySelector(`[data-cp-hex]`);
  s && (s.textContent = P.accent);
}
function xvBindPad(e, t) {
  if (!e) return;
  let n = !1,
    r = (i) => {
      let a = e.getBoundingClientRect();
      a.width &&
        a.height &&
        t(
          Math.min(1, Math.max(0, (i.clientX - a.left) / a.width)),
          Math.min(1, Math.max(0, (i.clientY - a.top) / a.height)),
        );
    };
  e.addEventListener(`pointerdown`, (i) => {
    if (i.pointerType === `mouse` && i.button !== 0) return;
    i.preventDefault(), i.stopPropagation(), (n = !0), (xvPick = !0);
    try {
      e.setPointerCapture(i.pointerId);
    } catch {}
    r(i);
  }),
    e.addEventListener(`pointermove`, (i) => {
      n && (i.preventDefault(), r(i));
    });
  let a = () => {
    n && ((n = !1), (xvPick = !1), oe(P));
  };
  e.addEventListener(`pointerup`, a), e.addEventListener(`pointercancel`, a);
}
function p(e) {
  let t = (e || ``).trim().toLowerCase();
  return !t || te.has(t) ? ee : t;
}
function m() {
  return { lang: `ru`, theme: `dark`, accent: ee, shimmer: !0, notify: !0 };
}
function ie(e) {
  return { ...e, accent: p(e.accent) };
}
function xvLangPref() {
  try {
    let e = localStorage.getItem(`xvigay.lang`);
    if (e === `en` || e === `ru`) return e;
  } catch {}
  return null;
}
function xvSaveLang(e) {
  try {
    localStorage.setItem(`xvigay.lang`, e === `en` ? `en` : `ru`);
  } catch {}
}
function xvApplyLang(e) {
  let t = xvLangPref();
  if (t) return { ...e, lang: t };
  return { ...e, lang: e.lang === `en` ? `en` : `ru` };
}
function ae() {
  try {
    let e = localStorage.getItem(c);
    if (!e) return xvApplyLang(m());
    let t = JSON.parse(e),
      n = xvApplyLang(ie({ ...m(), ...t }));
    return p(t.accent) !== (t.accent || ``).trim().toLowerCase() && localStorage.setItem(c, JSON.stringify(n)), n;
  } catch {
    return xvApplyLang(m());
  }
}
function oe(e) {
  localStorage.setItem(c, JSON.stringify(e));
  xvSaveLang(e.lang);
  let t = window.Telegram?.WebApp?.CloudStorage;
  try {
    t?.setItem?.(c, JSON.stringify(e), () => void 0);
  } catch {}
}
function se(e) {
  let t = e.replace(`#`, ``);
  if (t.length !== 6) return `#16161a`;
  let n = Number.parseInt(t.slice(0, 2), 16),
    r = Number.parseInt(t.slice(2, 4), 16),
    i = Number.parseInt(t.slice(4, 6), 16);
  return (0.299 * n + 0.587 * r + 0.114 * i) / 255 > 0.62 ? `#16161a` : `#ffffff`;
}
function ce(e) {
  let t = p(e.accent);
  (document.documentElement.dataset.theme = e.theme),
    document.documentElement.style.setProperty(`--accent`, t),
    document.documentElement.style.setProperty(`--on-accent`, se(t)),
    document.documentElement.classList.toggle(`no-shimmer`, !e.shimmer),
    document
      .querySelector(`meta[name="theme-color"]`)
      ?.setAttribute(`content`, e.theme === `light` ? `#f4f4f5` : `#070708`),
    o(e.lang);
}
function le() {
  try {
    let e = localStorage.getItem(l);
    if (!e) return null;
    let t = JSON.parse(e);
    if (t && (t.kind === `plan` || t.kind === `trial`)) {
      (t.tier === `premium` || t.tier === `super`) && (t.tier = `pro`);
      return t;
    }
  } catch {}
  return null;
}
function ue(e) {
  e ? localStorage.setItem(l, JSON.stringify(e)) : localStorage.removeItem(l);
}
function de(e) {
  return e === `light`
    ? `lite`
    : e === `premium` || e === `super`
      ? `pro`
      : e === `trial` || e === `lite` || e === `pro`
        ? e
        : null;
}
function fe() {
  try {
    let e = localStorage.getItem(u);
    if (!e) return null;
    let t = JSON.parse(e),
      n = de(t.plan ?? null),
      r = Number(t.until);
    return !n || !Number.isFinite(r) || r <= Date.now() / 1e3 ? null : { plan: n, until: r };
  } catch {
    return null;
  }
}
function pe(e) {
  localStorage.setItem(u, JSON.stringify(e));
}
function me() {
  let e = new URLSearchParams(location.search),
    t = de(e.get(`plan`)),
    n = Number(e.get(`until`));
  if (!t || !Number.isFinite(n) || n <= Date.now() / 1e3) return fe();
  let r = { plan: t, until: n };
  return pe(r), r;
}
function he(e) {
  return e === `trial`
    ? i(`plan.trial`)
    : e === `lite` || e === `light`
      ? i(`plan.lite`)
      : e === `pro` || e === `premium` || e === `super`
        ? i(`plan.pro`)
        : e;
}
function ge(e) {
  let t = new Date(e * 1e3);
  return `${String(t.getUTCDate()).padStart(2, `0`)}.${String(t.getUTCMonth() + 1).padStart(2, `0`)}.${t.getUTCFullYear()}`;
}
function _e() {
  try {
    sessionStorage.removeItem(d);
  } catch {}
}
function xvAllowedApiUrl(e) {
  try {
    let t = String(e || ``).trim();
    if (!t) return !1;
    let n = new URL(t);
    if (n.username || n.password) return !1;
    let r = n.hostname.toLowerCase();
    if (!r || r.includes(`..`) || r.startsWith(`.`) || r.endsWith(`.`)) return !1;
    if (r === `localhost` || r === `127.0.0.1`) return n.protocol === `http:` || n.protocol === `https:`;
    if (n.protocol !== `https:`) return !1;
    return (
      r === `168-113-158-129.sslip.io` ||
      r.endsWith(`.trycloudflare.com`) ||
      r.endsWith(`.free.pinggy.net`) ||
      r.endsWith(`.pinggy-free.link`) ||
      r.endsWith(`.pinggy.link`)
    );
  } catch {
    return !1;
  }
}
function xvNormalizeApiUrl(e) {
  let t = String(e || ``)
    .trim()
    .replace(/\/$/, ``);
  return xvAllowedApiUrl(t) ? t : ``;
}
function ve() {
  return xvNormalizeApiUrl(new URLSearchParams(location.search).get(`api`) || ``);
}
function ye() {
  try {
    let e = xvNormalizeApiUrl(localStorage.getItem(f) || ``);
    if (!e)
      try {
        localStorage.removeItem(f);
      } catch {}
    return e;
  } catch {
    return ``;
  }
}
function be(e) {
  let t = xvNormalizeApiUrl(e);
  if (t) {
    try {
      sessionStorage.setItem(d, t);
    } catch {}
    try {
      localStorage.setItem(f, t);
    } catch {}
    try {
      if (new URL(t).hostname.toLowerCase().endsWith(`trycloudflare.com`))
        localStorage.setItem(xvTunnelKey, t);
    } catch {}
  }
}
function xe() {
  try {
    let e = xvNormalizeApiUrl(sessionStorage.getItem(d) || ``);
    if (!e)
      try {
        sessionStorage.removeItem(d);
      } catch {}
    return e;
  } catch {
    return ``;
  }
}
var xvBuiltinTunnel = `https://desired-remaining-isolated-atlanta.trycloudflare.com`,
  xvTunnelKey = `xvigay.api.tunnel`;
function xvSavedTunnel() {
  try {
    let e = xvNormalizeApiUrl(localStorage.getItem(xvTunnelKey) || ``);
    return e && new URL(e).hostname.toLowerCase().endsWith(`trycloudflare.com`) ? e : ``;
  } catch {
    return ``;
  }
}
function Se(e = ``) {
  let t = [
      ve(),
      xe(),
      ye(),
      xvNormalizeApiUrl(`https://168-113-158-129.sslip.io`),
      xvSavedTunnel(),
      xvNormalizeApiUrl(xvBuiltinTunnel),
    ],
    skip = xvNormalizeApiUrl(e),
    seen = new Set(),
    out = [];
  for (let r of t) r && r !== skip && !seen.has(r) && (seen.add(r), out.push(r));
  return out;
}
function Ce() {
  let e = ve();
  if (e) {
    try {
      sessionStorage.setItem(d, e);
    } catch {}
    return e;
  }
  return xe();
}
async function we(e) {
  let t = window.Telegram?.WebApp?.CloudStorage;
  if (!t?.getItem) return e;
  try {
    let n = await new Promise((e) => {
      try {
        t.getItem(c, (t, n) => e(n || ``));
      } catch {
        e(``);
      }
    });
    if (!n) return ie(e);
    let r = JSON.parse(n),
      i = ie({ ...e, ...r });
    return (r.accent || ``).trim().toLowerCase() !== i.accent && oe(i), i;
  } catch {
    return e;
  }
}
function Te() {
  return Ee();
}
function Ee() {
  let e = window.Telegram?.WebApp,
    t = e?.initDataUnsafe?.user;
  if (t && (t.id || t.first_name || t.username)) return t;
  let n = Oe();
  if (!n) return null;
  try {
    let e = new URLSearchParams(n).get(`user`);
    if (!e) return null;
    let t = JSON.parse(e);
    return t && typeof t == `object` ? t : null;
  } catch {
    return null;
  }
}
var xvTgInitKey = `xvigay_tg_init_data`;
function xvSaveTgInit(e) {
  if (!e) return;
  try {
    sessionStorage.setItem(xvTgInitKey, e);
  } catch {}
}
function xvLoadTgInit() {
  try {
    return sessionStorage.getItem(xvTgInitKey) || ``;
  } catch {
    return ``;
  }
}
function De() {
  let e = location.hash.startsWith(`#`) ? location.hash.slice(1) : location.hash;
  return new URLSearchParams(e).get(`tgWebAppData`) || ``;
}
function xvCaptureTgInit() {
  let e = window.Telegram?.WebApp?.initData || De() || ``;
  return e ? (xvSaveTgInit(e), e) : xvLoadTgInit();
}
function Oe() {
  return xvCaptureTgInit() || ``;
}
xvCaptureTgInit();
try {
  window.addEventListener(`xvigay-telegram`, xvCaptureTgInit);
} catch {}
function ke(e) {
  let t = window.Telegram?.WebApp;
  try {
    t?.openTelegramLink ? t.openTelegramLink(e) : window.open(e, `_blank`);
  } catch {
    window.open(e, `_blank`);
  }
}
function Ae(e) {
  let t = e ? `https://t.me/Xvigay?start=${e}` : `https://t.me/Xvigay`,
    n = window.Telegram?.WebApp;
  try {
    n?.openTelegramLink ? n.openTelegramLink(t) : window.open(t, `_blank`);
  } catch {}
  window.setTimeout(() => {
    try {
      n?.close();
    } catch {}
  }, 600);
}
function je() {
  let e = window.Telegram?.WebApp;
  return !e || (e.platform === `unknown` && !e.initData) ? null : e;
}
function Me() {
  let e = window.Telegram?.WebApp;
  if (e)
    try {
      e.ready(), e.expand();
    } catch {}
  let t = je();
  if (t) {
    try {
      t.setHeaderColor(`#070708`), t.setBackgroundColor(`#070708`);
    } catch {}
    t.disableVerticalSwipes?.();
  }
}
function Ne() {
  let e = je()?.HapticFeedback;
  if (!e) return () => {};
  let t = window.setInterval(() => {
      e.impactOccurred(`medium`);
    }, 80),
    n = window.setTimeout(() => {
      window.clearInterval(t), e.impactOccurred(`heavy`);
    }, 360),
    r = window.setTimeout(() => {
      e.impactOccurred(`rigid`);
    }, 520);
  return () => {
    window.clearInterval(t), window.clearTimeout(n), window.clearTimeout(r);
  };
}
function Pe() {
  je()?.HapticFeedback?.selectionChanged();
}
function Fe() {
  je()?.HapticFeedback?.impactOccurred(`light`);
}
function xvMoscowNow() {
  let e = new Intl.DateTimeFormat(`en-CA`, {
      timeZone: `Europe/Moscow`,
      year: `numeric`,
      month: `2-digit`,
      day: `2-digit`,
      hour: `2-digit`,
      minute: `2-digit`,
      hourCycle: `h23`,
    }).formatToParts(new Date()),
    t = (n) => e.find((e) => e.type === n)?.value || ``;
  return {
    iso: `${t(`year`)}-${t(`month`)}-${t(`day`)}`,
    hour: Number(t(`hour`)),
    minute: Number(t(`minute`)),
  };
}
function xvAddDays(e, t) {
  let n = String(e || ``).split(`-`).map(Number);
  if (n.length !== 3 || n.some((e) => !Number.isFinite(e))) return ``;
  let r = new Date(Date.UTC(n[0], n[1] - 1, n[2] + Number(t || 0)));
  return `${r.getUTCFullYear()}-${String(r.getUTCMonth() + 1).padStart(2, `0`)}-${String(r.getUTCDate()).padStart(2, `0`)}`;
}
function xvDates() {
  let e = xvMoscowNow(),
    t = e.hour < 8 || (e.hour === 8 && e.minute < 30),
    n = t ? xvAddDays(e.iso, -1) : e.iso;
  return {
    calendarToday: e.iso,
    effectiveToday: n,
    tomorrowDate: xvAddDays(n, 1),
    yesterdayDate: xvAddDays(n, -1),
    beforeMorning: t,
  };
}
function xvWeekdayNum(e) {
  let t = String(e || ``).split(`-`).map(Number);
  if (t.length !== 3) return 0;
  let n = new Date(Date.UTC(t[0], t[1] - 1, t[2], 12)).getUTCDay();
  return n === 0 ? 7 : n;
}
function xvWeekStart(e) {
  return xvAddDays(e, 1 - xvWeekdayNum(e));
}
function xvDateKey(e) {
  if (e == null || e === ``) return ``;
  if (typeof e == `object`) return xvDateKey(e.deadline ?? e.due ?? e.due_date ?? e.date ?? e.until);
  if (typeof e == `number` && Number.isFinite(e)) {
    let t = e < 1e12 ? e * 1e3 : e,
      n = new Intl.DateTimeFormat(`en-CA`, {
        timeZone: `Europe/Moscow`,
        year: `numeric`,
        month: `2-digit`,
        day: `2-digit`,
      }).format(new Date(t));
    return /^\d{4}-\d{2}-\d{2}$/.test(n) ? n : ``;
  }
  let t = String(e).trim();
  if (!t) return ``;
  let n = t.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (n) return `${n[1]}-${n[2]}-${n[3]}`;
  n = t.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})/);
  if (n) return `${n[3]}-${String(n[2]).padStart(2, `0`)}-${String(n[1]).padStart(2, `0`)}`;
  if (/^\d{10,13}$/.test(t)) return xvDateKey(Number(t));
  let r = new Date(t);
  return Number.isNaN(r.getTime()) ? `` : xvDateKey(r.getTime());
}
function xvFmtDateKey(e) {
  let t = String(e || ``).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return t ? `${t[3]}.${t[2]}.${t[1]}` : String(e || ``);
}
function xvDateLabel(e) {
  let t = xvDateKey(e);
  if (!t) return String((e && typeof e == `object` ? e.deadline : e) || ``);
  let n = xvDates();
  if (t === n.tomorrowDate) return i(`dueTomorrow`);
  if (t === n.yesterdayDate) return i(`dueYesterday`);
  if (t === n.effectiveToday) return i(`dueToday`);
  let r = xvWeekStart(n.calendarToday),
    a = xvAddDays(r, 6);
  if (t >= r && t <= a) return i(`weekday.${xvWeekdayNum(t)}`);
  return xvFmtDateKey(t);
}
function h(e) {
  return xvAddDays(xvMoscowNow().iso, e);
}
var Ie = `Как интернет меняет дружбу
Зачем школе дневник
Город, в котором хочется жить`;
function Le() {
  return [
    {
      id: `hw-alg`,
      subject: `Алгебра`,
      title: `№214, №215`,
      text: `Решите №214 и №215 из учебника. В ответе напишите ход решения, не только ответ.`,
      deadline: h(1),
      assigned_at: h(-1),
      status: `open`,
      attachments: [],
    },
    {
      id: `hw-rus`,
      subject: `Русский язык`,
      title: `Сочинение`,
      text: `Напишите сочинение на одну из тем из приложенного файла. Объём — около 150 слов.`,
      deadline: h(1),
      assigned_at: h(0),
      status: `open`,
      attachments: [{ name: `temy.txt`, url: ``, content: Ie, kind: `text` }],
    },
    {
      id: `hw-phy`,
      subject: `Физика`,
      title: `Параграф 18`,
      text: `Прочитайте параграф 18 и ответьте на вопросы 1–4 в конце.`,
      deadline: h(3),
      assigned_at: h(-2),
      status: `open`,
      attachments: [],
    },
    {
      id: `hw-his`,
      subject: `История`,
      title: `Конспект`,
      text: `Составьте краткий конспект по теме «Реформы 1860-х».`,
      deadline: h(5),
      assigned_at: h(-3),
      status: `open`,
      attachments: [],
    },
  ];
}
function Re() {
  return [
    {
      id: `cdz-1`,
      subject: `Алгебра`,
      title: `Тренировка №14`,
      text: `На дом: выполнить ЦДЗ «Тренировка №14» в библиотеке МЭШ.`,
      deadline: h(1),
      assigned_at: h(0),
      status: `open`,
      important: !0,
      attachments: [],
    },
    {
      id: `cdz-2`,
      subject: `Русский язык`,
      title: `Тест по причастиям`,
      text: `Выполнить ЦДЗ: тест по причастиям, попытка одна.`,
      deadline: h(0),
      assigned_at: h(-1),
      status: `open`,
      important: !0,
      attachments: [],
    },
    {
      id: `cdz-3`,
      subject: `Физика`,
      title: `Самопроверка`,
      text: `По желанию пройдите цифровой тренажёр по силам.`,
      deadline: h(4),
      assigned_at: h(-1),
      status: `open`,
      important: !1,
      attachments: [],
    },
    {
      id: `cdz-4`,
      subject: `История`,
      title: `Повторение`,
      text: `ЦДЗ по параграфу 12. Срок уже прошёл.`,
      deadline: h(-2),
      assigned_at: h(-6),
      status: `overdue`,
      important: !1,
      attachments: [],
    },
    {
      id: `cdz-5`,
      subject: `Английский язык`,
      title: `Vocabulary quiz`,
      text: `Выполнить ЦДЗ Vocabulary quiz.`,
      deadline: h(-1),
      assigned_at: h(-4),
      status: `done`,
      important: !0,
      attachments: [],
    },
    {
      id: `cdz-6`,
      subject: `Квантовая физика`,
      title: `Волновая функция`,
      text: `Выполнить ЦДЗ по квантовой физике: волновая функция и измерение.`,
      deadline: h(-12),
      assigned_at: h(-16),
      status: `overdue`,
      important: !1,
      attachments: [],
    },
    {
      id: `cdz-7`,
      subject: `Алгебра`,
      title: `Контрольная №3`,
      text: `ЦДЗ: контрольная работа №3.`,
      deadline: h(-8),
      assigned_at: h(-11),
      status: `done`,
      important: !0,
      attachments: [],
    },
  ];
}
function ze(e) {
  return /сочинен|essay/i.test(e);
}
function Be(e) {
  return e.attachments.flatMap((e) =>
    e.content
      .split(
        `
`,
      )
      .map((e) => e.trim())
      .filter(Boolean),
  );
}
var Ve = `xvigay_web_token`;
function He() {
  try {
    return localStorage.getItem(Ve) || ``;
  } catch {
    return ``;
  }
}
function Ue(e) {
  try {
    localStorage.setItem(Ve, e);
  } catch {}
}
function We() {
  try {
    localStorage.removeItem(Ve);
  } catch {}
}
function Ge() {
  return !!(Oe() || xvLoadTgInit() || window.Telegram?.WebApp?.initDataUnsafe?.user?.id);
}
function g(e = !1) {
  let t = new Headers();
  t.set(`X-Pinggy-No-Screen`, `1`);
  let n = Oe();
  if (n) t.set(`X-Telegram-Init-Data`, n);
  else {
    let e = He();
    e && t.set(`Authorization`, `Bearer ${e}`);
  }
  return e && t.set(`Content-Type`, `application/json`), t;
}
function Ke(e) {
  e.status === 401 && !Oe() && He() && (We(), window.dispatchEvent(new Event(`xvigay-web-logout`)));
}
var qe = !1,
  Je = ``,
  Ye = null;
async function Xe(e, t, n) {
  let r = new AbortController(),
    i = window.setTimeout(() => r.abort(), n);
  try {
    return await fetch(e, { ...t, signal: r.signal });
  } finally {
    window.clearTimeout(i);
  }
}
function _() {
  let e = xvNormalizeApiUrl(Je || Ce());
  if (e && !qe) {
    qe = !0;
    let t = document.createElement(`link`);
    (t.rel = `preconnect`), (t.href = e), (t.crossOrigin = `anonymous`), document.head.appendChild(t);
  }
  return e;
}
var Ze = new Set(),
  Qe = !1;
function $e() {
  return Qe;
}
function et(e) {
  Ze.add(e);
}
function tt(e) {
  Qe !== !e && ((Qe = !e), Ze.forEach((e) => e()));
}
function nt(e) {
  return (
    (e instanceof DOMException && e.name === `AbortError`) ||
    e instanceof TypeError ||
    (e instanceof Error && (e.name === `AbortError` || e.message === `no-api`))
  );
}
async function v(e, t = {}, n = 4e3) {
  try {
    let r = await Xe(e, t, n);
    return tt(!0), Ke(r), r;
  } catch (e) {
    throw (tt(!1), e);
  }
}
async function rt(e, t) {
  try {
    return (await Xe(`${e}/api/health`, { headers: g() }, t)).ok;
  } catch {
    return !1;
  }
}
async function it(e = 6e3, skip = ``) {
  if (Je && Je !== skip) return Je;
  return (
    Ye ||
    ((Ye = (async () => {
      let t = Se(skip);
      if (!t.length) return tt(!1), ``;
      let i = await new Promise((resolve) => {
        let left = t.length,
          done = !1;
        for (let base of t)
          rt(base, e)
            .then((ok) => {
              if (done) return;
              if (ok) {
                done = !0;
                resolve(base);
                return;
              }
              left -= 1;
              if (left <= 0) resolve(``);
            })
            .catch(() => {
              if (done) return;
              left -= 1;
              if (left <= 0) resolve(``);
            });
      });
      return i ? ((Je = i), be(i), tt(!0), i) : (_e(), tt(!1), ``);
    })().finally(() => {
      Ye = null;
    })),
    Ye)
  );
}
async function y(e, t = 4e3) {
  let n = await it(Math.min(t, 6e3));
  if (!n) throw (tt(!1), Error(`no-api`));
  try {
    let r = await v(`${n}${e}`, { headers: g() }, t);
    if (!r.ok) throw Error(String(r.status));
    return await r.json();
  } catch (err) {
    if (!nt(err)) throw err;
    let failed = n;
    if (Je === failed) Je = ``;
    let next = await it(Math.min(t, 4e3), failed);
    if (!next || next === failed) throw err;
    let r = await v(`${next}${e}`, { headers: g() }, t);
    if (!r.ok) throw Error(String(r.status));
    be(next);
    return await r.json();
  }
}
var at = `xvigay.cdz`,
  ot = `xvigay.hw`,
  st = `xvigay.me`;
function ct(e) {
  try {
    let t = localStorage.getItem(e);
    return t ? JSON.parse(t) : null;
  } catch {
    return null;
  }
}
function lt(e, t) {
  try {
    localStorage.setItem(e, JSON.stringify(t));
  } catch {}
}
function ut() {
  let e = ct(at);
  return Array.isArray(e) ? cdzDedupe(e) : null;
}
function dt() {
  let e = ct(ot);
  return Array.isArray(e) ? e : null;
}
function ft() {
  return ct(st);
}
var pt = 7961988985,
  mt = `xvigay_last_profile`;
function ht(e) {
  return `xvigay_profile_${e}`;
}
function gt(e) {
  return (e || ``).trim().replace(/^@/, ``).toLowerCase();
}
function _t(e) {
  return `xvigay_profile_user_${e}`;
}
function vt(e) {
  try {
    let t = localStorage.getItem(e);
    if (!t) return null;
    let n = JSON.parse(t);
    return !n || typeof n != `object` || !Number(n.user_id) ? null : n;
  } catch {
    return null;
  }
}
function yt(e) {
  if (!e.user_id) return;
  let t = JSON.stringify(e);
  try {
    localStorage.setItem(ht(e.user_id), t);
    let n = gt(e.username);
    n && localStorage.setItem(_t(n), t), localStorage.setItem(mt, t);
  } catch {}
  lt(st, e);
}
function bt() {
  let e = Ee();
  return e?.id ? e : null;
}
function xt() {
  let e = bt();
  if (e?.id) {
    let t = vt(ht(e.id));
    if (t) return t;
  }
  let t = gt(e?.username);
  if (t) {
    let e = vt(_t(t));
    if (e) return e;
  }
  let n = vt(mt) || ft();
  return n && (!e?.id || n.user_id === e.id || (t && gt(n.username) === t)) ? n : null;
}
function St() {
  return !!(xt() || vt(mt));
}
function xvCreator(e, t) {
  return Number(e) === pt || gt(t) === `likvaerss`;
}
function xvBoost(e) {
  if (!e || typeof e != `object`) return e;
  (e.mesh && typeof e.mesh == `object`) || (e.mesh = { connected: !1, name: `` });
  (e.subscription && typeof e.subscription == `object`) || (e.subscription = { active: !1 });
  if (e.subscription.tier === `premium` || e.subscription.tier === `super`) e.subscription.tier = `pro`;
  if (xvCreator(e.user_id, e.username)) {
    (e.is_admin = !0), (e.is_creator = !0), (e.role = `creator`);
    let t = e.subscription;
    (t.active && t.tier === `pro` && t.forever) ||
      (e.subscription = { ...t, active: !0, tier: `pro`, forever: !0, until_label: `навсегда`, days_left: null });
  }
  return e;
}
function xvOfflineProfile() {
  let e = bt(),
    t = xt();
  if (!e?.id && !t?.user_id) return null;
  let n = Number(e?.id || t.user_id) || 0;
  return xvBoost({
    user_id: n,
    username: e?.username || t?.username || ``,
    first_name: e?.first_name || t?.first_name || ``,
    last_name: e?.last_name || t?.last_name || ``,
    photo_url: e?.photo_url || t?.photo_url || ``,
    subscription: t?.subscription || { active: !1 },
    mesh: t?.mesh || { connected: !1, name: `` },
    stars_spent: t?.stars_spent ?? 0,
    is_admin: !!t?.is_admin,
    referral: t?.referral,
    offline_fallback: !0,
  });
}
function xvInTelegram() {
  if (Ge()) return !0;
  try {
    if (/(^|[#&?])tgWebApp/i.test(location.hash) || /(^|[?&])tgWebApp/i.test(location.search)) return !0;
  } catch {}
  return !1;
}
function Ct() {
  let e = bt(),
    t = xt();
  if (!e?.id && !t?.user_id) return null;
  let n = e?.id || t.user_id,
    r = !!(e?.username && t && gt(t.username) === gt(e.username)),
    i = t && (t.user_id === n || !e?.id || r) ? t : null;
  return {
    user_id: n,
    username: e?.username || i?.username || ``,
    first_name: e?.first_name || i?.first_name || ``,
    last_name: e?.last_name || i?.last_name || ``,
    photo_url: e?.photo_url || i?.photo_url || ``,
    subscription: i?.subscription || { active: !1 },
    mesh: i?.mesh || { connected: !1, name: `` },
    stars_spent: i?.stars_spent ?? 0,
    is_admin: !!i?.is_admin || n === pt,
    is_creator: !!i?.is_creator,
    role: i?.role,
    referral: i?.referral,
  };
}
function cdzDedupe(e) {
  let t = new Set(),
    n = [];
  for (let r of e || []) {
    if (!r || typeof r != `object`) continue;
    let e = r.id == null || r.id === `` ? `` : String(r.id);
    if (e) {
      if (t.has(e)) continue;
      t.add(e);
    }
    n.push(r);
  }
  return n;
}
function cdzItemsOf(e) {
  let t = Array.isArray(e?.items) ? e.items : Array.isArray(e?.cdz) ? e.cdz : [];
  return cdzDedupe(t);
}
async function wt() {
  try {
    let e = await y(`/api/cdz`, 12e3),
      t = cdzItemsOf(e);
    return e.demo || lt(at, t), { items: t, demo: !!e.demo, partial: !!e.partial };
  } catch {
    return { items: [], demo: !0 };
  }
}
async function Tt() {
  try {
    let e = await y(`/api/homework`),
      t = e.items;
    return e.demo || lt(ot, t), { items: t, demo: !!e.demo };
  } catch {
    return { items: Le(), demo: !0 };
  }
}
async function Et(e) {
  let t = _();
  if (!t) return { ok: !1, detail: `no-api` };
  try {
    let n = await v(`${t}/api/mesh/login`, { method: `POST`, headers: g(!0), body: JSON.stringify({ token: e }) }),
      r = await n.json().catch(() => ({}));
    return n.ok ? { ok: !0, detail: r.name || `` } : { ok: !1, detail: `no-api` };
  } catch {
    return { ok: !1, detail: `no-api` };
  }
}
async function Dt() {
  try {
    return await y(`/api/admin/summary`);
  } catch {
    return null;
  }
}
async function Ot(e = ``) {
  return (await y(`/api/admin/users?q=${encodeURIComponent(e)}`)).users || [];
}
async function kt(e) {
  try {
    return await y(`/api/admin/users/${e}`);
  } catch {
    return null;
  }
}
async function At(e, t) {
  let n = _();
  return n
    ? (await v(`${n}/api/admin/users/${e}/${t ? `unban` : `ban`}`, { method: `POST`, headers: g(!0), body: `{}` })).ok
    : !1;
}
async function jt(e, t, n, r) {
  let i = _();
  return i
    ? (
        await v(`${i}/api/admin/users/${e}/subscription`, {
          method: `POST`,
          headers: g(!0),
          body: JSON.stringify({ tier: t, months: n, forever: r }),
        })
      ).ok
    : !1;
}
async function Mt(e) {
  let t = _();
  return t
    ? (await v(`${t}/api/admin/users/${e}/subscription/clear`, { method: `POST`, headers: g(!0), body: `{}` })).ok
    : !1;
}
async function Nt(e) {
  let t = _();
  if (!t) return !1;
  try {
    return (
      await v(`${t}/api/mesh/accounts/switch`, { method: `POST`, headers: g(!0), body: JSON.stringify({ id: e }) })
    ).ok;
  } catch {
    return !1;
  }
}
async function Pt() {
  let e = St(),
    t = Date.now() + (e ? 5e3 : 12e3),
    n = e ? 5e3 : 6e3,
    r = e ? [0, 600] : [0, 700, 1400];
  for (let e = 0; e < r.length; e += 1) {
    let i = t - Date.now();
    if (i < 400) break;
    let a = Math.min(r[e] ?? 0, i);
    a > 0 && (await new Promise((e) => window.setTimeout(e, a)));
    let o = Math.min(n, t - Date.now());
    if (o < 400) break;
    try {
      let e = await y(`/api/me`, o);
      if (e && Number(e.user_id) > 0) return yt(e), e;
      if (e) return e;
    } catch (e) {
      nt(e) && (Je = ``);
    }
  }
  return null;
}
async function Ft(e, t) {
  let n = await it(6e3);
  if (!n) throw Error(`no-api`);
  let r = await v(`${n}${e}`, { method: `POST`, headers: g(!0), body: JSON.stringify(t) }, 8e3),
    i = await r.json().catch(() => ({}));
  return { status: r.status, data: i };
}
function xvSafeApiText(e, t) {
  let n = String(e || ``);
  return !n || /init-data|x-telegram|unauthorized|\b401\b|bearer\s|authorization/i.test(n) ? t || `` : n;
}
function It(e, t, n) {
  let r = xvSafeApiText(t, ``);
  return r
    ? r
    : e === 401
      ? `Сессия устарела. Открой мини-приложение заново из бота — и всё заработает.`
      : e === 404
        ? `Сначала нажмите /start в боте @Xvigay`
        : e === 429
          ? `Подождите немного и запросите код снова`
          : e === 403
            ? `Доступ ограничен`
            : n;
}
async function Lt(e) {
  try {
    let { status: t, data: n } = await Ft(`/api/auth/request-code`, { username: e });
    return t >= 200 && t < 300 && n.ok
      ? { ok: !0, detail: `` }
      : { ok: !1, detail: It(t, n.detail, `Не удалось отправить код`) };
  } catch {
    return { ok: !1, detail: `Нет связи с сервером` };
  }
}
async function Rt(e, t) {
  try {
    let { status: n, data: r } = await Ft(`/api/auth/verify-code`, { username: e, code: t }),
      i = typeof r.token == `string` ? r.token : ``;
    return n >= 200 && n < 300 && r.ok && i
      ? { ok: !0, token: i, detail: `` }
      : { ok: !1, token: ``, detail: It(n, r.detail, `Не удалось войти`) };
  } catch {
    return { ok: !1, token: ``, detail: `Нет связи с сервером` };
  }
}
async function zt() {
  try {
    return await y(`/api/health`);
  } catch {
    return { rub: !1, ai: !1 };
  }
}
async function Bt(e, t, n = ``, r = !1, i = !1, a = !1) {
  let o = _();
  if (!o) return { ok: !1, offline: !0 };
  try {
    let s = new FormData();
    s.set(`text`, e),
      s.set(`topic`, n),
      s.set(`reasoning`, r ? `1` : ``),
      s.set(`search`, i ? `1` : ``),
      a && s.set(`neuron`, `1`),
      t.forEach((e) => s.append(`files`, e, e.name));
    let c = await v(`${o}/api/ai/solve`, { method: `POST`, headers: g(), body: s }),
      l = await c.json().catch(() => ({}));
    return c.status === 403
      ? { ok: !1, locked: !0 }
      : !c.ok || l.ok === !1
        ? { ok: !1, offline: !0 }
        : { ok: !0, answer: l.answer, recognized: l.recognized };
  } catch {
    return { ok: !1, offline: !0 };
  }
}
var Vt = [`cdz`, `hw`, `ai`, `raffle`, `set`];
function Ht() {
  return Vt.filter((e) => e !== `hw` && e !== `ai`);
}
function Ut(e) {
  return Ht().includes(e);
}
var Wt = [60, 80, 100],
  Gt = [5, 10, 15],
  Kt = [
    { id: `p1`, subject: `Алгебра`, title: `Тренировка №14`, date: `05.12.2026`, status: `open`, count: 12 },
    { id: `p2`, subject: `Русский язык`, title: `Тест по причастиям`, date: `04.12.2026`, status: `open`, count: 8 },
    { id: `p3`, subject: `Физика`, title: `Силы и давление`, date: `08.12.2026`, status: `open`, count: 15 },
    { id: `p4`, subject: `История`, title: `Повторение §12`, date: `02.12.2026`, status: `overdue`, count: 6 },
    { id: `p5`, subject: `Биология`, title: `Клетка`, date: `06.12.2026`, status: `open`, count: 18 },
    { id: `p6`, subject: `Английский язык`, title: `Vocabulary quiz`, date: `03.12.2026`, status: `open`, count: 10 },
  ],
  b = `list`,
  qt = ``,
  x = `percent`,
  S = !1,
  C = !1,
  Jt = ``,
  Yt = ``,
  w = ``,
  T = null,
  E = null,
  D = 0,
  Xt = 0,
  O = 0,
  k = 0;
function A(e) {
  return e.replace(
    /[&<>"']/g,
    (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;`, "'": `&#39;` })[e] ?? e,
  );
}
function Zt(e) {
  let t = e % 10,
    n = e % 100;
  return t === 1 && n !== 11 ? `задание` : t >= 2 && t <= 4 && (n < 12 || n > 14) ? `задания` : `заданий`;
}
function Qt(e, t) {
  let n = Math.round((e * t) / 100);
  return Math.min(e, Math.max(0, n));
}
function $t(e, t) {
  return e <= 0 ? 0 : Math.round((t * 100) / e);
}
function en() {
  return Kt.find((e) => e.id === qt);
}
function tn(e) {
  return e === `done` ? `Сдано` : e === `overdue` ? `Просрочено` : `К сроку`;
}
function nn() {
  (x = `percent`),
    (S = !1),
    (C = !1),
    (Jt = ``),
    (Yt = ``),
    (w = ``),
    (T = null),
    (E = null),
    (D = 0),
    (Xt = 0),
    (O = 0),
    window.clearInterval(k),
    (k = 0);
}
function rn(e) {
  return E === null ? (T === null ? 0 : Qt(e.count, T)) : E;
}
function an() {
  return b === `list` || !en() ? on() : sn(en());
}
function on() {
  return `<header class="app-head"><h2>ЦДЗ</h2><span class="demo-pill">Демо</span></header>
    <p class="muted">Прототип на демо-данных. В МЭШ ничего не отправляется.</p>
    <div class="list">${Kt.map(
      (e) => `<button type="button" class="row as-btn" data-proto-open="${e.id}">
        <div><b>${A(e.subject)}</b><p>${A(e.title)}</p><p>${e.count} ${Zt(e.count)}</p></div>
        <div class="row-meta"><span>${A(e.date)}</span><em class="st st-${e.status}">${tn(e.status)}</em></div>
      </button>`,
    ).join(``)}</div>`;
}
function sn(e) {
  let t = `<button type="button" class="text-back" data-proto-back>Назад</button>
    <header class="app-head"><h2>${A(e.title)}</h2></header>
    <p class="muted">${A(e.date)}</p>
    <p class="kicker">В ЦДЗ ${e.count} ${Zt(e.count)}</p>`;
  return b === `goal`
    ? `${t}${cn(e)}`
    : b === `time`
      ? `${t}${ln()}`
      : b === `confirm`
        ? `${t}${un(e)}`
        : b === `run`
          ? `${t}${dn(e)}`
          : `${t}${fn(e)}`;
}
function cn(e) {
  let t = Wt.map((t) => {
      let n = Qt(e.count, t);
      return `<button type="button" class="btn proto-opt${!S && T === t ? ` is-on` : ``}" data-proto-percent="${t}"><span class="btn-label">${t}% — ${n} из ${e.count}</span></button>`;
    }).join(``),
    n = S
      ? `<div class="proto-custom">
        <div class="chips">
          <button type="button" class="chip ${x === `percent` ? `is-on` : ``}" data-proto-unit="percent">Проценты</button>
          <button type="button" class="chip ${x === `count` ? `is-on` : ``}" data-proto-unit="count">Число</button>
        </div>
        <input class="proto-input" data-proto-draft inputmode="numeric" value="${A(Jt)}" placeholder="${x === `percent` ? `1–100` : `1–${e.count}`}">
        ${w ? `<p class="proto-error">${A(w)}</p>` : ``}
        <button type="button" class="btn" data-proto-apply><span class="btn-label">Выбрать</span></button>
      </div>`
      : ``;
  return `<h3 class="group">Сколько сделать правильно?</h3>
    <div class="proto-steps">${t}
      <button type="button" class="btn proto-opt${S ? ` is-on` : ``}" data-proto-custom><span class="btn-label">Свой выбор</span></button>
      ${n}
    </div>`;
}
function ln() {
  let e = Gt.map(
      (e) =>
        `<button type="button" class="btn proto-opt${!C && D === e ? ` is-on` : ``}" data-proto-min="${e}"><span class="btn-label">${e} мин</span></button>`,
    ).join(``),
    t = C
      ? `<div class="proto-custom">
        <input class="proto-input" data-proto-time inputmode="numeric" value="${A(Yt)}" placeholder="Минуты, 1–200">
        ${w ? `<p class="proto-error">${A(w)}</p>` : ``}
        <button type="button" class="btn" data-proto-time-apply><span class="btn-label">Выбрать</span></button>
      </div>`
      : ``;
  return `<h3 class="group">За сколько решить?</h3>
    <div class="proto-steps">${e}
      <button type="button" class="btn proto-opt${C ? ` is-on` : ``}" data-proto-time-open><span class="btn-label">Свое время</span></button>
      ${t}
    </div>`;
}
function un(e) {
  let t = rn(e),
    n = $t(e.count, t);
  return `<h3 class="group">Проверьте</h3>
    <p>Правильно ${t} из ${e.count} (${n}%)</p>
    <p>Время ${D} мин ${Xt} сек</p>
    <p class="muted">Демо: секунды добавлены случайно, в МЭШ ответ не уходит.</p>
    <button type="button" class="btn btn-primary proto-go" data-proto-solve><span class="sheen"></span><span class="btn-label">Решить</span></button>`;
}
function dn(e) {
  let t = e.count ? Math.round((O / e.count) * 100) : 0;
  return `<h3 class="group">Демо-решение</h3>
    <p>Задание ${O}/${e.count}</p>
    <div class="bar proto-bar"><span style="width:${t}%"></span></div>
    <p class="muted">Ускоренный показ, около 9 секунд. Это не настоящая отправка.</p>`;
}
function fn(e) {
  let t = rn(e),
    n = `${D}:${String(Xt).padStart(2, `0`)}`;
  return `<h3 class="group">Результат</h3>
    <p>Готово: ${t} из ${e.count} правильно, время ${n}</p>
    <p class="muted">Статус в списке: Сдано. В МЭШ ничего не ушло.</p>
    <button type="button" class="btn" data-proto-list><span class="btn-label">К списку</span></button>`;
}
function pn(e) {
  let t = e.trim();
  return /^\d+$/.test(t) ? Number(t) : null;
}
function mn(e) {
  let t = pn(Jt);
  if (x === `percent`) {
    if (t === null || t < 1 || t > 100) return (w = `Введите целое число от 1 до 100`), !1;
    (T = t), (E = Qt(e.count, t));
  } else {
    if (t === null || t < 1 || t > e.count) return (w = `Введите целое число от 1 до ${e.count}`), !1;
    (E = t), (T = $t(e.count, t));
  }
  return (w = ``), !0;
}
function hn() {
  let e = pn(Yt);
  return e === null || e < 1 || e > 200
    ? ((w = `Введите целое число минут от 1 до 200`), !1)
    : ((D = e), (Xt = 5 + Math.floor(Math.random() * 55)), (w = ``), (b = `confirm`), !0);
}
function gn(e) {
  (D = e), (Xt = 5 + Math.floor(Math.random() * 55)), (C = !1), (w = ``), (b = `confirm`);
}
function _n(e, t) {
  window.clearInterval(k), (O = 0), (b = `run`);
  let n = 9e3 / e.count;
  (k = window.setInterval(() => {
    (O += 1), O >= e.count && (window.clearInterval(k), (k = 0), (e.status = `done`), (b = `done`)), t();
  }, n)),
    t();
}
function vn(e, t) {
  let n = (e) => {
    (qt = e), (b = `goal`), nn(), t();
  };
  e.querySelectorAll(`[data-proto-open]`).forEach((e) => {
    e.addEventListener(`click`, () => {
      let t = e.dataset.protoOpen;
      t && n(t);
    });
  }),
    e.querySelector(`[data-proto-back]`)?.addEventListener(`click`, () => {
      window.clearInterval(k),
        (k = 0),
        (b =
          b === `done` || b === `goal` || b === `run`
            ? `list`
            : b === `time`
              ? `goal`
              : b === `confirm`
                ? `time`
                : `list`),
        t();
    }),
    e.querySelector(`[data-proto-list]`)?.addEventListener(`click`, () => {
      (b = `list`), t();
    }),
    e.querySelectorAll(`[data-proto-percent]`).forEach((e) => {
      e.addEventListener(`click`, () => {
        let n = en(),
          r = Number(e.dataset.protoPercent);
        n && r && ((S = !1), (w = ``), (T = r), (E = Qt(n.count, r)), (b = `time`), t());
      });
    }),
    e.querySelector(`[data-proto-custom]`)?.addEventListener(`click`, () => {
      (S = !S), (w = ``), t();
    }),
    e.querySelectorAll(`[data-proto-unit]`).forEach((e) => {
      e.addEventListener(`click`, () => {
        (x = e.dataset.protoUnit === `count` ? `count` : `percent`), (w = ``), t();
      });
    }),
    e.querySelector(`[data-proto-draft]`)?.addEventListener(`input`, (e) => {
      Jt = e.currentTarget.value;
    }),
    e.querySelector(`[data-proto-apply]`)?.addEventListener(`click`, () => {
      let e = en();
      e && (mn(e) && (b = `time`), t());
    }),
    e.querySelectorAll(`[data-proto-min]`).forEach((e) => {
      e.addEventListener(`click`, () => {
        gn(Number(e.dataset.protoMin)), t();
      });
    }),
    e.querySelector(`[data-proto-time-open]`)?.addEventListener(`click`, () => {
      (C = !C), (w = ``), t();
    }),
    e.querySelector(`[data-proto-time]`)?.addEventListener(`input`, (e) => {
      Yt = e.currentTarget.value;
    }),
    e.querySelector(`[data-proto-time-apply]`)?.addEventListener(`click`, () => {
      hn(), t();
    }),
    e.querySelector(`[data-proto-solve]`)?.addEventListener(`click`, () => {
      let e = en();
      e && _n(e, t);
    });
}
function yn(e) {
  return e === `light` || e === `pro`;
}
var bn = [
    {
      id: `light`,
      short: `Лайт`,
      title: `Лайт`,
      monthly: 199,
      termBase: 250,
      stars: 120,
      features: [`Решение ЦДЗ`, `ДЗ на завтра`, `1 аккаунт МЭШ`],
    },
    {
      id: `pro`,
      short: `Про`,
      title: `Про`,
      monthly: 299,
      termBase: 350,
      stars: 168,
      features: [
        `Всё из Лайт`,
        `До 3 аккаунтов МЭШ с быстрым переключением`,
        `Автоматическое решение ЦДЗ — настройка задержки, % правильности и времени решения`,
        `Нейронка — помощник по учёбе`,
      ],
    },
  ],
  xn = [
    { months: 1, label: `1 месяц`, note: `` },
    { months: 3, label: `3 месяца`, note: `` },
    { months: 6, label: `6 месяцев`, note: `` },
    { months: 12, label: `12 месяцев`, note: `год` },
  ];
function Sn(e) {
  return bn.some((t) => t.id === e);
}
function Cn(e) {
  return xn.some((t) => t.months === e);
}
function wn(e, t) {
  return e * t;
}
function Tn(e, t) {
  return t <= 1 ? e : Math.round((e * t * 70) / 100);
}
function En(e, t) {
  return t <= 1 ? e : Math.round(e * t * 0.7);
}
var xvPricing = null;
var xvPricingLoading = false;
var xvPricingReady = false;
var xvPricingLastState = null;
function xvPromo() {
  let now = Date.now();
  return now >= Date.parse("2026-12-31T00:00:00+03:00") && now < Date.parse("2027-02-15T00:00:00+03:00");
}
function xvRegularRub(e, t) {
  return t <= 1 ? e.monthly : Tn(e.termBase, t);
}
function xvPromoPrice(value) {
  return xvPromo() ? Math.floor((value * 40) / 100) : value;
}
function xvApiPrice(e, t, field) {
  if (!xvPricing || xvPricing.promo.active !== xvPromo()) return null;
  let item = xvPricing.tiers?.[e.id]?.periods?.[String(t)];
  return item && Number.isFinite(item[field]) ? item[field] : null;
}
function Dn(e, t) {
  return xvApiPrice(e, t, "rub") ?? xvPromoPrice(xvRegularRub(e, t));
}
function xvStars(e, t) {
  return xvApiPrice(e, t, "stars") ?? xvPromoPrice(En(e.stars, t));
}
function xvPriceHtml(e, t) {
  let price = Dn(e, t);
  let old = xvApiPrice(e, t, "old_rub") ?? xvRegularRub(e, t);
  return xvPromo() ? '<s style="opacity:.6;font-size:.85em">' + old + " ₽</s> " + price + " ₽" : price + " ₽";
}
function xvLoadPricing() {
  if (xvPricingLoading) return;
  xvPricingLoading = true;
  y("/api/prices")
    .then((data) => {
      if (data && data.promo && typeof data.promo.active === "boolean" && data.tiers) {
        xvPricing = data;
        if (xvPricingReady) $();
        xvUpdateLoginPrices();
      }
    })
    .catch(() => {})
    .finally(() => {
      xvPricingLoading = false;
    });
}
function xvUpdateLoginPrices() {
  bn.forEach((e) => {
    document.querySelectorAll('[data-xv-price-tier="' + e.id + '"]').forEach((el) => {
      el.innerHTML = e.title + " — " + xvPriceHtml(e, 1) + " в месяц";
    });
  });
  document.querySelectorAll("[data-xv-login-promo]").forEach((el) => {
    el.hidden = !xvPromo();
  });
}
function On(e, t) {
  return t <= 1 ? e.monthly : wn(e.termBase, t);
}
var j = `cdz`,
  kn = `all`,
  An = null,
  M = [],
  N = [],
  jn = !0,
  cdzQ = ``,
  cdzShown = 36,
  cdzListSig = ``,
  cdzListMonth = ``,
  cdzMoreObs = null,
  cdzLoadSt = `idle`,
  cdzLoadTries = 0,
  cdzLoadTimer = 0,
  cdzLoadGen = 0,
  cdzAuto = null,
  cdzAutoSt = `idle`,
  cdzAutoMsg = ``,
  cdzAutoBusy = !1,
  cdzJobs = [],
  cdzJobsSt = `idle`,
  cdzJobsOpen = ``,
  cdzJobsPoll = 0,
  cdzJobsTick = 0,
  cdzJobsFetchedAt = 0,
  cdzJobsSig = ``,
  xvTouching = !1,
  xvScrollUntil = 0,
  xvIdleQ = [],
  xvIdleTimer = 0,
  xvJobsDirty = !1,
  P = ae(),
  F = { text: ``, files: [], blobs: [] },
  Mn = null,
  I = null,
  L = [],
  Nn = !1,
  Pn = !1,
  Fn = !1,
  In = ``,
  R = [],
  Ln = !1,
  Rn = !1,
  xvPick = !1,
  xvPal = !1,
  xvHue = 0,
  xvSat = 0,
  xvVal = 1,
  zn = !1,
  z = `home`,
  Bn = ``,
  Vn = [],
  B = null,
  Hn = ``,
  V = ``,
  H = null,
  Un = !1,
  Wn = !1,
  Gn = 0,
  U = Ht();
function Kn() {
  (U = Ht().filter((e) => (e !== `cdz` || I?.is_admin ? !0 : !!I?.mesh.connected))),
    U.includes(j) || (j = U[0] ?? `set`),
    qn();
}
function qn() {
  document.documentElement.style.setProperty(`--tabs`, String(U.length));
}
function Jn() {
  return 100 / U.length;
}
var W = () => document.querySelector(`#app-body`);
function G(e) {
  return e.replace(
    /[&<>"']/g,
    (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;`, "'": `&#39;` })[e] ?? e,
  );
}
function Yn(e) {
  return i(e === `overdue` ? `status.overdue` : e === `done` ? `status.done` : `status.open`);
}
function Xn(e) {
  return cdzSmartSort(e);
}
function Zn() {
  return xvDates().tomorrowDate;
}

var rfData = null,
  rfSt = `idle`,
  rfErr = ``,
  rfGen = 0,
  rfOnline = 0,
  rfClockOffset = 0,
  rfIsAdmin = !1,
  rfLastRev = ``,
  rfPulseTimer = 0,
  rfPulseStarted = !1,
  rfConfirmEnd = !1,
  rfBusy = !1,
  rfRaf = 0,
  rfRevealedKey = ``,
  rfWheelState = null,
  rfSlideUntil = 0,
  rfUpdateTimer = 0,
  rfPointer = 0,
  rfPointerMoved = !1,
  rfPointerId = null,
  rfLastHtml = ``,
  rfMotionBound = !1;

function rfBindMotion() {
  if (rfMotionBound) return;
  rfMotionBound = !0;
  let x = 0,
    y0 = 0;
  document.addEventListener(
    `pointerdown`,
    (e) => {
      let t = e.target instanceof Element ? e.target : null;
      if (!t || !t.closest(`#app-body, #tabbar`)) return;
      (rfPointer = Date.now()), (rfPointerId = e.pointerId), (rfPointerMoved = !1), (x = e.clientX), (y0 = e.clientY);
    },
    !0,
  );
  document.addEventListener(
    `pointermove`,
    (e) => {
      if (rfPointer && e.pointerId === rfPointerId && Math.hypot(e.clientX - x, e.clientY - y0) > 10) rfPointerMoved = !0;
    },
    !0,
  );
  let end = (e) => {
    if (!rfPointer || (e.pointerId !== undefined && rfPointerId !== e.pointerId)) return;
    if (rfPointerMoved || document.querySelector(`#tabbar.is-drag`)) rfSlideUntil = Math.max(rfSlideUntil, Date.now() + 650);
    (rfPointer = 0), (rfPointerId = null), (rfPointerMoved = !1);
  };
  document.addEventListener(`pointerup`, end, !0);
  document.addEventListener(`pointercancel`, end, !0);
  window.addEventListener(`blur`, () => {
    (rfPointer = 0), (rfPointerId = null), (rfPointerMoved = !1);
  });
}

var rfRulesOpen = !1,
  rfJumpFrame = 0,
  rfHighlightUntil = 0;

function rfJumping() {
  return rfJumpFrame !== 0;
}

function rfStopJump(defer = !1) {
  if (rfJumpFrame) window.cancelAnimationFrame(rfJumpFrame);
  rfJumpFrame = 0;
  if (!defer) rfUpdate();
  else window.setTimeout(() => rfUpdate(), 0);
}

function rfShowJumpHighlight() {
  let page = W()?.querySelector(`section.page[data-page="raffle"]`),
    row = page?.querySelector(`.rf-row.is-me`);
  if (!row) return;
  let left = rfHighlightUntil - Date.now();
  if (left <= 0) return;
  row.classList.remove(`rf-jump-flash`);
  void row.offsetWidth;
  row.classList.add(`rf-jump-flash`);
  window.clearTimeout(row.__rfFlashTimer);
  row.__rfFlashTimer = window.setTimeout(() => row.classList.remove(`rf-jump-flash`), left);
}

function rfJumpToMe() {
  let page = W()?.querySelector(`section.page[data-page="raffle"]`),
    row = page?.querySelector(`.rf-row.is-me`);
  if (!page || !row) return;
  if (rfJumpFrame) window.cancelAnimationFrame(rfJumpFrame);
  (rfJumpFrame = 0), (rfHighlightUntil = 0);
  page.querySelectorAll(`.rf-jump-flash`).forEach((e) => e.classList.remove(`rf-jump-flash`));
  let pr = page.getBoundingClientRect(),
    rr = row.getBoundingClientRect(),
    start = page.scrollTop,
    target = start + rr.top - pr.top - page.clientTop - (page.clientHeight - rr.height) / 2;
  target = Math.max(0, Math.min(target, page.scrollHeight - page.clientHeight));
  let reduced = window.matchMedia && window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
    duration = reduced || Math.abs(target - start) < 2 ? 0 : 550,
    began = performance.now();
  let finish = () => {
    rfJumpFrame = 0;
    rfHighlightUntil = Date.now() + 1800;
    rfShowJumpHighlight();
    rfUpdate();
  };
  if (!duration) {
    page.scrollTop = target;
    finish();
    return;
  }
  let step = (now) => {
    if (!page.isConnected) {
      rfJumpFrame = 0;
      return;
    }
    let p = Math.min(1, (now - began) / duration),
      ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    page.scrollTop = start + (target - start) * ease;
    if (p < 1) rfJumpFrame = window.requestAnimationFrame(step);
    else finish();
  };
  rfJumpFrame = window.requestAnimationFrame(step);
}

function rfToggleRules(root, open) {
  rfRulesOpen = open;
  let box = root?.querySelector(`[data-rf-rules]`);
  if (box) {
    box.classList.toggle(`is-open`, open);
    box.querySelector(`[data-rf-rules-toggle]`)?.setAttribute(`aria-expanded`, open ? `true` : `false`);
    let panel = box.querySelector(`.rf-rules-panel`);
    if (panel) panel.inert = !open;
  }
  if (root) root.__rfHtml = rfRender();
}

function rfBindExtra(root) {
  root.querySelector(`[data-rf-rules-toggle]`)?.addEventListener(`click`, () => rfToggleRules(root, !rfRulesOpen));
  let panel = root.querySelector(`.rf-rules-panel`);
  if (panel) panel.inert = !rfRulesOpen;
  root.querySelectorAll(`[data-rf-jump]`).forEach((e) => {
    e.addEventListener(`click`, () => rfJumpToMe());
    if (e.tagName !== `BUTTON`)
      e.addEventListener(`keydown`, (ev) => {
        if (ev.key === `Enter` || ev.key === ` `) (ev.preventDefault(), rfJumpToMe());
      });
  });
  if (!root.__rfJumpCancel) {
  root.__rfJumpCancel = !0;
  for (let type of [`touchstart`, `wheel`, `pointerdown`])
    root.addEventListener(
      type,
      (ev) => {
        if (!rfJumpFrame) return;
        if (ev.target instanceof Element && ev.target.closest(`[data-rf-jump]`)) return;
        rfStopJump(!0);
      },
      { passive: !0 },
    );
  }
  if (rfHighlightUntil > Date.now()) rfShowJumpHighlight();
}

function rfBind(root) {
  if (!root) return;
  root.querySelectorAll(`[data-rf-reload]`).forEach((e) => e.addEventListener(`click`, () => rfLoad(!0)));
  root.querySelector(`[data-rf-end-ask]`)?.addEventListener(`click`, () => {
    (rfConfirmEnd = !0), rfUpdate(!0);
  });
  root.querySelector(`[data-rf-end-cancel]`)?.addEventListener(`click`, () => {
    (rfConfirmEnd = !1), rfUpdate(!0);
  });
  root.querySelector(`[data-rf-end-confirm]`)?.addEventListener(`click`, () => rfPostAction(`/api/raffle/end`));
  root.querySelector(`[data-rf-spin]`)?.addEventListener(`click`, (ev) => {
    let place = Number(ev.currentTarget?.dataset?.rfPlace || 0);
    rfPostAction(`/api/raffle/spin`, place > 0 ? { place } : null);
  });
  if (root.matches(`section.page[data-page="raffle"]`)) rfBindExtra(root);
}

function rfFullRender() {
  return (rfLastHtml = rfRender());
}

function rfFullBind() {
  let e = W()?.querySelector(`section.page[data-page="raffle"]`);
  if (e) e.__rfHtml = rfLastHtml;
  window.clearTimeout(rfUpdateTimer), (rfUpdateTimer = 0);
  rfBind(e);
  rfMountWheel();
}

function rfWheelKey(w) {
  if (!w) return ``;
  return JSON.stringify([w.ended_at, w.status, w.participants, w.total_tickets, w.spin_started_at, w.spin_duration, w.final_angle, w.winner, w.round_key]);
}

function rfUpdate(immediate = !1) {
  rfBindMotion();
  let now = Date.now(),
    tabDrag = !!document.querySelector(`#tabbar.is-drag`);
  if (!immediate && (rfJumping() || (rfPointer && now - rfPointer < 5000) || now < rfSlideUntil || tabDrag)) {
    rfUpdateTimer ||
      (rfUpdateTimer = window.setTimeout(() => {
        (rfUpdateTimer = 0), rfUpdate();
      }, Math.max(60, Math.min(150, rfSlideUntil - now || 100))));
    return;
  }
  if (rfUpdateTimer) window.clearTimeout(rfUpdateTimer), (rfUpdateTimer = 0);
  let e = W()?.querySelector(`section.page[data-page="raffle"]`);
  if (!e) return;
  let html = rfRender();
  if (e.__rfHtml === html) return;
  let old = e.querySelector(`#rf-wheel-canvas`),
    key = rfWheelKey(rfData && !rfData.active ? rfData.wheel : null),
    scroll = e.scrollTop,
    tmp = document.createElement(`template`);
  tmp.innerHTML = html;
  let next = tmp.content.querySelector(`#rf-wheel-canvas`),
    keep = !!(old && next && old.__rfWheelKey === key);
  if (keep) next.replaceWith(old);
  e.replaceChildren(tmp.content);
  e.__rfHtml = html;
  if (e.scrollTop !== scroll) e.scrollTop = scroll;
  rfBind(e);
  if (!keep) rfMountWheel();
}
function rfWords(e) {
  let t = Math.abs(Number(e) || 0);
  return t % 10 === 1 && t % 100 !== 11 ? `билет` : t % 10 >= 2 && t % 10 <= 4 && (t % 100 < 12 || t % 100 > 14) ? `билета` : `билетов`;
}
function rfColor(e) {
  let t = [`#e0314b`, `#c92a42`, `#b83280`, `#d9480f`, `#9c36b5`, `#3b5bdb`, `#0c8599`, `#2b8a3e`];
  return t[Math.abs(Number(e) || 0) % t.length];
}
function rfInitial(e) {
  let t = String(e?.name || e?.username || e?.display || `?`).replace(/^@/, ``).trim();
  return (t[0] || `?`).toUpperCase();
}
function rfServerNow() {
  return Date.now() / 1e3 + rfClockOffset;
}
function rfEnsureTopBar() {
  let e = document.getElementById(`view-app`),
    t = document.getElementById(`app-body`);
  if (!e || !t) return;
  let n = document.getElementById(`rf-top-bar`);
  if (!n) {
    (n = document.createElement(`div`)),
      (n.id = `rf-top-bar`),
      (n.className = `rf-top-bar`),
      (n.innerHTML = `<div class="rf-online-pill" id="rf-online-pill" hidden><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg><b id="rf-online-num">0</b></div><button type="button" class="rf-wheel-banner" id="rf-wheel-banner" hidden>🎰 Рулетка открыта · Открыть</button>`),
      e.insertBefore(n, t),
      n.querySelector(`#rf-wheel-banner`)?.addEventListener(`click`, () => {
        Qn(`raffle`);
      });
  }
  rfSyncTopBar();
}
function rfSyncTopBar() {
  let e = document.getElementById(`rf-online-pill`),
    t = document.getElementById(`rf-online-num`);
  e && t && (rfOnline > 0 ? ((t.textContent = String(rfOnline)), e.removeAttribute(`hidden`)) : e.setAttribute(`hidden`, ``));
  let n = document.getElementById(`rf-wheel-banner`);
  if (!n) return;
  let r = rfWheelState,
    a = r && (r.wheel_status === `ready` || (r.wheel_status === `spun` && r.spin_started_at && rfServerNow() - r.spin_started_at < (r.spin_duration || 6.5) + 15));
  a && j !== `raffle` ? n.removeAttribute(`hidden`) : n.setAttribute(`hidden`, ``);
}
function rfNextPulseMs() {
  let e = rfWheelState;
  if (!e) return 12e3;
  if (e.wheel_status === `ready`) return 1500;
  if (e.wheel_status === `spun` && e.spin_started_at) {
    let t = rfServerNow() - e.spin_started_at;
    if (t < (e.spin_duration || 6.5) + 2) return 1500;
  }
  return 12e3;
}
function rfSchedulePulse(e) {
  window.clearTimeout(rfPulseTimer),
    document.hidden || (rfPulseTimer = window.setTimeout(() => rfPulse(), e ?? rfNextPulseMs()));
}
async function rfPulse() {
  if (document.hidden) return;
  try {
    let e = await y(`/api/raffle/pulse`, 6e3);
    typeof e.online == `number` && (rfOnline = e.online),
      typeof e.server_now == `number` && (rfClockOffset = e.server_now - Date.now() / 1e3),
      typeof e.is_admin == `boolean` && (rfIsAdmin = e.is_admin),
      e.raffle &&
        ((rfWheelState = e.raffle),
        e.raffle.rev && e.raffle.rev !== rfLastRev && ((rfLastRev = e.raffle.rev), rfLoad(!0))),
      rfEnsureTopBar();
  } catch {}
  rfSchedulePulse();
}
function rfStartPulse() {
  if (rfPulseStarted) return;
  (rfPulseStarted = !0),
    rfEnsureTopBar(),
    document.addEventListener(`visibilitychange`, () => {
      document.hidden ? window.clearTimeout(rfPulseTimer) : rfPulse();
    }),
    rfPulse();
}
async function rfLoad(e = !1) {
  if (rfSt === `loading` && !e) return;
  let t = ++rfGen;
  (rfSt = `loading`), (rfErr = ``), j === `raffle` && !rfData && rfUpdate();
  try {
    let n;
    {
      let deadline = Date.now() + 12e3,
        lastErr;
      for (let attempt = 0; attempt < 3; attempt += 1) {
        let left = deadline - Date.now();
        if (left < 700) break;
        try {
          n = await Promise.race([
            y(`/api/raffle/leaderboard`, Math.min(4e3, left)),
            new Promise((_, reject) =>
              window.setTimeout(() => reject(Error(`raffle-timeout`)), left),
            ),
          ]);
          break;
        } catch (err) {
          lastErr = err;
          if (attempt === 2 || t !== rfGen) throw err;
          let pause = Math.min(400 * (attempt + 1), Math.max(0, deadline - Date.now() - 700));
          if (pause > 0) await new Promise((resolve) => window.setTimeout(resolve, pause));
        }
      }
      if (n === void 0) throw lastErr || Error(`no-api`);
    }
    if (t !== rfGen) return;
    (rfData = n),
      (rfSt = `ready`),
      typeof n.online == `number` && (rfOnline = n.online),
      typeof n.server_now == `number` && (rfClockOffset = n.server_now - Date.now() / 1e3),
      typeof n.is_admin == `boolean` && (rfIsAdmin = n.is_admin);
    let r = n.wheel;
    rfWheelState = {
      active: !!n.active,
      wheel_status: n.active || !r ? `none` : r.status || `none`,
      spin_started_at: n.active || !r ? null : r.spin_started_at ?? null,
      spin_duration: r?.spin_duration || 6.5,
    };
    rfEnsureTopBar();
    rfSchedulePulse();
  } catch (n) {
    if (t !== rfGen) return;
    (rfSt = `error`), (rfErr = String(n?.message || `error`));
  }
  rfUpdate();
}
async function rfPostAction(e, body = null) {
  if (rfBusy) return;
  let t = _();
  if (!t) return;
  (rfBusy = !0), rfUpdate(!0);
  try {
    let h = g(!0);
    if (body) h.set(`Content-Type`, `application/json`);
    let n = await v(`${t}${e}`, { method: `POST`, headers: h, ...(body ? { body: JSON.stringify(body) } : {}) }, 1e4),
      r = await n.json().catch(() => ({}));
    if (!n.ok) throw Error(r.detail || String(n.status));
    (rfData = r),
      (rfConfirmEnd = !1),
      typeof r.online == `number` && (rfOnline = r.online),
      typeof r.server_now == `number` && (rfClockOffset = r.server_now - Date.now() / 1e3),
      typeof r.is_admin == `boolean` && (rfIsAdmin = r.is_admin);
    let a = r.wheel;
    rfWheelState = {
      active: !!r.active,
      wheel_status: r.active || !a ? `none` : a.status || `none`,
      spin_started_at: r.active || !a ? null : a.spin_started_at ?? null,
      spin_duration: a?.spin_duration || 6.5,
    };
    rfEnsureTopBar();
    rfSchedulePulse();
  } catch (n) {
    typeof je == `function` && je(String(n?.message || `Ошибка`));
  } finally {
    (rfBusy = !1), rfUpdate();
  }
}
function rfWheelSlices(e) {
  let t = Array.isArray(e?.participants) ? e.participants : [],
    n = Number(e?.total_tickets || 0) || t.reduce((e, t) => e + Number(t.tickets || 0), 0);
  if (!t.length || n <= 0) return [];
  let r = [`#c41e3a`, `#2a2a32`, `#96162c`, `#1e1e25`, `#761224`, `#34343e`, `#58101e`],
    a = e?.winner?.user_id ? Number(e.winner.user_id) : 0,
    o = 0,
    s = t.map((e, t) => {
      let a = (Number(e.tickets || 0) * 360) / n,
        s = { ...e, startDeg: o, spanDeg: a, color: r[t % r.length] };
      return (o += a), s;
    });
  if (s.length <= 18) return s;
  let c = [],
    l = null;
  for (let e of s) {
    let t = c.length < 16 || e.spanDeg >= 5 || Number(e.user_id) === a;
    if (t) {
      l && (c.push(l), (l = null)), c.push(e);
    } else if (!l) {
      l = { user_id: 0, display: `Остальные`, tickets: Number(e.tickets || 0), chance: Number(e.chance || 0), startDeg: e.startDeg, spanDeg: e.spanDeg, color: `#26262e`, grouped: !0 };
    } else {
      (l.tickets += Number(e.tickets || 0)), (l.chance = Math.round((l.chance + Number(e.chance || 0)) * 10) / 10), (l.spanDeg += e.spanDeg);
    }
  }
  return l && c.push(l), c;
}
function rfDrawWheel(e, t, n) {
  let r = e.getContext(`2d`);
  if (!r) return;
  let a = e.width,
    o = a / 2,
    s = o - 22;
  r.clearRect(0, 0, a, a), r.save(), r.translate(o, o), r.rotate((n * Math.PI) / 180);
  r.beginPath(), r.arc(0, 0, s + 12, 0, Math.PI * 2), (r.fillStyle = `#1a1a20`), r.fill(), (r.lineWidth = 4), (r.strokeStyle = `rgba(224,49,75,0.78)`), r.stroke();
  for (let e of t) {
    let t = ((e.startDeg - 90) * Math.PI) / 180,
      n = ((e.startDeg + e.spanDeg - 90) * Math.PI) / 180;
    r.beginPath(), r.moveTo(0, 0), r.arc(0, 0, s, t, n), r.closePath(), (r.fillStyle = e.color), r.fill(), (r.lineWidth = 2.5), (r.strokeStyle = `#0c0c0f`), r.stroke();
    if (e.spanDeg >= 18) {
      let a = (t + n) / 2,
        flip = Math.cos(a) < 0;
      r.save(), r.rotate(flip ? a + Math.PI : a);
      let o = e.spanDeg >= 30 ? `${String(e.display || ``).slice(0, 14)} ${Math.round(Number(e.chance || 0))}%` : `${Math.round(Number(e.chance || 0))}%`;
      (r.font = e.spanDeg >= 36 ? `700 20px -apple-system,system-ui,sans-serif` : `700 17px -apple-system,system-ui,sans-serif`),
        (r.fillStyle = `#f8f8fa`),
        (r.textAlign = flip ? `left` : `right`),
        (r.textBaseline = `middle`),
        r.fillText(o, flip ? -(s - 22) : s - 22, 0),
        r.restore();
    }
  }
  for (let e = 0; e < 24; e++) {
    let t = (e * 15 * Math.PI) / 180;
    r.beginPath(), r.arc(Math.cos(t) * (s + 6), Math.sin(t) * (s + 6), 3, 0, Math.PI * 2), (r.fillStyle = `rgba(255,220,225,0.85)`), r.fill();
  }
  r.restore();
}
function rfMountWheel() {
  window.cancelAnimationFrame(rfRaf), (rfRaf = 0);
  let e = W()?.querySelector(`#rf-wheel-canvas`),
    t = rfData?.wheel;
  if (!e || !t || rfData?.active) return;
  let n = rfWheelSlices(t);
  if (!n.length) return;
  e.__rfWheelKey = rfWheelKey(t);
  let r = () => {
    if (!e.isConnected) return;
    rfRaf = 0;
    let a = rfServerNow(),
      o = 0,
      s = !1,
      c = e.closest(`.rf-wheel-card`)?.querySelector(`#rf-wheel-status`);
    if (t.status === `spun` && typeof t.spin_started_at == `number` && typeof t.final_angle == `number`) {
      let el = a - t.spin_started_at,
        dur = Number(t.spin_duration || 6.5);
      if (el < 0) {
        (o = 0), (s = !0), c && (c.textContent = `⏳ Запуск через ${Math.max(1, Math.ceil(-el))} сек…`);
      } else if (el < dur) {
        let p = el / dur,
          ease = 1 - Math.pow(1 - p, 3.5);
        (o = t.final_angle * ease), (s = !0), c && (c.textContent = `🎡 Рулетка крутится…`);
      } else {
        (o = t.final_angle), (s = !1);
        let k = `${t.ended_at || ``}:${t.spin_started_at}:${t.round_key || ``}`;
        if (rfRevealedKey !== k) {
          (rfRevealedKey = k), rfDrawWheel(e, n, o), rfUpdate(), t.multi && rfLoad(!0);
          return;
        }
      }
    }
    rfDrawWheel(e, n, o), s && (rfRaf = window.requestAnimationFrame(r));
  };
  r();
}
function rfPrizeLabel(p) {
  return p && p.label ? String(p.label) : ``;
}
function rfWinnersHtml(e, t) {
  let list = Array.isArray(e?.winners) ? [...e.winners] : [],
    total = Number(e?.places_total || e?.winners_total || 14);
  if (
    e?.status === `spun` &&
    typeof e.spin_started_at == `number` &&
    rfServerNow() - e.spin_started_at >= Number(e.spin_duration || 6.5) &&
    e.winner &&
    !list.some((x) => Number(x.place) === Number(e.place))
  )
    list.push({ ...e.winner, place: Number(e.place), prize: e.prize });
  let rows = ``;
  for (let k = 1; k <= total; k++) {
    let w = list.find((x) => Number(x.place) === k),
      prize = w ? rfPrizeLabel(w.prize) : rfPrizeLabel((e?.prizes || rfDefaultPrizes).find((x) => Number(x.place) === k));
    if (!w) {
      rows += `<div class="rf-win-row is-pending"><span class="rf-win-place">${k}</span><span class="rf-ava rf-win-ava"></span><div class="rf-win-name">—</div><div class="rf-win-prize">${G(prize)}</div></div>`;
      continue;
    }
    let src = t ? `${t}/api/raffle/avatar/${w.user_id}` : ``;
    rows += `<div class="rf-win-row"><span class="rf-win-place">${k <= 3 ? ["🥇", "🥈", "🥉"][k - 1] : k}</span><span class="rf-ava rf-win-ava" style="background:${rfColor(w.user_id)}"><span>${G(rfInitial(w))}</span>${src ? `<img src="${G(src)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : ``}</span><div class="rf-win-name">${G(w.display || w.name || `id ${w.user_id}`)}</div><div class="rf-win-prize">${G(prize)}</div></div>`;
  }
  return `<div class="rf-winners"><div class="rf-winners-title">🏆 Победители <span>${list.length} из ${total}</span></div>${rows}</div>`;
}
function rfRenderWheel(e, t, n) {
  let r = Array.isArray(e?.participants) ? e.participants : [];
  if (!r.length && !(Array.isArray(e?.winners) && e.winners.length))
    return `<div class="rf-card rf-empty"><div class="rf-empty-ic">🏁</div><h3>Розыгрыш завершён</h3><p>Участников в этом розыгрыше не было.</p></div>`;
  let multi = !!e.multi,
    place = Number(e.place || 1),
    total = Number(e.winners_total || 14),
    prize = rfPrizeLabel(e.prize),
    a = e.status === `spun` && typeof e.spin_started_at == `number`,
    o = a ? rfServerNow() - e.spin_started_at : -1,
    sdur = Number(e.spin_duration || 6.5),
    c = a && o >= sdur,
    l = a && o < sdur,
    u = e.winner || null,
    d = c ? `🏆 Победитель определён!` : l ? (o < 0 ? `⏳ Запуск рулетки…` : `🎡 Рулетка крутится…`) : `🎰 Рулетка готова к запуску`,
    f = ``;
  if (c && u) {
    let ea = t ? `${t}/api/raffle/avatar/${u.user_id}` : ``,
      ni = rfInitial(u),
      rc = rfColor(u.user_id);
    f = `<div class="rf-winner-card">
      <div class="rf-winner-tag">${multi ? `🏆 Победитель ${place} места · ${G(prize)}` : `🏆 Победитель розыгрыша`}</div>
      <div class="rf-winner-row">
        <span class="rf-ava rf-ava-lg" style="background:${rc}"><span>${G(ni)}</span>${
      ea ? `<img src="${G(ea)}" alt="" decoding="async" onerror="this.remove()">` : ``
    }</span>
        <div class="rf-winner-info">
          <div class="rf-winner-name">${G(u.display || u.name || `id ${u.user_id}`)}</div>
          <div class="rf-winner-meta">${Number(u.tickets || 0)} ${rfWords(u.tickets)} · шанс ${Number(u.chance || 0).toFixed(1)}%</div>
        </div>
      </div>
    </div>`;
    if (multi && !e.finished && n && e.next_place)
      f += `<button type="button" class="rf-spin-btn rf-spin-next" data-rf-spin data-rf-place="${Number(e.next_place)}" ${rfBusy ? `disabled` : ``}>${rfBusy ? `Запускаю…` : `🎰 Крутить ${Number(e.next_place)} место`}</button>`;
    else if (multi && e.finished) f += `<div class="rf-wait-pill">🏁 Все места разыграны</div>`;
    else if (multi && !n && !e.finished) f += `<div class="rf-wait-pill">⏳ Ждём розыгрыш следующего места</div>`;
  } else if (l) {
    f = `<div class="rf-wait-pill is-live">🎡 Все участники видят вращение в реальном времени</div>`;
  } else if (n) {
    f = multi
      ? `<button type="button" class="rf-spin-btn" data-rf-spin data-rf-place="${place}" ${rfBusy ? `disabled` : ``}>${rfBusy ? `Запускаю…` : `🎰 Крутить ${place} место`}</button>`
      : `<button type="button" class="rf-spin-btn" data-rf-spin ${rfBusy ? `disabled` : ``}>${rfBusy ? `Запускаю…` : `🎰 Крутить`}</button>`;
  } else {
    f = `<div class="rf-wait-pill">⏳ Ждём, когда админ крутанёт рулетку</div>`;
  }
  let top = multi
    ? `<div class="rf-wheel-round">Розыгрыш ${place} места из ${total}</div><div class="rf-round-prize">Приз: <b>${G(prize)}</b></div>`
    : ``;
  return `<div class="rf-wheel-card">
    ${top}
    <div class="rf-wheel-status" id="rf-wheel-status">${multi && c ? `🏆 ${place} место определено!` : d}</div>
    <div class="rf-wheel-stage">
      <div class="rf-wheel-ptr" aria-hidden="true"></div>
      <canvas id="rf-wheel-canvas" class="rf-wheel-canvas" width="640" height="640"></canvas>
      <div class="rf-wheel-hub">xvigay</div>
    </div>
    ${f}
  </div>${multi ? rfWinnersHtml(e, t) : ``}`;
}
var rfDefaultPrizes = [
  { place: 1, label: `7 000 ₽` }, { place: 2, label: `5 000 ₽` }, { place: 3, label: `4 000 ₽` }, { place: 4, label: `3 000 ₽` },
  { place: 5, label: `2 500 ₽` }, { place: 6, label: `2 000 ₽` }, { place: 7, label: `1 500 ₽` },
  { place: 8, label: `Про на 180 дней` }, { place: 9, label: `Про на 90 дней` }, { place: 10, label: `Про на 60 дней` }, { place: 11, label: `Про на 30 дней` },
  { place: 12, label: `Лайт на 180 дней` }, { place: 13, label: `Лайт на 90 дней` }, { place: 14, label: `Лайт на 30 дней` },
];
function rfRender() {
  let e = _() || ``,
    t = rfData,
    n = t?.rules || { referral: 3, lite: 4, pro: 8, days_divisor: 3 },
    r = t?.me || null,
    a = Array.isArray(t?.items) ? t.items : [],
    o = !!t?.active,
    d = !!(t?.is_admin || rfIsAdmin || I?.is_admin),
    f = !o && t?.wheel ? t.wheel : null,
    s = `<div class="rf-head"><div><h2 class="rf-title">🏆 Розыгрыш</h2><p class="rf-sub">${
      rfSt === `loading` && !t
        ? `Загружаю таблицу…`
        : o
          ? `Идёт набор билетов`
          : f
            ? `Розыгрыш завершён · рулетка`
            : t?.ended_at
              ? `Розыгрыш завершён`
              : `Розыгрыш скоро начнётся`
    }</p></div><button type="button" class="chip rf-refresh" data-rf-reload>↻ Обновить</button></div>`;
  if (rfSt === `loading` && !t)
    return `${s}<div class="rf-card rf-empty"><p>Загружаю таблицу лидеров…</p></div>`;
  if (rfSt === `error` && !t)
    return `${s}<div class="rf-card rf-empty"><p>Не удалось загрузить розыгрыш.</p><button type="button" class="chip" data-rf-reload>Повторить</button></div>`;
  let h = ``;
  if (o && d) {
    h = rfConfirmEnd
      ? `<div class="rf-admin-bar is-confirm"><span>Завершить розыгрыш и открыть рулетку?</span><div class="rf-admin-btns"><button type="button" class="rf-btn-danger" data-rf-end-confirm ${rfBusy ? `disabled` : ``}>Да, завершить</button><button type="button" class="chip" data-rf-end-cancel>Отмена</button></div></div>`
      : `<div class="rf-admin-bar"><button type="button" class="rf-btn-danger" data-rf-end-ask>🏁 Завершить розыгрыш</button></div>`;
  }
  let c = `<div class="rf-stats">
    <div class="rf-stat"><span>Участников</span><b>${Number(t?.total_participants || 0)}</b></div>
    <div class="rf-stat"><span>Всего билетов</span><b>${Number(t?.total_tickets || 0)}</b></div>
    <div class="rf-stat is-accent" ${r?.rank && !r?.excluded ? `data-rf-jump role="button" tabindex="0" aria-label="Перейти к моему месту #${Number(r.rank)}"` : ``}><span>Твои билеты</span><b>${r?.excluded ? `—` : Number(r?.tickets || 0)}</b></div>
  </div>`;
  let aReady = !!(r?.rank && !r?.excluded),
    l = `<div class="rf-rules rf-rules-box${rfRulesOpen ? ` is-open` : ``}" data-rf-rules>
    <button type="button" class="rf-rules-toggle" data-rf-rules-toggle aria-expanded="${rfRulesOpen ? `true` : `false`}" aria-controls="rf-rules-panel">
      <span>Как получить билеты</span>
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
    </button>
    <div class="rf-rules-panel" id="rf-rules-panel"><div class="rf-rules-inner"><div class="rf-rules-content">
    <div class="rf-rule-grid">
      <div class="rf-rule"><b>+${n.referral}</b><span>за друга</span></div>
      <div class="rf-rule"><b>+${n.lite}</b><span>подписка Лайт</span></div>
      <div class="rf-rule"><b>+${n.pro}</b><span>подписка Про</span></div>
    </div>
    <p class="rf-rule-note">К каждой покупке подписки добавляется 1 билет за каждые ${n.days_divisor || 3} дн. (1 месяц = 30 дней).</p>
    <ul class="rf-rule-list">
      <li>1 месяц: Лайт — ${Number(n.lite) + Math.floor(30 / (n.days_divisor || 3))}, Про — ${Number(n.pro) + Math.floor(30 / (n.days_divisor || 3))} билетов</li>
      <li>3 месяца: Лайт — ${Number(n.lite) + Math.floor(90 / (n.days_divisor || 3))}, Про — ${Number(n.pro) + Math.floor(90 / (n.days_divisor || 3))} билетов</li>
    </ul>
    <div class="rf-rule-title rf-rule-subtitle">Правила розыгрыша</div>
    <ul class="rf-rule-list">
      <li>Билеты начисляются только пока розыгрыш активен. После завершения новые билеты не начисляются.</li>
      <li>За одного друга билеты начисляются только один раз.</li>
      <li>Твой шанс = твои билеты ÷ все билеты участников × 100%.</li>
      <li>После завершения розыгрыша админ крутит рулетку по одному разу на каждое место. Всего 14 победителей, один человек может выиграть только один приз.</li>
    </ul>
    <div class="rf-rule-title rf-rule-subtitle">Призы</div>
    <div class="rf-prize-table">${(Array.isArray(t?.prizes) ? t.prizes : rfDefaultPrizes).map((p) => `<div class="rf-prize-row"><span>${Number(p.place)} место</span><b>${G(p.label)}</b></div>`).join(``)}</div>
    </div></div></div>
  </div>`;
  let jump = aReady ? `<div class="rf-jump-dock"><button type="button" class="rf-jump" data-rf-jump>📍 Моё место #${Number(r.rank)}</button></div>` : ``;
  let w = f ? rfRenderWheel(f, e, d) : ``;
  if (!o && !f && a.length === 0)
    return `${s}${c}${l}<div class="rf-card rf-empty"><div class="rf-empty-ic">🏆</div><h3>Розыгрыш скоро начнётся</h3><p>Как только стартует дроп, здесь появятся участники, билеты и шансы на победу.</p></div>`;
  let u =
    a.length === 0
      ? f
        ? ``
        : `<div class="rf-card rf-empty"><div class="rf-empty-ic">🎟️</div><h3>Пока нет участников</h3><p>Пригласи друга или оформи подписку, чтобы занять первое место.</p></div>`
      : `<div class="rf-list">${a
          .map((t) => {
            let n = t.rank === 1 ? `🥇` : t.rank === 2 ? `🥈` : t.rank === 3 ? `🥉` : String(t.rank),
              r = e ? `${e}/api/raffle/avatar/${t.user_id}` : ``,
              a = rfInitial(t),
              o = rfColor(t.user_id),
              s = Number(t.chance || 0).toFixed(1);
            return `<div class="rf-row${t.is_me ? ` is-me` : ``}">
              <span class="rf-rank">${n}</span>
              <span class="rf-ava" style="background:${o}"><span>${G(a)}</span>${
              r ? `<img src="${G(r)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : ``
            }</span>
              <div class="rf-info">
                <div class="rf-name">${G(t.display || t.name || `id ${t.user_id}`)}${t.is_me ? ` <span class="rf-you">ты</span>` : ``}</div>
                <div class="rf-tickets">${Number(t.tickets || 0)} ${rfWords(t.tickets)}</div>
              </div>
              <div class="rf-chance"><b>${s}%</b><span>шанс</span></div>
            </div>`;
          })
          .join(``)}</div>`;
  return `${s}${h}${w}${c}${l}${u}${jump}`;
}
function Qn(e) {
  if (!U.includes(e)) return;
  rfBindMotion();
  if (rfJumpFrame) rfStopJump(!0);
  (rfSlideUntil = Date.now() + 650), (j = e), (Mn = null), yr(!0), e === `cdz` && cdzLoadJobs(), e === `raffle` && rfLoad(), rfSyncTopBar();
}
function $n(e) {
  let t = I?.mesh.accounts || [],
    n = $e();
  return n || t.length === 0
    ? e && !n
      ? ``
      : `<button type="button" class="chip" data-accounts>${i(`set.accountsChat`)}</button>`
    : e && t.length < 2
      ? ``
      : `<div class="acc-switch">${t.map((e) => `<button type="button" class="chip ${e.active ? `is-on` : ``}" data-acc="${G(e.id)}">${e.active ? `✅ ` : ``}${G(e.name || i(`acc.unnamed`))}</button>`).join(``)}</div>`;
}
var K = null;
function er() {
  return I ? !!I.subscription.active : fe() ? !0 : le() !== null;
}
function tr() {
  let e = () => window.dispatchEvent(new CustomEvent(`xvigay-showcase`)),
    t = window.Telegram?.WebApp;
  if (!t?.showPopup) e();
  else
    try {
      t.showPopup(
        {
          message: i(`solve.needSub`),
          buttons: [{ id: `sub`, type: `default`, text: i(`solve.pickSub`) }, { type: `cancel` }],
        },
        (t) => {
          t === `sub` && e();
        },
      );
    } catch {
      e();
    }
}
function cdzPad(e) {
  return String(e).padStart(2, `0`);
}
function cdzDay(e) {
  return new Date(e.getFullYear(), e.getMonth(), e.getDate());
}
function cdzParseDate(e) {
  let t = xvDateKey(e);
  if (!t) return null;
  let n = t.split(`-`).map(Number);
  return new Date(n[0], n[1] - 1, n[2]);
}
function cdzDeadline(e) {
  return cdzParseDate(e?.deadline ?? e?.due ?? e?.due_date ?? e?.date ?? e?.until);
}
function cdzFmtDate(e) {
  return xvFmtDateKey(xvDateKey(e)) || String(e?.deadline || ``);
}
function cdzCutoffKey() {
  return xvAddDays(xvDates().effectiveToday, -3);
}
function cdzStale(e) {
  let t = xvDateKey(e);
  return !!t && t < cdzCutoffKey();
}
function cdzHay(e) {
  return [e?.subject, e?.title, e?.text, e?.topic, e?.description, e?.deadline, cdzFmtDate(e), xvDateLabel(e)]
    .filter(Boolean)
    .join(` `)
    .toLowerCase();
}
function cdzMatch(e, t) {
  let n = String(t || ``)
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!n.length) return !0;
  let r = cdzHay(e);
  return n.every((e) => r.includes(e));
}
function cdzSmartSort(e) {
  let t = xvDates();
  return [...e].sort((e, n) => {
    let r = xvDateKey(e),
      a = xvDateKey(n),
      o = (e) => {
        if (!e) return [6, ``];
        if (e === t.tomorrowDate) return [0, e];
        if (e > t.tomorrowDate) return [1, e];
        if (e === t.effectiveToday) return [2, e];
        if (e === t.yesterdayDate) return [3, e];
        return [4, e];
      },
      s = o(r),
      c = o(a);
    if (s[0] !== c[0]) return s[0] - c[0];
    if (s[0] === 1) return s[1].localeCompare(c[1]);
    if (s[0] === 4) return c[1].localeCompare(s[1]);
    return String(n.assigned_at || ``).localeCompare(String(e.assigned_at || ``));
  });
}
function cdzSearchSort(e) {
  return cdzSmartSort(e);
}
function cdzFilterItems() {
  if (kn === `today`) return N.filter((e) => xvDateKey(e) === xvDates().effectiveToday);
  if (kn === `past`) return N.filter((e) => {
    let t = xvDateKey(e);
    return !!t && t < xvDates().effectiveToday;
  });
  if (kn === `important`) return N.filter((e) => e.important);
  return N.slice();
}
function cdzVisible() {
  let e = cdzFilterItems(),
    t = cdzQ.trim();
  if (t) e = e.filter((e) => cdzMatch(e, t));
  else if (kn === `important`) e = e.filter((e) => !cdzStale(e));
  return kn === `past` ? [...e].sort((e, t) => xvDateKey(t).localeCompare(xvDateKey(e))) : cdzSmartSort(e);
}
function cdzSyncShown() {
  let e = `${kn}|${cdzQ.trim()}`;
  e !== cdzListSig && ((cdzListSig = e), (cdzShown = 36), (cdzListMonth = ``));
}
function cdzMonthLabel(e) {
  let t = String(e || ``).split(`-`),
    n = Number(t[1]);
  return n ? `${i(`month.${n}`)} ${t[0]}` : ``;
}
function cdzIsPastItem(e) {
  let t = xvDateKey(e);
  return !!t && t < xvDates().effectiveToday;
}
function cdzRowsHtml(e, t = ``) {
  let n = t,
    r = kn === `all` || kn === `past`,
    a = ``;
  for (let t of e) {
    if (r && cdzIsPastItem(t)) {
      let e = xvDateKey(t).slice(0, 7);
      e && e !== n && ((a += `<div class="cdz-month">${G(cdzMonthLabel(e))}</div>`), (n = e));
    }
    a += cdzRow(t);
  }
  return { html: a, month: n };
}
function cdzRow(e) {
  return `<button type="button" class="row as-btn cdz-row" data-cdz="${G(String(e.id || ``))}">
        <div class="cdz-row-copy"><b>${G(e.subject || ``)}</b><p>${G(e.title || e.text || ``)}</p></div>
        <div class="row-meta">
          <span>${G(xvDateLabel(e) || cdzFmtDate(e) || ``)}</span>
          <em class="st st-${e.status || `open`}">${G(Yn(e.status))}</em>
        </div>
      </button>`;
}
function cdzLoadHtml() {
  if (cdzLoadSt === `retry` && !N.length)
    return `<div class="cdz-auto-card"><p class="muted">${i(`cdz.retry`)}</p><button type="button" class="btn btn-secondary" data-cdz-reload><span class="btn-label">${i(`cdz.retryBtn`)}</span></button></div>`;
  return `<div class="cdz-load" role="status" aria-live="polite"><p class="muted">${i(`cdz.loading`)}</p><div class="cdz-res-skel-card"></div><div class="cdz-res-skel-card"></div><div class="cdz-res-skel-card"></div></div>`;
}
function cdzListHtml() {
  if ((cdzLoadSt === `loading` || cdzLoadSt === `retry`) && !N.length) return cdzLoadHtml();
  cdzSyncShown();
  let e = cdzVisible(),
    t = e.slice(0, cdzShown),
    n = cdzRowsHtml(t),
    r = cdzQ.trim() ? i(`cdz.notFound`) : i(`empty`);
  cdzListMonth = n.month;
  let a = n.html || `<p class="muted">${r}</p>`;
  return e.length > t.length ? `${a}<div class="cdz-more" data-cdz-more aria-hidden="true"></div>` : a;
}
async function cdzLoadList(e = !1) {
  if (cdzLoadSt === `loading` && !e) return;
  let t = ++cdzLoadGen;
  (cdzLoadSt = `loading`), j === `cdz` && !N.length && xvWhenIdle(() => q());
  let n = await wt();
  if (t !== cdzLoadGen) return;
  if (!n.demo) {
    (N = n.items), (jn = !1), (cdzLoadSt = `ready`), (cdzLoadTries = 0), window.clearTimeout(cdzLoadTimer);
  } else {
    (cdzLoadTries += 1),
      (cdzLoadSt = N.length ? `ready` : `retry`),
      window.clearTimeout(cdzLoadTimer),
      (cdzLoadTimer = window.setTimeout(() => cdzLoadList(!0), Math.min(3e4, 6e3 + cdzLoadTries * 3e3)));
  }
  xvWhenIdle(() => q());
}
function cdzBindRows(e) {
  (e || W())
    ?.querySelectorAll(`[data-cdz]`)
    .forEach((e) => {
      if (e.dataset.bound === `1`) return;
      (e.dataset.bound = `1`),
        e.addEventListener(`click`, () => {
          let t = N.find((t) => String(t.id) === String(e.dataset.cdz || ``));
          if (!t) return;
          cdzStopSolve(), (K = cdzBlank(t)), q();
        });
    });
}
function cdzAppendMore() {
  let e = W()?.querySelector(`.page[data-page="cdz"] .list`);
  if (!e || kn === `auto` || kn === `progress`) return;
  let t = cdzVisible();
  if (cdzShown >= t.length) {
    e.querySelector(`[data-cdz-more]`)?.remove();
    return;
  }
  let n = t.slice(cdzShown, cdzShown + 36);
  cdzShown += n.length;
  let r = cdzRowsHtml(n, cdzListMonth);
  cdzListMonth = r.month;
  let a = e.querySelector(`[data-cdz-more]`);
  a ? a.insertAdjacentHTML(`beforebegin`, r.html) : e.insertAdjacentHTML(`beforeend`, r.html);
  cdzShown >= t.length && a?.remove();
  cdzBindRows(e);
  let o = e.closest(`.page`),
    s = e.querySelector(`[data-cdz-more]`);
  if (o && s && cdzShown < t.length) {
    let e = s.getBoundingClientRect(),
      t = o.getBoundingClientRect();
    e.top < t.bottom + 280 && cdzAppendMore();
  }
}
function cdzFillViewport() {
  let e = W()?.querySelector(`.page[data-page="cdz"]`);
  if (!e || kn === `auto` || kn === `progress`) return;
  for (let t = 0; t < 24 && cdzShown < cdzVisible().length && e.scrollHeight <= e.clientHeight + 280; t += 1) cdzAppendMore();
}
function cdzBindListMore() {
  cdzMoreObs?.disconnect(), (cdzMoreObs = null);
  let e = W()?.querySelector(`.page[data-page="cdz"]`);
  if (!e) return;
  let t = () => {
    if (kn === `auto` || kn === `progress`) return;
    e.scrollTop + e.clientHeight >= e.scrollHeight - 280 && cdzAppendMore(), cdzFillViewport();
  };
  e.addEventListener(`scroll`, t, { passive: !0 }), requestAnimationFrame(t);
  let n = e.querySelector(`[data-cdz-more]`);
  if (n && window.IntersectionObserver) {
    (cdzMoreObs = new IntersectionObserver(
      (entries) => {
        entries.some((entry) => entry.isIntersecting) && (cdzAppendMore(), cdzFillViewport());
      },
      { root: e, rootMargin: `280px 0px` },
    )),
      cdzMoreObs.observe(n);
  }
}
function cdzRestoreListScroll(e, t) {
  if (!e || j !== `cdz` || kn === `auto` || kn === `progress`) return;
  for (let n = 0; n < 40 && t > 0 && cdzShown < cdzVisible().length && e.scrollHeight < t + e.clientHeight + 40; n += 1)
    cdzAppendMore();
}
function cdzSearchHtml() {
  return `<div class="cdz-search"><span class="cdz-search-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.2 4.2"/></svg></span><input type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" spellcheck="false" data-cdz-search value="${G(cdzQ)}" placeholder="${G(i(`cdz.search`))}" aria-label="${G(i(`cdz.search`))}">${cdzQ ? `<button type="button" class="cdz-search-x" data-cdz-clear aria-label="${G(i(`cdz.clear`))}">×</button>` : ``}</div>`;
}
function cdzOptList(e, t, n) {
  let r = e?.[t];
  if (!Array.isArray(r) || !r.length) return n;
  return r
    .map((e) => {
      if (e && typeof e == `object`) {
        let t = Number(e.value);
        return { value: t, label: String(e.label ?? t) };
      }
      let r = Number(e),
        i = n.find((e) => e.value === r);
      return { value: r, label: i ? i.label : String(r) };
    })
    .filter((e) => Number.isFinite(e.value));
}
function cdzDelayFb() {
  return [
    { value: 0, label: i(`opt.now`) },
    { value: 15, label: xvT(`opt.min`, { n: 15 }) },
    { value: 30, label: xvT(`opt.min`, { n: 30 }) },
    { value: 60, label: i(`opt.hour`) },
    { value: 180, label: xvT(`opt.hours`, { n: 3 }) },
    { value: 360, label: xvT(`opt.hours`, { n: 6 }) },
  ];
}
function cdzAccFb() {
  return [
    { value: 70, label: `70%` },
    { value: 80, label: `80%` },
    { value: 85, label: `85%` },
    { value: 90, label: `90%` },
    { value: 95, label: `95%` },
    { value: 100, label: `100%` },
  ];
}
function cdzDurFb() {
  return [
    { value: 0, label: i(`opt.real`) },
    { value: 2, label: xvT(`opt.min`, { n: 2 }) },
    { value: 5, label: xvT(`opt.min`, { n: 5 }) },
    { value: 10, label: xvT(`opt.min`, { n: 10 }) },
    { value: 15, label: xvT(`opt.min`, { n: 15 }) },
  ];
}
function cdzSolveDur() {
  return [
    { value: 0, label: i(`opt.now`) },
    { value: 2, label: xvT(`opt.min`, { n: 2 }) },
    { value: 5, label: xvT(`opt.min`, { n: 5 }) },
    { value: 10, label: xvT(`opt.min`, { n: 10 }) },
    { value: 15, label: xvT(`opt.min`, { n: 15 }) },
  ];
}
function cdzChips(e, t, n) {
  return `<div class="cdz-opts">${t.map((t) => `<button type="button" class="chip ${Number(n) === t.value ? `is-on` : ``}" data-auto-opt="${e}" data-auto-val="${t.value}">${G(t.label)}</button>`).join(``)}</div>`;
}
function cdzAutoHtml() {
  if (cdzAutoSt === `loading` || cdzAutoSt === `idle`)
    return `<div class="cdz-auto-card"><p class="muted">${i(`auto.loading`)}</p></div>`;
  if (cdzAutoSt === `offline`)
    return `<div class="cdz-auto-card"><h3>${i(`auto.title`)}</h3><p class="muted">${i(`auto.offline`)}</p><button type="button" class="btn btn-secondary" data-auto-retry><span class="btn-label">${i(`auto.retry`)}</span></button></div>`;
  if (!cdzAuto || cdzAuto.allowed !== !0)
    return `<div class="cdz-auto-card"><h3>${i(`auto.title`)}</h3><p>${i(`auto.locked`)}</p><ul class="cdz-auto-list"><li>${i(`auto.locked.delay`)}</li><li>${i(`auto.locked.acc`)}</li><li>${i(`auto.locked.time`)}</li></ul><button type="button" class="btn btn-primary" data-subscribe><span class="sheen" aria-hidden="true"></span><span class="btn-label">${i(`auto.openPro`)}</span></button></div>`;
  let e = cdzAuto.settings || {},
    t = cdzAuto.options || {},
    n = cdzOptList(t, `delay_min`, cdzDelayFb()),
    r = cdzOptList(t, `accuracy`, cdzAccFb()),
    a = cdzOptList(t, `duration_min`, cdzDurFb());
  return `<div class="cdz-auto-card"><div class="set-row cdz-auto-toggle"><span>${i(`auto.title`)}</span><input type="checkbox" class="switch" data-auto-enabled ${e.enabled ? `checked` : ``}></div><p class="cdz-auto-label">${i(`auto.delay`)}</p>${cdzChips(`delay_min`, n, e.delay_min)}<p class="cdz-auto-label">${i(`auto.locked.acc`)}</p>${cdzChips(`accuracy`, r, e.accuracy)}<p class="cdz-auto-label">${i(`auto.locked.time`)}</p>${cdzChips(`duration_min`, a, e.duration_min)}${cdzAutoMsg ? `<p class="cdz-auto-msg ${cdzAutoMsg === i(`auto.saved`) ? `is-ok` : `is-err`}">${G(cdzAutoMsg)}</p>` : ``}</div>`;
}
async function cdzLoadAuto() {
  (cdzAutoSt = `loading`), (cdzAutoMsg = ``), q();
  try {
    let e = await y(`/api/auto-cdz`, 8e3);
    (cdzAuto = e && typeof e == `object` ? e : { allowed: !1 }), (cdzAutoSt = `ready`);
  } catch {
    (cdzAuto = null), (cdzAutoSt = `offline`);
  }
  q();
}
async function cdzSaveAuto(e) {
  if (cdzAutoBusy) return;
  (cdzAutoBusy = !0), (cdzAutoMsg = ``);
  let t = {
    enabled: !!e.enabled,
    delay_min: Number(e.delay_min),
    accuracy: Number(e.accuracy),
    duration_min: Number(e.duration_min),
  };
  (cdzAuto = { ...(cdzAuto || {}), settings: { ...(cdzAuto?.settings || {}), ...t } }), q();
  try {
    let e = await Ft(`/api/auto-cdz`, t);
    if (e.status >= 200 && e.status < 300 && e.data?.ok) {
      (cdzAuto = { ...cdzAuto, allowed: e.data.allowed !== !1, settings: e.data.settings || t }),
        (cdzAutoMsg = i(`auto.saved`));
    } else cdzAutoMsg = e.status === 403 ? i(`auto.forbidden`) : i(`auto.saveFail`);
  } catch {
    cdzAutoMsg = i(`auto.noServer`);
  }
  (cdzAutoBusy = !1), q();
}
function cdzActiveJobs() {
  return cdzJobs.filter((e) => e.status === `running` || e.status === `queued`).length;
}
function cdzFilterPills() {
  let e = cdzActiveJobs(),
    t = i(`filter.progress`) + (e ? ` (${e})` : ``);
  return `<div class="chips cdz-filters">
      <button type="button" class="chip ${kn === `all` ? `is-on` : ``}" data-filter="all">${i(`filter.all`)}</button>
      <button type="button" class="chip ${kn === `today` ? `is-on` : ``}" data-filter="today">${i(`filter.today`)}</button>
      <button type="button" class="chip ${kn === `important` ? `is-on` : ``}" data-filter="important">${i(`filter.important`)}</button>
      <button type="button" class="chip ${kn === `progress` ? `is-on` : ``}" data-filter="progress">${G(t)}</button>
      <button type="button" class="chip ${kn === `past` ? `is-on` : ``}" data-filter="past">${i(`filter.past`)}</button>
      <button type="button" class="chip ${kn === `auto` ? `is-on` : ``}" data-filter="auto">${i(`filter.auto`)}</button>
    </div>`;
}
function cdzPct(e) {
  let t = Number(e);
  if (!Number.isFinite(t)) return null;
  return t > 0 && t <= 1 ? Math.round(t * 100) : Math.round(t);
}
function cdzJobQuestions(e) {
  return Array.isArray(e?.questions) ? e.questions : [];
}
function cdzJobTotal(e) {
  let t = Number(e?.progress?.total);
  if (Number.isFinite(t) && t > 0) return t;
  let n = cdzJobQuestions(e).length;
  return n || Number(e?.result?.total_count) || 0;
}
function cdzJobSolved(e) {
  let t = Number(e?.progress?.solved);
  if (Number.isFinite(t) && t >= 0) return t;
  return cdzJobQuestions(e).filter((e) => (e?.status || `done`) === `done`).length;
}
function cdzJobRemainSec(e) {
  if (!e || e.status === `done` || e.status === `error`) return null;
  if (e.estimated_finish_at) {
    let t = Date.parse(e.estimated_finish_at);
    if (Number.isFinite(t)) return Math.max(0, Math.round((t - Date.now()) / 1e3));
  }
  let t = Number(e.eta_seconds);
  if (!Number.isFinite(t)) return null;
  let n = Math.max(0, (Date.now() - (e._fetchedAt || cdzJobsFetchedAt || Date.now())) / 1e3);
  return Math.max(0, Math.round(t - n));
}
function cdzFmtRemain(e) {
  if (e == null) return ``;
  if (e <= 12) return i(`job.almost`);
  let t = Math.floor(e / 60),
    n = e % 60;
  if (t && n) return xvT(`job.eta`, { t: xvT(`job.minSec`, { m: t, s: n }) });
  if (t) return xvT(`job.eta`, { t: xvT(`job.min`, { n: t }) });
  return xvT(`job.eta`, { t: xvT(`job.sec`, { n: n }) });
}
function cdzJobAccText(e) {
  let t = cdzJobTotal(e),
    n = cdzJobSolved(e),
    r = e?.status === `done` || e?.status === `error`;
  if (r) {
    let r =
        cdzPct(e?.accuracy_result) ??
        cdzPct(e?.result?.accuracy) ??
        cdzPct(e?.result?.accuracy_result) ??
        (t ? Math.round((Number(e?.result?.solved_count) || n) * 100 / t) : 0),
      a = Number(e?.result?.solved_count);
    Number.isFinite(a) || (a = t ? Math.round((r / 100) * t) : n);
    return xvT(`job.score`, { p: r, x: a, y: t || a });
  }
  let a = cdzPct(e?.accuracy) ?? 90;
  return xvT(`job.target`, { p: a, x: n, y: t || n });
}
function cdzJobBadge(e) {
  if (e?.status === `done`) return i(`job.done`);
  if (e?.status === `error`) return i(`job.error`);
  if (e?.status === `queued`) return i(`job.queued`);
  return i(`job.running`);
}
function cdzJobCurrentIndex(e) {
  let t = cdzJobQuestions(e),
    n = t.findIndex((e) => String(e?.status || ``) === `running`);
  if (n >= 0) return n;
  if (e?.status === `running` || e?.status === `queued`)
    return t.findIndex((e) => String(e?.status || (e?.answer ? `done` : `queued`)) !== `done`);
  return -1;
}
function cdzJobQHtml(e) {
  let t = cdzJobQuestions(e);
  if (!t.length) return ``;
  let n = cdzJobCurrentIndex(e);
  return `<div class="cdz-job-qs">${t
    .map((e, t) => {
      let r = e?.index ?? e?.n ?? e?.num ?? t + 1,
        a = String(e?.status || (e?.answer ? `done` : `queued`)),
        o = cdzPick(e, [`prompt`, `question`, `text`, `title`]),
        s = cdzPick(e, [`answer`, `chosen`, `selected`, `choice`, `response`]),
        c =
          a === `done`
            ? s
            : a === `running`
              ? s || i(`job.qRunning`)
              : i(`job.qQueued`),
        l = a === `done` ? cdzPick(e, [`explanation`, `explain`, `comment`]) : ``,
        u = t === n;
      return `<article class="cdz-q ${u ? `is-current` : ``}" ${u ? `data-job-current` : ``}><b>${G(xvT(`job.q`, { n: r }))}${u ? ` · ${G(i(`job.current`))}` : ``}</b>${o ? `<p>${G(o)}</p>` : ``}${c ? `<p class="cdz-q-ans">${G(c)}</p>` : ``}${l ? `<p class="cdz-q-exp">${G(l)}</p>` : ``}</article>`;
    })
    .join(``)}</div>`;
}
function cdzJobCard(e) {
  let t = cdzJobTotal(e),
    n = cdzJobSolved(e),
    r = t ? Math.max(0, Math.min(100, Math.round((n / t) * 100))) : 0,
    a = String(e.job_id || ``),
    o = cdzJobsOpen === a,
    s = cdzFmtRemain(cdzJobRemainSec(e));
  return `<article class="cdz-job ${o ? `is-open` : ``}" data-job="${G(a)}">
      <button type="button" class="cdz-job-main" data-job-toggle="${G(a)}" aria-expanded="${o ? `true` : `false`}">
        <div class="cdz-job-top"><b>${G(e.subject || ``)}</b><span class="cdz-job-badge is-${G(e.status || `running`)}">${G(cdzJobBadge(e))}</span></div>
        <p class="cdz-job-title">${G(e.title || ``)}</p>
        <div class="bar cdz-job-bar"><span style="width:${r}%"></span></div>
        <p class="cdz-job-meta">${G(xvT(`job.solved`, { x: n, y: t || n }))}</p>
        ${s ? `<p class="cdz-job-eta" data-job-eta="${G(a)}">${G(s)}</p>` : ``}
        <p class="cdz-job-acc">${G(cdzJobAccText(e))}</p>
        <p class="cdz-job-hint">${G(i(o ? `job.questionsOpen` : `job.questions`))}</p>
      </button>
      ${o ? cdzJobQHtml(e) : ``}
    </article>`;
}
function cdzJobsHtml() {
  if (!cdzJobs.length) return `<p class="muted cdz-job-empty">${i(`job.empty`)}</p>`;
  return `<div class="cdz-jobs">${cdzJobs.map((e) => cdzJobCard(e)).join(``)}</div>`;
}
function cdzNormJob(e) {
  let t = e && typeof e == `object` ? e : {};
  return {
    ...t,
    job_id: String(t.job_id || t.id || ``),
    status: String(t.status || `queued`),
    subject: t.subject || ``,
    title: t.title || ``,
    questions: Array.isArray(t.questions) ? t.questions : [],
    progress: t.progress && typeof t.progress == `object` ? t.progress : { solved: 0, total: 0, text: `` },
    _fetchedAt: Date.now(),
  };
}
function cdzSyncJobPoll() {
  let e = cdzActiveJobs() > 0;
  if (e && !cdzJobsPoll) cdzJobsPoll = window.setInterval(() => cdzLoadJobs(!0), 3e3);
  if (!e && cdzJobsPoll) window.clearInterval(cdzJobsPoll), (cdzJobsPoll = 0);
  if (!cdzJobsTick)
    cdzJobsTick = window.setInterval(() => {
      document.querySelectorAll(`[data-job-eta]`).forEach((e) => {
        let t = cdzJobs.find((t) => String(t.job_id) === String(e.dataset.jobEta || ``));
        t && (e.textContent = cdzFmtRemain(cdzJobRemainSec(t)));
      });
    }, 1e3);
}

function xvScrollBusy() {
  return xvTouching || Date.now() < xvScrollUntil;
}
function xvMarkScroll() {
  xvScrollUntil = Date.now() + 220;
}
function xvArmIdle() {
  window.clearTimeout(xvIdleTimer),
    (xvIdleTimer = window.setTimeout(() => {
      if (xvScrollBusy()) {
        xvArmIdle();
        return;
      }
      let e = xvIdleQ;
      (xvIdleQ = []), e.forEach((e) => e());
      xvJobsDirty && ((xvJobsDirty = !1), cdzRefreshJobsUi(!0));
    }, 80));
}
function xvWhenIdle(e) {
  if (!xvScrollBusy()) {
    e();
    return;
  }
  xvIdleQ.push(e), xvArmIdle();
}
function xvBindScrollGuard() {
  if (window.__xvScrollGuard) return;
  window.__xvScrollGuard = 1;
  let e = () => {
      xvTouching = !0;
    },
    t = () => {
      (xvTouching = !1), xvMarkScroll(), xvArmIdle();
    };
  document.addEventListener(`touchstart`, e, { capture: !0, passive: !0 }),
    document.addEventListener(`touchend`, t, { capture: !0, passive: !0 }),
    document.addEventListener(`touchcancel`, t, { capture: !0, passive: !0 }),
    document.addEventListener(`pointerdown`, e, { capture: !0, passive: !0 }),
    document.addEventListener(`pointerup`, t, { capture: !0, passive: !0 }),
    document.addEventListener(`pointercancel`, t, { capture: !0, passive: !0 }),
    document.addEventListener(
      `scroll`,
      () => {
        xvMarkScroll(), xvArmIdle();
      },
      { capture: !0, passive: !0 },
    );
}
function cdzJobsSigOf(e) {
  return JSON.stringify(
    (e || []).map((e) => ({
      id: e.job_id,
      status: e.status,
      subject: e.subject,
      title: e.title,
      progress: e.progress,
      questions: e.questions,
      eta: e.eta_seconds,
      finish: e.estimated_finish_at,
      accuracy: e.accuracy,
      accuracy_result: e.accuracy_result,
      result: e.result,
    })),
  );
}
function cdzPatchFilterBadge() {
  let e = W()?.querySelector(`.cdz-filters [data-filter="progress"]`);
  if (!e) return;
  let t = cdzActiveJobs(),
    n = i(`filter.progress`) + (t ? ` (${t})` : ``);
  e.textContent !== n && (e.textContent = n);
}
function cdzBindJobToggles(e) {
  (e || W())
    ?.querySelectorAll(`[data-job-toggle]`)
    .forEach((e) => {
      e.dataset.jobBound === `1` ||
        ((e.dataset.jobBound = `1`),
        e.addEventListener(`click`, () => {
          let t = e.dataset.jobToggle || ``;
          (cdzJobsOpen = cdzJobsOpen === t ? `` : t), q();
        }));
    });
}
function cdzSetText(e, t) {
  e && e.textContent !== t && (e.textContent = t);
}
function cdzPatchJobCard(e, t) {
  let n = cdzJobTotal(t),
    r = cdzJobSolved(t),
    a = n ? Math.max(0, Math.min(100, Math.round((r / n) * 100))) : 0,
    o = cdzJobsOpen === String(t.job_id || ``),
    s = cdzFmtRemain(cdzJobRemainSec(t)),
    c = e.querySelector(`.cdz-job-badge`);
  c &&
    ((c.className = `cdz-job-badge is-${t.status || `running`}`), cdzSetText(c, cdzJobBadge(t))),
    cdzSetText(e.querySelector(`.cdz-job-top b`), t.subject || ``),
    cdzSetText(e.querySelector(`.cdz-job-title`), t.title || ``);
  let l = e.querySelector(`.cdz-job-bar span`);
  l && l.style.width !== `${a}%` && (l.style.width = `${a}%`),
    cdzSetText(e.querySelector(`.cdz-job-meta`), xvT(`job.solved`, { x: r, y: n || r })),
    cdzSetText(e.querySelector(`.cdz-job-acc`), cdzJobAccText(t)),
    cdzSetText(e.querySelector(`.cdz-job-hint`), i(o ? `job.questionsOpen` : `job.questions`));
  let u = e.querySelector(`[data-job-eta]`);
  if (s) {
    if (u) cdzSetText(u, s), (u.dataset.jobEta = String(t.job_id || ``));
    else {
      let n = e.querySelector(`.cdz-job-meta`);
      n && n.insertAdjacentHTML(`afterend`, `<p class="cdz-job-eta" data-job-eta="${G(String(t.job_id || ``))}">${G(s)}</p>`);
    }
  } else u && u.remove();
  e.classList.toggle(`is-open`, o);
  let d = e.querySelector(`.cdz-job-main`);
  d && d.setAttribute(`aria-expanded`, o ? `true` : `false`);
  let f = e.querySelector(`.cdz-job-qs`);
  if (o) {
    let n = cdzJobQHtml(t);
    if (!n) f && f.remove();
    else if (!f) e.insertAdjacentHTML(`beforeend`, n);
    else if (f.outerHTML !== n) {
      let r = f.scrollTop,
        a = e.dataset.job || ``;
      f.outerHTML = n;
      let s = e.querySelector(`.cdz-job-qs`) || W()?.querySelector(`.cdz-job[data-job="${a}"] .cdz-job-qs`);
      s && (s.scrollTop = r);
    }
  } else f && f.remove();
}
function cdzReplaceJobsBlock() {
  let e = W()?.querySelector(`.page[data-page="cdz"]`);
  if (!e || kn !== `progress`) return;
  let t = e.scrollTop,
    n = e.querySelector(`.cdz-jobs, .cdz-job-empty`),
    r = document.createElement(`div`);
  r.innerHTML = cdzJobsHtml();
  let i = r.firstElementChild;
  n && i ? n.replaceWith(i) : i && e.appendChild(i), cdzBindJobToggles(e), (e.scrollTop = t);
}
function cdzPatchJobCards() {
  let e = W()?.querySelector(`.page[data-page="cdz"]`);
  if (!e || kn !== `progress`) return;
  let t = [...e.querySelectorAll(`.cdz-job`)],
    n = cdzJobs.map((e) => String(e.job_id || ``));
  if (!cdzJobs.length || t.length !== n.length || t.some((e, t) => e.dataset.job !== n[t])) {
    cdzReplaceJobsBlock();
    return;
  }
  cdzJobs.forEach((e, n) => cdzPatchJobCard(t[n], e));
}
function cdzRefreshJobsUi(e = !1) {
  if ((cdzPatchFilterBadge(), j !== `cdz` || kn !== `progress`)) return;
  if (!e && xvScrollBusy()) {
    (xvJobsDirty = !0), xvArmIdle();
    return;
  }
  (xvJobsDirty = !1), cdzPatchJobCards();
}
async function cdzLoadJobs(e = !1) {
  try {
    let t = await cdzApi(`/api/cdz/jobs`, null, 8e3),
      n = t.data,
      r = Array.isArray(n) ? n : Array.isArray(n?.jobs) ? n.jobs : [];
    if (t.status >= 200 && t.status < 300) {
      (cdzJobs = r.map(cdzNormJob)), (cdzJobsFetchedAt = Date.now()), (cdzJobsSt = `ready`);
    } else if (!e) cdzJobsSt = cdzJobs.length ? `ready` : `offline`;
  } catch {
    e || (cdzJobsSt = cdzJobs.length ? `ready` : `offline`);
  }
  let xvSig = cdzJobsSigOf(cdzJobs),
    xvChanged = xvSig !== cdzJobsSig;
  (cdzJobsSig = xvSig), cdzSyncJobPoll();
  if (j !== `cdz`) return;
  xvChanged || !e ? cdzRefreshJobsUi() : cdzPatchFilterBadge();
}
function nr() {
  let e = `<header class="app-head"><h2>${i(`tab.cdz`)}</h2>${jn && cdzLoadSt === `ready` ? `<span class="demo-pill">${i(`demo`)}</span>` : ``}</header>
    ${$n(!0)}
    ${cdzFilterPills()}`;
  if (kn === `auto`) return `${e}${cdzAutoHtml()}`;
  if (kn === `progress`) return `${e}${cdzJobsHtml()}`;
  if ((cdzLoadSt === `loading` || cdzLoadSt === `retry`) && !N.length)
    return `${e}${cdzLoadHtml()}`;
  return `${e}${cdzSearchHtml()}
    <div class="list">${cdzListHtml()}</div>`;
}
function rr() {
  if (An) return ir(M.find((e) => e.id === An));
  let e = Zn(),
    t = M.filter((t) => xvDateKey(t) && xvDateKey(t) <= e),
    n = M.filter((t) => !xvDateKey(t) || xvDateKey(t) > e),
    r = (e, t) =>
      `<h3 class="group">${e}</h3>` +
      (t
        .map(
          (e) => `<button type="button" class="row as-btn" data-open="${e.id}">
          <div><b>${G(e.subject)}</b><p>${G(e.title)}</p></div>
          <span>${G(xvDateLabel(e) || e.deadline || ``)}</span>
        </button>`,
        )
        .join(``) || `<p class="muted">${i(`empty`)}</p>`);
  return `<header class="app-head"><h2>${i(`tab.hw`)}</h2>${jn ? `<span class="demo-pill">${i(`demo`)}</span>` : ``}</header>
    ${r(i(`dueTomorrow`), t)}${r(i(`dueLater`), n)}`;
}
function ir(e) {
  if (!e) return `<p class="muted">${i(`empty`)}</p>`;
  let t = e.attachments.map((e) => `<li>${G(e.name)}</li>`).join(``);
  return `<button type="button" class="text-back" data-close>${i(`back`)}</button>
    <header class="app-head"><h2>${G(e.subject)}</h2><p class="muted">${G(xvDateLabel(e) || e.deadline || ``)}</p></header>
    <p class="task">${G(e.text)}</p>
    ${t ? `<h3 class="group">${i(`attachments`)}</h3><ul class="files">${t}</ul>` : ``}
    `;
}
function ar() {
  return `<div class="mascot ${In ? `is-type` : ``}" id="mascot" aria-hidden="true"><span class="eye left"><i></i></span><span class="eye right"><i></i></span></div>`;
}
function or() {
  let e = L.map((e) =>
      e.typing
        ? `<article class="bubble ai typing" aria-label="Печатает"><i></i><i></i><i></i></article>`
        : e.role === `user`
          ? `<article class="bubble me">${(e.images || []).map((e) => `<img class="bubble-shot" src="${e}" alt="">`).join(``)}${e.images?.length ? `` : (e.files || []).map((e) => `<span class="file-chip">${G(e)}</span>`).join(``)}${e.text ? `<p>${G(e.text)}</p>` : ``}</article>`
          : `<article class="bubble ai">${e.recognized ? `<p class="kicker">${i(`ai.recognized`)}</p><p>${G(e.recognized)}</p>` : ``}<p>${G(e.text)}</p></article>`,
    ).join(``),
    t = `${L.length === 0 || !Nn ? `<div class="ai-empty">${ar()}<p>${i(`hello`)}</p></div>` : ``}<div class="thread">${e}</div>`,
    n = R.map(
      (e, t) =>
        `<div class="shot-wrap"><img class="shot" src="${e}" alt=""><button type="button" class="shot-x" data-shot="${t}" aria-label="Убрать фото">×</button></div>`,
    ).join(``);
  return `<div class="ai-stage ${L.length ? `is-live` : ``}">${t}
    <form class="composer" id="ai-form">
      ${n ? `<div class="shots">${n}</div>` : ``}
      <textarea id="ai-text" name="text" rows="1" enterkeyhint="send" placeholder="${G(i(`ai.field`))}">${G(In)}</textarea>
      <div class="composer-bar">
        <button type="button" class="mode ${Pn ? `is-on` : ``}" data-mode="reason"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="8" ry="3.2"/><ellipse cx="12" cy="12" rx="8" ry="3.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="8" ry="3.2" transform="rotate(-60 12 12)"/></svg><span>${i(`ai.reason`)}</span></button>
        <button type="button" class="mode ${Fn ? `is-search` : ``}" data-mode="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.2 2.4 2.2 13.6 0 16M12 4c-2.2 2.4-2.2 13.6 0 16"/></svg><span>${i(`ai.search`)}</span></button>
        <span class="bar-gap"></span>
        <label class="round file-hit" id="ai-plus">+<input id="ai-file" type="file" accept="image/*" aria-label="${G(i(`ai.attach`))}"></label>
        <button type="button" class="round wave" id="ai-wave" aria-label="Голос"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13c1.6-3 3.2-3 4.8 0s3.2 3 4.8 0 3.2-3 4.8 0"/><path d="M4 8.5c1.6-2.2 3.2-2.2 4.8 0s3.2 2.2 4.8 0 3.2-2.2 4.8 0"/><path d="M4 17.5c1.6-2.2 3.2-2.2 4.8 0s3.2 2.2 4.8 0 3.2-2.2 4.8 0"/></svg></button>
      </div>
    </form>
  </div>`;
}
async function sr(e) {
  let t = URL.createObjectURL(e);
  try {
    let n = new Image();
    await new Promise((e, r) => {
      (n.onload = () => e()), (n.onerror = () => r(Error(`image`))), (n.src = t);
    });
    let r = Math.max(n.width, n.height),
      i = r > 1280 ? 1280 / r : 1,
      a = document.createElement(`canvas`);
    (a.width = Math.max(1, Math.round(n.width * i))),
      (a.height = Math.max(1, Math.round(n.height * i))),
      a.getContext(`2d`)?.drawImage(n, 0, 0, a.width, a.height);
    let o = await new Promise((e) => a.toBlob(e, `image/jpeg`, 0.85));
    return o ? new File([o], `photo.jpg`, { type: `image/jpeg` }) : e;
  } catch {
    return e;
  } finally {
    URL.revokeObjectURL(t);
  }
}
function cr(e, t = 0) {
  return e === `навсегда` || e.includes(`9999`) ? !0 : t >= Date.UTC(2100, 0, 1) / 1e3;
}
function lr() {
  let e = { active: !1, name: ``, forever: !1, untilText: ``, daysLeft: null, total: 1 };
  if (I) {
    if (!I.subscription.active) return e;
    let t = he(String(I.subscription.tier || ``)),
      n = I.subscription.until_label || ``,
      r = !!I.subscription.forever || cr(n);
    return {
      active: !0,
      name: t,
      forever: r,
      untilText: r ? `навсегда` : n,
      daysLeft: r ? null : (I.subscription.days_left ?? null),
      total: I.subscription.total_days || 30,
    };
  }
  let t = fe();
  if (t) {
    let e = ge(t.until),
      n = cr(e, t.until),
      r = n ? null : Math.max(0, Math.ceil((t.until * 1e3 - Date.now()) / 864e5));
    return { active: !0, name: he(t.plan), forever: n, untilText: n ? `навсегда` : e, daysLeft: r, total: n ? 1 : 30 };
  }
  let n = le();
  if (n?.kind === `trial`) return { active: !0, name: `Пробная`, forever: !1, untilText: ``, daysLeft: 3, total: 3 };
  if (n?.kind === `plan`) {
    let e = n.months * 30;
    return { active: !0, name: he(n.tier), forever: !1, untilText: ``, daysLeft: e, total: e };
  }
  return e;
}
function ur() {
  let e = lr(),
    t = e.active
      ? e.forever
        ? `${e.name} · ${i(`set.forever`)}`
        : e.untilText
          ? xvT(`set.subLine`, { name: e.name, until: e.untilText === `навсегда` ? i(`set.forever`) : e.untilText })
          : e.name
      : i(`set.none`),
    n = e.active ? (e.forever ? 100 : Math.max(6, Math.min(100, ((e.total - (e.daysLeft ?? 0)) / e.total) * 100))) : 0,
    r = e.active ? (e.forever ? i(`set.forever`) : e.untilText ? `${i(`set.until`)} ${e.untilText === `навсегда` ? i(`set.forever`) : e.untilText}` : ``) : ``;
  return `<button type="button" class="sub-card" data-sub>
    <span class="sub-icon">М</span>
    <span class="sub-copy">
      <b>${G(t)}</b>
      <small>${e.active ? `<i class="live"></i> ${G(r)}` : ``}</small>
      <span class="bar"><span style="width:${n}%"></span></span>
    </span>
    <span class="chev">›</span>
  </button>
  <button type="button" class="btn btn-primary sub-action" data-subscribe><span class="sheen"></span><span class="btn-label">${e.active ? i(`set.changeSub`) : i(`set.buySub`)}</span></button>`;
}
function dr() {
  !I?.is_admin ||
    H ||
    Un ||
    ((Un = !0),
    Dt().then((e) => {
      e ? ((H = e), j === `set` && z === `home` && q()) : (Un = !1);
    }));
}
function fr(e) {
  return e
    ? new Date(e * 1e3).toLocaleString(`ru-RU`, {
        day: `2-digit`,
        month: `2-digit`,
        year: `numeric`,
        hour: `2-digit`,
        minute: `2-digit`,
      })
    : `—`;
}
function pr(e) {
  let t = [];
  return (
    e.subscription &&
      t.push(`<span class="pill">${G(e.forever ? `${e.subscription} · навсегда` : e.subscription)}</span>`),
    e.banned && t.push(`<span class="pill is-ban">забанен</span>`),
    t.length ? `<span class="pills">${t.join(``)}</span>` : ``
  );
}
async function mr() {
  try {
    (Vn = await Ot(Bn)), (V = ``);
  } catch {
    (Vn = []), (V = `Не удалось загрузить список`);
  }
  q();
}
function hr() {
  let e = `<button type="button" class="btn admin-back" data-admin-back><span class="btn-label">Назад</span></button>`;
  if (z === `users`) {
    let t = Vn.map(
      (e) => `<button type="button" class="admin-row" data-admin-open="${e.id}">
          <b>${G(e.name)}</b>
          <span class="mono">${G(e.username ? `@${e.username}` : `нет ника`)} · ${e.id}</span>
          ${pr(e)}
        </button>`,
    ).join(``);
    return `${e}<h2>Пользователи</h2>
      <form class="admin-search" id="admin-search">
        <input name="q" value="${G(Bn)}" placeholder="id, @username или имя" autocomplete="off">
        <button class="btn" type="submit"><span class="btn-label">Найти</span></button>
      </form>
      <div class="admin-list">${t || `<p class="muted">${G(V || `Никого не нашли`)}</p>`}</div>`;
  }
  let t = B;
  return !t || z === `user`
    ? t
      ? `${e}<h2>${G(t.name)}</h2>
      <p class="mono">${G(t.username ? `@${t.username}` : `нет ника`)}</p>
      <p class="mono">Telegram ID ${t.id}</p>
      <p class="mono">Первый визит: ${G(fr(t.first_seen))}</p>
      <p class="mono">Последний визит: ${G(fr(t.last_seen))}</p>
      <p class="mono">Потрачено звёзд в боте: ${t.stars_spent}</p>
      <p class="mono">Пригласил: ${t.referrer_id ? t.referrer_id : `—`}</p>
      <p class="mono">Привёл друзей: ${t.referral_count ?? 0}</p>
      ${pr(t) || `<p class="mono">Без подписки</p>`}
      <p class="muted">${G(V)}</p>
      <div class="admin-actions">
        <button type="button" class="btn" data-admin-ban><span class="btn-label">${t.banned ? `Разбанить` : `Забанить`}</span></button>
        <button type="button" class="btn btn-primary" data-admin-grant><span class="sheen"></span><span class="btn-label">Выдать подписку</span></button>
        ${t.subscription ? `<button type="button" class="btn" data-admin-clear><span class="btn-label">Забрать подписку</span></button>` : ``}
      </div>`
      : `${e}<p class="muted">Пользователь не найден</p>`
    : z === `tier`
      ? `${e}<h2>Тариф</h2><div class="admin-actions">${bn.map((e) => `<button type="button" class="btn" data-admin-tier="${e.id}"><span class="btn-label">${G(e.title)}</span></button>`).join(``)}</div>`
      : `${e}<h2>Срок</h2><div class="admin-actions">${xn.map((e) => `<button type="button" class="btn" data-admin-months="${e.months}"><span class="btn-label">${G(e.label)}</span></button>`).join(``)}<button type="button" class="btn" data-admin-forever><span class="btn-label">Навсегда</span></button></div>`;
}
function gr() {
  let e = Te(),
    t = [e?.first_name || I?.first_name, e?.last_name || I?.last_name].filter(Boolean).join(` `) || i(`set.guest`),
    n = e?.photo_url || I?.photo_url,
    a = n ? `<img class="avatar" src="${G(n)}" alt="">` : `<span class="avatar">${G(t.slice(0, 1))}</span>`,
    o = e?.username || I?.username,
    s = o ? `@${o}` : i(`set.noNick`),
    c = e?.id ? String(e.id) : I?.user_id ? String(I.user_id) : `—`,
    l = typeof I?.stars_spent == `number` ? String(I.stars_spent) : `—`,
    u = `<div class="account">${a}<div class="account-copy"><b>${G(t)}</b><p class="mono">${G(s)}</p><p class="mono">Telegram ID ${G(c)}</p><p class="mono">${G(xvT(`set.stars`, { n: l }))}</p></div></div>`,
    d = I?.referral,
    f = d?.text || i(`set.inviteFallback`),
    ee = d?.link
      ? `<div class="invite">
        <p class="mono">${G(xvT(`set.friends`, { n: d.count, d: d.bonus_days }))}</p>
        <button type="button" class="btn" data-invite><span class="btn-label">${i(`set.invite`)}</span></button>
        ${
          zn
            ? `<p class="invite-text">${G(f)} ${G(d.link)}</p>
               <button type="button" class="btn btn-primary" data-invite-send><span class="sheen"></span><span class="btn-label">${i(`set.inviteSend`)}</span></button>
               <button type="button" class="btn" data-invite-copy><span class="btn-label">${i(`set.inviteCopy`)}</span></button>`
            : ``
        }
      </div>`
      : ``,
    te =
      $e() || !Ce()
        ? `<p class="muted api-hint">${i(`set.offlineHint`)}</p>`
        : ``,
    ne = Rn
      ? `<div class="swatches">${re()
          .map(
            (e) =>
              `<button type="button" class="swatch ${P.accent.toLowerCase() === e ? `is-on` : ``}" data-color="${e}" style="--swatch:${e}" aria-label="${e}"></button>`,
          )
          .join(
            ``,
          )}<button type="button" class="swatch swatch-picker${re().includes(P.accent.toLowerCase()) ? `` : ` is-on`}${xvPal ? ` is-open` : ``}" data-color-custom title="${i(`set.color`)}" aria-label="${i(`set.color`)}" aria-expanded="${xvPal ? `true` : `false`}"></button></div>${xvPalHtml()}`
      : ``,
    p = (e) => `<svg viewBox="0 0 24 24">${e}</svg>`,
    m = (e, t, n, r) =>
      `<button type="button" class="set-row" ${r}><span class="set-ico">${e}</span><span>${t}</span><span class="set-value">${n}</span><span class="chev">›</span></button>`;
  if (I?.is_admin && z !== `home`) return hr();
  I?.is_admin && dr();
  let ie = I?.is_admin
    ? `<p class="sec">${i(`set.admin`)}</p>
    <div class="group-card admin-card">
      <p class="admin-stat">${G(xvT(`set.usersCount`, { n: H ? String(H.users) : `…` }))}</p>
      <p class="admin-stat">${G(xvT(`set.botStars`, { n: H && H.stars !== null ? String(H.stars) : `…` }))}</p>
      <button type="button" class="set-row" data-admin-users><span>${i(`set.users`)}</span><span class="chev">›</span></button>
    </div>`
    : ``;
  return `<p class="sec">${i(`set.section.sub`)}</p>${ur()}
    <p class="sec">${i(`set.section.account`)}</p>
    ${u}
    ${ee}
    ${te}
    ${ie}
    <p class="sec">${i(`set.section.general`)}</p>
    <div class="group-card">
      <div class="set-lang">
        <p class="set-lang-title">${i(`set.langTitle`)}</p>
        <div class="seg" data-lang-switch>
          <button type="button" class="${r() === `ru` ? `is-on` : ``}" data-lang="ru">Русский</button>
          <button type="button" class="${r() === `en` ? `is-on` : ``}" data-lang="en">English</button>
        </div>
      </div>
      ${m(p(`<path d="M16 3a8 8 0 1 0 5 14 7 7 0 0 1-9-9 8 8 0 0 0 4-5z"/>`), i(`set.theme`), P.theme === `light` ? i(`set.light`) : i(`set.dark`), `data-theme-cycle`)}
      ${m(p(`<path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>`), i(`set.color`), P.accent, `data-color-open`)}
      ${ne}
      <label class="set-row"><span class="set-ico">${p(`<rect x="4" y="7" width="16" height="10" rx="5"/><circle cx="15" cy="12" r="2"/>`)}</span><span>${i(`set.static`)}</span><input class="switch" type="checkbox" data-static ${P.shimmer ? `` : `checked`}></label>
      <label class="set-row"><span class="set-ico">${p(`<path d="M6 16V10a6 6 0 0 1 12 0v6l1 2H5z"/><path d="M10 19a2 2 0 0 0 4 0"/>`)}</span><span>${i(`set.notes`)}</span><input class="switch" type="checkbox" data-notify ${P.notify ? `checked` : ``}></label>
    </div>
    ${!Ge() && He() ? `<button type="button" class="btn web-logout" data-web-logout><span class="btn-label">${i(`set.logout`)}</span></button>` : ``}
    <p class="sec">${i(`set.section.mesh`)}</p>
    <div class="group-card mesh-card">
      ${$n(!1)}
      <button type="button" class="btn btn-primary" data-mesh><span class="sheen"></span><span class="btn-label">${i(`set.mesh`)}</span></button>
      ${$e() ? `<p class="mono mesh-off">${i(`set.apiDown`)}</p>` : ``}
      <p class="mono mesh-status">${I?.mesh.connected ? `${i(`set.connected`)} ${G(String(I.mesh.name || ``))}` : i(`set.disconnected`)}</p>
      
    </div>`;
}
var cdzSolveGen = 0,
  cdzPollTimer = 0,
  cdzResultGen = 0;
function cdzStopSolve() {
  (cdzSolveGen += 1), (cdzResultGen += 1), window.clearTimeout(cdzPollTimer), (cdzPollTimer = 0);
}
function cdzBlank(e) {
  return {
    id: e.id,
    subject: e.subject || ``,
    title: e.title || ``,
    text: e.text || e.title || e.description || ``,
    deadline: String(xvDateLabel(e) || e.deadline || cdzFmtDate(e) || ``),
    status: e.status || `open`,
    has_result: !!e.has_result,
    phase: `idle`,
    accuracy: 90,
    duration_min: 5,
    submit: !0,
    progress: ``,
    job_id: ``,
    result: null,
    error: ``,
    auth: !1,
    mesh: !1,
    redo_count: 0,
    redo_max: 0,
    view: null,
    resultMsg: ``,
    qOpen: {},
  };
}
function cdzRedoText(e) {
  let t = Number(e?.redo_count);
  if (!Number.isFinite(t) || t <= 0) return ``;
  let n = Number(e?.redo_max ?? e?.redo_limit ?? e?.max_redo);
  return Number.isFinite(n) && n > 0 ? xvT(`result.redo`, { n: t, m: n }) : xvT(`result.redoOnly`, { n: t });
}
function cdzResultSafe(e) {
  let t = String(e || ``).trim();
  return !t ||
    /init-data|x-telegram|unauthorized|\b401\b|bearer\s|authorization|traceback|exception|stack|typeerror|failed to fetch|networkerror/i.test(
      t,
    )
    ? i(`result.fail`)
    : t;
}
function cdzFmtDurFull(e) {
  let t = Math.max(0, Math.round(Number(e) || 0)),
    n = Math.floor(t / 60),
    r = t % 60;
  return xvT(`result.time`, { m: n, s: r });
}
function cdzMoscowTime(e) {
  let t = Number(e);
  if (!Number.isFinite(t) || t <= 0) return ``;
  t < 1e12 && (t *= 1e3);
  try {
    return new Intl.DateTimeFormat(r() === `en` ? `en-GB` : `ru-RU`, {
      timeZone: `Europe/Moscow`,
      day: `2-digit`,
      month: `2-digit`,
      year: `numeric`,
      hour: `2-digit`,
      minute: `2-digit`,
    }).format(new Date(t));
  } catch {
    return ``;
  }
}
function cdzScoreTone(e) {
  let t = Number(e);
  return !Number.isFinite(t) ? `mid` : t >= 80 ? `good` : t >= 50 ? `mid` : `bad`;
}
function cdzResultSkel() {
  return `<div class="cdz-res-skel" aria-busy="true" aria-label="${G(i(`result.loading`))}">
      <div class="cdz-res-skel-ring"></div>
      <div class="cdz-res-skel-line is-lg"></div>
      <div class="cdz-res-skel-line"></div>
      <div class="cdz-res-skel-line is-sm"></div>
      <div class="cdz-res-skel-card"></div>
      <div class="cdz-res-skel-card"></div>
      <div class="cdz-res-skel-card"></div>
    </div>`;
}
function cdzViewHtml(e) {
  let t = e && typeof e == `object` ? e : {},
    n = t.score && typeof t.score == `object` ? t.score : {},
    a = Number(n.got),
    o = Number(n.max),
    s = Number(n.percent);
  Number.isFinite(a) || (a = 0),
    Number.isFinite(o) || (o = 0),
    Number.isFinite(s) || (s = o ? Math.round((a / o) * 100) : 0);
  let c = Math.max(0, Math.min(100, Math.round(s))),
    l = cdzScoreTone(c),
    u = 2 * Math.PI * 30,
    d = u - (u * c) / 100,
    f =
      t.duration_sec != null && Number.isFinite(Number(t.duration_sec))
        ? Number(t.duration_sec)
        : Number(t.duration_min) > 0
          ? Number(t.duration_min) * 60
          : 0,
    p = cdzMoscowTime(t.finished_at),
    m = Number(t.accuracy_target),
    h = Array.isArray(t.attempts_history) ? t.attempts_history : [],
    g = Array.isArray(t.questions) ? t.questions : [],
    _ = K?.qOpen && typeof K.qOpen == `object` ? K.qOpen : {};
  return `<div class="cdz-view">
      <div class="cdz-view-score">
        <svg class="cdz-res-ring is-${l}" viewBox="0 0 72 72" aria-hidden="true">
          <circle class="cdz-res-ring-bg" cx="36" cy="36" r="30"></circle>
          <circle class="cdz-res-ring-fg" cx="36" cy="36" r="30" stroke-dasharray="${u.toFixed(2)}" stroke-dashoffset="${d.toFixed(2)}"></circle>
        </svg>
        <div class="cdz-view-score-copy">
          <b>${G(xvT(`result.score`, { x: a, y: o, p: c }))}</b>
          <p>${G(cdzFmtDurFull(f))}</p>
          ${p ? `<p>${G(xvT(`result.finished`, { t: p }))}</p>` : ``}
          ${Number.isFinite(m) ? `<p>${G(xvT(`result.target`, { p: Math.round(m) }))}</p>` : ``}
          ${h.length > 1 ? `<p>${G(xvT(`result.attempts`, { n: h.length }))}</p>` : ``}
        </div>
      </div>
      ${
        g.length
          ? `<div class="cdz-view-qs">${g
              .map((e, t) => {
                let n = e?.index ?? e?.n ?? e?.num ?? t + 1,
                  r = String(e?.prompt || e?.question || e?.text || ``),
                  a = e?.answer == null ? `` : String(e.answer),
                  o = e?.correct === !0 ? `ok` : e?.correct === !1 ? `bad` : `na`,
                  s = o === `ok` ? `✓` : o === `bad` ? `✗` : `—`,
                  c = !!_[String(n)] || !!_[String(t)];
                return `<article class="cdz-view-q ${c ? `is-open` : ``}" data-cdz-q="${G(String(n))}" role="button" tabindex="0">
                    <div class="cdz-view-q-top"><b>${G(xvT(`result.q`, { n }))}</b><span class="cdz-view-mark is-${o}">${s}</span></div>
                    ${r ? `<p class="cdz-view-prompt">${G(r)}</p>` : ``}
                    ${a ? `<p class="cdz-q-ans">${G(a)}</p>` : ``}
                  </article>`;
              })
              .join(``)}</div>`
          : ``
      }
    </div>`;
}
async function cdzLoadResult() {
  if (!K) return;
  let e = K,
    t = ++cdzResultGen;
  (K = { ...K, phase: `result-load`, view: null, resultMsg: ``, qOpen: {} }), q();
  try {
    let n = await cdzApi(`/api/cdz/result?cdz_id=${encodeURIComponent(String(e.id))}`, null, 15e3);
    if (t !== cdzResultGen || !K || String(K.id) !== String(e.id)) return;
    if (n.status === 403) {
      (K = { ...K, phase: `idle`, view: null, resultMsg: `` }), q(), tr();
      return;
    }
    let r = n.data && typeof n.data == `object` ? n.data : {};
    if (n.status === 401 || cdzAuthFail(n.status, r)) {
      (K = { ...K, phase: `result-err`, resultMsg: i(`solve.session`), view: null }), q();
      return;
    }
    if (r.ok === !1) {
      (K = { ...K, phase: `result-err`, resultMsg: cdzResultSafe(r.message || r.error || r.detail), view: null }), q();
      return;
    }
    if (n.status < 200 || n.status >= 300 || r.ok !== !0) {
      (K = {
        ...K,
        phase: `result-err`,
        resultMsg: cdzResultSafe(r.message || r.error || r.detail || i(`result.fail`)),
        view: null,
      }),
        q();
      return;
    }
    (K = {
      ...K,
      phase: `result`,
      view: r,
      resultMsg: ``,
      subject: r.subject || K.subject,
      title: r.title || K.title,
      qOpen: {},
    }),
      q();
  } catch {
    if (t !== cdzResultGen || !K || String(K.id) !== String(e.id)) return;
    (K = { ...K, phase: `result-err`, resultMsg: i(`result.fail`), view: null }), q();
  }
}
async function cdzApi(e, t, n = 12e3) {
  let r = await it(6e3);
  if (!r) throw Error(`no-api`);
  let i = await v(`${r}${e}`, t ? { method: `POST`, headers: g(!0), body: JSON.stringify(t) } : { headers: g() }, n);
  return { status: i.status, data: await i.json().catch(() => ({})) };
}
function cdzPick(e, t) {
  if (!e || typeof e != `object`) return ``;
  for (let n of t) {
    if (e[n] != null && String(e[n]).trim()) return String(e[n]);
  }
  return ``;
}
function cdzSolveChips(e, t, n) {
  return `<div class="cdz-opts">${t.map((t) => `<button type="button" class="chip ${Number(n) === t.value ? `is-on` : ``}" data-cdz-${e}="${t.value}">${G(t.label)}</button>`).join(``)}</div>`;
}
function cdzSafeErr(e) {
  let t = String(e || ``);
  return !t || /init-data|x-telegram|unauthorized|\b401\b|bearer\s|authorization/i.test(t)
    ? i(`solve.fail`)
    : t;
}
function cdzAuthFail(e, t) {
  let n = t && typeof t == `object` ? t : {},
    r = String(n.error || n.detail || (n.result && n.result.error) || ``);
  return e === 401 || /init-data|авторизац|unauthorized/i.test(r);
}
function cdzNeedsMesh(e) {
  let t = e && typeof e == `object` ? e : {},
    n = String(t.error || t.detail || (t.result && t.result.error) || ``);
  return (
    t.needs_eom_auth === !0 ||
    (t.result && t.result.needs_eom_auth === !0) ||
    /needs_eom|eom.?auth/i.test(n) ||
    (/мэш/i.test(n) && /переподключ|обновить вход|библиотек|токен|войти/i.test(n))
  );
}
function cdzResultHtml(e) {
  let t = e && typeof e == `object` ? e : {},
    n = t.submitted === !0,
    r = t.needs_eom_auth === !0 || K?.mesh === !0,
    xvOk = t.ok !== !1,
    a = Number(t.total_count) || 0,
    o =
      a > 0
        ? xvT(`solve.stats`, {
            x: Number(t.solved_count) || 0,
            y: a,
            p: Number(t.accuracy_target) || K?.accuracy || 90,
          })
        : ``,
    s = ``;
  n
    ? (s = `<div class="cdz-res-badge is-ok">${i(`solve.submitted`)}</div>${o ? `<p class="cdz-res-stats">${G(o)}</p>` : ``}`)
    : r
      ? (s = `<p class="cdz-res-note">${i(`solve.meshHint`)}</p>`)
      : xvOk
        ? (s = `<div class="cdz-res-badge">${i(`job.done`)}</div>${o ? `<p class="cdz-res-stats">${G(o)}</p>` : ``}`)
        : ``;
  let c = t.summary ? `<p class="cdz-sheet-answer">${G(String(t.summary))}</p>` : ``,
    l =
      Array.isArray(t.questions) && t.questions.length
        ? `<div class="cdz-q-list">${t.questions
            .map((e, t) => {
              let n = e?.n ?? e?.num ?? e?.number ?? e?.index ?? t + 1,
                r = cdzPick(e, [`prompt`, `question`, `text`, `title`]),
                i = cdzPick(e, [`answer`, `chosen`, `selected`, `choice`, `response`]),
                a = cdzPick(e, [`explanation`, `explain`, `comment`, `why`, `reason`]);
              return `<article class="cdz-q"><b>${G(xvT(`job.q`, { n }))}</b>${r ? `<p>${G(r)}</p>` : ``}${i ? `<p class="cdz-q-ans">${G(i)}</p>` : ``}${a ? `<p class="cdz-q-exp">${G(a)}</p>` : ``}</article>`;
            })
            .join(``)}</div>`
        : ``,
    u = !xvOk
      ? `<p class="cdz-res-err">${G(K?.auth ? i(`solve.session`) : cdzSafeErr(t.error || K?.error || i(`solve.fail`)))}</p>`
      : ``;
  return `${s}${c}${l}${u}`;
}
function cdzApplyJob(e, t) {
  if (!K) return;
  let n = e && typeof e == `object` ? e : {},
    r = n.result && typeof n.result == `object` ? { ...n.result } : { ...n },
    i = Number(t) || 0;
  if (cdzAuthFail(i, n) || cdzAuthFail(i, r)) {
    (K = {
      ...K,
      phase: `err`,
      auth: !0,
      mesh: !1,
      result: { ok: !1 },
      error: xvMsg(`solve.session`),
      progress: ``,
      job_id: n.job_id || K.job_id || ``,
    }),
      q();
    return;
  }
  (n.status === `error` || r.ok === !1) && ((r.ok = !1), (r.error = cdzSafeErr(r.error || n.error || n.detail || ``)));
  let a = r.ok === !1,
    o = cdzNeedsMesh(n) || cdzNeedsMesh(r);
  o && (r.needs_eom_auth = !0),
    (K = {
      ...K,
      phase: a ? `err` : `done`,
      auth: !1,
      mesh: o,
      result: r,
      error: a ? cdzSafeErr(r.error || ``) : ``,
      progress: ``,
      job_id: n.job_id || K.job_id || ``,
    }),
    q();
}
function i18nNotFound() {
  return i(`job.notFound`);
}
function cdzPollJob(e, t, n) {
  window.clearTimeout(cdzPollTimer),
    (cdzPollTimer = window.setTimeout(async () => {
      if (n !== cdzSolveGen || !K || String(K.id) !== String(t)) return;
      try {
        let r = await cdzApi(`/api/cdz/solve/${encodeURIComponent(e)}`, null, 8e3);
        if (n !== cdzSolveGen || !K || String(K.id) !== String(t)) return;
        if (r.status === 403) {
          cdzStopSolve(), (K = { ...K, phase: `opts`, progress: `` }), q(), tr();
          return;
        }
        let i = r.data && typeof r.data == `object` ? r.data : {};
        if (r.status === 401 || cdzAuthFail(r.status, i)) {
          cdzApplyJob({ status: `error`, error: i.error || i.detail || ``, result: i.result }, 401);
          return;
        }
        if (r.status === 404) {
          cdzApplyJob({ status: `error`, error: i18nNotFound(), result: { ok: !1, error: i18nNotFound() } }, 404);
          return;
        }
        if (i.status === `done` || i.status === `error` || (r.status >= 400 && r.status !== 403)) {
          cdzApplyJob(
            r.status >= 400
              ? {
                  status: `error`,
                  error: i.error || i.detail || xvMsg(`solve.fail`),
                  result: i.result,
                }
              : i,
            r.status,
          );
          return;
        }
        (K = {
          ...K,
          progress: i.progress || K.progress || xvMsg(`solve.loading`),
          redo_count: Number(i.redo_count) || K.redo_count || 0,
          redo_max: Number(i.redo_max ?? i.redo_limit ?? i.max_redo) || K.redo_max || 0,
        }),
          xvWhenIdle(q),
          cdzPollJob(e, t, n);
      } catch {
        if (n !== cdzSolveGen || !K || String(K.id) !== String(t)) return;
        cdzPollJob(e, t, n);
      }
    }, 2e3));
}
async function cdzStartSolve() {
  if (!K || K.phase === `run`) return;
  if (!er()) {
    tr();
    return;
  }
  let e = K,
    t = ++cdzSolveGen;
  window.clearTimeout(cdzPollTimer),
    (K = {
      ...K,
      phase: `run`,
      progress: i(`solve.loading`),
      error: ``,
      result: null,
      job_id: ``,
      auth: !1,
      mesh: !1,
    }),
    q();
  try {
    let n = await cdzApi(
      `/api/cdz/solve`,
      {
        id: String(e.id),
        accuracy: Number(e.accuracy) || 90,
        duration_min: Number.isFinite(Number(e.duration_min)) ? Number(e.duration_min) : 5,
        submit: !!e.submit,
        async_mode: !0,
      },
      2e4,
    );
    if (t !== cdzSolveGen || !K || String(K.id) !== String(e.id)) return;
    if (n.status === 403) {
      (K = { ...K, phase: `opts`, progress: `` }), q(), tr();
      return;
    }
    if (n.status === 401 || cdzAuthFail(n.status, n.data)) {
      cdzApplyJob({ status: `error`, ok: !1, error: n.data?.error || n.data?.detail || `` }, 401);
      return;
    }
    if (n.status < 200 || n.status >= 300) {
      cdzApplyJob(
        { status: `error`, ok: !1, error: n.data?.error || n.data?.detail || i(`solve.fail`) },
        n.status,
      );
      return;
    }
    let r = n.data && typeof n.data == `object` ? n.data : {};
    if (r.job_id && r.status !== `done` && r.status !== `error`) {
      (K = {
        ...K,
        job_id: String(r.job_id),
        progress: r.progress || K.progress,
        redo_count: Number(r.redo_count) || 0,
        redo_max: Number(r.redo_max ?? r.redo_limit ?? r.max_redo) || 0,
      }),
        q(),
        cdzLoadJobs(!0),
        cdzPollJob(String(r.job_id), e.id, t);
      return;
    }
    cdzApplyJob(r), cdzLoadJobs(!0);
  } catch {
    if (t !== cdzSolveGen || !K || String(K.id) !== String(e.id)) return;
    (K = { ...K, phase: `err`, result: { ok: !1 }, error: i(`solve.fail`), progress: `` }),
      q();
  }
}
function _r() {
  if (!K) return ``;
  let e = K.text || K.title || ``,
    t = K.title && K.text && K.title !== K.text ? `<p class="cdz-sheet-title">${G(K.title)}</p>` : ``,
    n = `${t}<p class="task">${G(e)}</p>`,
    r = ``,
    a = ``,
    xvView = K.phase === `result` || K.phase === `result-load` || K.phase === `result-err`,
    xvRedo = cdzRedoText(K);
  if (K.phase === `opts`) {
    (n += `<div class="cdz-solve-opts"><p class="cdz-auto-label">${i(`solve.acc`)}</p>${cdzSolveChips(`acc`, cdzAccFb(), K.accuracy ?? 90)}<p class="cdz-auto-label">${i(`solve.time`)}</p>${cdzSolveChips(`dur`, cdzSolveDur(), K.duration_min ?? 5)}<p class="cdz-auto-label">${i(`solve.mode`)}</p><div class="cdz-opts"><button type="button" class="chip ${K.submit !== !1 ? `is-on` : ``}" data-cdz-submit="1">${i(`solve.submit`)}</button><button type="button" class="chip ${K.submit === !1 ? `is-on` : ``}" data-cdz-submit="0">${i(`solve.answers`)}</button></div></div>`),
      (a = `<button type="button" class="btn btn-primary cdz-sheet-solve" data-cdz-start><span class="sheen"></span><span class="btn-label">${i(`solve.start`)}</span></button><button type="button" class="btn btn-secondary" data-cdz-back>${i(`back`)}</button>`);
  } else if (K.phase === `run`) {
    (n += `<div class="cdz-progress"><span class="cdz-spin" aria-hidden="true"></span><p>${G(K.progress || i(`solve.loading`))}</p></div>${xvRedo ? `<p class="cdz-res-note">${G(xvRedo)}</p>` : ``}`),
      (a = `<button type="button" class="btn btn-secondary" data-solve-close>${i(`solve.close`)}</button>`);
  } else if (K.phase === `done` || K.phase === `err`) {
    (n += `${xvRedo ? `<p class="cdz-res-note">${G(xvRedo)}</p>` : ``}${cdzResultHtml(K.result || { ok: !1, error: K.error })}`),
      (a = K.auth
        ? `<button type="button" class="btn btn-primary" data-cdz-reopen><span class="sheen"></span><span class="btn-label">${i(`solve.reopen`)}</span></button><button type="button" class="btn btn-secondary" data-solve-close>${i(`solve.close`)}</button>`
        : K.mesh || K.result?.needs_eom_auth
          ? `<button type="button" class="btn btn-primary" data-cdz-mesh><span class="sheen"></span><span class="btn-label">${i(`solve.mesh`)}</span></button>${K.phase === `err` ? `<button type="button" class="btn btn-secondary" data-cdz-retry>${i(`solve.retry`)}</button>` : ``}<button type="button" class="btn btn-secondary" data-solve-close>${i(`solve.close`)}</button>`
          : K.phase === `err`
            ? `<button type="button" class="btn btn-primary" data-cdz-retry><span class="sheen"></span><span class="btn-label">${i(`solve.retry`)}</span></button><button type="button" class="btn btn-secondary" data-solve-close>${i(`solve.close`)}</button>`
            : `<button type="button" class="btn btn-secondary" data-solve-close>${i(`solve.close`)}</button>`);
  } else if (K.phase === `result-load`) {
    (n = cdzResultSkel()),
      (a = `<button type="button" class="btn btn-secondary" data-cdz-result-back>${i(`back`)}</button><button type="button" class="btn btn-secondary" data-solve-close>${i(`solve.close`)}</button>`);
  } else if (K.phase === `result`) {
    (n = cdzViewHtml(K.view)),
      (a = `<button type="button" class="btn btn-secondary" data-cdz-result-back>${i(`back`)}</button><button type="button" class="btn btn-secondary" data-solve-close>${i(`solve.close`)}</button>`);
  } else if (K.phase === `result-err`) {
    (n = `<p class="cdz-res-err">${G(K.resultMsg || i(`result.fail`))}</p>`),
      (a = `<button type="button" class="btn btn-primary cdz-sheet-solve" data-cdz-solve><span class="sheen"></span><span class="btn-label">${i(`solve.again`)}</span></button><button type="button" class="btn btn-secondary" data-cdz-result-back>${i(`back`)}</button><button type="button" class="btn btn-secondary" data-solve-close>${i(`solve.close`)}</button>`);
  } else if (K.status === `done`) {
    a = `<button type="button" class="btn btn-primary cdz-sheet-solve" data-cdz-solve><span class="sheen"></span><span class="btn-label">${i(`solve.again`)}</span></button><button type="button" class="btn btn-secondary cdz-sheet-result" data-cdz-result><span class="btn-label">${i(`result.view`)}</span></button><button type="button" class="btn btn-secondary" data-solve-close>${i(`solve.close`)}</button>`;
  } else {
    a = `<button type="button" class="btn btn-primary cdz-sheet-solve" data-cdz-solve><span class="sheen"></span><span class="btn-label">${i(`solve`)}</span></button><button type="button" class="btn btn-secondary" data-solve-close>${i(`solve.close`)}</button>`;
  }
  return `<div class="topic-layer"><div class="sheet-card cdz-sheet"><h3>${G(K.subject || K.title || i(`tab.cdz`))}</h3>${
    xvView
      ? K.title
        ? `<p class="cdz-sheet-title">${G(K.title)}</p>`
        : ``
      : `<p class="cdz-sheet-meta"><span>${G(K.deadline || ``)}</span><em class="st st-${K.status || `open`}">${G(Yn(K.status))}</em></p>`
  }<div class="cdz-sheet-body">${n}${r}</div>${a}</div></div>`;
}
function vr() {
  if (!Mn) return ``;
  let e = Be(Mn)
    .map((e) => `<button type="button" class="tile topic" data-topic="${G(e)}">${G(e)}</button>`)
    .join(``);
  return `<div class="topic-layer"><div class="sheet-card"><h3>${i(`topics`)}</h3>${e}
    <button type="button" class="btn btn-secondary" data-topic="__random">${i(`random`)}</button></div></div>`;
}
function yr(e = !0) {
  let t = document.querySelector(`#pages`),
    n = Math.max(0, U.indexOf(j));
  t && (t.classList.toggle(`is-drag`, !e), (t.style.transform = `translate3d(${-n * Jn()}%, 0, 0)`));
  let r = document.querySelector(`#tab-pill`);
  r && ((r.style.transition = e ? `` : `none`), (r.style.transform = `translate3d(${n * 100}%, 0, 0)`)),
    document.querySelectorAll(`#tabbar button`).forEach((e) => {
      e.classList.toggle(`is-on`, e.dataset.tab === j);
    });
}
function q() {
  if (xvPick) return;
  let e = W(),
    n = e?.querySelector(`.page[data-page="${j}"]`)?.scrollTop || 0,
    xvCdzBody = e?.querySelector(`.cdz-sheet-body`)?.scrollTop || 0,
    xvJobQs = e?.querySelector(`.cdz-job-qs`)?.scrollTop || 0,
    xvFilterX = e?.querySelector(`.cdz-filters`)?.scrollLeft || 0,
    xvS = document.activeElement,
    xvKeep = xvS?.matches?.(`[data-cdz-search]`),
    xvPos = xvKeep ? xvS.selectionStart : null;
  e &&
    ((e.innerHTML = `<div class="pages" id="pages">${U.map((e) => `<section class="page" data-page="${e}">${e === `cdz` ? nr() : e === `hw` ? rr() : e === `ai` ? or() : e === `raffle` ? rfFullRender() : gr()}</section>`).join(``)}</div>${vr()}${_r()}`),
    yr(!1),
    xr(),
    br(),
    cdzRestoreListScroll(e.querySelector(`.page[data-page="${j}"]`), n),
    e.querySelector(`.page[data-page="${j}"]`) && (e.querySelector(`.page[data-page="${j}"]`).scrollTop = n),
    e.querySelector(`.cdz-sheet-body`) && (e.querySelector(`.cdz-sheet-body`).scrollTop = xvCdzBody),
    e.querySelector(`.cdz-job-qs`) && (e.querySelector(`.cdz-job-qs`).scrollTop = xvJobQs),
    e.querySelector(`.cdz-filters`) && (e.querySelector(`.cdz-filters`).scrollLeft = xvFilterX),
    xvKeep &&
      ((xvS = e.querySelector(`[data-cdz-search]`)),
      xvS && (xvS.focus(), xvPos != null && xvS.setSelectionRange(xvPos, xvPos))));
}
function br() {
  window.clearTimeout(Gn);
  let e = () => {
    let t = document.querySelector(`#mascot`);
    t?.classList.add(`is-blink`),
      window.setTimeout(() => t?.classList.remove(`is-blink`), 140),
      (Gn = window.setTimeout(e, 2200 + Math.random() * 3200));
  };
  Gn = window.setTimeout(e, 1600);
}
function xr() {
  W()
    ?.querySelectorAll(`[data-filter]`)
    .forEach((e) => {
      e.addEventListener(`click`, () => {
        let t = e.dataset.filter;
        (kn = [`all`, `today`, `important`, `progress`, `past`, `auto`].includes(t) ? t : `all`),
          q(),
          kn === `auto` ? cdzLoadAuto() : kn === `progress` && cdzLoadJobs();
      });
    }),
    W()
      ?.querySelector(`[data-cdz-search]`)
      ?.addEventListener(`input`, (e) => {
        (cdzQ = e.currentTarget.value), q();
      }),
    W()
      ?.querySelector(`[data-cdz-clear]`)
      ?.addEventListener(`click`, () => {
        (cdzQ = ``), q(), W()?.querySelector(`[data-cdz-search]`)?.focus();
      }),
    W()
      ?.querySelector(`[data-cdz-reload]`)
      ?.addEventListener(`click`, () => cdzLoadList(!0)),
    rfFullBind(),
    W()
      ?.querySelector(`[data-auto-retry]`)
      ?.addEventListener(`click`, () => cdzLoadAuto()),
    W()
      ?.querySelector(`[data-auto-enabled]`)
      ?.addEventListener(`change`, (e) => {
        let t = cdzAuto?.settings || {};
        cdzSaveAuto({
          enabled: e.currentTarget.checked,
          delay_min: t.delay_min ?? 0,
          accuracy: t.accuracy ?? 90,
          duration_min: t.duration_min ?? 0,
        });
      }),
    W()
      ?.querySelectorAll(`[data-auto-opt]`)
      .forEach((e) => {
        e.addEventListener(`click`, () => {
          let t = cdzAuto?.settings || {},
            n = e.dataset.autoOpt,
            r = Number(e.dataset.autoVal);
          n &&
            Number.isFinite(r) &&
            cdzSaveAuto({
              enabled: !!t.enabled,
              delay_min: n === `delay_min` ? r : (t.delay_min ?? 0),
              accuracy: n === `accuracy` ? r : (t.accuracy ?? 90),
              duration_min: n === `duration_min` ? r : (t.duration_min ?? 0),
            });
        });
      }),
    W()
      ?.querySelectorAll(`[data-open]`)
      .forEach((e) => {
        e.addEventListener(`click`, () => {
          (An = e.dataset.open || null), q();
        });
      }),
    W()
      ?.querySelector(`[data-close]`)
      ?.addEventListener(`click`, () => {
        (An = null), q();
      }),
    W()
      ?.querySelectorAll(`[data-solve]`)
      .forEach((e) => {
        e.addEventListener(`click`, () => {
          let t = M.find((t) => t.id === e.dataset.solve);
          t && ze(t.text) && Be(t).length && ((Mn = t), q());
        });
      }),
    W()
      ?.querySelectorAll(`[data-topic]`)
      .forEach((e) => {
        e.addEventListener(`click`, () => {});
      });
  let e = W()?.querySelector(`#ai-form`),
    t = e?.querySelector(`#ai-text`),
    n = () => {
      t && ((t.style.height = `auto`), (t.style.height = `${Math.min(t.scrollHeight, 122)}px`));
    };
  if (
    (n(),
    t?.addEventListener(`input`, () => {
      (In = t.value), n(), document.querySelector(`#mascot`)?.classList.toggle(`is-type`, In.length > 0);
    }),
    t?.addEventListener(`keydown`, (t) => {
      t.key === `Enter` && !t.shiftKey && (t.preventDefault(), e?.requestSubmit());
    }),
    t?.addEventListener(`focus`, () => J()),
    t?.addEventListener(`blur`, () => window.setTimeout(J, 60)),
    e?.querySelector(`#ai-file`)?.addEventListener(`change`, (e) => {
      let t = [...(e.currentTarget.files ?? [])];
      t.length &&
        (R.forEach((e) => URL.revokeObjectURL(e)),
        (F = { ...F, blobs: t }),
        (R = t.map((e) => URL.createObjectURL(e))),
        q());
    }),
    W()
      ?.querySelectorAll(`[data-shot]`)
      .forEach((e) => {
        e.addEventListener(`click`, () => {
          let t = Number(e.dataset.shot),
            n = R[t];
          n && URL.revokeObjectURL(n),
            (R = R.filter((e, n) => n !== t)),
            (F = { ...F, blobs: F.blobs.filter((e, n) => n !== t) }),
            q();
        });
      }),
    e?.querySelectorAll(`[data-mode]`).forEach((e) => {
      e.addEventListener(`click`, () => {
        e.dataset.mode === `reason` && (Pn = !Pn), e.dataset.mode === `search` && (Fn = !Fn), q();
      });
    }),
    e?.addEventListener(`submit`, (e) => {
      e.preventDefault();
      let n = t?.value.trim() || ``;
      if (!n && F.files.length === 0) return;
      let r = [...F.blobs],
        i = [...R];
      L.push({ role: `user`, text: n, images: i }),
        (In = ``),
        (R = []),
        (F = { text: ``, files: [], blobs: [] }),
        q(),
        Nn ||
          (requestAnimationFrame(() => document.querySelector(`.ai-empty`)?.classList.add(`is-out`)),
          window.setTimeout(() => {
            (Nn = !0), q();
          }, 380)),
        (async () => {
          let e = await Promise.all(r.map((e) => sr(e))),
            t = await Bt(n, e, ``, Pn, Fn, !0);
          !t.ok || t.offline
            ? (L.push({ role: `ai`, text: ``, typing: !0 }),
              q(),
              await new Promise((e) => window.setTimeout(e, 1e3)),
              (L = L.filter((e) => !e.typing)),
              L.push({
                role: `ai`,
                text: `Сейчас не могу ответить: нейросеть ещё подключается. Попробуй чуть позже 🙌`,
              }))
            : L.push({ role: `ai`, text: t.answer || ``, recognized: t.recognized }),
            q();
        })();
    }),
    W()
      ?.querySelector(`[data-web-logout]`)
      ?.addEventListener(`click`, () => {
        We(), location.reload();
      }),
    W()
      ?.querySelector(`[data-mesh]`)
      ?.addEventListener(`click`, () => Ae(`connect`)),
    W()
      ?.querySelector(`[data-accounts]`)
      ?.addEventListener(`click`, () => Ae(`accounts`)),
    W()
      ?.querySelectorAll(`[data-acc]`)
      .forEach((e) => {
        e.addEventListener(`click`, () => {
          let t = e.dataset.acc;
          t &&
            Nt(t).then(async (e) => {
              if (!e) return;
              let [t, n, r] = await Promise.all([Pt(), wt(), Tt()]);
              t && (I = t), n.demo || ((N = n.items), (jn = !1), (cdzLoadSt = `ready`)), r.demo || (M = r.items), q();
            });
        });
      }),
    W()
      ?.querySelector(`#mesh-form`)
      ?.addEventListener(`submit`, (e) => {
        e.preventDefault(),
          Et(String(new FormData(e.currentTarget).get(`token`) || ``)).then((e) => {
            e.ok ? e.detail : e.detail === `no-api` ? i(`mesh.needApi`) : e.detail, q();
          });
      }),
    W()
      ?.querySelectorAll(`[data-lang]`)
      .forEach((e) => {
        e.addEventListener(`click`, () => {
          let t = e.dataset.lang === `en` ? `en` : `ru`;
          (P = { ...P, lang: t }), xvSaveLang(t), wr();
        });
      }),
    cdzBindJobToggles(),
    cdzBindRows(),
    cdzBindListMore(),
    W()
      ?.querySelector(`[data-admin-users]`)
      ?.addEventListener(`click`, () => {
        (z = `users`), mr();
      }),
    W()
      ?.querySelector(`[data-admin-back]`)
      ?.addEventListener(`click`, () => {
        (z = z === `period` ? `tier` : z === `tier` ? `user` : z === `user` ? `users` : `home`), (V = ``), q();
      }),
    W()
      ?.querySelector(`#admin-search`)
      ?.addEventListener(`submit`, (e) => {
        e.preventDefault(), (Bn = String(new FormData(e.currentTarget).get(`q`) || ``)), mr();
      }),
    W()
      ?.querySelectorAll(`[data-admin-open]`)
      .forEach((e) => {
        e.addEventListener(`click`, () => {
          kt(Number(e.dataset.adminOpen)).then((e) => {
            (B = e), (z = `user`), (V = e ? `` : `Пользователь не найден`), q();
          });
        });
      }),
    W()
      ?.querySelector(`[data-admin-ban]`)
      ?.addEventListener(`click`, () => {
        if (!B) return;
        let e = B.id,
          t = B.banned;
        At(e, t).then(async (t) => {
          (V = t ? `` : `Не получилось изменить блокировку`), (B = (await kt(e)) || B), q();
        });
      }),
    W()
      ?.querySelector(`[data-admin-grant]`)
      ?.addEventListener(`click`, () => {
        (z = `tier`), (V = ``), q();
      }),
    W()
      ?.querySelectorAll(`[data-admin-tier]`)
      .forEach((e) => {
        e.addEventListener(`click`, () => {
          (Hn = e.dataset.adminTier || ``), (z = `period`), q();
        });
      }),
    W()
      ?.querySelectorAll(`[data-admin-months]`)
      .forEach((e) => {
        e.addEventListener(`click`, () => {
          if (!B || !Hn) return;
          let t = Number(e.dataset.adminMonths),
            n = B.id;
          jt(n, Hn, t, !1).then(async (e) => {
            (V = e ? `Подписка выдана` : `Не получилось выдать подписку`), (B = (await kt(n)) || B), (z = `user`), q();
          });
        });
      }),
    W()
      ?.querySelector(`[data-admin-forever]`)
      ?.addEventListener(`click`, () => {
        if (!B || !Hn) return;
        let e = B.id;
        jt(e, Hn, null, !0).then(async (t) => {
          (V = t ? `Подписка выдана` : `Не получилось выдать подписку`), (B = (await kt(e)) || B), (z = `user`), q();
        });
      }),
    W()
      ?.querySelector(`[data-admin-clear]`)
      ?.addEventListener(`click`, () => {
        if (!B) return;
        let e = B.id;
        Mt(e).then(async (t) => {
          (V = t ? `Подписка снята` : `Не получилось забрать подписку`), (B = (await kt(e)) || B), q();
        });
      }),
    W()
      ?.querySelector(`[data-theme-cycle]`)
      ?.addEventListener(`click`, () => {
        (P = { ...P, theme: P.theme === `dark` ? `light` : `dark` }), wr();
      }),
    W()
      ?.querySelector(`[data-color-open]`)
      ?.addEventListener(`click`, () => {
        (Rn = !Rn),
          Rn || ((xvPal = !1), (xvPick = !1)),
          q(),
          Rn &&
            requestAnimationFrame(() =>
              W()?.querySelector(`.swatches`)?.scrollIntoView({ block: `center`, inline: `nearest` }),
            );
      }),
    W()
      ?.querySelectorAll(`.swatch[data-color]`)
      .forEach((e) => {
        e.addEventListener(`click`, (t) => {
          t.preventDefault(), t.stopPropagation();
          let n = e.dataset.color;
          n && ((P = { ...P, accent: n, shimmer: !0 }), (xvPal = !1), (xvPick = !1), wr());
        });
      }),
    W()
      ?.querySelector(`[data-color-custom]`)
      ?.addEventListener(`click`, (e) => {
        e.preventDefault(), e.stopPropagation();
        if (xvPal) {
          (xvPal = !1), (xvPick = !1), q();
          return;
        }
        let t = xvHsv(P.accent);
        (xvHue = t.h),
          (xvSat = t.s),
          (xvVal = t.v),
          (xvPal = !0),
          q(),
          requestAnimationFrame(() =>
            W()?.querySelector(`[data-color-palette]`)?.scrollIntoView({ block: `nearest`, inline: `nearest` }),
          );
      }),
    xvBindPad(W()?.querySelector(`[data-cp-sv]`), (e, t) => {
      (xvSat = e), (xvVal = 1 - t), xvPaintPal();
    }),
    xvBindPad(W()?.querySelector(`[data-cp-hue]`), (e) => {
      (xvHue = e * 360), xvPaintPal();
    }),
    W()
      ?.querySelector(`[data-cp-done]`)
      ?.addEventListener(`click`, () => {
        (xvPal = !1), (xvPick = !1), wr();
      }),
    W()
      ?.querySelector(`[data-static]`)
      ?.addEventListener(`change`, (e) => {
        (P = { ...P, shimmer: !e.currentTarget.checked }), wr();
      }),
    W()
      ?.querySelector(`[data-notify]`)
      ?.addEventListener(`change`, (e) => {
        (P = { ...P, notify: e.currentTarget.checked }), wr();
      }),
    cdzBindRows(),
    W()
      ?.querySelector(`[data-cdz-solve]`)
      ?.addEventListener(`click`, () => {
        if (!K || K.phase === `run`) return;
        if (!er()) {
          tr();
          return;
        }
        (K = {
          ...K,
          phase: `opts`,
          accuracy: K.accuracy ?? 90,
          duration_min: K.duration_min ?? 5,
          submit: K.submit !== !1,
          view: null,
          resultMsg: ``,
        }),
          q();
      }),
    W()
      ?.querySelector(`[data-cdz-result]`)
      ?.addEventListener(`click`, () => {
        if (!K || K.phase === `run` || K.phase === `result-load`) return;
        cdzLoadResult();
      }),
    W()
      ?.querySelector(`[data-cdz-result-back]`)
      ?.addEventListener(`click`, () => {
        cdzStopSolve(), (K = null), q();
      }),
    W()
      ?.querySelectorAll(`[data-cdz-q]`)
      .forEach((e) => {
        let t = () => {
          if (!K || K.phase !== `result`) return;
          let t = String(e.dataset.cdzQ || ``),
            n = { ...(K.qOpen || {}) };
          n[t] ? delete n[t] : (n[t] = !0), (K = { ...K, qOpen: n }), q();
        };
        e.addEventListener(`click`, t),
          e.addEventListener(`keydown`, (e) => {
            (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), t());
          });
      }),
    W()
      ?.querySelectorAll(`[data-cdz-acc]`)
      .forEach((e) => {
        e.addEventListener(`click`, () => {
          if (!K || K.phase !== `opts`) return;
          let t = Number(e.dataset.cdzAcc);
          Number.isFinite(t) && ((K = { ...K, accuracy: t }), q());
        });
      }),
    W()
      ?.querySelectorAll(`[data-cdz-dur]`)
      .forEach((e) => {
        e.addEventListener(`click`, () => {
          if (!K || K.phase !== `opts`) return;
          let t = Number(e.dataset.cdzDur);
          Number.isFinite(t) && ((K = { ...K, duration_min: t }), q());
        });
      }),
    W()
      ?.querySelectorAll(`[data-cdz-submit]`)
      .forEach((e) => {
        e.addEventListener(`click`, () => {
          if (!K || K.phase !== `opts`) return;
          (K = { ...K, submit: e.dataset.cdzSubmit === `1` }), q();
        });
      }),
    W()
      ?.querySelector(`[data-cdz-start]`)
      ?.addEventListener(`click`, () => cdzStartSolve()),
    W()
      ?.querySelector(`[data-cdz-back]`)
      ?.addEventListener(`click`, () => {
        if (!K) return;
        cdzStopSolve(), (K = { ...K, phase: `idle`, progress: ``, error: ``, result: null }), q();
      }),
    W()
      ?.querySelector(`[data-cdz-retry]`)
      ?.addEventListener(`click`, () => {
        if (!K) return;
        if (!er()) {
          tr();
          return;
        }
        (K = { ...K, phase: `opts`, progress: ``, error: ``, result: null, auth: !1, mesh: !1 }), q();
      }),
    W()
      ?.querySelector(`[data-cdz-reopen]`)
      ?.addEventListener(`click`, () => Ae()),
    W()
      ?.querySelector(`[data-cdz-mesh]`)
      ?.addEventListener(`click`, () => Ae(`connect`)),
    W()
      ?.querySelector(`[data-solve-close]`)
      ?.addEventListener(`click`, () => {
        cdzStopSolve(), (K = null), q();
      }),
    W()
      ?.querySelector(`[data-sub]`)
      ?.addEventListener(`click`, () => {
        window.dispatchEvent(new CustomEvent(`xvigay-showcase`));
      }),
    W()
      ?.querySelector(`[data-subscribe]`)
      ?.addEventListener(`click`, () => {
        window.dispatchEvent(new CustomEvent(`xvigay-showcase`));
      }),
    W()
      ?.querySelector('[data-invite]')
      ?.addEventListener('click', () => {
        (zn = !zn), q();
        if (zn) xvRefreshInvite();
      }),
    W()
      ?.querySelector('[data-invite-send]')
      ?.addEventListener('click', () => xvSendInvite()),
    W()
      ?.querySelector(`[data-invite-copy]`)
      ?.addEventListener(`click`, () => {
        let e = I?.referral?.link;
        e && Cr(e).then(() => Sr(i(`set.inviteCopied`)));
      }),
    I?.is_admin && j === `cdz`)
  ) {
    let e = W();
    e && vn(e, () => q());
  }
}
var xvInviteBusy = !1,
  xvInviteCleanup = null;

function xvInviteTelegram() {
  try {
    let tg = je();
    if (tg && tg.initData && tg.platform !== 'unknown' &&
        typeof tg.shareMessage === 'function' &&
        typeof tg.isVersionAtLeast === 'function' && tg.isVersionAtLeast('8.0'))
      return tg;
  } catch {}
  return null;
}

async function xvInviteRequest(path, method) {
  let base = await it(4e3);
  if (!base) throw Error('no-api');
  let r = await Xe(base + path, { method, headers: g(method === 'POST') }, 12e3);
  if (!r.ok) throw Error(String(r.status));
  return await r.json();
}

function xvSetInviteText(text) {
  if (typeof text !== 'string' || !text || !I?.referral) return;
  I.referral = { ...I.referral, text };
  document.querySelectorAll('.invite-text').forEach((el) => {
    if (I.referral.link) el.textContent = text + ' ' + I.referral.link;
  });
}

async function xvRefreshInvite() {
  try {
    let data = await xvInviteRequest('/api/referral/invite', 'GET');
    xvSetInviteText(data?.text);
  } catch {}
}

async function xvSendInvite() {
  let link = I?.referral?.link;
  if (!link || xvInviteBusy) return;
  let fallback = () => {
    let text = I?.referral?.text || i('set.inviteFallback');
    ke('https://t.me/share/url?url=' + encodeURIComponent(link) + '&text=' + encodeURIComponent(text));
  };
  let tg = xvInviteTelegram();
  if (!tg) {
    fallback();
    return;
  }
  xvInviteBusy = !0;
  let prepared;
  try {
    prepared = await xvInviteRequest('/api/referral/prepare-share', 'POST');
    if (!prepared?.id) throw Error('no-prepared-message');
    xvSetInviteText(prepared.text);
  } catch {
    xvInviteBusy = !1;
    fallback();
    return;
  }
  let finished = !1;
  let cleanup = () => {
    finished = !0;
    try {
      tg.offEvent?.('shareMessageFailed', failed);
      tg.offEvent?.('shareMessageSent', sent);
    } catch {}
  };
  let sent = () => cleanup();
  let failed = (event) => {
    if (finished) return;
    cleanup();
    if (event?.error && event.error !== 'USER_DECLINED') fallback();
  };
  try { xvInviteCleanup?.(); } catch {}
  xvInviteCleanup = cleanup;
  try {
    tg.onEvent?.('shareMessageFailed', failed);
    tg.onEvent?.('shareMessageSent', sent);
    tg.shareMessage(prepared.id);
  } catch {
    cleanup();
    fallback();
  } finally {
    xvInviteBusy = !1;
  }
}

function Sr(e) {
  let t = document.querySelector(`#toast`);
  t && ((t.textContent = e), t.classList.add(`is-on`), window.setTimeout(() => t.classList.remove(`is-on`), 2200));
}
async function Cr(e) {
  try {
    await navigator.clipboard.writeText(e);
    return;
  } catch {}
  let t = document.createElement(`textarea`);
  (t.value = e), document.body.appendChild(t), t.select(), document.execCommand(`copy`), t.remove();
}
function wr() {
  oe(P),
    ce(P),
    Er(),
    q(),
    window.dispatchEvent(new CustomEvent(`xvigay-lang`)),
    Rn &&
      requestAnimationFrame(() =>
        W()?.querySelector(`.swatches`)?.scrollIntoView({ block: `center`, inline: `nearest` }),
      );
}
var Tr = {
  cdz: `<svg viewBox="0 0 24 24"><path d="M6 4h9l3 3v13H6z"/><path d="M15 4v3h3M8 12h8M8 16h5"/></svg>`,
  hw: `<svg viewBox="0 0 24 24"><path d="M5 5h14v14H5z"/><path d="M8 9h8M8 13h8M8 17h4"/></svg>`,
  ai: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M9 12h.01M15 12h.01"/></svg>`,
  raffle: `<svg viewBox="0 0 24 24"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  set: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>`,
};
function Er() {
  let e = document.querySelector(`#tabbar`);
  if (
    !e ||
    ((e.innerHTML = `<div class="tab-pill" id="tab-pill"></div>${U.map((e) => `<button type="button" data-tab="${e}" class="${e === j ? `is-on` : ``}">${Tr[e]}<span>${i(`tab.${e}`)}</span></button>`).join(``)}`),
    e.dataset.bound === `1`)
  )
    return;
  e.dataset.bound = `1`;
  let t = !1,
    n = U.indexOf(j),
    r = 0,
    a = 0;
  e.addEventListener(`pointerdown`, (i) => {
    i.button === 0 &&
      (Fe(),
      (r = i.clientX),
      (t = !1),
      (n = U.indexOf(j)),
      window.clearTimeout(a),
      (a = window.setTimeout(() => {
        (t = !0), e.classList.add(`is-drag`);
      }, 140)));
  }),
    e.addEventListener(`pointermove`, (i) => {
      if ((Math.abs(i.clientX - r) > 10 && ((t = !0), window.clearTimeout(a), e.classList.add(`is-drag`)), !t)) return;
      let o = e.getBoundingClientRect(),
        s = Math.min(1, Math.max(0, (i.clientX - o.left) / o.width)),
        c = Math.min(U.length - 1, Math.floor(s * U.length)),
        l = document.querySelector(`#tab-pill`);
      if (l) {
        let e = Math.min(U.length - 1, Math.max(0, s * U.length - 0.5));
        (l.style.transition = `none`), (l.style.transform = `translate3d(${e * 100}%, 0, 0)`);
      }
      c !== n && ((n = c), Pe());
    });
  let o = (r) => {
    if ((window.clearTimeout(a), e.classList.remove(`is-drag`), t)) Qn(U[n] ?? `cdz`);
    else {
      let e = r.target.closest(`button`);
      e?.dataset.tab && Qn(e.dataset.tab);
    }
    t = !1;
  };
  e.addEventListener(`pointerup`, o), e.addEventListener(`pointercancel`, o);
}
function Dr() {
  if (Wn) return;
  let e = document.querySelector(`#app-body`);
  if (!e) return;
  Wn = !0;
  let t = 0,
    n = 0,
    r = ``,
    i = !1;
  e.addEventListener(
    `pointerdown`,
    (e) => {
      e.target.closest(`input, textarea, button, a, .composer, .topic-layer, .set-row, .swatches, .color-palette, .cdz-filters, .cdz-job-qs`) ||
        ((t = e.clientX), (n = e.clientY), (r = ``), (i = !0));
    },
    { passive: !0 },
  ),
    e.addEventListener(
      `pointermove`,
      (e) => {
        if (!i) return;
        let a = e.clientX - t,
          o = e.clientY - n;
        if (!r) {
          if (Math.abs(a) < 12 && Math.abs(o) < 12) return;
          r = Math.abs(a) > Math.abs(o) * 1.35 ? `x` : `y`;
        }
        if (r !== `x`) return;
        if (Math.abs(o) > Math.abs(a)) {
          r = `y`;
          return;
        }
        e.cancelable && e.preventDefault();
        let s = document.querySelector(`#pages`),
          c = U.indexOf(j);
        s && (s.classList.add(`is-drag`), (s.style.transform = `translate3d(calc(${-c * Jn()}% + ${a}px), 0, 0)`));
      },
      { passive: !1 },
    );
  let a = (e) => {
    if (!i) return;
    let n = e.clientX - t;
    if (((i = !1), r === `x` && Math.abs(n) > 64)) {
      let e = U.indexOf(j) + (n < 0 ? 1 : -1);
      if (e >= 0 && e < U.length) {
        Pe(), Qn(U[e] ?? j), (r = ``);
        return;
      }
    }
    (r = ``), yr(!0);
  };
  e.addEventListener(`pointerup`, a), e.addEventListener(`pointercancel`, a);
}
function Or() {
  let e = document.activeElement,
    t = e instanceof HTMLTextAreaElement || (e instanceof HTMLInputElement && e.closest(`.composer`)),
    n = window.visualViewport,
    r = n ? window.innerHeight - n.height > 80 : !1,
    i = window.Telegram?.WebApp,
    a = !!(i?.viewportHeight && i.viewportStableHeight && i.viewportStableHeight - i.viewportHeight > 80);
  return !!t || r || a;
}
function J() {
  let e = Or(),
    t = window.visualViewport;
  e && t
    ? (document.documentElement.style.setProperty(`--app-top`, `${t.offsetTop}px`),
      document.documentElement.style.setProperty(`--app-h`, `${t.height}px`))
    : (document.documentElement.style.removeProperty(`--app-top`),
      document.documentElement.style.removeProperty(`--app-h`)),
    e !== Ln &&
      ((Ln = e),
      e
        ? (document.body.classList.add(`kb`),
          window.setTimeout(() => {
            Ln && document.body.classList.add(`kb-gone`);
          }, 280))
        : (document.body.classList.remove(`kb-gone`),
          requestAnimationFrame(() => document.body.classList.remove(`kb`))));
}
function kr() {
  window.visualViewport?.addEventListener(`resize`, J),
    window.visualViewport?.addEventListener(`scroll`, J),
    window.Telegram?.WebApp?.onEvent?.(`viewportChanged`, J),
    document.addEventListener(`focusin`, J),
    document.addEventListener(`focusout`, () => window.setTimeout(J, 80));
}
function Ar(e) {
  let t = new URLSearchParams(location.search);
  [`all`, `today`, `important`, `progress`, `past`, `auto`].includes(t.get(`filter`) || ``) &&
    (kn = t.get(`filter`)),
    t.get(`sample`);
  let n = t.get(`tab`);
  n && Ut(n) && (j = n),
    (t.get(`theme`) === `light` || t.get(`theme`) === `dark`) &&
      ((P = { ...P, theme: t.get(`theme`) === `light` ? `light` : `dark` }), ce(P)),
    t.get(`subject`) && (An = t.get(`subject`));
  let r = ut(),
    i = dt();
  (N = r ?? []),
    (M = i ?? Le()),
    (I = xvBoost(e && e.user_id ? e : Ct() || xvOfflineProfile())),
    (jn = r === null && i === null),
    (cdzLoadSt = r ? `ready` : `idle`);
  let a = 0,
    xvOff = !1,
    xvBusy = !1,
    xvTries = 0,
    xvTimer = 0;
  function xvBanner() {
    document.getElementById(`xv-offline`)?.remove();
  }
  function xvSchedule() {
    window.clearTimeout(xvTimer),
      xvOff &&
        (xvTimer = window.setTimeout(
          () => {
            xvBusy || l();
          },
          Math.min(3e4, 6e3 + xvTries * 3e3),
        ));
  }
  function xvSet(e) {
    (xvOff = e), xvBanner(e), xvSchedule();
  }
  let o = async () => {
      if (xvBusy) return;
      (xvBusy = !0), xvBanner(xvOff);
      let e = ++a,
        t = null;
      try {
        t = await Pt();
      } catch {}
      xvBusy = !1;
      if (e !== a) return;
      t?.user_id > 0 ? ((I = xvBoost(t)), dr(), (xvTries = 0), xvSet(!1)) : ((xvTries += 1), xvSet(!0)),
        xvWhenIdle(() => {
          Kn(), Er(), q();
        });
    },
    c = 0,
    l = () => {
      window.clearTimeout(c),
        (c = window.setTimeout(() => {
          o();
        }, 60));
    };
  l(),
    window.addEventListener(`xvigay-paid`, l),
    window.addEventListener(`xvigay-telegram`, l),
    window.addEventListener(`focus`, l),
    document.addEventListener(`visibilitychange`, () => {
      document.visibilityState === `visible` && ((xvTries = 0), l(), cdzLoadJobs(!0), cdzLoadSt !== `ready` && cdzLoadSt !== `loading` && cdzLoadList(!0));
    }),
    window.addEventListener(`online`, () => {
      (Je = ``), (xvTries = 0), l(), cdzLoadSt !== `ready` && cdzLoadSt !== `loading` && cdzLoadList(!0);
    }),
    s(() => {
      Er(), q();
    }),
    et(() => {
      j === `set` && q();
    }),
    Kn(),
    Er(),
    window.addEventListener(`xvigay-settings`, (e) => {
      let t = e.detail;
      t?.accent && ((P = { ...P, ...t }), ce(P), q());
    }),
    q(),
    Dr(),
    kr(),
    xvBindScrollGuard(),
    cdzLoadJobs(),
    cdzLoadList(),
    rfLoad(),
    rfStartPulse(),
    Tt().then((t) => {
      t.demo ||
        xvWhenIdle(() => {
          (M = t.items), q();
        });
    });
}
function jr(e) {
  return e.replace(
    /[&<>"']/g,
    (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;`, "'": `&#39;` })[e] ?? e,
  );
}
function Mr(e) {
  return e.trim().replace(/^@/, ``);
}
function Nr() {
  document.getElementById(`web-login`)?.remove();
}
function Pr(e) {
  Nr();
  let t = document.createElement(`div`);
  (t.id = `web-login`), (t.className = `web-login`), document.body.appendChild(t);
  let n = `name`,
    r = ``,
    i = ``,
    a = !1,
    o = () => {
      let e =
        n === `name`
          ? `<label>Telegram @username
            <input name="username" value="${jr(r)}" placeholder="@username" autocomplete="username" />
          </label>
          <button class="btn btn-primary" type="submit" ${a ? `disabled` : ``}><span class="sheen"></span><span class="btn-label">Получить код в Telegram</span></button>`
          : `<p class="web-login-sent">Код отправлен в бот @Xvigay в Telegram</p>
          <label>Код из бота
            <input name="code" inputmode="numeric" maxlength="6" placeholder="000000" autocomplete="one-time-code" />
          </label>
          <button class="btn btn-primary" type="submit" ${a ? `disabled` : ``}><span class="sheen"></span><span class="btn-label">Войти</span></button>
          <div class="web-login-links">
            <button type="button" data-login-back>Изменить ник</button>
            <button type="button" data-login-again ${a ? `disabled` : ``}>Отправить код снова</button>
          </div>`;
      (t.innerHTML = `<div class="web-login-card">
        <p class="web-login-kicker">Xvigay</p>
        <h1>Вход</h1>
        <p class="muted">Откройте сайт и подтвердите вход кодом из бота.</p>
        <form id="web-login-form">${e}</form>
        <p class="web-login-note">${jr(i)}</p>
      </div>
      <section class="web-login-info">
        <h2>Что такое Xvigay</h2>
        <p>Помощник по дневнику МЭШ: оценки, расписание, домашние задания и тренажёр ЦДЗ.</p>
        <h2>Тарифы</h2>
        <p data-xv-login-promo ${xvPromo() ? "" : "hidden"}>🔥 Скидка 60% до 14 февраля</p>
        <article><b data-xv-price-tier="light">Лайт — ${xvPriceHtml(bn[0], 1)} в месяц</b><p>Решение ЦДЗ, домашнее задание на завтра и один аккаунт МЭШ.</p></article>
        <article><b data-xv-price-tier="pro">Про — ${xvPriceHtml(bn[1], 1)} в месяц</b><p>Всё из тарифа Лайт, до 3 аккаунтов МЭШ, автоматическое решение ЦДЗ и Нейронка — помощник по учёбе.</p></article>
        <details><summary>Оферта</summary><p>Оплачивая подписку, вы получаете доступ к функциям выбранного тарифа на оплаченный срок. Цифровая услуга оказывается в боте и на этом сайте. Если доступ не открылся после оплаты, напишите в поддержку — разберём платёж и вернём средства, если услуга не была оказана.</p></details>
        <details><summary>Политика конфиденциальности</summary><p>Мы храним Telegram id, имя, ник, сведения о подписке и токен дневника МЭШ, который вы сами подключаете. Эти данные нужны, чтобы показать задания и подписку. Мы не продаём их третьим лицам. Чтобы удалить данные, напишите в поддержку.</p></details>
        <p class="web-login-support">Поддержка: <a href="https://t.me/Xvigay">@Xvigay</a> в Telegram</p>
      </section>`),
        t.querySelector(`#web-login-form`)?.addEventListener(`submit`, (e) => {
          e.preventDefault();
          let t = e.currentTarget;
          if (n === `name`) {
            if (((r = Mr(String(new FormData(t).get(`username`) || ``))), !r)) {
              (i = `Укажите @username`), o();
              return;
            }
            s();
            return;
          }
          let a = String(new FormData(t).get(`code`) || ``).trim();
          c(a);
        }),
        t.querySelector(`[data-login-back]`)?.addEventListener(`click`, () => {
          (n = `name`), (i = ``), o();
        }),
        t.querySelector(`[data-login-again]`)?.addEventListener(`click`, () => {
          s();
        });
    },
    s = async () => {
      (a = !0), (i = `Отправляю код…`), o();
      let e = await Lt(r);
      (a = !1), e.ok ? ((n = `code`), (i = ``), o()) : ((i = e.detail), o());
    },
    c = async (t) => {
      if (!/^\d{6}$/.test(t)) {
        (i = `Введите 6 цифр кода`), o();
        return;
      }
      (a = !0), (i = `Проверяю код…`), o();
      let n = await Rt(r, t);
      if (!n.ok) {
        (a = !1), (i = n.detail), o();
        return;
      }
      Ue(n.token);
      let s = await Pt();
      (a = !1), s?.user_id ? (Nr(), e(s)) : ((i = `Код принят, но профиль не загрузился. Попробуйте ещё раз.`), o());
    };
  o();
}
var Fr = Ht(),
  Y = 0,
  Ir = 0;
function Lr(e) {
  return `${String(e + 1).padStart(2, `0`)} / ${String(Fr.length).padStart(2, `0`)}`;
}
function Rr() {
  Fr.forEach((e) => {
    let t = document.querySelector(`#slide-${e} .slide-title`),
      n = document.querySelector(`#slide-${e} .slide-text`);
    t && (t.textContent = i(`slide.${e}.title`)), n && (n.textContent = i(`slide.${e}.text`));
  });
  let e = document.querySelector(`#pager-label`);
  e && (e.textContent = Lr(Y));
}
function zr(e) {
  Y = (e + Fr.length) % Fr.length;
  let t = document.querySelector(`#carousel-track`);
  t && (t.style.transform = `translate3d(${-Y * 100}%, 0, 0)`),
    document.querySelectorAll(`#carousel-dots .dot`).forEach((e, t) => {
      e.classList.toggle(`is-on`, t === Y);
    });
  let n = document.querySelector(`#pager-label`);
  n && (n.textContent = Lr(Y));
}
function Br() {
  window.clearInterval(Ir), (Ir = window.setInterval(() => zr(Y + 1), 4800));
}
function Vr() {
  let e = document.querySelector(`#carousel`);
  if (!e) return;
  document.querySelectorAll(`#carousel-track .slide`).forEach((e) => {
    let t = e.id.replace(`slide-`, ``);
    Fr.includes(t) || e.remove();
  });
  let t = document.querySelector(`#carousel-dots`);
  t &&
    t.replaceChildren(
      ...Fr.map((e, t) => {
        let n = document.createElement(`span`);
        return (n.className = t === 0 ? `dot is-on` : `dot`), n;
      }),
    );
  let n = 0;
  e.addEventListener(`pointerdown`, (e) => {
    (n = e.clientX), window.clearInterval(Ir);
  }),
    e.addEventListener(`pointerup`, (e) => {
      let t = e.clientX - n;
      t > 36 ? zr(Y - 1) : t < -36 && zr(Y + 1), Br();
    }),
    s(Rr),
    Rr(),
    zr(0),
    Br();
}
var X = `tier`,
  Z = null,
  Q = null,
  Hr = !1;
function Ur() {
  let e = `Пока недоступно — в разработке`,
    t = window.Telegram?.WebApp;
  if (t?.showAlert)
    try {
      t.showAlert(e);
      return;
    } catch {}
  window.alert(e);
}
function Wr(e, t) {
  yn(e) ? Ae(`pay_${e}_${t}`) : Ur();
}
function Gr() {
  Ae(`trial`);
}
function Kr() {
  return bn.find((e) => e.id === Z) ?? null;
}
function qr() {
  return `<span class="radio" aria-hidden="true"></span>`;
}
function Jr() {
  let e = document.querySelector(`#tier-tiles`);
  !e ||
    e.childElementCount > 0 ||
    bn.forEach((t) => {
      let n = document.createElement(`button`);
      (n.type = `button`), (n.className = `tile`), (n.dataset.tier = t.id);
      let r = yn(t.id);
      r || n.classList.add(`is-soon`),
        (n.innerHTML = `<span class="tile-name"></span>${r ? `` : `<span class="soon">В разработке</span>`}${qr()}`);
      let a = n.querySelector(`.tile-name`);
      a && (a.textContent = r ? i(`tier.${t.id}`) : `${i(`tier.${t.id}`)} (в разработке)`),
        n.addEventListener(`click`, () => {
          yn(t.id) ? (Z !== t.id && (Q = null), (Z = t.id), Pe(), $()) : Ur();
        }),
        e.appendChild(n);
    });
}
function Yr() {
  let e = document.querySelector(`#period-grid`),
    t = Kr();
  e &&
    t &&
    (e.replaceChildren(),
    xn.forEach((n) => {
      let r = document.createElement(`button`);
      (r.type = `button`), (r.className = `tile period`), (r.dataset.months = String(n.months));
      let a = Dn(t, n.months),
        o = On(t, n.months),
        s = n.months > 1;
      r.innerHTML = `${qr()}<span class="period-name"></span><span class="period-note"></span><span class="amount"></span><span class="meta"></span>`;
      let c = r.querySelector(`.period-name`),
        l = r.querySelector(`.period-note`),
        u = r.querySelector(`.amount`),
        d = r.querySelector(`.meta`);
      c && (c.textContent = i(`period.${n.months}`)), l && (l.textContent = n.months === 12 ? i(`period.note.12`) : ``);
      let f = xvStars(t, n.months);
      let xvOldStars = xvApiPrice(t, n.months, "old_stars") ?? En(t.stars, n.months);
      if (u) {
        if (xvPromo()) {
          let old = xvApiPrice(t, n.months, "old_rub") ?? xvRegularRub(t, n.months);
          u.innerHTML = '<s style="opacity:.6;font-size:.65em;margin-right:6px;font-weight:400">' + old + "₽</s>" + a + "₽";
        } else u.textContent = a + "₽";
      }
      if (d) {
        if (s && !xvPromo()) {
          let e = document.createElement("span");
          (e.className = "strike"), (e.textContent = o + "₽"), d.append(e);
        }
        let e = document.createElement("span");
        (e.className = "star-price");
        if (xvPromo()) {
          let oldStars = xvOldStars;
          e.innerHTML = '<s style="opacity:.6;margin-right:4px">' + oldStars + "⭐</s>" + f + "⭐";
        } else e.textContent = f + "⭐";
        let t = document.createElement(`span`);
        (t.className = `badge cheaper`), (t.textContent = i(`pay.cheaper`)), d.append(e, t);
      }
      r.addEventListener(`click`, () => {
        (Q = n.months), Pe(), $();
      }),
        e.appendChild(r);
    }));
}
function Xr() {
  let e = document.querySelector(`#desc-empty`),
    t = document.querySelector(`#desc-body`),
    n = document.querySelector(`#tier-name`),
    r = document.querySelector(`#tier-features`),
    o = Kr();
  e &&
    t &&
    n &&
    r &&
    (o
      ? ((e.hidden = !0),
        (t.hidden = !1),
        (n.textContent = i(`tier.${o.id}`)),
        r.replaceChildren(),
        a(o.id).forEach((e) => {
          let t = document.createElement(`li`);
          (t.textContent = e), r.appendChild(t);
        }),
        t.classList.remove(`is-in`),
        t.offsetWidth,
        t.classList.add(`is-in`))
      : ((e.hidden = !1), (e.textContent = i(`pickTier`)), (t.hidden = !0)));
}
function $() {
  let e = Kr();
  document.querySelectorAll(`#tier-tiles .tile`).forEach((e) => {
    let t = e.dataset.tier === Z;
    e.classList.toggle(`is-active`, t), e.setAttribute(`aria-pressed`, t ? `true` : `false`);
  }),
    Xr();
  let t = document.querySelector(`#next`);
  t && (t.disabled = e === null),
    document.querySelector(`#track`)?.classList.toggle(`is-period`, X === `period`),
    document.querySelectorAll(`.step-dots .dot`).forEach((e) => {
      e.classList.toggle(`is-on`, e.dataset.step === X);
    }),
    X === `period` && Yr(),
    document.querySelectorAll(`#period-grid .tile`).forEach((e) => {
      let t = Number(e.dataset.months) === Q;
      e.classList.toggle(`is-active`, t), e.setAttribute(`aria-pressed`, t ? `true` : `false`);
    });
  let n = document.querySelector(`#pay-stars`),
    r = document.querySelector(`#pay-stars-label`),
    a = document.querySelector(`#pay-rub`),
    o = document.querySelector(`#pay-rub-label`),
    s = e && Q ? Dn(e, Q) : null,
    c = e && Q ? xvStars(e, Q) : null;
  let xvGrid = document.querySelector("#period-grid");
  if (xvGrid?.parentNode) {
    let banner = document.querySelector("#xv-promo-banner");
    if (!banner) {
      banner = document.createElement("p");
      banner.id = "xv-promo-banner";
      banner.style.cssText = "margin:0 0 12px;color:#ef4444;font-weight:700";
      xvGrid.parentNode.insertBefore(banner, xvGrid);
    }
    banner.hidden = !xvPromo();
    banner.textContent = xvPromo() ? (document.documentElement.lang === "en" ? "🔥 60% off until February 14" : "🔥 Скидка 60% до 14 февраля") : "";
  }
  n && (n.disabled = c === null),
    r && (r.textContent = c === null ? i(`pay.stars`) : `${i(`pay.stars`)} · ${c}⭐`),
    a && ((a.hidden = X !== `period`), (a.disabled = !Hr || s === null)),
    o && (o.textContent = Hr && s !== null ? `${i(`pay.rub`)} · ${s}₽` : `${i(`pay.rub`)} · ${i(`pay.soon`)}`);
  let l = document.querySelector(`#next .btn-label`);
  l && (l.textContent = i(`next`));
  let u = document.querySelector(`#back`);
  u && (u.textContent = i(`back`));
  let d = document.querySelector(`#trial span`);
  d && (d.textContent = i(`trial`));
  let f = document.querySelector(`#trial .free`);
  f && (f.textContent = i(`free`));
}
function Zr() {
  xvPricingReady = true;
  Jr();
  let e = new URLSearchParams(location.search),
    t = e.get(`tier`);
  (t === `premium` || t === `super`) && (t = `pro`), Sn(t) && yn(t) && (Z = t);
  let n = Number(e.get(`months`));
  Cn(n) && (Q = n),
    e.get(`step`) === `2` && Z && (X = `period`),
    document.querySelector(`#next`)?.addEventListener(`click`, () => {
      Z && (yn(Z) ? ((X = `period`), Pe(), $()) : Ur());
    }),
    document.querySelector(`#back`)?.addEventListener(`click`, () => {
      (X = `tier`), $();
    }),
    document.querySelector(`#pay-stars`)?.addEventListener(`click`, () => {
      let e = Kr();
      e && Q && Wr(e.id, Q);
    }),
    document.querySelector("#pay-rub")?.addEventListener("click", async () => {
      let e = Kr();
      if (!e || !Q || !Hr) return;
      let email = (window.prompt("Введите email для чека (оплата через СБП):", "") || "").trim();
      if (!email) return;
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) {
        window.alert("Укажите корректный email, например name@mail.ru");
        return;
      }
      let btn = document.querySelector("#pay-rub");
      if (btn) btn.disabled = !0;
      try {
        let base = await it(6e3);
        if (!base) throw Error("no-api");
        let resp = await v(base + "/api/pay/platega", {
          method: "POST",
          headers: g(!0),
          body: JSON.stringify({
            tier: e.id,
            months: Q,
            email,
            return_url: window.location.href,
            source: "miniapp",
          }),
        }, 2e4);
        let data = await resp.json().catch(() => ({}));
        if (!resp.ok || !data.url) throw Error(data.detail || ("HTTP " + resp.status));
        let tg = window.Telegram?.WebApp;
        if (tg?.openLink) tg.openLink(data.url);
        else window.open(data.url, "_blank", "noopener");
      } catch (err) {
        window.alert(err?.message || "Не удалось создать платёж через СБП");
      } finally {
        if (btn) btn.disabled = !Hr;
      }
    }),
    document.querySelector(`#trial`)?.addEventListener(`click`, () => {
      Gr();
    }),
    Pt().then((e) => {
      let t = document.querySelector(`#trial`),
        n = e?.subscription;
      if (!t || !n) return;
      let r = !!(n.active && n.tier && n.tier !== `trial`);
      t.hidden = !!n.trial_used || r;
    }),
    zt().then((e) => {
      (Hr = e.rub), $();
    }),
    s(() => {
      document.querySelectorAll(`#tier-tiles .tile`).forEach((e) => {
        let t = e.dataset.tier,
          n = e.querySelector(`.tile-name`);
        n && (t === `light` || t === `pro`) && (n.textContent = i(`tier.${t}`));
      }),
        $();
    }),
    $();
}
var Qr = [`#ffffff`, `#ffe4e6`, `#ffb3b8`, `#fff5f5`];
function $r() {
  let e = document.querySelector(`#rays`);
  if (!e) return;
  let t = document.createDocumentFragment();
  for (let e = 0; e < 28; e += 1) {
    let n = document.createElement(`span`);
    (n.className = e % 5 == 0 ? `ray soft` : `ray`),
      n.style.setProperty(`--angle`, `${(360 / 28) * e}deg`),
      n.style.setProperty(`--delay`, `${(e % 5) * 0.03}s`),
      n.style.setProperty(`--w`, e % 5 == 0 ? `6px` : `1px`),
      n.style.setProperty(`--len`, `${58 + (e % 4) * 6}vmax`),
      n.style.setProperty(`--c`, Qr[e % Qr.length] ?? `#fff`),
      t.appendChild(n);
  }
  e.appendChild(t);
}
function ei() {
  let e = document.querySelector(`#bg-video`),
    t = document.querySelector(`#bg`);
  if (!e || !t) return;
  let n = e.dataset.src;
  if (!n) return;
  (e.muted = !0), (e.defaultMuted = !0), (e.loop = !0), (e.playsInline = !0), (e.preload = `none`);
  let r = () => t.classList.add(`is-video`),
    i = () => t.classList.remove(`is-video`),
    a = !1,
    o = () => {
      a || ((a = !0), (e.src = n), e.play().then(r).catch(i));
    };
  e.addEventListener(`playing`, r), e.addEventListener(`error`, i);
  let s = () => {
    let e = window.requestIdleCallback;
    e ? e(o, { timeout: 1500 }) : window.setTimeout(o, 600);
  };
  requestAnimationFrame(() => requestAnimationFrame(s)), window.addEventListener(`pointerdown`, o, { once: !0 });
}
function ti(e) {
  e && document.body.classList.add(`phase-instant`),
    document.body.classList.add(`phase-main`),
    document.getElementById(`intro`)?.setAttribute(`aria-hidden`, `true`),
    document.getElementById(`main`)?.removeAttribute(`aria-hidden`);
}
function ni() {
  let e = new URLSearchParams(location.search).get(`at`),
    t = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
  if (e === `main` || (t && e !== `burst`)) {
    ti(!0);
    return;
  }
  let n = Ne();
  e === `burst`
    ? document.body.classList.add(`phase-burst`, `phase-hold`)
    : (window.setTimeout(() => {
        document.body.classList.add(`phase-burst`);
      }, 380),
      window.setTimeout(() => {
        n(), ti(!1);
      }, 900));
}
function ri() {
  document.getElementById(`main`)?.removeAttribute(`hidden`),
    document.getElementById(`view-app`)?.setAttribute(`hidden`, ``);
}
function ii() {
  document.getElementById(`main`)?.setAttribute(`hidden`, ``),
    document.getElementById(`view-app`)?.removeAttribute(`hidden`);
}
function ai(e) {
  if (!e) return !1;
  let t = typeof e == `object` && e && `name` in e ? String(e.name) : ``,
    n = typeof e == `object` && e && `message` in e ? String(e.message) : String(e);
  return t === `AbortError` || t === `TypeError` || /aborted|load failed|failed to fetch/i.test(n);
}
function oi() {
  window.addEventListener(`unhandledrejection`, (e) => {
    ai(e.reason) && e.preventDefault();
  }),
    window.addEventListener(`error`, (e) => {
      (ai(e.error) || /aborted|load failed|failed to fetch/i.test(e.message)) && e.preventDefault();
    }),
    $r(),
    Me();
  let e = ae(),
    t = new URLSearchParams(location.search),
    n = t.get(`lang`);
  (n === `en` || n === `ru`) && ((e = { ...e, lang: n }), xvSaveLang(n));
  let r = t.get(`theme`);
  (r === `light` || r === `dark`) && (e = { ...e, theme: r }), ce(e);
  let i = t.get(`view`) === `app` || t.get(`sub`) === `1`,
    a = t.get(`view`) === `showcase` || t.get(`nosub`) === `1`,
    o = !1,
    s = (t) => {
      if (o) return;
      (o = !0), Vr(), Zr(), Ar(t);
      let n = me(),
        r = i || (!a && (n !== null || le() !== null || xvInTelegram() || !!He()));
      document.body.classList.add(`is-ready`),
        r ? ii() : ri(),
        ni(),
        ei(),
        we(e).then((t) => {
          (e = xvApplyLang(t)), ce(e), window.dispatchEvent(new CustomEvent(`xvigay-settings`, { detail: e }));
        });
    },
    c = () => {
      document.getElementById(`profile-gate`)?.remove();
    },
    l = (e) => {
      let t = document.getElementById(`profile-gate`);
      t ||
        ((t = document.createElement(`div`)),
        (t.id = `profile-gate`),
        (t.className = `profile-gate`),
        document.body.appendChild(t)),
        (t.hidden = !1),
        e === `loading`
          ? (t.innerHTML = `<p class="profile-gate-title">Загружаю профиль<span class="wave-dots" aria-hidden="true"><span></span><span></span><span></span></span></p>`)
          : ((t.innerHTML = `<p>Не удалось связаться с сервером. Закройте приложение и откройте через кнопку МЭШ внизу чата или нажмите /start</p>
      <div class="profile-gate-actions">
        <button type="button" class="btn btn-primary" id="gate-retry"><span class="sheen"></span><span class="btn-label">Повторить</span></button>
        <button type="button" class="btn" id="gate-close"><span class="btn-label">Закрыть</span></button>
      </div>`),
            document.getElementById(`gate-retry`)?.addEventListener(`click`, () => {
              u();
            }),
            document.getElementById(`gate-close`)?.addEventListener(`click`, () => {
              try {
                window.Telegram?.WebApp?.close();
              } catch {}
            }));
    },
    u = async () => {
      l(`loading`);
      let e = await Pt();
      e?.user_id ? (s(e), c()) : l(`error`);
    },
    d = () =>
      new Promise((e) => {
        if (Oe()) {
          e(!0);
          return;
        }
        let t = !1,
          n = 0,
          r = (r) => {
            t || ((t = !0), window.removeEventListener(`xvigay-telegram`, a), window.clearTimeout(n), e(r));
          },
          i = () => !!(Oe() || window.Telegram?.WebApp?.initDataUnsafe?.user?.id),
          a = () => r(i());
        window.addEventListener(`xvigay-telegram`, a),
          window.Telegram?.WebApp && r(i()),
          (n = window.setTimeout(() => r(i()), 1500));
      }),
    f = () => {
      let e = Ct() || xvOfflineProfile();
      return e ? (c(), s(e), !0) : !1;
    },
    xvEnter = () => {
      c(),
        s(
          xvOfflineProfile() ||
            xvBoost({
              user_id: 0,
              username: ``,
              first_name: ``,
              last_name: ``,
              photo_url: ``,
              subscription: { active: !1 },
              mesh: { connected: !1, name: `` },
              stars_spent: 0,
              is_admin: !1,
              offline_fallback: !0,
            }),
        );
    },
    ee = async () => {
      if (!He()) {
        c(),
          Pr((e) => {
            s(e);
          });
        return;
      }
      l(`loading`);
      let e = await Pt();
      e?.user_id ? (s(e), c()) : He() ? l(`error`) : (c(), Pr((e) => s(e)));
    };
  d().then(() => {
    if (xvInTelegram()) {
      f() || xvEnter();
    } else ee();
  }),
    window.addEventListener(`xvigay-web-logout`, () => {
      o && location.reload();
    }),
    window.addEventListener(`xvigay-sub`, (e) => {
      let t = e.detail;
      t?.kind === `trial`
        ? ue({ kind: `trial` })
        : t?.kind === `plan` && t.tier && t.months && ue({ kind: `plan`, tier: t.tier, months: t.months }),
        a || ii();
    }),
    window.addEventListener(`xvigay-showcase`, () => ri()),
    window.addEventListener(`xvigay-lang`, () => {
      let e = document.querySelector(`.eyebrow`),
        t = document.querySelector(`.hero-title`);
      e && (e.textContent = document.documentElement.lang === `en` ? `EZD · MESH` : `ЭЖД · МЭШ`),
        t &&
          (t.innerHTML =
            document.documentElement.lang === `en`
              ? `School diary<br /><span>ready before class.</span>`
              : `Электронный дневник<br /><span>собран заранее.</span>`);
    });
}
xvPricingLastState = xvPromo();
xvLoadPricing();
window.setInterval(() => {
  let active = xvPromo();
  if (active !== xvPricingLastState || (xvPricing && xvPricing.promo.active !== active)) {
    xvPricingLastState = active;
    if (xvPricingReady) $();
    xvUpdateLoginPrices();
    xvLoadPricing();
  }
}, 30000);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    if (xvPricingReady) $();
    xvUpdateLoginPrices();
    xvLoadPricing();
  }
});
oi();
