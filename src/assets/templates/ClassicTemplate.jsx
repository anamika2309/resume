import React, { useEffect, useState } from "react";

const ClassicTemplate = ({ data }) => {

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
    <div className="p-6 bg-white rounded-lg shadow-lg text-gray-800 font-sans">

      <div className="flex items-center gap-4 mb-4">

        {imageSrc && (
          <img
            src={imageSrc}
            alt="Profile"
            className="w-24 h-24 object-cover rounded-full border-2 border-gray-300"
          />
        )}

        <div>

          <h1 className="text-2xl font-bold">
            {data?.personal_info?.fullName || ""}
          </h1>

          <p className="text-gray-600">
            {data?.personal_info?.profession || ""}
          </p>

        </div>
<h1>TEST NAME</h1>
      </div>

      <p className="text-gray-700">
        {data?.personal_summary || "Professional summary goes here."}
      </p>

    </div>
  );
};

export default ClassicTemplate;