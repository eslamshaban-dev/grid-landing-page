# Frontend Mentor - Grid landing page solution

This is a solution to the [Grid landing page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/grid-landing-page).

## Table of contents

- [Overview](#overview)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

### Screenshot

![Grid landing page](./screenshot.png)

### Links

- Solution URL: [GitHub repo](https://github.com/eslamshaban-dev/grid-landing-page)
- Live Site URL: [Live site](https://eslamshaban-dev.github.io/grid-landing-page/)

## My process

### Built with

- Semantic HTML5 markup
- CSS Grid
- Flexbox
- Mobile-first workflow
- Vanilla JavaScript (menu toggle)

### What I learned

How to build a responsive layout mobile-first: the base CSS is for small
screens, and media queries add the bigger layouts on top.

I also learned how to open and close a menu with one class.
JavaScript only adds or removes `nav-open` on the `body`,
and CSS decides how the page looks in each state:

```js
function toggleMenu() {
  const isOpen = document.body.classList.toggle("nav-open");

  menuBtn.setAttribute("aria-expanded", isOpen);
  menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}
```

```css
.nav-list {
  opacity: 0;
  visibility: hidden;
  transition:
    opacity 0.3s,
    visibility 0.3s;
}

.nav-open .nav-list {
  opacity: 1;
  visibility: visible;
}
```

`visibility: hidden` matters here: with `opacity: 0` alone,
the hidden links could still be reached with the Tab key.

### Continued development

I want to build more small features with JavaScript, like tabs and a modal,
and keep practicing CSS Grid layouts.

## Author

- GitHub - [eslamshaban-dev](https://github.com/eslamshaban-dev)
- LinkedIn - [Eslam Shaban](https://www.linkedin.com/in/eslamshaban-dev)
