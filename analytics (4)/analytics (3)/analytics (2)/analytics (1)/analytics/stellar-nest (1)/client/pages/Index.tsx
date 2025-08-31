import { MainAnalyticsDashboard } from "@/components/ErrorChart";
import { Link } from "react-router-dom";

export default function Index() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
      <div className="container mx-auto px-4">
        <MainAnalyticsDashboard />
      </div>
    </div>
  );
}
