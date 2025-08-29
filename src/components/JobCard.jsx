// Import the CSS file for styling this component
import "./JobCard.css";

// JobCard component - displays a single job's information
function JobCard({ job }) {
  return (
    <div className="job-card">
      {/* Job Title */}
      <h2>{job.title}</h2>

      {/* Company Name */}
      <p>
        <strong>🏢</strong> {job.company?.display_name}
      </p>

      {/* Job Location */}
      <p>
        <strong>📍</strong> {job.location?.display_name}
      </p>

      {/* Apply Now Button (opens in a new tab securely) */}
      <a href={job.redirect_url} target="_blank" rel="noopener noreferrer">
        Apply Now
      </a>
    </div>
  );
}

// Export the component so it can be reused in other files
export default JobCard;
