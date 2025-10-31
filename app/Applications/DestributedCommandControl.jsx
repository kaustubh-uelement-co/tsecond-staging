import ApplicationLayout from "../@components/Application/ApplicationLayout";
import { applicationData } from "../../utils/applicationData";

export default function DistributedCommandControl() {
  console.log({ applicationData });
  return (
    <div>
      <ApplicationLayout
        pageData={applicationData["distributed-command-control"]}
      />
    </div>
  );
}
