import ToDoTable from "../Components/ToDo/ToDoTable";
import FormToDo from "../Components/ToDo/FormToDo";
import { useDispatch } from "react-redux";
import style from "../assets/ToDoPage.module.css";
import { openAddForm } from "../store/formSlice";

export default function ToDoPage() {
  const dispatch = useDispatch();

  return (
    <div className="container mt-5 mb-5">
      <div className="row ">
        <div className="col-md-12 mt-3">
          <button
            className={`${style.createBtn} btn  my-3`}
            onClick={() => dispatch(openAddForm())}
          >
            Create Todo <i className="ms-2 pi pi-plus"></i>
          </button>

          <ToDoTable />

          <FormToDo />
        </div>
      </div>
    </div>
  );
}
