import { Card } from "../../components/cardBox";
import { ProfileMaker } from "../../components/profileMaker";
import TopStudentChart from "../../components/topstudentchart";
import { WelcomeComponent } from "../../components/welcomeComponent";
import { useSelector } from "react-redux";
import BrokenGauge from "../../components/recentPaidBills";
export default function AdminDashboard() {
  const user = useSelector((state) => state.auth.user);
  const recentStudent = [
    { name: "Aman Raj", username: "LAWALX2573", class: "jss1" },
    { name: "Anand Ashutosh", username: "LAWALX2525", class: "jss1" },
    { name: "Lawal Sherif", username: "LAWALX2540", class: "jss1" },
    { name: "Marzuqoh Sherif", username: "LAWALX2533", class: "jss1" },
  ];
  const topStudentScore = {
    "First Term": { score: 240, colorClass: "bg-primary" },
    "Second Term": { score: 215, colorClass: "bg-danger" },
    "Third Term": { score: 80, colorClass: "bg-warning" },
  };
  const recentStaff = [
    { name: "Ajiboye Phoebe", username: "Ajiboye" },
    { name: "Shopeju Nathan", username: "Nathan" },
    { name: "Peters Kelvin", username: "Kelvin" },
    { name: "Isaac Isacabar", username: "Isacabar" },
    { name: "Ajiboye Phoebe", username: "Ajiboye" },
  ];
  const loginSession = [
    {
      ip_address: "192.168.0.1",
      browserName: "Chrome",
      status: "Success",
    },
    {
      ip_address: "192.168.0.2",
      browserName: "FireFox",
      status: "Success",
    },
    {
      ip_address: "192.168.0.2",
      browserName: "Chrome",
      status: "Success",
    },
    {
      ip_address: "192.168.0.2",
      browserName: "Edge",
      status: "Success",
    },
    {
      ip_address: "192.168.0.2",
      browserName: "Edge",
      status: "Success",
    },
  ];
  return (
    <div className="main-content app-content">
      <div className="container-fluid">
        <WelcomeComponent staffName={user.name} role={user.role} />
        <div className="row">
          <Card col="col-md-12 col-lg-12 col-xl-7">
            <Card.Header className="pb-0">
              <div class="d-flex justify-content-between">
                <h4 class="card-title mb-0">Top 1 Student Chart</h4>
                <button
                  class="btn btn-icon btn-sm btn-light bg-transparent rounded-pill border-0"
                  data-bs-toggle="dropdown"
                >
                  <i class="fe fe-more-horizontal"></i>
                </button>
                <div class="dropdown-menu">
                  <button class="dropdown-item border-0">Action</button>
                  <button class="dropdown-item border-0">Another Action</button>
                  <button class="dropdown-item border-0">
                    Something Else Here
                  </button>
                </div>
              </div>
              <p class="fs-12 text-muted mb-0">
                This is Top Student Chart for this session
              </p>
            </Card.Header>
            <Card.Body>
              <div className="total-revenue">
                <div>
                  <h4>Marzuqoh Sherif</h4>
                  <label>Top Student</label>
                </div>
                {Object.keys(topStudentScore).map((term, index) => {
                  return (
                    <div key={`${term}_${index}`}>
                      <h4>{topStudentScore[term].score}</h4>
                      <label>
                        <span class={topStudentScore[term].colorClass}></span>
                        {term}
                      </label>
                    </div>
                  );
                })}
                <TopStudentChart />
              </div>
            </Card.Body>
          </Card>
          <Card col={"col-lg-12 col-xl-5"}>
            <Card.Header className="pb-0">
              <div class="d-flex justify-content-between">
                <h4 class="card-title mb-0">Browser Usage</h4>
                <button
                  class="btn btn-icon btn-sm btn-light bg-transparent rounded-pill border-0"
                  data-bs-toggle="dropdown"
                >
                  <i class="fe fe-more-horizontal"></i>
                </button>
                <div class="dropdown-menu">
                  <button class="dropdown-item border-0">Action</button>
                  <button class="dropdown-item border-0">Another Action</button>
                  <button class="dropdown-item border-0">
                    Something Else Here
                  </button>
                </div>
              </div>
              <p class="fs-12 text-muted mb-0">
                Tells you where your visitors originated from, such as search
                engines, social networks or website referrals.{" "}
              </p>
            </Card.Header>
            <Card.Body>
              <div className="browser-stats">
                {loginSession.map((sessionStorage, index) => {
                  return (
                    <ProfileMaker
                      image={`${sessionStorage.browserName}.svg`}
                      mainName={sessionStorage.browserName}
                      subName={sessionStorage.ip_address}
                      key={`${sessionStorage.browserName}_${index}`}
                      status={sessionStorage.status}
                    />
                  );
                })}
              </div>
            </Card.Body>
          </Card>
        </div>
        <div className="row">
          <Card col="col-xl-4 col-md-12 col-lg-6" className="overflow-hidden">
            <Card.Header className="pb-1">
              <h3 className="card-title mb-2">Recent Staff</h3>
              <p className="fs-12 mb-0 text-muted"> Staff</p>
            </Card.Header>
            <Card.Body className="p-0 customers mt-1">
              <div className="list-group list-lg-group list-group-flush">
                {recentStaff.map((staffDetail, index) => {
                  return (
                    <div className="list-group-item list-group-item-action">
                      <div className="d-flex">
                        <ProfileMaker
                          mainName={staffDetail.name}
                          subName={staffDetail.username}
                          key={`${staffDetail}_${index}`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card.Body>
          </Card>
          <Card col="col-xl-4 col-md-12 col-lg-6" className="overflow-hidden">
            <Card.Header className="pb-1">
              <h3 class="card-title mb-2">Recent Students</h3>
              <p class="fs-12 mb-0 text-muted">Students</p>
            </Card.Header>
            <Card.Body className="p-0 customers mt-1">
              <div className="list-group list-lg-group list-group-flush">
                {recentStudent.map((student, index) => {
                  return (
                    <div
                      className="list-group-item list-group-item-action"
                      key={`${student.name}_${index}`}
                    >
                      <div className="d-flex">
                        <img
                          class="avatar avatar-md rounded-circle my-auto me-3"
                          src="/images/faces/3.jpg"
                          alt="student profile"
                        />
                        <div class="flex-grow-1">
                          <div class="d-flex align-items-center">
                            <div class="mt-0">
                              <h5 class="mb-1 fs-15">{student.name}</h5>
                              <p class="mb-0 fs-13 text-muted">
                                {student.username.toUpperCase()}
                                <span class="text-success ms-2 d-inline-block">
                                  {student.class.toUpperCase()}
                                </span>
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card.Body>
          </Card>
          <Card col="col-xl-4 col-md-12 col-lg-6">
            <Card.Header className="pb-0">
              <h3 className="card-title mb-2">Recent Paid Bill</h3>
              <p className="fs-12 mb-0 text-muted">
                An order is an investor's instructions to a broker or brokerage
                firm to purchase or sell
              </p>
            </Card.Header>
            <Card.Body className="sales-info pb-0 pt-0">
              <BrokenGauge/>
              <div className="row sales-infomation mt-5 pb-0 mb-0 mx-auto w-100">
                <div className="col-md-6 col">
                  <p className="mb-0 d-flex">
                    <span className="legend bg-primary brround"></span>School Fee
                  </p>
                  <h3 className="mb-1">N5,238</h3>
                  <div className="d-flex">
                    <p className="text-muted ">Last 24 hours</p>
                  </div>
                </div>
                <div className="col-md-6 col">
                  <p className="mb-0 d-flex">
                    <span className="legend bg-info brround"></span>Stationary
                  </p>
                  <h3 className="mb-1">3,467</h3>
                  <div className="d-flex">
                    <p className="text-muted">Last 12 hours</p>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  );
}
