import React from "react";
function UserHeader({ headerTitle,iconHeader }) {
  return (
    <div>
      <div className="d-flex ">
        <span className="fs-4 ms-3">{iconHeader}</span>

        <h4 className="fw-bold mt-1">{headerTitle}</h4>
      </div>
      <hr className="hr_color" />
    </div>
  );
}

export default UserHeader;
