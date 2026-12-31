---
title: Test Page
layout: page.html
permalink: /test/
description: Scratch page for trying out borders, dividers and images.
noindex: true
---

<!-- Not listed on /pages because it has no "page" tag. -->

<style>
/* Borders being tried out. Move one to style.css to use it on other pages. */
.lace {
    margin: 1em 0;
    padding: 1em;
    border-image: url("/img/borders/lace.png") 7 / 7px / 0 round;
    border-width: 7px;
    border-style: solid;
}

/* Same border, drawn at double size */
.lace-big {
    margin: 1em 0;
    padding: 1em;
    border-image: url("/img/borders/lace.png") 7 / 14px / 0 round;
    border-width: 14px;
    border-style: solid;
    image-rendering: pixelated;
}

.test-divider {
    height: 30px;
    margin: 1em 0;
    background: url("/img/gif/bubbles divider.gif") center / auto 30px repeat-x;
}

.test-bg {
    margin: 1em 0;
    padding: 3em 1em;
}

#try-css {
    box-sizing: border-box;
    width: 100%;
    font-family: monospace;
}

#try-box {
    margin: 1em 0;
    padding: 1em;
}
</style>

# Test Page

## Try It

Paste CSS here, either a whole rule or just the lines inside it. The box below updates as you type. Nothing is saved.

<textarea id="try-css" rows="9" spellcheck="false" aria-label="CSS to try">
.anything {
    border-image: url("/img/borders/lace.png") 7 / 7px / 0 round;
    border-width: 7px;
    border-style: solid;
    padding: 20px;
}
</textarea>
<div id="try-box">The quick brown bat jumps over the lazy dolphin.</div>

## Borders

<div class="wigglebroider">
<h1>HTML Ipsum Presents</h1>

<p><strong>Pellentesque habitant morbi tristique</strong> senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante. Donec eu libero sit amet quam egestas semper. <em>Aenean ultricies mi vitae est.</em> Mauris placerat eleifend leo. Quisque sit amet est et sapien ullamcorper pharetra. Vestibulum erat wisi, condimentum sed, <code>commodo vitae</code>, ornare sit amet, wisi. Aenean fermentum, elit eget tincidunt condimentum, eros ipsum rutrum orci, sagittis tempus lacus enim ac dui. <a href="#">Donec non enim</a> in turpis pulvinar facilisis. Ut felis.</p>

<h2>Header Level 2</h2>

<ol>
  <li>Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</li>
  <li>Aliquam tincidunt mauris eu risus.</li>
</ol>

<blockquote><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus magna. Cras in mi at felis aliquet congue. Ut a est eget ligula molestie gravida. Curabitur massa. Donec eleifend, libero at sagittis mollis, tellus est malesuada tellus, at luctus turpis elit sit amet quam. Vivamus pretium ornare est.</p></blockquote>
</div>
<div class="lace-big">lace-big</div>
<div class="wildflower">wildflower</div>
<div class="broider">broider</div>

## Rose Frames

{% assign frames = "rose-frame,rose-frame-2,rose-frame-3,rose-frame-4,rose-frame-5,rose-frame-6" | split: "," %}
{%- for frame in frames %}
<div class="{{ frame }}"><ul><li>{{ frame }}</li><li>two</li><li>three</li><li>four</li></ul></div>
{%- endfor %}

## Flowers

{% assign flowers = "blossom,bluebell,bouquet,corner-bottom-left,corner-bottom-right,corner-top-left,corner-top-right,crest,crest-small,daisy,garland,garland-rose,garland-top,lily,line-diamond,line-rosebuds,line-roses,rose-big,rose-small,rose-stem,rosebud,spray,vine,wreath" | split: "," %}
{%- for flower in flowers %}
<img src="/img/floral/{{ flower }}.png" alt="{{ flower }}" title="{{ flower }}" data-lightbox-ignore="true">
{%- endfor %}

<div class="flower-frame">
<div class="broider">flower-frame around a broider</div>
</div>

## Dividers

<hr>
<hr class="garland">
<div class="test-divider"></div>

## Backgrounds

<div class="test-bg" style="background-image: url('/img/bg/bg2x.gif')">bg2x.gif</div>
<div class="test-bg" style="background-image: url('/img/bg/image43.gif')">image43.gif</div>

## Images

<img src="/img/netscapebuttons/buttonblanks/44.gif" alt="Pink rose button blank">
<img src="/img/netscapebuttons/buttonblanks/46.gif" alt="Moon and stars button blank">
<img src="/img/netscapebuttons/buttonblanks/blank13.gif" alt="Cloudy sky button blank">

<script>
(function () {
  const input = document.getElementById("try-css");
  const box = document.getElementById("try-box");
  function update() {
    const css = input.value.replace(/\/\*[\s\S]*?\*\//g, "");
    const open = css.indexOf("{"), close = css.lastIndexOf("}");
    box.style.cssText = open < 0 ? css : css.slice(open + 1, close > open ? close : undefined);
  }
  input.addEventListener("input", update);
  update();
})();
</script>
