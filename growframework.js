import React, { useState } from 'react';

const App = () => {
  // State to track the current step in the GROW framework.
  const [step, setStep] = useState('goal'); // 'goal', 'reality', 'options', 'will', 'complete'
  
  // State to store the user's input for each GROW stage.
  const [growData, setGrowData] = useState({
    goal: '',
    reality: '',
    options: '',
    will: '',
  });

  // State for the current text input.
  const [currentAnswer, setCurrentAnswer] = useState('');

  // The questions for each step of the GROW framework, inspired by "The Coaching Habit".
  const questions = {
    goal: {
      main: "သင့်စိတ်ထဲမှာ ဘာတွေရှိနေလဲ?", // What's on your mind? (The Kickstart Question)
      sub: "ဒီမှာ သင့်ရဲ့အဓိကပန်းတိုင်က ဘာလဲ?" // What do you want? (Look for Foundational Needs)
    },
    reality: {
      main: "သင့်အတွက် တကယ့်စိန်ခေါ်မှုက ဘာလဲ?", // What's the real challenge here for you?
      sub: "လက်ရှိအခြေအနေကို ပိုပြီး နက်နက်နဲနဲ စဉ်းစားပေးပါ။" // Reflect more deeply on the current situation.
    },
    options: {
      main: "နောက်ထပ် ဘာတွေ ရှိသေးလဲ?", // And What Else? (The Foundation Question)
      sub: "ဖြစ်နိုင်ခြေရှိတဲ့ နည်းလမ်းအားလုံးကို စဉ်းစားပေးပါ။" // Think of all the possible options.
    },
    will: {
      main: "ဘာဆက်လုပ်မလဲ?", // What's next? (The Action Question)
      sub: "သင်လုပ်ဆောင်မယ့် ပထမဆုံးခြေလှမ်းက ဘာလဲ?" // What's the first step you will take?
    },
  };

  // Function to handle moving to the next step.
  const handleNext = () => {
    // Save the current answer to the growData state.
    setGrowData(prevData => ({ ...prevData, [step]: currentAnswer }));
    
    // Clear the current input field for the next step.
    setCurrentAnswer('');
    
    // Move to the next step based on the current step.
    switch (step) {
      case 'goal':
        setStep('reality');
        break;
      case 'reality':
        setStep('options');
        break;
      case 'options':
        setStep('will');
        break;
      case 'will':
        setStep('complete');
        break;
      default:
        break;
    }
  };

  // Function to handle starting over.
  const handleStartOver = () => {
    setStep('goal');
    setGrowData({
      goal: '',
      reality: '',
      options: '',
      will: '',
    });
    setCurrentAnswer('');
  };

  // Render different components based on the current step.
  const renderStep = () => {
    // Render the main Q&A view.
    if (step !== 'complete') {
      return (
        <div className="flex flex-col items-center p-8 bg-white rounded-lg shadow-lg w-full max-w-md">
          {/* Display the current question */}
          <h2 className="text-2xl font-bold mb-2 text-center text-gray-800">{questions[step].main}</h2>
          <p className="text-gray-600 mb-4 text-center">{questions[step].sub}</p>
          
          {/* Text area for user input */}
          <textarea
            className="w-full h-40 p-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
            value={currentAnswer}
            onChange={(e) => setCurrentAnswer(e.target.value)}
            placeholder="ဤနေရာတွင် ရေးသားပါ..."
          ></textarea>
          
          {/* Next button */}
          <button
            onClick={handleNext}
            disabled={!currentAnswer.trim()} // Disable button if the text area is empty or just whitespace.
            className="mt-6 w-full py-3 px-6 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ရှေ့ဆက်ရန်
          </button>
        </div>
      );
    } 
    
    // Render the final summary view.
    else {
      return (
        <div className="flex flex-col items-center p-8 bg-white rounded-lg shadow-lg w-full max-w-lg">
          <h2 className="text-2xl font-bold mb-4 text-center text-green-600">
            သင့်ရဲ့ GROW အစီအစဉ် ပြီးဆုံးပါပြီ။
          </h2>
          <div className="w-full text-left">
            <h3 className="text-lg font-semibold mt-4 mb-1 text-gray-800">ပန်းတိုင်:</h3>
            <p className="p-2 border rounded-md bg-gray-50">{growData.goal}</p>
            
            <h3 className="text-lg font-semibold mt-4 mb-1 text-gray-800">လက်ရှိအခြေအနေ:</h3>
            <p className="p-2 border rounded-md bg-gray-50">{growData.reality}</p>
            
            <h3 className="text-lg font-semibold mt-4 mb-1 text-gray-800">ဖြစ်နိုင်ခြေများ:</h3>
            <p className="p-2 border rounded-md bg-gray-50">{growData.options}</p>
            
            <h3 className="text-lg font-semibold mt-4 mb-1 text-gray-800">လုပ်ဆောင်မည့်အရာ:</h3>
            <p className="p-2 border rounded-md bg-gray-50">{growData.will}</p>
          </div>
          <button
            onClick={handleStartOver}
            className="mt-6 w-full py-3 px-6 bg-gray-500 text-white font-semibold rounded-lg shadow-md hover:bg-gray-600 transition-colors"
          >
            ပြန်စတင်ရန်
          </button>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 sm:p-8 font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Padauk:wght@400;700&display=swap');
        body { font-family: 'Padauk', sans-serif; }
      `}</style>
      {renderStep()}
    </div>
  );
};

export default App;
