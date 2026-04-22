import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [role, setRole] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [questions, setQuestions] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false); 

  const handleGenerate = async () => {
    if (!role.trim() || !difficulty.trim()) {
      alert("Please enter both Role and Difficulty");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post("https://ai-interview-b-production.up.railway.app/generate", {
        role,
        difficulty,
      });

      setQuestions(res.data.questions);
    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await axios.get("https://ai-interview-b-production.up.railway.app/interviews");
      setHistory(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteInterview = async (id) => {
    try {
      await axios.delete(`https://ai-interview-b-production.up.railway.app/interviews/${id}`);
      fetchHistory();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h1>AI Interview Platform</h1>

      {/* Role Input */}
      <input
        type="text"
        placeholder="Enter Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      
      <select
        className="difficulty-select"
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
      >
        <option value="">Select Difficulty</option>
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
      </select>

      <button onClick={handleGenerate} disabled={loading}>
        {loading ? "Generating..." : "Generate Questions"}
      </button>

      {loading && <p>Loading questions...</p>}

      {/* Current Questions */}
      <div className="questions">
        {questions.map((q, index) => (
          <p key={index}>{q}</p>
        ))}
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => {
          if (!showHistory) {
            fetchHistory();
          }
          setShowHistory(!showHistory);
        }}
      >
        {showHistory ? "Hide Past Interviews" : "View Past Interviews"}
      </button>

      {/* History */}
      {showHistory && (
        <div>
          <h2>Past Interviews</h2>

          {history.map((item, index) => (
            <div key={index}>
              <p><b>Role:</b> {item.role}</p>
              <p><b>Difficulty:</b> {item.difficulty}</p>

              {item.questions.map((q, i) => (
                <p key={i}>- {q}</p>
              ))}

              <button onClick={() => deleteInterview(item._id)}>
                Delete
              </button>

              <hr />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;