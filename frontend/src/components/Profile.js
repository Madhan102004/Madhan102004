import React from 'react';

function Profile() {
  const email = localStorage.getItem('userEmail') || 'guest@example.com';
  const company = localStorage.getItem('selectedCompany') || 'Not selected';

  return (
    <div>
      <h1>Profile</h1>
      <p>Name: Demo User</p>
      <p>Email: {email}</p>
      <p>College: Demo College</p>
      <p>Department: Computer Science</p>
      <p>Selected Company: {company}</p>
      <p>Progress: In progress</p>
      <p>Previous Attempts: 0</p>
    </div>
  );
}

export default Profile;
