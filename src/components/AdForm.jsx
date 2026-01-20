import { useState } from "react";
import { validateMusic } from "../api/music";
import { createAd } from "../api/ads";
import Toast from "./Toast";

export default function AdForm({ token, onError }) {
  const [data, setData] = useState({
    campaignName: "",
    objective: "TRAFFIC",
    adText: "",
    cta: "",
    musicOption: "EXISTING",
    musicId: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ message: "", type: "success" });

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type }), 3000);
  };

  const validate = () => {
    const e = {};
    if (data.campaignName.length < 3) e.campaignName = "Minimum 3 characters required";
    if (!data.adText) e.adText = "Ad text is required";
    else if (data.adText.length > 100) e.adText = "Max 100 characters allowed";
    if (!data.cta) e.cta = "CTA is required";
    if (data.musicOption === "NONE" && data.objective === "CONVERSIONS")
      e.music = "Music is required for Conversion campaigns";
    if (data.musicOption !== "NONE" && !data.musicId) e.music = "Music ID required";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    try {
      setLoading(true);
      if (data.musicOption !== "NONE") await validateMusic(data.musicId, token);
      await createAd(data, token);

      showToast("Ad created successfully!", "success");

      setData({
        campaignName: "",
        objective: "TRAFFIC",
        adText: "",
        cta: "",
        musicOption: "EXISTING",
        musicId: "",
      });
      setErrors({});
    } catch (err) {
      onError(err);
      showToast(err, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleMusicUpload = () => {
    const id = "mock_music_" + Math.random().toString(36).slice(2);
    setData((prev) => ({ ...prev, musicId: id }));
    setErrors((prev) => ({ ...prev, music: "" }));
    showToast(`Music uploaded! ID: ${id}`, "success");
  };
 
  const inputClasses =
    "border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition";

  const errorInputClasses = "border-red-500";

  return (
    <div className="w-full max-w-lg bg-white shadow-xl rounded-xl p-8 flex flex-col gap-4 relative">
      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: "" })} />

      <h2 className="text-2xl font-bold text-gray-800 text-center">Create Your Ad</h2>

      {/* Campaign Name */}
      <div className="flex flex-col">
        <label className="font-medium text-gray-700 mb-2">Campaign Name</label>
        <input
          type="text"
          placeholder="Enter campaign name"
          value={data.campaignName}
          onChange={(e) => setData({ ...data, campaignName: e.target.value })}
          className={`${inputClasses} ${errors.campaignName ? errorInputClasses : ""}`}
        />
        {errors.campaignName && <p className="text-red-600 text-sm mt-1">{errors.campaignName}</p>}
      </div>

      {/* Objective */}
      <div className="flex flex-col">
        <label className="font-medium text-gray-700 mb-2">Objective</label>
        <select
          value={data.objective}
          onChange={(e) => setData({ ...data, objective: e.target.value })}
          className={inputClasses}
        >
          <option value="TRAFFIC">Traffic</option>
          <option value="CONVERSIONS">Conversions</option>
        </select>
      </div>

      {/* Ad Text */}
      <div className="flex flex-col">
        <label className="font-medium text-gray-700  mb-2">Ad Text</label>
        <textarea
          placeholder="Write your ad text"
          value={data.adText}
          onChange={(e) => setData({ ...data, adText: e.target.value })}
          className={`${inputClasses} ${errors.adText ? errorInputClasses : ""} resize-none h-24`}
        />
        {errors.adText && <p className="text-red-600 text-sm mt-1">{errors.adText}</p>}
      </div>

      {/* CTA */}
      <div className="flex flex-col">
        <label className="font-medium text-gray-700  mb-2">CTA</label>
        <input
          type="text"
          placeholder="Call to Action"
          value={data.cta}
          onChange={(e) => setData({ ...data, cta: e.target.value })}
          className={`${inputClasses} ${errors.cta ? errorInputClasses : ""}`}
        />
        {errors.cta && <p className="text-red-600 text-sm mt-1">{errors.cta}</p>}
      </div>

      {/* Music Options */}
      <div className="flex flex-col gap-2">
        <label className="font-medium text-gray-700 mb-2">Music Options</label>
        <select
          value={data.musicOption}
          onChange={(e) =>
            setData({ ...data, musicOption: e.target.value, musicId: "" })
          }
          className={inputClasses}
        >
          <option value="EXISTING">Existing Music ID</option>
          <option value="UPLOAD">Upload Custom Music</option>
          <option value="NONE" disabled={data.objective === "CONVERSIONS"}>
            No Music
          </option>
        </select>

        {/* Existing Music ID */}
        {data.musicOption === "EXISTING" && (
          <input
            placeholder="Enter Music ID"
            value={data.musicId}
            onChange={(e) => setData({ ...data, musicId: e.target.value })}
            className={`${inputClasses} ${errors.music ? errorInputClasses : ""}`}
          />
        )}

        {/* Upload Music */}
        {data.musicOption === "UPLOAD" && (
          <div className="flex flex-col gap-2">
            <button
              onClick={handleMusicUpload}
              className="bg-green-600 cursor-pointer text-white py-3 rounded-lg hover:bg-green-700 transition font-semibold"
            >
              Simulate Upload
            </button>
            {data.musicId && (
              <p className="text-green-700 text-sm">
                Uploaded! Music ID: <span className="font-mono">{data.musicId}</span>
              </p>
            )}
          </div>
        )}

        {errors.music && <p className="text-red-600 text-sm mt-1">{errors.music}</p>}
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-blue-600 cursor-pointer text-white py-3 rounded-lg hover:bg-blue-700 transition mt-4 font-semibold"
      >
        {loading ? "Submitting..." : "Submit Ad"}
      </button>
    </div>
  );
}
