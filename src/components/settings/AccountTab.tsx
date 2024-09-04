const AccountTab = () => {
  return (
    <div className="pt-9">
      <h1 className="text-xl pb-5">Language Settings</h1>
      <form>
        <select className="min-w-[40rem] p-3 rounded-md bg-surface border">
          <option hidden value="">
            Select language
          </option>
          <option value="1">Language 1</option>
          <option value="2">Language 2</option>
          <option value="3">Language 3</option>
        </select>
        <div className="w-full flex">
          <button
            type="submit"
            className="bg-primary text-white px-6 py-3 rounded-md mt-4 ml-auto"
          >
            Save changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default AccountTab;
