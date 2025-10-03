import React, { useState } from 'react';
import './App.css';


function App() {
  const [selectedProblem, setSelectedProblem] = useState('');
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [output, setOutput] = useState(null);
  const [error, setError] = useState('');

  // TODO: Implement this function
  const longestSubstringWithKDistinct = (s, k) => {
    // Your sliding window algorithm here
    if(k <= 0 || s.length===0) return 0;

    let windowStart = 0;
    let maxLength = 0;
    const charFrequency = {};

    for(let windowEnd = 0; windowEnd < s.length; windowEnd++) {
      const rightChar = s[windowEnd];

      charFrequency[rightChar] = (charFrequency[rightChar] || 0) + 1;

      while(Object.keys(charFrequency).length > k) {
        const leftChar = s[windowStart];
        charFrequency[leftChar]--;
        if(charFrequency[leftChar] === 0) {
          delete charFrequency[leftChar];
        }
        windowStart++;
      }
      maxLength = Math.max(maxLength, windowEnd - windowStart + 1);
    }
    return maxLength;
  };


  const loadExample = (exampleData) => {
    // Load example data into inputs
    if(exampleData === 'Example1') {
      setInput1('eceba');
      setInput2('2');
    } else if(exampleData === 'Example2') {
      setInput1('aa');
      setInput2('1');
    } else if(exampleData === 'Example3') {
      setInput1('aabbcc');
      setInput2('2');
    }
    setError('');
  };
  
  const handleExecute = () => {
    setError('');
    setOutput(null);
    const k = parseInt(input2, 10);

    if(input1 === '') {
      setError('Input string cannot be empty.');
      return;
    }
    if(isNaN(k) || k < 0) {
      setError('K must be a non-negative integer.');
      return;
    }

    if(k < 0){
      setError('K must be a non-negative integer.');
      return;
    }

    let result = 0;
    if(selectedProblem === 'longestSubstringWithKDistinct') {
      result =longestSubstringWithKDistinct(input1, k);
      setOutput(result);
    } 
    
  };

  

  return (
    <div className="App">

      <div className='section-box'>
        <label>Select Problem:</label>
        <select value={selectedProblem} onChange={(e) => setSelectedProblem(e.target.value)}>
          <option value="">--Select--</option>
          <option value="longestSubstringWithKDistinct">Longest Substring with K Distinct Characters</option>
        </select>
      </div>
      
      <div className='section-box-problem-details'>
        <h3>{selectedProblem}</h3>
        <p>find the length of the longest Substring that contains at most k distict characters</p>
         
        <div className='examples-container'>
          <button onClick={()=> loadExample('Example1')}>Example 1</button>
          <button onClick={()=> loadExample('Example2')}>Example 2</button>
          <button onClick={()=> loadExample('Example3')}>Example 3</button>

        </div>
        <label> String (s)</label>

        <input type="text" value={input1} onChange={(e) => setInput1(e.target.value)}
         placeholder='enter string (e.g., "eceba")' />

        <label> K (number of distinct characters)</label>
        <input type="number" value={input2} onChange={(e) => setInput2(e.target.value)}
         placeholder='enter k (e.g., 2)' />
         
        <button className='execute-button' onClick={handleExecute}>Execute</button>
      
      </div>

      <div className='section-box-output-container'>
        {error && <p className='error-message'>{error}</p>}

        <label>Output:</label>
        <div className='output-value'>
          {output !== null ? <span>{output}</span> : <span>No output yet</span>}
        </div>

      </div>

    </div>
  );
}
export default App;
