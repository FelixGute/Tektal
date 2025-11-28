---
title: "Test"
date: "20124-01-10"
---

Du ska skapa ett användargränssnitt utifrån följande information. Du har lite exempeldata och vilka vyer som ska skapas. Tillsammans har vi skapat några grundläggande designelement och det är upp till dig att skapa en design för varje vy. Din tid för varje sak är väldigt begränsad.

```js
let myElement = document.getElementById("name");
myElement.textContent = "Felix";
```

> [!NOTE] General Kenobi!
> Hello there!

# Data

## Users

| id  | name    | email               | player_color |
| --- | ------- | ------------------- | ------------ |
| 1   | Alice   | alice@example.com   | blue         |
| 2   | Bob     | bob@example.com     | purple red   |
| 3   | Charlie | charlie@example.com | red black    |
| 4   | David   | david@example.com   | green        |
| 5   | Eve     | eve@example.com     | yellow       |

## Board games

| id  | name              | genre           | mechanic            | rating  |
| --- | ----------------- | --------------- | ------------------- | ------- |
| 1   | Catan             | Strategy        | Resource Management | 4       |
| 2   | Pandemic          | Cooperative     | Pandemic            | 5       |
| 3   | Codenames         | Party           | Word Association    | 4       |
| 4   | Ticket to Ride    | Strategy        | Route Building      | 4       |
| 5   | Monopoly          | Family          | Economic            | 2       |
| 6   | Terraforming Mars | Science Fiction | Engine Building     | 5       |
| 7   | Gloomhaven        | Fantasy         | Dungeon Crawler     | unrated |
| 8   | Wingspan          | Nature          | Card Drafting       | 4       |

## Sessions

| id  | game_id | date       | score                                   | winner            | note                              |
| --- | ------- | ---------- | --------------------------------------- | ----------------- | --------------------------------- |
| 1   | 1       | 2024-01-01 | Alice: 10 Bob: 8 Charlie: 6             | Alice             |                                   |
| 2   | 2       | 2024-01-02 | Alice: 1 Bob: 1 Charlie: 1              | Alice Bob charlie | Månad: Januari                    |
| 3   | 3       | 2024-01-03 | Alice: 1 Bob: 1 Charlie: 0 David: 0     | Alice Bob         | Alice och Charlie var spymasters. |
| 4   | 4       | 2024-01-04 | Alice: 12 David: 10 Eve: 11             | Alice             |                                   |
| 5   | 5       | 2024-01-05 | Bob: 15 David: 14 Eve: 13               | Bob               |                                   |
| 6   | 6       | 2024-01-06 | Charlie: 20 David: 18 Eve: 19           | Charlie           |                                   |
| 7   | 8       | 2024-01-07 | Alice: 70 Charlie: 80 David: 75 Eve: 82 | Eve               |                                   |
| 8   | 8       | 2024-01-07 | Alice: 75 Charlie: 71 David: 75 Eve: 74 | David             | David fick revansch.              |

# Vyer

## Spellista

Lista samtliga spel. Bestäm vad för information som är relevant när man letar i listan.

## Individuellt spel

När man tittar på ett spel ska man se information om spelet samt sessioner man spelat.
Dessutom ska man kunna lägga till en ny spelsession på ett enkelt sätt från denna vyn.

## Session

En individuell session ska visa vilka som var med i sessionen och information om sessionen.

## Individuell användaren

Denna vy ska visa information om användaren samt en lista på sessioner där användaren var med.
