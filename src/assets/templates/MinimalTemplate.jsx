import React, { useEffect, useState } from "react";

const MinimalTemplate = ({ data }) => {
  const [imageSrc, setImageSrc] = useState(null);

  useEffect(() => {
    if (!data.personal_info?.image) return setImageSrc(null);
    if (typeof data.personal_info.image === "string") setImageSrc(data.personal_info.image);
    else if (data.personal_info.image instanceof File) {
      const url = URL.createObjectURL(data.personal_info.image);
      setImageSrc(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [data.personal_info.image]);

  return (
    <div className="p-6 font-sans text-gray-900">
      {imageSrc && <img src={imageSrc} alt="Profile" className="w-20 h-20 rounded-full mb-3 object-cover" />}
      <h1 className="text-xl font-bold">{data.personal_info?.fullName || ""}</h1>
      <p className="text-gray-600">{data.personal_info?.profession || "Profession"}</p>
      <p className="mt-3 text-gray-700">{data.personal_summary || "Professional summary here..."}</p>
      <h1>TEST NAME</h1>
    </div>
  );
};

export default MinimalTemplate;