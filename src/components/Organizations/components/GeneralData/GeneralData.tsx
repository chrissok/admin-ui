'use client';

import React, { useEffect, useMemo, useState } from 'react';

import type { AxiosError } from 'axios';
import Form from 'antd/lib/form';
import Input from 'antd/lib/input/Input';

import notification from 'antd/lib/notification';
import { useQueryClient } from 'react-query';

import Select from '@smartwyre/components/lib/Select';
import Button from '@smartwyre/components/lib/Button';
import LoadRetry from '@smartwyre/components/lib/LoadRetry';
import { ApiResponse } from '@smartwyre/utils/lib/errorHandler/errorHandler';
import errorHandler from '@smartwyre/utils/lib/errorHandler';
import Modal from '@smartwyre/components/lib/Modal';

import {
  OrganizationDetailQueryResponse,
  FrameworkWebResponsesApiResponse,
} from '@/__generated__/api/admin/organizations/{id}/data-contracts';
import {
  adminOrganizationsDetailQueryCacheKey,
  useAdminOrganizationsDetailQuery,
  useAdminOrganizationsUpdateMutation,
} from '@/__generated__/api/admin/organizations/{id}/Api';
import { isEqual } from '@/utils/isEqual';
import { adminOrganizationsListQueryCacheKey } from '@/__generated__/api/admin/organizations/Api';
import { env } from '@/fragments/Environment/environment';

import classes from './GeneralData.module.scss';
import ValidateFieldsErrorHandler from '@/utils/form/ValidateFieldsErrorHandler';
import { AdminUiSwitch } from '../Switch/AdminUiSwitch';

type OrganizationDataProps = {
  id: number;
  setUnsavedChanges: React.Dispatch<React.SetStateAction<boolean>>;
  activeTab: string;
};

type GeneralDataInputValidations = {
  name: boolean;
  orgCode: boolean;
};

const GeneralData = ({ setUnsavedChanges, activeTab, id }: OrganizationDataProps) => {
  const [form] = Form.useForm<OrganizationDetailQueryResponse>();

  /**
   * States to manage:ss
   *  - Initial form values
   *  - Check if the form was changed
   *  - Manage if input values are valid
   */
  const [initialFormValues, setInitialFormValues] = useState({});
  const [isFormDirty, setIsFormDirty] = useState(false);
  const [inputValidations, setInputValidations] = useState<GeneralDataInputValidations>({
    name: true,
    orgCode: true,
  });

  // useQuery instance to then be able to use invalidateQueries to refresh the organization query by id
  const queryClient = useQueryClient();

  const queryResult = useAdminOrganizationsDetailQuery({
    id,
  });

  const data = queryResult.data?.data;
  const isLoading = queryResult.isLoading;

  const getInitialValues = () => {
    return {
      name: data?.name || '',
      orgCode: data?.orgNodeCode?.code || '',
      aliases: data?.aliases || [],
      isActive: data?.isActive || false,
      isPayingCustomer: data?.organizationSettings?.isPayingCustomer || false,
    };
  };

  useEffect(() => {
    setInitialFormValues(getInitialValues());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  // useMutation hook to update general data
  const { mutate, isLoading: updateLoading } = useAdminOrganizationsUpdateMutation({
    onSuccess: async (_, formData) => {
      await queryClient.invalidateQueries(
        adminOrganizationsListQueryCacheKey({ query: { limit: '10', offset: '0' } }),
      );

      await queryClient.invalidateQueries(
        adminOrganizationsDetailQueryCacheKey({ id: data?.id as number }),
      );
      notification.success({ message: 'Organization Updated Successfully' });
      setInitialFormValues(formData.data);
      setIsModalVisible(false);
      setIsFormDirty(false);
    },
    onError: (error) => {
      errorHandler(
        notification,
        error as AxiosError<ApiResponse<FrameworkWebResponsesApiResponse>>,
      );
      setIsModalVisible(false);
    },
  });

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isModalCancelVisible, setIsModalCancelVisible] = useState(false);

  /**
   * Start Managing modal visibility
   */
  const showModal = () => {
    setIsModalVisible(true);
  };

  const showModalCancel = () => {
    setIsModalCancelVisible(true);
  };

  // Cancel update action from two step validation
  const handleCancel = () => {
    setIsModalVisible(false);
    setIsModalCancelVisible(false);
  };

  // Function to check if the values in the form have changed
  const onValuesChange = () => {
    const currentFormValues = form.getFieldsValue();

    const isDirty = !isEqual(currentFormValues, initialFormValues);
    setIsFormDirty(isDirty);
  };

  /**
   * Fucntion to Check if input value is valid
   * @param input string
   */
  const validateInput = async (input: string) => {
    try {
      await form.validateFields([input]);
      setInputValidations({ ...inputValidations, [input]: true });
    } catch {
      setInputValidations({ ...inputValidations, [input]: false });
    }
  };

  // Check if form is Valid to activate the submit button
  const isFormValid = useMemo(() => {
    return !Object.values(inputValidations).some((value) => value === false);
  }, [inputValidations]);

  const aliases = useMemo(() => {
    if (data?.aliases) {
      return data?.aliases.map((alias) => ({
        value: alias,
        label: alias,
      }));
    }
    return [];
  }, [data?.aliases]);

  /**
   * Submit content information
   *  - Validate fields
   *  - call mutation
   */
  const handleOk = async () => {
    try {
      const formData = await form.validateFields();
      if (data?.id) {
        mutate({ data: formData, id: data?.id });
      }
    } catch (e) {
      ValidateFieldsErrorHandler(e);
      setIsModalVisible(false);
    }
  };

  const handleOkCancel = () => {
    form.setFieldsValue(initialFormValues);
    setIsModalCancelVisible(false);
    setInitialFormValues(form.getFieldsValue());
    onValuesChange();
    // Resetting switch inputs with 'resetFields()' as the 'defaultChecked' prop wont update onCancel
    form.resetFields(['isActive', 'isPayingCustomer']);
  };

  useEffect(() => {
    if (isFormDirty) {
      setUnsavedChanges(true);
    } else {
      setUnsavedChanges(false);
    }
  }, [isFormDirty, setUnsavedChanges]);

  // This is for resetting the fields when the tab changes
  useEffect(() => {
    form.setFieldsValue(initialFormValues);
    onValuesChange();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, form, initialFormValues]);

  return (
    <Form data-testid="GeneralData:form" form={form} onValuesChange={onValuesChange}>
      <div className={classes.wrap}>
        {isLoading || !data ? (
          <LoadRetry {...queryResult} />
        ) : (
          <>
            <div className={classes.row}>
              <Form.Item
                label="Name"
                name="name"
                initialValue={data?.orgNodeCode.name}
                className={classes.item}
                required={false}
                rules={[
                  {
                    required: true,
                    message: 'Please enter a name',
                  },
                ]}
              >
                <Input
                  data-testid="GeneralData:inputName"
                  className={classes.input}
                  onChange={() => validateInput('name')}
                />
              </Form.Item>
            </div>
            <div className={classes.row}>
              <Form.Item
                label="URL"
                name="orgCode"
                initialValue={data?.orgNodeCode?.code}
                className={classes.item}
                required={false}
                rules={[
                  {
                    required: true,
                    message: 'Please enter an URL',
                    // eslint-disable-next-line no-useless-escape
                    pattern: /^(?!.*[!@#$%^&*()_+={}\[\]:;"'<>,?\\/ ]+)/,
                  },
                ]}
              >
                <Input
                  data-testid="GeneralData:websiteUrl"
                  className={classes.input}
                  addonBefore="https://"
                  addonAfter={env.envName ? `.${env.envName}.smartwyre.app` : '.smartwyre.app'}
                  onChange={() => validateInput('orgCode')}
                />
              </Form.Item>
            </div>
            <div className={classes.row}>
              <Form.Item
                label="Alias"
                name="aliases"
                className={classes.item}
                initialValue={data?.aliases}
              >
                <Select mode="tags" allowClear options={aliases} defaultValue={data?.aliases} />
              </Form.Item>
            </div>

            <div className={classes.row}>
              <Form.Item
                label="Is Active?"
                name="isActive"
                className={classes.item}
                initialValue={data?.isActive}
              >
                <AdminUiSwitch className={classes.input} defaultChecked={data?.isActive} />
              </Form.Item>
            </div>
            <div className={classes.row}>
              <Form.Item
                label="Paying Customer"
                name="isPayingCustomer"
                className={classes.item}
                initialValue={data?.organizationSettings?.isPayingCustomer}
              >
                <AdminUiSwitch
                  className={classes.input}
                  defaultChecked={data?.organizationSettings?.isPayingCustomer}
                />
              </Form.Item>
            </div>
            <div className={`${classes.row} ${classes.buttonContainer} `}>
              <div className={classes.save}>
                <Button styleType="SECONDARY" onClick={showModalCancel}>
                  Cancel
                </Button>
              </div>
              <div className={classes.save}>
                <Button onClick={showModal} disabled={!isFormDirty || !isFormValid}>
                  Update
                </Button>
              </div>
            </div>
          </>
        )}
      </div>

      <Modal
        title="Confirm Save"
        open={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        data-testid="GeneralData:saveModal"
        footer={
          <>
            <Button styleType="SECONDARY" onClick={handleCancel}>
              Cancel
            </Button>
            <Button onClick={handleOk} loading={updateLoading}>
              Save
            </Button>
          </>
        }
      >
        <p>Are you sure you want to save the changes?</p>
      </Modal>
      <Modal
        title="Confirm Cancelation"
        open={isModalCancelVisible}
        onOk={handleOkCancel}
        onCancel={handleCancel}
        data-testid="GeneralData:cancelationModal"
        footer={
          <>
            <Button styleType="SECONDARY" onClick={handleCancel}>
              Cancel
            </Button>
            <Button onClick={handleOkCancel}>Continue</Button>
          </>
        }
      >
        <p>Are you sure you want to cancel the changes?</p>
      </Modal>
    </Form>
  );
};

export default GeneralData;
