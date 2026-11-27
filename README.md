# RoomSense: Random Forest occupancy detection

Static HTML/CSS/JavaScript occupancy demo based on the original IoT_Occupancy_Detection/app.py. The browser runs a real 200-tree Random Forest, using temperature, humidity, light, CO2 and humidity ratio. No backend, npm dependencies or environment variables are required.

## Vercel

Import spycoderr/Indoor-Occupancy, branch main. Framework: Other. Root: ./, Output: ., Build Command: empty. vercel.json supplies these settings.

Live site: https://indooroccupancy.vercel.app/

## Model and results

The original app uses RandomForestClassifier(n_estimators=200, random_state=42, class_weight="balanced", n_jobs=-1).

An evaluation model trains on 15,420 rows and tests on 5,140 rows using a stratified 75/25 split with seed 42. A separate final demo model then fits all 20,560 rows. This website exports that final model, matching the original app's behavior.

Reproduced test scores (scikit-learn 1.6.1): accuracy 99.24%, precision 97.91%, recall 98.82%, F1 98.36%. Confusion matrix, actual rows / predicted columns, vacant then occupied: [[3928,25],[14,1173]]. These scores describe the held-out evaluation model, not unseen-data validation of the final full-data model.

The five-family comparison reruns the notebook's model families on the app's common split. Decision Tree and Gradient Boosting use seed 42 for reproducibility. Logistic Regression uses max_iter=2000. KNN uses floor(sqrt(training rows)), Minkowski distance with p=2. Random Forest remains the original app's selected demo model.

The supplied original folder omitted Occupancy.csv. Training used the existing local project dataset: 20,560 rows, SHA-256 7f84fc99a679e9562ed1d5945ac9f6864cf54b6334a09e220b8fac8e7c743e4c. No synthetic results are used.

## Verification

All 20,560 browser-model predictions were compared against the fitted Python forest. See VERIFICATION.txt. Training data and private verification fixtures are not hosted.

## Local preview

Run python3 -m http.server 8766 from this folder, then open http://localhost:8766.

## Limits

Manual readings only. No physical sensors are connected. Probabilities are uncalibrated. A random split can mix nearby timestamps across training and testing. It does not establish performance in other rooms or future periods. Energy savings have not been measured.
