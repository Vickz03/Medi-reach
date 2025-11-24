
import React, { useEffect, useState } from 'react';
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase';
import './Donors.css';

const Donors = () => {
  const [donors, setDonors] = useState([]);
  const [form, setForm] = useState({
    username: '',
    name: '',
    bloodGroup: '',
    dob: '',
    contact: '',
    location: '',
    latitude: '',
    longitude: '',
  });
  const [editId, setEditId] = useState(null);
  const [searchGroup, setSearchGroup] = useState('');
  const [searchLocation, setSearchLocation] = useState('');
  const [loading, setLoading] = useState(true);

  const donorsCollection = collection(db, 'donors');

  useEffect(() => {
    fetchDonors();
    fetchLocation();
  }, 
  []);

  const fetchDonors = async () => {
    const data = await getDocs(donorsCollection);
    setDonors(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    setLoading(false);
  };

  const fetchLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setForm((prev) => ({
          ...prev,
          latitude,
          longitude,
          location: `Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`
        }));
      },
      (err) => console.error(err),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await updateDoc(doc(db, 'donors', editId), { ...form });
      alert('Donor updated!');
    } else {
      await addDoc(donorsCollection, {
        ...form,
        createdAt: serverTimestamp(),
        userId: 'manual-entry',
      });
      alert('Donor registered!');
    }
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });


    setForm({
      username: '',
      name: '',
      bloodGroup: '',
      dob: '',
      contact: '',
      location: '',
      latitude: '',
      longitude: '',
    });
    setEditId(null);
    fetchDonors();
    fetchLocation();
  };

  const handleEdit = (donor) => {
    setForm({
      username: donor.username,
      name: donor.name,
      bloodGroup: donor.bloodGroup,
      dob: donor.dob || '',
      contact: donor.contact,
      location: donor.location || '',
      latitude: donor.latitude || '',
      longitude: donor.longitude || '',
    });
    setEditId(donor.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this donor?')) {
      await deleteDoc(doc(db, 'donors', id));
      alert('Donor deleted!');
      fetchDonors();
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });

    }
  };

  const filteredDonors = donors.filter((donor) => {
    const groupMatch = donor.bloodGroup?.toLowerCase().includes(searchGroup.toLowerCase());
    const locationMatch = donor.location?.toLowerCase().includes(searchLocation.toLowerCase());
    return groupMatch && locationMatch;
  });

  return (
    <div className="donors-container">
      <h2>🩸 Blood Donor Registry</h2>

      <div className="search-filters">
        <input
          type="text"
          placeholder="Search Blood Group (e.g. A+)"
          value={searchGroup}
          onChange={(e) => setSearchGroup(e.target.value)}
        />
        <input
          type="text"
          placeholder="Search by Location"
          value={searchLocation}
          onChange={(e) => setSearchLocation(e.target.value)}
        />
      </div>

      <form className="donor-form" onSubmit={handleSubmit}>
        <input type="text" name="username" placeholder="Username" value={form.username} onChange={handleChange} required />
        <input type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
        <input type="text" name="bloodGroup" placeholder="Blood Group" value={form.bloodGroup} onChange={handleChange} required />
        <input type="date" name="dob" placeholder="Date of Birth" value={form.dob} onChange={handleChange} required />
        <input type="text" name="contact" placeholder="Contact Number" value={form.contact} onChange={handleChange} required />
        <input type="text" name="location" value={form.location} readOnly />
        <button type="submit">{editId ? 'Update Donor' : 'Register Donor'}</button>
      </form>

      {loading ? (
        <p>Loading donors...</p>
      ) : (
        <div className="donor-list">
          {filteredDonors.map((donor) => (
            <div key={donor.id} className="donor-card">
              <h3>{donor.name} ({donor.bloodGroup})</h3>
              <p><strong>Username:</strong> {donor.username}</p>
              <p><strong>DOB:</strong> {donor.dob}</p>
              <p><strong>Contact:</strong> {donor.contact}</p>
              <p><strong>Location:</strong> {donor.location}</p>
              <p><strong>User ID:</strong> {donor.userId}</p>
              <div className="actions">
                <button onClick={() => handleEdit(donor)}>✏️ Edit</button>
                <button onClick={() => handleDelete(donor.id)}>🗑️ Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
       <footer style={{ marginTop: '20px', padding: 'px', backgroundColor: '#f1f1f1', textAlign: 'center' }}>
        <p>&copy; {new Date().getFullYear()} MediReach. All rights reserved.</p>
        {/* <div style={{ marginTop: '10px' }}>
          <a href="/" style={{ margin: '0 10px' }}>Home</a>
          <a href="/about" style={{ margin: '0 10px' }}>About</a>
          <a href="/contact" style={{ margin: '0 10px' }}>Contact</a>
        </div> */}
      </footer>
    </div>
  );
};

export default Donors;
