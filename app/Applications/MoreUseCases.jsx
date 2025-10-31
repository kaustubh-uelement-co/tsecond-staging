import ApplicationLayout from "../@components/Application/ApplicationLayout";
import { applicationData } from "../../utils/applicationData";

export default function MoreUseCases() {
  return <ApplicationLayout pageData={applicationData["more-use-cases"]} />;
}