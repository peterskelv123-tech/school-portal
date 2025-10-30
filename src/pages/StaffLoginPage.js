import { useState } from "react";
import { TextInput } from "../components/textInput";
import { ActionBtn } from "../components/actionBtn";
import { useNavigate } from "react-router-dom";
import { api } from "../apis/baseAxios";
import { useDispatch } from "react-redux";
import { setCredentials, updateRoute } from "../redux/Action";
import { allRoutesAvailable } from "../components/allConsts";
export const StaffLoginPage=()=> {
  const navigate = useNavigate();
  const dispatch=useDispatch()
  const [userDetails, setUserDetails] = useState({
    username: "Bashoroon",
    password: "foyetola",
  });
  const [loginError,setLoginError]=useState({status:false,errorMessage:""});
  const editor = (key, value) => {
    setUserDetails((prev) => ({
      ...prev,
      [key]: value,
    }));
  };
  const submit = async () => {
    try {
      const response = await api.post("/newstaff/login", userDetails);
      console.log("Login success:", response.data);
      dispatch(setCredentials(response.data.user,response.data.token));
      if(response.data.user.role==="1"){
       dispatch(updateRoute(allRoutesAvailable.AdminRoutes)) 
      }
      navigate("/dashboard", { replace: true })
    } catch (error) {
      if (error.response) {
        console.error("Login failed:", error.response.data);
        setLoginError({...loginError,status:true,errorMessage:"Login failed"})
      } else {
        setLoginError({...loginError,status:true,errorMessage:error.message})
        console.error("Error:", error.message);
      }
    }
  };
  return (
    <div className="container-fluid">
      <div className="row min-vh-100">
        {/* Left column */}
        <div className="col-md-6 col-lg-6 col-xl-5 bg-white py-4">
          <div class="login d-flex align-items-center py-2">
            <div class="container p-0">
              <div class="row">
                <div class="col-md-10 col-lg-10 col-xl-9 mx-auto">
                  <div class="card-sigin">
                    <img
                      src="/images/lawalx_logo_black.png"
                      class="desktop-logo hst-40 mb-5"
                      style={{ height: "100px" }}
                      alt="logo"
                    />
                    <div class="card-sigin">
                      <div class="main-signup-header">
                        <h3>Staff Login!</h3>
                      </div>
                      <div class="mb-5 d-flex">
                        <h6 class="fw-medium  fs-17">
                          Please sign in to continue.
                        </h6>
                      </div>
                       {loginError.status===true&&<div className="alert alert-danger">
                          {loginError.errorMessage}
                          </div>}
                      {Object.keys(userDetails).map((key, index) => (
                        <div key={index} style={{ display: "block" }}>
                          <TextInput
                            placeholder={`Enter your ${key}`}
                            textVal={userDetails[key]}
                            type={key === "password" ? "password" : "text"}
                            onChange={(text) => editor(key, text)}
                          />
                        </div>
                      ))}
                      <ActionBtn
                        action={() => submit()}
                        additionalClass="w-100 btn-primary"
                        title="Sign in"
                      />
                      <div class="row mt-3">
                        <div class="col-sm-6">
                          <ActionBtn
                            action={() => submit()}
                            additionalClass="w-100 btn-success"
                            title="Sign in as a Student"
                          />
                        </div>
                        <div class="col-sm-6 mt-2 mt-sm-0">
                          <ActionBtn
                            action={() => submit()}
                            additionalClass="w-100 btn-facebook"
                            title="Sign in as a Staff"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Right column */}
        <div className="col-md-7 d-none d-md-flex flex-column bg-primary-transparent-3 justify-content-center align-items-center">
          <img
            src="/images/teacher-login.jpg"
            alt="logo"
            className="img-fluid"
            style={{ maxWidth: "90%", height: "90%" }}
          />
        </div>
      </div>
    </div>
  );
}
