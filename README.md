# Phone Review Ratings

Turns free-text phone reviews into 1–5 star ratings per topic, using
[TypeSafe AI's](https://typesafe.ai) Jev decision model.

Topics: camera, battery, display, design, performance, build quality, value for money.

## Setup (GitHub Codespaces)

The dev container uses `mcr.microsoft.com/devcontainers/typescript-node:26-bookworm`,
so Node.js 26 is already installed.

1. Add a Codespaces secret named `TYPESAFE_API_KEY` and give this repository access
   to it. You can do this in your personal settings (**Settings > Codespaces**) or in
   the repository (**Settings > Secrets and variables > Codespaces**).
2. Open a codespace. The secret is available as an environment variable, so no
   `.env` file is needed.
3. Codespace has postCreateCommand to install all the dependencies.
   Run Install the dependencies if dependencies are added after launching the container:

   ```sh
   npm install
   ```

To check that the key is available, without printing it:

```sh
test -n "$TYPESAFE_API_KEY" && echo "Key is set" || echo "Key is missing"
```

## Input

Put your reviews in `data/phone_reviews.csv` with these columns:

| Column           | Description                 |
| ---------------- | --------------------------- |
| `review_id`      | Unique id of the review     |
| `review_text`    | The review itself           |
| `overall_rating` | Stars given by the reviewer |

Extra columns are ignored.

## Run

```sh
npm start           # rate the reviews
npm run typecheck   # check types (Node runs .ts files without checking them)
```

The output is a table of ratings per review, a summary per topic
(`average`, `count`) and the average overall rating.

## How it works

1. Each review gets two questions per topic: _is it mentioned?_ and
   _how satisfied is the reviewer?_
2. A rating is kept only if the mention probability is at least 0.5.
3. `count` is the number of reviews that mention the topic, and `average`
   covers only those. A topic nobody mentions has an average of `null`.

## Project structure

```
.devcontainer/
  devcontainer.json
src/
  main.ts           runs the steps: load, rate, summarize, print
  topics.ts         topics and the questions sent to Jev
  load-reviews.ts   reads the CSV
  rate-reviews.ts   calls Jev
  summarize.ts      average and count per topic
data/
  phone_reviews.csv
```
