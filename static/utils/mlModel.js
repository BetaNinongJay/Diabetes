async function predictDiabetes(inputArray) {
  const inputData = {
    Pregnancies: inputArray[0],
    Glucose: inputArray[1],
    BloodPressure: inputArray[2],
    SkinThickness: inputArray[3],
    Insulin: inputArray[4],
    BMI: inputArray[5],
    DiabetesPedigreeFunction: inputArray[6],
    Age: inputArray[7]
  };

  try {
    // Use relative URL to hit the Flask endpoint on the same domain
    const response = await fetch('/predict', {  
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(inputData)
    });

    if (!response.ok) throw new Error("API request failed");

    const result = await response.json();
    return result;
  } catch (err) {
    console.error("ML prediction error:", err);
    return { error: true, message: "Failed to get prediction. Please try again." };
  }
}
