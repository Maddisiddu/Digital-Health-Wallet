import { useEffect, useState } from "react";
import api from "../api";
import ShareReport from "./ShareReport";

export default function ReportsList() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    api.get("/reports").then(res => setReports(res.data));
  }, []);

  return (
    <div>
      <h3>Your Reports</h3>
      {reports.map(r => (
        <div key={r.id}>
          {r.report_type} - {r.report_date}
          <ShareReport reportId={r.id} />
        </div>
      ))}
    </div>
  );
}
