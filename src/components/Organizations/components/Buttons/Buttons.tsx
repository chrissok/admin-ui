import PlusCircleOutlined from '@ant-design/icons/PlusCircleOutlined';
import Button from '@smartwyre/components/lib/Button/Button';
import React, { Dispatch, SetStateAction } from 'react';

type ButtonsProps = {
  addOrganization: Dispatch<SetStateAction<boolean>>;
};

const Buttons = ({ addOrganization }: ButtonsProps) => {
  return (
    <>
      <Button onClick={() => addOrganization(true)}>
        <PlusCircleOutlined />
        Add Organization
      </Button>
      <Button disabled styleType="SECONDARY">
        Bulk Upload
      </Button>
      <Button disabled styleType="SECONDARY">
        Bulk Manage
      </Button>
    </>
  );
};

export default Buttons;
