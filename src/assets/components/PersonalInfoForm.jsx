import React, { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  Globe,
  MapPin,
  Mail,
  Phone,
  User,
} from "lucide-react";

const PersonalInfoForm = ({
  data,
  onChange,
  removeBackground,
  setRemoveBackground,
}) => {
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (!data.image) return setPreview(null);

    if (typeof data.image === "string") {
      setPreview(data.image);
    } else {
      const url = URL.createObjectURL(data.image);
      setPreview(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [data.image]);

  const handleChange = (field, value) => {
    onChange(field, value);
  };

  const fields = [
    { key: "fullName", label: "Full Name", icon: User, type: "text" },
    { key: "email", label: "Email Address", icon: Mail, type: "email" },
    { key: "phone", label: "Phone Number", icon: Phone, type: "tel" },
    {
      key: "profession",
      label: "Profession",
      icon: BriefcaseBusiness,
      type: "text",
    },
    { key: "location", label: "Location", icon: MapPin, type: "text" },
    { key: "website", label: "Personal Website", icon: Globe, type: "url" },
  ];

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Personal Information</h3>

      {/* IMAGE */}
      <div className="flex items-center gap-4 mb-6">
        <label htmlFor="imageUpload" className="cursor-pointer">
          {preview ? (
            <img
              key={preview}
              src={preview}
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover"
            />
          ) : (
            <div className="w-20 h-20 border rounded-full flex items-center justify-center">
              <User />
            </div>
          )}

          <input
            id="imageUpload"
            type="file"
            className="hidden"
            accept="image/*"
            onChange={(e) => handleChange("image", e.target.files[0])}
          />
        </label>

        {data.image && (
          <div className="flex gap-2 items-center text-sm">
            <span>Remove Background</span>
            <input
              type="checkbox"
              checked={removeBackground}
              onChange={(e) => setRemoveBackground(e.target.checked)}
            />
          </div>
        )}
      </div>

      {/* FIELDS */}
      {fields.map((field) => {
        const Icon = field.icon;

        return (
          <div key={field.key} className="mb-4">
            <label className="flex items-center gap-2 mb-1 text-sm">
              <Icon size={16} />
              {field.label}
            </label>

            <input
              type={field.type}
              value={data?.[field.key] ?? ""}
              onChange={(e) => handleChange(field.key, e.target.value)}
              className="w-full border px-3 py-2 rounded"
            />
          </div>
        );
      })}
    </div>
  );
};

export default PersonalInfoForm;
