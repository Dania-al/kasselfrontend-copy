import React, { useEffect } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { useDispatch, useSelector } from "react-redux";

function Modals({ show, onHide, title, subtitle, description, deleteAccount }) {
  const {  error } = useSelector((state) => state.auth);

  return (
    <Modal
     show={show}
      onHide={onHide}
      size="md"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title
          id="contained-modal-title-vcenter"
          className="fw-bold text-danger"
        >
          {title}{" "}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <h5 className="fw-bold"> {subtitle}</h5>
        <p>{description}</p>
      </Modal.Body>
      {error && <p className="text-center error_message">{error}</p>}

      <Modal.Footer>
        <Button onClick={onHide} variant="secondary">
          Close
        </Button>
        <Button variant="primary" onClick={deleteAccount}>
          Delete Account
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default Modals;
