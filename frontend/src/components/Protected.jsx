import axios from "axios";
import { useEffect, useRef, useState } from "react";

const Protected = ({ token }) => {
  const hasInitialized = useRef(false);
  const [data, setData] = useState(null);

  useEffect(() => {
    if (hasInitialized.current) return; // prevent double init
    hasInitialized.current = true;

    // A configuration object for HTTP request
    const config = {
      headers: {
        authorization: `Bearer ${token}`,
      },
    };

    axios
      .get("http://localhost:5000/documents", config)
      .then((res) => setData(res.data))
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <>
      {data
        ? data.map((value, index) => <h3 key={index}>{value}</h3>)
        : "Protected"}
    </>
  );
};

export default Protected;
