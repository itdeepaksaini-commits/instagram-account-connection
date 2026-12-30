# instagram-account-connection

Social media posts for Soft Trill (Instagram and Facebook).

- `posts/new-year-2027/`: caption and time for the New Year post. The image is in Canva.
- `posts/week-1/`: 7 images (1080 x 1350) for 2-8 January 2027. `captions.txt` has the captions and posting times (India time).
- `design/`: source for the week 1 images. Edit the text in `gen.js`.
- `assets/`: original logo files.

## Rebuild the week 1 images

Needs Node.js and Playwright with Chromium.

```
cd design
npm install
node gen.js ../posts/week-1
```
