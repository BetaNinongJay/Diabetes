function ResultDisplay({ prediction }) {
      if (prediction.error) {
        return <p className="text-[var(--error-color)]">{prediction.message}</p>;
      }

      const { message, probability } = prediction;
      return (
        <div>
          <p className={`text-lg font-semibold ${message === 'Diabetic' ? 'text-[var(--error-color)]' : 'text-[var(--success-color)]'}`}>
            {message}
          </p>
          {probability !== null && (
            <p className="text-sm text-[var(--text-secondary)]">
              Confidence: {(probability * 100).toFixed(2)}%
            </p>
          )}
        </div>
      );
    }

    const isAtRisk = prediction.prediction === 1;
    const confidence = (prediction.probability * 100).toFixed(1);

    return (
      <div data-name="result-display" data-file="components/ResultDisplay.js">
        <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-6 text-center">Result</h2>
        
        <div className="text-center">
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${
            isAtRisk ? 'bg-red-100' : 'bg-green-100'
          }`}>
            <div className={`text-4xl ${
              isAtRisk ? 'icon-alert-triangle text-red-600' : 'icon-check-circle text-green-600'
            }`}></div>
          </div>
          
          <h3 className={`text-2xl font-bold mb-3 ${
            isAtRisk ? 'text-red-600' : 'text-green-600'
          }`}>
            {isAtRisk ? 'You are at risk of diabetes' : 'You are not at risk of diabetes'}
          </h3>
          
          <div className="bg-[var(--secondary-color)] rounded-lg p-4 inline-block">
            <p className="text-sm text-[var(--text-secondary)] mb-1">Confidence Score</p>
            <p className="text-3xl font-bold text-[var(--primary-color)]">{confidence}%</p>
          </div>
          
          <p className="text-[var(--text-secondary)] mt-6 text-sm">
            This prediction is based on the provided health metrics. Please consult with a healthcare professional for proper medical advice.
          </p>
        </div>
      </div>
    );
  
  //catch (error) {
  ////  console.error('ResultDisplay component error:', error);
   // return null;
  //}
//}