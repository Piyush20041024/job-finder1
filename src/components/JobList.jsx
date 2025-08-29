import JobCard from "./JobCard"; // Import the JobCard component (for individual jobs)
import "./JobList.css"; // Import styles for job list

// JobList Component - Displays a list of job cards
function JobList({ jobs }) {
  // If no jobs are found, show an empty message
  if (!jobs.length) {
    return (
      <p className="empty-message">
        ❌ No jobs found. Try different keywords!
      </p>
    );
  }

  // Otherwise, render the list of job cards
  return (
    <div className="job-list">
      {jobs.map((job) => (
        // Pass each job object to JobCard
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}

export default JobList; // Export component for use in other parts of the app
