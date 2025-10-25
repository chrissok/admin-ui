import OrganizationsTable from '@/components/Organizations/components/OrganizationsTable/OrganizationsTableComponent';
import OrganizationsFiltersComponent from '@/components/Organizations/components/OrganizationsFiltersComponent/OrganizationsFiltersComponent';

import classes from './OrganizationsView.module.scss';
import Buttons from '@/components/Organizations/components/Buttons/Buttons';
import { useState } from 'react';
import { CreateOrganizationModalForm } from '@/components/Organizations/components/CreateOrganizationModalForm/CreateOrganizationModalForm';

const OrganizationsView = () => {
  const [createOrganizationModal, setCreateOrganizationModal] = useState(false);

  return (
    <>
      <h1>Organizations</h1>
      <div className={classes.container}>
        <div className={classes.buttonContainer}>
          <Buttons addOrganization={setCreateOrganizationModal} />
        </div>
        <div className={classes.inputContainer}>
          <OrganizationsFiltersComponent />
        </div>
      </div>
      <OrganizationsTable />

      <CreateOrganizationModalForm
        open={createOrganizationModal}
        onCancel={setCreateOrganizationModal}
      />
    </>
  );
};

export default OrganizationsView;
