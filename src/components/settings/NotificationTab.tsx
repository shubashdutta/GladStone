const NotificationTab = () => {
  return (
    <div className="pt-9">
      {/* Work on this page after ui design is completed the requirements set doesnot match with anything */}
      <h1 className="text-xl pb-5">Recieve notifications?</h1>
      <form>
        <select className="min-w-[40rem] p-3 rounded-md bg-surface border">
          <option hidden value="">
            Your Notification Preference
          </option>
          <option value="yes">Yes</option>
          <option value="no">NO</option>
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

export default NotificationTab;
