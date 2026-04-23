
import {
  ArrowLeftIcon,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  FileText,
  FolderIcon,
  GraduationCap,
  Sparkles,
  User,
  Sparkle,
  X,
  Share2Icon,
  EyeIcon,
  EyeOffIcon,
  DownloadIcon,
} from "lucide-react";

import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { dummyResumeData } from "../assets/assets";
import PersonalInfoForm from "../assets/components/PersonalInfoForm";
import ResumePreview from "../assets/components/ResumePreview";
import TemplateSelector from "../assets/components/templateSelector";
import ColorPicker from "../assets/components/ColorPicker";

const Resumebuilder = () => {
  const { resumeId } = useParams();
  const navigate = useNavigate();

  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [removeBackground, setRemoveBackground] = useState(false);
  const [skillInput, setSkillInput] = useState("");

  const [resumeData, setResumeData] = useState({
    personal_summary: "",
    personal_info: {
      fullName: "",
      email: "",
      phone: "",
      profession: "",
      location: "",
      website: "",
      image: null,
    },
    experience: [],
    education: [],
    project: [],
    skills: [],
    template: "classic",
    accent_color: "#3B82F6",
  });

  const sections = [
    { id: "personal", name: "Personal Info", icon: User },
    { id: "summary", name: "Summary", icon: FileText },
    { id: "experience", name: "Experience", icon: Briefcase },
    { id: "education", name: "Education", icon: GraduationCap },
    { id: "projects", name: "Projects", icon: FolderIcon },
    { id: "skills", name: "Skills", icon: Sparkles },
  ];

  const activeSection = sections[activeSectionIndex];

  const handlePersonalInfoChange = (field, value) => {
    setResumeData((prev) => ({
      ...prev,
      personal_info: {
        ...prev.personal_info,
        [field]: value,
      },
    }));
  };

  const addExperience = () => {
    setResumeData((prev) => ({
      ...prev,
      experience: [...prev.experience, { position: "", company: "", description: "" }],
    }));
  };

  const addEducation = () => {
    setResumeData((prev) => ({
      ...prev,
      education: [...prev.education, { degree: "", institution: "" }],
    }));
  };

  const addProject = () => {
    setResumeData((prev) => ({
      ...prev,
      project: [...prev.project, { name: "", description: "" }],
    }));
  };

  const removeItem = (type, index) => {
    const updated = [...resumeData[type]];
    updated.splice(index, 1);
    setResumeData((prev) => ({ ...prev, [type]: updated }));
  };

  const addSkill = () => {
    if (!skillInput.trim()) return;

    setResumeData((prev) => ({
      ...prev,
      skills: [...prev.skills, skillInput],
    }));

    setSkillInput("");
  };

  const loadExistingResume = () => {
    if (!resumeId) return;
    const resume = dummyResumeData.find((item) => item._id === resumeId);
    if (resume) setResumeData(resume);
  };

  useEffect(() => {
    loadExistingResume();
  }, [resumeId]);
  
  const changeResumeVisibility = async () =>{
  setResumeData({...resumeData, public: !resumeData.public})
  }
const handleShare = async () => {
  if (!resumeId) {
    alert("Resume not ready");
    return;
  }

  // ✅ SAVE DATA BEFORE NAVIGATION
  localStorage.setItem(`resume_${resumeId}`, JSON.stringify(resumeData));

  const resumeUrl = `${window.location.origin}/app/view/${resumeId}`;

  try {
    if (navigator.share && /Android|iPhone|iPad/i.test(navigator.userAgent)) {
      await navigator.share({
        title: "My Resume",
        text: "Check out my resume",
        url: resumeUrl,
      });

      navigate(`/app/view/${resumeId}`);
    } else {
      window.prompt("Copy this link and share:", resumeUrl);
      navigate(`/app/view/${resumeId}`);
    }
  } catch (err) {
    console.log(err);
    navigate(`/app/view/${resumeId}`);
  }
};
 const downloadResume = ()=>{
 window.print()
 }
  return (
    <div>
      {/* Top Navigation */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Link
          to="/app"
          className="inline-flex gap-2 items-center text-slate-500 hover:text-slate-700"
        >
          <ArrowLeftIcon className="size-4" />
          Back to Dashboard
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-8">
        <div className="grid lg:grid-cols-12 gap-8">

          {/* LEFT FORM */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-lg shadow-sm border p-6">

              {/* HEADER */}
              <div className="flex justify-end items-center gap-3 mb-6 border-b pb-3">

                <TemplateSelector
                  selectedTemplate={resumeData.template}
                  onChange={(template) =>
                    setResumeData((prev) => ({ ...prev, template }))
                  }
                />

                <ColorPicker
                  selectedColor={resumeData.accent_color}
                  onChange={(color) =>
                    setResumeData((prev) => ({ ...prev, accent_color: color }))
                  }
                />

                {activeSectionIndex !== 0 && (
                  <button
                    onClick={() =>
                      setActiveSectionIndex((prev) => Math.max(prev - 1, 0))
                    }
                    className="flex items-center gap-1 px-3 py-2 text-sm bg-gray-100 rounded"
                  >
                    <ChevronLeft className="size-4" />
                    Previous
                  </button>
                )}

                <button
                  onClick={() =>
                    setActiveSectionIndex((prev) =>
                      Math.min(prev + 1, sections.length - 1)
                    )
                  }
                  className="flex items-center gap-1 px-3 py-2 text-sm bg-gray-100 rounded"
                >
                  Next
                  <ChevronRight className="size-4" />
                </button>

              </div>

              {/* Section Heading */}
              <div className="flex items-center gap-2 mb-4">
                <activeSection.icon className="size-5 text-blue-500" />
                <h2 className="text-lg font-semibold">{activeSection.name}</h2>
              </div>

              {/* PERSONAL INFO */}
              {activeSection.id === "personal" && (
                <PersonalInfoForm
                  data={resumeData.personal_info}
                  onChange={handlePersonalInfoChange}
                  removeBackground={removeBackground}
                  setRemoveBackground={setRemoveBackground}
                />
              )}

              {/* SUMMARY */}
              {activeSection.id === "summary" && (
                <div className="space-y-4">
                  <textarea
                    className="w-full border p-3 rounded-lg h-32"
                    placeholder="Enter professional summary..."
                    value={resumeData.personal_summary}
                    onChange={(e) =>
                      setResumeData((prev) => ({
                        ...prev,
                        personal_summary: e.target.value,
                      }))
                    }
                  />

                  <button className="flex items-center gap-2 px-3 py-2 text-sm bg-purple-100 text-purple-700 rounded">
                    <Sparkle className="size-4" />
                    AI Enhance
                  </button>
                </div>
              )}

              {/* EXPERIENCE */}
              {activeSection.id === "experience" && (
                <div className="space-y-4">
                  {resumeData.experience.map((exp, i) => (
                    <div key={i} className="border p-4 rounded-lg bg-gray-50 space-y-3 relative">

                      <button
                        onClick={() => removeItem("experience", i)}
                        className="absolute top-2 right-2 text-red-500"
                      >
                        <X size={16} />
                      </button>

                      <input
                        placeholder="Position"
                        className="w-full border p-2 rounded"
                        value={exp.position}
                        onChange={(e) => {
                          const updated = [...resumeData.experience];
                          updated[i].position = e.target.value;
                          setResumeData({ ...resumeData, experience: updated });
                        }}
                      />

                      <input
                        placeholder="Company"
                        className="w-full border p-2 rounded"
                        value={exp.company}
                        onChange={(e) => {
                          const updated = [...resumeData.experience];
                          updated[i].company = e.target.value;
                          setResumeData({ ...resumeData, experience: updated });
                        }}
                      />

                      <textarea
                        placeholder="Description"
                        className="w-full border p-2 rounded"
                        value={exp.description}
                        onChange={(e) => {
                          const updated = [...resumeData.experience];
                          updated[i].description = e.target.value;
                          setResumeData({ ...resumeData, experience: updated });
                        }}
                      />

                      <button className="flex items-center gap-2 text-sm bg-purple-100 text-purple-700 px-3 py-1 rounded">
                        <Sparkle size={14} />
                        AI Enhance
                      </button>

                    </div>
                  ))}

                  <button
                    onClick={addExperience}
                    className="px-4 py-2 bg-blue-500 text-white rounded"
                  >
                    + Add Experience
                  </button>
                </div>
              )}

              {/* EDUCATION */}
              {activeSection.id === "education" && (
                <div className="space-y-4">

                  {resumeData.education.map((edu, i) => (
                    <div key={i} className="border p-4 rounded-lg bg-gray-50 space-y-2 relative">

                      <button
                        onClick={() => removeItem("education", i)}
                        className="absolute top-2 right-2 text-red-500"
                      >
                        <X size={16} />
                      </button>

                      <input
                        placeholder="Degree"
                        className="w-full border p-2 rounded"
                        value={edu.degree}
                        onChange={(e) => {
                          const updated = [...resumeData.education];
                          updated[i].degree = e.target.value;
                          setResumeData({ ...resumeData, education: updated });
                        }}
                      />

                      <input
                        placeholder="Institution"
                        className="w-full border p-2 rounded"
                        value={edu.institution}
                        onChange={(e) => {
                          const updated = [...resumeData.education];
                          updated[i].institution = e.target.value;
                          setResumeData({ ...resumeData, education: updated });
                        }}
                      />

                    </div>
                  ))}

                  <button
                    onClick={addEducation}
                    className="px-4 py-2 bg-blue-500 text-white rounded"
                  >
                    + Add Education
                  </button>

                </div>
              )}

              {/* PROJECTS */}
              {activeSection.id === "projects" && (
                <div className="space-y-4">

                  {resumeData.project.map((proj, i) => (
                    <div key={i} className="border p-4 rounded-lg bg-gray-50 space-y-3 relative">

                      <button
                        onClick={() => removeItem("project", i)}
                        className="absolute top-2 right-2 text-red-500"
                      >
                        <X size={16} />
                      </button>

                      <input
                        placeholder="Project Name"
                        className="w-full border p-2 rounded"
                        value={proj.name}
                        onChange={(e) => {
                          const updated = [...resumeData.project];
                          updated[i].name = e.target.value;
                          setResumeData({ ...resumeData, project: updated });
                        }}
                      />

                      <textarea
                        placeholder="Project Description"
                        className="w-full border p-2 rounded"
                        value={proj.description}
                        onChange={(e) => {
                          const updated = [...resumeData.project];
                          updated[i].description = e.target.value;
                          setResumeData({ ...resumeData, project: updated });
                        }}
                      />

                      <button className="flex items-center gap-2 text-sm bg-purple-100 text-purple-700 px-3 py-1 rounded">
                        <Sparkle size={14} />
                        AI Enhance
                      </button>

                    </div>
                  ))}

                  <button
                    onClick={addProject}
                    className="px-4 py-2 bg-blue-500 text-white rounded"
                  >
                    + Add Project
                  </button>

                </div>
              )}

              {/* SKILLS */}
              {activeSection.id === "skills" && (
                <div className="space-y-4">

                  <div className="flex gap-2">
                    <input
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      placeholder="Enter skill"
                      className="w-full border p-2 rounded"
                    />

                    <button
                      onClick={addSkill}
                      className="px-4 py-2 bg-blue-500 text-white rounded"
                    >
                      Add
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {resumeData.skills.map((skill, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-1 bg-gray-200 px-3 py-1 rounded-full text-sm"
                      >
                        {skill}

                        <button onClick={() => removeItem("skills", i)}>
                          <X size={12} />
                        </button>
                      </div>
                    ))}
                  </div>

                </div>
              )}

            </div>
          </div>

          {/* RIGHT PREVIEW */}
          <div className="lg:col-span-7">
          <div className ='relative w-full'>
          <div className='absolute bottom-3 left-0 right-0 flex items-center justify-end gap-2'>
          {resumeData.public && (
          <button onClick={handleShare} className="flex items-center p-2 px-4 gap-2 text-xs bg-gradient-to-br from-blue-100 to-blue-200 text-blue-600 rounded-lg ring-blue-300 hover:ring transition-colors">
          <Share2Icon  className='size-4'/> Share
           </button>
          )}
          <button  onClick={changeResumeVisibility} className="flex items-center p-2 px-4 gap-2 text-xs bg-gradient-to-br from-purple-100 to-purple-200 text-purple-600 ring-purple-300 rounded-lg hover:ring transition-colors">
          {resumeData.public ? < EyeIcon className="size-4" /> : <EyeOffIcon className="size-4" />}
          {resumeData.public ? 'Public' : 'Private'}
          </button>
          <button onClick={downloadResume} className='flex items-center gap-2 p-2 px-4   text-xs bg-gradient-to-br from-green-200 text-green-600 rounded-lg ring-green-300 hover:ring transition-colors'>
          <DownloadIcon className='size-4'/> Download
          </button>
          </div>
          
          
          </div>
            <ResumePreview
              data={resumeData}
              template={resumeData.template}
              accentColor={resumeData.accent_color}
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Resumebuilder;

