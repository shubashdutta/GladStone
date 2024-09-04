import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import AccountTab from "./AccountTab";
import GeneralTab from "./GeneralTab";
import NotificationTab from "./NotificationTab";

const SettingsTab = () => {
  return (
    <div className="pt-8">
      <TabGroup className={"border rounded-lg p-10"}>
        <TabList className={"flex gap-20 w-full border-b p-2"}>
          <Tab
            className={({ selected }) =>
              `outline-none text-sm font-medium ${
                selected ? "text-primary" : ""
              }`
            }
          >
            General
          </Tab>
          <Tab
            className={({ selected }) =>
              `outline-none text-sm font-medium ${
                selected ? "text-primary" : ""
              }`
            }
          >
            Account
          </Tab>
          <Tab
            className={({ selected }) =>
              `outline-none text-sm font-medium ${
                selected ? "text-primary" : ""
              }`
            }
          >
            Notification
          </Tab>
        </TabList>
        <TabPanels>
          <TabPanel>
            <GeneralTab />
          </TabPanel>
          <TabPanel>
            <AccountTab />
          </TabPanel>
          <TabPanel>
            <NotificationTab />
          </TabPanel>
        </TabPanels>
      </TabGroup>
    </div>
  );
};

export default SettingsTab;
