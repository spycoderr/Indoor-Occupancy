# RoomSense · Occupancy Lab

A static HTML, CSS and JavaScript website that predicts room occupancy from temperature, humidity, light, CO₂ and humidity ratio. The exported Gradient Boosting model runs entirely in the browser; no Python backend, database, npm dependencies or environment variables are required.

## Deploy on Vercel

1. Import `spycoderr/Indoor-Occupancy` in Vercel and select branch `main`.
2. Keep Root Directory at the repository root (`./`).
3. Use Framework Preset **Other**, no Build Command, and Output Directory **.**.
4. Click **Deploy**.

`vercel.json` sets the static-site configuration and skips installation/build steps. See [Vercel build settings](https://vercel.com/docs/builds/configure-a-build).

## Run locally

From the repository root:

```sh
python3 -m http.server 8766
```

Open http://localhost:8766. You can also open `index.html` directly. Keep `index.html`, `style.css`, `app.js`, `predict.js` and `model-data.js` together.

## Model and verification

The supplied project includes 100 exported regression trees and evaluation metadata. Readings are entered manually and stay on the device. Probabilities are uncalibrated estimates; performance in other rooms has not been established.

`README.txt` and `VERIFICATION.txt` preserve the original project notes, including historical `dist/` paths and publication status. This repository serves the files directly from its root. The Python training project and full verification fixtures are not included.

During upload preparation, JavaScript syntax checks passed and both supplied dataset presets returned the expected occupied/vacant class. The original full-dataset validation described in the supplied notes was not rerun.
