import { useState } from "react";
import SearchBar from "../components/SearchBar";
import JobList from "../components/JobList";

function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchJobs = async (keyword, city) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.adzuna.com/v1/api/jobs/in/search/1?app_id=46a43b03&app_key=2c130ba741a682a4a51c2d9cde32a805&results_per_page=10&what=${keyword}&where=${city}`
      );
      const data = await res.json();
      setJobs(data.results || []);
    } catch (err) {
      console.error("Error fetching jobs:", err);
    }
    setLoading(false);
  };

  return (
    <div className="home">
      <SearchBar onSearch={fetchJobs} />
      {loading ? <p className="loading-text">Loading jobs<span></span></p> : <JobList jobs={jobs} />}
    </div>
  );
}

export default Home;
