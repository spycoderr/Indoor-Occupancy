RoomSense Web — HTML, CSS and vanilla JavaScript

RUN
Open dist/index.html directly, or use a static server:
    python3 -m http.server 8766 --directory dist
Then open http://localhost:8766.
No npm install, build, Python backend, database or Streamlit is required.
Only optional Google Fonts need an external network; system-font fallbacks work offline.

DEPLOY
Upload the contents of dist/ to any static website host.
index.html, style.css, app.js, predict.js and model-data.js must stay together.
The existing Streamlit Cloud URL is a separate service; it does not host this site.

MODEL
This site uses the real fitted Gradient Boosting model from the ML project,
exported as its 100 regression trees plus learning rate and initial log odds.
JavaScript implements the same float32 feature conversion and tree traversal.
The model and probabilities are computed in the browser. Readings stay on the
device. Dataset example presets are genuine training-period readings.

VERIFIED RESULTS
Chronological test: 5,140 readings, with a 60-minute training/test gap.
Accuracy 99.44%; precision 97.68%; recall 99.73%; occupied-class F1 98.69%.
Confusion matrix, actual rows / predicted columns, class order vacant, occupied:
    4017    26
       3  1094
Mean temporal-validation accuracy: 97.93% (separate from the final test).
The classifier was selected on training-only validation F1.

VALIDATION
JavaScript predictions checked against sklearn on all 20,560 supplied readings.
Zero class mismatches; max probability difference 2.23e-16.
Original test confusion matrix and accuracy exactly reproduced.
Both example presets tested in-browser; desktop/mobile and navigation checked.

LIMITATIONS
Manual entry; no live sensors. Probabilities are uncalibrated estimates.
One short collection period, not proof of generalization to other rooms.
No simulated presentation results are used in this site.

DEVELOPMENT
export_model.py regenerates model-data.js from the existing Python project.
Run using that project's Python environment. It also creates local verification
fixtures, excluded from the hosted source. Then run: node verify_model.cjs
The deployable site itself requires only the five files in dist/.
