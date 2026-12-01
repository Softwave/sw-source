---
title: Contact
layout: page.html
tags:
date: 2026-02-25
---

# Contact

I am happy to hear from you! <img src="/img/gif/mail16.gif"> 

I usually respond to messages straight away. Feel free to reach out regarding your questions, comments, suggestions, etc. 

I am also very keen always on opportunities to collaborate. Talk to me about your projects! ![sparkles](../img/gif/sparkles.gif) 

<form class="contact-form" action="https://formsubmit.co/b2ba53ada146c174fcda0bf94bf4761e" method="POST">
    <!-- FormSubmit config -->
    <input type="hidden" name="_subject" value="New message from s0ftwave.net">
    <input type="hidden" name="_next" id="form-next" value="https://s0ftwave.net/Thanks/">
    <input type="hidden" name="_template" value="table">
    <input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off">
    <div class="form-group">
      <div class="form-row">
        <div class="col">
          <input type="text" name="name" class="form-control" placeholder="Full Name" required>
        </div>
        <div class="col">
          <input type="email" name="email" class="form-control" placeholder="Email Address" required>
        </div>
      </div>
    </div>
    <div class="form-group">
      <textarea placeholder="Your Message" class="form-control" name="message" rows="10" required></textarea>
    </div>
    <button type="submit" class="btn btn-lg btn-dark btn-block">Submit Form</button>
  </form>

<script>
  // Redirect to the thanks page on whatever host this is served from (localhost or live)
  document.getElementById("form-next").value = location.origin + "/Thanks/";
</script>
