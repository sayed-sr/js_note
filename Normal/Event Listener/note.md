# 📌 JavaScript Events (Complete List by Category)

---

## 🔹 1. Mouse Events

- `click` → when an element is clicked
- `dblclick` → double-click on an element
- `mousedown` → mouse button is pressed
- `mouseup` → mouse button is released
- `mousemove` → pointer moves over an element
- `mouseenter` → pointer enters an element (doesn’t bubble)
- `mouseleave` → pointer leaves an element (doesn’t bubble)
- `mouseover` → pointer enters an element (bubbles)
- `mouseout` → pointer leaves an element (bubbles)
- `contextmenu` → right-click menu appears
- `wheel` → mouse wheel is scrolled

---

## 🔹 2. Keyboard Events

- `keydown` → when a key is pressed
- `keyup` → when a key is released
- `keypress` → when a key producing a character value is pressed (**deprecated**)

---

## 🔹 3. Form / Input Events

- `submit` → form submission
- `reset` → form reset
- `focus` → element gains focus
- `blur` → element loses focus
- `focusin` → like focus (bubbles)
- `focusout` → like blur (bubbles)
- `change` → value of input, select, or textarea changes
- `input` → every time user types in input/textarea
- `invalid` → triggered when form validation fails

---

## 🔹 4. Clipboard Events

- `copy` → user copies content
- `cut` → user cuts content
- `paste` → user pastes content

---

## 🔹 5. Drag & Drop Events

- `drag` → element is being dragged
- `dragstart` → dragging starts
- `dragend` → dragging ends
- `dragenter` → dragged element enters a drop zone
- `dragleave` → dragged element leaves a drop zone
- `dragover` → dragged element is over a drop zone
- `drop` → element is dropped

---

## 🔹 6. Touch Events (Mobile/Touch devices)

- `touchstart` → finger touches screen
- `touchend` → finger is removed
- `touchmove` → finger moves
- `touchcancel` → touch interrupted

---

## 🔹 7. Pointer Events (Modern alternative to mouse/touch)

- `pointerdown` → pointer is pressed
- `pointerup` → pointer released
- `pointermove` → pointer moves
- `pointerover` → pointer enters element
- `pointerout` → pointer leaves element
- `pointerenter` → like mouseenter but for pointer
- `pointerleave` → like mouseleave but for pointer
- `pointercancel` → pointer action canceled

---

## 🔹 8. Window / Document Events

- `load` → page fully loaded
- `DOMContentLoaded` → HTML fully loaded (without images/styles)
- `beforeunload` → before leaving page
- `unload` → page is closed/unloaded
- `resize` → window is resized
- `scroll` → user scrolls
- `error` → error occurs in script or resource

---

## 🔹 9. Media Events (Audio/Video)

- `play` → playback starts
- `pause` → playback paused
- `ended` → media ends
- `volumechange` → volume/mute changes
- `timeupdate` → current playback position changes
- `seeking` → seeking starts
- `seeked` → seeking ends
- `canplay` → media is ready to play
- `canplaythrough` → media can play fully without buffering
- `loadeddata` → data loaded
- `loadedmetadata` → metadata (duration, dimensions) loaded
- `waiting` → waiting for data/buffering
- `progress` → downloading data

---

## 🔹 10. Animation Events (CSS Animations)

- `animationstart` → animation starts
- `animationend` → animation ends
- `animationiteration` → one animation cycle finishes

---

## 🔹 11. Transition Events (CSS Transitions)

- `transitionstart` → transition starts
- `transitionend` → transition ends
- `transitioncancel` → transition canceled

---

## 🔹 12. Other Events

- `hashchange` → URL hash changes (`#about`)
- `popstate` → browser history changes
- `online` → browser goes online
- `offline` → browser goes offline
- `storage` → localStorage/sessionStorage changes
- `message` → message received from `postMessage` or worker
- `visibilitychange` → tab becomes visible/hidden