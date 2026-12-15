window.TICKETS_1_15 = [
  {
    number: 1,
    q1: "Понятие тестирования программного обеспечения. Основные цели и задачи тестирования.",
    a1: `
      <p><strong>Тестирование ПО</strong> — это процесс проверки программы с целью выяснить, работает ли она так, как ожидается, и найти ошибки до того, как программу получат пользователи.</p>
      <h4>Основные цели тестирования:</h4>
      <ul>
        <li>Найти ошибки (дефекты) на раннем этапе, пока их дёшево исправлять.</li>
        <li>Убедиться, что программа соответствует требованиям заказчика.</li>
        <li>Повысить уверенность в качестве продукта перед выпуском.</li>
        <li>Снизить риски сбоев у реальных пользователей.</li>
      </ul>
      <h4>Основные задачи:</h4>
      <ul>
        <li>Анализ требований и поиск неточностей ещё до написания кода.</li>
        <li>Подготовка проверок (<button type="button" class="term-link" data-term="test-case">тест-кейсов</button> и <button type="button" class="term-link" data-term="checklist">чек-листов</button>).</li>
        <li>Запуск проверок и фиксация найденных ошибок (<button type="button" class="term-link" data-term="bug-report">баг-репортов</button>).</li>
        <li>Повторная проверка после исправлений и оценка готовности продукта.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Перед запуском интернет-магазина тестировщик проверяет, правильно ли считается сумма в корзине и проходит ли оплата, чтобы покупатели не потеряли деньги.</div>
    `,
    q2: "Понятие качества программного обеспечения. Основные характеристики качества ПО.",
    a2: `
      <p><strong>Качество ПО</strong> — это степень, в которой программа удовлетворяет ожиданиям пользователей и требованиям заказчика.</p>
      <h4>Основные характеристики качества (по стандарту ISO 25010):</h4>
      <ul>
        <li><strong>Функциональная пригодность</strong> — программа выполняет все нужные функции без ошибок.</li>
        <li><strong>Производительность</strong> — работает быстро и не зависает под нагрузкой.</li>
        <li><strong>Надёжность</strong> — работает стабильно, не падает и восстанавливается после сбоев.</li>
        <li><strong>Удобство использования (<button type="button" class="term-link" data-term="usability-testing">Usability</button>)</strong> — интерфейс понятен без лишних инструкций.</li>
        <li><strong>Безопасность</strong> — личные данные и пароли надёжно защищены.</li>
        <li><strong>Совместимость</strong> — корректно работает в разных браузерах и на разных устройствах.</li>
        <li><strong>Сопровождаемость и переносимость</strong> — код легко обновлять, а программу можно перенести на другой сервер или ОС.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Если банковское приложение красивое, но открывается 15 секунд и часто вылетает — его качество низкое, потому что страдают производительность и надёжность.</div>
    `,
    q3: `<p>Рассмотрите веб-приложение интернет-магазина. Пользователь может зарегистрироваться, войти в систему, просматривать товары и оформлять заказы.</p>
         <p>Составьте 5 тестовых сценариев (<button type="button" class="term-link" data-term="test-scenario">Test Scenario</button>) для проверки функциональности приложения. Для каждого сценария укажите: название проверки, предварительные условия, шаги выполнения, ожидаемый результат.</p>`,
    a3: `
      <p>Здесь показаны 5 основных <button type="button" class="term-link" data-term="test-scenario">тестовых сценариев</button>, которые покрывают весь ключевой путь покупателя от регистрации до заказа.</p>
      <table>
        <thead>
          <tr>
            <th>№ и название проверки</th>
            <th>Предварительные условия</th>
            <th>Шаги выполнения</th>
            <th>Ожидаемый результат</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Успешная регистрация</strong></td>
            <td>Открыта страница регистрации; email ранее не использовался.</td>
            <td>1. Ввести имя, новый email и пароль.<br>2. Нажать «Зарегистрироваться».</td>
            <td>Аккаунт создан, пользователь вошёл в систему или получил письмо для подтверждения.</td>
          </tr>
          <tr>
            <td><strong>2. Авторизация с верными данными</strong></td>
            <td>Пользователь уже зарегистрирован; открыта страница входа.</td>
            <td>1. Ввести корректный email и пароль.<br>2. Нажать «Войти».</td>
            <td>Происходит вход в личный кабинет, отображается имя пользователя.</td>
          </tr>
          <tr>
            <td><strong>3. Просмотр каталога и карточки товара</strong></td>
            <td>В базе магазина есть минимум 1 активный товар.</td>
            <td>1. Открыть каталог.<br>2. Выбрать категорию и нажать на товар.</td>
            <td>Открывается карточка товара с названием, фото, ценой и кнопкой «В корзину».</td>
          </tr>
          <tr>
            <td><strong>4. Добавление товара в корзину</strong></td>
            <td>Открыта карточка товара в наличии.</td>
            <td>1. Нажать «В корзину».<br>2. Перейти в корзину.</td>
            <td>Товар добавлен, отображается верное количество (1 шт.) и сумма.</td>
          </tr>
          <tr>
            <td><strong>5. Оформление заказа</strong></td>
            <td>Пользователь авторизован; в корзине есть товар.</td>
            <td>1. Нажать «Оформить заказ».<br>2. Указать адрес доставки и способ оплаты.<br>3. Подтвердить заказ.</td>
            <td>Заказ создан, появился его номер, корзина очищена.</td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    number: 2,
    q1: "Роль и обязанности тестировщика в процессе разработки программного обеспечения.",
    a1: `
      <p><strong>Тестировщик (QA-инженер)</strong> — это специалист, который отвечает за контроль качества продукта на всех этапах его создания. Его главная роль — представлять интересы пользователя и вовремя находить проблемы.</p>
      <h4>Основные обязанности:</h4>
      <ul>
        <li>Изучать требования и находить в них логические противоречия ещё до разработки.</li>
        <li>Планировать проверки и писать тестовую документацию (<button type="button" class="term-link" data-term="checklist">чек-листы</button>, <button type="button" class="term-link" data-term="test-case">тест-кейсы</button>).</li>
        <li>Проверять готовые функции на тестовом стенде.</li>
        <li>Оформлять понятные <button type="button" class="term-link" data-term="bug-report">баг-репорты</button> для разработчиков.</li>
        <li>Перепроверять исправленные ошибки (<button type="button" class="term-link" data-term="re-testing">Re-testing</button>) и старый функционал (<button type="button" class="term-link" data-term="regression-testing">Regression</button>).</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Тестировщик видит в макете, что на странице оплаты нет кнопки «Назад», и сообщает об этом дизайнеру ещё до того, как программист начнёт писать код.</div>
    `,
    q2: "Отличия ручного и автоматизированного тестирования.",
    a2: `
      <p><strong>Ручное тестирование</strong> — человек сам кликает по программе, вводит данные и оценивает результат глазами. <strong>Автоматизированное</strong> — проверки выполняет специальный скрипт (код) без участия человека.</p>
      <table>
        <thead>
          <tr>
            <th>Критерий</th>
            <th>Ручное тестирование</th>
            <th>Автоматизированное тестирование</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Кто выполняет</td><td>Человек</td><td>Программа (скрипт на Python, JS, Java)</td></tr>
          <tr><td>Скорость повтора</td><td>Медленно, требует внимания</td><td>Очень быстро, можно запускать хоть 100 раз в день</td></tr>
          <tr><td>Оценка дизайна и удобства</td><td>Легко видит кривые кнопки и неудобство</td><td>Скрипт не оценивает красоту и удобство</td></tr>
          <tr><td>Затраты на старт</td><td>Минимальные — можно проверять сразу</td><td>Нужно время и программист для написания автотестов</td></tr>
          <tr><td>Где лучше применять</td><td>Новые фичи, <button type="button" class="term-link" data-term="usability-testing">Usability</button>, <button type="button" class="term-link" data-term="exploratory-testing">исследовательское тестирование</button></td><td><button type="button" class="term-link" data-term="regression-testing">Регрессия</button>, API, нагрузочные и частые проверки</td></tr>
        </tbody>
      </table>
      <div class="example-box"><strong>Пример:</strong> Новый дизайн кнопки проверяют вручную глазами, а 200 однотипных проверок входа и расчётов запускают автотестами каждую ночь.</div>
    `,
    q3: `<p>Разработайте <button type="button" class="term-link" data-term="checklist">чек-лист</button> для проверки формы регистрации пользователя. Необходимо проверить:</p>
         <ul>
           <li>пустые поля;</li>
           <li>некорректный адрес электронной почты;</li>
           <li>короткий пароль;</li>
           <li>несовпадение паролей;</li>
           <li>корректную регистрацию;</li>
           <li>повторную регистрацию с уже существующим email.</li>
         </ul>`,
    a3: `
      <p>Чек-лист — это компактный список проверок со статусом прохождения. Ниже готовый чек-лист под все 6 условий задания:</p>
      <table>
        <thead>
          <tr>
            <th>№</th>
            <th>Проверка</th>
            <th>Тестовые данные / действие</th>
            <th>Ожидаемый результат</th>
            <th>Статус</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Пустые поля</td>
            <td>Оставить все поля пустыми и нажать «Регистрация»</td>
            <td>Регистрация не проходит, под обязательными полями видны подсказки «Заполните поле».</td>
            <td>[ ] Pass / Fail</td>
          </tr>
          <tr>
            <td>2</td>
            <td>Некорректный email</td>
            <td>Ввести <code>testmail.com</code> или <code>test@</code></td>
            <td>Появляется ошибка «Введите корректный адрес электронной почты».</td>
            <td>[ ] Pass / Fail</td>
          </tr>
          <tr>
            <td>3</td>
            <td>Короткий пароль</td>
            <td>Ввести пароль <code>123</code> (меньше минимума, например 8 символов)</td>
            <td>Появляется ошибка «Пароль должен содержать не менее 8 символов».</td>
            <td>[ ] Pass / Fail</td>
          </tr>
          <tr>
            <td>4</td>
            <td>Несовпадение паролей</td>
            <td>Пароль: <code>Pass12345</code>, Повтор: <code>Pass54321</code></td>
            <td>Форма не отправляется, ошибка «Пароли не совпадают».</td>
            <td>[ ] Pass / Fail</td>
          </tr>
          <tr>
            <td>5</td>
            <td>Корректная регистрация</td>
            <td>Новый email <code>user1@mail.com</code>, совпадающие пароли <code>Pass12345</code></td>
            <td>Пользователь успешно зарегистрирован и перенаправлен в профиль или на страницу подтверждения.</td>
            <td>[ ] Pass / Fail</td>
          </tr>
          <tr>
            <td>6</td>
            <td>Повторная регистрация с тем же email</td>
            <td>Ввести уже существующий <code>user1@mail.com</code></td>
            <td>Регистрация отклонена, сообщение «Пользователь с таким email уже существует».</td>
            <td>[ ] Pass / Fail</td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    number: 3,
    q1: "Понятие жизненного цикла разработки ПО (<button type=\"button\" class=\"term-link\" data-term=\"sdlc\">SDLC</button>). Основные этапы.",
    a1: `
      <p><strong><button type="button" class="term-link" data-term="sdlc">SDLC</button> (Software Development Life Cycle)</strong> — это полный путь создания программы от возникновения идеи до её снятия с поддержки.</p>
      <h4>Основные этапы SDLC:</h4>
      <ol>
        <li><strong>Сбор и анализ требований</strong> — выясняем у заказчика, что должна делать программа.</li>
        <li><strong>Проектирование (Design)</strong> — продумываем архитектуру, базу данных и дизайн экранов.</li>
        <li><strong>Разработка (Coding)</strong> — программисты пишут код.</li>
        <li><strong>Тестирование (Testing)</strong> — проверяем работу программы и исправляем баги.</li>
        <li><strong>Внедрение (Deployment)</strong> — запускаем программу для реальных пользователей.</li>
        <li><strong>Поддержка (Maintenance)</strong> — обновляем продукт и чиним редкие ошибки после запуска.</li>
      </ol>
      <div class="example-box"><strong>Пример:</strong> Создание мобильного банка: сначала пишут ТЗ (требования), затем рисуют экраны, программируют переводы, тестируют безопасность, выкладывают в Google Play и дальше поддерживают.</div>
    `,
    q2: "Понятие жизненного цикла тестирования ПО (<button type=\"button\" class=\"term-link\" data-term=\"stlc\">STLC</button>). Основные этапы.",
    a2: `
      <p><strong><button type="button" class="term-link" data-term="stlc">STLC</button> (Software Testing Life Cycle)</strong> — это последовательность этапов, через которые проходит сама команда тестирования при проверке продукта.</p>
      <h4>Основные этапы STLC:</h4>
      <ol>
        <li><strong>Анализ требований</strong> — изучаем документацию и понимаем, что нужно проверять.</li>
        <li><strong>Планирование тестирования</strong> — составляем <button type="button" class="term-link" data-term="test-plan">Test Plan</button>: сроки, ресурсы, инструменты.</li>
        <li><strong>Разработка тестов</strong> — пишем <button type="button" class="term-link" data-term="test-case">тест-кейсы</button>, <button type="button" class="term-link" data-term="checklist">чек-листы</button> и готовим тестовые данные.</li>
        <li><strong>Настройка тестовой среды</strong> — готовим тестовый сервер, браузеры и базу данных.</li>
        <li><strong>Выполнение тестов</strong> — запускаем проверки и заводим <button type="button" class="term-link" data-term="bug-report">баг-репорты</button>.</li>
        <li><strong>Завершение тестирования</strong> — пишем итоговый отчёт и оцениваем готовность к релизу.</li>
      </ol>
      <div class="example-box"><strong>Пример:</strong> Перед выходом новой версии сайта тестировщик сначала читает описание фичи, затем пишет 15 тест-кейсов, прогоняет их на тестовом сервере и даёт добро на релиз.</div>
    `,
    q3: `<p>Разработайте последовательность действий тестировщика при тестировании нового веб-приложения. Для каждого этапа <button type="button" class="term-link" data-term="stlc">STLC</button> укажите выполняемые действия и ожидаемый результат.</p>`,
    a3: `
      <p>Ниже приведена пошаговая схема действий тестировщика на примере запуска нового веб-приложения по всем 6 этапам STLC:</p>
      <table>
        <thead>
          <tr>
            <th>Этап STLC</th>
            <th>Действия тестировщика</th>
            <th>Ожидаемый результат этапа</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Анализ требований</strong></td>
            <td>Читает ТЗ и макеты, задаёт вопросы аналитику, выделяет непонятные места.</td>
            <td>Понятен список функций, устранены противоречия в требованиях.</td>
          </tr>
          <tr>
            <td><strong>2. Планирование</strong></td>
            <td>Оценивает сроки, выбирает виды проверок и браузеры, оформляет <button type="button" class="term-link" data-term="test-plan">Test Plan</button>.</td>
            <td>Утверждённый тест-план и график тестирования.</td>
          </tr>
          <tr>
            <td><strong>3. Дизайн тестов</strong></td>
            <td>Пишет <button type="button" class="term-link" data-term="test-case">тест-кейсы</button> и <button type="button" class="term-link" data-term="checklist">чек-листы</button>, подготавливает тестовые аккаунты и файлы.</td>
            <td>Готовый набор тест-кейсов (<button type="button" class="term-link" data-term="test-suite">Test Suite</button>) и тестовые данные.</td>
          </tr>
          <tr>
            <td><strong>4. Настройка среды</strong></td>
            <td>Проверяет доступ к тестовому стенду, базе данных и инструментам (Postman, DevTools).</td>
            <td>Рабочее тестовое окружение, готовое к проверкам.</td>
          </tr>
          <tr>
            <td><strong>5. Выполнение тестов</strong></td>
            <td>Проводит <button type="button" class="term-link" data-term="smoke-testing">Smoke</button> и основные тесты, заводит <button type="button" class="term-link" data-term="bug-report">баги</button>, перепроверяет исправления (<button type="button" class="term-link" data-term="re-testing">Re-testing</button>).</td>
            <td>Все тесты пройдены, критические баги найдены и исправлены.</td>
          </tr>
          <tr>
            <td><strong>6. Завершение</strong></td>
            <td>Собирает метрики (процент пройденных тестов, число багов) и пишет отчёт о тестировании.</td>
            <td>Итоговый отчёт (Test Summary Report) и решение о готовности к выпуску.</td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    number: 4,
    q1: "Роль тестирования на различных этапах жизненного цикла разработки ПО.",
    a1: `
      <p>Раньше считалось, что тестируют только готовую программу, но на практике тестирование участвует на каждом этапе <button type="button" class="term-link" data-term="sdlc">SDLC</button> — это называется «ранним тестированием».</p>
      <h4>Как работает тестирование на разных этапах:</h4>
      <ul>
        <li><strong>На этапе требований:</strong> проверка логики, чтобы не программировать ошибочную идею.</li>
        <li><strong>На этапе проектирования:</strong> оценка макетов и архитектуры на удобство и уязвимости.</li>
        <li><strong>На этапе разработки:</strong> программисты пишут <button type="button" class="term-link" data-term="unit-testing">Unit-тесты</button>, а тестировщики готовят сценарии.</li>
        <li><strong>На этапе тестирования:</strong> полная проверка функций, интеграций, скорости и безопасности.</li>
        <li><strong>После выпуска:</strong> быстрая проверка, что на реальном сервере всё запустилось (<button type="button" class="term-link" data-term="smoke-testing">Smoke-тест</button>), и разбор обращений пользователей.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Найти ошибку в тексте требования стоит 5 минут разговора, а исправлять её в уже написанном коде — несколько дней работы.</div>
    `,
    q2: "Модель <button type=\"button\" class=\"term-link\" data-term=\"waterfall\">Waterfall</button> и <button type=\"button\" class=\"term-link\" data-term=\"agile\">Agile</button>: особенности организации тестирования.",
    a2: `
      <p><strong><button type="button" class="term-link" data-term="waterfall">Waterfall</button> (каскад)</strong> — этапы идут строго по очереди, тестирование начинается только после завершения всей разработки. <strong><button type="button" class="term-link" data-term="agile">Agile</button></strong> — продукт делают короткими циклами (спринтами), и тестирование идёт непрерывно вместе с разработкой.</p>
      <table>
        <thead>
          <tr>
            <th>Особенность</th>
            <th>Waterfall</th>
            <th>Agile</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Когда подключается тестировщик</td><td>Ближе к концу проекта, после кода</td><td>С первого дня спринта</td></tr>
          <tr><td>Требования</td><td>Жёстко зафиксированы в ТЗ заранее</td><td>Могут меняться от спринта к спринту</td></tr>
          <tr><td>Документация</td><td>Очень подробная (<button type="button" class="term-link" data-term="test-plan">Test Plan</button>, <button type="button" class="term-link" data-term="test-case">Test Case</button>)</td><td>Лёгкая (чек-листы, короткие сценарии)</td></tr>
          <tr><td>Цена ошибки</td><td>Высокая — баги находят поздно</td><td>Низкая — баги находят сразу в спринте</td></tr>
        </tbody>
      </table>
      <div class="example-box"><strong>Пример:</strong> В Agile каждую пятницу команда показывает рабочую часть приложения, и к этому моменту она уже протестирована.</div>
    `,
    q3: `<p>Команда разрабатывает мобильное приложение для заказа еды. Определите, на каких этапах разработки необходимо проводить тестирование. Составьте таблицу с этапами разработки, видами тестирования и действиями тестировщика.</p>`,
    a3: `
      <p>Для мобильного приложения заказа еды тестирование должно идти на всех ключевых этапах, чтобы к релизу не осталось критических ошибок с оплатой или адресом доставки.</p>
      <table>
        <thead>
          <tr>
            <th>Этап разработки</th>
            <th>Вид тестирования</th>
            <th>Действия тестировщика</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Анализ требований и макетов</strong></td>
            <td>Статическое тестирование (ревью)</td>
            <td>Проверяет ТЗ и макеты экранов: понятны ли статусы заказа, есть ли валидация телефона и адреса.</td>
          </tr>
          <tr>
            <td><strong>2. Написание кода модулей</strong></td>
            <td><button type="button" class="term-link" data-term="unit-testing">Unit</button> и <button type="button" class="term-link" data-term="integration-testing">Integration</button></td>
            <td>Проверяет <button type="button" class="term-link" data-term="api">API</button> меню, корзины и оплаты через <button type="button" class="term-link" data-term="postman">Postman</button>; разработчики гоняют Unit-тесты.</td>
          </tr>
          <tr>
            <td><strong>3. Сборка приложения</strong></td>
            <td><button type="button" class="term-link" data-term="smoke-testing">Smoke</button>, <button type="button" class="term-link" data-term="functional-testing">Функциональное</button>, <button type="button" class="term-link" data-term="ui">UI</button></td>
            <td>Проверяет регистрацию, поиск ресторанов, добавление блюд, применение промокода и оплату на iOS и Android.</td>
          </tr>
          <tr>
            <td><strong>4. Подготовка к релизу</strong></td>
            <td><button type="button" class="term-link" data-term="regression-testing">Регрессионное</button>, <button type="button" class="term-link" data-term="compatibility-testing">совместимость</button>, <button type="button" class="term-link" data-term="load-testing">нагрузка</button></td>
            <td>Проверяет работу на разных версиях iOS/Android, при плохом интернете и перед публикацией в магазины приложений.</td>
          </tr>
          <tr>
            <td><strong>5. Выход в продакшн</strong></td>
            <td>Пост-релизный <button type="button" class="term-link" data-term="smoke-testing">Smoke</button></td>
            <td>Делает контрольный тестовый заказ из реального приложения, чтобы убедиться, что всё работает.</td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    number: 5,
    q1: "Понятие уровней тестирования. <button type=\"button\" class=\"term-link\" data-term=\"unit-testing\">Unit</button>, <button type=\"button\" class=\"term-link\" data-term=\"integration-testing\">Integration</button>, <button type=\"button\" class=\"term-link\" data-term=\"system-testing\">System</button> и <button type=\"button\" class=\"term-link\" data-term=\"acceptance-testing\">Acceptance Testing</button>.",
    a1: `
      <p><strong>Уровни тестирования</strong> — это порядок проверки программы от самых мелких деталей к целому продукту.</p>
      <ul>
        <li><strong><button type="button" class="term-link" data-term="unit-testing">Unit Testing</button> (модульное)</strong> — проверка одной маленькой функции или метода отдельно от остального кода.</li>
        <li><strong><button type="button" class="term-link" data-term="integration-testing">Integration Testing</button> (интеграционное)</strong> — проверка того, как несколько модулей или сервисов работают вместе.</li>
        <li><strong><button type="button" class="term-link" data-term="system-testing">System Testing</button> (системное)</strong> — проверка всей программы целиком на соответствие требованиям.</li>
        <li><strong><button type="button" class="term-link" data-term="acceptance-testing">Acceptance Testing</button> (приёмочное)</strong> — финальная проверка с участием заказчика или пользователей: готов ли продукт к запуску.</li>
      </ul>
      <div class="example-box"><strong>Пример (по аналогии с авто):</strong> Unit — проверка одной свечи зажигания; Integration — проверка двигателя в сборе; System — тест-драйв всей машины; Acceptance — покупатель принимает машину в автосалоне.</div>
    `,
    q2: "Отличия <button type=\"button\" class=\"term-link\" data-term=\"functional-testing\">функционального</button> и <button type=\"button\" class=\"term-link\" data-term=\"non-functional-testing\">нефункционального</button> тестирования.",
    a2: `
      <p><strong>Функциональное тестирование</strong> отвечает на вопрос <em>«ЧТО делает система?»</em> (проверка кнопок, сценариев и логики). <strong>Нефункциональное тестирование</strong> отвечает на вопрос <em>«КАК она это делает?»</em> (скорость, удобство, безопасность, стабильность).</p>
      <table>
        <thead>
          <tr>
            <th>Параметр</th>
            <th>Функциональное</th>
            <th>Нефункциональное</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Что проверяет</td><td>Бизнес-логику и функции</td><td>Качество работы: скорость, защиту, дизайн</td></tr>
          <tr><td>Откуда берут проверки</td><td>Из требований и пользовательских сценариев</td><td>Из нормативов (SLA), стандартов безопасности и UX</td></tr>
          <tr><td>Примеры видов</td><td><button type="button" class="term-link" data-term="smoke-testing">Smoke</button>, <button type="button" class="term-link" data-term="regression-testing">Regression</button>, интеграционное</td><td><button type="button" class="term-link" data-term="load-testing">Нагрузочное</button>, <button type="button" class="term-link" data-term="security-testing">безопасность</button>, <button type="button" class="term-link" data-term="usability-testing">Usability</button></td></tr>
        </tbody>
      </table>
      <div class="example-box"><strong>Пример:</strong> Товар добавился в корзину — это функционально всё ок. Но если он добавлялся 12 секунд — это проблема нефункционального тестирования (производительность).</div>
    `,
    q3: `<p>Для интернет-магазина определите по два примера проверок для каждого уровня:</p>
         <ul>
           <li><button type="button" class="term-link" data-term="unit-testing">Unit Testing</button>;</li>
           <li><button type="button" class="term-link" data-term="integration-testing">Integration Testing</button>;</li>
           <li><button type="button" class="term-link" data-term="system-testing">System Testing</button>;</li>
           <li><button type="button" class="term-link" data-term="acceptance-testing">Acceptance Testing</button>.</li>
         </ul>
         <p>Объясните, какую ошибку позволяет обнаружить каждая проверка.</p>`,
    a3: `
      <p>Каждый уровень ловит свой тип ошибок — от неверной формулы в коде до несоответствия ожиданиям бизнеса.</p>
      <table>
        <thead>
          <tr>
            <th>Уровень</th>
            <th>2 примера проверок</th>
            <th>Какую ошибку позволяет обнаружить</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Unit Testing</strong></td>
            <td>1. Функция расчёта скидки 10%.<br>2. Функция проверки формата email.</td>
            <td>1. Неверную математику (например, вычитает 10 тенге вместо 10%).<br>2. Ошибку в регулярном выражении (пропускает email без «@»).</td>
          </tr>
          <tr>
            <td><strong>Integration Testing</strong></td>
            <td>1. Сохранение заказа в БД после нажатия «Оформить».<br>2. Запрос к платёжному шлюзу и возврат статуса оплаты.</td>
            <td>1. Потерянные поля или сбой записи в таблицу.<br>2. Неверный формат ответа от банка (оплата прошла, а статус «Не оплачен»).</td>
          </tr>
          <tr>
            <td><strong>System Testing</strong></td>
            <td>1. Полный путь: вход → поиск → корзина → заказ.<br>2. Отображение каталога и фильтров на сайте целиком.</td>
            <td>1. Разрыв между страницами (например, после входа очистилась корзина).<br>2. Несовпадение фильтров и списка товаров.</td>
          </tr>
          <tr>
            <td><strong>Acceptance Testing</strong></td>
            <td>1. Заказчик оформляет реальный заказ с промокодом.<br>2. Проверка менеджером магазина отчёта по продажам.</td>
            <td>1. Неудобный сценарий или несоответствие бизнес-правилам.<br>2. Недостающие данные для бухгалтерии и доставки.</td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    number: 6,
    q1: "<button type=\"button\" class=\"term-link\" data-term=\"functional-testing\">Функциональное тестирование</button>: цели, задачи и основные виды.",
    a1: `
      <p><strong>Функциональное тестирование</strong> — это проверка всех заявленных функций программы, чтобы убедиться, что она выполняет бизнес-задачи правильно.</p>
      <h4>Цели и задачи:</h4>
      <ul>
        <li>Проверить, что каждая кнопка, форма и расчёт работают по требованиям.</li>
        <li>Проверить как правильные сценарии (позитивные), так и ошибочные (негативные).</li>
        <li>Убедиться, что данные правильно сохраняются и отображаются.</li>
      </ul>
      <h4>Основные виды:</h4>
      <ul>
        <li><button type="button" class="term-link" data-term="smoke-testing">Smoke Testing</button> — быстрая проверка главных функций.</li>
        <li><button type="button" class="term-link" data-term="regression-testing">Regression Testing</button> — проверка старого функционала после изменений.</li>
        <li><button type="button" class="term-link" data-term="re-testing">Re-testing</button> — проверка исправленного бага.</li>
        <li><button type="button" class="term-link" data-term="integration-testing">Интеграционное</button> и <button type="button" class="term-link" data-term="system-testing">системное</button> тестирование.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Проверка формы перевода денег: при вводе суммы 1000 и номера карты перевод выполняется, а при вводе -500 — блокируется с ошибкой.</div>
    `,
    q2: "<button type=\"button\" class=\"term-link\" data-term=\"non-functional-testing\">Нефункциональное тестирование</button>: цели и основные направления.",
    a2: `
      <p><strong>Нефункциональное тестирование</strong> — это проверка характеристик работы системы, которые не связаны с конкретными кнопками, но сильно влияют на пользователя.</p>
      <h4>Цель:</h4>
      <p>Убедиться, что программа не только «делает то, что нужно», но и работает быстро, удобно, безопасно и стабильно.</p>
      <h4>Основные направления:</h4>
      <ul>
        <li><strong><button type="button" class="term-link" data-term="performance-testing">Performance / Load / Stress</button></strong> — скорость работы и устойчивость под нагрузкой.</li>
        <li><strong><button type="button" class="term-link" data-term="security-testing">Security Testing</button></strong> — защита от взлома и утечек данных.</li>
        <li><strong><button type="button" class="term-link" data-term="usability-testing">Usability Testing</button></strong> — удобство и понятность интерфейса.</li>
        <li><strong><button type="button" class="term-link" data-term="compatibility-testing">Compatibility Testing</button></strong> — работа в разных браузерах и на разных экранах.</li>
        <li><strong>Надёжность и восстановление</strong> — как программа переживает обрыв сети или перезапуск сервера.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Проверка, что онлайн-банк выдерживает 5000 одновременных входов в день зарплаты и передаёт данные только по зашифрованному HTTPS.</div>
    `,
    q3: `<p>Для системы онлайн-банкинга разработайте:</p>
         <ul>
           <li>3 функциональных тестовых сценария;</li>
           <li>3 нефункциональных тестовых сценария.</li>
         </ul>
         <p>Укажите ожидаемые результаты каждой проверки.</p>`,
    a3: `
      <p>Разделение на функциональные (что делает банк) и нефункциональные (насколько он быстрый, безопасный и удобный) сценарии:</p>
      <table>
        <thead>
          <tr>
            <th>Тип</th>
            <th>Сценарий проверки</th>
            <th>Ожидаемый результат</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Функциональный 1</strong></td>
            <td>Перевод денег по номеру карты другого клиента с достаточным балансом.</td>
            <td>Сумма списана у отправителя, зачислена получателю, появилась квитанция.</td>
          </tr>
          <tr>
            <td><strong>Функциональный 2</strong></td>
            <td>Попытка перевода суммы больше текущего остатка на счёте.</td>
            <td>Перевод отклонён, отображается сообщение «Недостаточно средств», баланс не изменился.</td>
          </tr>
          <tr>
            <td><strong>Функциональный 3</strong></td>
            <td>Оплата мобильной связи из раздела «Платежи» с подтверждением SMS-кодом.</td>
            <td>После ввода верного SMS-кода платёж выполнен и появился в истории операций.</td>
          </tr>
          <tr>
            <td><strong>Нефункциональный 1</strong><br>(Производительность)</td>
            <td>Загрузка главной страницы и истории операций при 1000 одновременных пользователей.</td>
            <td>Время ответа сервера не превышает 2 секунд, ошибок нет.</td>
          </tr>
          <tr>
            <td><strong>Нефункциональный 2</strong><br>(Безопасность)</td>
            <td>Проверка бездействия пользователя в личном кабинете в течение 5 минут.</td>
            <td>Сессия автоматически завершается, при любом клике требуется повторный вход.</td>
          </tr>
          <tr>
            <td><strong>Нефункциональный 3</strong><br>(Совместимость / UI)</td>
            <td>Открытие личного кабинета в Chrome на ПК и Safari на смартфоне.</td>
            <td>Все кнопки и суммы отображаются ровно, ничего не обрезается и не наезжает.</td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    number: 7,
    q1: "Понятие тестовой документации. Назначение <button type=\"button\" class=\"term-link\" data-term=\"test-plan\">Test Plan</button> и <button type=\"button\" class=\"term-link\" data-term=\"test-case\">Test Case</button>.",
    a1: `
      <p><strong>Тестовая документация</strong> — это документы, в которых команда фиксирует план проверок, сами тесты и найденные ошибки, чтобы процесс тестирования был прозрачным и воспроизводимым.</p>
      <ul>
        <li><strong><button type="button" class="term-link" data-term="test-plan">Test Plan</button> (Тест-план)</strong> — стратегический документ «как мы будем тестировать весь проект». В нём пишут цели, объём работы, сроки, кто тестирует, какие инструменты нужны и критерии завершения.</li>
        <li><strong><button type="button" class="term-link" data-term="test-case">Test Case</button> (Тест-кейс)</strong> — подробная пошаговая инструкция для одной конкретной проверки: что подготовить, какие шаги нажать и какой результат ожидается.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Test Plan — это «план ремонта квартиры» (сроки, бюджет, что делаем), а Test Case — подробная инструкция «как именно поклеить обои в спальне».</div>
    `,
    q2: "Отличия <button type=\"button\" class=\"term-link\" data-term=\"checklist\">Checklist</button>, <button type=\"button\" class=\"term-link\" data-term=\"test-suite\">Test Suite</button> и <button type=\"button\" class=\"term-link\" data-term=\"test-scenario\">Test Scenario</button>.",
    a2: `
      <p>Эти три понятия отличаются степенью детализации и способом группировки проверок:</p>
      <ul>
        <li><strong><button type="button" class="term-link" data-term="checklist">Checklist</button> (Чек-лист)</strong> — короткий список пунктов «что проверить» без подробных шагов. Используется для быстрого контроля.</li>
        <li><strong><button type="button" class="term-link" data-term="test-scenario">Test Scenario</button> (Тестовый сценарий)</strong> — краткое описание одной сквозной ситуации пользователя (что проверяем в целом).</li>
        <li><strong><button type="button" class="term-link" data-term="test-suite">Test Suite</button> (Набор тестов)</strong> — папка или группа готовых подробных тест-кейсов, объединённых одной темой (например, «Авторизация»).</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Тема «Вход»: в чек-листе — просто пункт «Проверить неверный пароль»; в сценарии — «Пользователь пытается войти с неверным паролем»; в Test Suite — папка с 8 подробными тест-кейсами на все случаи входа.</div>
    `,
    q3: `<p>Создайте один <button type="button" class="term-link" data-term="test-case">Test Case</button> для проверки авторизации пользователя на сайте. В тест-кейсе должны присутствовать: ID, название, предварительные условия, тестовые данные, шаги выполнения, ожидаемый результат, фактический результат, статус выполнения.</p>`,
    a3: `
      <p>Готовый шаблон оформленного тест-кейса со всеми 8 обязательными полями:</p>
      <table>
        <tbody>
          <tr><th style="width: 220px;">ID</th><td><code>TC-AUTH-001</code></td></tr>
          <tr><th>Название</th><td>Успешная авторизация зарегистрированного пользователя</td></tr>
          <tr><th>Предварительные условия</th><td>Пользователь зарегистрирован в системе и не авторизован; открыта страница <code>/login</code>.</td></tr>
          <tr><th>Тестовые данные</th><td>Email: <code>student@example.com</code><br>Пароль: <code>Qwerty123!</code></td></tr>
          <tr><th>Шаги выполнения</th><td>1. Ввести <code>student@example.com</code> в поле «Email».<br>2. Ввести <code>Qwerty123!</code> в поле «Пароль».<br>3. Нажать кнопку «Войти».</td></tr>
          <tr><th>Ожидаемый результат</th><td>Происходит перенаправление в личный кабинет (<code>/profile</code>), отображается имя пользователя и кнопка «Выйти».</td></tr>
          <tr><th>Фактический результат</th><td>Пользователь успешно перенаправлен на страницу <code>/profile</code>, отображается его имя.</td></tr>
          <tr><th>Статус выполнения</th><td><strong>Passed (Пройден)</strong></td></tr>
        </tbody>
      </table>
    `
  },
  {
    number: 8,
    q1: "Структура и содержание тест-плана (<button type=\"button\" class=\"term-link\" data-term=\"test-plan\">Test Plan</button>).",
    a1: `
      <p><strong><button type="button" class="term-link" data-term="test-plan">Test Plan</button></strong> — это документ, который описывает организацию тестирования проекта. Он помогает всей команде одинаково понимать, что и как проверяется.</p>
      <h4>Основные разделы тест-плана (по стандарту IEEE 829):</h4>
      <ul>
        <li><strong>Цель и область тестирования (Scope):</strong> что именно проверяем, а что не входит в проверку.</li>
        <li><strong>Стратегия и виды тестирования:</strong> какие виды тестов применяем (функциональные, API, нагрузка).</li>
        <li><strong>Окружение и инструменты:</strong> браузеры, устройства, программы (Postman, DevTools, Pytest).</li>
        <li><strong>Ресурсы и график:</strong> кто тестирует и к какому сроку.</li>
        <li><strong>Критерии начала и окончания (Entry / Exit Criteria):</strong> когда можно начинать тесты и когда продукт готов к релизу.</li>
        <li><strong>Риски:</strong> что может пойти не так (например, нехватка времени или падение тестового сервера).</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> В критериях окончания часто пишут: «Все тест-кейсы пройдены, и нет открытых критических багов».</div>
    `,
    q2: "Основные требования к качественному тест-кейсу (<button type=\"button\" class=\"term-link\" data-term=\"test-case\">Test Case</button>).",
    a2: `
      <p>Хороший тест-кейс написан так, чтобы <strong>любой другой тестировщик</strong> смог пройти его с первого раза без лишних вопросов.</p>
      <h4>Главные требования к качественному тест-кейсу:</h4>
      <ul>
        <li><strong>Понятность и однозначность:</strong> чёткие формулировки без расплывчатых слов вроде «работает нормально».</li>
        <li><strong>Атомарность:</strong> один тест-кейс проверяет одну конкретную ситуацию, а не всё подряд.</li>
        <li><strong>Воспроизводимость:</strong> есть все нужные предусловия и конкретные тестовые данные.</li>
        <li><strong>Независимость:</strong> тест-кейс не должен ломаться, если до него не запустили другой тест.</li>
        <li><strong>Актуальность:</strong> если кнопка или требование изменились, тест-кейс нужно обновить.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Плохо: «Ввести данные и посмотреть, что всё ок». Хорошо: «Ввести сумму 500, нажать Оплатить — баланс уменьшился на 500».</div>
    `,
    q3: `<p>Разработайте небольшой <button type="button" class="term-link" data-term="test-plan">тест-план</button> для проверки веб-сайта интернет-магазина. Укажите цель тестирования, область проверки, виды тестирования, необходимые ресурсы и критерии завершения тестирования.</p>`,
    a3: `
      <p>Компактный, но полноценный тест-план для интернет-магазина:</p>
      <table>
        <tbody>
          <tr><th style="width: 210px;">1. Цель тестирования</th><td>Убедиться, что покупатель может без ошибок найти товар, добавить его в корзину и оформить заказ перед запуском сайта.</td></tr>
          <tr><th>2. Область проверки (In Scope)</th><td>Регистрация и авторизация, каталог и фильтры, карточка товара, корзина, оформление и оплата заказа.</td></tr>
          <tr><th>Вне области (Out of Scope)</th><td>Панель администратора, интеграция со складом 1С (тестируется отдельно).</td></tr>
          <tr><th>3. Виды тестирования</th><td>• <button type="button" class="term-link" data-term="smoke-testing">Smoke Testing</button> (базовая работоспособность)<br>• <button type="button" class="term-link" data-term="functional-testing">Функциональное тестирование</button> и <button type="button" class="term-link" data-term="ui">UI</button><br>• <button type="button" class="term-link" data-term="compatibility-testing">Кроссбраузерное</button> (Chrome, Firefox, Safari + мобильная версия)<br>• Тестирование <button type="button" class="term-link" data-term="api">API</button> заказов и корзины</td></tr>
          <tr><th>4. Необходимые ресурсы</th><td>• Команда: 2 QA-инженера, 1 разработчик на фиксах<br>• Среда: тестовый стенд (Staging), тестовые карты оплаты<br>• Инструменты: DevTools, Postman, Jira / YouTrack</td></tr>
          <tr><th>5. Критерии завершения</th><td>• Выполнено 100% запланированных тест-кейсов<br>• <button type="button" class="term-link" data-term="metrics-qa">Pass Rate</button> не менее 95%<br>• Нет открытых багов уровня Blocker и Critical</td></tr>
        </tbody>
      </table>
    `
  },
  {
    number: 9,
    q1: "Понятие техник тест-дизайна. Их назначение и преимущества.",
    a1: `
      <p><strong>Техники тест-дизайна</strong> — это специальные методы, которые помогают придумать <strong>минимальное количество тестов</strong>, но при этом проверить максимум ситуаций и найти больше ошибок.</p>
      <h4>Зачем они нужны и какие дают преимущества:</h4>
      <ul>
        <li>Невозможно проверить все миллиарды комбинаций ввода — техники отбирают только самые важные значения.</li>
        <li>Экономят время тестировщика и убирают лишние, повторяющиеся тесты.</li>
        <li>Помогают ничего не забыть (особенно граничные случаи и комбинации условий).</li>
        <li>Делают покрытие тестами системным, а не «наугад».</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Вместо того чтобы проверять возраст 18, 19, 20, 21... до 60 по очереди, техники тест-дизайна позволяют проверить всего несколько ключевых чисел.</div>
    `,
    q2: "Метод <button type=\"button\" class=\"term-link\" data-term=\"equivalence-partitioning\">классов эквивалентности</button>. Принцип работы и примеры применения.",
    a2: `
      <p><strong>Метод классов эквивалентности</strong> делит все возможные данные на группы (классы), внутри которых программа должна вести себя абсолютно одинаково.</p>
      <h4>Принцип работы:</h4>
      <ol>
        <li>Делим все возможные значения на <strong>допустимые</strong> (правильные) и <strong>недопустимые</strong> (ошибочные).</li>
        <li>Если одно значение из группы работает правильно, считается, что и остальные значения из этой же группы сработают так же.</li>
        <li>Берём по одному представителю из каждого класса.</li>
      </ol>
      <div class="example-box"><strong>Пример:</strong> Скидка даётся при заказе от 1000 до 5000 тг. Классы: меньше 1000 (недопустимый/без скидки, берём 500), от 1000 до 5000 (допустимый, берём 2500), больше 5000 (другой класс, берём 7000).</div>
    `,
    q3: `<p>Поле «Возраст» принимает значения от 18 до 60 лет включительно. Определите:</p>
         <ul>
           <li>допустимые классы эквивалентности;</li>
           <li>недопустимые классы эквивалентности;</li>
           <li>минимум по одному тестовому значению для каждого класса;</li>
           <li>ожидаемый результат проверки.</li>
         </ul>`,
    a3: `
      <p>Для диапазона <code>[18; 60]</code> выделяем 1 допустимый класс и 3 основных недопустимых класса (меньше минимума, больше максимума и нечисловой/пустой ввод):</p>
      <table>
        <thead>
          <tr>
            <th>Класс эквивалентности</th>
            <th>Тип класса</th>
            <th>Тестовое значение</th>
            <th>Ожидаемый результат</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>От 18 до 60 включительно</strong></td>
            <td>Допустимый (Valid)</td>
            <td><code>25</code></td>
            <td>Значение принято системой, ошибок нет.</td>
          </tr>
          <tr>
            <td><strong>Меньше 18 (&lt; 18)</strong></td>
            <td>Недопустимый (Invalid)</td>
            <td><code>15</code></td>
            <td>Ошибка: «Возраст должен быть не менее 18 лет».</td>
          </tr>
          <tr>
            <td><strong>Больше 60 (&gt; 60)</strong></td>
            <td>Недопустимый (Invalid)</td>
            <td><code>75</code></td>
            <td>Ошибка: «Возраст должен быть не более 60 лет».</td>
          </tr>
          <tr>
            <td><strong>Нечисловое значение / пусто</strong></td>
            <td>Недопустимый (Invalid)</td>
            <td><code>"abc"</code> или пустое поле</td>
            <td>Ввод заблокирован или выводится ошибка «Введите число от 18 до 60».</td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    number: 10,
    q1: "Метод <button type=\"button\" class=\"term-link\" data-term=\"boundary-value-analysis\">граничных значений</button> (Boundary Value Analysis).",
    a1: `
      <p><strong>Метод граничных значений (BVA)</strong> — это техника проверки данных ровно на границах разрешённого диапазона и на один шаг рядом с ними.</p>
      <h4>Почему это важно:</h4>
      <p>Программисты очень часто ошибаются именно на краях диапазона (например, пишут <code>&gt; 18</code> вместо <code>&gt;= 18</code>). Поэтому по статистике больше всего багов прячется на границах.</p>
      <h4>Как выбирать значения (правило 3 точек на границу):</h4>
      <ul>
        <li>На минимальной границе: <code>min - 1</code>, <code>min</code>, <code>min + 1</code>.</li>
        <li>На максимальной границе: <code>max - 1</code>, <code>max</code>, <code>max + 1</code>.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Если поле принимает числа от 1 до 10, проверяем 0, 1, 2 (нижняя граница) и 9, 10, 11 (верхняя граница).</div>
    `,
    q2: "Отличия метода граничных значений от метода классов эквивалентности.",
    a2: `
      <p>Эти два метода почти всегда применяются вместе, но смотрят на разные места диапазона:</p>
      <ul>
        <li><strong><button type="button" class="term-link" data-term=\"equivalence-partitioning\">Классы эквивалентности</button></strong> проверяют типичные значения <em>внутри</em> каждой группы (например, серединку диапазона).</li>
        <li><strong><button type="button" class="term-link" data-term=\"boundary-value-analysis\">Граничные значения</button></strong> проверяют именно <em>края</em> перехода между группами, где ошибка вероятнее всего.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Для возраста 18–60: классы эквивалентности дадут 15, 30, 70; а граничные значения проверят 17, 18, 19 и 59, 60, 61.</div>
    `,
    q3: `<p>Интернет-магазин предоставляет скидку при покупке от 5 до 20 товаров включительно. Составьте набор тестовых значений для проверки границ диапазона: ниже минимальной, на минимальной, выше минимальной, ниже максимальной, на максимальной, выше максимальной. Укажите ожидаемый результат.</p>`,
    a3: `
      <p>Минимальная граница = <strong>5</strong>, максимальная граница = <strong>20</strong>. Шаг = 1 товар. Получаем 6 обязательных проверок:</p>
      <table>
        <thead>
          <tr>
            <th>Позиция</th>
            <th>Значение</th>
            <th>Ожидаемый результат</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Ниже минимальной границы (<code>min - 1</code>)</td><td><strong>4</strong> товара</td><td>Скидка <strong>НЕ предоставляется</strong> (обычная цена).</td></tr>
          <tr><td>На минимальной границе (<code>min</code>)</td><td><strong>5</strong> товаров</td><td>Скидка <strong>предоставляется</strong>.</td></tr>
          <tr><td>Выше минимальной границы (<code>min + 1</code>)</td><td><strong>6</strong> товаров</td><td>Скидка <strong>предоставляется</strong>.</td></tr>
          <tr><td>Ниже максимальной границы (<code>max - 1</code>)</td><td><strong>19</strong> товаров</td><td>Скидка <strong>предоставляется</strong>.</td></tr>
          <tr><td>На максимальной границе (<code>max</code>)</td><td><strong>20</strong> товаров</td><td>Скидка <strong>предоставляется</strong>.</td></tr>
          <tr><td>Выше максимальной границы (<code>max + 1</code>)</td><td><strong>21</strong> товар</td><td>Скидка <strong>НЕ предоставляется</strong> (или действует другое условие заказа).</td></tr>
        </tbody>
      </table>
    `
  },
  {
    number: 11,
    q1: "<button type=\"button\" class=\"term-link\" data-term=\"decision-table\">Таблицы решений</button> (Decision Table Testing). Назначение и структура.",
    a1: `
      <p><strong>Таблица решений</strong> — это таблица, которая помогает проверить сложную бизнес-логику, когда результат зависит сразу от нескольких условий (Да/Нет).</p>
      <h4>Назначение:</h4>
      <p>Не пропустить ни одной комбинации условий, когда на экране есть несколько галочек, правил или скидок одновременно.</p>
      <h4>Структура таблицы (4 части):</h4>
      <ul>
        <li><strong>Условия (Conditions):</strong> список факторов, которые влияют на результат.</li>
        <li><strong>Значения условий:</strong> комбинации «Да» (T) и «Нет» (F) по столбцам.</li>
        <li><strong>Действия (Actions):</strong> что должна сделать система.</li>
        <li><strong>Результат:</strong> отметка, какое действие сработает для каждого столбца.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Доставка бесплатная, если «Сумма &gt; 5000» ИЛИ «Клиент VIP». Таблица из 4 столбцов проверит все комбинации этих двух условий.</div>
    `,
    q2: "Тестирование <button type=\"button\" class=\"term-link\" data-term=\"state-transition\">переходов состояний</button> (State Transition Testing).",
    a2: `
      <p><strong>Тестирование переходов состояний</strong> — это техника, при которой проверяют, как программа меняет своё состояние после разных событий, и учитывают её «историю» (в каком состоянии она была до этого).</p>
      <h4>Из чего состоит модель:</h4>
      <ul>
        <li><strong>Состояния (States):</strong> в каком положении система сейчас (например, «Активен», «Заблокирован»).</li>
        <li><strong>События/действия (Events):</strong> что делает пользователь (например, «Ввёл неверный пароль»).</li>
        <li><strong>Переходы (Transitions):</strong> в какое состояние переходит система.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Статус заказа в магазине: «Новый» → «Оплачен» → «В доставке» → «Доставлен» (и нельзя перейти из «Доставлен» обратно в «Новый»).</div>
    `,
    q3: `<p>Система блокирует учетную запись после трех неправильных попыток ввода пароля. Разработайте таблицу переходов состояний, в которой отразите: правильный ввод пароля; первую, вторую и третью неправильную попытку; блокировку; попытку входа после блокировки. Определите ожидаемое состояние системы.</p>`,
    a3: `
      <p>Таблица переходов состояний наглядно показывает, как счётчик ошибок переводит аккаунт в состояние <code>Blocked</code>:</p>
      <table>
        <thead>
          <tr>
            <th>№</th>
            <th>Исходное состояние</th>
            <th>Действие (Событие)</th>
            <th>Ожидаемое состояние после действия</th>
            <th>Реакция системы</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Активен (0 ошибок)</td>
            <td>Правильный ввод пароля</td>
            <td><strong>Авторизован</strong> (счётчик = 0)</td>
            <td>Успешный вход в личный кабинет.</td>
          </tr>
          <tr>
            <td>2</td>
            <td>Активен (0 ошибок)</td>
            <td>1-я неправильная попытка</td>
            <td><strong>Активен (1 ошибка)</strong></td>
            <td>Сообщение «Неверный пароль. Осталось 2 попытки».</td>
          </tr>
          <tr>
            <td>3</td>
            <td>Активен (1 ошибка)</td>
            <td>2-я неправильная попытка</td>
            <td><strong>Активен (2 ошибки)</strong></td>
            <td>Сообщение «Неверный пароль. Осталась 1 попытка».</td>
          </tr>
          <tr>
            <td>4</td>
            <td>Активен (2 ошибки)</td>
            <td>3-я неправильная попытка</td>
            <td><strong>Заблокирован (Blocked)</strong></td>
            <td>Учётная запись заблокирована, вход закрыт.</td>
          </tr>
          <tr>
            <td>5</td>
            <td>Заблокирован (Blocked)</td>
            <td>Попытка входа (даже с верным паролем)</td>
            <td><strong>Заблокирован (Blocked)</strong></td>
            <td>Вход запрещён, сообщение «Аккаунт заблокирован, обратитесь в поддержку».</td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    number: 12,
    q1: "<button type=\"button\" class=\"term-link\" data-term=\"regression-testing\">Регрессионное тестирование</button> (Regression Testing): назначение и особенности.",
    a1: `
      <p><strong>Регрессионное тестирование</strong> — это проверка уже работавших функций программы после того, как в код внесли изменения (добавили новую фичу или починили баг).</p>
      <h4>Назначение:</h4>
      <p>Убедиться, что новые правки случайно не сломали старую, уже рабочую функциональность.</p>
      <h4>Особенности:</h4>
      <ul>
        <li>Проводится перед каждым релизом или после крупных изменений.</li>
        <li>Тесты уже готовы заранее — их прогоняют повторно.</li>
        <li>Идеально подходит для автоматизации, потому что проверки повторяются регулярно.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Разработчик обновил страницу профиля, и мы проверяем, что корзина и оформление заказа после этого не сломались.</div>
    `,
    q2: "Повторное тестирование (<button type=\"button\" class=\"term-link\" data-term=\"re-testing\">Re-testing</button>), <button type=\"button\" class=\"term-link\" data-term=\"smoke-testing\">Smoke Testing</button> и их отличия.",
    a2: `
      <p>Все три термина (Re-testing, Regression, Smoke) легко перепутать, но у каждого своя чёткая цель:</p>
      <ul>
        <li><strong><button type="button" class="term-link" data-term="re-testing">Re-testing</button> (Повторное):</strong> проверяем только <em>конкретный баг</em>, который починили. Цель — закрыть баг-репорт.</li>
        <li><strong><button type="button" class="term-link" data-term="smoke-testing">Smoke Testing</button> (Дымовое):</strong> быстрая проверка самых главных функций новой сборки (запускается ли вообще).</li>
        <li><strong><button type="button" class="term-link" data-term="regression-testing">Regression</button> (Регрессионное):</strong> глубокая проверка всего остального функционала, который не должны были задеть.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Вышла новая сборка с фиксом кнопки «Войти»: сначала Smoke (открывается ли сайт), потом Re-testing (работает ли кнопка «Войти»), потом Regression (работают ли поиск и оплата).</div>
    `,
    q3: `<p>После исправления ошибки в форме авторизации необходимо проверить работу приложения. Составьте:</p>
         <ul>
           <li>3 теста для повторной проверки (<button type="button" class="term-link" data-term="re-testing">Re-testing</button>);</li>
           <li>3 теста для <button type="button" class="term-link" data-term="regression-testing">регрессионного тестирования</button>;</li>
           <li>2 теста для <button type="button" class="term-link" data-term="smoke-testing">Smoke Testing</button>.</li>
         </ul>
         <p>Объясните назначение каждой группы проверок.</p>`,
    a3: `
      <p>Разделение проверок после исправления бага в авторизации:</p>
      <h4>1. Smoke Testing (2 теста) — назначение: убедиться, что сайт вообще живой и сборка не «сломана»</h4>
      <ul>
        <li><strong>Smoke-1:</strong> Главная страница и форма входа открываются без ошибки 500.</li>
        <li><strong>Smoke-2:</strong> Авторизация с верным логином и паролем проходит успешно.</li>
      </ul>
      <h4>2. Re-testing (3 теста) — назначение: точечно проверить, что сам баг в форме авторизации исчез</h4>
      <ul>
        <li><strong>Retest-1:</strong> Повторить точные шаги из баг-репорта (например, вход с пробелами в начале email).</li>
        <li><strong>Retest-2:</strong> Проверить вход с неверным паролем — выводится корректная ошибка, сайт не падает.</li>
        <li><strong>Retest-3:</strong> Проверить нажатие кнопки «Войти» при пустых полях — валидация срабатывает.</li>
      </ul>
      <h4>3. Regression Testing (3 теста) — назначение: проверить, что правки в авторизации не задели соседние функции</h4>
      <ul>
        <li><strong>Reg-1:</strong> Работает регистрация нового пользователя.</li>
        <li><strong>Reg-2:</strong> Работает восстановление пароля («Забыли пароль?»).</li>
        <li><strong>Reg-3:</strong> После входа сохраняются товары, добавленные в корзину до авторизации.</li>
      </ul>
    `
  },
  {
    number: 13,
    q1: "<button type=\"button\" class=\"term-link\" data-term=\"exploratory-testing\">Исследовательское тестирование</button> (Exploratory Testing). Основные принципы.",
    a1: `
      <p><strong>Исследовательское тестирование</strong> — это подход, при котором тестировщик одновременно изучает программу, придумывает проверки и сразу их выполняет без заранее написанных тест-кейсов.</p>
      <h4>Основные принципы:</h4>
      <ul>
        <li>Опирается на опыт, логику и интуицию тестировщика.</li>
        <li>Тестирование идёт короткими сессиями (например, 30–60 минут на одну область).</li>
        <li>Каждая найденная странность тут же наталкивает на новую идею проверки.</li>
        <li>Хорошо находит нестандартные баги, о которых не подумали в требованиях.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Тестировщик открывает новую форму поиска и начинает пробовать вводить туда спецсимволы, очень длинный текст или дважды быстро нажимать Enter.</div>
    `,
    q2: "Различия между <button type=\"button\" class=\"term-link\" data-term=\"exploratory-testing\">исследовательским</button>, <button type=\"button\" class=\"term-link\" data-term=\"regression-testing\">регрессионным</button> и <button type=\"button\" class=\"term-link\" data-term=\"re-testing\">повторным</button> тестированием.",
    a2: `
      <table>
        <thead>
          <tr>
            <th>Вид</th>
            <th>Есть ли готовые тесты заранее?</th>
            <th>Главная цель</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>Исследовательское</strong></td><td>Нет, придумываются на ходу</td><td>Найти неожиданные баги и изучить новый функционал</td></tr>
          <tr><td><strong>Регрессионное</strong></td><td>Да, список тестов уже есть</td><td>Убедиться, что старые функции не сломались после изменений</td></tr>
          <tr><td><strong>Повторное (Re-testing)</strong></td><td>Да, шаги из конкретного баг-репорта</td><td>Проверить, что конкретный исправленный баг больше не повторяется</td></tr>
        </tbody>
      </table>
      <div class="example-box"><strong>Пример:</strong> Исследовательское — это «разведка» новой местности без карты; регрессионное — «проверка знакомого маршрута»; повторное — «проверка одной починенной ямы на дороге».</div>
    `,
    q3: `<p>Проведите исследовательское тестирование учебного веб-сайта или его демонстрационной версии. Проверьте навигацию, ссылки, формы, отображение элементов и поведение при некорректном вводе. Зафиксируйте не менее 5 обнаруженных проблем или потенциальных рисков.</p>`,
    a3: `
      <p>Ниже приведён готовый отчёт о сессии <button type="button" class="term-link" data-term="exploratory-testing">исследовательского тестирования</button> демонстрационного учебного веб-сайта (на примере стандартного учебного магазина / формы):</p>
      <table>
        <thead>
          <tr>
            <th>№ и область</th>
            <th>Что проверяли</th>
            <th>Найденная проблема / потенциальный риск</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Навигация и ссылки</strong></td>
            <td>Переходы по всем пунктам верхнего меню и ссылкам в футере.</td>
            <td>Ссылка «Политика конфиденциальности» в футере ведёт на заглушку <code>#</code> или открывает ошибку 404.</td>
          </tr>
          <tr>
            <td><strong>2. Формы (некорректный ввод)</strong></td>
            <td>Ввод пробелов, слишком длинной строки (300 символов) и спецсимволов <code>&lt;script&gt;</code> в поле имени.</td>
            <td>Принимаются одни пробелы как корректное имя; нет ограничения максимальной длины поля (риск падения БД или обрезания текста).</td>
          </tr>
          <tr>
            <td><strong>3. Двойной клик по кнопке</strong></td>
            <td>Быстрое двойное нажатие кнопки «Отправить» / «Оформить заказ».</td>
            <td>Кнопка не блокируется на время запроса — создаётся два одинаковых заказа (дублирование).</td>
          </tr>
          <tr>
            <td><strong>4. Отображение элементов (UI)</strong></td>
            <td>Сужение окна браузера до ширины смартфона (375 px).</td>
            <td>Горизонтальная прокрутка на странице, длинное название товара наезжает на цену.</td>
          </tr>
          <tr>
            <td><strong>5. Работа кнопки «Назад»</strong></td>
            <td>Выход из аккаунта и нажатие кнопки «Назад» в браузере.</td>
            <td>Отображается закешированная страница профиля вместо перенаправления на вход (риск утечки данных на общем ПК).</td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    number: 14,
    q1: "Понятие <button type=\"button\" class=\"term-link\" data-term=\"ui\">пользовательского интерфейса (UI)</button>. Основные направления его тестирования.",
    a1: `
      <p><strong>UI (User Interface)</strong> — это весь внешний вид программы, который видит пользователь: кнопки, поля, текст, картинки, цвета и меню.</p>
      <h4>Основные направления тестирования UI:</h4>
      <ul>
        <li><strong>Визуальное соответствие:</strong> совпадает ли экран с дизайн-макетом.</li>
        <li><strong>Выравнивание и отступы:</strong> элементы не наезжают друг на друга и не уезжают за экран.</li>
        <li><strong>Тексты и шрифты:</strong> нет опечаток, текст не обрезается, все надписи читаемы.</li>
        <li><strong>Состояния элементов:</strong> как выглядит кнопка при наведении, нажатии или когда она неактивна.</li>
        <li><strong>Адаптивность:</strong> корректное отображение на разных размерах экрана.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Если текст на синей кнопке написан тёмно-синим цветом и его невозможно прочитать — это дефект UI.</div>
    `,
    q2: "Понятие <button type=\"button\" class=\"term-link\" data-term=\"usability-testing\">Usability Testing</button>. Критерии удобства использования программного продукта.",
    a2: `
      <p><strong>Usability Testing</strong> — это проверка того, насколько программа понятна, логична и удобна для обычного человека.</p>
      <h4>Главные критерии удобства (Usability):</h4>
      <ul>
        <li><strong>Понятность:</strong> пользователь сразу понимает, куда нажимать, без чтения инструкции.</li>
        <li><strong>Минимум лишних действий:</strong> важную задачу можно решить за 2–3 клика, а не за 10.</li>
        <li><strong>Обратная связь:</strong> после клика видно, что процесс пошёл (крутится загрузка или появилось «Успешно»).</li>
        <li><strong>Понятные ошибки:</strong> вместо «Error 422» написано «Пароль должен быть не короче 8 символов».</li>
        <li><strong>Единообразие:</strong> одинаковые кнопки и цвета работают одинаково на всех страницах.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Если на сайте кнопка «Удалить аккаунт» большая и зелёная, а «Сохранить» — маленькая и серая, пользователь будет путаться — это плохое Usability.</div>
    `,
    q3: `<p>Разработайте <button type="button" class="term-link" data-term="checklist">чек-лист</button> для проверки интерфейса страницы авторизации. Проверьте: наличие и расположение полей, понятность подписей, отображение кнопок, сообщения об ошибках, удобство навигации, отображение на разных размерах экрана.</p>`,
    a3: `
      <p>Готовый чек-лист для проверки UI и Usability страницы входа:</p>
      <table>
        <thead>
          <tr>
            <th>Категория</th>
            <th>Что проверяем</th>
            <th>Ожидаемый результат</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Поля ввода</strong></td>
            <td>Наличие и расположение полей «Email/Логин» и «Пароль».</td>
            <td>Поля выровнены по центру/сетке, не слипаются, пароль скрыт точками (есть иконка «глаз»).</td>
          </tr>
          <tr>
            <td><strong>2. Подписи и подсказки</strong></td>
            <td>Понятность названий полей и placeholder-ов.</td>
            <td>У каждого поля чёткая подпись (например, «Электронная почта», «Пароль»), нет непонятных сокращений.</td>
          </tr>
          <tr>
            <td><strong>3. Кнопки</strong></td>
            <td>Отображение кнопки «Войти» и второстепенных ссылок.</td>
            <td>Главная кнопка «Войти» визуально выделена, текст не обрезан, курсор меняется на «руку» при наведении.</td>
          </tr>
          <tr>
            <td><strong>4. Сообщения об ошибках</strong></td>
            <td>Вид и текст ошибок при неверном вводе.</td>
            <td>Ошибка выделена красным цветом рядом с нужным полем и написана простым языком.</td>
          </tr>
          <tr>
            <td><strong>5. Навигация</strong></td>
            <td>Переход по Tab, Enter, ссылкам «Забыли пароль?» и «Регистрация».</td>
            <td>Клавиша <code>Tab</code> переключает поля по порядку, <code>Enter</code> отправляет форму, ссылки ведут на нужные страницы.</td>
          </tr>
          <tr>
            <td><strong>6. Разные экраны</strong></td>
            <td>Отображение на ПК (1920×1080), ноутбуке (1366×768) и смартфоне (375×667).</td>
            <td>Форма полностью помещается на экране без горизонтальной прокрутки, элементы не перекрывают друг друга.</td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    number: 15,
    q1: "<button type=\"button\" class=\"term-link\" data-term=\"compatibility-testing\">Тестирование совместимости</button> (Compatibility Testing). Основные виды.",
    a1: `
      <p><strong>Тестирование совместимости</strong> — это проверка того, что программа одинаково хорошо работает в разных программных и аппаратных условиях.</p>
      <h4>Основные виды:</h4>
      <ul>
        <li><strong>Кроссбраузерное:</strong> проверка сайта в разных браузерах (Chrome, Firefox, Safari, Edge).</li>
        <li><strong>Кроссплатформенное:</strong> проверка на разных ОС (Windows, macOS, Android, iOS).</li>
        <li><strong>Аппаратное:</strong> работа на устройствах с разным экраном, памятью и процессором (бюджетный и флагманский телефон).</li>
        <li><strong>Обратная совместимость:</strong> новая версия программы корректно открывает старые файлы или работает со старыми версиями ОС.</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> Кнопка оплаты отлично работает в Google Chrome на Windows, но в Safari на iPhone не нажимается — это ошибка совместимости.</div>
    `,
    q2: "Адаптивность веб-приложений и особенности тестирования на различных устройствах и браузерах.",
    a2: `
      <p><strong>Адаптивность</strong> — это способность сайта автоматически подстраивать расположение блоков, шрифтов и картинок под размер экрана устройства.</p>
      <h4>Особенности тестирования на разных устройствах и браузерах:</h4>
      <ul>
        <li>На ПК работают мышкой (есть наведение <code>hover</code>), а на телефоне — пальцем (нужны достаточно крупные кнопки).</li>
        <li>На мобильных экранах важно проверять, не появляется ли горизонтальная прокрутка и не перекрывает ли клавиатура поля ввода.</li>
        <li>Разные браузеры используют разные движки (Blink, WebKit, Gecko), поэтому верстка и даты/шрифты могут выглядеть чуть иначе.</li>
        <li>Для проверки используют как реальные устройства, так и режим эмуляции в браузере (Chrome DevTools).</li>
      </ul>
      <div class="example-box"><strong>Пример:</strong> На широком мониторе меню показано одной строкой, а на смартфоне оно должно сворачиваться в кнопку-«бургер» (☰).</div>
    `,
    q3: `<p>Составьте матрицу совместимости для веб-сайта. Предусмотрите проверку минимум в трех браузерах и на двух типах устройств. Укажите проверяемые параметры и ожидаемые результаты.</p>`,
    a3: `
      <p>Матрица совместимости для веб-сайта (3 браузера × 2 типа устройств = 6 конфигураций):</p>
      <table>
        <thead>
          <tr>
            <th>Устройство / ОС</th>
            <th>Браузер</th>
            <th>Проверяемые параметры</th>
            <th>Ожидаемый результат</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>ПК (Windows 11, 1920×1080)</td>
            <td>Google Chrome</td>
            <td>Вёрстка шапки, формы входа, загрузка картинок, работа JS-кнопок.</td>
            <td>Все элементы выровнены, формы отправляются, ошибок в консоли нет.</td>
          </tr>
          <tr>
            <td>ПК (Windows 11, 1366×768)</td>
            <td>Mozilla Firefox</td>
            <td>Отображение шрифтов, выпадающих списков, модальных окон.</td>
            <td>Модальные окна по центру, списки открываются корректно.</td>
          </tr>
          <tr>
            <td>ПК (macOS, 1440×900)</td>
            <td>Safari</td>
            <td>Поля дат, CSS-анимации, отправка форм и куки.</td>
            <td>Анимации плавные, авторизация сохраняется.</td>
          </tr>
          <tr>
            <td>Смартфон (Android, 390×844)</td>
            <td>Chrome Mobile</td>
            <td>Бургер-меню, размер кнопок для нажатия пальцем, отсутствие горизонтального скролла.</td>
            <td>Меню открывается по тапу, страница прокручивается только вертикально.</td>
          </tr>
          <tr>
            <td>Смартфон (iOS, 375×667)</td>
            <td>Safari Mobile</td>
            <td>Ввод текста в поля (клавиатура не закрывает кнопку), масштаб шрифта.</td>
            <td>При фокусе экран плавно скроллится, кнопка «Отправить» видна.</td>
          </tr>
          <tr>
            <td>Планшет (iPadOS / Android)</td>
            <td>Safari / Chrome</td>
            <td>Поворот экрана (портретная и альбомная ориентация).</td>
            <td>Сетка товаров аккуратно перестраивается при повороте экрана.</td>
          </tr>
        </tbody>
      </table>
    `
  }
];
