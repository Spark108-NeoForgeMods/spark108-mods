# Spark108 Mods

Моды для Minecraft 1.7.10 с Forge.

| Мод | Назначение |
| --- | --- |
| [Spark108-Core](https://github.com/spark108/spark108-core) | Общая библиотека для работы с JSON-настройками и выделения областей. Позволяет менять настройки прямо в игре через `/cmgr` и показывает границы выделения. |
| [Spark108-CoreChat](https://github.com/spark108/spark108-corechat) | Определяет на сервере канал каждого сообщения и передаёт его клиенту вместе с текстом. Другие моды могут узнать канал через API. |
| [Spark108-ChatGUI](https://github.com/spark108/spark108-chatgui) | Добавляет в клиентский чат общую вкладку «Все» и вкладки каналов CoreChat. Хранит историю каждого канала и отмечает вкладки с непрочитанными сообщениями. |
| [Spark108-AutoEndPortal](https://github.com/spark108/spark108-autoendportal) | После первой победы над драконом Края превращает установленные рамки и заранее выделенные области в действующие порталы. Победителю можно назначить денежную награду. |
| [Spark108-Models](https://github.com/spark108/spark108-models) | Добавляет статуи ледяной драконицы, Владычицы цветения, Канны Камуи и Тору в двух позах. Детализация зависит от расстояния и режима графики, в руке и на земле видны объёмные миниатюры, а крафт всех статуй можно отключить одной настройкой. |
| [Spark108-Stardust](../Spark108-Stardust.git) | Заготовка мода. Отображается в списке модов Forge под именем `[Spark108] Stardust`. |

## Схема зависимостей

Стрелка ведёт от мода к его прямой зависимости. **Сплошная линия** означает обязательную зависимость, **пунктирная** — необязательную интеграцию. Зелёным выделены внешние моды и плагины. Spark108-Models и Spark108-Stardust работают самостоятельно.

```mermaid
flowchart TB
    GUI["Spark108-ChatGUI"] --> Chat["Spark108-CoreChat"]
    Chat --> Core["Spark108-Core"]
    Portal["Spark108-AutoEndPortal"] --> Core
    Models["Spark108-Models"]
    Stardust["Spark108-Stardust"]

    Core -.->|выделение областей| WE["WorldEdit (Forge / Bukkit)"]
    Core -.->|без двойной рамки| CUI["WorldEdit CUI"]
    Portal -..->|выплата награды| Vault["Vault (Bukkit)"]

    classDef spark fill:#e6f0ff,stroke:#4374b5,color:#143967
    classDef external fill:#e6f6ef,stroke:#388269,color:#165141
    class GUI,Chat,Core,Portal,Models,Stardust spark
    class WE,CUI,Vault external
```
