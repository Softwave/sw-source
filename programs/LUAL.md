---
title: LUAL 
tags: page
date: 2026-12-29
image: /img/fibScreen1.png
description: LUAL is a tiny programming language that compiles to Lua.
permalink: /lual/
icon: /img/gif/sparkles.gif
hideDescription: true
platforms: [Cross-platform]
language: Lua
license: MIT
links:
  - label: Source
    url: https://github.com/Softwave/LUAL
    icon: science_wm.png
---

**Last Updated: 29 December 2026**


LUAL is a tiny programming language that compiles to Lua. 

It has a pleasant, C-like syntax. 

LUAL stands for *The Lua Oriented Algorithmic Language.*

## Sample code 

```rust
struct Player
{
    name;
    hp = 100;
    items = {};

    fn new(name) -> Player { .name = name; }
    fn take(item) -> self { .items[] = item; }
    fn hit(n) -> self { .hp -= n; }
}

fn Player->alive() -> .hp > 0;

let p = Player.new("Ann");
p->take("sword")->take("lamp")->hit(30);

for i, item in ipairs(p.items) {
    print("{i}: {item}");
}

let state = p->alive() ? "alive" : "dead";
print("{p.name} is {state} with {p.hp} hp");

// Floating point division 
print(10 / 3);

// Integer division 
print(10 ~/ 3);
```
