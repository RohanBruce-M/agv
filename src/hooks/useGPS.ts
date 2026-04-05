import { useEffect, useState } from "react";
import { fetchGPS } from "@/lib/agv-api";

export function useGPS() {
  const [gps, setGps] = useState({ lat: 0, lon: 0 });

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const data = await fetchGPS();
        if (!data) return;

        setGps({ lat: data.lat, lon: data.lon });
      } catch (e) {
        console.log("GPS fetch error");
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return gps;
}