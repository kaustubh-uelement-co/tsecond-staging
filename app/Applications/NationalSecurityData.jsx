import ApplicationLayout from "../@components/Application/ApplicationLayout";
import { applicationData } from "../../utils/applicationData";

export default function NationalSecurityData() {
  return <ApplicationLayout pageData={applicationData["national-security-data"]} />;
}