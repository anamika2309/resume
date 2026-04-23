import {
  FilePenIcon,
  PencilIcon,
  PlusIcon,
  TrashIcon,
  UploadCloudIcon,
  XIcon,
} from "lucide-react";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const colors = ["#9333ea", "#d97706", "#dc2626", "#0284c7", "#16a34a"];

  const dummyResumeData = [
    {
      _id: "1",
      title: "Resume 1",
      updatedAt: new Date(),
    },
    {
      _id: "2",
      title: "Resume 2",
      updatedAt: new Date(),
    },
  ];

  const [allResume, setAllResumes] = useState([]);
  const [showCreateResume, setShowCreateResume] = useState(false);
  const [showUploadResume, setShowUploadResume] = useState(false);
  const [editResumeId, setEditResumeId] = useState(null);

  const [title, setTitle] = useState("");
  const [resume, setResume] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    setAllResumes(dummyResumeData);
  }, []);

  const createResumes = (e) => {
    e.preventDefault();

    const newResume = {
      _id: Date.now().toString(),
      title,
      updatedAt: new Date(),
    };

    setAllResumes([...allResume, newResume]);
    setTitle("");
    setShowCreateResume(false);
  };

  const uploadResume = (e) => {
    e.preventDefault();

    const newResume = {
      _id: Date.now().toString(),
      title,
      updatedAt: new Date(),
    };

    setAllResumes([...allResume, newResume]);
    setTitle("");
    setResume(null);
    setShowUploadResume(false);
  };

  const deleteResume = (id) => {
  const confirm = window.confirm('Are you sur you want to delete this resume?')
  if(confirm){
    setAllResumes(allResume.filter((item) => item._id !== id));}
  };

  const editTitle = (e) => {
    e.preventDefault();

    const updated = allResume.map((item) =>
      item._id === editResumeId ? { ...item, title } : item
    );

    setAllResumes(updated);
    setEditResumeId(null);
    setTitle("");
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-10">

        {/* Header */}
        <p className="text-2xl font-semibold mb-8 text-slate-700">
          Welcome, Joe Doe
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-5 mb-8">
          <button
            onClick={() => setShowCreateResume(true)}
            className="w-full sm:max-w-44 h-36 bg-white flex flex-col items-center justify-center rounded-xl gap-3 border border-dashed border-slate-300 shadow-sm hover:border-indigo-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
          >
            <PlusIcon className="size-10 p-2 bg-gradient-to-br from-indigo-400 to-indigo-600 text-white rounded-full group-hover:scale-110 transition" />
            <p className="text-sm font-medium text-slate-600 group-hover:text-indigo-600">
              Create Resume
            </p>
          </button>

          <button
            onClick={() => setShowUploadResume(true)}
            className="w-full sm:max-w-44 h-36 bg-white flex flex-col items-center justify-center rounded-xl gap-3 border border-dashed border-slate-300 shadow-sm hover:border-purple-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
          >
            <UploadCloudIcon className="size-10 p-2 bg-gradient-to-br from-purple-400 to-purple-600 text-white rounded-full group-hover:scale-110 transition" />
            <p className="text-sm font-medium text-slate-600 group-hover:text-purple-600">
              Upload Resume
            </p>
          </button>
        </div>

        <hr className="border-slate-300 mb-8" />

        {/* Resume Cards */}
        <div className="grid grid-cols-2 sm:flex flex-wrap gap-5">
          {allResume.map((resume, index) => {
            const baseColor = colors[index % colors.length];

            return (
              <button
                key={resume._id}
                onClick={() => navigate(`/app/builder/${resume._id}`)}
                className="relative w-full sm:max-w-40 h-48 flex flex-col items-center justify-center rounded-xl gap-2 border group hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                style={{
                  background: `linear-gradient(135deg, ${baseColor}15, ${baseColor}40)`,
                  borderColor: baseColor + "50",
                }}
              >
                <FilePenIcon
                  className="size-7 group-hover:scale-110 transition"
                  style={{ color: baseColor }}
                />

                <p
                  className="text-sm font-semibold text-center"
                  style={{ color: baseColor }}
                >
                  {resume.title}
                </p>

                <p className="text-xs text-slate-600">
                  Updated {new Date(resume.updatedAt).toLocaleDateString()}
                </p>

                {/* Icons */}
                <div className="absolute top-2 right-2 hidden group-hover:flex gap-2 bg-white/70 backdrop-blur px-2 py-1 rounded-md shadow">
                  <TrashIcon onClickCapture={()=>deleteResume(resume._id)}
                    className="size-4 text-red-500 cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteResume(resume._id);
                    }}
                  />

                  <PencilIcon
                    className="size-4 text-blue-500 cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditResumeId(resume._id);
                      setTitle(resume.title);
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Create Resume Modal */}
        {showCreateResume && (
          <form
            onSubmit={createResumes}
            className="fixed inset-0 bg-black/70 flex items-center justify-center"
          >
            <div className="relative bg-white rounded-xl shadow-xl w-full max-w-sm p-7">
              <h2 className="text-lg font-semibold mb-4">Create Resume</h2>

              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter resume title"
                className="w-full px-4 py-2.5 mb-4 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              />

              <button className="w-full py-2.5 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-medium hover:opacity-90 transition">
                Create Resume
              </button>

              <XIcon
                className="absolute top-4 right-4 cursor-pointer text-slate-400"
                onClick={() => setShowCreateResume(false)}
              />
            </div>
          </form>
        )}

        {/* Upload Resume Modal */}
        {showUploadResume && (
          <form
            onSubmit={uploadResume}
            className="fixed inset-0 bg-black/70 flex items-center justify-center"
          >
            <div className="relative bg-white rounded-xl shadow-xl w-full max-w-sm p-7">
              <h2 className="text-lg font-semibold mb-4">Upload Resume</h2>

              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter resume title"
                className="w-full px-4 py-2.5 mb-4 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                required
              />

              <input
                type="file"
                onChange={(e) => setResume(e.target.files[0])}
                className="mb-4"
              />

              <button className="w-full py-2.5 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 transition">
                Upload Resume
              </button>

              <XIcon
                className="absolute top-4 right-4 cursor-pointer text-slate-400"
                onClick={() => setShowUploadResume(false)}
              />
            </div>
          </form>
        )}

        {/* Edit Resume Modal */}
        {editResumeId && (
          <form
            onSubmit={editTitle}
            className="fixed inset-0 bg-black/70 flex items-center justify-center"
          >
            <div className="relative bg-white rounded-xl shadow-xl w-full max-w-sm p-7">
              <h2 className="text-lg font-semibold mb-4">Edit Resume Title</h2>

              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2.5 mb-4 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                required
              />

              <button className="w-full py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition">
                Update
              </button>

              <XIcon
                className="absolute top-4 right-4 cursor-pointer text-slate-400"
                onClick={() => setEditResumeId(null)}
              />
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Dashboard;