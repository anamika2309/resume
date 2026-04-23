import {
  Mail,
  Phone,
  MapPin,
  Globe,
  BriefcaseBusinessIcon,
} from "lucide-react";

const ClassicTemplate = ({ data, accentColor, removeBackground = false }) => {

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month] = dateStr.split("-");
    return new Date(year, month - 1).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white text-gray-800 leading-relaxed break-words overflow-hidden">

      {/* Header */}
      <header
        className="text-center mb-8 pb-6 border-b-2"
        style={{ borderColor: accentColor }}
      >

        {data.personal_info?.image && (
          <img
            src={
              typeof data.personal_info.image === "string"
                ? data.personal_info.image
                : URL.createObjectURL(data.personal_info.image)
            }
            alt="Profile"
            className={`w-24 h-24 rounded-full mx-auto mb-3 object-cover ${
              removeBackground ? "bg-transparent" : "bg-white"
            }`}
          />
        )}

        <h1
          className="text-3xl font-bold mb-2 break-all"
          style={{ color: accentColor }}
        >
          {data.personal_info?.fullName || "Your Name"}
        </h1>

        <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">

          {data.personal_info?.email && (
            <div className="flex items-center gap-1 break-all">
              <Mail className="size-4" />
              <span>{data.personal_info.email}</span>
            </div>
          )}

          {data.personal_info?.phone && (
            <div className="flex items-center gap-1 break-all">
              <Phone className="size-4" />
              <span>{data.personal_info.phone}</span>
            </div>
          )}

          {data.personal_info?.location && (
            <div className="flex items-center gap-1 break-all">
              <MapPin className="size-4" />
              <span>{data.personal_info.location}</span>
            </div>
          )}

          {data.personal_info?.profession && (
            <div className="flex items-center gap-1 break-all">
              <BriefcaseBusinessIcon className="size-4" />
              <span className="font-medium">
                {data.personal_info.profession}
              </span>
            </div>
          )}

          {data.personal_info?.website && (
            <div className="flex items-center gap-1">
              <Globe className="size-4" />
              <span className="break-all">
                {data.personal_info.website}
              </span>
            </div>
          )}

        </div>
      </header>

      {/* Summary */}
      {data.personal_summary && (
        <section className="mb-6">
          <h2
            className="text-xl font-semibold mb-3"
            style={{ color: accentColor }}
          >
            PROFESSIONAL SUMMARY
          </h2>

          <p className="text-gray-700 whitespace-pre-line break-all">
            {data.personal_summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {data.experience?.length > 0 && (
        <section className="mb-6">

          <h2
            className="text-xl font-semibold mb-4"
            style={{ color: accentColor }}
          >
            PROFESSIONAL EXPERIENCE
          </h2>

          <div className="space-y-4">

            {data.experience.map((exp, index) => (

              <div
                key={index}
                className="border-l-4 pl-4 break-all"
                style={{ borderColor: accentColor }}
              >

                <div className="flex justify-between gap-4">

                  <div className="flex-1">

                    <h3 className="font-semibold">
                      {exp.position}
                    </h3>

                    <p className="text-gray-700 font-medium">
                      {exp.company}
                    </p>

                  </div>

                  <div className="text-sm text-gray-600 whitespace-nowrap">
                    {formatDate(exp.start_date)} -{" "}
                    {exp.is_current ? "Present" : formatDate(exp.end_date)}
                  </div>

                </div>

                {exp.description && (
                  <p className="text-gray-700 whitespace-pre-line mt-1 break-all">
                    {exp.description}
                  </p>
                )}

              </div>

            ))}

          </div>

        </section>
      )}

      {/* Projects */}
      {data.project?.length > 0 && (
        <section className="mb-6">

          <h2
            className="text-xl font-semibold mb-4"
            style={{ color: accentColor }}
          >
            PROJECTS
          </h2>

          <div className="space-y-3">

            {data.project.map((proj, index) => (

              <div
                key={index}
                className="border-l-4 pl-4 border-gray-300 break-all"
              >

                <h3 className="font-semibold">
                  {proj.name}
                </h3>

                <p className="text-gray-600 whitespace-pre-line">
                  {proj.description}
                </p>

              </div>

            ))}

          </div>

        </section>
      )}

      {/* Education */}
      {data.education?.length > 0 && (
        <section className="mb-6">

          <h2
            className="text-xl font-semibold mb-4"
            style={{ color: accentColor }}
          >
            EDUCATION
          </h2>

          <div className="space-y-3">

            {data.education.map((edu, index) => (

              <div
                key={index}
                className="flex justify-between gap-4"
              >

                <div className="flex-1 break-all">

                  <h3 className="font-semibold">
                    {edu.degree} {edu.field && `in ${edu.field}`}
                  </h3>

                  <p>
                    {edu.institution}
                  </p>

                  {edu.gpa && (
                    <p className="text-sm">
                      GPA: {edu.gpa}
                    </p>
                  )}

                </div>

                <div className="text-sm text-gray-600 whitespace-nowrap">
                  {formatDate(edu.graduation_date)}
                </div>

              </div>

            ))}

          </div>

        </section>
      )}

      {/* Skills */}
      {data.skills?.length > 0 && (
        <section>

          <h2
            className="text-xl font-semibold mb-4"
            style={{ color: accentColor }}
          >
            CORE SKILLS
          </h2>

          <ul className="grid grid-cols-2 gap-x-6 gap-y-1">

            {data.skills.map((skill, index) => (

              <li
                key={index}
                className="break-all text-gray-700"
              >
                • {skill}
              </li>

            ))}

          </ul>

        </section>
      )}

    </div>
  );
};

export default ClassicTemplate;