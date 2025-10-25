'use client';

import React, { FC, useState } from 'react';
import ContactInformation from '../ContactInformation/ContactInformation';
import GeneralData from '../GeneralData/GeneralData';
import OrganizationUsers from '../OrganizationUsers/OrganizationUsers';
import Tabs from '@smartwyre/components/lib/Tabs';
import { TabsProps } from 'antd/lib/tabs';
import { Button } from '@smartwyre/components/lib/Button/Button';
import Modal from 'antd/lib/modal/Modal';

export interface OrganizationTabsProps {
  id: number;
}

const OrganizationTabs: FC<OrganizationTabsProps> = ({ id }) => {
  const [activeTab, setActiveTab] = useState('General');
  const [tabToSwitch, setTabToSwitch] = useState('');
  const [isModalVisible, setModalVisible] = useState(false);
  const [hasUnsavedChanges, setUnsavedChanges] = useState(false);

  const handleTabChange = (tab: string) => {
    if (hasUnsavedChanges) {
      setModalVisible(true);
      setTabToSwitch(tab);
    } else {
      setActiveTab(tab);
    }
  };

  const handleOk = () => {
    setModalVisible(false);
    setActiveTab(tabToSwitch);
    setUnsavedChanges(false);
  };

  const handleCancel = () => {
    setModalVisible(false);
    setTabToSwitch('');
  };

  const items: TabsProps['items'] = [
    {
      key: 'General',
      label: 'General',
      children: <GeneralData setUnsavedChanges={setUnsavedChanges} activeTab={activeTab} id={id} />,
    },
    {
      key: 'ContactInfo',
      label: 'Contact Information',
      children: (
        <ContactInformation setUnsavedChanges={setUnsavedChanges} activeTab={activeTab} id={id} />
      ),
    },
    {
      key: '3',
      label: 'Users',
      children: <OrganizationUsers />,
      disabled: true,
    },
  ];

  return (
    <>
      <Tabs activeKey={activeTab} items={items} onTabClick={handleTabChange} />
      <Modal
        title="Unsaved Changes"
        open={isModalVisible}
        onCancel={handleCancel}
        data-testid="GeneralData:saveModal"
        footer={
          <>
            <Button styleType="SECONDARY" onClick={handleCancel}>
              Go Back
            </Button>
            <Button onClick={handleOk}>Continue</Button>
          </>
        }
      >
        <p>You have unsaved changes, do you want to switch tabs?</p>
      </Modal>
    </>
  );
};

export default OrganizationTabs;
