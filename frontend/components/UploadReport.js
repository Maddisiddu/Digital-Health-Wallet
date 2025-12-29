import api from "../api";

export default function UploadReport() {
  const upload = async (e) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("file", file);
    formData.append("report_type", "Blood Test");
    formData.append("report_date", new Date().toISOString().split("T")[0]);

    await api.post("/reports/upload", formData);
    alert("Report uploaded");
  };

  return <input type="file" onChange={upload} />;
}
