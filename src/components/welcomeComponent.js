import { randomgen } from "../util/randomgenerators";
import { BasicDetailCard } from "./basicDetailsCard";
export const WelcomeComponent = ({ staffName, role, noStudent, noStaff }) => {
  const basicDetails = {
    "Total of Students": { amount: 496, colorClass: "bg-primary-gradient" },
    "Total of Staff": { amount: 29, colorClass: "bg-danger-gradient" },
    "Total Quiz": { amount: 125, colorClass: "bg-success-gradient" },
    "Question Bank": { amount: 820, colorClass: "bg-warning-gradient" },
  };
  return (
    <>
      <div class="d-md-flex d-block align-items-center justify-content-between my-4 page-header-breadcrumb">
        <div>
          <h4 class="mb-0">{`Hi ${staffName}!`}</h4>
          {role.toString() === "1" ? "Admin" : "Teacher"}
        </div>
        <div class="main-dashboard-header-right">
          <div>
            <label class="fs-13 text-muted">All Students</label>
            <h5 class="mb-0 fw-semibold">{noStudent ? noStudent : 496}</h5>
          </div>
          <div>
            <label class="fs-13 text-muted">All Staff</label>
            <h5 class="mb-0 fw-semibold">{noStaff ? noStaff : 29}</h5>
          </div>
        </div>
      </div>
      <div className="row">
        {Object.keys(basicDetails).map((item, index) => {
          return (
            <div className="col-xl-3 col-lg-6 col-md-6 col-xm-12">
              <BasicDetailCard
                  additionid={index}
                  amount={basicDetails[item].amount}
                  colorClass={basicDetails[item].colorClass}
                  series={randomgen(10)}
                  title={item.toUpperCase()}
                />
            </div>
          );
        })}
      </div>
    </>
  );
};
