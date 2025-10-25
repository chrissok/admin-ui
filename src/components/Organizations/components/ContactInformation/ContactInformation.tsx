import React, { useCallback, useEffect, useMemo, useState } from 'react';

import type { AxiosError } from 'axios';
import Form from 'antd/lib/form';
import Input from 'antd/lib/input/Input';
import notification from 'antd/lib/notification';
import TypedInputNumber from 'antd/lib/input-number';
import { useQueryClient } from 'react-query';

import Button from '@smartwyre/components/lib/Button';
import LoadRetry from '@smartwyre/components/lib/LoadRetry';
import Modal from '@smartwyre/components/lib/Modal';
import { ApiResponse } from '@smartwyre/utils/lib/errorHandler/errorHandler';
import errorHandler from '@smartwyre/utils/lib/errorHandler';

import { isEqual } from '@/utils/isEqual';
import ValidateFieldsErrorHandler from '@/utils/form/ValidateFieldsErrorHandler';
import { useAdminOrganizationsContactInfoUpdateMutation } from '@/__generated__/api/admin/organizations/{id}/contact-info/Api';
import { AdminOrganizationsEndpointsUpdateOrganizationContactInfoBodyReq, FrameworkWebResponsesApiResponse } from '@/__generated__/api/admin/organizations/{id}/contact-info/data-contracts';
import {
  adminOrganizationsDetailQueryCacheKey,
  useAdminOrganizationsDetailQuery,
} from '@/__generated__/api/admin/organizations/{id}/Api';

import { ContactPointEnum } from '../../fragments/ContactPointEnum';
import classes from './ContactInformation.module.scss';

type ContactInformationProps = {
  id: number;
  setUnsavedChanges: React.Dispatch<React.SetStateAction<boolean>>;
  activeTab: string;
};

type ContactInfoInputValidations = {
  phone: boolean;
  email: boolean;
  gln: boolean;
  zipcode: boolean;
  lat: boolean;
  lon: boolean;
  countyFipsCode: boolean;
};

const ContactInformation = ({ setUnsavedChanges, activeTab, id }: ContactInformationProps) => {
  const [form] = Form.useForm<AdminOrganizationsEndpointsUpdateOrganizationContactInfoBodyReq>();

  /**
   * Start useQuery hook to get the organization by id
   */
  const queryResult = useAdminOrganizationsDetailQuery({
    id,
  });

  const data = queryResult.data?.data;
  /**
   * End useQuery hook to get the organization by id
   */

  /**
   * States to manage modal visibility
   */
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isModalCancelVisible, setIsModalCancelVisible] = useState(false);

  /**
   * States to manage:
   *  - Initial form values
   *  - Check if the form was changed
   *  - Manage if input values are valid
   */
  const [initialFormValues, setInitialFormValues] = useState({});
  const [isFormDirty, setIsFormDirty] = useState(false);
  const [inputValidations, setInputValidations] = useState<ContactInfoInputValidations>({
    phone: true,
    email: true,
    gln: true,
    zipcode: true,
    lat: true,
    lon: true,
    countyFipsCode: true,
  });

  useEffect(() => {
    setInitialFormValues(form.getFieldsValue());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  // useQuery instance to then be able to use invalidateQueries to refresh the organization query by id
  const queryClient = useQueryClient();

  // useMutation hook to update contact information
  const { mutate, isLoading: isLoadingUpdate } = useAdminOrganizationsContactInfoUpdateMutation({
    onSuccess: async (_, v) => {
      setIsModalVisible(false);
      setIsModalVisible(false);
      setIsFormDirty(false);
      setInitialFormValues(v.data);
      try {
        await queryClient.invalidateQueries(adminOrganizationsDetailQueryCacheKey({ id: data?.id as number }));
      } catch {}

      notification.success({ message: 'Organization Updated Successfully' });
    },
    onError: (error) => errorHandler(notification, error as AxiosError<ApiResponse<FrameworkWebResponsesApiResponse>>),
  });

  /**
   * Start Managing modal visibility
   */
  const showModal = () => {
    setIsModalVisible(true);
  };

  const showModalCancel = () => {
    if (!isFormDirty) return
    setIsModalCancelVisible(true);
  };

  /**
   * Submit content information
   *  - Validate fields
   *  - call mutation
   */
  const handleOk = async () => {
    try {
      const formData = await form.validateFields();
      mutate({ id, data: formData });
    } catch (e) {
      ValidateFieldsErrorHandler(e);
      setIsModalVisible(false);
    }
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

  // Action to confirm the update cancellation
  const handleContinue = () => {
    form.setFieldsValue(initialFormValues);
    setIsModalCancelVisible(false);
    setInitialFormValues(form.getFieldsValue());
    onValuesChange();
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

  // Inside the function, it filters the contactPoints array in the 'data' object based on the given contactType.
  // The filter is looking for a contactPoint with a type matching the provided contactType.
  // The [0] at the end is used to get the first matching contactPoint from the filtered array.
  const getContactPointValue = useCallback(
    (contactType: ContactPointEnum) => {
      return data?.contactPoints.filter((contactPoint) => contactPoint.type === contactType)[0]
        ?.value;
    },
    [data],
  );

  return (
    <Form data-testid="ContactInformation:form" form={form} onValuesChange={onValuesChange}>
      <div className={classes.wrap}>
        {(queryResult.error || !data) ? (
          <LoadRetry {...queryResult} />
        ) : (
          <>
            <h2 className={classes['table-subtitle']}>
              <strong>Headquarter Location</strong>
            </h2>
            <div className={classes['flex-wrapper']}>
              <div className={classes.column}>
                <div className={classes.row}>
                  <Form.Item
                    label="Name"
                    name="name"
                    initialValue={data?.mainHeadquartersLocation.name}
                    className={classes.item}
                  >
                    <Input data-testid="ContactInformation:inputName" className={classes.input} />
                  </Form.Item>
                </div>
                <div className={classes.row}>
                  <Form.Item
                    label="GLN"
                    name="gln"
                    initialValue={data?.mainHeadquartersLocation.gln}
                    className={classes.item}
                    rules={[
                      {
                        pattern: /^[0-9]{13}$/,
                        message: 'GLN must be a valid 13-digit Global Location Number.',
                      },
                    ]}
                  >
                    <Input
                      data-testid="ContactInformation:inputGln"
                      className={classes.input}
                      onChange={() => validateInput('gln')}
                    />
                  </Form.Item>
                </div>

                <div className={classes.row}>
                  <Form.Item
                    label="Address 1"
                    name="addressLineOne"
                    className={classes.item}
                    initialValue={data?.mainHeadquartersLocation?.addressLineOne}
                  >
                    <Input className={classes.input} />
                  </Form.Item>
                </div>

                <div className={classes.row}>
                  <Form.Item
                    label="Address 2"
                    name="addressLineTwo"
                    className={classes.item}
                    initialValue={data?.mainHeadquartersLocation?.addressLineTwo}
                  >
                    <Input className={classes.input} />
                  </Form.Item>
                </div>
                <div className={classes.row}>
                  <Form.Item
                    label="City"
                    name="city"
                    className={classes.item}
                    initialValue={data?.mainHeadquartersLocation?.city}
                  >
                    <Input className={classes.input} />
                  </Form.Item>
                </div>
                <div className={classes.row}>
                  <Form.Item
                    label="County"
                    name="county"
                    className={classes.item}
                    initialValue={data?.mainHeadquartersLocation?.county}
                  >
                    <Input className={classes.input} />
                  </Form.Item>
                </div>
              </div>

              <div className={classes.column}>
                <div className={classes.row}>
                  <Form.Item
                    label="Zipcode"
                    name="zipcode"
                    initialValue={data?.mainHeadquartersLocation?.zipcode}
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
                    <Input
                      data-testid="ContactInformation:inputZipcode"
                      className={classes.input}
                      onChange={() => validateInput('zipcode')}
                    />
                  </Form.Item>
                </div>
                <div className={classes.row}>
                  <Form.Item
                    label="State"
                    name="state"
                    initialValue={data?.mainHeadquartersLocation?.state}
                    className={classes.item}
                  >
                    <Input className={classes.input} />
                  </Form.Item>
                </div>
                <div className={classes.row}>
                  <Form.Item
                    label="Region"
                    name="region"
                    className={classes.item}
                    initialValue={data?.mainHeadquartersLocation?.region}
                  >
                    <Input className={classes.input} />
                  </Form.Item>
                </div>
                <div className={classes.row}>
                  <Form.Item
                    label="Latitude"
                    name="lat"
                    className={classes.item}
                    initialValue={data?.mainHeadquartersLocation?.lat}
                    rules={[
                      {
                        pattern: /^-?\d+(?:\.\d{4,})?$/,
                        message: 'Please enter a valid latitude.',
                      },
                    ]}
                  >
                    <TypedInputNumber
                      data-testid="ContactInformation:inputLat"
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
                    initialValue={data?.mainHeadquartersLocation?.lon}
                    rules={[
                      {
                        pattern: /^-?\d+(?:\.\d{4,})?$/,
                        message: 'Please enter a valid longitude.',
                      },
                    ]}
                  >
                    <TypedInputNumber
                      data-testid="ContactInformation:inputLon"
                      className={classes.input}
                      onChange={() => validateInput('lon')}
                    />
                  </Form.Item>
                </div>
                <div className={classes.row}>
                  <Form.Item
                    label="FIPS"
                    name="countyFipsCode"
                    className={classes.item}
                    initialValue={data?.mainHeadquartersLocation?.countyFipsCode}
                    rules={[
                      {
                        pattern: /^\d{5}$/,
                        message: 'Please enter a valid FIPS code.',
                      },
                    ]}
                  >
                    <Input
                      data-testid="ContactInformation:inputFips"
                      className={classes.input}
                      onChange={() => validateInput('countyFipsCode')}
                    />
                  </Form.Item>
                </div>
              </div>
            </div>

            <h2 className={classes['table-subtitle']}>
              <strong>Customer Service Information</strong>
            </h2>

            <div className={classes['flex-wrapper']}>
              <div className={classes.column}>
                <div className={classes.row}>
                  <Form.Item
                    label="Phone"
                    name="phone"
                    initialValue={getContactPointValue(ContactPointEnum.PHONE)}
                    className={classes.item}
                    rules={[
                      {
                        pattern: /^\d{7,}$/,
                        message: 'Phone number should be at least 7 numbers',
                      },
                    ]}
                  >
                    <Input
                      data-testid="ContactInformation:inputPhone"
                      className={classes.input}
                      onChange={() => validateInput('phone')}
                    />
                  </Form.Item>
                </div>
              </div>
              <div className={classes.column}>
                <div className={classes.row}>
                  <Form.Item
                    label="Email"
                    name="email"
                    initialValue={getContactPointValue(ContactPointEnum.EMAIL)}
                    className={classes.item}
                    rules={[
                      {
                        message: 'Invalid Email',
                        type: 'email',
                      },
                    ]}
                  >
                    <Input
                      data-testid="ContactInformation:inputEmail"
                      className={classes.input}
                      onChange={() => validateInput('email')}
                    />
                  </Form.Item>
                </div>
                <div className={`${classes.row} ${classes['row--to-end']}`}>
                  <div className={classes.save}>
                    <Button
                      styleType="SECONDARY"
                      onClick={showModalCancel}
                    >
                      Cancel
                    </Button>
                  </div>
                  <div className={classes.save}>
                    <Button
                      onClick={showModal}
                      disabled={!isFormDirty || !isFormValid}
                    >
                      Update
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      <Modal
        title="Confirm Save"
        open={isModalVisible}
        onCancel={handleCancel}
        data-testid="ContactInformation:saveModal"
        footer={
          <>
            <Button styleType="SECONDARY" onClick={handleCancel}>
              Cancel
            </Button>
            <Button loading={isLoadingUpdate} disabled={isLoadingUpdate} onClick={handleOk}>Save</Button>
          </>
        }
      >
        <p>Are you sure you want to save the changes?</p>
      </Modal>
      <Modal
        title="Confirm Cancelation"
        open={isModalCancelVisible}
        onCancel={handleCancel}
        data-testid="ContactInformation:cancelationModal"
        footer={
          <>
            <Button styleType="SECONDARY" onClick={handleCancel}>
              Cancel
            </Button>
            <Button onClick={handleContinue}>Continue</Button>
          </>
        }
      >
        <p>Are you sure you want to cancel the changes?</p>
      </Modal>
    </Form>
  );
};

export default ContactInformation;
