// Import the Home component (main page of the app)
import Home from "./pages/Home";

// Import global styles
import "./App.css";

function App() {
  return (
    <div className="app">
      {/* App header section */}
      <header className="header">
        <h1>Job Finder</h1> {/* App title */}
        <p>Find your dream job by role & city</p> {/* Short tagline */}
      </header>

      {/* Main content (Home component handles search & job list) */}
      <Home />
    </div>
  );
}

export default App;
