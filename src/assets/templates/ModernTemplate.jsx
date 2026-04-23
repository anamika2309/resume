import React, { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Globe, User, BriefcaseBusiness } from "lucide-react";

const ModernTemplate = ({ data, accentColor }) => {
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
    <div className="p-6 bg-white rounded-xl shadow-lg text-gray-900 font-sans">
      <div className="flex items-center gap-4 mb-6">
        {imageSrc && <img src={imageSrc} alt="Profile" className="w-20 h-20 rounded-full object-cover" />}
        <div>
          <h1 className="text-2xl font-bold">{data.personal_info?.fullName || ""}</h1>
          <p className="text-gray-600">{data.personal_info?.profession || "Profession"}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 text-sm text-gray-700 mb-4">
        {data.personal_info?.email && <div className="flex items-center gap-1"><Mail className="w-4 h-4" /> {data.personal_info.email}</div>}
        {data.personal_info?.phone && <div className="flex items-center gap-1"><Phone className="w-4 h-4" /> {data.personal_info.phone}</div>}
        {data.personal_info?.location && <div className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {data.personal_info.location}</div>}
        {data.personal_info?.website && <div className="flex items-center gap-1"><Globe className="w-4 h-4" /> {data.personal_info.website}</div>}
      </div>
      <h1>TEST NAME</h1>
      <p className="text-gray-700">{data.personal_summary || "Add your professional summary here."}</p>
    </div>
  );
};

export default ModernTemplate;