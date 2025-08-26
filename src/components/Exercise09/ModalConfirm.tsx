import React from "react";
import { Todo } from "./types";

interface Props {
  todo: Todo;
  onCancel: () => void;
  onConfirm: () => void;
}
export default function ModalConfirm({ todo, onCancel, onConfirm }: Props) {
return (
    <div className="modal">
      <div className="modal-content">
        <h3>Xác nhận</h3>
        <p>
          Bạn có chắc chắn muốn xóa công việc <b>{todo.text}</b> không?
        </p>
        <div className="modal-actions">
          <button className="cancel-btn" onClick={onCancel}>
            Hủy
          </button>
          <button className="confirm-btn" onClick={onConfirm}>
            Đồng ý
          </button>
        </div>
      </div>
    </div>
  );
}
