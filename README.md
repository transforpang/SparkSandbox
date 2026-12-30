# SparkSandbox in English

Hands-on math lessons for kids. Move a slider, watch the picture change, and see why the math works.

This is an English version of [SparkSandbox by fyzm-zhang](https://github.com/fyzm-zhang/SparkSandbox). The word problems are rewritten in short, plain US English instead of translated word for word. The original Chinese README is in [README.zh-CN.md](./README.zh-CN.md).

## Lessons

| Lesson | Grade | What it shows |
| --- | --- | --- |
| Clock Lab | 1 | How the hour and minute hands move together |
| Block Bank | 1 | Regrouping when you add and subtract two-digit numbers |
| Chickens and Rabbits | 4 | A classic heads-and-legs logic puzzle |
| Two Gardens | 4 | The distributive property |
| Fraction Windows | 5 | Adding fractions with different denominators |

Grades follow the original Chinese lessons. Schools in the US may teach a topic in a different grade.

The other 29 lessons are still in Chinese, so the app does not show them. Their code is still in `src/modules`. To add one, rewrite it in `src/modules/english/lessons.ts` and put the text of its picture (in `src/engines`) in English too.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes a static site in `dist/`.

## Privacy

Progress and the optional nickname stay in the browser on that device. Nothing is sent anywhere.

## License

[MIT](./LICENSE), the same as the original.
