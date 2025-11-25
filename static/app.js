function App() {
  const [formData, setFormData] = React.useState({
    Pregnancies: 0,
    Glucose: 0,
    BloodPressure: 0,
    SkinThickness: 0,
    Insulin: 0,
    BMI: 0,
    DiabetesPedigreeFunction: 0,
    Age: 0
  });
  const [result, setResult] = React.useState(null);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/predict", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    setResult(data);
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white mt-10 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Diabetes Risk Checker</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {Object.keys(formData).map((key) => (
          <FormInput
            key={key}
            label={key}
            name={key}
            value={formData[key]}
            onChange={handleChange}
          />
        ))}
        <button type="submit" className="btn-primary">Check Risk</button>
      </form>
      {result && <ResultDisplay result={result} />}
    </div>
  );
}

ReactDOM.render(<App />, document.getElementById("root"));
