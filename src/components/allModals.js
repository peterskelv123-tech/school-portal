import { ActionBtn } from "./actionBtn";

export const AllModal = ({ show, saveChangeAction, closeAction, children }) => {
  return (
    <div
      className={`modal fade ${show ? "show d-block" : ""}`}
      tabIndex={-1}
      data-bs-keyboard="false"
      aria-hidden={!show}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          {children}
          <div className="modal-footer">
            <ActionBtn
              action={saveChangeAction}
              title="Save Changes"
              additionalClass="btn-primary"
              faclass="fas fa-save"
              iconstart={false}
            />
            <ActionBtn
              action={closeAction}
              title="Close"
              additionalClass="btn-secondary"
              faclass="fas fa-times"
              iconstart={false}
            />
          </div>
        </div>
      </div>
      {show && <div className="modal-backdrop fade show"></div>}
    </div>
  );
};

