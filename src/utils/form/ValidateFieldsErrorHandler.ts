/* eslint-disable @typescript-eslint/no-explicit-any */
import notification from 'antd/lib/notification';
import { ValidateErrorEntity } from 'rc-field-form/lib/interface';

const ValidateFieldsErrorHandler = (error: ValidateErrorEntity | any, fallback = 'Validates that all fields are correct') => {
  if (typeof error.errorFields !== 'undefined') {
    for (const errorField of error.errorFields) {
      if (typeof errorField.errors !== 'undefined') {
        for (const message of errorField.errors) {
          notification.error({ message: message || fallback });
        }
      }
    }
  } else {
    notification.error({ message: fallback || 'Something went wrong' });
  }
}

export default ValidateFieldsErrorHandler;
