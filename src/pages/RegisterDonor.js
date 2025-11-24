import React, { useState, useEffect } from 'react';
import { addDoc, collection } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { useNavigate } from 'react-router-dom';
import './RegisterDonor.css';

const RegisterDonor = () => {
  const [form, setForm] = useState({
    username: '',
    name: '',
    bloodGroup: '',
    contact: '',
    location: '',
    latitude: '',
    longitude: '',
  });

  const navigate = useNavigate();

  // Get user location (GPS)
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setForm((prev) => ({
          ...prev,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        }));
      },
      (err) => {
        alert('Failed to get location. Please allow GPS access.');
        console.error(err);
      }
    );
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = auth.currentUser;
    if (!user) {
      alert('Please login to register.');
      return;
    }

    try {
      const donorRef = collection(db, 'donors');
      await addDoc(donorRef, {
        ...form,
        userId: user.uid,
      });
      alert('Donor registered successfully!');
      navigate('/donors');
    } catch (error) {
      console.error('Error adding donor:', error);
      alert('Error registering donor. Try again.');
    }
  };

  return (
    <div className="register-container">
      <h2>Register as Blood Donor</h2>
      <form onSubmit={handleSubmit} className="register-form">
        <input
          type="text"
          name="username"
          placeholder="Username"
          required
          value={form.username}
          onChange={handleChange}
        />
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          required
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="bloodGroup"
          placeholder="Blood Group (e.g. O+)"
          required
          value={form.bloodGroup}
          onChange={handleChange}
        />
        <input
          type="text"
          name="contact"
          placeholder="Contact Number"
          required
          value={form.contact}
          onChange={handleChange}
        />
        <input
          type="text"
          name="location"
          placeholder="City / Area"
          required
          value={form.location}
          onChange={handleChange}
        />

        <button type="submit">Register Donor</button>
      </form>
    </div>
  );
};

export default RegisterDonor;
