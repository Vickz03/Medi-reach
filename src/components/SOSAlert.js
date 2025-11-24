import React, { useState } from 'react';
import './SOSAlert.css';
import { db } from '../firebase'; // adjust path as needed
import {
  collection,
  getDocs,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';

const SosAlert = () => {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSendSOS = async () => {
    setSent(false);
    setError('');

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          // Get hospital data
          const hospitalsSnapshot = await getDocs(collection(db, 'hospitals'));
          const hospitals = hospitalsSnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));

          // Filter nearby hospitals (within 10 km)
          const nearbyHospitals = hospitals.filter((hospital) => {
            if (
              hospital.location &&
              hospital.location.latitude &&
              hospital.location.longitude
            ) {
              const distance = getDistanceFromLatLonInKm(
                latitude,
                longitude,
                hospital.location.latitude,
                hospital.location.longitude
              );
              return distance <= 10; // within 10 km
            }
            return false;
          });

          // Add SOS Alert to Firestore (for logging or notification)
          await addDoc(collection(db, 'sos_alerts'), {
            location: {
              latitude,
              longitude,
            },
            timestamp: serverTimestamp(),
            nearbyHospitalIds: nearbyHospitals.map((h) => h.id),
          });

          setSent(true);
          setTimeout(() => setSent(false), 3000);
        } catch (err) {
          console.error('Error sending SOS:', err);
          setError('Failed to send SOS. Try again later.');
        }
      },
      (geoError) => {
        console.error('Geolocation error:', geoError);
        setError('Failed to get location. Please allow location access.');
      }
    );
  };

  // Utility to calculate GPS distance
  const getDistanceFromLatLonInKm = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of Earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) *
        Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km
  };

  const deg2rad = (deg) => (deg * Math.PI) / 180;

  return (
    <div className="sos-container">
      <h2>SOS Emergency Alert</h2>
      <p>Click the button below to send an emergency alert to nearby hospitals.</p>

      <button className="sos-button" onClick={handleSendSOS} disabled={sent}>
        {sent ? '🚨 SOS Sent!' : 'Send SOS 🚨'}
      </button>

      {sent && <p className="success-msg">Nearby hospitals have been notified.</p>}
      {error && <p className="error-msg">{error}</p>}
    </div>
  );
};

export default SosAlert;
