import UploadReport from "../components/UploadReport";
import ReportsList from "../components/ReportsList";
import VitalsChart from "../components/VitalsChart";

export default function Dashboard() {
  return (
    <div>
      <h2>Health Wallet Dashboard</h2>
      <UploadReport />
      <ReportsList />
      <VitalsChart />
    </div>
  );
}
