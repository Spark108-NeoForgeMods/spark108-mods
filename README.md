# Spark108 Mods

Ветка `1.21.1` объединяет моды для Minecraft 1.21.1 и NeoForge. Для Spark108-Core, Spark108-AutoEndPortal и Spark108-Models используется ветка `1.21.1`. Проекты из организации Spark108-NeoForgeMods подключены из веток `neoforge-1.21.1`.

| Мод | Назначение |
| --- | --- |
| [Spark108-Core](https://github.com/spark108/spark108-core) | Общая библиотека для JSON-настроек и выделения областей. Команда `/cmgr` управляет настройками, а клиент показывает границы и точки выделения. |
| [Spark108-AutoEndPortal](https://github.com/spark108/spark108-autoendportal) | После первой победы над драконом Энда активирует рамки и зарегистрированные области порталов. Победителю можно назначить денежную награду. |
| [Spark108-Models](https://github.com/spark108/spark108-models) | Добавляет пять декоративных статуй с подсвеченными деталями. В руке и на земле видны миниатюры, а детализация установленных статуй зависит от расстояния и настроек графики. |
| [Spark108-CarryOnPermissions](https://github.com/Spark108-NeoForgeMods/Spark108-CarryOnPermissions) | Проверяет право игрока в LuckPerms, прежде чем разрешить перенос блоков и существ с помощью Carry On. |
| [Spark108-EconomyApi](https://github.com/Spark108-NeoForgeMods/Spark108-EconomyAPI) | Предоставляет единый серверный API для балансов и переводов. Поддерживает собственное хранилище и несколько внешних экономических модов. |
| [Spark108-Social](https://github.com/Spark108-NeoForgeMods/Spark108-Social) | Добавляет меню действий при взаимодействии с игроком, переводы валюты и обмен предметами с подтверждением. Через API можно выводить подписи рядом с моделью игрока. |

## Прямые зависимости

Стрелка ведёт от мода к его зависимости. Сплошная стрелка означает обязательную зависимость, пунктирная — необязательную интеграцию. Внешние моды и плагины выделены зелёным. Spark108-Models работает самостоятельно.

```mermaid
flowchart TB
    Core["Spark108-Core"]
    Portal["Spark108-AutoEndPortal"] --> Core
    Models["Spark108-Models"]
    Carry["Spark108-CarryOnPermissions"] --> CarryOn["Carry On"]
    Carry --> Perms["LuckPerms"]
    Social["Spark108-Social"] --> Economy["Spark108-EconomyApi"]
    Social --> Perms

    Core -.->|выделение областей| WE["WorldEdit (NeoForge / Bukkit)"]
    Core -.->|без двойной рамки| CUI["WorldEdit CUI"]
    Portal -.->|выплата награды| Vault["Vault (Bukkit)"]
    Economy -.->|баланс| Magic["Magic Coins"]
    Economy -.->|баланс| SG["SG Economy"]
    Economy -.->|баланс| SDM["SDM Economy"]

    classDef spark fill:#e6f0ff,stroke:#4374b5,color:#143967
    classDef external fill:#e6f6ef,stroke:#388269,color:#165141
    class Core,Portal,Models,Carry,Economy,Social spark
    class CarryOn,Perms,WE,CUI,Vault,Magic,SG,SDM external
```
