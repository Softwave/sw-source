---
title: Pages
layout: blog.html
date: Last Modified
eleventyImport:
  collections: ["page"]
templateEngineOverride: njk
---
<h1>Pages</h1>
<div class="blog2">
A haphazard list of pages and blog posts on this website. 

</br></br>I'm trying to update more frequently this year! <img src="/img/gif/write1.gif"></img>.

<h2 class="nontitle">Pages & Posts</h2>
<img src="/img/div/65.gif"></img>
    
    <ul class="vine-list">
        {%- for page in collections.page | reverse -%}
        <li class="date"><span>{{page.date | dateformat}}</span> - <a href={{ page.url }}>{{page.data.title}}</a></li>
        {%- endfor -%}
    </ul>
    
    </br></br>
        
</div>
