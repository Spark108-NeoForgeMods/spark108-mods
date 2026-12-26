# Spark108 Mods

Ветка `neoforge-1.21.1` объединяет моды для Minecraft 1.21.1 и NeoForge. Все подмодули используют одноимённую ветку.

| Мод | Назначение |
| --- | --- |
| [Spark108-Core](https://github.com/Spark108-NeoForgeMods/spark108-core) | Общая библиотека для JSON-настроек и выделения областей с отображением границ и точек. Команда `/cmgr gui` открывает редактор серверных конфигураций для изменения отдельных настроек или всего JSON-файла. |
| [Spark108-AutoEndPortal](https://github.com/Spark108-NeoForgeMods/spark108-autoendportal) | После первой победы над драконом Энда активирует рамки и зарегистрированные области порталов. Победителю можно назначить денежную награду. |
| [Spark108-Models](https://github.com/Spark108-NeoForgeMods/spark108-models) | Добавляет пять декоративных статуй с подсвеченными деталями и общей настройкой крафта в Spark108-Core. В руке и на земле видны миниатюры, а детализация установленных статуй зависит от расстояния и настроек графики. |
| [Spark108-CarryOnPermissions](https://github.com/Spark108-NeoForgeMods/Spark108-CarryOnPermissions) | Проверяет право игрока в LuckPerms, прежде чем разрешить перенос блоков и существ с помощью Carry On. |
| [Spark108-EconomyApi](https://github.com/Spark108-NeoForgeMods/Spark108-EconomyAPI) | Предоставляет единый серверный API для балансов и переводов. Поддерживает собственное хранилище и несколько внешних экономических модов. |
| [Spark108-Social](https://github.com/Spark108-NeoForgeMods/Spark108-Social) | Добавляет меню действий при взаимодействии с игроком, переводы валюты и обмен предметами с подтверждением. Через Spark108-Core можно настроить расположение подписей у модели игрока и доступ наблюдателей к взаимодействиям. |
| [Spark108-Fixes](https://github.com/Spark108-NeoForgeMods/Spark108-Fixes) | Исправляет синхронизацию экипировки и отрисовку плавильни Tinkers’ Construct, а также свойства направления у блоков Forestry. Адаптирует Gravitation Suite и Advanced Solar Panels к IC2 без изменения исходных JAR. |

## Прямые зависимости

Стрелка ведёт от мода к его зависимости. Сплошная стрелка означает обязательную зависимость, пунктирная — необязательную интеграцию. Внешние моды и плагины выделены зелёным.

```mermaid
flowchart TB
    Core["Spark108-Core"]
    Portal["Spark108-AutoEndPortal"] --> Core
    Models["Spark108-Models"] --> Core
    Carry["Spark108-CarryOnPermissions"] --> CarryOn["Carry On"]
    Carry --> Perms["LuckPerms"]
    Social["Spark108-Social"] --> Economy["Spark108-EconomyApi"]
    Social --> Core
    Social --> Perms
    Fixes["Spark108-Fixes"]

    Core -.->|выделение областей| WE["WorldEdit (NeoForge / Bukkit)"]
    Core -.->|без двойной рамки| CUI["WorldEdit CUI"]
    Portal -.->|выплата награды| Vault["Vault (Bukkit)"]
    Economy -.->|баланс| Magic["Magic Coins"]
    Economy -.->|баланс| SG["SG Economy"]
    Economy -.->|баланс| SDM["SDM Economy"]
    Fixes -.->|экипировка и плавильня| TCon["Tinkers’ Construct"]
    Fixes -.->|направление блоков| Forestry["Forestry"]
    Fixes -.->|API дополнений| IC2["IndustrialCraft 2 Refactored"]
    Fixes -.->|совместимость с IC2| Grav["Gravitation Suite"]
    Fixes -.->|совместимость с IC2| Solar["Advanced Solar Panels"]

    classDef spark fill:#e6f0ff,stroke:#4374b5,color:#143967
    classDef external fill:#e6f6ef,stroke:#388269,color:#165141
    class Core,Portal,Models,Carry,Economy,Social,Fixes spark
    class CarryOn,Perms,WE,CUI,Vault,Magic,SG,SDM,TCon,Forestry,IC2,Grav,Solar external
```
