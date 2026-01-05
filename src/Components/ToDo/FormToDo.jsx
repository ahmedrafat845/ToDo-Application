import { useState, useEffect } from "react";
import { FloatLabel } from "primereact/floatlabel";
import { InputText } from "primereact/inputtext";
import { useDispatch } from "react-redux";
import { createTodo, updateTodo } from "../../store/todoSlice";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

export default function FormToDo({ show, onClose, editingTodo }) {
  const [value1, setValue1] = useState("");
  const [value2, setValue2] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    if (editingTodo) {
      setValue1(editingTodo.name);
      setValue2(editingTodo.description);
    } else {
      setValue1("");
      setValue2("");
    }
  }, [editingTodo]);

  const handleSubmit = () => {
    if (!value1 || !value2) return alert("Please fill all fields");

    const todoData = {
      name: value1,
      description: value2,
    };

 if (editingTodo) {
    const id = Number(editingTodo.id); 
    if (isNaN(id)) return alert("Invalid Todo id");

    dispatch(updateTodo({ id, updatedTodo: todoData }));
  } else {
    dispatch(createTodo(todoData));
  }

    setValue1("");
    setValue2("");
    onClose();
  };

  return (
    <Modal show={show} onHide={onClose}>
      <Modal.Header closeButton>
        <Modal.Title>{editingTodo ? "Update Todo" : "Create Todo"}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <FloatLabel className="mt-3 pt-1">
          <InputText
            id="username1"
            value={value1}
            onChange={(e) => setValue1(e.target.value)}
            className="w-100"
          />
          <label htmlFor="username1">name</label>
        </FloatLabel>

        <FloatLabel className="mt-4">
          <InputText
            id="username2"
            value={value2}
            onChange={(e) => setValue2(e.target.value)}
            className="w-100"
          />
          <label htmlFor="username2">description</label>
        </FloatLabel>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          {editingTodo ? "Update Todo" : "Save Todo"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
