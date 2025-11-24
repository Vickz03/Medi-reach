// src/components/Hospitals.js

import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import axios from 'axios';
import 'leaflet/dist/leaflet.css';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

const hospitalIcon = new L.Icon({
  iconUrl: './hospital-marker.png',
  iconSize: [30, 40],
  iconAnchor: [15, 40],
  popupAnchor: [1, -34],
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  shadowSize: [41, 41],
});

const Hospitals = () => {
  const [userLocation, setUserLocation] = useState(null);
  const [nearbyHospitals, setNearbyHospitals] = useState([]);
  const [hospitalDetails, setHospitalDetails] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLocationAndData = async () => {
      try {
        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            const { latitude, longitude } = pos.coords;
            const location = { lat: latitude, lng: longitude };
            setUserLocation(location);

            const query = `
              [out:json];
              (
                node["amenity"="hospital"](around:5000,${latitude},${longitude});
                way["amenity"="hospital"](around:5000,${latitude},${longitude});
                relation["amenity"="hospital"](around:5000,${latitude},${longitude});
              );
              out center;
            `;

            const response = await axios.post(
              'https://overpass-api.de/api/interpreter',
              query,
              { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
            );

            const hospitals = response.data.elements.map(el => ({
              id: el.id,
              name: el.tags.name || 'Unnamed Hospital',
              lat: el.lat || el.center?.lat,
              lon: el.lon || el.center?.lon,
            }));

            setNearbyHospitals(hospitals);

            const snapshot = await getDocs(collection(db, 'hospitals'));
            const details = {};
            snapshot.forEach(doc => {
              const data = doc.data();
              details[data.name] = {
                beds: data.availableBeds,
                doctors: data.availableDoctors,
              };
            });

            setHospitalDetails(details);
            setLoading(false);
          },
          (err) => {
            alert('Location permission is required.');
            console.error(err);
            setLoading(false);
          },
          { enableHighAccuracy: true, timeout: 10000 }
        );
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }
    };

    fetchLocationAndData();
  }, []);

  return (
    <div>
      <h2>Nearby Hospitals</h2>
      {loading && <p>Fetching your location and hospitals...</p>}
      {!loading && userLocation && (
        <MapContainer center={userLocation} zoom={13} style={{ height: '500px', width: '100%' }}>
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />
          <Marker position={userLocation}>
            <Popup>You are here</Popup>
          </Marker>

          {nearbyHospitals.map((hosp) => {
            const info = hospitalDetails[hosp.name];
            return (
              <Marker key={hosp.id} position={{ lat: hosp.lat, lng: hosp.lon }} icon={hospitalIcon}>
                <Popup>
                  <strong>{hosp.name}</strong><br />
                  Beds: {info?.beds ?? 'N/A'}<br />
                  Doctors: {info?.doctors ?? 'N/A'}
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      )}
    </div>
  );
};

export default Hospitals;
