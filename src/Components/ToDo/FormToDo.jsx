import { useState, useEffect } from "react";
import { FloatLabel } from "primereact/floatlabel";
import { InputText } from "primereact/inputtext";
import { useDispatch, useSelector } from "react-redux";
import { createTodo, updateTodo } from "../../store/todoSlice";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import style from "./todo.module.css";
import { closeForm } from "../../store/formSlice";

export default function FormToDo() {
  const [value1, setValue1] = useState("");
  const [value2, setValue2] = useState("");
  const { selectedTodo, isOpen, mode } = useSelector((state) => state.form);
  const dispatch = useDispatch();

  useEffect(() => {
    setValue1(selectedTodo?.name || "");
    setValue2(selectedTodo?.description || "");
  }, [selectedTodo]);

  const handleSubmit = () => {
    if (!value1 || !value2) return alert("Please fill all fields");
    const todoData = {
      name: value1,
      description: value2,
    };

    if (selectedTodo) {
      const id = Number(selectedTodo.id);
      if (isNaN(id)) return alert("Invalid Todo id");

      dispatch(updateTodo({ id, updatedTodo: todoData }));
    } else {
      dispatch(createTodo(todoData));
    }
    dispatch(closeForm());

    setValue1("");
    setValue2("");
  };
  const handleClose = () => {
    dispatch(closeForm());
  };

  return (
    <Modal show={isOpen} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title className={`${style.formTitle}`}>
          {mode === "edit" ? "Update Todo" : "Create Todo"}
        </Modal.Title>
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

        <FloatLabel className="mt-5">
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
        <Button className={`${style.closeBtn}`} onClick={handleClose}>
          Close
        </Button>
        <Button className={`${style.saveBtn}`} onClick={handleSubmit}>
          {mode === "edit" ? "Update Todo" : "Create Todo"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
