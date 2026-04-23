import React, { useEffect, useState } from "react";

const MinimalImageTemplate = ({ data }) => {

  const [imageSrc, setImageSrc] = useState(null);

  useEffect(() => {

    if (!data?.personal_info?.image) {
      setImageSrc(null);
      return;
    }

    if (typeof data.personal_info.image === "string") {
      setImageSrc(data.personal_info.image);
    } 
    else {
      const url = URL.createObjectURL(data.personal_info.image);
      setImageSrc(url);
      return () => URL.revokeObjectURL(url);
    }

  }, [data?.personal_info?.image]);

  return (
    <div className="p-6 bg-white shadow rounded-lg text-center">

      {imageSrc && (
        <img
          src={imageSrc}
          alt="Profile"
          className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
        />
      )}

      <h1 className="text-2xl font-bold">
        {data?.personal_info?.fullName || ""}
      </h1>

      <p className="text-gray-700">
        {data?.personal_info?.profession || ""}
      </p>

      <p className="mt-3 text-gray-600">
        {data?.personal_summary || ""}
      </p>

    </div>
  );
};

export default MinimalImageTemplate;



