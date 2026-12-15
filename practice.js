(() => {
  const getTaskBtn = document.getElementById("getTaskBtn");
  const taskEmptyBtn = document.getElementById("taskEmptyBtn");
  const taskFilter = document.getElementById("taskFilter");
  const taskEmpty = document.getElementById("taskEmpty");
  const taskCard = document.getElementById("taskCard");
  const taskCategoryBadge = document.getElementById("taskCategoryBadge");
  const taskHintBadge = document.getElementById("taskHintBadge");
  const taskPrompt = document.getElementById("taskPrompt");
  const userAnswerInput = document.getElementById("userAnswerInput");
  const checkAnswerBtn = document.getElementById("checkAnswerBtn");
  const showSolutionBtn = document.getElementById("showSolutionBtn");
  const answerHint = document.getElementById("answerHint");
  const feedbackBox = document.getElementById("feedbackBox");
  const solutionBox = document.getElementById("solutionBox");
  const solutionContent = document.getElementById("solutionContent");

  let currentTask = null;

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function genBvaTask() {
    const min = randInt(5, 20);
    const max = min + randInt(10, 30);
    const points = [min - 1, min, min + 1, max - 1, max, max + 1];
    return {
      category: "Граничные значения (BVA)",
      badge: "Билет № 10",
      prompt: `Поле принимает целые числа от <strong>${min}</strong> до <strong>${max}</strong> включительно. Перечислите 6 граничных значений (ниже min, min, выше min, ниже max, max, выше max) через запятую.`,
      hint: "Формат ответа: 6 чисел через запятую",
      check: (val) => {
        const nums = val.split(/[\s,;]+/).filter(Boolean).map(Number);
        if (nums.length !== 6 || nums.some(Number.isNaN)) return false;
        const sortedInput = [...nums].sort((a, b) => a - b);
        const sortedExpected = [...points].sort((a, b) => a - b);
        return sortedInput.every((v, i) => v === sortedExpected[i]);
      },
      solution: `
        <p><strong>Правильные 6 значений:</strong> <code>${points.join(", ")}</code></p>
        <ul>
          <li>Нижняя граница (${min}): <code>${min - 1}</code> (ошибка), <code>${min}</code> (ок), <code>${min + 1}</code> (ок)</li>
          <li>Верхняя граница (${max}): <code>${max - 1}</code> (ок), <code>${max}</code> (ок), <code>${max + 1}</code> (ошибка)</li>
        </ul>
      `
    };
  }

  function genEpTask() {
    const min = randInt(10, 25);
    const max = min + randInt(15, 40);
    return {
      category: "Классы эквивалентности",
      badge: "Билет № 9",
      prompt: `Поле «Возраст / Количество» принимает значения от <strong>${min}</strong> до <strong>${max}</strong> включительно. Введите <strong>одно допустимое</strong> значение из середины класса эквивалентности.`,
      hint: `Введите одно целое число строго между ${min} и ${max}`,
      check: (val) => {
        const n = Number(val.trim());
        return Number.isInteger(n) && n >= min && n <= max;
      },
      solution: `
        <p><strong>Допустимый класс:</strong> от <code>${min}</code> до <code>${max}</code> (подойдёт любое целое число внутри, например <code>${Math.floor((min + max) / 2)}</code>).</p>
        <p><strong>Недопустимые классы:</strong> меньше ${min} (например, ${min - 3}) и больше ${max} (например, ${max + 5}), а также буквы и пустое поле.</p>
      `
    };
  }

  function genMetricsTask() {
    const total = [50, 100, 200][randInt(0, 2)];
    const passed = Math.floor(total * [0.7, 0.75, 0.8, 0.85][randInt(0, 3)]);
    const failed = Math.floor((total - passed) / 2);
    const blocked = total - passed - failed;
    const passRate = Math.round((passed / total) * 100);
    const failRate = Math.round((failed / total) * 100);
    const blockedRate = Math.round((blocked / total) * 100);

    return {
      category: "Метрики тестирования",
      badge: "Билет № 28",
      prompt: `Выполнено <strong>${total}</strong> тест-кейсов: <strong>${passed}</strong> пройдено, <strong>${failed}</strong> с ошибкой, <strong>${blocked}</strong> заблокировано. Чему равен <strong>Pass Rate</strong> (в %)?`,
      hint: "Формат ответа: число или число со знаком %",
      check: (val) => {
        const num = Number(val.replace("%", "").trim());
        return num === passRate;
      },
      solution: `
        <ul>
          <li><strong>Pass Rate</strong> = (${passed} / ${total}) × 100% = <strong>${passRate}%</strong></li>
          <li><strong>Fail Rate</strong> = (${failed} / ${total}) × 100% = <strong>${failRate}%</strong></li>
          <li><strong>Blocked Rate</strong> = (${blocked} / ${total}) × 100% = <strong>${blockedRate}%</strong></li>
        </ul>
      `
    };
  }

  function genHttpTask() {
    const cases = [
      { q: "Запрос к несуществующему товару <code>GET /products/99999</code>", code: "404", name: "404 Not Found" },
      { q: "Успешное получение списка товаров <code>GET /products</code>", code: "200", name: "200 OK" },
      { q: "Успешное создание нового товара <code>POST /products</code>", code: "201", name: "201 Created" },
      { q: "Попытка открыть чужой заказ без прав доступа", code: "403", name: "403 Forbidden" },
      { q: "Внутренняя поломка сервера / падение базы данных", code: "500", name: "500 Internal Server Error" }
    ];
    const picked = cases[randInt(0, cases.length - 1)];
    return {
      category: "HTTP-коды ответов API",
      badge: "Билеты № 19–20",
      prompt: `Какой HTTP-код ответа ожидается в ситуации: <strong>${picked.q}</strong>?`,
      hint: "Формат ответа: трёхзначное число (HTTP-код)",
      check: (val) => val.trim().startsWith(picked.code),
      solution: `<p><strong>Правильный код:</strong> <code>${picked.name}</code>.</p>`
    };
  }

  function genSeverityTask() {
    const cases = [
      {
        q: "Приложение вообще не запускается после установки.",
        sev: "blocker",
        pri: "high",
        expl: "Severity = Blocker (дальнейшая работа невозможна), Priority = High (чинить немедленно)."
      },
      {
        q: "Опечатка в названии компании в подвале сайта.",
        sev: "minor",
        pri: "medium",
        expl: "Severity = Minor/Trivial (функционал не сломан), Priority = Medium/High (портит имидж)."
      },
      {
        q: "Пользователь может просматривать чужие заказы, подменив ID в URL.",
        sev: "critical",
        pri: "high",
        expl: "Severity = Critical (утечка персональных данных), Priority = High (нельзя выпускать)."
      }
    ];
    const picked = cases[randInt(0, cases.length - 1)];
    return {
      category: "Severity и Priority",
      badge: "Билет № 17",
      prompt: `Определите уровень <strong>Severity</strong> для дефекта: «${picked.q}»`,
      hint: "Введите одно слово: Blocker, Critical, Major или Minor",
      check: (val) => val.trim().toLowerCase().includes(picked.sev),
      solution: `<p>${picked.expl}</p>`
    };
  }

  function genSqlTask() {
    const cases = [
      { q: "Получить все товары из таблицы <code>Products</code>", cmd: "select", sql: "SELECT * FROM Products;" },
      { q: "Добавить новый товар в таблицу <code>Products</code>", cmd: "insert", sql: "INSERT INTO Products (id, name, price) VALUES (1, 'Мышь', 5000);" },
      { q: "Изменить цену товара с <code>id = 1</code> в таблице <code>Products</code>", cmd: "update", sql: "UPDATE Products SET price = 4500 WHERE id = 1;" },
      { q: "Удалить товар с <code>id = 1</code> из таблицы <code>Products</code>", cmd: "delete", sql: "DELETE FROM Products WHERE id = 1;" }
    ];
    const picked = cases[randInt(0, cases.length - 1)];
    return {
      category: "SQL-запросы (CRUD)",
      badge: "Билет № 22",
      prompt: `Какой основной SQL-оператор используется для операции: <strong>${picked.q}</strong>?`,
      hint: "Формат ответа: SQL-оператор или полный SQL-запрос",
      check: (val) => val.trim().toLowerCase().startsWith(picked.cmd),
      solution: `<pre><code>${picked.sql}</code></pre>`
    };
  }

  const generators = {
    bva: genBvaTask,
    ep: genEpTask,
    metrics: genMetricsTask,
    http: genHttpTask,
    severity: genSeverityTask,
    sql: genSqlTask
  };

  function loadTask() {
    const mode = taskFilter.value;
    const keys = Object.keys(generators);
    const chosenKey = mode === "random" ? keys[randInt(0, keys.length - 1)] : mode;
    currentTask = generators[chosenKey]();

    taskEmpty.classList.add("hidden");
    taskCard.classList.remove("hidden");

    taskCategoryBadge.textContent = currentTask.category;
    taskHintBadge.textContent = currentTask.badge;
    taskPrompt.innerHTML = currentTask.prompt;
    answerHint.textContent = currentTask.hint;
    userAnswerInput.value = "";
    feedbackBox.className = "feedback-box hidden";
    solutionBox.classList.add("hidden");
    solutionContent.innerHTML = currentTask.solution;
    userAnswerInput.focus();
  }

  function checkAnswer() {
    if (!currentTask) return;
    const val = userAnswerInput.value;
    if (!val.trim()) return;

    const ok = currentTask.check(val);
    feedbackBox.className = "feedback-box " + (ok ? "ok" : "err");
    feedbackBox.textContent = ok
      ? "✅ Верно! Отличная работа."
      : "❌ Пока не совсем так. Посмотрите разбор ниже или попробуйте ещё раз.";
    solutionBox.classList.remove("hidden");
  }

  getTaskBtn.addEventListener("click", loadTask);
  taskEmptyBtn.addEventListener("click", loadTask);
  checkAnswerBtn.addEventListener("click", checkAnswer);
  showSolutionBtn.addEventListener("click", () => {
    solutionBox.classList.remove("hidden");
  });
  userAnswerInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") checkAnswer();
  });
})();
