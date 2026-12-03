\# Mahsulot takliflari va yangilanishlar portali



Bitta mahsulot uchun yagona takliflar doskasi va ochiq yangilanishlar (Roadmap \& Changelog) sahifasi.



\## Tizim arxitekturasi (Modulli Monolit)

1\. \*\*Frontend (`frontend/`)\*\*: Takliflar doskasi, o‘xshash g‘oyani qidirish, ovoz berish, ochiq yo‘l xaritasi va jamoa boshqaruv oynasi.

2\. \*\*Backend (`backend/`)\*\*: Biznes qoidalarini bajaruvchi modulli server (`ideas`, `votes`, `merge`, `releases`).

3\. \*\*Ma'lumotlar bazasi (`database/schema.sql`)\*\*: SQLite relyatsion bazasi (`users`, `ideas`, `votes`).



\## Asosiy biznes qoidalari

\- \*\*B01 (Yagona ovoz):\*\* Bitta foydalanuvchi bitta taklifga faqat 1 marta ovoz bera oladi (`UNIQUE(idea\_id, user\_id)`).

\- \*\*B02 (Deduplikatsiya):\*\* Ikkita o‘xshash taklif birlashtirilganda, ikkalasiga ham ovoz bergan foydalanuvchining ovozi \*\*bir marta\*\* sanaladi.

\- \*\*B03 (Relizga bog‘lash):\*\* Funksiya \*Chiqarilgan\* holatiga o‘tkazilgach, tegishli reliz versiyasiga bog‘lanadi va ochiq yangilanishlar sahifasida ko‘rinadi.

