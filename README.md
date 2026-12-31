# instagram-account-connection

Social media posts for Soft Trill (Instagram and Facebook).

- `posts/new-year-2027/`: caption and time for the New Year post. The image is in Canva.
- `posts/week-1/`: 7 images (1080 x 1350) for 2-8 January 2027. `captions.txt` has the captions and posting times (India time).
- `posts/year-end-2026/`: image and caption for 31 December 2026 (source: `design/year-end.js`).
- `posts/week-2/`: 7 images and captions for 9-15 January 2027, for BPOs, loan companies and finance companies.
- `design/`: source for the images. Edit the text in `week-1.js` and `week-2.js`.
- `assets/`: original logo files.

## Rebuild the images

Needs Node.js and Playwright with Chromium.

```
cd design
npm install
node week-1.js ../posts/week-1
node week-2.js ../posts/week-2
```
