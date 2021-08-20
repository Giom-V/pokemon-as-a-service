/**
 * @license
 * Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
 */

import '@polymer/polymer/polymer-element.js';

const $_documentContainer = document.createElement('template');
$_documentContainer.innerHTML = `<dom-module id="shared-styles">
  <template>
    <style>
      .card {
        margin: 24px;
        padding: 16px;
        color: var(--app-text-color);
        border-radius: 5px;
        background-color: var(--app-drawer-color);
        box-shadow: 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12), 0 3px 1px -2px rgba(0, 0, 0, 0.2);
      }

      .circle {
        display: inline-block;
        width: 64px;
        height: 64px;
        text-align: center;
        color: #555;
        border-radius: 50%;
        background: #ddd;
        font-size: 30px;
        line-height: 64px;
      }

      h1 {
        margin: 16px 0;
        color: var(--h1-color);
        font-size: 22px;
      }

      paper-button {
        background-color: red;
        color: white;
        font-size: 10pt;
        margin-bottom: 24px;
      }

      paper-button[disabled] {
        background-color: #999;
      }

      a {
        color: var(--link-color);
      }

      a:visited {
        color: var(--link-color-visited)
      }

      input {
        background-color: var(--input-bg);
        color: var(--app-text-color);
      }

      span.type.Bug {
        color: var(--type-bug);
      }
      
      span.type.Dark {
        color: var(--type-dark)
      }
      
      span.type.Dragon {
        color: var(--type-dragon);
      }
      
      span.type.Electric {
        color: var(--type-electric);
      }
      
      span.type.Fairy {
        color: var(--type-fairy);
      }
      
      span.type.Fighting {
        color: var(--type-fighting);
      }
      
      span.type.Fire {
        color: var(--type-fire);
      }
      
      span.type.Flying {
        color: var(--type-flying);
      }
      
      span.type.Ghost {
        color: var(--type-ghost);
      }
      
      span.type.Grass {
        color: var(--type-grass);
      }
      
      span.type.Ground {
        color: var(--type-ground);
      }
      
      span.type.Ice {
        color: var(--type-ice);
      }
      
      span.type.Normal {
        color: var(--type-normal);
      }
      
      span.type.Poison {
        color: var(--type-poison);
      }
      
      span.type.Psychic {
        color: var(--type-psychic);
      }
      
      span.type.Rock {
        color: var(--type-rock);
      }
      
      span.type.Steel {
        color: var(--type-steel);
      }
      
      span.type.Water {
        color: var(--type-water);
      }
    </style>
  </template>
</dom-module>`;

document.head.appendChild($_documentContainer.content);
