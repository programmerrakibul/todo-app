export default function Form({ handleForm }) {
  return (
    <form action={handleForm}>
      <fieldset className="fieldset border-info rounded-box border p-4">
        <legend className="fieldset-legend text-center text-2xl">
          Add Your Tasks
        </legend>

        <label
          htmlFor="task"
          className="label text-lg text-[#f2f2f2] font-medium"
        >
          Name
        </label>
        <input
          type="text"
          id="task"
          name="task-name"
          className="input w-full bg-white"
          placeholder="Buy groceries"
        />

        <label
          htmlFor="description"
          className="label text-lg text-[#f2f2f2] font-medium"
        >
          Description
        </label>
        <input
          id="description"
          name="task-description"
          type="text"
          className="input w-full bg-white"
          placeholder="Pick up eggs, milk, and rice from the local store."
        />

        <button className="btn btn-info rounded-lg mt-4 font-['Poppins'] text-base font-medium">
          Add Task
        </button>
      </fieldset>
    </form>
  );
}
