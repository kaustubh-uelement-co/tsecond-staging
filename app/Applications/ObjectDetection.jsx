import ApplicationLayout from "../@components/Application/ApplicationLayout";
import { applicationData } from "../../utils/applicationData";

export default function ObjectDetection() {
  return <ApplicationLayout pageData={applicationData["object-detection"]} />;
}