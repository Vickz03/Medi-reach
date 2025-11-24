import React from 'react';
import HospitalList from './HospitalList';
import DonorList from './DonorList';
import SOSAlert from './SOSAlert';

function Dashboard() {
  return (
    <div className="dashboard">
      <h2>Welcome to MediReach</h2>
      <HospitalList />
      <DonorList />
      <SOSAlert />
    </div>
  );
}

export default Dashboard;
