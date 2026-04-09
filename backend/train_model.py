import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.metrics import accuracy_score, classification_report
import joblib
import os

df = pd.read_csv('../dataset/ai_tools_dataset.csv')
print(f"Dataset loaded: {len(df)} rows")

# Augment by adding word-shuffled variations
augmented_rows = []
for _, row in df.iterrows():
    augmented_rows.append(row.to_dict())
    words = row['user_query'].split()
    if len(words) > 2:
        variation = row.to_dict()
        variation['user_query'] = ' '.join(words[1:] + [words[0]])
        augmented_rows.append(variation)

df_aug = pd.DataFrame(augmented_rows).reset_index(drop=True)
print(f"Augmented dataset: {len(df_aug)} rows")

X = df_aug['user_query']
y = df_aug['task_type']

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

vectorizer = TfidfVectorizer(ngram_range=(1, 2), max_features=1000)
X_train_vec = vectorizer.fit_transform(X_train)
X_test_vec = vectorizer.transform(X_test)

model = LogisticRegression(max_iter=500, C=5.0, solver='lbfgs')
model.fit(X_train_vec, y_train)

y_pred = model.predict(X_test_vec)
acc = accuracy_score(y_test, y_pred)
print(f"\nTest Accuracy: {acc:.2%}")

cv_scores = cross_val_score(model, vectorizer.transform(X), y, cv=5)
print(f"Cross-Val Accuracy: {cv_scores.mean():.2%} (+/- {cv_scores.std():.2%})")
print("\nClassification Report:")
print(classification_report(y_test, y_pred, zero_division=0))

os.makedirs('model', exist_ok=True)
joblib.dump(model, 'model/classifier.pkl')
joblib.dump(vectorizer, 'model/vectorizer.pkl')
df.to_csv('model/tools_lookup.csv', index=False)
print("\nAll files saved to model/")
