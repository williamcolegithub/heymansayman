---
layout: page
title: Merch
permalink: /merch/
---
<div class="shop">
  <p class="freeship">Free shipping on all orders <span>United States only</span></p>
  <p class="ride">Extras ride along cheap. Every extra sticker in the same order is $4 off. Every extra tee is $3 off. Stack it up.</p>
  <figure class="item">
    <img src="{{ '/assets/img/redacted-tee.jpg' | relative_url }}" alt="White t-shirt with the Redacted photo printed on the front">
    <figcaption>
      <h2>Redacted tee</h2>
      <p class="price">$25</p>
      <p>The Redacted wall, on a white t-shirt. S to 2XL. Pick a size to toss it in the cart.</p>
      <p class="sizes" aria-label="Pick a tee size">
        <a class="buy" href="{{ site.shop_url }}/api/buy?item=redacted-tee&amp;size=S" data-item="redacted-tee" data-size="S" data-label="S" data-name="Redacted tee" data-price="25" data-off="3">S</a>
        <a class="buy" href="{{ site.shop_url }}/api/buy?item=redacted-tee&amp;size=M" data-item="redacted-tee" data-size="M" data-label="M" data-name="Redacted tee" data-price="25" data-off="3">M</a>
        <a class="buy" href="{{ site.shop_url }}/api/buy?item=redacted-tee&amp;size=L" data-item="redacted-tee" data-size="L" data-label="L" data-name="Redacted tee" data-price="25" data-off="3">L</a>
        <a class="buy" href="{{ site.shop_url }}/api/buy?item=redacted-tee&amp;size=XL" data-item="redacted-tee" data-size="XL" data-label="XL" data-name="Redacted tee" data-price="25" data-off="3">XL</a>
        <a class="buy" href="{{ site.shop_url }}/api/buy?item=redacted-tee&amp;size=2XL" data-item="redacted-tee" data-size="2XL" data-label="2XL" data-name="Redacted tee" data-price="25" data-off="3">2XL</a>
      </p>
    </figcaption>
  </figure>
  <figure class="item">
    <img src="{{ '/assets/img/say-fuck-sticker.jpg' | relative_url }}" alt="Black sticker that says Hey Man, Say Fuck, with heymansayman.org on a yellow strip">
    <figcaption>
      <h2>Hey Man, Say Fuck sticker</h2>
      <p class="price">$10 and up</p>
      <p>Vinyl sticker. Sticks to a laptop, a bumper, or a stop sign we didn't tell you about. Free shipping.</p>
      <p class="sizes" aria-label="Pick a sticker size">
        <a class="buy" href="{{ site.shop_url }}/api/buy?item=say-fuck-sticker&amp;size=3in" data-item="say-fuck-sticker" data-size="3in" data-label="3 inch" data-name="Hey Man, Say Fuck sticker" data-price="10" data-off="4">3 inch $10</a>
        <a class="buy" href="{{ site.shop_url }}/api/buy?item=say-fuck-sticker&amp;size=4in" data-item="say-fuck-sticker" data-size="4in" data-label="4 inch" data-name="Hey Man, Say Fuck sticker" data-price="11" data-off="4">4 inch $11</a>
        <a class="buy" href="{{ site.shop_url }}/api/buy?item=say-fuck-sticker&amp;size=55in" data-item="say-fuck-sticker" data-size="55in" data-label="5.5 inch" data-name="Hey Man, Say Fuck sticker" data-price="12" data-off="4">5.5 inch $12</a>
        <a class="buy" href="{{ site.shop_url }}/api/buy?item=say-fuck-sticker&amp;size=bumper" data-item="say-fuck-sticker" data-size="bumper" data-label="Bumper" data-name="Hey Man, Say Fuck sticker" data-price="17" data-off="4">Bumper $17</a>
      </p>
    </figcaption>
  </figure>
  <aside class="cart" id="cart" hidden aria-label="Your cart">
    <div class="cart-bar">
      <button type="button" class="cart-toggle" aria-expanded="false" aria-controls="cart-list"><span class="cart-sum" aria-live="polite"></span></button>
      <a class="cart-go" href="#">Check out &raquo;</a>
    </div>
    <div class="cart-list" id="cart-list" hidden>
      <ul class="cart-lines"></ul>
      <p class="cart-saved"></p>
      <p class="cart-total"></p>
      <p class="cart-note">Free shipping. United States only.</p>
      <p class="cart-acts"><a class="cart-go big" href="#">Check out &raquo;</a> <button type="button" class="cart-empty">Empty it</button></p>
    </div>
  </aside>
</div>
<script src="{{ '/assets/cart.js' | relative_url }}" defer></script>
