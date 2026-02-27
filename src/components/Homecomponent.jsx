import React, { useState } from "react";
import { team } from './Data/Healteam-details';

function DisplayDetails() {
    const [searchTerm, setSearchTerm] = useState("");

  // 2. Convert your team object into an array so we can filter it
  const teamMembers = Object.keys(team).map(nameKey => ({
    name: nameKey,
    ...team[nameKey]
  }));

  // 3. This filters the list in real-time
  const filteredTeam = teamMembers.filter((member) =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      {/* Search Input Box */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Type a name to search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className='card'>
        {/* 4. We map over the FILTERED list, not the whole team */}
        {filteredTeam.map((member) => (
          <div key={member.name} className="team-member-card">
            <img src={`${member.name}image.jpg`} alt={member.name} />
            <p>Name: {member.name.toUpperCase()}</p>
            <p>Role: {member.role}</p>
            <button>View Details</button>
          </div>
        ))}

        {/* If no name matches, show this message */}
        {filteredTeam.length === 0 && (
          <p className="no-results">No team member found with that name.</p>
        )}
      </div>
    </div>
  );
}
export default DisplayDetails;