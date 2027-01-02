# Spark108 Mods

Ветка `neoforge-1.21.1` объединяет моды для Minecraft 1.21.1 и NeoForge. Все подмодули используют одноимённую ветку. Для загрузки AE2Energy, AE2Machines, BoomBox, ChatQuiz, DevelopmentTest, Essentials, KubeJSIntegration и SolarPanel нужен доступ к их приватным репозиториям.

| Мод | Назначение |
| --- | --- |
| [Spark108-Core](https://github.com/Spark108-NeoForgeMods/spark108-core) | Ядро переносит JSON в JSON5, сохраняет комментарии при правках через команды и `setValue` и ограничивает доступ к защищённым файлам списком операторов `allowedNicknames`. Помимо редактора `/cmgr gui` с выбором мода, поиском по содержимому и правкой вложенных настроек, мод предоставляет API выделения областей, тип `StackInteger` и интерфейс `IStackEnergyStorage` для передачи энергии за пределами диапазона `long`. |
| [Spark108-DevelopmentTest](https://github.com/Spark108-NeoForgeMods/Spark108-DevelopmentTest) | Операторы тестового сервера загружают предметы в МЭ-сети AE2, редактируют скрипты и рецепты в русифицированной KubeJS Studio, в том числе настраивают репликацию IC2R через KubeJSIntegration. Поддерживает работу с файлами и конфигурациями с учётом защиты Core и списка запретов в JSON5, проверку групп LuckPerms и статуса оператора. |
| [Spark108-KubeJSIntegration](https://github.com/Spark108-NeoForgeMods/Spark108-KubeJSIntegration) | Через JSON-рецепты датапаков и скрипты KubeJS задаёт точный расход материи или поручает IC2 Refactored рассчитать его по рецептам и указанному составу. Поддерживает запрет сканирования и репликации предметов, в том числе в цифровом репликаторе AE2Machines. |
| [Spark108-AE2Energy](https://github.com/Spark108-NeoForgeMods/Spark108-AE2Energy) | Хранит RF в девяти типах обычных МЭ-ячеек и бесконечной ячейке, передаёт энергию через FE, EU и интерфейс Spark108-Core по сети Applied Energistics 2. Добавляет терминал с зарядным слотом, монитор, излучатель уровня и API для механизмов. |
| [Spark108-AE2Machines](https://github.com/Spark108-NeoForgeMods/Spark108-AE2Machines) | Добавляет четыре тира МЭ-механизмов Ender IO, IC2 Refactored и Advanced Solar Panels с девятью позициями, общими улучшениями и передачей до 512 предметов, а также промышленный спавнер Draconic Evolution, три генератора материи IC2R, совершенный сканер и цифровой репликатор. Расширяет AE2 кабелями на 128–2048 каналов, Мульткрафтером на 3456 шаблонов с доступом через терминал интерфейсов и до девяти операций на процессор, блочными и плоскими поставщиками, контроллерами автокрафта, компонентами процессора и ячейками на 512–4096К и бесконечной ёмкости. |
| [Spark108-SolarPanel](https://github.com/Spark108-NeoForgeMods/Spark108-SolarPanel) | Добавляет 32 солнечные панели с зарядкой предметов для IC2 Refactored, 48 ингредиентов и синтезатор с тремя улучшениями, автоматизацией, голограммой рейтинга игроков или островов и анимацией в мире, руках и инвентаре. Синтезатор объединяет до семи видов панелей, выдаёт EU и RF и подключается к МЭ-сети AE2. |
| [Spark108-AutoEndPortal](https://github.com/Spark108-NeoForgeMods/spark108-autoendportal) | После первой победы над драконом Энда активирует рамки и зарегистрированные области порталов. Победителю можно назначить денежную награду. |
| [Spark108-Models](https://github.com/Spark108-NeoForgeMods/spark108-models) | Добавляет пять декоративных статуй с подсвеченными деталями и общей настройкой крафта в Spark108-Core. В руке и на земле видны миниатюры, а детализация установленных статуй зависит от расстояния и настроек графики. |
| [Spark108-BSAddon](https://github.com/Spark108-NeoForgeMods/Spark108-BSAddon) | Заменяет гардероб Bounce Styles каталогом с поиском по названию и идентификатору, добавляет независимые слоты для крыльев и питомца. Предпросмотр поддерживает шесть режимов движения, поворот, ручной и автоматический масштаб. |
| [Spark108-CarryOnPermissions](https://github.com/Spark108-NeoForgeMods/Spark108-CarryOnPermissions) | Проверяет право игрока в LuckPerms, прежде чем разрешить перенос блоков и существ с помощью Carry On. |
| [Spark108-EconomyApi](https://github.com/Spark108-NeoForgeMods/Spark108-EconomyAPI) | Предоставляет серверный API для балансов и переводов. В редакторе FTB Quests позволяет выбрать сумму награды и валюту встроенного счёта, Magic Coins, SG Economy или SDM Economy. |
| [Spark108-Social](https://github.com/Spark108-NeoForgeMods/Spark108-Social) | Добавляет меню действий при взаимодействии с игроком, переводы валюты и обмен предметами с подтверждением. Через Spark108-Core можно настроить расположение подписей у модели игрока и доступ наблюдателей к взаимодействиям. |
| [Spark108-ChatQuiz](https://github.com/Spark108-NeoForgeMods/Spark108-ChatQuiz) | Проводит викторины в общем чате и награждает первого игрока, ответившего правильно, монетами, предметами или опытом. Команда `/chatquiz editor` открывает редактор вопросов, категорий и наград. |
| [Spark108-BoomBox](https://github.com/Spark108-NeoForgeMods/Spark108-Boombox) | Добавляет переносной проигрыватель MP3 и интернет-радио, который можно установить как блок. Игроки поблизости слышат один и тот же источник. |
| [Spark108-Essentials](https://github.com/Spark108-NeoForgeMods/Spark108-Essentials) | Добавляет команды для домов, варпов, телепортации, управления инвентарём, починки предметов и просмотра сведений об игроках. Поддерживает экономику Spark108 и меню игрока Social. |
| [Spark108-Fixes](https://github.com/Spark108-NeoForgeMods/Spark108-Fixes) | Исправляет синхронизацию экипировки и отрисовку плавильни Tinkers’ Construct, поворот блоков Forestry и совместимость дополнений с IC2. Предотвращает ошибку команд WorldEdit у игроков без WorldEdit CUI и ограничивает автоматическую выдачу из компрессоров Ex Compressum выходными слотами. |
| [[Spark108] SkyBlock](https://github.com/Spark108-NeoForgeMods/Spark108-Skyblock) | Создаёт острова по шаблонам с предпросмотром и правами LuckPerms, поддерживает защиту от пустоты, рейтинг, лимиты блоков, управление командой, климатом и точкой появления, выделение границ через WorldEdit и расширение острова за задания FTB Quests. Приветствует новичков и награждает первых игроков предметами, а при наличии Spark108-EconomyAPI также выдаёт денежные награды и принимает оплату за стартовые острова и расширения. |

## Прямые зависимости

Стрелка ведёт от мода к его зависимости. Сплошная стрелка означает обязательную зависимость, пунктирная — необязательную интеграцию. Внешние моды и плагины выделены зелёным.

```mermaid
flowchart TB
    Core["Spark108-Core"]
    Development["Spark108-DevelopmentTest"] --> Core
    Development -.->|серверные скрипты и данные| KubeJS["KubeJS"]
    Development -.->|русский интерфейс и сетевой редактор| Studio["KubeJS Studio"]
    Development -.->|диалоги Studio| LDLib
    Development -.->|проверка групп| Perms
    Development -.->|выдача предметов в МЭ-сеть| Applied
    Integration["Spark108-KubeJSIntegration"] --> KubeJS
    Development -.->|редактор рецептов репликатора| Integration
    Development -.->|доступность репликатора в Studio| IC2
    Integration -.->|рецепты репликатора| IC2
    Integration -.->|запрет цифровой репликации| Machines
    Energy["Spark108-AE2Energy"] --> Core
    Energy --> Applied["Applied Energistics 2"]
    Energy -.->|обмен EU и зарядка| IC2["IndustrialCraft 2 Refactored"]
    Energy -.->|подсказки| Jade["Jade"]
    Machines["Spark108-AE2Machines"] --> Applied
    Machines --> Core
    Machines --> Energy
    Machines --> EnderIO["Ender IO"]
    Machines -.->|МЭ-механизмы, материя и репликация| IC2
    Machines -.->|молекулярный преобразователь| Solar
    Machines -.->|души и ядра спавнера| Draconic["Draconic Evolution"]
    Panels["Spark108-SolarPanel"] --> Core
    Panels --> IC2
    Panels -.->|подключение МЭ-кабеля| Applied
    Panels -.->|передача RF в МЭ-ячейки| Energy
    Panels -.->|панели аддона| Solar
    Panels -.->|границы и рейтинг островов| Sky
    Portal["Spark108-AutoEndPortal"] --> Core
    Models["Spark108-Models"] --> Core
    BSAddon["Spark108-BSAddon"] --> Bounce["Bounce Styles"]
    BSAddon --> Gecko["GeckoLib"]
    Carry["Spark108-CarryOnPermissions"] --> CarryOn["Carry On"]
    Carry --> Perms["LuckPerms"]
    Social["Spark108-Social"] --> Economy["Spark108-EconomyApi"]
    Social --> Core
    Social --> Perms
    Quiz["Spark108-ChatQuiz"] --> Economy
    Quiz --> Perms
    Quiz --> LDLib["LDLib2"]
    BoomBox["Spark108-BoomBox"]
    Essentials["Spark108-Essentials"] --> Perms
    Essentials -.->|баланс и платежи| Economy
    Essentials -.->|сведения об игроках и доступ к инвентарю| Social
    Fixes["Spark108-Fixes"]
    Sky["[Spark108] SkyBlock"] --> LibX["LibX"]
    Sky -->|Core 1.8.1+ для настроек и списка первых игроков| Core
    Sky -.->|отдельные миры островов| Infiniverse["Infiniverse"]
    Sky -.->|радиус, доступ к меню и шаблонам| Perms
    Sky -.->|оформление меню на клиенте| Elementa["LemonElementa"]
    Sky -.->|границы острова| MapJM["JourneyMap"]
    Sky -.->|выделение границ в NeoForge| WE
    Sky -.->|административные приваты| OPAC["Open Parties and Claims"]
    Sky -.->|покупка островов и расширений, награды| Economy
    Sky -.->|расширение острова за задание| FTBQuests["FTB Quests"]
    Sky -.->|настройка и значок награды| FTBLibrary["FTB Library"]
    Sky -.->|стартовые предметы и выпадение| Curios["Curios"]
    Sky -.->|упоминание команды| MineMention["MineMention"]
    Sky -.->|защита спавна| Cadmus["Cadmus"]
    Sky -.->|задания на поиск структур| Heracles["Heracles"]
    Sky -.->|оформление заданий| Resourceful["Resourceful Lib"]
    Sky -.->|редактор заданий| Olympus["Olympus"]
    Sky -.->|крафт в огне| EnderIO
    Sky -.->|переходы между мирами| Cakes["Teleport Cakes"]

    Core -.->|выделение областей| WE["WorldEdit (NeoForge / Bukkit)"]
    Core -.->|без двойной рамки| CUI["WorldEdit CUI"]
    Portal -.->|выплата награды| Vault["Vault (Bukkit)"]
    Economy -.->|баланс| Magic["Magic Coins"]
    Economy -.->|баланс| SG["SG Economy"]
    Economy -.->|баланс| SDM["SDM Economy"]
    Economy -.->|денежные награды| FTBQuests
    Economy -.->|выбор валюты и суммы| FTBLibrary
    Fixes -.->|экипировка и плавильня| TCon["Tinkers’ Construct"]
    Fixes -.->|направление блоков| Forestry["Forestry"]
    Fixes -.->|проверка канала CUI| WE
    Fixes -.->|выдача из компрессоров| ExCompressum["Ex Compressum"]
    Fixes -.->|проверка извлечения предметов| Balm["Balm"]
    Fixes -.->|API дополнений| IC2
    Fixes -.->|совместимость с IC2| Grav["Gravitation Suite"]
    Fixes -.->|совместимость с IC2| Solar["Advanced Solar Panels"]

    classDef spark fill:#e6f0ff,stroke:#4374b5,color:#143967
    classDef external fill:#e6f6ef,stroke:#388269,color:#165141
    class Core,Development,Integration,Energy,Machines,Panels,Portal,Models,BSAddon,Carry,Economy,Social,Quiz,BoomBox,Essentials,Fixes,Sky spark
    class KubeJS,Studio,Applied,Jade,Bounce,Gecko,CarryOn,Perms,LDLib,LibX,Infiniverse,WE,CUI,Vault,Magic,SG,SDM,TCon,Forestry,ExCompressum,Balm,IC2,Grav,Solar,Curios,MineMention,Cadmus,Heracles,Resourceful,Olympus,EnderIO,Draconic,Cakes,MapJM,OPAC,Elementa,FTBQuests,FTBLibrary external
```

Spark108-BoomBox работает самостоятельно. Spark108-Fixes включает только исправления для обнаруженных совместимых модов.
