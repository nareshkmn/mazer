# Grid test bench

A customization of the [Mazer Bootstrap 5 dashboard](https://github.com/zuramai/mazer) for the KeshavSoft front-end assessment. The home page compares fixed and adaptive PI controllers during four simulated grid conditions. The eight example readings are illustrative, not experimental measurements.

## Run locally

Use Node.js 20 and Yarn Classic with the included lockfile.

```sh
yarn install --frozen-lockfile
yarn dev
```

Open the local address printed by Vite. For a production preview, run `yarn build` followed by `yarn preview`.

## What changed

The original home page displayed profile statistics. Its replacement inherits the same Nunjucks master layout, Bootstrap components and sidebar. A summary, a settling-time chart and a scrollable table share the same scenario and outcome filters. Reset clears both filters.

## How it works

The files for the dashboard are in `src/assets/static/grid/`. The browser fetches `data.json` when the page loads. Each record specifies a run ID, scenario, controller, settling time and target in milliseconds. A run passes when it settles at or before its target. For each selection, `app.mjs` filters the records and calculates the mean settling time for each scenario. The chart keeps a consistent scale when switching filters. `dashboard.mjs` updates the DOM and reports loading, empty selections and data errors.

## Check the results

Run `node src/assets/static/grid/test.mjs` for the data checks. The initial view contains eight runs, four within target. Select **Nominal grid** to see two runs averaging 46.5 ms. Select **Voltage sag** and **Review** together for the empty state, then reset. On narrow screens the controls wrap and the table scrolls horizontally.

Mazer is distributed under the [MIT license](LICENSE).
