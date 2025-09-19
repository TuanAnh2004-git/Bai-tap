import React from "react";

const Modal = ({ show, title, children, actions, onClose }) => {
  if (!show) return null;

  return (
    <div className="overlay">
      <div className="modal-custom">
        <div className="modal-header-custom d-flex justify-content-between">
          <h5>{title}</h5>
          <i className="fas fa-xmark" onClick={onClose}></i>
        </div>
        <div className="modal-body-custom">{children}</div>
        <div className="modal-footer-footer">{actions}</div>
      </div>
    </div>
  );
};

export default Modal;
