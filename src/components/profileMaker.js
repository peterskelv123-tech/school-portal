export function ProfileMaker({
  mainName,
  subName,
  image = "/images/faces/3.jpg",
  status = "",
}) {
  return (
    <div className="d-flex align-items-center item border-bottom">
      {image !== "/images/faces/3.jpg" ? (
        <img
          src={`/images/svgicons/${image}`}
          alt="img"
          className="ht-30 wd-30 me-2"
        />
      ) : (
        <img
          className="avatar avatar-md rounded-circle my-auto me-3"
          src={image}
          alt="an avatar"
        />
      )}
      <div>
        <h6 className="mb-0 fs-14">{mainName}</h6>
        <span className="sub-text">{subName}</span>
      </div>
      {status !== "" && (
        <div class="ms-auto my-auto">
          <div class="d-flex align-items-center">
            <span
              class={`badge me-2 ${
                status.toLowerCase() === "success" ? "bg-success" : "bg-danger"
              }`}
            >
              {status}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
