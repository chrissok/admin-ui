// eslint-disable-next-line no-restricted-imports
import React, { Dispatch, SetStateAction, useMemo, useState } from 'react';

import Form from 'antd/lib/form';
import type { AxiosError } from 'axios';
import Input from 'antd/lib/input/Input';
import Switch from 'antd/lib/switch';
import Select from '@smartwyre/components/lib/Select';
import TypedInputNumber from 'antd/lib/input-number';
import { useQueryClient } from 'react-query';
import notification from 'antd/lib/notification';

import Button from '@smartwyre/components/lib/Button/Button';
import Modal from '@smartwyre/components/lib/Modal';
import errorHandler from '@smartwyre/utils/lib/errorHandler';

import { env } from '@/fragments/Environment/environment';
import { isEqual } from '@/utils/isEqual';
import {
  adminOrganizationsListQueryCacheKey,
  useAdminOrganizationsCreateMutation,
} from '@/__generated__/api/admin/organizations/Api';
import { AdminOrganizationsEndpointsCreateOrganizationBodyReq, FrameworkWebResponsesApiResponse } from '@/__generated__/api/admin/organizations/data-contracts';

import classes from './CreateOrganizationModalForm.module.scss';
import { ApiResponse } from '@smartwyre/utils/lib/errorHandler/errorHandler';
import ValidateFieldsErrorHandler from '@/utils/form/ValidateFieldsErrorHandler';

// Define types for input validations and empty inputs
type CreateOrgValidations = {
  name: boolean;
  orgCode: boolean;
  phone: boolean;
  email: boolean;
  gln: boolean;
  zipcode: boolean;
  lat: boolean;
  lon: boolean;
  countyFipsCode: boolean;
};

type EmptyInputs = {
  name: string;
  orgCode: string;
};

type OrganizationModalFormProps = {
  open: boolean;
  onCancel: Dispatch<SetStateAction<boolean>>;
};

export const CreateOrganizationModalForm = ({ open, onCancel }: OrganizationModalFormProps) => {
  const [form] = Form.useForm<AdminOrganizationsEndpointsCreateOrganizationBodyReq>();
  const [initialFormValues, setInitialFormValues] = useState<unknown>({});
  const [isFormDirty, setIsFormDirty] = useState(false);
  const [emptyInputs, setEmptyInputs] = useState<EmptyInputs>({ name: '', orgCode: '' });

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isModalCancelVisible, setIsModalCancelVisible] = useState(false);

  const [inputValidations, setInputValidations] = useState<CreateOrgValidations>({
    name: true,
    orgCode: true,
    phone: true,
    email: true,
    gln: true,
    zipcode: true,
    lat: true,
    lon: true,
    countyFipsCode: true,
  });

  // React Query hook for managing cache with .invalidateQueries()
  const queryClient = useQueryClient();

  const { mutate, isLoading } = useAdminOrganizationsCreateMutation({
    onSuccess: async () => {
      // Invalidate the organizations list query on success
      queryClient.invalidateQueries(
        adminOrganizationsListQueryCacheKey({ query: { limit: 10, offset: 0, search: '' } }),
      );
      // Show notification and reset form fields
      notification.info({
        message:
          'Processing the creation of the organization, you will receive a notification when everything is ready.',
      });
      form.resetFields();
      setInitialFormValues(form.getFieldsValue());
      onValuesChange();
      setEmptyInputs({ name: '', orgCode: '' });
      onCancel(false);
    },
    onError: (error) => {
      errorHandler(notification, error as AxiosError<ApiResponse<FrameworkWebResponsesApiResponse>>);
      onCancel(false);
      form.resetFields();
      setInitialFormValues(form.getFieldsValue());
      onValuesChange();
    },
  });

  // Functions for handling modal visibility
  const showModal = () => {
    setIsModalVisible(true);
  };

  const showModalCancel = () => {
    setIsModalCancelVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setIsModalCancelVisible(false);
  };

  // Function to track form changes and update isFormDirty state
  const onValuesChange = () => {
    const currentFormValues = form.getFieldsValue();
    const isDirty = !isEqual(currentFormValues, initialFormValues);
    setIsFormDirty(isDirty);
  };

  // Function to handle organization creation
  const handleOk = async () => {
    try {
      const formData = await form.validateFields();
      mutate({ data: { ...formData, isActive: true } });
      setIsModalVisible(false);
    } catch (e) {
      ValidateFieldsErrorHandler(e);
      setIsModalVisible(false);
    }
  };

  // Function to handle canceling the organization creation
  const handleOkCancel = async () => {
    form.resetFields();
    await setIsModalCancelVisible(false);
    setInitialFormValues(form.getFieldsValue());
    onValuesChange();
    await onCancel(false);
  };

  // Function to validate form inputs
  const validateInput = async (input: string, event?: React.ChangeEvent<HTMLInputElement>) => {
    try {
      if (event) {
        setEmptyInputs({ ...emptyInputs, [input]: event?.target.value });
      }

      await form.validateFields([input]);
      setInputValidations({ ...inputValidations, [input]: true });
    } catch {
      setInputValidations({ ...inputValidations, [input]: false });
    }
  };

  // Memoized value indicating whether the form is valid
  const isFormValid = useMemo(() => {
    return (
      !Object.values(inputValidations).some((value) => value === false) &&
      !Object.values(emptyInputs).some((value) => value === '')
    );
  }, [inputValidations, emptyInputs]);

  return (
    <Modal
      open={open}
      onCancel={() => onCancel(false)}
      footer={
        <>
          <Button styleType="SECONDARY" onClick={showModalCancel}>
            Cancel
          </Button>
          <Button onClick={showModal} disabled={!isFormDirty || !isFormValid} loading={isLoading}>
            Create
          </Button>
        </>
      }
    >
      <Form form={form} onValuesChange={onValuesChange}>
        <h3 className={classes.header}>
          <strong>Create Organization</strong>
        </h3>
        <div className={classes.generalData}>
          <div className={classes.row}>
            <Form.Item
              label="Name"
              name="name"
              className={classes.item}
              required={false}
              rules={[
                {
                  required: true,
                  message: 'Please enter a name',
                },
              ]}
            >
              <Input className={classes.input} onChange={(event) => validateInput('name', event)} />
            </Form.Item>
          </div>
          <div className={classes.row}>
            <Form.Item
              label="URL"
              name="orgCode"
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
                className={classes.input}
                addonBefore="https://"
                addonAfter={env.envName ? `.${env.envName}.smartwyre.app` : '.smartwyre.app'}
                onChange={(event) => validateInput('orgCode', event)}
              />
            </Form.Item>
          </div>
          <div className={classes.row}>
            <Form.Item label="Alias" name="aliases" className={classes.item}>
              <Select mode="tags" allowClear />
            </Form.Item>
          </div>
          <div className={classes.row}>
            <Form.Item
              label="Paying Customer"
              name="isPayingCustomer"
              className={classes.itemPayingCustomer}
            >
              <Switch className={classes.input} />
            </Form.Item>
          </div>
        </div>
        <div className={classes.headquarterLocation}>
          <h1 className={classes['table-subtitle']}>Headquarter Location</h1>
          <div className={classes['flex-wrapper']}>
            <div className={classes.column}>
              <div className={classes.row}>
                <Form.Item label="Name" name="headquartersName" className={classes.item}>
                  <Input className={classes.input} />
                </Form.Item>
              </div>
              <div className={classes.row}>
                <Form.Item
                  label="GLN"
                  name="gln"
                  className={classes.item}
                  rules={[
                    {
                      pattern: /^[0-9]{13}$/,
                      message: 'GLN must be a valid 13-digit Global Location Number.',
                    },
                  ]}
                >
                  <Input className={classes.input} onChange={() => validateInput('gln')} />
                </Form.Item>
              </div>

              <div className={classes.row}>
                <Form.Item label="Address 1" name="addressLineOne" className={classes.item}>
                  <Input className={classes.input} />
                </Form.Item>
              </div>

              <div className={classes.row}>
                <Form.Item label="Address 2" name="addressLineTwo" className={classes.item}>
                  <Input className={classes.input} />
                </Form.Item>
              </div>
              <div className={classes.row}>
                <Form.Item label="City" name="city" className={classes.item}>
                  <Input className={classes.input} />
                </Form.Item>
              </div>
              <div className={classes.row}>
                <Form.Item label="County" name="county" className={classes.item}>
                  <Input className={classes.input} />
                </Form.Item>
              </div>
            </div>

            <div className={classes.column}>
              <div className={classes.row}>
                <Form.Item
                  label="Zipcode"
                  name="zipcode"
                  className={classes.item}
                  rules={[
                    {
                      pattern: /^[0-9]{5}$/,
                      message: 'Please enter a valid 5-digit zipcode with only numbers',
                    },
                    {
                      max: 99999,
                      message: 'Zipcode must be at most 99999',
                    },
                  ]}
                >
                  <Input className={classes.input} onChange={() => validateInput('zipcode')} />
                </Form.Item>
              </div>
              <div className={classes.row}>
                <Form.Item label="State" name="state" className={classes.item}>
                  <Input className={classes.input} />
                </Form.Item>
              </div>
              <div className={classes.row}>
                <Form.Item label="Region" name="region" className={classes.item}>
                  <Input className={classes.input} />
                </Form.Item>
              </div>
              <div className={classes.row}>
                <Form.Item
                  label="Latitude"
                  name="lat"
                  className={classes.item}
                  rules={[
                    {
                      pattern: /^-?\d+(?:\.\d{4,})?$/,
                      message: 'Please enter a valid latitude.',
                    },
                  ]}
                >
                  <TypedInputNumber
                    className={classes.input}
                    onChange={() => validateInput('lat')}
                  />
                </Form.Item>
              </div>
              <div className={classes.row}>
                <Form.Item
                  label="Longitude"
                  name="lon"
                  className={classes.item}
                  rules={[
                    {
                      pattern: /^-?\d+(?:\.\d{4,})?$/,
                      message: 'Please enter a valid longitude.',
                    },
                  ]}
                >
                  <TypedInputNumber className={classes.input} />
                </Form.Item>
              </div>
              <div className={classes.row}>
                <Form.Item
                  label="FIPS"
                  name="countyFipsCode"
                  className={classes.item}
                  rules={[
                    {
                      pattern: /^\d{5}$/,
                      message: 'Please enter a valid FIPS code.',
                    },
                  ]}
                >
                  <Input
                    className={classes.input}
                    onChange={() => validateInput('countyFipsCode')}
                  />
                </Form.Item>
              </div>
            </div>
          </div>

          <h1 className={classes['table-subtitle']}>Customer Service Information</h1>

          <div className={classes['flex-wrapper']}>
            <div className={classes.column}>
              <div className={classes.row}>
                <Form.Item
                  label="Phone"
                  name="phone"
                  className={classes.item}
                  rules={[
                    {
                      pattern: /^\d{7,}$/,
                      message: 'Phone number should be at least 7 numbers',
                    },
                  ]}
                >
                  <Input className={classes.input} onChange={() => validateInput('phone')} />
                </Form.Item>
              </div>
            </div>
            <div className={classes.column}>
              <div className={classes.row}>
                <Form.Item
                  label="Email"
                  name="email"
                  className={classes.item}
                  rules={[
                    {
                      message: 'Invalid Email',
                      type: 'email',
                    },
                  ]}
                >
                  <Input className={classes.input} onChange={() => validateInput('email')} />
                </Form.Item>
              </div>
            </div>
          </div>
        </div>

        <Modal
          title="Confirm Create"
          open={isModalVisible}
          onCancel={handleCancel}
          footer={
            <>
              <Button styleType="SECONDARY" onClick={handleCancel}>
                Cancel
              </Button>
              <Button onClick={handleOk}>Create</Button>
            </>
          }
        >
          <p>Are you sure you want to save the changes?</p>
        </Modal>
        <Modal
          title="Confirm Cancelation"
          open={isModalCancelVisible}
          onCancel={handleCancel}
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
    </Modal>
  );
};
