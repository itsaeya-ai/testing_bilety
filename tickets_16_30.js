window.TICKETS_16_30 = [
  {
    number: 16,
    q1: "Понятия <button type=\"button\" class=\"term-link\" data-term=\"error-defect-bug-failure\">Error, Defect, Bug и Failure</button>. Различия между ними.",
    a1: `
      <p>Эти четыре слова описывают цепочку появления ошибки в программе:</p>
      <ul>
        <li><strong>Error (Ошибка)</strong> — действие человека (программист опечатался или неверно понял задачу).</li>
        <li><strong>Defect / Bug (Дефект / Баг)</strong> — несоответствие в самом коде или программе из-за этой ошибки.</li>
        <li><strong>Failure (Сбой / Отказ)</strong> — момент, когда программа при запуске выдаёт неверный результат или падает у пользователя.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Разработчик случайно написал <code>+</code> вместо <code>-</code> (Error). В программе появилась неверная формула скидки (Defect/Bug). Покупатель оформил заказ и увидел завышенную цену (Failure).</div>
    `,
    q2: "<button type=\"button\" class=\"term-link\" data-term=\"bug-life-cycle\">Жизненный цикл дефекта</button> (Bug Life Cycle). Основные статусы.",
    a2: `
      <p><strong>Жизненный цикл дефекта</strong> — это путь, который проходит найденная ошибка от создания баг-репорта до полного закрытия.</p>
      <h4>Основные статусы бага:</h4>
      <ol>
        <li><strong>New (Новый)</strong> — тестировщик нашёл ошибку и завёл баг-репорт.</li>
        <li><strong>Assigned (Назначен)</strong> — баг передали конкретному разработчику.</li>
        <li><strong>In Progress (В работе)</strong> — программист сейчас чинит ошибку.</li>
        <li><strong>Fixed / Resolved (Исправлен)</strong> — программист починил код и отправил на проверку.</li>
        <li><strong>Verified / Closed (Проверен / Закрыт)</strong> — тестировщик перепроверил (<button type="button" class="term-link" data-term="re-testing">Re-testing</button>), баг исчез.</li>
        <li><strong>Reopened (Переоткрыт)</strong> — если после фикса баг всё ещё воспроизводится.</li>
      </ol>
      <div class="example-box"><strong>Пример:</strong> Иногда баг получает статус <em>Won't Fix</em> (исправлять не будут, например, слишком дорого для редкой мелочи) или <em>Duplicate</em> (такой баг уже завели).</div>
    `,
    q3: `<p>Во время тестирования интернет-магазина обнаружены следующие проблемы: 1) кнопка «Купить» не работает; 2) при оформлении заказа отображается неправильная сумма; 3) после выхода из аккаунта пользователь продолжает видеть личный кабинет.</p>
         <p>Для каждой проблемы составьте краткий <button type="button" class="term-link" data-term="bug-report">Bug Report</button>: название, шаги воспроизведения, фактический результат, ожидаемый результат и предварительная серьёзность (<button type="button" class="term-link" data-term="severity">Severity</button>).</p>`,
    a3: `
      <p>Три структурированных баг-репорта по стандарту:</p>
      <table>
        <thead>
          <tr>
            <th>Поле</th>
            <th>Баг №1 (Кнопка «Купить»)</th>
            <th>Баг №2 (Сумма заказа)</th>
            <th>Баг №3 (Выход из аккаунта)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Название</strong></td>
            <td>Не реагирует кнопка «Купить» на странице карточки товара</td>
            <td>Отображается неверная итоговая сумма при оформлении заказа</td>
            <td>После нажатия «Выйти» остаётся доступ к личному кабинету</td>
          </tr>
          <tr>
            <td><strong>Шаги</strong></td>
            <td>1. Открыть любой товар.<br>2. Нажать кнопку «Купить».</td>
            <td>1. Добавить 2 товара по 5000 тг в корзину.<br>2. Перейти к оформлению заказа.</td>
            <td>1. Авторизоваться.<br>2. Нажать «Выйти».<br>3. Обновить страницу или нажать «Назад».</td>
          </tr>
          <tr>
            <td><strong>Фактический результат</strong></td>
            <td>Ничего не происходит, товар не добавляется в корзину.</td>
            <td>Отображается неверная сумма (например, 5000 тг вместо 10000 тг).</td>
            <td>Данные профиля и заказы продолжают отображаться на экране.</td>
          </tr>
          <tr>
            <td><strong>Ожидаемый результат</strong></td>
            <td>Товар добавлен в корзину, счётчик корзины увеличился.</td>
            <td>Отображается точная сумма всех товаров + доставка (10000 тг).</td>
            <td>Сессия завершена, пользователь перенаправлен на страницу входа.</td>
          </tr>
          <tr>
            <td><strong>Severity</strong></td>
            <td><strong>Blocker</strong> (нельзя купить товар)</td>
            <td><strong>Critical</strong> (прямая ошибка в деньгах)</td>
            <td><strong>Critical</strong> (угроза безопасности данных)</td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    number: 17,
    q1: "Понятия <button type=\"button\" class=\"term-link\" data-term=\"severity\">Severity</button> и <button type=\"button\" class=\"term-link\" data-term=\"priority\">Priority</button>. Отличия и примеры применения.",
    a1: `
      <p>Оба параметра оценивают важность бага, но с разных сторон:</p>
      <ul>
        <li><strong><button type="button" class="term-link" data-term="severity">Severity</button> (Серьёзность)</strong> — насколько сильно баг ломает саму программу технически (Blocker, Critical, Major, Minor, Trivial). Ставит тестировщик.</li>
        <li><strong><button type="button" class="term-link" data-term="priority">Priority</button> (Приоритет)</strong> — как срочно нужно починить баг для бизнеса (High, Medium, Low). Ставит менеджер или тимлид.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Ошибка в названии банка на главной странице: программа работает отлично (Severity = Minor/Trivial), но чинить нужно прямо сейчас (Priority = High), потому что это портит репутацию.</div>
    `,
    q2: "Структура <button type=\"button\" class=\"term-link\" data-term=\"bug-report\">Bug Report</button>. Основные требования к описанию дефекта.",
    a2: `
      <p><strong>Bug Report</strong> — это документ, в котором тестировщик описывает найденную ошибку так, чтобы разработчик сразу понял её и смог повторить.</p>
      <h4>Обязательная структура баг-репорта:</h4>
      <ul>
        <li><strong>ID и Заголовок (Summary):</strong> коротко «Что? Где? Когда?».</li>
        <li><strong>Окружение (Environment):</strong> браузер, ОС, версия приложения.</li>
        <li><strong>Шаги воспроизведения (Steps to Reproduce):</strong> чёткий список 1, 2, 3.</li>
        <li><strong>Фактический результат (Actual Result):</strong> что сломалось на самом деле.</li>
        <li><strong>Ожидаемый результат (Expected Result):</strong> как должно быть по требованиям.</li>
        <li><strong>Severity / Priority</strong> и <strong>Вложения</strong> (скриншот, видео или логи).</li>
      </ul>
      <div class="example-box"><strong>Главное правило:</strong> один баг-репорт — одна ошибка, без эмоций и догадок, только факты.</div>
    `,
    q3: `<p>Рассмотрите три дефекта: 1) Приложение не запускается; 2) На главной странице неправильно отображается логотип; 3) Пользователь может просматривать чужие заказы.</p>
         <p>Для каждого дефекта определите <button type="button" class="term-link" data-term="severity">Severity</button> и <button type="button" class="term-link" data-term="priority">Priority</button>, обоснуйте решение и составьте краткую запись для системы управления дефектами.</p>`,
    a3: `
      <table>
        <thead>
          <tr>
            <th>Дефект</th>
            <th>Severity и Priority</th>
            <th>Обоснование</th>
            <th>Краткая запись для Jira / трекера</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Приложение не запускается</strong></td>
            <td>Severity: <strong>Blocker</strong><br>Priority: <strong>High</strong></td>
            <td>Продукт полностью неработоспособен, дальнейшее тестирование и работа невозможны. Чинить немедленно.</td>
            <td><code>[Blocker/High]</code> Падение приложения при запуске на этапе инициализации.<br><em>Шаги:</em> Запустить приложение → <em>ФР:</em> Белый экран/краш → <em>ОР:</em> Открывается главный экран.</td>
          </tr>
          <tr>
            <td><strong>2. Неправильно отображается логотип на главной</strong></td>
            <td>Severity: <strong>Minor</strong><br>Priority: <strong>Medium</strong> (или High перед релизом)</td>
            <td>Функционал магазина работает без сбоев, но страдает внешний вид главного лица сайта.</td>
            <td><code>[Minor/Medium]</code> Искажение пропорций логотипа в шапке главной страницы.<br><em>Шаги:</em> Открыть главную → <em>ФР:</em> Логотип растянут → <em>ОР:</em> Логотип соответствует макету.</td>
          </tr>
          <tr>
            <td><strong>3. Пользователь видит чужие заказы</strong></td>
            <td>Severity: <strong>Critical</strong><br>Priority: <strong>High</strong></td>
            <td>Грубейшая уязвимость безопасности и утечка персональных данных клиентов. Выпускать с таким багом нельзя.</td>
            <td><code>[Critical/High]</code> Нарушение авторизации (IDOR): просмотр чужих заказов по ID.<br><em>Шаги:</em> В URL подставить чужой <code>/orders/124</code> → <em>ФР:</em> Открывается чужой заказ → <em>ОР:</em> Ошибка 403 Forbidden.</td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    number: 18,
    q1: "Понятие <button type=\"button\" class=\"term-link\" data-term=\"api\">API</button>. Назначение API при взаимодействии программных систем.",
    a1: `
      <p><strong>API (Application Programming Interface)</strong> — это набор правил и команд, через который одна программа общается с другой и обменивается данными.</p>
      <h4>Зачем нужен API:</h4>
      <ul>
        <li>Связывает фронтенд (сайт или мобильное приложение) с бэкендом (сервером и базой данных).</li>
        <li>Позволяет подключать сторонние сервисы: карты, оплату, отправку SMS.</li>
        <li>Ускоряет разработку: не нужно переписывать чужую логику, достаточно обратиться к её API.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Когда вы заказываете такси, приложение через API берёт карту у Google Maps, а оплату проводит через API банка.</div>
    `,
    q2: "Архитектурный стиль <button type=\"button\" class=\"term-link\" data-term=\"rest\">REST</button>. Основные принципы и особенности REST API.",
    a2: `
      <p><strong>REST</strong> — это самый популярный стиль построения API поверх обычного протокола <button type="button" class="term-link" data-term="http">HTTP</button>, где данные обычно передаются в формате JSON.</p>
      <h4>Основные принципы REST:</h4>
      <ul>
        <li><strong>Клиент-сервер:</strong> интерфейс и сервер разделены и не зависят друг от друга.</li>
        <li><strong>Отсутствие состояния (Stateless):</strong> сервер не помнит прошлые запросы — каждый запрос содержит всё нужное (например, токен авторизации).</li>
        <li><strong>Единый интерфейс (ресурсы по URL):</strong> каждый объект имеет свой адрес (<code>/products</code>, <code>/users/5</code>), а действие задаётся HTTP-методом.</li>
        <li><strong>Кеширование:</strong> ответы можно сохранять для ускорения работы.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Чтобы получить товар №10 в REST API, отправляют <code>GET /api/products/10</code>, а в ответ приходит JSON с названием и ценой.</div>
    `,
    q3: `<p>Рассмотрите REST API интернет-магазина. Разработайте примеры запросов для операций: получение списка товаров, получение информации о конкретном товаре, создание нового товара, изменение информации о товаре, удаление товара. Укажите HTTP-методы и предполагаемые адреса запросов.</p>`,
    a3: `
      <p>Ниже приведены 5 стандартных REST-запросов для ресурса <code>/api/products</code> с примерами тела запроса (JSON):</p>
      <table>
        <thead>
          <tr>
            <th>Операция</th>
            <th>HTTP-метод</th>
            <th>URL</th>
            <th>Комментарий</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>1. Список товаров</td><td><code>GET</code></td><td><code>/api/products</code></td><td>Возвращает массив всех товаров (код <code>200 OK</code>).</td></tr>
          <tr><td>2. Конкретный товар</td><td><code>GET</code></td><td><code>/api/products/42</code></td><td>Возвращает данные товара с <code>id = 42</code> (код <code>200 OK</code>).</td></tr>
          <tr><td>3. Создание товара</td><td><code>POST</code></td><td><code>/api/products</code></td><td>Передаёт JSON с новым товаром (код <code>201 Created</code>).</td></tr>
          <tr><td>4. Изменение товара</td><td><code>PUT</code> / <code>PATCH</code></td><td><code>/api/products/42</code></td><td><code>PUT</code> обновляет весь товар, <code>PATCH</code> — только нужные поля (например, цену).</td></tr>
          <tr><td>5. Удаление товара</td><td><code>DELETE</code></td><td><code>/api/products/42</code></td><td>Удаляет товар с <code>id = 42</code> (код <code>200 OK</code> или <code>204 No Content</code>).</td></tr>
        </tbody>
      </table>
      <h4>Пример тела запроса для <code>POST /api/products</code> и <code>PATCH /api/products/42</code>:</h4>
      <pre><code>// POST /api/products (создание товара)
{
  "name": "Беспроводная мышь",
  "price": 12500,
  "inStock": true
}

// PATCH /api/products/42 (изменение только цены)
{
  "price": 11000
}</code></pre>
    `
  },
  {
    number: 19,
    q1: "Протокол <button type=\"button\" class=\"term-link\" data-term=\"http\">HTTP</button>. Структура HTTP-запроса и HTTP-ответа.",
    a1: `
      <p><strong>HTTP</strong> — это протокол общения между клиентом (браузером или приложением) и сервером по принципу «запрос — ответ».</p>
      <h4>Из чего состоит HTTP-запрос (от клиента к серверу):</h4>
      <ul>
        <li><strong>Стартовая строка:</strong> метод, адрес (URL) и версия протокола (например, <code>GET /posts HTTP/1.1</code>).</li>
        <li><strong>Заголовки (Headers):</strong> служебная информация (формат данных <code>Content-Type</code>, токен авторизации).</li>
        <li><strong>Тело (Body):</strong> сами данные, которые отправляем (например, JSON при создании поста; у GET тела нет).</li>
      </ul>
      <h4>Из чего состоит HTTP-ответ (от сервера к клиенту):</h4>
      <ul>
        <li><strong>Строка статуса:</strong> код ответа (например, <code>200 OK</code> или <code>404 Not Found</code>).</li>
        <li><strong>Заголовки (Headers):</strong> тип ответа, дата, размер.</li>
        <li><strong>Тело (Body):</strong> сам ответ — HTML-страница или JSON с данными.</li>
      </ul>
    `,
    q2: "Основные <button type=\"button\" class=\"term-link\" data-term=\"http-methods\">HTTP-методы</button>: GET, POST, PUT, PATCH, DELETE.",
    a2: `
      <p>HTTP-метод говорит серверу, какое действие нужно выполнить над данными:</p>
      <ul>
        <li><strong>GET</strong> — получить данные (только чтение, ничего не меняет).</li>
        <li><strong>POST</strong> — создать новый объект или отправить данные на обработку.</li>
        <li><strong>PUT</strong> — полностью заменить существующий объект новыми данными.</li>
        <li><strong>PATCH</strong> — частично обновить объект (изменить только одно или несколько полей).</li>
        <li><strong>DELETE</strong> — удалить объект.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Если нужно сменить только номер телефона пользователя — используем <code>PATCH</code>; если перезаписать всю анкету целиком — <code>PUT</code>.</div>
    `,
    q3: `<p>Используя <button type="button" class="term-link" data-term="postman">Postman</button> или аналогичный инструмент, выполните запросы к API <code>https://jsonplaceholder.typicode.com/</code>: <code>GET /posts</code>, <code>GET /posts/1</code>, <code>GET /posts/999999</code>, <code>POST /posts</code>. Укажите метод, URL, ожидаемый статус, фактический результат и назначение каждого запроса.</p>`,
    a3: `
      <p>Сервис <code>jsonplaceholder.typicode.com</code> — это учебный REST API, который возвращает реальные HTTP-ответы:</p>
      <table>
        <thead>
          <tr>
            <th>Метод и URL</th>
            <th>Ожидаемый статус</th>
            <th>Фактический результат</th>
            <th>Назначение запроса</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>GET https://jsonplaceholder.typicode.com/posts</code></td>
            <td><code>200 OK</code></td>
            <td><code>200 OK</code>, массив из 100 постов в JSON.</td>
            <td>Получение списка всех постов (проверка чтения коллекции).</td>
          </tr>
          <tr>
            <td><code>GET https://jsonplaceholder.typicode.com/posts/1</code></td>
            <td><code>200 OK</code></td>
            <td><code>200 OK</code>, JSON одного поста с <code>id: 1</code>.</td>
            <td>Получение детальной информации об одном конкретном посте.</td>
          </tr>
          <tr>
            <td><code>GET https://jsonplaceholder.typicode.com/posts/999999</code></td>
            <td><code>404 Not Found</code></td>
            <td><code>404 Not Found</code>, пустой объект <code>{}</code>.</td>
            <td>Негативная проверка: как API реагирует на несуществующий ID.</td>
          </tr>
          <tr>
            <td><code>POST https://jsonplaceholder.typicode.com/posts</code></td>
            <td><code>201 Created</code></td>
            <td><code>201 Created</code>, возвращается созданный пост с новым <code>id: 101</code>.</td>
            <td>Проверка создания нового ресурса с передачей JSON-тела.</td>
          </tr>
        </tbody>
      </table>
      <h4>Пример тела для <code>POST /posts</code> (и команда <code>curl</code> для быстрой проверки):</h4>
      <pre><code>curl -X POST https://jsonplaceholder.typicode.com/posts \
  -H "Content-Type: application/json" \
  -d '{"title": "Тестовый пост", "body": "Проверка API", "userId": 1}'</code></pre>
    `
  },
  {
    number: 20,
    q1: "Основные группы <button type=\"button\" class=\"term-link\" data-term=\"http-codes\">HTTP-кодов ответа</button>: 2xx, 3xx, 4xx, 5xx.",
    a1: `
      <p>Код ответа HTTP — это трёхзначное число, по первой цифре которого сразу понятно, как прошёл запрос:</p>
      <ul>
        <li><strong>2xx (Успех):</strong> запрос принят и выполнен (<code>200 OK</code>, <code>201 Created</code>, <code>204 No Content</code>).</li>
        <li><strong>3xx (Перенаправление):</strong> ресурс переехал на другой адрес (<code>301 Moved Permanently</code>, <code>302 Found</code>).</li>
        <li><strong>4xx (Ошибка клиента):</strong> ошибку сделал пользователь или фронтенд — неверные данные, нет прав, неверный адрес (<code>400 Bad Request</code>, <code>401 Unauthorized</code>, <code>403 Forbidden</code>, <code>404 Not Found</code>).</li>
        <li><strong>5xx (Ошибка сервера):</strong> упал сам сервер или база данных, клиент не виноват (<code>500 Internal Server Error</code>, <code>502 Bad Gateway</code>, <code>503 Service Unavailable</code>).</li>
      </ul>
      <div class="example-box"><strong>Пример для запоминания:</strong> 4xx — «виноват клиент» (постучал не в ту дверь), 5xx — «виноват сервер» (внутри здания отключили свет).</div>
    `,
    q2: "Инструмент <button type=\"button\" class=\"term-link\" data-term=\"postman\">Postman</button>. Назначение и основные возможности при тестировании API.",
    a2: `
      <p><strong>Postman</strong> — это программа для отправки запросов к API и проверки ответов сервера без необходимости открывать браузер или писать полноценный сайт.</p>
      <h4>Основные возможности Postman:</h4>
      <ul>
        <li>Отправка любых HTTP-запросов (GET, POST, PUT, DELETE) с заголовками, параметрами и JSON-телом.</li>
        <li>Сохранение запросов в папки — <strong>коллекции (Collections)</strong>.</li>
        <li>Переменные окружения (Environments) — например, чтобы быстро переключаться между тестовым и рабочим сервером.</li>
        <li>Написание простых автотестов на JavaScript во вкладке <strong>Tests</strong> (проверка статус-кода и полей ответа).</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> В Postman можно одним кликом прогнать всю коллекцию из 20 запросов и сразу увидеть, какие из них вернули не тот статус-код.</div>
    `,
    q3: `<p>Составьте таблицу проверки API, содержащую ситуации: успешное получение данных, запрос к несуществующему ресурсу, отправка некорректных данных, отсутствие обязательного параметра, ошибка сервера. Укажите ожидаемый HTTP-код и объясните его значение.</p>`,
    a3: `
      <table>
        <thead>
          <tr>
            <th>Ситуация</th>
            <th>Ожидаемый HTTP-код</th>
            <th>Значение и объяснение</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1. Успешное получение данных</td>
            <td><code>200 OK</code></td>
            <td>Запрос выполнен успешно, сервер вернул запрошенные данные в теле ответа.</td>
          </tr>
          <tr>
            <td>2. Запрос к несуществующему ресурсу</td>
            <td><code>404 Not Found</code></td>
            <td>Указанный URL или ID объекта не найден на сервере.</td>
          </tr>
          <tr>
            <td>3. Отправка некорректных данных</td>
            <td><code>400 Bad Request</code> (или <code>422 Unprocessable Entity</code>)</td>
            <td>Синтаксис или формат данных неверный (например, текст вместо числа или невалидный email).</td>
          </tr>
          <tr>
            <td>4. Отсутствие обязательного параметра</td>
            <td><code>400 Bad Request</code> (или <code>422</code>)</td>
            <td>Клиент не передал обязательное поле (например, пустой пароль при регистрации).</td>
          </tr>
          <tr>
            <td>5. Внутренняя ошибка сервера</td>
            <td><code>500 Internal Server Error</code></td>
            <td>На сервере произошёл непредвиденный сбой кода или отказ базы данных.</td>
          </tr>
        </tbody>
      </table>
      <h4>Пример автотеста в Postman (вкладка Tests):</h4>
      <pre><code>pm.test("Статус-код равен 200", function () {
    pm.response.to.have.status(200);
});
pm.test("Ответ пришёл быстрее 500 мс", function () {
    pm.expect(pm.response.responseTime).to.be.below(500);
});</code></pre>
    `
  },
  {
    number: 21,
    q1: "Понятие тестирования баз данных. Основные цели и задачи.",
    a1: `
      <p><strong>Тестирование баз данных (БД)</strong> — это проверка того, что данные правильно сохраняются, обновляются, удаляются и не теряются внутри таблиц.</p>
      <h4>Основные цели и задачи:</h4>
      <ul>
        <li>Проверить целостность данных: то, что пользователь ввёл на сайте, точно попало в нужные столбцы БД.</li>
        <li>Проверить <button type="button" class="term-link" data-term="constraints">ограничения</button> (нельзя сохранить дубликат email или отрицательную цену).</li>
        <li>Проверить связи между таблицами (заказ всегда привязан к существующему пользователю).</li>
        <li>Проверить скорость сложных SQL-запросов, чтобы сайт не тормозил.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Пользователь нажал «Сохранить профиль» — сайт показал «Успешно», но тестировщик заглядывает в БД через <code>SELECT</code> и проверяет, действительно ли обновилась строка.</div>
    `,
    q2: "<button type=\"button\" class=\"term-link\" data-term=\"relational-db\">Реляционные базы данных</button>. Таблицы, записи, поля, <button type=\"button\" class=\"term-link\" data-term=\"primary-key\">первичные</button> и <button type=\"button\" class=\"term-link\" data-term=\"foreign-key\">внешние</button> ключи.",
    a2: `
      <p><strong>Реляционная база данных</strong> хранит информацию в виде связанных между собой таблиц (похожих на листы Excel).</p>
      <ul>
        <li><strong>Таблица:</strong> хранилище для одного типа объектов (например, <code>Users</code>).</li>
        <li><strong>Поле (столбец):</strong> конкретная характеристика объекта (например, <code>name</code>, <code>email</code>).</li>
        <li><strong>Запись (строка):</strong> один конкретный объект (один пользователь).</li>
        <li><strong><button type="button" class="term-link" data-term="primary-key">Primary Key (PK)</button>:</strong> уникальный номер строки, который никогда не повторяется (<code>id</code>).</li>
        <li><strong><button type="button" class="term-link" data-term="foreign-key">Foreign Key (FK)</button>:</strong> столбец в одной таблице, который ссылается на <code>PK</code> другой таблицы для связи между ними.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> В таблице <code>Orders</code> хранится <code>user_id</code> — это внешний ключ, который указывает на <code>id</code> конкретного покупателя из таблицы <code>Users</code>.</div>
    `,
    q3: `<p>Для системы интернет-магазина разработайте структуру трех таблиц: <code>Users</code>, <code>Products</code>, <code>Orders</code>. Укажите поля таблиц, типы данных, первичные и внешние ключи. Объясните связи между таблицами.</p>`,
    a3: `
      <p>Структура трёх связанных таблиц интернет-магазина (с учётом связи заказов с пользователями и товарами):</p>
      <pre><code>-- 1. Таблица пользователей
CREATE TABLE Users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Таблица товаров
CREATE TABLE Products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(200) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 0
);

-- 3. Таблица заказов
CREATE TABLE Orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL,
    status VARCHAR(30) DEFAULT 'new',
    FOREIGN KEY (user_id) REFERENCES Users(id),
    FOREIGN KEY (product_id) REFERENCES Products(id)
);</code></pre>
      <h4>Объяснение связей:</h4>
      <ul>
        <li><strong>Users → Orders (один ко многим, 1:N):</strong> один пользователь может сделать много заказов, связь через <code>Orders.user_id → Users.id</code>.</li>
        <li><strong>Products → Orders (один ко многим, 1:N):</strong> один товар может входить во множество заказов, связь через <code>Orders.product_id → Products.id</code>.</li>
      </ul>
    `
  },
  {
    number: 22,
    q1: "<button type=\"button\" class=\"term-link\" data-term=\"crud\">CRUD-операции</button> в базах данных. Назначение SELECT, INSERT, UPDATE и DELETE.",
    a1: `
      <p><strong>CRUD</strong> — это четыре базовых действия, которые можно делать с любыми данными в таблице:</p>
      <ul>
        <li><strong>Create → <code>INSERT</code>:</strong> добавить новую строку в таблицу.</li>
        <li><strong>Read → <code>SELECT</code>:</strong> прочитать (найти и вывести) данные из таблицы.</li>
        <li><strong>Update → <code>UPDATE</code>:</strong> изменить уже существующую строку (обязательно с условием <code>WHERE</code>!).</li>
        <li><strong>Delete → <code>DELETE</code>:</strong> удалить строку из таблицы (тоже с <code>WHERE</code>, иначе удалится вся таблица).</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Регистрация нового пользователя — это <code>INSERT</code>, вход и загрузка профиля — <code>SELECT</code>, смена пароля — <code>UPDATE</code>, удаление аккаунта — <code>DELETE</code>.</div>
    `,
    q2: "<button type=\"button\" class=\"term-link\" data-term=\"constraints\">Ограничения целостности данных</button>: PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK.",
    a2: `
      <p><strong>Ограничения целостности</strong> — это встроенные правила защиты в базе данных, которые не позволяют записать некорректные или поломанные данные.</p>
      <ul>
        <li><strong>PRIMARY KEY:</strong> делает строку уникальной и не даёт оставить её пустой.</li>
        <li><strong>FOREIGN KEY:</strong> запрещает ссылаться на несуществующую запись в другой таблице.</li>
        <li><strong>UNIQUE:</strong> запрещает повторяющиеся значения в столбце (например, два одинаковых email).</li>
        <li><strong>NOT NULL:</strong> запрещает оставлять поле пустым (значение обязательно).</li>
        <li><strong>CHECK:</strong> проверяет логическое условие перед записью (например, цена больше нуля).</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Даже если на сайте забудут проверку формы, ограничение <code>UNIQUE</code> на <code>email</code> не позволит создать двух пользователей с одной почтой.</div>
    `,
    q3: `<p>Напишите SQL-запросы для выполнения операций: 1) Создание таблицы <code>Products</code> (с ограничением, запрещающим отрицательную цену); 2) Добавление нового товара; 3) Получение списка всех товаров; 4) Изменение цены товара; 5) Удаление товара по ID.</p>`,
    a3: `
      <p>Готовый набор SQL-запросов для всех 5 операций (с ограничением <code>CHECK (price &gt;= 0)</code>):</p>
      <pre><code>-- 1. Создание таблицы Products с запретом отрицательной цены
CREATE TABLE Products (
    id INT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    price DECIMAL(10, 2) NOT NULL CHECK (price >= 0)
);

-- 2. Добавление нового товара (Create)
INSERT INTO Products (id, name, price)
VALUES (1, 'Клавиатура механическая', 25000.00);

-- 3. Получение списка всех товаров (Read)
SELECT * FROM Products;

-- 4. Изменение цены товара по ID (Update)
UPDATE Products
SET price = 22900.00
WHERE id = 1;

-- 5. Удаление товара по ID (Delete)
DELETE FROM Products
WHERE id = 1;</code></pre>
    `
  },
  {
    number: 23,
    q1: "Понятие <button type=\"button\" class=\"term-link\" data-term=\"non-functional-testing\">нефункционального тестирования</button>. Основные виды.",
    a1: `
      <p><strong>Нефункциональное тестирование</strong> проверяет не отдельные кнопки, а общие качества работы программы: скорость, надёжность, удобство и защищённость.</p>
      <h4>Основные виды:</h4>
      <ul>
        <li><strong>Тестирование производительности</strong> (нагрузка, стресс, стабильность).</li>
        <li><strong>Тестирование безопасности</strong> (<button type="button" class="term-link" data-term="security-testing">Security Testing</button>).</li>
        <li><strong>Тестирование удобства</strong> (<button type="button" class="term-link" data-term="usability-testing">Usability Testing</button>).</li>
        <li><strong>Тестирование совместимости</strong> (<button type="button" class="term-link" data-term="compatibility-testing">Compatibility Testing</button>).</li>
        <li><strong>Тестирование восстановления</strong> — как система поднимается после сбоя.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Проверка того, что сайт не «ляжет», когда на него одновременно зайдут тысячи покупателей в «Чёрную пятницу».</div>
    `,
    q2: "<button type=\"button\" class=\"term-link\" data-term=\"performance-testing\">Performance</button>, <button type=\"button\" class=\"term-link\" data-term=\"load-testing\">Load</button> и <button type=\"button\" class=\"term-link\" data-term=\"stress-testing\">Stress Testing</button>. Отличия и назначение.",
    a2: `
      <ul>
        <li><strong>Performance Testing (Производительность):</strong> общее название для всех проверок скорости и стабильности системы.</li>
        <li><strong>Load Testing (Нагрузочное):</strong> проверка системы при <em>нормальной и ожидаемой пиковой</em> нагрузке, на которую она рассчитана. Цель — убедиться, что всё работает быстро.</li>
        <li><strong>Stress Testing (Стресс-тестирование):</strong> подача нагрузки <em>выше допустимого предела</em>. Цель — найти точку отказа и проверить, восстановится ли сервер после спада нагрузки.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Лифт рассчитан на 400 кг. Положить 400 кг и проверить скорость — это Load Testing. Положить 700 кг, чтобы узнать, когда сработает защита — это Stress Testing.</div>
    `,
    q3: `<p>Интернет-магазин должен обслуживать 1000 одновременных пользователей. Разработайте три сценария тестирования: 1) при обычной нагрузке; 2) при ожидаемой пиковой нагрузке; 3) при нагрузке выше допустимой. Укажите цель, параметры нагрузки и критерии успеха.</p>`,
    a3: `
      <table>
        <thead>
          <tr>
            <th>Сценарий</th>
            <th>Цель</th>
            <th>Параметры нагрузки</th>
            <th>Критерии успешного прохождения</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Обычная нагрузка (Load)</strong></td>
            <td>Проверить стабильную работу магазина в обычный рабочий день.</td>
            <td>300–400 одновременных пользователей в течение 30 минут (просмотр каталога, поиск, заказы).</td>
            <td>Время ответа &lt; 1 сек, 0% ошибок, загрузка CPU сервера &lt; 50%.</td>
          </tr>
          <tr>
            <td><strong>2. Ожидаемая пиковая нагрузка (Load / Peak)</strong></td>
            <td>Убедиться, что система выдерживает заявленный максимум в 1000 пользователей.</td>
            <td>1000 одновременных пользователей в течение 20 минут (массовое оформление заказов).</td>
            <td>Время ответа (<button type="button" class="term-link" data-term="p95">P95</button>) &le; 2 сек, <button type="button" class="term-link" data-term="error-rate">Error Rate</button> &le; 1%, база данных не блокируется.</td>
          </tr>
          <tr>
            <td><strong>3. Нагрузка выше допустимой (Stress)</strong></td>
            <td>Найти предел прочности системы и проверить восстановление после перегрузки.</td>
            <td>Плавный рост с 1000 до 2000–2500 пользователей, затем резкий спад до 300.</td>
            <td>Сервер не теряет данные заказов; после снижения нагрузки до 300 пользователей время ответа и ошибки возвращаются в норму без ручного перезапуска.</td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    number: 24,
    q1: "Основные понятия тестирования производительности: <button type=\"button\" class=\"term-link\" data-term=\"response-time\">Response Time</button>, <button type=\"button\" class=\"term-link\" data-term=\"throughput\">Throughput</button>, <button type=\"button\" class=\"term-link\" data-term=\"p95\">P95</button>, <button type=\"button\" class=\"term-link\" data-term=\"error-rate\">Error Rate</button>.",
    a1: `
      <p>Эти четыре метрики показывают, насколько быстро и надёжно сервер отвечает пользователям:</p>
      <ul>
        <li><strong><button type="button" class="term-link" data-term=\"response-time\">Response Time</button> (Время отклика):</strong> сколько времени прошло от клика пользователя до ответа сервера.</li>
        <li><strong><button type="button" class="term-link" data-term=\"throughput\">Throughput</button> (Пропускная способность):</strong> сколько запросов сервер обрабатывает за 1 секунду (RPS).</li>
        <li><strong><button type="button" class="term-link" data-term=\"p95\">P95 (95-й перцентиль)</button>:</strong> время, быстрее которого выполнились 95% всех запросов (отсекает 5% самых долгих выбросов). Показывает реальную картину лучше, чем среднее время.</li>
        <li><strong><button type="button" class="term-link" data-term=\"error-rate\">Error Rate</button> (Процент ошибок):</strong> доля запросов, которые упали с ошибкой (500, таймаут) от общего числа.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Среднее время ответа может быть 1 сек, но если P95 = 5 сек — значит каждый 20-й пользователь ждёт мучительно долго.</div>
    `,
    q2: "Инструменты <button type=\"button\" class=\"term-link\" data-term=\"jmeter-k6\">JMeter и k6</button>. Назначение и возможности.",
    a2: `
      <p><strong>JMeter</strong> и <strong>k6</strong> — это инструменты для нагрузочного тестирования, которые умеют имитировать сотни и тысячи одновременных пользователей.</p>
      <ul>
        <li><strong>Apache JMeter:</strong> работает через визуальный интерфейс (GUI), поддерживает множество протоколов (HTTP, БД, FTP), строит готовые графики и отчёты.</li>
        <li><strong>Grafana k6:</strong> современный лёгкий инструмент, где тесты пишутся в виде коротких скриптов на JavaScript. Очень удобен для запуска в <button type="button" class="term-link" data-term=\"cicd\">CI/CD</button> и потребляет мало памяти.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Чтобы проверить нагрузку на API в k6, достаточно написать сценарий на 10 строк и запустить команду <code>k6 run test.js</code>.</div>
    `,
    q3: `<p>В результате тестирования получены показатели: Среднее время ответа = 1,5 сек (требование &le; 2 сек); P95 = 3,2 сек (требование &le; 2 сек); Ошибки = 2% (требование &le; 1%); Одновременные пользователи = 500 (требование &ge; 500). Проанализируйте результаты и сформулируйте вывод.</p>`,
    a3: `
      <p>Сравнение фактических результатов с требованиями:</p>
      <table>
        <thead>
          <tr>
            <th>Показатель</th>
            <th>Результат</th>
            <th>Требование</th>
            <th>Статус</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Среднее время ответа</td><td>1,5 сек</td><td>Не более 2 сек</td><td><strong>Выполнено</strong></td></tr>
          <tr><td>P95 (95-й перцентиль)</td><td>3,2 сек</td><td>Не более 2 сек</td><td><strong>Нарушено</strong> (хуже на 1,2 сек)</td></tr>
          <tr><td>Ошибки (Error Rate)</td><td>2%</td><td>Не более 1%</td><td><strong>Нарушено</strong> (вдвое выше нормы)</td></tr>
          <tr><td>Одновременные пользователи</td><td>500</td><td>Не менее 500</td><td><strong>Выполнено</strong></td></tr>
        </tbody>
      </table>
      <h4>Итоговый вывод:</h4>
      <p><strong>Приложение НЕ готово к релизу под нагрузкой 500 пользователей.</strong> Хотя среднее время ответа (1,5 сек) укладывается в норму, высокий <code>P95 = 3,2 сек</code> говорит о том, что часть пользователей испытывает сильные тормоза, а <code>Error Rate = 2%</code> превышает допустимый порог в 2 раза (часть запросов падает). Команде нужно найти узкие места (медленные SQL-запросы, нехватку памяти или соединений с БД) и оптимизировать сервер.</p>
    `
  },
  {
    number: 25,
    q1: "Понятие <button type=\"button\" class=\"term-link\" data-term=\"security-testing\">тестирования безопасности</button> (Security Testing). Основные цели и задачи.",
    a1: `
      <p><strong>Тестирование безопасности</strong> — это проверка программы на наличие уязвимостей, через которые злоумышленник может украсть данные, получить чужой доступ или сломать сервис.</p>
      <h4>Основные цели и задачи:</h4>
      <ul>
        <li>Проверить защиту конфиденциальных данных (пароли, токены, карты не хранятся и не передаются в открытом виде).</li>
        <li>Убедиться, что пользователь видит только свои данные и не может открыть чужой аккаунт или админку.</li>
        <li>Проверить устойчивость форм к вредоносному вводу (SQL-инъекции, XSS-скрипты).</li>
        <li>Проверить корректное завершение сессии после выхода.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Проверка, что после смены ID в адресной строке <code>/order/105</code> на <code>/order/106</code> сайт не покажет чужой заказ.</div>
    `,
    q2: "<button type=\"button\" class=\"term-link\" data-term=\"auth-vs-authz\">Аутентификация и авторизация</button>. Отличия и роль в обеспечении безопасности ПО.",
    a2: `
      <p>Эти два понятия работают в паре, но отвечают на разные вопросы:</p>
      <ul>
        <li><strong>Аутентификация</strong> — проверка личности: <em>«Кто ты?»</em> (ввод логина, пароля, SMS-кода).</li>
        <li><strong>Авторизация</strong> — проверка прав доступа: <em>«Что тебе разрешено?»</em> (обычный покупатель может только покупать, а админ — удалять товары).</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Вход в университет по пропуску на турникете — это аутентификация. А то, что ваш пропуск открывает аудиторию, но не открывает серверную — это авторизация.</div>
    `,
    q3: `<p>Для веб-приложения интернет-магазина разработайте 5 сценариев проверки безопасности: проверка авторизации, доступа к чужому профилю, доступа к чужому заказу, защищённого соединения <button type="button" class="term-link" data-term="https">HTTPS</button>, завершения сессии после выхода.</p>`,
    a3: `
      <p>5 базовых сценариев проверки безопасности на собственной тестовой среде:</p>
      <table>
        <thead>
          <tr>
            <th>Сценарий</th>
            <th>Шаги проверки</th>
            <th>Ожидаемый результат</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Проверка авторизации (доступ к админке)</strong></td>
            <td>Войти под обычным покупателем и попытаться открыть <code>/admin/users</code>.</td>
            <td>Доступ запрещён, сервер возвращает код <code>403 Forbidden</code> или редирект.</td>
          </tr>
          <tr>
            <td><strong>2. Доступ к чужому профилю</strong></td>
            <td>Войти как User A (<code>id=10</code>) и запросить в URL/API <code>/api/users/11</code> (профиль User B).</td>
            <td>Доступ отклонён (<code>403 Forbidden</code>), чужие персональные данные не отдаются.</td>
          </tr>
          <tr>
            <td><strong>3. Доступ к чужому заказу</strong></td>
            <td>Войти как User A и подставить номер заказа User B: <code>/orders/555</code>.</td>
            <td>Заказ не открывается, возвращается ошибка доступа (<code>403</code> или <code>404</code>).</td>
          </tr>
          <tr>
            <td><strong>4. Проверка HTTPS</strong></td>
            <td>Попытаться открыть сайт по незашифрованному <code>http://</code> и проверить передачу пароля в DevTools.</td>
            <td>Происходит автоматический редирект на <code>https://</code>, соединение зашифровано (TLS).</td>
          </tr>
          <tr>
            <td><strong>5. Завершение сессии после выхода</strong></td>
            <td>Войти, нажать «Выйти», затем нажать «Назад» в браузере или повторить старый API-запрос со старым токеном.</td>
            <td>Сессия уничтожена на сервере, при обновлении или API-запросе возвращается <code>401 Unauthorized</code>.</td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    number: 26,
    q1: "Основы автоматизированного тестирования. Преимущества и ограничения.",
    a1: `
      <p><strong>Автоматизированное тестирование</strong> — это использование специальных программ и скриптов, которые сами запускают тесты и сравнивают результат с ожидаемым.</p>
      <h4>Преимущества:</h4>
      <ul>
        <li>Очень высокая скорость: сотни тестов проходят за пару минут.</li>
        <li>Можно запускать хоть ночью, хоть после каждого изменения кода.</li>
        <li>Нет человеческой усталости и невнимательности.</li>
      </ul>
      <h4>Ограничения:</h4>
      <ul>
        <li>Автотесты не могут оценить красоту дизайна и удобство (<button type="button" class="term-link" data-term="usability-testing">Usability</button>).</li>
        <li>Нужны время и навыки программирования, чтобы их написать и потом поддерживать при изменении интерфейса.</li>
        <li>Невыгодно автоматизировать разовые проверки.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Автотест находит только то, что в него заложил человек, а вот «кривую» кнопку, наехавшую на текст, чаще заметит глаз тестировщика.</div>
    `,
    q2: "<button type=\"button\" class=\"term-link\" data-term=\"automation-pyramid\">Пирамида автоматизации тестирования</button> (Test Automation Pyramid). Уровни Unit, API и UI.",
    a2: `
      <p><strong>Пирамида тестирования</strong> показывает, сколько автотестов должно быть на каждом уровне, чтобы тестирование было быстрым и дешёвым:</p>
      <ul>
        <li><strong>Основание — <button type="button" class="term-link" data-term="unit-testing">Unit-тесты</button> (больше всего, ~70%):</strong> проверяют отдельные функции в коде. Они самые быстрые (миллисекунды) и почти не ломаются.</li>
        <li><strong>Середина — API-тесты (~20%):</strong> проверяют логику сервера и запросы без открытия браузера. Быстрые и надёжные.</li>
        <li><strong>Вершина — UI-тесты (~10%):</strong> имитируют клики пользователя в реальном браузере. Они самые медленные и хрупкие, поэтому автоматизируют только самые важные сценарии (логин, покупка).</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Если вместо 100 быстрых Unit-тестов написать 100 браузерных UI-тестов, прогон займёт часы и будет постоянно падать из-за смены дизайна.</div>
    `,
    q3: `<p>Разработайте простой автоматизированный тест на Python с использованием <button type="button" class="term-link" data-term="pytest">Pytest</button>, который проверяет правильность сложения двух чисел. Требования: создать тестовую функцию, выполнить проверку с помощью <code>assert</code>, запустить тест командой <code>pytest</code>, объяснить результат.</p>`,
    a3: `
      <p>Создаём файл <code>test_math.py</code> (в Pytest имена файлов и функций должны начинаться с <code>test_</code>):</p>
      <pre><code># Файл: test_math.py

def add(a, b):
    return a + b

def test_add_numbers():
    # Arrange (подготовка данных)
    x = 5
    y = 7
    # Act (действие)
    result = add(x, y)
    # Assert (проверка результата)
    assert result == 12</code></pre>
      <h4>Запуск теста в терминале:</h4>
      <pre><code>pytest</code></pre>
      <h4>Ожидаемый вывод и объяснение результата:</h4>
      <pre><code>========================= test session starts =========================
collected 1 item

test_math.py .                                                   [100%]

========================== 1 passed in 0.02s ==========================</code></pre>
      <p><strong>Объяснение:</strong> Оператор <code>assert result == 12</code> проверяет истинность условия. Так как <code>5 + 7 == 12</code> истинно, Pytest ставит зелёную точку (<code>.</code>) и выводит <code>1 passed</code>. Если бы функция вернула другое число, Pytest выбросил бы <code>AssertionError</code> и показал статус <code>FAILED</code>.</p>
    `
  },
  {
    number: 27,
    q1: "<button type=\"button\" class=\"term-link\" data-term=\"selenium\">Selenium</button>: назначение, архитектура и основные возможности.",
    a1: `
      <p><strong>Selenium</strong> — это классический инструмент для автоматизации действий в браузере (открытие страниц, клики, ввод текста, проверка элементов).</p>
      <h4>Архитектура (как работает):</h4>
      <p>Ваш код на Python/Java отправляет команды по протоколу WebDriver специальному драйверу (например, <code>chromedriver</code>), а драйвер уже управляет реальным браузером.</p>
      <h4>Основные возможности:</h4>
      <ul>
        <li>Поддерживает почти все браузеры (Chrome, Firefox, Safari, Edge).</li>
        <li>Работает с разными языками программирования (Python, Java, C#, JS).</li>
        <li>Умеет искать элементы по ID, CSS-селекторам и XPath.</li>
      </ul>
      <div class="example-box"><strong>Минус:</strong> Часто нужно вручную настраивать драйвер и прописывать ожидания, чтобы тест не упал, пока страница грузится.</div>
    `,
    q2: "<button type=\"button\" class=\"term-link\" data-term=\"playwright\">Playwright</button>: назначение и преимущества при автоматизации тестирования веб-приложений.",
    a2: `
      <p><strong>Playwright</strong> — это современный фреймворк от Microsoft для автоматизации браузеров, который во многом заменяет Selenium.</p>
      <h4>Главные преимущества Playwright:</h4>
      <ul>
        <li><strong>Автоматическое ожидание (Auto-waiting):</strong> сам ждёт, пока кнопка появится и станет кликабельной — тесты реже падают случайно.</li>
        <li><strong>Не нужны отдельные драйверы:</strong> браузеры устанавливаются одной командой.</li>
        <li><strong>Высокая скорость:</strong> общается с браузером напрямую через WebSocket, а не через лишнюю прослойку.</li>
        <li><strong>Удобная отладка:</strong> есть запись видео, скриншотов и генератор тестов (Codegen).</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> То, что в Selenium требует настройки <code>WebDriverWait</code>, в Playwright работает «из коробки» одной строкой <code>page.click("button")</code>.</div>
    `,
    q3: `<p>Используя <button type="button" class="term-link" data-term="playwright">Playwright</button> с Python, создайте автоматизированный тест, который открывает сайт <code>https://example.com</code>, проверяет заголовок страницы, проверяет наличие заголовка <code>h1</code>, проверяет наличие ссылки на странице и завершает работу браузера.</p>`,
    a3: `
      <h4>1. Установка (если ещё не установлен):</h4>
      <pre><code>pip install playwright
playwright install chromium</code></pre>
      <h4>2. Код автотеста (файл <code>test_example_ui.py</code>):</h4>
      <pre><code>from playwright.sync_api import sync_playwright

def test_example_page():
    with sync_playwright() as p:
        # Запускаем браузер Chromium
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # 1. Открываем сайт
        page.goto("https://example.com")

        # 2. Проверяем заголовок вкладки (title)
        assert "Example Domain" in page.title()

        # 3. Проверяем наличие заголовка h1 и его видимость
        h1 = page.locator("h1")
        assert h1.is_visible()
        assert h1.inner_text() == "Example Domain"

        # 4. Проверяем наличие ссылки на странице
        link = page.locator("a")
        assert link.count() > 0
        assert link.first.is_visible()

        # 5. Завершаем работу браузера
        browser.close()</code></pre>
      <h4>3. Команда запуска:</h4>
      <pre><code>pytest test_example_ui.py</code></pre>
      <p><strong>Объяснение проверок:</strong> <code>page.title()</code> проверяет, что загрузилась нужная страница; <code>locator("h1").is_visible()</code> подтверждает отображение главного заголовка; <code>locator("a").count() &gt; 0</code> гарантирует, что на странице есть ссылка; <code>browser.close()</code> освобождает память.</p>
    `
  },
  {
    number: 28,
    q1: "Управление процессом тестирования ПО. Планирование, организация и контроль тестирования.",
    a1: `
      <p><strong>Управление тестированием</strong> нужно для того, чтобы команда успела проверить продукт в срок, ничего не забыла и могла объективно сказать заказчику, готов ли релиз.</p>
      <ul>
        <li><strong>Планирование:</strong> определяем объём задач, сроки, кто за что отвечает и какие риски есть.</li>
        <li><strong>Организация:</strong> распределяем модули между тестировщиками, настраиваем стенды и баг-трекер (Jira).</li>
        <li><strong>Контроль:</strong> каждый день отслеживаем прогресс по метрикам (сколько тестов пройдено, сколько открытых багов) и корректируем план при задержках.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Если до релиза осталось 2 дня, а пройдено только 50% тестов, руководитель подключает ещё одного тестировщика или оставляет только самые важные проверки.</div>
    `,
    q2: "Основные <button type=\"button\" class=\"term-link\" data-term=\"metrics-qa\">метрики тестирования</button>: Test Coverage, Pass Rate, Fail Rate, Defect Density.",
    a2: `
      <p><strong>Метрики</strong> — это числа, по которым оценивают качество программы и прогресс тестирования:</p>
      <ul>
        <li><strong>Test Coverage (Покрытие тестами):</strong> какая доля требований или кода покрыта тестами (в %).</li>
        <li><strong>Pass Rate:</strong> процент успешно пройденных тестов от общего числа.</li>
        <li><strong>Fail Rate:</strong> процент тестов, завершившихся с ошибкой.</li>
        <li><strong>Defect Density (Плотность дефектов):</strong> сколько багов найдено в одном модуле или на 1000 строк кода (помогает найти самые проблемные места).</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Если в модуле «Оплата» Defect Density в 5 раз выше, чем в «Каталоге» — значит модуль оплаты написан плохо и требует особого внимания.</div>
    `,
    q3: `<p>Команда выполнила 100 тест-кейсов: 80 тестов пройдены, 10 тестов завершились ошибкой, 10 тестов заблокированы. Рассчитайте: <code>Pass Rate</code>, <code>Fail Rate</code>, <code>Blocked Rate</code>. Сделайте вывод и укажите действия команды.</p>`,
    a3: `
      <h4>1. Расчёт метрик (Всего = 100 тест-кейсов):</h4>
      <ul>
        <li><strong>Pass Rate</strong> = (80 / 100) × 100% = <strong>80%</strong></li>
        <li><strong>Fail Rate</strong> = (10 / 100) × 100% = <strong>10%</strong></li>
        <li><strong>Blocked Rate</strong> = (10 / 100) × 100% = <strong>10%</strong></li>
      </ul>
      <h4>2. Вывод о результатах тестирования:</h4>
      <p>Продукт <strong>пока не готов к выпуску</strong>: 10% тестов упали с ошибками (это много), и ещё 10% заблокированы — то есть мы даже не знаем, работают ли эти 10% функций.</p>
      <h4>3. Необходимые действия команды:</h4>
      <ol>
        <li>Выяснить причину <strong>10 заблокированных тестов</strong> (например, не работает тестовый сервис или упала авторизация) и срочно разблокировать их.</li>
        <li>Передать <strong>10 упавших тестов</strong> разработчикам в виде баг-репортов (приоритетно — критические).</li>
        <li>После исправления выполнить <button type="button" class="term-link" data-term="re-testing">Re-testing</button> и пройти заблокированные тесты, чтобы довести <code>Pass Rate</code> до 95–100%.</li>
      </ol>
    `
  },
  {
    number: 29,
    q1: "Понятие <button type=\"button\" class=\"term-link\" data-term=\"cicd\">CI/CD</button>. Основные этапы конвейера непрерывной интеграции и доставки.",
    a1: `
      <p><strong>CI/CD</strong> — это автоматический конвейер, который сам собирает код, запускает тесты и выкладывает обновлённую программу на сервер без ручной рутины.</p>
      <ul>
        <li><strong>CI (Continuous Integration — Непрерывная интеграция):</strong> каждый раз, когда разработчик сохраняет новый код в Git, система сама собирает проект и запускает автотесты.</li>
        <li><strong>CD (Continuous Delivery / Deployment — Непрерывная доставка):</strong> если все тесты прошли, система автоматически готовит сборку и выкладывает её на тестовый или рабочий сервер.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Разработчик сделал <code>git push</code> — и через 3 минуты GitHub Actions сам проверил код и обновил сайт.</div>
    `,
    q2: "Роль тестирования в DevOps. Автоматизация проверок в процессе разработки и выпуска ПО.",
    a2: `
      <p><strong>DevOps</strong> объединяет разработку, тестирование и эксплуатацию в один быстрый процесс. Тестирование в DevOps встроено прямо в конвейер <button type="button" class="term-link" data-term="cicd">CI/CD</button> и работает непрерывно.</p>
      <h4>Роль тестирования в DevOps:</h4>
      <ul>
        <li><strong>Быстрая обратная связь:</strong> программист узнаёт о сломанном тесте через 2 минуты после коммита, а не через неделю.</li>
        <li><strong>Quality Gate (Ворота качества):</strong> если автотесты упали — конвейер останавливается, и сломанный код физически не попадает к пользователям.</li>
        <li><strong>Меньше рутины:</strong> рутинные проверки (Unit, API, Smoke) выполняются роботами автоматически.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Перед выкладкой на сервер автотесты в CI проверяют 50 главных сценариев — если хоть один упал, старая рабочая версия сайта остаётся на месте.</div>
    `,
    q3: `<p>Разработайте упрощённую схему CI/CD-конвейера для веб-приложения, включив этапы: получение исходного кода, сборка, запуск Unit-тестов, запуск Integration/API-тестов, проверка результатов, развёртывание. Объясните, на каком этапе происходит остановка при критической ошибке.</p>`,
    a3: `
      <h4>1. Схема CI/CD-конвейера:</h4>
      <pre><code>[1. Git Checkout] ──▶ [2. Build] ──▶ [3. Unit Tests] ──▶ [4. API / Integration Tests] ──▶ [5. Quality Gate] ──▶ [6. Deploy]
   (Код из Git)       (Сборка)      (Быстрые тесты)         (Тесты БД и API)             (Проверка метрик)      (На сервер)</code></pre>
      <h4>2. Пример конфигурации конвейера (GitHub Actions YAML):</h4>
      <pre><code>name: Web App CI/CD
on: [push]
jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
      - name: 1. Получение исходного кода
        uses: actions/checkout@v4
      - name: 2. Сборка приложения
        run: npm install && npm run build
      - name: 3. Запуск Unit-тестов
        run: pytest tests/unit
      - name: 4. Запуск Integration/API-тестов
        run: pytest tests/api
      - name: 5-6. Проверка результатов и развертывание
        if: success()
        run: echo "Тесты пройдены! Выкладка на сервер..."</code></pre>
      <h4>Где останавливается конвейер при критической ошибке:</h4>
      <p>Конвейер останавливается <strong>сразу на том этапе, где возникла ошибка</strong> (принцип <em>Fail Fast</em>). Если упали Unit-тесты (этап 3) или API-тесты (этап 4), то последующие этапы и особенно <strong>развёртывание (Deploy) не запускаются</strong>, чтобы сломанный код не попал на сервер к пользователям.</p>
    `
  },
  {
    number: 30,
    q1: "Комплексное тестирование программного обеспечения. Взаимосвязь различных видов и уровней тестирования.",
    a1: `
      <p><strong>Комплексное тестирование</strong> — это совместное применение разных уровней и видов проверок, потому что ни один вид тестирования сам по себе не находит 100% ошибок.</p>
      <h4>Как они связаны между собой:</h4>
      <ul>
        <li>Сначала код проверяют на уровне <button type="button" class="term-link" data-term="unit-testing">Unit</button> и <button type="button" class="term-link" data-term="integration-testing">Integration</button> (ловим ошибки логики и связей).</li>
        <li>Затем проверяют всю систему целиком (<button type="button" class="term-link" data-term="system-testing">System</button>): сначала <button type="button" class="term-link" data-term="smoke-testing">Smoke</button>, потом функциональные тесты.</li>
        <li>Параллельно проверяют нефункциональные вещи: <button type="button" class="term-link" data-term="ui">UI</button>, <button type="button" class="term-link" data-term="compatibility-testing">совместимость</button>, <button type="button" class="term-link" data-term="load-testing">нагрузку</button> и <button type="button" class="term-link" data-term="security-testing">безопасность</button>.</li>
        <li>После исправлений проводят <button type="button" class="term-link" data-term="regression-testing">регрессию</button> (часто с помощью автотестов) и финальную приёмку (<button type="button" class="term-link" data-term="acceptance-testing">Acceptance</button>).</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Unit-тесты не увидят дыру в безопасности или тормоза при 1000 пользователях, а нагрузочное тестирование не проверит опечатки в интерфейсе — поэтому их комбинируют.</div>
    `,
    q2: "Организация итогового тестирования программного продукта. Критерии готовности ПО к выпуску.",
    a2: `
      <p><strong>Итоговое тестирование (Release Testing)</strong> проводится перед выкладкой продукта пользователям, чтобы подтвердить его стабильность.</p>
      <h4>Как организуется:</h4>
      <ul>
        <li>Замораживается добавление нового кода (Code Freeze), правят только критические баги.</li>
        <li>Проводится полный регрессионный прогон и проверка на окружении, максимально похожем на реальное.</li>
        <li>Собираются метрики и составляется итоговый отчёт.</li>
      </ul>
      <h4>Критерии готовности к выпуску (Definition of Done / Exit Criteria):</h4>
      <ul>
        <li>Выполнены 100% запланированных тестов, <button type="button" class="term-link" data-term="metrics-qa">Pass Rate</button> &ge; 95%.</li>
        <li>Нет открытых критических и блокирующих дефектов (Blocker / Critical = 0).</li>
        <li>Пройдены проверки производительности и безопасности.</li>
        <li>Заказчик или владелец продукта подтвердил приёмку.</li>
      </ul>
    `,
    q3: `<p>Представьте, что вы входите в команду тестирования нового интернет-магазина. Разработайте краткий план комплексного тестирования, включающий: не менее 3 функциональных тестов, 2 нефункциональных, 2 тестов API, 2 проверок БД, 2 проверок безопасности, 2 автоматизированных тестов. Определите критерии успешного завершения и заключение о готовности.</p>`,
    a3: `
      <p>Сводный план комплексного тестирования интернет-магазина (13 проверок по 6 направлениям):</p>
      <table>
        <thead>
          <tr>
            <th>Направление</th>
            <th>Конкретные проверки</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Функциональные (3)</strong></td>
            <td>1. Регистрация и авторизация пользователя.<br>2. Поиск товара и добавление в корзину.<br>3. Оформление и оплата заказа.</td>
          </tr>
          <tr>
            <td><strong>2. Нефункциональные (2)</strong></td>
            <td>1. <button type="button" class="term-link" data-term="load-testing">Нагрузка</button>: 500 одновременных пользователей, время ответа &le; 2 сек.<br>2. <button type="button" class="term-link" data-term="compatibility-testing">Совместимость</button>: вёрстка в Chrome, Safari и на смартфоне.</td>
          </tr>
          <tr>
            <td><strong>3. Тесты API (2)</strong></td>
            <td>1. <code>GET /api/products</code> возвращает <code>200 OK</code> и валидный JSON.<br>2. <code>POST /api/orders</code> без авторизации возвращает <code>401 Unauthorized</code>.</td>
          </tr>
          <tr>
            <td><strong>4. Проверки БД (2)</strong></td>
            <td>1. После заказа новая запись появилась в таблице <code>Orders</code> с верным <code>user_id</code>.<br>2. Ограничение <code>CHECK (price &gt;= 0)</code> запрещает отрицательную цену товара.</td>
          </tr>
          <tr>
            <td><strong>5. Безопасность (2)</strong></td>
            <td>1. Нельзя открыть чужой заказ по подмене ID в URL (<code>403 Forbidden</code>).<br>2. Сайт работает только по <code>HTTPS</code>, после выхода сессия закрывается.</td>
          </tr>
          <tr>
            <td><strong>6. Автотесты (2)</strong></td>
            <td>1. <strong>Pytest (Unit):</strong> проверка функции расчёта скидки и итога корзины.<br>2. <strong>Playwright (UI):</strong> автотест входа на сайт и добавления товара в корзину.</td>
          </tr>
        </tbody>
      </table>
      <h4>Критерии успешного завершения и заключение:</h4>
      <p><strong>Критерии:</strong> пройдено 100% ключевых сценариев (<code>Pass Rate &ge; 95%</code>), открытых багов <code>Blocker/Critical = 0</code>, API, БД и безопасность без нарушений.<br>
      <strong>Заключение:</strong> при выполнении всех указанных критериев интернет-магазин признаётся стабильным, безопасным и <strong>готовым к выпуску в продакшн</strong>.</p>
    `
  }
];
