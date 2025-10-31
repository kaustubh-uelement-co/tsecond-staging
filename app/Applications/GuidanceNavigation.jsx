import ApplicationLayout from "../@components/Application/ApplicationLayout";
import { applicationData } from "../../utils/applicationData";

export default function GuidanceNavigation() {
  return <ApplicationLayout pageData={applicationData["guidance-navigation"]} />;
}