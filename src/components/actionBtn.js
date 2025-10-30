export const ActionBtn = ({
  additionalClass = "",
  action,
  title,
  faclass = "",
  iconstart = false,
}) => {
  return (
    <button
      type="button"
      className={`btn btn-block ${additionalClass}`}
      onClick={action}
    >
      {iconstart && faclass && <i className={`${faclass} me-2`} />}
      {title}
      {!iconstart && faclass && <i className={`${faclass} ms-2`} />}
    </button>
  );
};