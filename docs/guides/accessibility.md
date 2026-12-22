---
title: Accessibility
section: explanation
order: 15
description: What the drawing gives a person who cannot see it or point at it, and where it falls short.
---

## What the package gives

A board is a picture, so what a person who cannot see it hears, and what a person who cannot point at it can do, are the host's to build; the package gives it what it needs to.

- **One label for the drawing.** `boardSvg(state, { title })` gives the SVG `role="img"` and the title as its `aria-label`; with no title the drawing is `aria-hidden`, for a page that says the position some other way. Say the position in words beside it (the demo's status line says whose turn it is, the score and the result, and the move list is an ordered list of every move in plain text).
- **Moves can be played without a pointer.** The engine has no pointer in it. `turnChoices` lists every point or piece that may be played now, `legalPoints` and `pieceMoves` give the squares, and `pointName` names a point as a person says it ("H8"), so a host can offer a list of moves, a text box or arrow keys. The package supplies no keyboard handling of its own.
- **Not by colour alone.** The two sides differ in lightness (black and white stones, dark and light squares), and the last move, the winning line, the legal points and a selected piece are each marked by a shape and not only a colour, on the drawing.
- **Motion.** The drawing has none. The demo fades a stone in over 160 ms only where the visitor has not asked for reduced motion.
- **Colour and contrast.** Every colour of the drawing is a CSS variable (see [Theming](../../README.md#theming--テーマ)), so a page can raise contrast, and the demo follows the browser's light or dark.
- **Touch.** The engine decides nothing about size. The demo's board fits a 390 px phone and its buttons are at least 44 pixels each way, which its browser test holds.
- **Known to fall short.** The demo's board is played by pointer or touch only, and a screen reader hears its board as one image with a label. The Japanese words of the demo and of the command line have not been reviewed by a native reader.
